import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import timers from 'node:timers/promises';
import { createRequire } from 'node:module';
import { gunzipSync } from 'node:zlib';
import fixture from './prepare-android-upgrade.cjs';

const pinned = JSON.parse(readFileSync(new URL('../test-support/selected-rate/28-dates-index.json', import.meta.url)));

function publication(dates) {
  const head = pinned.revision_heads['2026-11-28'];
  return { ...pinned, dates, count: dates.length, min_date: dates[0], latest_date: dates.at(-1),
    revision_heads: Object.fromEntries(dates.map(day => [day, { ...head,
      manifest_url: head.manifest_url.replace('2026-11-28', day) }])) };
}

test('the pinned candidate continues to require a real one-day upgrade', () => {
  const result = fixture.upgradeEditions(pinned, { pinned: true });
  assert.equal(result.elapsedDays, 1);
  assert.equal(result.previousDate, '2026-11-27');
  assert.equal(result.today, '2026-11-28');
  assert.throws(() => fixture.upgradeEditions(publication(['2026-12-14', '2026-12-16']), { pinned: true }),
    /consecutive days/);
});

test('live upgrades use the last two publications even when an older pair is consecutive', () => {
  const raw = publication(['2026-12-13', '2026-12-14', '2026-12-16']);
  const { previousDate, today, elapsedDays } = fixture.upgradeEditions(raw, { pinned: false });
  assert.deepEqual([previousDate, today, elapsedDays], ['2026-12-14', '2026-12-16', 2]);
  const restored = publication(['2026-12-14', '2026-12-15', '2026-12-16']);
  assert.equal(fixture.upgradeEditions(restored, { pinned: false }).previousDate, '2026-12-15');
});

test('an inconsistent live index or a missing known revision cannot be treated as a gap', () => {
  const raw = publication(['2026-12-14', '2026-12-15', '2026-12-16']);
  const incomplete = structuredClone(raw);
  delete incomplete.revision_heads['2026-12-15'];
  for (const value of [incomplete, { ...raw, count: 2 }, { ...raw, latest_date: '2026-12-15' },
    publication(['2026-12-16', '2026-12-14']), publication(['2026-12-14', '2026-12-14', '2026-12-16']),
    publication(['2026-12-16']), publication(['2026-02-30', '2026-03-01'])]) {
    assert.throws(() => fixture.upgradeEditions(value, { pinned: false }), /published/);
  }
});

const released = JSON.parse(readFileSync(new URL('../test-support/selected-rate/28.json', import.meta.url)));
const { automaticDataUrl } = createRequire(import.meta.url)('../src/lib/automaticDataAccess.ts');
const descriptor = released.manifest.files.bank_history;
const compressed = readFileSync(new URL('../test-support/selected-rate/28-bank-history.json.gz', import.meta.url));

function transport(url, status, body = null, headers = {}) {
  const response = new Response(body, { status, headers });
  Object.defineProperty(response, 'url', { value: url });
  return response;
}

test('transient upgrade failure retries one immutable target and verifies the captured bytes', async t => {
  const urls = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    assert.equal(opts.redirect, 'manual');
    assert.equal(opts.cache, 'no-store');
    urls.push(url);
    return urls.length === 1 ? transport(url, 502) : transport(url, 200, compressed);
  });
  assert.deepEqual(await fixture.expanded(descriptor), gunzipSync(compressed));
  assert.equal(urls.length, 2);
  assert.equal(urls[1], urls[0]);
  assert.equal(urls[0], automaticDataUrl(descriptor.url));
});

test('retry gateway and transport interruptions with bounded backoff on the original asset', async t => {
  const waits = [];
  t.mock.method(timers, 'setTimeout', async ms => { waits.push(ms); });
  let retry = false;
  let failure;
  t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(url, automaticDataUrl(descriptor.url));
    retry = !retry;
    if (!retry) return transport(url, 200, compressed);
    if (typeof failure === 'string') throw new TypeError('fetch failed', { cause: { code: failure } });
    return transport(url, failure, null, { 'Retry-After': failure === 524 ? '2' : 'unparseable' });
  });
  for (failure of [520, 521, 522, 523, 524, 'ECONNREFUSED', 'ENETUNREACH', 'EHOSTUNREACH',
    'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT']) {
    assert.deepEqual(await fixture.expanded(descriptor), gunzipSync(compressed));
    assert.deepEqual(waits.splice(0), [failure === 524 ? 2000 : 500]);
  }
});

test('transient failures stop at the third request', async t => {
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async url => {
    calls++;
    if (calls === 1) throw new TypeError('fetch failed', { cause: { code: 'ECONNRESET' } });
    return transport(url, 503);
  });
  await assert.rejects(fixture.expanded(descriptor), /HTTP 503/);
  assert.equal(calls, 3);
});

test('reject permanent failures, oversized retry windows and integrity errors on first observation', async t => {
  const timer = t.mock.method(timers, 'setTimeout', async () => {});
  const corrupted = Buffer.from(compressed);
  corrupted[0] ^= 1;
  const cases = [
    [url => transport(url, 404), /HTTP 404/],
    [url => transport(url, 403), /HTTP 403/],
    [url => transport(url, 429, null, { 'Retry-After': '65' }), /HTTP 429/],
    [url => transport(url, 503, null, { 'Retry-After': '9'.repeat(350) }), /HTTP 503/],
    [url => transport(url, 526), /HTTP 526/],
    [url => transport(url, 302, null, { location: descriptor.url }), /Unexpected publication redirect/],
    [url => transport(url, 200, corrupted), /Fixture asset mismatch/],
    [url => transport(url, 200, compressed.subarray(1)), /Fixture asset mismatch/],
    [url => transport(url, 200, Buffer.concat([compressed, compressed])), /byte limit/],
    [() => { throw new Error('certificate rejected'); }, /certificate rejected/],
  ];
  let index = 0;
  const mock = t.mock.method(globalThis, 'fetch', async url => cases[index][0](url));
  for (const [, expected] of cases) {
    await assert.rejects(fixture.expanded(descriptor), expected);
    assert.equal(mock.mock.callCount(), ++index);
    assert.equal(timer.mock.callCount(), 0);
  }
});
