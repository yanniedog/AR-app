import assert from 'node:assert/strict';
import test from 'node:test';
import { readReleaseMetadata } from './release-metadata-read.mjs';
import { publishedManifest } from './android-apk-pair.mjs';
import { fetchReleaseAssets } from './app-release-utils.mjs';

function reader(sequence) {
  const calls = [];
  const delays = [];
  let clock = 0;
  const run = () => readReleaseMetadata('https://api.github.com/repos/owner/repo/releases', 'Metadata', {
    fetchImpl: async (url, options) => {
      calls.push({ url, ...options });
      assert.ok(sequence.length);
      return sequence.shift()();
    },
    now: () => clock,
    wait: async delay => { delays.push(delay); clock += delay; },
  });
  return { run, calls, delays, advance: ms => { clock += ms; } };
}

const ok = () => Response.json({ assets: [] });

test('timeouts and reset bodies retry GETs with a fresh signal, never the publication', async () => {
  const sample = reader([
    () => { throw new DOMException('deadline', 'TimeoutError'); },
    () => ({ ok: true, async json() { throw new TypeError('terminated', { cause: { code: 'UND_ERR_SOCKET' } }); } }),
    ok,
  ]);
  assert.deepEqual(await sample.run(), { value: { assets: [] } });
  assert.deepEqual(sample.delays, [500, 1000]);
  assert.equal(new Set(sample.calls.map(call => call.signal)).size, 3);
  assert.ok(sample.calls.every(call => !call.method && !call.body && !call.headers));
});

test('metadata retries respect server deferral, response cleanup and the shared deadline', async () => {
  let discarded = false;
  const sample = reader([() => new Response(new ReadableStream({ cancel() { discarded = true; } }),
    { status: 429, headers: { 'Retry-After': '4' } }), ok]);
  await sample.run();
  assert.deepEqual(sample.delays, [4000]);
  assert.equal(discarded, true);
  const limited = reader([() => new Response('', { status: 503, headers: { 'Retry-After': '46' } }), ok]);
  await assert.rejects(limited.run, /HTTP 503/);
  assert.equal(limited.calls.length, 1);
  const exhausted = reader([() => { exhausted.advance(30_000); throw new DOMException('deadline', 'TimeoutError'); },
    () => { exhausted.advance(14_500); return new Response('', { status: 404 }); }]);
  await assert.rejects(exhausted.run, /deadline/);
  assert.equal(exhausted.calls.length, 2);
});

test('invalid content, credentials and nontransient failures never look like missing assets', async () => {
  for (const fail of [
    () => new Response('{', { status: 200 }),
    () => new Response('', { status: 401 }),
    () => new Response('', { status: 403 }),
    () => { throw new TypeError('certificate', { cause: { code: 'CERT_HAS_EXPIRED' } }); },
    () => { throw new DOMException('cancelled', 'AbortError'); },
  ]) {
    const sample = reader([fail, ok]);
    await assert.rejects(sample.run);
    assert.equal(sample.calls.length, 1);
    assert.deepEqual(sample.delays, []);
  }
  const outage = reader(Array.from({ length: 4 }, () => () => new Response('', { status: 502 })));
  await assert.rejects(outage.run, /Metadata HTTP 502/);
  assert.equal(outage.calls.length, 3);
});

test('public manifest and authenticated asset checks stay separate on retry', async () => {
  let reads = 0;
  const manifest = await publishedManifest('owner/repo', 'app-apk-latest', 'private', async (url, init) => {
    assert.equal(new URL(url).hostname, 'github.com');
    assert.equal(init.headers, undefined);
    if (++reads === 1) throw new DOMException('deadline', 'TimeoutError');
    return Response.json(null);
  });
  assert.deepEqual(manifest, { manifest: null });
  assert.equal(reads, 2);
  let api = 0;
  assert.deepEqual(await fetchReleaseAssets('owner/repo', 'tag', 'private', async (url, init) => {
    assert.equal(new URL(url).hostname, 'api.github.com');
    assert.equal(init.headers.Authorization, 'Bearer private');
    return ++api === 1 ? new Response('', { status: 503 }) : ok();
  }), []);
  assert.equal(api, 2);
});
