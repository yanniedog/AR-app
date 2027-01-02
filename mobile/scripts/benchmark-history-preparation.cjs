#!/usr/bin/env node
/* eslint-env node */
'use strict';

// Real shipped observations, exact application algorithms; Node is a regression
// proxy, never evidence of the Android/Hermes or mobile-browser acceptance time.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { performance } = require('node:perf_hooks');
const ts = require('typescript');
const { createHash } = require('node:crypto');
const { gunzipSync } = require('node:zlib');
const sourceRoot = path.resolve(__dirname, '../src');
require.extensions['.ts'] = (module, filename) => {
  if (!filename.startsWith(sourceRoot + path.sep)) throw new Error('Only checked-in app sources may be loaded');
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }, fileName: filename,
  }).outputText, filename);
};

const codec = require('../src/data/historicalBankRateCatalogueCompression.ts');
const { getWebHistoryCodec } = require('../src/data/historicalBankRateCatalogueWeb.ts');
const { prepareHistoricalBankRateReady, historicalBankRateSnapshotsAsync,
  cachedHistoricalBankRateSnapshots } = require('../src/data/historicalBankRateCatalogue.ts');
const { bankRateScope } = require('../src/data/bankRateOverview.ts');
const { EMPTY_PROFILE } = require('../src/data/profile.ts');
const { encodeDetachedHistoryBytes, decodeDetachedHistoryBytes } = require('../src/data/detachedHistoricalCatalogueBytes.ts');
const { productRatesFromHistoricalCatalogue } = require('../src/data/productHistoryCatalogue.ts');
const { buildProductHistoryFromRates, bestRatesForCore, productKeysForCore } = require('../src/data/productHistoryModel.ts');
const { normalizePublishedCore } = require('../src/data/publishedLoadingCorrections.ts');
const { sealCoreHistoryAsync } = require('../src/data/sectionIntegrity.ts');
const { yieldToUi } = require('../src/lib/yieldToUi.ts');

async function main() {
  const args = process.argv.slice(2);
  let snapshotPath = path.join(sourceRoot, 'data/historicalBankRateReady.snapshot.json');
  let mode = 'web-codec', maxMs = 5000, measureOnly = false, corePath, coreSha;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--snapshot' && args[i + 1]) snapshotPath = path.resolve(args[++i]);
    else if (args[i] === '--core' && args[i + 1]) corePath = path.resolve(args[++i]);
    else if (args[i] === '--core-sha' && args[i + 1]) coreSha = args[++i];
    else if (args[i] === '--max-ms' && args[i + 1]) maxMs = Number(args[++i]);
    else if (args[i] === '--portable') mode = 'portable';
    else if (args[i] === '--web-codec') mode = 'web-codec';
    else if (args[i] === '--measure-only') measureOnly = true;
    else throw new Error(`Unknown or incomplete argument: ${args[i]}`);
  }
  if (!Number.isFinite(maxMs) || maxMs <= 0) throw new Error('--max-ms must be positive');
  if (fs.statSync(snapshotPath).size > 24 * 1024 * 1024) throw new Error('Snapshot envelope exceeds input budget');
  const source = fs.readFileSync(snapshotPath, 'utf8');
  if (!corePath || !/^[0-9a-f]{64}$/.test(coreSha || '')) throw new Error('Exact actual published core and SHA required');
  const compressedCoreBytes = fs.statSync(corePath).size;
  if (compressedCoreBytes <= 0 || compressedCoreBytes > 2*1024*1024) throw new Error('Published core exceeds compressed budget');
  const compressedCore = fs.readFileSync(corePath);
  if (createHash('sha256').update(compressedCore).digest('hex') !== coreSha) throw new Error('Published core digest mismatch');
  const coreText = new TextDecoder('utf-8',{fatal:true}).decode(gunzipSync(compressedCore,{maxOutputLength:48*1024*1024}));
  const rawCore = JSON.parse(coreText);
  if (rawCore.schema_version !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(rawCore.run_date || '') ||
      !['Mortgage','Savings','TD'].every(section => Array.isArray(rawCore.sections?.[section]?.rates) && rawCore.sections[section].rates.length))
    throw new Error('Actual published core schema or section observations missing');
  const native = mode === 'web-codec' ? getWebHistoryCodec() : null;
  if (mode === 'web-codec' && !native) throw new Error('This Node runtime lacks the browser codec APIs');
  codec.configureHistoricalCatalogueCodec(native);
  let yields = 0;
  // Run the actual application's host-available processing scheduler. Node's native timer fallback is not an Android timing receipt.
  const yieldControl = async () => { yields++; await yieldToUi(0); };
  const timings = {};
  const measure = async (name, work) => {
    const started = performance.now();
    const result = await work();
    timings[name] = performance.now() - started;
    return result;
  };
  const coldStarted = performance.now();
  const envelope = await measure('envelope_parse_ms', () => JSON.parse(source));
  const decoded = await measure('decode_verify_parse_ms', () => codec.decompressCatalogueAsync(envelope, { yieldControl }));
  if (!decoded) throw new Error('Snapshot failed transport verification');
  const prepared = await measure('validate_prepare_ms', () => prepareHistoricalBankRateReady(decoded));
  const catalogue = prepared?.catalogue;
  if (!prepared) throw new Error('Snapshot failed catalogue validation');
  // Bind the actual current published edition; never invent a date or empty rate core.
  if (rawCore.run_date < catalogue.run_dates.at(-1)) throw new Error('Actual core predates bundled history');
  const core = await measure('normalize_actual_core_ms', async () => {
    await sealCoreHistoryAsync(rawCore,yieldControl);
    return normalizePublishedCore(rawCore,{coreSha256:coreSha}).core;
  });
  const scope = bankRateScope(Object.fromEntries(['Mortgage','Savings','TD'].map(section=>[section,core.sections[section].rates])));
  const filters = { profileFilters: EMPTY_PROFILE, interests: ['Mortgage', 'Savings', 'TD'], includeNonStandard: false };
  const ready = await measure('profile_aggregate_ms', () => historicalBankRateSnapshotsAsync(prepared, core, scope, filters, yieldControl));
  const productRates = await measure('product_projection_ms', () => productRatesFromHistoricalCatalogue(prepared,
    envelope.source_index, catalogue.run_dates, () => true, yieldControl));
  const keys = productKeysForCore(core);
  const currentRates = bestRatesForCore(core,keys);
  if (!currentRates.size) throw new Error('No actual current product rates');
  productRates.set(core.run_date,currentRates);
  const dates = [...new Set([...catalogue.run_dates,core.run_date])].sort();
  const ledger = await measure('product_ledger_ms', () => buildProductHistoryFromRates(productRates, keys,
    dates, core.run_date, undefined, coreSha));
  const expectedKeys = new Set(Object.values(decoded.products).flatMap(products=>products.map(([key])=>key)));
  for (const key of currentRates.keys()) expectedKeys.add(key);
  if ([...expectedKeys].some(key=>!Object.hasOwn(ledger.products,key)) || Object.keys(ledger.products).length!==expectedKeys.size)
    throw new Error('Prepared product ledger lost or invented observed products');
  const currentPosition=ledger.run_dates.indexOf(core.run_date);
  for (const [key,rate] of currentRates) if (ledger.products[key][currentPosition]!==rate) throw new Error('Actual current product rate not preserved');
  // The compressed snapshot approximates detached transport size. Exercise the
  // shipping cache byte codecs as well: fixed per-block timers previously hid
  // seconds of work outside this preparation budget. Disk IO is still excluded.
  const cacheInput = Buffer.from(envelope.gzip_base64, 'base64');
  const encodedCache = await measure('cache_encode_ms', () => encodeDetachedHistoryBytes(cacheInput, yieldControl));
  const decodedCache = await measure('cache_decode_ms', () => decodeDetachedHistoryBytes(encodedCache, yieldControl));
  if (!decodedCache || !Buffer.from(decodedCache).equals(cacheInput) || encodedCache !== cacheInput.toString('base64')) {
    throw new Error('Cache byte codecs must preserve the exact authenticated transport bytes');
  }
  timings.cold_ready_ms = performance.now() - coldStarted;
  const coldYields = yields;
  const warmPrepared = await measure('warm_prepare_ms', () => prepareHistoricalBankRateReady(decoded));
  const warm = await measure('warm_ready_ms', () => historicalBankRateSnapshotsAsync(warmPrepared, core, scope, filters, yieldControl));
  const cached = await measure('cached_ready_ms', () => cachedHistoricalBankRateSnapshots(prepared, core, scope, filters));
  if (warmPrepared !== prepared || warm !== ready || cached !== ready || yields !== coldYields) {
    throw new Error('Warm preparation must reuse the exact ready result without more background work');
  }
  const featureFilters = { ...filters, interests: ['Mortgage'],
    profileFilters: { ...EMPTY_PROFILE, accountFeatures: ['OFFSET'] } };
  await measure('required_feature_profile_ms', () => historicalBankRateSnapshotsAsync(prepared, core, scope, featureFilters, yieldControl));
  const compressedBytes = Buffer.from(envelope.gzip_base64, 'base64').length;
  const budgets = { cold_ready_ms: maxMs, profile_change_ms: maxMs, decoded_bytes: 4 * 1024 * 1024, compressed_bytes: 1024 * 1024 };
  const checks = { processing: timings.cold_ready_ms <= maxMs,
    required_feature_profile: timings.required_feature_profile_ms <= maxMs,
    decoded_size: envelope.bytes <= budgets.decoded_bytes, compressed_size: compressedBytes <= budgets.compressed_bytes,
    warm_identity_reused: true, exact_cache_bytes_reused: true };
  const result = {
    kind: 'prepared-history-regression-proxy', timestamp: new Date().toISOString(),
    environment: { runtime: process.version, engine: `V8 ${process.versions.v8}`, platform: process.platform,
      arch: process.arch, cpu: os.cpus()[0]?.model, codec: mode, scheduler: 'actual production yieldToUi(0), host runtime capability' },
    snapshot: { file: path.relative(path.resolve(__dirname, '..'), snapshotPath), sha256: envelope.sha256,
      format: decoded.format ?? `schema-${decoded.schema_version}`, decoded_bytes: envelope.bytes,
      compressed_bytes: compressedBytes, calendar_dates: catalogue.run_dates.length,
      observed_dates: Object.keys(catalogue.sources).length, compiler_sha256: decoded.compiler_sha256,
      cohorts: Object.fromEntries(Object.entries(decoded.sections).map(([section, cohorts]) => [section, cohorts.length])),
      products: Object.fromEntries(Object.entries(decoded.products).map(([section, products]) => [section, products.length])) },
    actual_core: { date:core.run_date, sha256:coreSha, compressed_bytes:compressedCoreBytes, rows:Object.fromEntries(Object.entries(core.sections).map(([section,value])=>[section,value.rates.length])), current_products:currentRates.size },
    timings: Object.fromEntries(Object.entries(timings).map(([key, value]) => [key, Number(value.toFixed(3))])),
    yields: { cold: coldYields, profile_change: yields - coldYields }, budgets, checks,
    cache_proxy: { bytes: cacheInput.length, source: 'compressed snapshot approximates detached transport size',
      included_in_processing_budget: ['encode', 'decode'] },
    passed: Object.values(checks).every(Boolean), measure_only: measureOnly,
    device_acceptance: 'unverified',
    exclusions: ['network', 'core decompression and initial JSON parse', 'filesystem latency', 'module initialization', 'cache persistence', 'React rendering', 'Android/Hermes and mobile-browser runtime'],
  };
  console.log(JSON.stringify(result, null, 2));
  if (!result.passed && !measureOnly) process.exitCode = 1;
}

// Real host deadline keeps the CLI alive while production fallback uses unref'ed timers.
const deadline=setTimeout(()=>{ console.error("Actual history benchmark exceeded 120s host deadline"); process.exit(1); },120_000);
main().catch(error => { console.error(error.stack ?? error); process.exitCode = 1; }).finally(()=>clearTimeout(deadline));
