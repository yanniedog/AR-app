import assert from 'node:assert/strict';
import test from 'node:test';
import { readReleaseMetadata } from './release-metadata-read.mjs';
import { publishedManifest } from './android-apk-pair.mjs';
import { fetchReleaseAssets, readPublishedChangelogs } from './app-release-utils.mjs';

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

test('edge and network outages use the shared budget even with an invalid retry hint', async () => {
  for (const status of [520, 521, 522, 523, 524]) {
    const request = reader([() => new Response('', { status, headers: { 'Retry-After': 'unavailable' } }), ok]);
    await request.run();
    assert.deepEqual(request.delays, [500]);
  }
  for (const code of ['ECONNREFUSED', 'ENOTFOUND', 'ENETUNREACH', 'EHOSTUNREACH']) {
    const request = reader([() => { throw new TypeError('fetch failed', { cause: { code } }); }, ok]);
    await request.run();
    assert.deepEqual(request.delays, [500]);
  }
});

test('403 requires explicit throttling and cannot bypass a later rate reset', async () => {
  const retry = headers => reader([() => new Response('', { status: 403, headers }), ok]);
  const soon = retry({ 'Retry-After': '3' });
  await soon.run();
  assert.deepEqual(soon.delays, [3000]);
  const remaining = { 'X-RateLimit-Remaining': '0' };
  const expired = retry({ ...remaining, 'X-RateLimit-Reset': '1' });
  await expired.run();
  assert.deepEqual(expired.delays, [500]);
  for (const limited of [retry(remaining), retry({ 'X-RateLimit-Remaining': '1' }),
    retry({ ...remaining, 'Retry-After': '1', 'X-RateLimit-Reset': String(Math.ceil(Date.now() / 1000) + 60) }),
    reader([() => new Response('', { status: 429 })])]) {
    await assert.rejects(limited.run, /HTTP (403|429)/);
    assert.equal(limited.calls.length, 1);
  }
});

test('invalid JSON preserves the cause and identifies the failing read', async () => {
  const sample = reader([() => new Response('{')]);
  await assert.rejects(sample.run, error =>
    error.message === 'Metadata decoding failed' && error.cause instanceof SyntaxError);
  assert.equal(sample.calls.length, 1);
  for (const path of ['app-apk-latest/changelog-summary.json', 'app-v1.0.550/changelog-summary.json',
    'app-apk-latest/app-apk-latest.json', 'app-v1.0.549/changelog-summary.json']) {
    for (const status of [200, 401]) {
      await assert.rejects(readPublishedChangelogs('owner/repo', 'app-apk-latest', '1.0.550', async url => {
        const file = new URL(url).pathname.split('/download/')[1];
        if (file === path) return new Response('{', { status });
        if (file.endsWith('app-apk-latest.json')) return Response.json({ version: '1.0.549' });
        return new Response('', { status: 404 });
      }), error => error.message.includes(path)
        && (status === 200 ? error.cause instanceof SyntaxError : error.message.includes('HTTP 401')));
    }
  }
});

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
