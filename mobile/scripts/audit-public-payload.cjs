#!/usr/bin/env node
'use strict';

// Execute the shipping app's pure TypeScript validators in Node, without
// importing Expo or using the device cache. No generated source is checked in.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const { execFileSync } = require('node:child_process');
const ts = require('typescript');
const sourceRoot = path.resolve(__dirname, '../src');
const bankArtworkRoot = path.resolve(__dirname, '../assets/banks');
// Selectors import the real offline branding map. Node retains file identities;
// it does not decode/render artwork or claim native image acceptance.
require.extensions['.png'] = (module, filename) => {
  if (!filename.startsWith(bankArtworkRoot + path.sep)) throw new Error('Audit may only load bundled bank artwork');
  module.exports = { uri: filename };
};
require.extensions['.ts'] = (module, filename) => {
  if (!filename.startsWith(sourceRoot + path.sep)) throw new Error('Audit may only load checked-in app sources');
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filename,
  });
  module._compile(output.outputText, filename);
};
const { evaluateAppHealthDataQuality } = require('../src/lib/appHealth/dataQuality.ts');
const { appHealthCatalogueSnapshot } = require('../src/lib/performanceAuditCatalogueSnapshot.ts');
const { bankResponseAuditSnapshot } = require('../src/lib/performanceAuditDataSnapshot.ts');
const { normalizeBankInsightsPayload } = require('../src/data/bankInsights.ts');
const { normalizeRbaCalendar } = require('../src/data/rbaCalendar.ts');
const { DEFAULT_PREFS } = require('../src/data/storeTypes.ts');
const { publishedV1SourceContract } = require('../src/lib/appHealth/v1Contract.ts');
const { normalizeCoreWithIntegrity } = require('../src/data/sectionIntegrity.ts');
const { parseDatesIndex } = require('../src/data/datesIndex.ts');
const { assertRevisionManifest, validateRevisionHead } = require('../src/data/payloadRevision.ts');
const { payloadBundleIdentity } = require('../src/data/payloadBundleIdentity.ts');
const { isValidCalendarDate } = require('../src/lib/calendarDate.ts');
const { withinStartupCoreBudget } = require('../src/data/payloadNetworkBudget.ts');
const { automaticDataUrl } = require('../src/lib/automaticDataAccess.ts');
const { isReleaseTransport } = require('../src/lib/releaseTransport.ts');
const { validateLegacyHistoricalCatalogueDescriptor, validatePackedHistoricalCatalogueDescriptor, validateReadyHistoricalDescriptor,
  validateDetachedHistoricalCatalogueEnvelope, PACKED_HISTORY_MAX_DECODED } = require('../src/data/detachedHistoricalBankRateCatalogueWire.ts');
const { validateHistoricalBankRateCatalogue } = require('../src/data/historicalBankRateCatalogueWire.ts');
const { unpackHistoricalBankRateCatalogue } = require('../src/data/historicalBankRateCataloguePacked.ts');
const { validateAcceptedHistoricalBankRateReady: validateHistoricalBankRateReadyForApp } = require('../src/data/historicalBankRateReadyAcceptance.ts');
const { validatePublicRateCapability, validatePublicRateDiscovery, validatePublicRateIndex, validatePublicRateShard,
  PUBLIC_RATE_INDEX_DECODED, PUBLIC_RATE_SHARD_DECODED } = require('../src/data/publicRateWire.ts');
const { auditProductEvidence } = require('./audit-product-evidence.cjs');
const { auditProductCriteria } = require('./audit-product-criteria.cjs');

const hash = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const MAX_COMPRESSED = 64 * 1024 * 1024;
const MAX_DECODED = 192 * 1024 * 1024;

function validateSearchIndex(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.schema_version !== 1 ||
      !isValidCalendarDate(value.run_date) || !value.products || typeof value.products !== 'object' ||
      Array.isArray(value.products) || Object.entries(value.products).some(([key, text]) => !key || typeof text !== 'string')) {
    throw new Error('Invalid search-index payload');
  }
}

function normalizeBankAuditAsset(key, decoded, observations, evidence) {
  if (!Object.hasOwn(decoded, key)) return null;
  try {
    const value = key === 'bank_history'
      ? normalizeBankInsightsPayload(decoded[key]) : normalizeRbaCalendar(decoded[key]);
    if (!value) throw new Error(`Invalid ${key} payload`);
    if (key === 'bank_history' && value.run_dates.at(-1) !== value.run_date) {
      throw new Error('Bank history timeline does not end at its observation date');
    }
    return value;
  } catch {
    evidence[key] = { ...evidence[key], status: 'FAIL', error: `Invalid ${key} observation` };
    observations[key] = { state: 'failed' };
    return null;
  }
}

function publicationSource(source, repo) {
  const url = new URL(source);
  const prefix = `/${repo}/releases/download/`;
  const parts = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length).split('/') : [];
  if (url.origin !== 'https://github.com' || url.username || url.password || url.hash || parts.length !== 2 ||
      !/^app-payload-(?:latest|\d{4}-\d{2}-\d{2}(?:-r\d{6})?)$/.test(parts[0]) ||
      !/^[A-Za-z0-9][A-Za-z0-9_.-]*\.json(?:\.gz(?:\.enc)?)?$/.test(parts[1]) || parts[1].includes('..') ||
      [...url.searchParams.keys()].some(key => key !== '_')) throw new Error('Invalid publication source URL');
  return url.href;
}

function acquisitionError(message, cause) {
  const error = new Error(message, { cause });
  error.code = 'acquisition_unavailable';
  return error;
}

function unavailableFile(error) {
  return ['ENOENT', 'ENOTDIR', 'EACCES', 'EPERM', 'EIO'].includes(error.code);
}
async function fetchBytes(source, maxBytes, repo = 'yanniedog/AR-local', transports = [], timeoutMs = 60000) {
  const url = publicationSource(source, repo);
  if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0 || maxBytes > MAX_COMPRESSED) throw new Error('Invalid publication byte limit');
  // Use the shipping app's Cloudflare service. Canonical identities and
  // manifest byte counts/hashes still describe the exact published domain bytes.
  const delivery = automaticDataUrl(url);
  const requested = delivery ?? url;
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 60000) throw new Error('Invalid publication timeout');
  const signal = AbortSignal.timeout(timeoutMs);
  let target = requested;
  for (let redirects = 0; ; redirects++) {
    const response = await fetch(target, { cache: 'no-store', redirect: 'manual', signal })
      .catch(error => { throw acquisitionError(error.message, error); });
    const cancel = async () => { await response.body?.cancel?.().catch(() => {}); };
    if (response.url !== target) { await cancel(); throw new Error('Unexpected publication response URL'); }
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      await cancel();
      const location = response.headers.get('location');
      // The fixed raw data route returns bytes directly; never follow it to an
      // encrypted legacy release, another branch or an alternate service.
      if (delivery || redirects >= 5 || !location) throw new Error('Unexpected publication redirect');
      const next = new URL(location, target);
      if (next.protocol !== 'https:' || next.port || next.username || next.password || next.hash ||
          !['github.com', 'objects.githubusercontent.com', 'release-assets.githubusercontent.com'].includes(next.hostname)) {
        throw new Error('Unexpected publication redirect');
      }
      if (next.hostname === 'github.com') publicationSource(next.href, repo);
      target = next.href;
      continue;
    }
    if (!response.ok) {
      await cancel();
      const error = acquisitionError(`HTTP ${response.status}: ${target}`);
      error.status = response.status;
      error.retryAfter = response.headers?.get?.('retry-after') ?? null;
      throw error;
    }
    if (!response.body) throw acquisitionError('Publication response has no body');
    const chunks = [];
    let size = 0;
    try {
      for await (const chunk of response.body) {
        size += chunk.length;
        if (size > maxBytes) throw new Error('Publication response exceeds byte limit');
        chunks.push(chunk);
      }
    } catch (error) {
      if (size > maxBytes) throw error;
      throw acquisitionError(error.message, error);
    }
    const bytes = Buffer.concat(chunks);
    if (isReleaseTransport(bytes)) throw new Error('Publication delivery returned unopened ARE2 transport');
    transports.push({ source_url: url, requested_url: requested, final_url: response.url,
      route: delivery ? 'cloudflare_service' : 'github_release' });
    return bytes;
  }
}

function options(args) {
  const out = { repo: 'yanniedog/AR-local', date: null, output: null, directory: null };
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].replace(/^--/, '');
    if (!Object.hasOwn(out, key) || !args[i + 1]) throw new Error('Usage: audit-public-payload.cjs [--repo owner/repo] [--date YYYY-MM-DD] [--directory private-candidate] [--output report.json]');
    out[key] = args[i + 1];
  }
  if (!/^[\w.-]+\/[\w.-]+$/.test(out.repo) || (out.date && !isValidCalendarDate(out.date))) throw new Error('Invalid repository or date');
  return out;
}

function privateFile(directory, name, maxBytes) {
  if (typeof name !== 'string' || !/^[A-Za-z0-9_.-]+$/.test(name)) throw new Error('Unsafe candidate filename');
  const filename = path.join(directory, name);
  try {
    const stat = fs.lstatSync(filename);
    if (!stat.isFile() || stat.nlink !== 1 || fs.realpathSync(filename) !== filename || stat.size > maxBytes) {
      throw new Error('Candidate file must be a bounded, unique regular file');
    }
    const bytes = fs.readFileSync(filename);
    if (bytes.length > maxBytes) throw new Error('Candidate file exceeds byte limit');
    return bytes;
  } catch (error) {
    if (unavailableFile(error)) throw acquisitionError(error.message, error);
    throw error;
  }
}

function historySourceSelection(catalogue, manifest, index) {
  const checked = !!index?.revision_heads;
  const published = Object.entries(catalogue.sources).filter(([, source]) => source.kind === 'published_core');
  const superseded = checked ? published.filter(([day, source]) =>
    source.manifest_sha256 !== index.revision_heads[day]?.manifest_sha256).map(([day]) => day) : [];
  const rejected = new Set(superseded);
  // The live core supplies today's rates separately. This check describes the
  // archive, not whether a bundled fallback could subsequently fill its gaps.
  const dates = [...new Set([...catalogue.run_dates, ...(index?.dates ?? [])])].filter(day => day < manifest.run_date);
  const missing = dates.filter(day => !catalogue.sources[day] || catalogue.unavailable_dates[day] || rejected.has(day));
  return { status: !checked ? 'NOT_CHECKED' : superseded.length || missing.length ? 'WARN' : 'PASS',
    selected_heads_checked: checked, published_source_dates: published.length,
    matched_selected_dates: checked ? published.length - superseded.length : null,
    superseded_dates: superseded.sort(), missing_historical_dates: missing.sort(),
    independent_source_dates: Object.keys(catalogue.sources).length - published.length };
}

async function audit(opts) {
  const transports = [];
  let acquisitionBlocked = false;
  const publicBytes = async (url, limit, timeoutMs) => {
    try { return await fetchBytes(url, limit, opts.repo, transports, timeoutMs); }
    catch (error) {
      if (error.code === 'acquisition_unavailable') acquisitionBlocked = true;
      throw error;
    }
  };
  const base = `https://github.com/${opts.repo}/releases/download/`;
  const contract = publishedV1SourceContract({
    repo: opts.repo, rollingTag: 'app-payload-latest',
    manifestUrl: `${base}app-payload-latest/manifest.json`,
    datesIndexUrl: `${base}app-payload-latest/dates-index.json`,
    datedTagPrefix: 'app-payload-', schema: 1,
  });
  const directory = opts.directory ? fs.realpathSync(path.resolve(opts.directory)) : null;
  const indexBytes = directory ? null : await publicBytes(`${contract.datesIndexUrl}?_=${Date.now()}`, 4 * 1024 * 1024);
  const index = indexBytes ? parseDatesIndex(JSON.parse(indexBytes.toString('utf8')), opts.repo) : null;
  if (!directory && !index) throw new Error('Invalid dates index');
  const selectedDate = opts.date ?? index?.latest_date;
  if (index && !index.dates.includes(selectedDate)) throw new Error('Requested date is not published');
  const head = index?.revision_heads?.[selectedDate];
  const manifestUrl = directory ? null : head?.manifest_url ?? (opts.date ? `${base}app-payload-${selectedDate}/manifest.json` : contract.manifestUrl);
  const manifestBytes = directory ? privateFile(directory, 'manifest.json', 4 * 1024 * 1024) : await publicBytes(manifestUrl, 4 * 1024 * 1024);
  if (head && hash(manifestBytes) !== head.manifest_sha256) throw new Error('Selected manifest sha256 mismatch');
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const date = selectedDate ?? manifest.run_date;
  if (!isValidCalendarDate(date)) throw new Error('Invalid candidate date');
  if (head) assertRevisionManifest(manifest, head, date, opts.repo);
  if (directory && manifest.payload_revision) {
    const revision = manifest.payload_revision;
    const binding = validateRevisionHead({ ...revision, manifest_sha256: hash(manifestBytes),
      manifest_url: `${base}${manifest.tag}/manifest.json` }, date, opts.repo);
    assertRevisionManifest(manifest, binding, date, opts.repo);
  }
  if (manifest.run_date !== date || manifest.repo !== opts.repo) throw new Error('Manifest run/repository mismatch');
  if ((manifest.bank_rate_history_catalogue || manifest.bank_rate_history_catalogue_packed || manifest.bank_rate_history_ready || manifest.public_rate_catalogue) && manifest.payload_revision) {
    const bundle = payloadBundleIdentity(manifest);
    if (manifest.payload_revision.bundle_sha256 !== bundle ||
        manifest.payload_revision.generation_id !== `sha256-${bundle}`) throw new Error(manifest.public_rate_catalogue ? 'Detached public pricing bundle identity mismatch' : 'Detached history bundle identity mismatch');
  }
  const decoded = {};
  const evidence = {};
  const observations = {};
  for (const [key, file] of Object.entries(manifest.files)) {
    try {
      if (!file || !Number.isSafeInteger(file.bytes) || file.bytes <= 0 || file.bytes > MAX_COMPRESSED ||
          !/^[a-f0-9]{64}$/.test(file.sha256) || typeof file.name !== 'string' ||
          !/^[A-Za-z0-9_.-]+$/.test(file.name) || !file.url.startsWith(base) ||
          new URL(file.url).pathname.split('/').pop() !== file.name || file.enc) throw new Error('Invalid public asset descriptor');
      const bytes = directory ? privateFile(directory, file.name, Math.min(MAX_COMPRESSED, file.bytes + 1))
        : await publicBytes(file.url, Math.min(MAX_COMPRESSED, file.bytes + 1));
      const digest = hash(bytes);
      if (bytes.length !== file.bytes || digest !== file.sha256) throw new Error('Asset size/hash mismatch');
      const body = bytes[0] === 0x1f && bytes[1] === 0x8b ? zlib.gunzipSync(bytes, { maxOutputLength: MAX_DECODED }) : bytes;
      const value = JSON.parse(body.toString('utf8'));
      if (key === 'search_index') validateSearchIndex(value);
      decoded[key] = value;
      evidence[key] = { status: 'PASS', url: directory ? null : file.url, sha256: digest, bytes: bytes.length,
        decoded_bytes: body.length, acquisition: directory ? 'local_file' : 'public_http' };
      observations[key] = { state: 'ready', runDate: decoded[key].run_date ?? null, itemCount: null };
    } catch (error) {
      evidence[key] = { status: error.code === 'acquisition_unavailable' ? 'BLOCKED' : 'FAIL', error: error.message };
      observations[key] = { state: 'failed' };
    }
  }
  for (const [key, validateDescriptor] of [
    ['bank_rate_history_catalogue', validateLegacyHistoricalCatalogueDescriptor],
    ['bank_rate_history_catalogue_packed', validatePackedHistoricalCatalogueDescriptor],
    ['bank_rate_history_ready', validateReadyHistoricalDescriptor],
  ]) {
    if (manifest[key] === undefined) continue;
    const packed = key === 'bank_rate_history_catalogue_packed';
    const ready = key === 'bank_rate_history_ready';
    try {
      const file = validateDescriptor(manifest, opts.repo);
      if (!file || file.enc) throw new Error('Invalid or encrypted detached history descriptor');
      if (ready && file.bytes > 1024 * 1024) throw new Error('Prepared history exceeds transport byte budget');
      if (!withinStartupCoreBudget(manifest.files.core.bytes) || decoded.core?.bank_rate_history !== undefined ||
          decoded.core?.bank_rate_history_catalogue !== undefined || decoded.core?.bank_rate_history_catalogue_packed !== undefined ||
          decoded.core?.bank_rate_history_ready !== undefined) throw new Error('Detached history must preserve the compact startup core');
      const bytes = directory ? privateFile(directory, file.name, file.bytes + 1) : await publicBytes(file.url, file.bytes + 1);
      if (bytes.length !== file.bytes || hash(bytes) !== file.sha256) throw new Error('Detached history asset size/hash mismatch');
      const envelope = zlib.gunzipSync(bytes, { maxOutputLength: (ready ? 2 : 24) * 1024 * 1024 });
      const archive = validateDetachedHistoricalCatalogueEnvelope(JSON.parse(envelope.toString('utf8')), manifest);
      if (!archive) throw new Error('Detached history envelope binding mismatch');
      if (packed && archive.bytes > PACKED_HISTORY_MAX_DECODED) throw new Error('Packed history exceeds processing byte budget');
      if (ready && archive.bytes > 4 * 1024 * 1024) throw new Error('Prepared history exceeds processing byte budget');
      const compressed = Buffer.from(archive.gzip_base64, 'base64');
      if (!compressed.length || compressed.length > 16 * 1024 * 1024 || compressed.toString('base64') !== archive.gzip_base64) {
        throw new Error('Detached history archive base64 is invalid');
      }
      const body = zlib.gunzipSync(compressed, { maxOutputLength: archive.bytes });
      if (body.length !== archive.bytes || hash(body) !== archive.sha256) throw new Error('Detached history catalogue size/hash mismatch');
      const decodedCatalogue = JSON.parse(body.toString('utf8'));
      if (packed && decodedCatalogue?.format !== 'ar-history-dag-v1') throw new Error('Packed history capability requires the compact format');
      const catalogue = ready ? decodedCatalogue : unpackHistoricalBankRateCatalogue(decodedCatalogue);
      if (!(ready ? validateHistoricalBankRateReadyForApp(catalogue) : validateHistoricalBankRateCatalogue(catalogue)) ||
          catalogue.run_dates.some(day => day > manifest.run_date)) throw new Error('Detached history catalogue is invalid');
      evidence[key] = { status: 'PASS', url: directory ? null : file.url, sha256: file.sha256, bytes: bytes.length,
        decoded_bytes: envelope.length, catalogue_sha256: archive.sha256, catalogue_bytes: body.length,
        observed_dates: Object.keys(catalogue.sources).length, calendar_dates: catalogue.run_dates.length,
        unavailable_dates: Object.keys(catalogue.unavailable_dates).length,
        source_selection: historySourceSelection(catalogue, manifest, index),
        [ready ? 'cohorts' : 'tiers']: Object.fromEntries(Object.entries(catalogue.sections).map(([section, tiers]) => [section, tiers.length])),
        ...(ready ? { compiler_sha256: catalogue.compiler_sha256,
          products: Object.fromEntries(Object.entries(catalogue.products).map(([section, products]) => [section, products.length])) } : {}),
        acquisition: directory ? 'local_file' : 'public_http' };
    } catch (error) { evidence[key] = { status: error.code === 'acquisition_unavailable' ? 'BLOCKED' : 'FAIL', error: error.message }; }
  }
  if (manifest.public_rate_catalogue !== undefined) {
    try {
      const capability = validatePublicRateCapability(manifest, opts.repo);
      if (!capability || decoded.core?.public_rate_catalogue !== undefined) throw new Error('Public pricing must preserve the compact startup core');
      const acquirePricing = async (file, maximum) => {
        const bytes = directory ? privateFile(directory, file.name, file.bytes + 1) : await publicBytes(file.url, file.bytes + 1);
        if (bytes.length !== file.bytes || hash(bytes) !== file.sha256 || bytes[0] !== 0x1f || bytes[1] !== 0x8b) throw new Error('Public pricing asset size/hash/encoding mismatch');
        const body = zlib.gunzipSync(bytes, { maxOutputLength: maximum });
        if (body.length !== file.decodedBytes) throw new Error('Public pricing decoded size mismatch');
        return JSON.parse(body.toString('utf8'));
      };
      const pricingIndex = validatePublicRateIndex(await acquirePricing(capability.index, PUBLIC_RATE_INDEX_DECODED), manifest);
      const programmes = [], references = [], evidenceIds = new Set(), feeSets = new Map(), products = [...pricingIndex.products];
      const assets = [...capability.shards].sort((a, b) => Number(pricingIndex.routes?.some(route => route.name === b.name && route.kind === 'discovery'))
        - Number(pricingIndex.routes?.some(route => route.name === a.name && route.kind === 'discovery')));
      for (const asset of assets) {
        const shard = validatePublicRateShard(await acquirePricing(asset, PUBLIC_RATE_SHARD_DECODED), manifest, pricingIndex, asset, products);
        for (const product of shard.products ?? []) {
          if (products.some(item => item.productId === product.productId || item.productKey === product.productKey)) throw new Error('Conflicting public product identity');
          products.push(product);
        }
        programmes.push(...shard.programmes); references.push(...shard.referenceRates);
        for (const set of shard.feeSets ?? []) {
          const existing = feeSets.get(set.feeSetId);
          if (existing && JSON.stringify(existing) !== JSON.stringify(set)) throw new Error('Conflicting public fee set');
          feeSets.set(set.feeSetId, set);
        }
        shard.evidence.forEach(item => evidenceIds.add(item.evidenceId));
      }
      validatePublicRateDiscovery(pricingIndex, products);
      products.forEach(product => { if (product.sourceEvidence) evidenceIds.add(product.sourceEvidence.evidenceId); });
      const declared = new Set(programmes.map(item => item.programmeId));
      if (products.some(product => product.programmeIds.some(id => !declared.has(id)))) throw new Error('Public pricing programme missing from declared shards');
      for (const programme of programmes) if (programme.feeSetId && (!feeSets.has(programme.feeSetId) || feeSets.get(programme.feeSetId).productId !== programme.productId)) throw new Error('Public pricing fee set missing or belongs to another product');
      evidence.public_rate_catalogue = { status: 'PASS', acquisition: directory ? 'local_file' : 'public_http',
        generation_id: capability.generationId, index_sha256: capability.index.sha256, shards: capability.shards.length,
        bytes: [capability.index, ...capability.shards].reduce((sum, file) => sum + file.bytes, 0),
        decoded_bytes: [capability.index, ...capability.shards].reduce((sum, file) => sum + file.decodedBytes, 0),
        products: products.length, programmes: declared.size, reference_observations: references.length,
        discovery_shards: pricingIndex.routes?.filter(route => route.kind === 'discovery').length ?? 0,
        suppressed_programmes: products.reduce((sum, product) => sum + (product.suppressedProgrammeCount ?? 0), 0),
        evidence_records: evidenceIds.size, pricing_supported: programmes.filter(item => item.formula !== undefined).length,
        pricing_unresolved: programmes.filter(item => item.formula === undefined).length,
        fee_coverage: Object.fromEntries(['complete', 'partial', 'unknown'].map(status => [status, programmes.filter(item => (item.feeCoverage?.status ?? feeSets.get(item.feeSetId)?.feeCoverage?.status ?? 'unknown') === status).length])),
        coverage: pricingIndex.coverage };
    } catch (error) { evidence.public_rate_catalogue = { status: error.code === 'acquisition_unavailable' ? 'BLOCKED' : 'FAIL', error: error.message }; }
  }
  const readOptional = async (file, timeoutMs) => {
    if (directory) return privateFile(directory, file.name, file.bytes + 1);
    const url = `${base}${manifest.tag}/${file.name}`;
    if (!automaticDataUrl(url)) throw new Error('Optional evidence requires the authenticated immutable route');
    const before = transports.length, bytes = await publicBytes(url, file.bytes + 1, timeoutMs);
    if (transports.length !== before + 1 || transports.at(-1).route !== 'cloudflare_service') throw new Error('Optional evidence transport was not verified');
    return bytes;
  };
  const publicTransportVerified = transports.length > 0 && transports.every(item => item.route === 'cloudflare_service');
  const optionalEvidence = await auditProductEvidence({ manifest, manifestSha: hash(manifestBytes), head, directory,
    financialAssets: evidence, publicTransportVerified, read: readOptional });
  const optionalCriteria = await auditProductCriteria({ manifest, read: readOptional, publicTransportVerified: !directory && publicTransportVerified });
  if (optionalEvidence) Object.assign(evidence, optionalEvidence.assets);
  if (!directory) {
    let finalIndex;
    try { finalIndex = await publicBytes(`${contract.datesIndexUrl}?_=${Date.now()}`, 4 * 1024 * 1024); }
    catch (error) {
      if (error.code !== 'acquisition_unavailable') throw error;
      evidence.dates_index = { status: 'BLOCKED', error: error.message };
      if (optionalEvidence?.receipt.status === 'PASS') Object.assign(optionalEvidence.receipt, { status: 'BLOCKED', selected_head_verified: false, error: error.message });
      if (optionalCriteria.status === 'PASS') Object.assign(optionalCriteria, { status: 'BLOCKED', source_current: false, error: error.message });
    }
    if (finalIndex && hash(finalIndex) !== hash(indexBytes)) {
      evidence.dates_index = { status: 'FAIL', error: 'Publication index changed during audit' };
      if (optionalEvidence?.receipt.status === 'PASS') Object.assign(optionalEvidence.receipt, { status: 'FAIL', selected_head_verified: false,
        error: 'Selected publication index changed during complete evidence audit' });
      if (optionalCriteria.status === 'PASS') Object.assign(optionalCriteria, { status: 'FAIL', source_current: false,
        error: 'Selected publication index changed during complete criteria audit' });
    }
  }
  acquisitionBlocked ||= Object.values(evidence).some(asset => asset.status === 'BLOCKED') ||
    optionalEvidence?.receipt.status === 'BLOCKED' || optionalCriteria.status === 'BLOCKED';
  const normalized = decoded.core ? normalizeCoreWithIntegrity(decoded.core, { coreSha256: manifest.files.core.sha256 }) : null;
  const coreKeys = new Set(Object.values(normalized?.core.sections ?? {}).flatMap((section) => section.rates).map((row) => row.product_key));
  const detailKeys = Object.keys(decoded.details?.products ?? {});
  const auditState = { core: normalized?.core ?? null, coreIntegrity: normalized?.integrity ?? null,
    details: decoded.details ?? null, searchIndex: decoded.search_index ?? null, prefs: DEFAULT_PREFS,
    bankInsights: normalizeBankAuditAsset('bank_history', decoded, observations, evidence),
    rbaCalendar: normalizeBankAuditAsset('rba_calendar', decoded, observations, evidence) };
  // The live identity check expects the last indexed edition. For --date, give
  // it the published dates through the requested edition. Selection, history
  // reconciliation and both index hashes above still use the complete index.
  const identityDates = opts.date ? index?.dates.filter(day => day <= opts.date) : index?.dates;
  const snapshot = {
    source: 'remote', manifest, core: normalized?.core ?? null, appVersion: '1.0.0',
    catalogueAuditMode: 'headless_default_preferences',
    catalogue: appHealthCatalogueSnapshot(auditState),
    bankResponseCoverage: bankResponseAuditSnapshot(auditState),
    datesIndex: identityDates ? { dates: identityDates, latestRunDate: identityDates.at(-1) } : undefined,
    assets: observations,
    details: decoded.details ? { runDate: decoded.details.run_date, productCount: detailKeys.length,
      matchedProductCount: detailKeys.filter((key) => coreKeys.has(key)).length,
      orphanProductCount: detailKeys.filter((key) => !coreKeys.has(key)).length } : null,
    quarantine: normalized ? { rowsByReason: normalized.integrity.quarantines.rowsByReason,
      bankHistoryPairs: normalized.integrity.quarantines.bankHistoryPairs.size,
      countImpacts: normalized.integrity.quarantines.countImpacts } : null,
  };
  const checks = evaluateAppHealthDataQuality(snapshot, contract);
  if (index && opts.date && opts.date < index.latest_date && !evidence.dates_index) {
    // Archive age is expected. Keep the live result and measured delay visible.
    // Invalid timestamps, private candidates and the latest edition stay strict.
    const age = checks.find(check => check.code === 'freshness-window');
    if (age?.status === 'fail' && age.metrics.validNextDue && age.metrics.overdueMs > 0) {
      age.metrics.liveStatus = age.status;
      age.status = 'warn';
      age.summary = `Historical edition ${opts.date} is past its due time. The index now selects ${index.latest_date}.`;
    }
  }
  if (optionalCriteria.advertised) checks.push({ id: 'optional-product-criteria', code: 'optional-product-criteria', label: 'Product criteria', domain: 'data-integrity',
    status: optionalCriteria.status === 'BLOCKED' ? 'unavailable' : optionalCriteria.status === 'PASS' ? 'pass' : 'fail', metrics: {
      productsExpected: optionalCriteria.products_expected, productsObserved: optionalCriteria.products_observed,
      scope: optionalCriteria.scope, sourceCurrent: optionalCriteria.source_current,
      productRoutesComplete: optionalCriteria.product_routes_complete, legalCompletenessVerified: false } });
  if (optionalEvidence) checks.push({ id: 'optional-product-evidence', code: 'optional-product-evidence', label: 'Optional product evidence', domain: 'data-integrity',
    status: optionalEvidence.receipt.status === 'BLOCKED' ? 'unavailable' : optionalEvidence.receipt.status !== 'PASS' ? 'fail'
      : Object.values(optionalEvidence.receipt.lanes).some(lane => lane.state !== 'available') ? 'warn' : 'pass',
    metrics: { declaredAssetsVerified: Object.keys(optionalEvidence.assets).length, selectedHeadVerified: optionalEvidence.receipt.selected_head_verified },
    summary: optionalEvidence.receipt.status === 'PASS' ? 'Declared evidence and availability are verified; population completeness and rendered coverage are not established.'
      : 'Optional evidence was not completely verified: ' + optionalEvidence.receipt.status });
  const historySelection = evidence.bank_rate_history_ready?.source_selection ?? evidence.bank_rate_history_catalogue_packed?.source_selection ?? evidence.bank_rate_history_catalogue?.source_selection;
  if (historySelection) checks.push({ id: 'bank-history-selected-sources', code: 'bank-history-selected-sources',
    label: 'Historical source selection', domain: 'data-integrity',
    status: historySelection.status === 'PASS' ? 'pass' : 'warn',
    metrics: { selectedHeadsChecked: historySelection.selected_heads_checked,
      publishedSourceDates: historySelection.published_source_dates,
      matchedSelectedDates: historySelection.matched_selected_dates,
      supersededDates: historySelection.superseded_dates.length,
      missingHistoricalDates: historySelection.missing_historical_dates.length,
      independentSourceDates: historySelection.independent_source_dates },
    summary: !historySelection.selected_heads_checked
      ? 'Archive bytes are verified; selected public history heads were not checked.'
      : historySelection.status === 'WARN'
        ? 'Archive bytes are verified, but its superseded public observations are discarded at runtime and missing history stays blank unless another verified source restores it.'
        : 'Published archive observations match the selected heads; producer contract observations retain their independent provenance.',
  });
  if (directory) {
    const sourceCheck = checks.find((check) => check.code === 'data-source-state');
    if (sourceCheck) {
      sourceCheck.metrics.source = 'private_candidate';
      sourceCheck.summary = 'Candidate bytes were read locally; public publication and index selection were not checked.';
    }
  }
  if (acquisitionBlocked) {
    // These checks require a loaded core. Keep failures from any independently acquired inputs.
    const needsCore = new Set(['data-source-state', 'payload-run-identity', 'required-sections', 'ribbon-reconciliation', 'details-completeness']);
    const blockedRequired = contract.requiredAssets.filter(key => evidence[key]?.status === 'BLOCKED').length;
    for (const check of checks) {
      if (check.status !== 'fail') continue;
      if (evidence.core?.status === 'BLOCKED' && needsCore.has(check.code)) check.status = 'unavailable';
      if (check.code === 'asset-availability' && check.metrics.requiredUnavailable === blockedRequired &&
          !check.metrics.requiredEmpty && !check.metrics.mismatchedRunDates) check.status = 'unavailable';
    }
  }
  const failed = Object.values(evidence).some(asset => asset.status === 'FAIL') || checks.some(check => check.status === 'fail');
  const status = failed ? 'FAIL' : acquisitionBlocked ? 'BLOCKED' : checks.some(check => check.status !== 'pass') ? 'WARN' : 'PASS';
  return { schema_version: 1, audited_at: new Date().toISOString(), status,
    acquisition: directory ? 'private_candidate' : 'public_http', publication_verified: !directory && !acquisitionBlocked && !failed,
    ...(!directory ? { public_transport: transports } : {}),
    historical_coverage_verified: historySelection?.selected_heads_checked ? !acquisitionBlocked && !failed && historySelection.status === 'PASS' : null,
    app_commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: sourceRoot, encoding: 'utf8' }).trim(),
    app_worktree_clean: execFileSync('git', ['status', '--porcelain=v1', '--untracked-files=normal'], { cwd: sourceRoot, encoding: 'utf8' }).trim() === '',
    run_date: date, manifest_url: manifestUrl, manifest_sha256: hash(manifestBytes), dates_index_sha256: indexBytes ? hash(indexBytes) : null,
    payload_revision: manifest.payload_revision ?? null, assets: evidence, checks, optional_product_criteria: optionalCriteria,
    ...(optionalEvidence ? { optional_product_evidence: optionalEvidence.receipt,
      optional_product_evidence_summary: optionalEvidence.summary } : {}) };
}

async function main() {
  const opts = options(process.argv.slice(2));
  let report;
  try { report = await audit(opts); }
  catch (error) {
    const unavailable = error.code === 'acquisition_unavailable' || unavailableFile(error);
    report = { schema_version: 1, audited_at: new Date().toISOString(), status: unavailable ? 'BLOCKED' : 'FAIL',
      acquisition: opts.directory ? 'private_candidate' : 'public_http', publication_verified: false, error: error.message };
  }
  const json = JSON.stringify(report, null, 2) + '\n';
  if (opts.output) {
    const target = path.resolve(opts.output);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, json);
    const markdown = [`# AR-app ${report.acquisition === 'private_candidate' ? 'private candidate' : 'public payload'} audit`, '', `Status: ${report.status}`, ``,
      report.error ?? `Run: ${report.run_date}; manifest SHA-256: ${report.manifest_sha256}`, '',
      ...(report.checks ?? []).map((check) => `- ${check.status.toUpperCase()} ${check.code}: ${check.label}${check.summary ? ` — ${check.summary}` : ''}`), ''].join('\n');
    fs.writeFileSync(target + '.md', markdown);
  }
  process.stdout.write(json);
  process.exitCode = report.status === 'BLOCKED' ? 3 : report.status === 'FAIL' ? 2 : 0;
}
if (require.main === module) main().catch((error) => { console.error(error.message); process.exitCode = 3; });
module.exports = { audit, options, fetchBytes };
