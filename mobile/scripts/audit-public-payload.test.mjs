import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createCipheriv, createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';

const require = createRequire(import.meta.url);
const { audit, options, fetchBytes } = require('./audit-public-payload.cjs');
const { automaticDataUrl } = require('../src/lib/automaticDataAccess.ts');
const { upsertHistoricalCatalogueDay } = require('../src/data/historicalBankRateCatalogueMerge.ts');
const { payloadBundleIdentity } = require('../src/data/payloadBundleIdentity.ts');
const { packHistoricalBankRateCatalogue } = require('../src/data/historicalBankRateCataloguePacked.ts');
const { compileHistoricalBankRateReady } = require('../src/data/historicalBankRateReadyCompiler.ts');
const readyCompiler = require('../contracts/history-ready/compiler-manifest.json');
const sample = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets/sample');
const hash = (body) => createHash('sha256').update(body).digest('hex');

function writeJsonAsset(directory, manifest, key, value) {
  const name = `${key}.json`, body = Buffer.from(JSON.stringify(value));
  fs.writeFileSync(path.join(directory, name), body);
  manifest.files[key] = {
    name, bytes: body.length, sha256: hash(body),
    url: `https://github.com/${manifest.repo}/releases/download/${manifest.tag}/${name}`
  };
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
}

// Model the URL actually requested, rather than rewriting a Response.url to
// disguise delivery as GitHub. The response body uses Node's real byte stream.
function httpResponse(url, bytes = null, status = 200, headers = {}) {
  const response = new Response(bytes, { status, headers });
  return { url, status, ok: response.ok, headers: response.headers, body: response.body };
}

function mockFetch(t, implementation) {
  const previous = globalThis.fetch;
  globalThis.fetch = implementation;
  t.after(() => { globalThis.fetch = previous; });
}

function encryptedTransport(plain) {
  // Public deterministic fixture key, never an app or producer credential.
  const key = Buffer.alloc(32, 7), nonce = Buffer.alloc(12, 9);
  const id = createHash('sha256').update(Buffer.concat([Buffer.from('ar-local-payload-key:'), key])).digest('hex').slice(0, 32);
  const header = Buffer.alloc(44); header.write('ARE2' + id); header.writeUInt32BE(plain.length, 40);
  const cipher = createCipheriv('aes-256-gcm', key, nonce); cipher.setAAD(header);
  return Buffer.concat([header, nonce, cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
}

const publication = 'https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json';

test('public transport requests the shipping Cloudflare service and retains the original identity', async t => {
  const bytes = gzipSync(Buffer.from('{"verified":"domain bytes"}')), transports = [];
  mockFetch(t, async (url, init) => {
    assert.equal(url, automaticDataUrl(publication));
    assert.equal(init.redirect, 'manual');
    assert.equal(init.cache, 'no-store');
    assert.ok(init.signal instanceof AbortSignal);
    return httpResponse(url, bytes);
  });
  assert.deepEqual(await fetchBytes(publication, bytes.length, 'yanniedog/AR-local', transports), bytes);
  assert.deepEqual(transports, [{
    source_url: publication, requested_url: automaticDataUrl(publication),
    final_url: automaticDataUrl(publication), route: 'cloudflare_service'
  }]);
});

test('an actual unopened ARE2 wire envelope is rejected before index JSON parsing', async t => {
  const wire = encryptedTransport(Buffer.from('{"schema_version":1}'));
  assert.equal(wire.subarray(0, 4).toString(), 'ARE2');
  let requests = 0;
  mockFetch(t, async url => { requests++; return httpResponse(url, wire); });
  await assert.rejects(audit(options([])), /unopened ARE2 transport/);
  assert.equal(requests, 1);
});

for (const target of [
  'https://evil.invalid/manifest.json', publication.replace('AR-local', 'AR-app'),
  publication.replace('app-payload-latest', 'other-release'), publication + '?url=http://localhost',
  publication.replace('manifest.json', '..manifest.json'), automaticDataUrl(publication),
]) test(`public transport rejects an unapproved source ${target}`, async t => {
  mockFetch(t, () => { throw new Error('Invalid source reached transport'); });
  await assert.rejects(fetchBytes(target, 100), /Invalid publication source URL/);
});

for (const target of ['https://ar-app-data.jkokavec.workers.dev/other-path', publication,
  automaticDataUrl(publication).replace('manifest.json', 'dates-index.json'), 'https://evil.invalid/manifest.json']) {
  test(`delivery redirect is rejected before following ${target}`, async t => {
    let requests = 0;
    mockFetch(t, async url => { requests++; return httpResponse(url, null, 302, { location: target }); });
    await assert.rejects(fetchBytes(publication, 100), /Unexpected publication redirect/);
    assert.equal(requests, 1);
  });
}

test('managed delivery refuses unexpected CDN redirects', async t => {
  const requested = automaticDataUrl(publication);
  const cdn = 'https://release-assets.githubusercontent.com/github-production-release-asset/123/asset?token=example';
  const calls = [];
  mockFetch(t, async (url, init) => {
    calls.push({ url, signal: init.signal });
    assert.equal(url, requested);
    return httpResponse(url, null, 302, { location: cdn });
  });
  await assert.rejects(fetchBytes(publication, 100), /Unexpected publication redirect/);
  assert.deepEqual(calls.map(call => call.url), [requested]);
});

test('other GitHub releases retain bounded approved CDN redirects and actual provenance', async t => {
  const source = publication.replace('yanniedog/AR-local', 'example/payload'), bytes = Buffer.from('{}');
  const cdn = 'https://release-assets.githubusercontent.com/github-production-release-asset/123/asset?token=example';
  const calls = [], transports = [];
  mockFetch(t, async (url, init) => {
    calls.push({ url, signal: init.signal });
    return url === source ? httpResponse(url, null, 302, { location: cdn }) : httpResponse(url, bytes);
  });
  assert.deepEqual(await fetchBytes(source, 100, 'example/payload', transports), bytes);
  assert.deepEqual(calls.map(call => call.url), [source, cdn]);
  assert.equal(calls[0].signal, calls[1].signal); // One deadline covers the entire acquisition.
  assert.deepEqual(transports, [{ source_url: source, requested_url: source, final_url: cdn, route: 'github_release' }]);
});

for (const target of ['https://evil.invalid/a', 'http://release-assets.githubusercontent.com/a',
  'https://user:secret@release-assets.githubusercontent.com/a', 'https://release-assets.githubusercontent.com:8443/a',
  publication, 'https://ar-app-data.jkokavec.workers.dev/v1/release/app-payload-latest/manifest.json']) {
  test(`direct GitHub redirect cannot escape its trusted publication route to ${target}`, async t => {
    let requests = 0;
    mockFetch(t, async url => { requests++; return httpResponse(url, null, 302, { location: target }); });
    await assert.rejects(fetchBytes(publication.replace('yanniedog/AR-local', 'example/payload'), 100, 'example/payload'),
      /Invalid publication source URL|Unexpected publication redirect/);
    assert.equal(requests, 1);
  });
}

test('direct GitHub redirect loops stop at the bounded hop limit', async t => {
  const source = publication.replace('yanniedog/AR-local', 'example/payload');
  let requests = 0;
  mockFetch(t, async url => { requests++; return httpResponse(url, null, 302, { location: source }); });
  await assert.rejects(fetchBytes(source, 100, 'example/payload'), /Unexpected publication redirect/);
  assert.equal(requests, 6);
});

test('an unexpectedly followed or missing response identity cannot be disguised as approved delivery', async t => {
  let responseUrl;
  mockFetch(t, async () => httpResponse(responseUrl, Buffer.from('{}')));
  for (responseUrl of [publication, 'https://evil.invalid/a', '']) {
    await assert.rejects(fetchBytes(publication, 100), /Unexpected publication response URL/);
  }
});

test('byte limits, HTTP failures, and aborts propagate without an alternate transport', async t => {
  let requests = 0;
  const timeout = new DOMException('deadline expired', 'TimeoutError');
  mockFetch(t, async url => {
    requests++;
    if (requests === 1) return httpResponse(url, Buffer.from('12345'));
    if (requests === 2) return httpResponse(url, null, 503);
    throw timeout;
  });
  await assert.rejects(fetchBytes(publication, 4), /byte limit/);
  await assert.rejects(fetchBytes(publication, 100), /HTTP 503/);
  await assert.rejects(fetchBytes(publication, 100), error => error.code === 'acquisition_unavailable' && error.cause === timeout);
  assert.equal(requests, 3);
});

function candidate(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-app-private-audit-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const manifest = JSON.parse(fs.readFileSync(path.join(sample, 'manifest.json')));
  // Unmodified retained CDR bytes; only publication descriptor metadata changes.
  manifest.tag = `app-payload-${manifest.run_date}`;
  for (const file of Object.values(manifest.files)) {
    fs.copyFileSync(path.join(sample, file.name), path.join(directory, file.name));
    file.url = `https://github.com/${manifest.repo}/releases/download/${manifest.tag}/${file.name}`;
  }
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  return { directory, manifest, opts: options(['--directory', directory]) };
}

function bankResponseCandidate(t) {
  const result = candidate(t), { directory, manifest } = result;
  const fixture = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures/bank-response-20261113');
  const core = JSON.parse(fs.readFileSync(path.join(fixture, 'core-subset.json')));
  manifest.run_date = core.run_date;
  manifest.tag = `app-payload-${core.run_date}`;
  manifest.files = {};
  const rows = Object.values(core.sections).flatMap(section => section.rates);
  manifest.counts = {
    rates: rows.length, products: new Set(rows.map(row => row.product_key)).size,
    providers: new Set(rows.map(row => row.provider)).size
  };
  for (const [key, name] of Object.entries({
    core: 'core-subset.json', details: 'details-subset.json',
    bank_history: 'bank-history.json', rba_calendar: 'rba-calendar.json'
  })) {
    writeJsonAsset(directory, manifest, key, JSON.parse(fs.readFileSync(path.join(fixture, name))));
  }
  const { detailSearchIndex } = require('../src/data/detailSearch.ts');
  const details = JSON.parse(fs.readFileSync(path.join(fixture, 'details-subset.json')));
  writeJsonAsset(directory, manifest, 'search_index', {
    schema_version: 1, run_date: core.run_date,
    products: Object.fromEntries(detailSearchIndex(details.products))
  });
  return result;
}

test('headless Bank response uses retained source and default projection without inventing historical evidence', async t => {
  const { opts } = bankResponseCandidate(t);
  const report = await audit(opts);
  const check = report.checks.find(row => row.id === 'bank-response-coverage');
  assert.equal(report.status, 'WARN');
  assert.deepEqual(report.checks.filter(row => !['pass', 'warn'].includes(row.status)).map(row => row.id).sort(),
    ['coverage-reconciliation', 'freshness-window']); // Deliberately omitted full-capture claims/schedule.
  assert.equal(report.checks.find(row => row.id === 'ribbon-reconciliation').status, 'pass');
  assert.equal(report.assets.bank_history.status, 'PASS');
  assert.equal(report.assets.rba_calendar.status, 'PASS');
  assert.equal(check.status, 'warn');
  assert.deepEqual(check.metrics, {
    coverageAvailable: true, runMatches: true, projectionAvailable: true,
    windows: 1, checked: 274, displayed: 1, knownMoves: 0, knownTiming: 0,
    unknownMoves: 274, unknownTiming: 274, noRecordedMove: 0, noProducts: 0,
    filteredHistory: 0, quarantinedHistory: 0, missingHistory: 1, missingBaseline: 273,
    historyGaps: 0, unverifiedFirstMoves: 0, unverifiedEvents: 0,
    coverageComplete: false, renderedCoverageVerified: false
  });
  assert.equal(report.historical_coverage_verified, null);
  assert.equal(report.publication_verified, false);
});

for (const key of ['bank_history', 'rba_calendar']) {
  test(`headless Bank response keeps missing ${key} unavailable`, async t => {
    const { opts, directory, manifest } = bankResponseCandidate(t);
    delete manifest.files[key];
    fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
    const check = (await audit(opts)).checks.find(row => row.id === 'bank-response-coverage');
    assert.equal(check.status, 'unavailable');
    assert.equal(check.metrics.coverageAvailable, false);
  });
  test(`headless Bank response keeps invalid ${key} unavailable`, async t => {
    const { opts, directory, manifest } = bankResponseCandidate(t);
    writeJsonAsset(directory, manifest, key, {});
    const report = await audit(opts);
    const check = report.checks.find(row => row.id === 'bank-response-coverage');
    assert.equal(check.status, 'unavailable');
    assert.equal(report.status, 'FAIL');
    assert.equal(report.assets[key].status, 'FAIL');
  });
}

test('headless Bank response rejects a different source observation date', async t => {
  const { opts, directory, manifest } = bankResponseCandidate(t);
  const history = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.bank_history.name)));
  history.run_date = '2026-11-12'; // Metadata-only negative control, no invented observations.
  history.run_dates[history.run_dates.length - 1] = history.run_date;
  writeJsonAsset(directory, manifest, 'bank_history', history);
  const check = (await audit(opts)).checks.find(row => row.id === 'bank-response-coverage');
  assert.equal(check.status, 'fail');
  assert.equal(check.metrics.runMatches, false);
});

test('matching metadata cannot hide a Bank timeline ending on an earlier observation', async t => {
  const { opts, directory, manifest } = bankResponseCandidate(t);
  const history = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.bank_history.name)));
  history.run_dates[history.run_dates.length - 1] = '2026-11-12';
  writeJsonAsset(directory, manifest, 'bank_history', history);
  const report = await audit(opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.bank_history.status, 'FAIL');
  assert.equal(report.checks.find(row => row.id === 'bank-response-coverage').status, 'unavailable');
});

test('unverified Bank history bytes never become headless coverage evidence', async t => {
  const { opts, directory, manifest } = bankResponseCandidate(t);
  fs.appendFileSync(path.join(directory, manifest.files.bank_history.name), ' ');
  const report = await audit(opts);
  assert.equal(report.assets.bank_history.status, 'FAIL');
  assert.equal(report.checks.find(row => row.id === 'bank-response-coverage').status, 'unavailable');
});

test('headless audit reconciles retained catalogue identities with explicit default-profile scope', async t => {
  const { opts, directory, manifest } = candidate(t);
  // The old bundled capture predates search-index publication. Derive its index
  // with the shipping indexer from unchanged retained detail records.
  const { detailSearchIndex } = require('../src/data/detailSearch.ts');
  const details = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.details.name)));
  const body = Buffer.from(JSON.stringify({
    schema_version: 1, run_date: manifest.run_date,
    products: Object.fromEntries(detailSearchIndex(details.products))
  }));
  const name = 'search-index.json';
  fs.writeFileSync(path.join(directory, name), body);
  manifest.files.search_index = {
    name, bytes: body.length, sha256: hash(body),
    url: `https://github.com/${manifest.repo}/releases/download/${manifest.tag}/${name}`
  };
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  const report = await audit(opts);
  const check = report.checks.find(row => row.id === 'catalogue-identity-coverage');
  assert.equal(check.status, 'warn');
  assert.equal(check.metrics.catalogueAvailable, true);
  assert.equal(check.metrics.headlessDefaultPreferences, true);
  const { DEFAULT_PREFS } = require('../src/data/storeTypes.ts');
  assert.equal(check.metrics.includeNonStandard, DEFAULT_PREFS.includeNonStandard);
  for (const section of ['Mortgage', 'Savings', 'TD']) {
    assert.equal(check.metrics[`${section}SelectedInterest`], DEFAULT_PREFS.interests.includes(section));
  }
  assert.ok(check.metrics.publishedProducts > 0);
  assert.equal(check.metrics.identityMismatches, 0);
  assert.equal(check.metrics.historyAvailable, null);
  assert.equal(check.metrics.historicalPixelsVerified, false);
  assert.equal(check.metrics.allProductsRendered, false);
  assert.equal(report.publication_verified, false);
  delete manifest.files.search_index;
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  const missing = await audit(opts);
  assert.equal(missing.checks.find(row => row.id === 'catalogue-identity-coverage').status, 'unavailable');
});

for (const products of [undefined, null, [], 'invalid', { retainedKey: null }]) {
  test(`malformed search products ${JSON.stringify(products)} yield failed evidence without aborting`, async t => {
    const { directory, manifest, opts } = candidate(t);
    writeJsonAsset(directory, manifest, 'search_index', { schema_version: 1, run_date: manifest.run_date, products });
    const report = await audit(opts);
    assert.equal(report.status, 'FAIL');
    assert.equal(report.assets.search_index.status, 'FAIL');
    assert.match(report.assets.search_index.error, /Invalid search-index payload/);
    assert.equal(report.checks.find(row => row.id === 'catalogue-identity-coverage').status, 'unavailable');
  });
}

test('duplicate retained rate identities fail the independent exact-tier check', async t => {
  const { directory, manifest, opts } = candidate(t);
  const core = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.core.name)));
  const rates = core.sections.Mortgage.rates;
  rates.push({ ...rates[0] });
  writeJsonAsset(directory, manifest, 'core', core);
  const report = await audit(opts);
  const check = report.checks.find(row => row.id === 'exact-tier-identities');
  assert.equal(check.status, 'fail');
  assert.ok(check.metrics.duplicateExactTiers > 0 || check.metrics.ambiguousMultiTierProducts > 0);
  assert.equal(report.status, 'FAIL');
});

test('private candidates verify local bytes without claiming public publication', async (t) => {
  const { directory, manifest, opts } = candidate(t);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = () => { throw new Error('Private audit attempted a network request'); };
  t.after(() => { globalThis.fetch = originalFetch; });
  const report = await audit(opts);
  assert.equal(report.acquisition, 'private_candidate');
  assert.equal(report.publication_verified, false);
  assert.equal(report.manifest_url, null);
  assert.equal(report.dates_index_sha256, null);
  assert.equal(report.manifest_sha256, hash(fs.readFileSync(path.join(directory, 'manifest.json'))));
  for (const [key, file] of Object.entries(manifest.files)) {
    assert.equal(report.assets[key].status, 'PASS');
    assert.equal(report.assets[key].sha256, file.sha256);
    assert.equal(report.assets[key].url, null);
  }
  // Retained historical freshness/coverage warnings must remain visible.
  assert.notEqual(report.status, 'PASS');
});

test('private audit rejects a changed candidate asset without downloading a fallback', async (t) => {
  const { directory, manifest, opts } = candidate(t);
  fs.appendFileSync(path.join(directory, manifest.files.core.name), ' ');
  const report = await audit(opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.core.status, 'FAIL');
});

test('private audit binds an explicitly requested date', async (t) => {
  const { opts } = candidate(t);
  await assert.rejects(audit({ ...opts, date: '2026-08-06' }), /Manifest run\/repository mismatch/);
});

test('private audit rejects unsafe descriptor paths before reading them', async (t) => {
  const { directory, manifest, opts } = candidate(t);
  manifest.files.core.name = '../core.json';
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  const report = await audit(opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.core.status, 'FAIL');
});

function detachedCandidate(t, editEnvelope = () => { }, editCatalogue = value => value, editCoreFile = () => { }) {
  const result = candidate(t), { directory, manifest } = result;
  editCoreFile(result);
  const core = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.core.name)));
  const details = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.details.name)));
  const catalogue = editCatalogue(upsertHistoricalCatalogueDay(null, core, details, {
    kind: 'published_core',
    core_sha256: manifest.files.core.sha256, details_sha256: manifest.files.details.sha256,
    manifest_sha256: hash(fs.readFileSync(path.join(directory, 'manifest.json')))
  }), core, details);
  const inner = Buffer.from(JSON.stringify(catalogue));
  const envelope = {
    schema_version: 1, run_date: manifest.run_date, core_sha256: manifest.files.core.sha256,
    catalogue: { sha256: hash(inner), bytes: inner.length, gzip_base64: gzipSync(inner).toString('base64') }
  };
  editEnvelope(envelope);
  const outer = gzipSync(Buffer.from(JSON.stringify(envelope)));
  const sha256 = hash(outer), name = `bank-rate-history-catalogue-${manifest.run_date}-${sha256.slice(0, 12)}.json.gz`;
  manifest.bank_rate_history_catalogue = {
    schema_version: 1, file: {
      name, sha256, bytes: outer.length,
      url: `https://github.com/${manifest.repo}/releases/download/${manifest.tag}/${name}`
    }
  };
  fs.writeFileSync(path.join(directory, name), outer);
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  return { ...result, catalogue };
}

test('private candidate audits detached history bytes and retained real catalogue outside legacy files', async (t) => {
  const { opts, manifest, catalogue } = detachedCandidate(t);
  assert.equal(manifest.files.bank_rate_history_catalogue, undefined);
  const report = await audit(opts), proof = report.assets.bank_rate_history_catalogue;
  assert.equal(proof.status, 'PASS');
  assert.equal(proof.sha256, manifest.bank_rate_history_catalogue.file.sha256);
  assert.equal(proof.catalogue_sha256, hash(Buffer.from(JSON.stringify(catalogue))));
  assert.equal(proof.observed_dates, 1);
  assert.equal(proof.acquisition, 'local_file');
  assert.equal(report.publication_verified, false);
  assert.equal(report.historical_coverage_verified, null);
  assert.equal(proof.source_selection.status, 'NOT_CHECKED');
  assert.equal(proof.source_selection.selected_heads_checked, false);
  assert.equal(report.checks.find(check => check.code === 'bank-history-selected-sources').status, 'warn');
});

for (const [bytes, expected] of [[611125, 'PASS'], [1024 * 1024, 'PASS'], [1024 * 1024 + 1, 'FAIL']]) {
  test(`detached history preserves finite startup ceiling at ${bytes} source bytes`, async t => {
    const value = detachedCandidate(t, () => { }, value => value, ({ directory, manifest }) => {
      const file = manifest.files.core, target = path.join(directory, file.name), original = fs.readFileSync(target);
      // Whitespace changes transport size only, never retained financial observations.
      const padded = Buffer.concat([original, Buffer.alloc(bytes - original.length, 32)]);
      fs.writeFileSync(target, padded);
      file.bytes = padded.length; file.sha256 = hash(padded);
      fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
    });
    const report = await audit(value.opts);
    assert.equal(report.assets.bank_rate_history_catalogue.status, expected);
  });
}

test('expanded startup allowance never permits eager embedded history', async t => {
  const value = detachedCandidate(t, () => { }, value => value, ({ directory, manifest }) => {
    const core = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.core.name)));
    core.bank_rate_history = {};
    writeJsonAsset(directory, manifest, 'core', core);
  });
  const report = await audit(value.opts);
  assert.equal(report.assets.bank_rate_history_catalogue.status, 'FAIL');
});

function publicCandidate(t, value, editIndex = () => { }, editRevision = () => { }, deliver = (_url, bytes) => bytes) {
  const { manifest, directory, catalogue } = value;
  const base = `https://github.com/${manifest.repo}/releases/download/`;
  manifest.tag = `app-payload-${manifest.run_date}-r000001`;
  for (const file of [...Object.values(manifest.files), ...(manifest.bank_rate_history_catalogue ? [manifest.bank_rate_history_catalogue.file] : [])]) file.url = `${base}${manifest.tag}/${file.name}`;
  const bundle = payloadBundleIdentity(manifest);
  manifest.payload_revision = {
    schema_version: 1, revision: 1, parent_revision: null,
    bundle_sha256: bundle, generation_id: `sha256-${bundle}`
  };
  editRevision(manifest.payload_revision);
  const manifestBytes = Buffer.from(JSON.stringify(manifest));
  const index = {
    schema_version: 1, revision_protocol: 1, dates: [...catalogue.run_dates],
    latest_date: manifest.run_date, min_date: catalogue.run_dates[0], count: catalogue.run_dates.length,
    revision_heads: Object.fromEntries(catalogue.run_dates.map(day => [day, {
      revision: 1, generation_id: manifest.payload_revision.generation_id, bundle_sha256: bundle,
      manifest_url: `${base}app-payload-${day}-r000001/manifest.json`,
      manifest_sha256: day === manifest.run_date ? hash(manifestBytes) : catalogue.sources[day]?.manifest_sha256 ?? 'd'.repeat(64),
    }]))
  };
  editIndex(index);
  const assets = new Map([[`${base}${manifest.tag}/manifest.json`, manifestBytes],
  [`${base}app-payload-latest/dates-index.json`, Buffer.from(JSON.stringify(index))],
  ...[...Object.values(manifest.files), ...(manifest.bank_rate_history_catalogue ? [manifest.bank_rate_history_catalogue.file] : []),
  ...(manifest.bank_rate_history_catalogue_packed ? [manifest.bank_rate_history_catalogue_packed.file] : []),
  ...(manifest.bank_rate_history_ready ? [manifest.bank_rate_history_ready.file] : [])].map(file =>
    [file.url ?? `${base}${manifest.tag}/${file.name}`, fs.readFileSync(path.join(directory, file.name))])]);
  const deliveredAssets = new Map([...assets].map(([url, bytes]) => [automaticDataUrl(url), bytes]));
  mockFetch(t, async url => {
    const clean = String(url).split('?')[0], bytes = deliveredAssets.get(clean);
    assert.ok(bytes, `Unexpected audit URL ${clean}`);
    return httpResponse(url, deliver(clean, bytes));
  });
  return options(['--repo', manifest.repo]);
}

test('an interrupted core download leaves public verification blocked', async t => {
  const value = detachedCandidate(t);
  const opts = publicCandidate(t, value, () => {}, () => {}, (url, bytes) => {
    if (url.endsWith('/' + value.manifest.files.core.name)) throw new TypeError('connection lost');
    return bytes;
  });
  const report = await audit(opts);
  assert.equal(report.status, 'BLOCKED');
  assert.equal(report.assets.core.status, 'BLOCKED');
  assert.equal(report.publication_verified, false);
});

test('an unreadable private core blocks acquisition without claiming a validation failure', async t => {
  const { directory, manifest, opts } = candidate(t);
  fs.unlinkSync(path.join(directory, manifest.files.core.name));
  const report = await audit(opts);
  assert.equal(report.assets.core.status, 'BLOCKED');
  assert.equal(report.status, 'BLOCKED');
  assert.equal(report.publication_verified, false);
});

function withNewerEdition(t, value, deliver) {
  const date = value.manifest.run_date;
  const later = new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10);
  let indexDigest;
  const opts = publicCandidate(t, value, index => {
    const head = index.revision_heads[date];
    index.revision_heads[later] = { ...head, manifest_url: head.manifest_url.replace(date, later) };
    index.dates.push(later);
    index.latest_date = later;
    index.count = index.dates.length;
    indexDigest = hash(Buffer.from(JSON.stringify(index)));
  }, undefined, deliver);
  return { opts: { ...opts, date }, indexDigest };
}

test('a dated public audit verifies an older edition and reports its age against the full index', async t => {
  const value = detachedCandidate(t);
  value.manifest.schedule = { next_due_utc: '2020-01-02T12:00:00Z' };
  const { opts, indexDigest } = withNewerEdition(t, value);
  const graceMs = 24 * 60 * 60 * 1000;
  const staleAfter = Date.parse(value.manifest.schedule.next_due_utc) + graceMs;
  const started = Date.now();
  const report = await audit(opts);
  const finished = Date.now();
  assert.equal(report.run_date, value.manifest.run_date);
  assert.equal(report.dates_index_sha256, indexDigest);
  assert.equal(report.checks.find(c => c.code === 'payload-run-identity').status, 'pass');
  const freshness = report.checks.find(c => c.code === 'freshness-window');
  assert.equal(freshness.status, 'warn');
  assert.equal(freshness.metrics.liveStatus, 'fail');
  assert.equal(freshness.metrics.graceMs, graceMs);
  assert.ok(freshness.metrics.overdueMs >= started - staleAfter);
  assert.ok(freshness.metrics.overdueMs <= finished - staleAfter);
  assert.equal(report.publication_verified, true);
});

test('the full index must stay unchanged during a dated audit', async t => {
  let reads = 0;
  const { opts } = withNewerEdition(t, detachedCandidate(t), (url, bytes) => {
    if (!url.endsWith('/dates-index.json') || ++reads === 1) return bytes;
    const index = JSON.parse(bytes);
    index.revision_heads[index.latest_date].manifest_sha256 = 'b'.repeat(64);
    return Buffer.from(JSON.stringify(index));
  });
  const report = await audit(opts);
  assert.equal(reads, 2);
  assert.equal(report.assets.dates_index.status, 'FAIL');
  assert.equal(report.publication_verified, false);
});

test('a newer head cannot authenticate changed bytes on the selected revision', async t => {
  const { opts } = withNewerEdition(t, detachedCandidate(t), (url, bytes) =>
    url.endsWith('/manifest.json') ? Buffer.concat([bytes, Buffer.from(' ')]) : bytes);
  await assert.rejects(audit(opts), /Selected manifest sha256 mismatch/);
});

test('losing the final index read prevents verification of a dated revision', async t => {
  let reads = 0;
  const { opts } = withNewerEdition(t, detachedCandidate(t), (url, bytes) => {
    if (url.endsWith('/dates-index.json') && ++reads === 2) throw new TypeError('connection lost');
    return bytes;
  });
  const report = await audit(opts);
  assert.equal(report.assets.dates_index.status, 'BLOCKED');
  assert.equal(report.publication_verified, false);
});

test('an invalid historical schedule remains a failure', async t => {
  const value = detachedCandidate(t);
  value.manifest.schedule = { next_due_utc: 'invalid' };
  const { opts } = withNewerEdition(t, value);
  const report = await audit(opts);
  assert.equal(report.checks.find(c => c.code === 'freshness-window').status, 'fail');
  assert.equal(report.publication_verified, false);
});

test('latest freshness stays mandatory even when explicitly requested by date', async t => {
  const value = detachedCandidate(t);
  value.manifest.schedule = { next_due_utc: '2020-01-02T12:00:00Z' };
  const opts = publicCandidate(t, value);
  for (const date of [null, value.manifest.run_date]) {
    const report = await audit({ ...opts, date });
    assert.equal(report.checks.find(c => c.code === 'freshness-window').status, 'fail');
    assert.equal(report.publication_verified, false);
  }
});

test('a valid date absent from the public index is a validation failure', async t => {
  const opts = publicCandidate(t, detachedCandidate(t));
  await assert.rejects(audit({ ...opts, date: '2000-01-01' }), error =>
    error.message === 'Requested date is not published' && error.code !== 'acquisition_unavailable');
});

test('a public audit without optional product evidence detects a superseded edition', async t => {
  let reads = 0;
  const opts = publicCandidate(t, detachedCandidate(t), undefined, undefined, (url, bytes) => {
    if (!url.endsWith('/dates-index.json') || ++reads === 1) return bytes;
    const index = JSON.parse(bytes);
    index.revision_heads[index.latest_date].manifest_sha256 = 'b'.repeat(64);
    return Buffer.from(JSON.stringify(index));
  });
  const report = await audit(opts);
  assert.equal(reads, 2);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.dates_index.status, 'FAIL');
  assert.equal(report.optional_product_criteria.status, 'ABSENT');
  assert.equal(report.publication_verified, false);
});

test('a proven rate validation failure takes precedence over an unrelated blocked download', async t => {
  const value = detachedCandidate(t, undefined, undefined, ({ directory, manifest }) => {
    const core = JSON.parse(fs.readFileSync(path.join(directory, manifest.files.core.name)));
    core.sections.Mortgage.rates[0].rate = 'unavailable';
    writeJsonAsset(directory, manifest, 'core', core);
  });
  const opts = publicCandidate(t, value, undefined, undefined, (url, bytes) => {
    if (url.endsWith('/' + value.manifest.files.details.name)) throw new TypeError('connection lost');
    return bytes;
  });
  const report = await audit(opts);
  assert.equal(report.assets.details.status, 'BLOCKED');
  assert.equal(report.checks.find(check => check.code === 'rate-values').status, 'fail');
  assert.equal(report.status, 'FAIL');
});

test('opened public delivery bytes still must match the immutable domain size and digest', async t => {
  const value = detachedCandidate(t);
  const opts = publicCandidate(t, value, () => { }, () => { }, (url, bytes) => {
    if (!url.endsWith('/' + value.manifest.files.core.name)) return bytes;
    const changed = Buffer.from(bytes); changed[0] ^= 1; return changed;
  });
  const report = await audit(opts);
  assert.equal(report.assets.core.status, 'FAIL');
  assert.match(report.assets.core.error, /Asset size\/hash mismatch/);
  assert.equal(report.publication_verified, false);
});

test('automatic public delivery does not waive unsupported legacy domain encryption', async t => {
  const value = detachedCandidate(t);
  value.manifest.files.core.enc = { alg: 'aes-256-gcm', key_id: '12345678' };
  const report = await audit(publicCandidate(t, value));
  assert.equal(report.assets.core.status, 'FAIL');
  assert.match(report.assets.core.error, /Invalid public asset descriptor/);
  assert.equal(report.publication_verified, false);
  assert.ok(!report.public_transport.some(item => item.source_url === value.manifest.files.core.url));
});

for (const acquisition of ['public', 'private']) test(`${acquisition} audit rejects a stale generation even when the selected head agrees`, async t => {
  const value = detachedCandidate(t);
  const publicOpts = publicCandidate(t, value, () => { }, revision => { revision.generation_id = `sha256-${'f'.repeat(64)}`; });
  assert.equal(value.manifest.payload_revision.bundle_sha256, payloadBundleIdentity(value.manifest));
  fs.writeFileSync(path.join(value.directory, 'manifest.json'), JSON.stringify(value.manifest));
  await assert.rejects(audit(acquisition === 'public' ? publicOpts : value.opts), /Detached history bundle identity mismatch/);
});

test('public audit exposes a superseded current source without comparing its prior edition to the repackaged core', async t => {
  const value = detachedCandidate(t), opts = publicCandidate(t, value);
  const report = await audit(opts), proof = report.assets.bank_rate_history_catalogue;
  assert.equal(proof.status, 'PASS'); // The declared archive bytes are authentic.
  assert.equal(report.publication_verified, true);
  assert.ok(report.public_transport.length >= 5);
  assert.ok(report.public_transport.every(value => value.route === 'cloudflare_service' &&
    value.source_url.startsWith('https://github.com/') && value.final_url === automaticDataUrl(value.source_url)));
  assert.equal(report.historical_coverage_verified, false);
  assert.equal(proof.source_selection.status, 'WARN');
  assert.deepEqual(proof.source_selection.superseded_dates, [value.manifest.run_date]);
  assert.equal(report.checks.find(check => check.code === 'bank-history-selected-sources').status, 'warn');
});

for (const state of ['matching', 'superseded', 'missing-head', 'missing-source']) test(`public archive selection reports ${state} historical observations`, async t => {
  const prior = '2026-08-04';
  const value = detachedCandidate(t, () => { }, (catalogue, core, details) => {
    const result = upsertHistoricalCatalogueDay(catalogue, { ...core, run_date: prior }, { ...details, run_date: prior },
      { kind: 'published_core', core_sha256: 'a'.repeat(64), details_sha256: 'b'.repeat(64), manifest_sha256: 'c'.repeat(64) });
    result.sources[core.run_date] = {
      kind: 'selected_contract', generation_id: 'current-source',
      contract_digest: 'e'.repeat(64), banks_sha256: 'f'.repeat(64), bytes: 123
    };
    if (state === 'missing-source') {
      delete result.sources[prior]; result.unavailable_dates[prior] = 'Source observation unavailable';
      for (const tiers of Object.values(result.sections)) for (const tier of tiers) tier.spans = tier.spans.flatMap(([start, count, rates, evidence]) =>
        start === 0 ? count > 1 ? [[1, count - 1, rates, evidence]] : [] : [[start, count, rates, evidence]]);
    }
    return result;
  });
  const opts = publicCandidate(t, value, index => {
    if (state === 'superseded') index.revision_heads[prior].manifest_sha256 = 'd'.repeat(64);
    if (state === 'missing-head') delete index.revision_heads[prior];
  });
  const report = await audit(opts), proof = report.assets.bank_rate_history_catalogue;
  assert.equal(proof.status, 'PASS');
  assert.equal(report.historical_coverage_verified, state === 'matching');
  assert.equal(proof.source_selection.independent_source_dates, 1);
  assert.deepEqual(proof.source_selection.missing_historical_dates, state === 'matching' ? [] : [prior]);
  assert.equal(proof.source_selection.status, state === 'matching' ? 'PASS' : 'WARN');
});

for (const [label, change] of [
  ['different core', value => { value.core_sha256 = 'f'.repeat(64); }],
  ['different day', value => { value.run_date = '2026-08-06'; }],
  ['inner digest mismatch', value => { value.catalogue.sha256 = 'f'.repeat(64); }],
  ['invalid base64', value => { value.catalogue.gzip_base64 += '\n'; }],
]) test(`private candidate rejects detached history ${label}`, async t => {
  const { opts } = detachedCandidate(t, change);
  const report = await audit(opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.bank_rate_history_catalogue.status, 'FAIL');
});

function addPacked(value, editEnvelope = () => { }, editInner = value => value) {
  const { directory, manifest, catalogue } = value;
  const inner = Buffer.from(JSON.stringify(editInner(packHistoricalBankRateCatalogue(catalogue))));
  const envelope = {
    schema_version: 1, run_date: manifest.run_date, core_sha256: manifest.files.core.sha256,
    catalogue: { sha256: hash(inner), bytes: inner.length, gzip_base64: gzipSync(inner).toString('base64') }
  };
  editEnvelope(envelope);
  const bytes = gzipSync(Buffer.from(JSON.stringify(envelope))), sha256 = hash(bytes);
  const name = `bank-rate-history-catalogue-packed-${manifest.run_date}-${sha256.slice(0, 12)}.json.gz`;
  manifest.bank_rate_history_catalogue_packed = { schema_version: 1, file: { name, sha256, bytes: bytes.length } };
  fs.writeFileSync(path.join(directory, name), bytes);
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  return value;
}

for (const acquisition of ['private', 'public']) test(`${acquisition} audit verifies both compact and legacy assets independently`, async t => {
  const value = addPacked(detachedCandidate(t));
  const report = await audit(acquisition === 'public' ? publicCandidate(t, value) : value.opts);
  for (const key of ['bank_rate_history_catalogue', 'bank_rate_history_catalogue_packed']) {
    assert.equal(report.assets[key].status, 'PASS');
    assert.equal(report.assets[key].sha256, value.manifest[key].file.sha256);
    assert.equal(report.assets[key].observed_dates, 1);
  }
  assert.notEqual(report.assets.bank_rate_history_catalogue.sha256, report.assets.bank_rate_history_catalogue_packed.sha256);
  if (acquisition === 'public') assert.ok(report.assets.bank_rate_history_catalogue_packed.url.includes('/app-payload-' + value.manifest.run_date + '-r000001/'));
});

for (const acquisition of ['private', 'public']) test(`${acquisition} audit verifies compact-only publication`, async t => {
  const value = addPacked(detachedCandidate(t));
  delete value.manifest.bank_rate_history_catalogue;
  fs.writeFileSync(path.join(value.directory, 'manifest.json'), JSON.stringify(value.manifest));
  const report = await audit(acquisition === 'public' ? publicCandidate(t, value) : value.opts);
  assert.equal(report.assets.bank_rate_history_catalogue_packed.status, 'PASS');
  assert.equal(report.assets.bank_rate_history_catalogue, undefined);
  assert.ok(report.checks.some(check => check.code === 'bank-history-selected-sources'));
});

for (const [failure, editEnvelope, editInner] of [
  ['oversized', value => { value.catalogue.bytes = 10 * 1024 * 1024 + 1; }],
  ['wrong core', value => { value.core_sha256 = 'f'.repeat(64); }],
  ['wrong digest', value => { value.catalogue.sha256 = 'f'.repeat(64); }],
  ['malformed DAG', undefined, () => ({ format: 'ar-history-dag-v1', root: 0, nodes: [[0, 'A']] })],
  ['legacy inner', undefined, () => ({ schema_version: 2 })],
]) test(`audit reports bad compact ${failure} independently from valid legacy`, async t => {
  const value = addPacked(detachedCandidate(t), editEnvelope, editInner);
  const report = await audit(value.opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.bank_rate_history_catalogue.status, 'PASS');
  assert.equal(report.assets.bank_rate_history_catalogue_packed.status, 'FAIL');
});

test('audit refuses stale compact-only bundle identity before reading optional asset', async t => {
  const value = addPacked(detachedCandidate(t));
  delete value.manifest.bank_rate_history_catalogue;
  const opts = publicCandidate(t, value, () => { }, revision => { revision.generation_id = `sha256-${'f'.repeat(64)}`; });
  await assert.rejects(audit(opts), /Detached history bundle identity mismatch/);
});

function addReady(value, edit = () => { }) {
  const { directory, manifest, catalogue } = value;
  const ready = compileHistoricalBankRateReady(catalogue, readyCompiler.sha256);
  edit(ready);
  const inner = Buffer.from(JSON.stringify(ready));
  const envelope = {
    schema_version: 1, run_date: manifest.run_date, core_sha256: manifest.files.core.sha256,
    catalogue: { sha256: hash(inner), bytes: inner.length, gzip_base64: gzipSync(inner).toString('base64') }
  };
  const bytes = gzipSync(Buffer.from(JSON.stringify(envelope))), sha256 = hash(bytes);
  const name = `bank-rate-history-ready-${manifest.run_date}-${sha256.slice(0, 12)}.json.gz`;
  manifest.bank_rate_history_ready = { schema_version: 1, file: { name, sha256, bytes: bytes.length } };
  fs.writeFileSync(path.join(directory, name), bytes);
  fs.writeFileSync(path.join(directory, 'manifest.json'), JSON.stringify(manifest));
  return value;
}
for (const acquisition of ['private', 'public']) test(`${acquisition} audit verifies prepared history and its compiler pin`, async t => {
  const value = addReady(detachedCandidate(t));
  const report = await audit(acquisition === 'public' ? publicCandidate(t, value) : value.opts);
  assert.equal(report.assets.bank_rate_history_ready.status, 'PASS');
  assert.equal(report.assets.bank_rate_history_ready.compiler_sha256, readyCompiler.sha256);
  assert.equal(report.assets.bank_rate_history_ready.observed_dates, 1);
});
test('audit rejects a prepared projection from an unrecognized compiler', async t => {
  const value = addReady(detachedCandidate(t), ready => { ready.compiler_sha256 = 'f'.repeat(64); });
  const report = await audit(value.opts);
  assert.equal(report.status, 'FAIL');
  assert.equal(report.assets.bank_rate_history_catalogue.status, 'PASS');
  assert.equal(report.assets.bank_rate_history_ready.status, 'FAIL');
});
