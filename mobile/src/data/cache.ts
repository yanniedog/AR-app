// SDK 54 replaced the classic file API with a File/Directory API; the classic
// functions we use (documentDirectory, read/write/move/delete) live under /legacy.
import * as FileSystem from 'expo-file-system/legacy';
import { strToU8 } from 'fflate';
import { payloadTextChunkEnd } from './payloadUtf8';
import { bindCachedDetails, bindVerifiedDetails, cachedContentSha, detailsCacheIdentity, verifiedDetailsSha } from './detailsIdentity';
import { readVerifiedDetailsPages } from './detailsCachePages';
import { readDetailsCacheText } from './detailsCacheText';
import { readCompressedDetails, writeCompressedDetails } from './compressedDetails';
import { finishPendingDetailsRead, shareDetailsRead, type DetailsReadProgress } from './sharedDetailsRead';
import { Platform } from 'react-native';

import type { CorePayload, DetailsPayload, Manifest, PayloadSource } from '../types';
import { HEAVY_JSON_BYTES, parseJsonHeavy, yieldToUi } from '../lib/yieldToUi';
import type { SearchIndexPayload } from './detailSearch';
import type { BankInsightsPayload } from './bankInsights';
import type { HistoryBanksPayload } from './historyPayload';
import { normalizeProductHistoryPayload, type ProductHistoryPayload } from './productHistory';
import type { EconomicOutlookPayload } from './economicOutlook';
import type { RbaMarketOutlook } from './rbaMarketOutlookTypes';
import { normalizeRbaMarketOutlook } from './rbaMarketOutlookParse';
import type { PersistedSuitabilityIndex } from './suitabilityIndex';
import { normalizePublishedCore } from './publishedLoadingCorrections';
import { sealCoreHistoryAsync, type CoreIntegrityContext } from './sectionIntegrity';
import { createV3GenerationCache } from './v3GenerationCache';
import { debugLog } from '../lib/debugLog';
import { createBankSpreadContentCache } from './bankSpreadContentCache';
import { assertNoRevisionRollback, samePayloadIdentity } from './payloadRevision';
import type { DatesIndex } from './datesIndex';
import { assertHistoryDatesIndexAdvances, parseHistoryDatesIndex } from './historyDatesIndex';
import { HistoryCapacityError, assertProductHistoryCapacity } from './historyCapacity';
import { historicalSourceIdentity } from './historyIdentity';
import { DETACHED_HISTORY_MAX_ENCODED } from './detachedHistoricalBankRateCatalogueWire';
import { validSelectedRateEdition, type SelectedRateEdition } from './selectedRateChange';

const IS_WEB = Platform.OS === 'web';
const DIR = IS_WEB ? 'ar-rates:payload/' : `${FileSystem.documentDirectory}payload/`;
const BUNDLE = `${DIR}core-bundle.json`;
const BUNDLE_TMP = `${BUNDLE}.tmp`;
const DETAILS = `${DIR}details.json`;
const SEARCH_INDEX = `${DIR}search-index.json`;
const HISTORY_BANKS = `${DIR}history-banks.json`;
const BANK_INSIGHTS = `${DIR}bank-history.json`;
const BANK_RATE_HISTORY = `${DIR}bank-rate-history.json`;
const DETACHED_BANK_RATE_HISTORY_ASSET = `${DIR}bank-rate-history-asset.base64`;
const RETAINED_READY_HISTORY = `${DIR}bank-rate-history-ready-public.json`;
const RETAINED_READY_HISTORY_MAX_TEXT = 2 * 1024 * 1024;
const BANK_SPREAD_CONTENT_CACHE = `${DIR}bank-spread-history-v2`;
const PRODUCT_HISTORY = `${DIR}product-history.json`;
const PRODUCT_HISTORY_TMP = `${PRODUCT_HISTORY}.tmp`;
const ECONOMIC_OUTLOOK = `${DIR}rba-economic-outlook.json`;
const RBA_MARKET_OUTLOOK = `${DIR}rba-market-outlook.json`;
const RBA_MARKET_OUTLOOK_TMP = `${RBA_MARKET_OUTLOOK}.tmp`;
const SUITABILITY_INDEX = `${DIR}suitability-index.json`;
const SUITABILITY_INDEX_TMP = `${SUITABILITY_INDEX}.tmp`;
// Tiny sidecars so metadata reads/writes never re-parse or re-stringify the
// multi-MB core bundle (the old updateMeta path blocked the JS thread for
// seconds after every fresh ingest when detailsSha was patched).
const CORE_META = `${DIR}core-meta.json`;
const CORE_META_TMP = `${CORE_META}.tmp`;
// Preserve index-only corrections while replacing a bundle whose embedded
// receipt can be older than its metadata sidecar.
const CORE_HISTORY_RECOVERY = `${DIR}core-history-recovery.json`;
// Optional-asset content hashes live in a tiny sidecar so updating them never
// rewrites the multi-MB core bundle. Keyed by coreSha so a new core run
// automatically invalidates stale optional hashes.
const OPTIONAL_META = `${DIR}optional-meta.json`;
const PREVIOUS_RATE_EDITION = `${DIR}previous-rate-edition.json`;
const PREVIOUS_RATE_EDITION_TMP = `${PREVIOUS_RATE_EDITION}.tmp`;

function versionedAsset(path: string, sha?: string): string {
  if (!sha) return path;
  if (!/^[a-f0-9]{64}$/.test(sha)) throw new Error('Invalid revision cache hash');
  return `${path}.${sha}`;
}

async function writeVersionedAsset(path: string, json: string, sha?: string): Promise<void> {
  const target = versionedAsset(path, sha);
  await writeText(target, json);
  if (sha) await writeText(`${target}.created`, String(Date.now()));
}

/** Retain the installed and preceding editions plus a day of in-flight staging. */
async function pruneRevisionAssets(current: Manifest, previous?: Manifest): Promise<void> {
  if (!current.payload_revision) return;
  const paths = { details: DETAILS, search_index: SEARCH_INDEX, history_banks: HISTORY_BANKS, bank_history: BANK_INSIGHTS } as const;
  const keep = new Set<string>();
  for (const manifest of [current, previous]) {
    if (!manifest?.payload_revision) continue;
    for (const [key, path] of Object.entries(paths)) {
      const sha = manifest.files[key as keyof typeof paths]?.sha256;
      if (sha) keep.add(versionedAsset(path, sha));
    }
  }
  const before = Date.now() - 24 * 60 * 60 * 1000;
  for (const name of await listPath(DIR)) {
    if (!/^(details|search-index|history-banks|bank-history)\.json\.[a-f0-9]{64}(?:\.gz)?$/.test(name)) continue;
    const path = DIR + name;
    if (keep.has(path.replace(/\.gz$/, ''))) continue;
    try {
      const created = Number(await readText(`${path}.created`));
      if (!Number.isFinite(created) || created <= 0 || created >= before) continue;
      await deletePath(path);
      await deletePath(`${path}.created`);
      await deletePath(`${path}.verified`);
    } catch { /* Missing age evidence or cleanup failure must preserve the cache. */ }
  }
}

export interface OptionalMeta {
  coreSha: string;
  searchIndexSha?: string | null;
  historyBanksSha?: string | null;
  bankInsightsSha?: string | null;
}

export interface CacheMeta {
  manifest: Manifest;
  source: PayloadSource;
  savedAt: string;
  coreSha: string;
  detailsSha: string | null;
  /** Selected immutable heads committed before deferred history preparation. */
  historyDatesIndex?: DatesIndex;
  searchIndexSha?: string | null;
  historyBanksSha?: string | null;
  bankInsightsSha?: string | null;
}

export interface CoreBundle {
  meta: CacheMeta;
  core: CorePayload;
  integrity: CoreIntegrityContext;
}

async function ensureDir(): Promise<void> {
  if (IS_WEB) return;
  const info = await FileSystem.getInfoAsync(DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(DIR, { intermediates: true });
  }
}

const webMemory = new Map<string, string>();
let webDbPromise: Promise<IDBDatabase | null> | null = null;

function webDb(): Promise<IDBDatabase | null> {
  if (webDbPromise) return webDbPromise;
  webDbPromise = new Promise((resolve) => {
    if (typeof globalThis.indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const request = globalThis.indexedDB.open('australian-rates-cache', 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains('files')) {
        request.result.createObjectStore('files');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(null);
  });
  return webDbPromise;
}

async function webGet(path: string): Promise<string | null> {
  const memory = webMemory.get(path);
  if (memory != null) return memory;
  const db = await webDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const request = db.transaction('files').objectStore('files').get(path);
    request.onsuccess = () => {
      const value = typeof request.result === 'string' ? request.result : null;
      if (value != null) webMemory.set(path, value);
      resolve(value);
    };
    request.onerror = () => resolve(null);
  });
}

async function webSet(path: string, value: string): Promise<void> {
  const db = await webDb();
  if (!db) {
    webMemory.set(path, value);
    return;
  }
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction('files', 'readwrite');
    transaction.objectStore('files').put(value, path);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB cache write failed'));
    transaction.onabort = () => reject(transaction.error ?? new Error('IndexedDB cache write aborted'));
  });
  webMemory.set(path, value);
}

async function webDelete(path: string): Promise<void> {
  const db = await webDb();
  if (path !== DIR) {
    webMemory.delete(path);
    if (!db) return;
    await new Promise<void>((resolve) => {
      const request = db.transaction('files', 'readwrite').objectStore('files').delete(path);
      request.onsuccess = () => resolve();
      request.onerror = () => resolve();
    });
    return;
  }

  for (const key of [...webMemory.keys()]) {
    if (key.startsWith(DIR)) webMemory.delete(key);
  }
  if (!db) return;
  await new Promise<void>((resolve) => {
    const transaction = db.transaction('files', 'readwrite');
    const store = transaction.objectStore('files');
    const request = store.getAllKeys();
    request.onsuccess = () => {
      request.result.forEach((key) => {
        if (typeof key === 'string' && key.startsWith(DIR)) store.delete(key);
      });
    };
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => resolve();
  });
}

async function webList(path: string): Promise<string[]> {
  const prefix = path.endsWith('/') ? path : `${path}/`;
  const keys = new Set<string>(webMemory.keys());
  const db = await webDb();
  if (db) {
    const persisted = await new Promise<IDBValidKey[]>((resolve) => {
      const request = db.transaction('files').objectStore('files').getAllKeys();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve([]);
    });
    for (const key of persisted) if (typeof key === 'string') keys.add(key);
  }
  const children = new Set<string>();
  for (const key of keys) {
    if (!key.startsWith(prefix)) continue;
    const remainder = key.slice(prefix.length);
    const child = remainder.split('/')[0];
    if (child) children.add(child);
  }
  return [...children];
}

async function pathExists(path: string): Promise<boolean> {
  if (IS_WEB) return (await webGet(path)) != null;
  return (await FileSystem.getInfoAsync(path)).exists;
}

async function readText(path: string): Promise<string> {
  if (IS_WEB) {
    const value = await webGet(path);
    if (value == null) throw new Error(`Cache entry is unavailable: ${path}`);
    return value;
  }
  return FileSystem.readAsStringAsync(path);
}

let nextCacheWrite = 0;

/** Keep native UTF-8 allocations bounded and publish only a complete file. */
async function writeLargeAndroidCacheText(path: string, value: string): Promise<void> {
  const temporary = `${path}.write-${Date.now()}-${++nextCacheWrite}`;
  // Load the modern file handle only for large Android writes.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { File } = require('expo-file-system') as typeof import('expo-file-system');
  const file = new File(temporary);
  try {
    file.create();
    const handle = file.open();
    try {
      let written = 0;
      for (let start = 0; start < value.length;) {
        const end = payloadTextChunkEnd(value, start);
        const bytes = strToU8(value.slice(start, end));
        handle.writeBytes(bytes);
        written += bytes.byteLength;
        if (handle.offset !== written) throw new Error('Incomplete Android cache file write');
        start = end;
        if (start < value.length) await yieldToUi(0);
      }
    } finally {
      handle.close();
    }
    await movePath(temporary, path);
  } catch (error) {
    await deletePath(temporary).catch(() => undefined);
    throw error;
  }
}

async function writeText(path: string, value: string): Promise<void> {
  if (IS_WEB) {
    await webSet(path, value);
    return;
  }
  if (Platform.OS === 'android' && value.length >= 1024 * 1024) {
    await writeLargeAndroidCacheText(path, value);
    return;
  }
  await FileSystem.writeAsStringAsync(path, value);
}

async function ensureParentDirectory(path: string): Promise<void> {
  if (IS_WEB) return;
  const separator = path.lastIndexOf('/');
  if (separator < 0) return;
  const parent = path.slice(0, separator + 1);
  const info = await FileSystem.getInfoAsync(parent);
  if (!info.exists) await FileSystem.makeDirectoryAsync(parent, { intermediates: true });
}

async function deletePath(path: string): Promise<void> {
  if (IS_WEB) {
    await webDelete(path);
    return;
  }
  await FileSystem.deleteAsync(path, { idempotent: true });
}

async function movePath(from: string, to: string): Promise<void> {
  if (IS_WEB) {
    const value = await webGet(from);
    if (value == null) throw new Error(`Cache entry is unavailable: ${from}`);
    await webSet(to, value);
    await webDelete(from);
    return;
  }
  await FileSystem.moveAsync({ from, to });
}

async function listPath(path: string): Promise<string[]> {
  if (IS_WEB) return webList(path);
  try {
    const info = await FileSystem.getInfoAsync(path);
    if (!info.exists || !info.isDirectory) return [];
    return await FileSystem.readDirectoryAsync(path);
  } catch {
    return [];
  }
}

async function readJson<T>(path: string): Promise<T | null> {
  try {
    if (!(await pathExists(path))) return null;
    const text = await readText(path);
    // Multi-MB core/details must not freeze tab navigation mid-parse.
    if (text.length >= HEAVY_JSON_BYTES) {
      return await parseJsonHeavy<T>(text);
    }
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function writeCoreMeta(meta: CacheMeta, path = CORE_META): Promise<void> {
  await ensureDir();
  await writeText(`${path}.tmp`, JSON.stringify(meta));
  await deletePath(path);
  await movePath(`${path}.tmp`, path);
}

async function readCoreMetaSidecar(path = CORE_META, strictCapacity = false): Promise<CacheMeta | null> {
  const primary = await readJson<CacheMeta>(path);
  const tmp = await readJson<CacheMeta>(`${path}.tmp`);
  if (strictCapacity && isCacheMeta(primary)) parseHistoryDatesIndex(primary.historyDatesIndex, primary.manifest, true);
  if (!isCacheMeta(primary)) {
    if (!isCacheMeta(tmp)) return null;
    // Without a committed primary, the temporary receipt is the recovery candidate.
    if (strictCapacity) parseHistoryDatesIndex(tmp.historyDatesIndex, tmp.manifest, true);
    return tmp;
  }
  // The completed temporary write can contain an index-only correction even
  // before the old primary is deleted. Recover only strictly advancing heads
  // bound to this same edition; stale leftovers cannot replace current metadata.
  try {
    if (isCacheMeta(tmp) && tmp.coreSha === primary.coreSha &&
      samePayloadIdentity(tmp.manifest, primary.manifest) &&
      tmp.manifest.files.details.sha256 === primary.manifest.files.details.sha256) {
      const next = parseHistoryDatesIndex(tmp.historyDatesIndex, tmp.manifest, strictCapacity);
      const prior = parseHistoryDatesIndex(primary.historyDatesIndex, primary.manifest, strictCapacity);
      if (next) {
        if (prior) assertHistoryDatesIndexAdvances(next, prior);
        if (!prior || next.dates.length !== prior.dates.length || next.dates.some(day =>
          !prior.dates.includes(day) || historicalSourceIdentity(next, day) !== historicalSourceIdentity(prior, day))) return tmp;
      }
    }
  } catch (error) {
    if (strictCapacity && error instanceof HistoryCapacityError) throw error;
    /* Preserve the committed receipt on malformed data, rollback or equivocation. */
  }
  return primary;
}

function isCacheMeta(value: unknown): value is CacheMeta {
  if (!value || typeof value !== 'object') return false;
  const m = value as Partial<CacheMeta>;
  const manifest = m.manifest as Manifest | undefined;
  return (
    !!manifest &&
    typeof manifest === 'object' &&
    typeof manifest.generated_at === 'string' &&
    typeof m.coreSha === 'string' &&
    typeof m.source === 'string'
  );
}

function assertHistoryReceiptWrite(next: CacheMeta, previous: CacheMeta | null): void {
  const index = parseHistoryDatesIndex(next.historyDatesIndex, next.manifest, true);
  const prior = previous && parseHistoryDatesIndex(previous.historyDatesIndex, previous.manifest, true);
  if ((Object.hasOwn(next.manifest, 'optional_product_evidence_status') || next.historyDatesIndex !== undefined || prior) && !index) {
    throw new Error('Historical publication recovery index is unavailable or invalid');
  }
  if (index && prior) assertHistoryDatesIndexAdvances(index, prior);
}

async function recoverHistoryReceipt(meta: CacheMeta, strictCapacity = false): Promise<CacheMeta> {
  if (strictCapacity) parseHistoryDatesIndex(meta.historyDatesIndex, meta.manifest, true);
  // Check both raw recovery candidates bound to this core, even when lenient
  // selection would hide an oversized temporary receipt behind the primary.
  if (strictCapacity) for (const path of [CORE_HISTORY_RECOVERY, CORE_HISTORY_RECOVERY + '.tmp']) {
    const candidate = await readJson<CacheMeta>(path);
    if (isCacheMeta(candidate) && candidate.coreSha === meta.coreSha && samePayloadIdentity(candidate.manifest, meta.manifest)) {
      parseHistoryDatesIndex(candidate.historyDatesIndex, candidate.manifest, true);
    }
  }
  const recovery = await readCoreMetaSidecar(CORE_HISTORY_RECOVERY);
  if (!recovery || recovery.coreSha !== meta.coreSha || !samePayloadIdentity(recovery.manifest, meta.manifest)) return meta;
  const recovered = parseHistoryDatesIndex(recovery.historyDatesIndex, meta.manifest, strictCapacity);
  if (!recovered) return meta;
  const embedded = parseHistoryDatesIndex(meta.historyDatesIndex, meta.manifest, strictCapacity);
  try {
    // A same-core repair may already have committed newer heads. A recovery
    // receipt must never replace them or alter details/optional-asset metadata.
    if (embedded) assertHistoryDatesIndexAdvances(recovered, embedded);
    return { ...meta, historyDatesIndex: recovered };
  } catch { return meta; }
}

async function admittedEvidenceMeta(meta: CacheMeta, strictCapacity = false): Promise<CacheMeta | null> {
  const recovered = await recoverHistoryReceipt(meta, strictCapacity);
  // Legacy editions keep their prior behavior. New public availability is only
  // adopted with the actual recovered selected head; invalid bytes remain on
  // disk for recovery and never overwrite an independently valid embedded copy.
  if (Object.hasOwn(recovered.manifest, 'optional_product_evidence_status')
    && !parseHistoryDatesIndex(recovered.historyDatesIndex, recovered.manifest, strictCapacity)) return null;
  return recovered;
}

let writeChain: Promise<void> = Promise.resolve();
function serialize<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeChain.then(fn, fn);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function atomicWriteBundle(contents: string): Promise<void> {
  await ensureDir();
  await writeText(BUNDLE_TMP, contents);
  await deletePath(BUNDLE);
  await movePath(BUNDLE_TMP, BUNDLE);
}

async function readDetailsFile(meta: CacheMeta | null, progress?: DetailsReadProgress): Promise<DetailsPayload | null> {
  const file = versionedAsset(DETAILS, meta?.manifest.payload_revision ? meta.detailsSha ?? undefined : undefined);
  try {
    progress?.stage('read');
    if (Platform.OS === 'android' && meta?.manifest.payload_revision && meta.detailsSha) {
      const compressed = await readCompressedDetails(`${file}.gz`, meta.detailsSha, meta.manifest.files.details.bytes, progress)
        .catch(error => {
          debugLog.warn('details-cache', `Compressed read failed: ${String(error).slice(0, 240)}`);
          return null;
        });
      if (compressed) {
        debugLog.debug('details-cache', `verified gzip run_date=${compressed.run_date} sha=${meta.detailsSha}`);
        return compressed;
      }
    }
    const receipt = await readJson(`${file}.verified`);
    const contentSha = cachedContentSha(receipt, meta?.detailsSha);
    if (contentSha && Platform.OS === 'android') {
      try {
        const paged = await readVerifiedDetailsPages(file, contentSha, progress);
        if (paged) return bindVerifiedDetails(paged, meta?.detailsSha);
      } catch (error) {
        // A paged-read failure (native bug, invalid page plan, transient
        // read error) falls through to the whole-file reader below; record
        // it so a silently degraded optimization stays visible.
        debugLog.warn('details-cache', `Paged read failed; using whole-file reader: ${String((error as Error)?.message ?? error).slice(0, 300)}`);
      }
    }
    const text = await readDetailsCacheText(file, readText, progress?.checkpoint);
    progress?.stage('parse');
    const details = await parseJsonHeavy<DetailsPayload>(text);
    progress?.stage('verify');
    await bindCachedDetails(details, text, receipt, meta?.detailsSha);
    // A same-size replacement can span chunk reads. Only the assembled text's
    // verified receipt may satisfy a known publication, including legacy paths.
    return meta?.detailsSha && verifiedDetailsSha(details) !== meta.detailsSha ? null : details;
  } catch { return null; }
}

const bankSpreadContentCache = createBankSpreadContentCache(
  {
    async read(path) {
      return (await pathExists(path)) ? await readText(path) : null;
    },
    async write(path, value) {
      await ensureDir();
      await ensureParentDirectory(path);
      await writeText(path, value);
    },
    async remove(path) {
      await deletePath(path);
    },
    async move(from, to) {
      await ensureParentDirectory(to);
      await movePath(from, to);
    },
    list: listPath,
  },
  BANK_SPREAD_CONTENT_CACHE,
);

async function readRetainedReadyHistoryFiles<T>(decode: (text: string) => Promise<T | null>, strictCapacity: boolean): Promise<T | null> {
  let preferred: T | null = null;
  for (const path of [`${RETAINED_READY_HISTORY}.tmp`, RETAINED_READY_HISTORY]) {
    try {
      if (!IS_WEB) {
        const info = await FileSystem.getInfoAsync(path);
        if (!info.exists || info.isDirectory) continue;
        if (typeof info.size === 'number' && info.size > RETAINED_READY_HISTORY_MAX_TEXT) {
          if (strictCapacity) throw new HistoryCapacityError('retained ready history cache');
          continue;
        }
      }
      const text = await readText(path);
      if (!text) continue;
      if (text.length > RETAINED_READY_HISTORY_MAX_TEXT) {
        if (strictCapacity) throw new HistoryCapacityError('retained ready history cache');
        continue;
      }
      const result = await decode(text);
      if (result && !preferred) preferred = result;
      if (preferred && !strictCapacity) return preferred;
    } catch (error) {
      if (strictCapacity && error instanceof HistoryCapacityError) throw error;
      /* A torn temporary checkpoint cannot hide the primary. */
    }
  }
  return preferred;
}

export const cache = {
  async readBundle(): Promise<CoreBundle | null> {
    let b = await readJson<CoreBundle>(BUNDLE);
    if (!b) b = await readJson<CoreBundle>(BUNDLE_TMP);
    if (!b || !b.meta || !b.core) return null;
    // Prefer the sidecar meta when present so detailsSha patches never require
    // rewriting the embedded bundle meta.
    const sidecar = await readCoreMetaSidecar();
    await sealCoreHistoryAsync(b.core, () => yieldToUi(0));
    const normalized = normalizePublishedCore(b.core, {
      coreSha256: b.meta.coreSha,
    });
    if (sidecar && sidecar.coreSha === b.meta.coreSha &&
        (!(sidecar.manifest.payload_revision || b.meta.manifest.payload_revision) ||
          samePayloadIdentity(sidecar.manifest, b.meta.manifest))) {
      const meta = await admittedEvidenceMeta(sidecar);
      if (meta) return { meta, core: normalized.core, integrity: normalized.integrity };
    }
    const meta = await admittedEvidenceMeta(b.meta);
    return meta ? { ...b, meta, core: normalized.core, integrity: normalized.integrity } : null;
  },

  async readMeta(strictHistoryCapacity = false): Promise<CacheMeta | null> {
    const sidecar = await readCoreMetaSidecar(CORE_META, strictHistoryCapacity);
    // Strict history owners cannot select a weaker sidecar over an oversized
    // same-edition embedded receipt. Generic readers keep the small fast path.
    const embeddedCandidates = strictHistoryCapacity ? [
      (await readJson<CoreBundle>(BUNDLE))?.meta,
      (await readJson<CoreBundle>(BUNDLE_TMP))?.meta,
    ] : [];
    for (const embedded of embeddedCandidates) if (isCacheMeta(embedded) &&
      (!sidecar || (embedded.coreSha === sidecar.coreSha && samePayloadIdentity(embedded.manifest, sidecar.manifest)))) {
      parseHistoryDatesIndex(embedded.historyDatesIndex, embedded.manifest, true);
    }
    if (sidecar) {
      const admitted = await admittedEvidenceMeta(sidecar, strictHistoryCapacity);
      if (admitted) return admitted;
    }
    // Older installs only embed meta in the multi-MB bundle. Also covers the
    // crash window after writeBundle deleted the sidecar / committed a new
    // bundle but before writeCoreMeta finished â€” fall back to embedded meta
    // (avoid a write here so readMeta stays side-effect free under serialize()).
    // Mirror readBundle: prefer the main bundle, then the tmp file if a crash
    // happened between writing BUNDLE_TMP and moving it into place.
    const fromBundle = strictHistoryCapacity ? embeddedCandidates[0] ?? embeddedCandidates[1] ?? null :
      (await readJson<CoreBundle>(BUNDLE))?.meta ?? (await readJson<CoreBundle>(BUNDLE_TMP))?.meta ?? null;
    if (strictHistoryCapacity && isCacheMeta(fromBundle)) for (const other of embeddedCandidates) {
      if (isCacheMeta(other) && other.coreSha === fromBundle.coreSha && samePayloadIdentity(other.manifest, fromBundle.manifest))
        parseHistoryDatesIndex(other.historyDatesIndex, other.manifest, true);
    }
    return isCacheMeta(fromBundle) ? admittedEvidenceMeta(fromBundle, strictHistoryCapacity) : null;
  },

  async readCore(): Promise<CorePayload | null> {
    return (await cache.readBundle())?.core ?? null;
  },

  async readDetails(progress?: DetailsReadProgress): Promise<DetailsPayload | null> {
    const meta = await cache.readMeta();
    if (meta?.manifest.payload_revision && !meta.detailsSha) return null;
    if (meta?.manifest.payload_revision && meta.detailsSha) {
      return shareDetailsRead(meta.detailsSha, progress, observer => readDetailsFile(meta, observer));
    }
    return readDetailsFile(meta, progress);
  },

  async writeBundle(meta: CacheMeta, coreText: string): Promise<void> {
    return serialize(async () => {
      const previousMeta = await cache.readMeta(true);
      const previous = previousMeta?.manifest;
      assertNoRevisionRollback(previous, meta.manifest);
      assertHistoryReceiptWrite(meta, previousMeta);
      if (previousMeta && parseHistoryDatesIndex(previousMeta.historyDatesIndex, previousMeta.manifest)) {
        await writeCoreMeta(previousMeta, CORE_HISTORY_RECOVERY);
      }
      // Drop any prior sidecar first so a crash after the new bundle lands cannot
      // leave readMeta trusting stale detailsSha/coreSha from the old run.
      await deletePath(CORE_META);
      await deletePath(CORE_META_TMP);
      // Commit the bundle, then the sidecar. If we crash between the two,
      // readMeta falls back to the embedded meta in the new bundle.
      await atomicWriteBundle(`{"meta":${JSON.stringify(meta)},"core":${coreText}}`);
      // Sidecar is an optimization; a failed write must not fail refresh after
      // the multi-MB bundle is already committed (embedded meta remains valid).
      try {
        await writeCoreMeta(meta);
        await deletePath(CORE_HISTORY_RECOVERY);
        await deletePath(`${CORE_HISTORY_RECOVERY}.tmp`);
      } catch {
        // leave CORE_META_TMP if present â€” readCoreMetaSidecar recovers it
      }
      try { await pruneRevisionAssets(meta.manifest, previous); } catch { /* Best effort after commit. */ }
    });
  },

  /**
   * Patch cache metadata (e.g. detailsSha after warming details). Writes only the
   * tiny core-meta sidecar â€” never re-parses or re-serializes the multi-MB core.
   */
  async updateMeta(meta: Partial<CacheMeta> & { coreSha: string; manifest: Manifest }): Promise<void> {
    return serialize(async () => {
      const existing = await cache.readMeta(true);
      if (!existing) return;
      if (existing.coreSha !== meta.coreSha) return;
      if (existing.manifest.payload_revision && !samePayloadIdentity(existing.manifest, meta.manifest)) return;
      if (existing.manifest.generated_at > meta.manifest.generated_at) return;
      const merged: CacheMeta = { ...existing, ...meta };
      // A corrupt optional receipt must not stop details/suitability recovery.
      // Only drop invalid inherited data; explicit replacements are validated below.
      if (meta.historyDatesIndex === undefined && !parseHistoryDatesIndex(existing.historyDatesIndex, existing.manifest, true)) {
        delete merged.historyDatesIndex;
      }
      assertHistoryReceiptWrite(merged, existing);
      await writeCoreMeta(merged);
    });
  },

  async writeDetails(json: string | Uint8Array, sha?: string, verifiedAssetSha = sha): Promise<void> {
    await ensureDir();
    if (typeof json !== 'string') {
      if (!sha || sha !== verifiedAssetSha) throw new Error('Missing compressed details revision');
      const expanded = versionedAsset(DETAILS, sha);
      const file = `${expanded}.gz`;
      await writeCompressedDetails(file, json);
      await writeText(`${file}.created`, String(Date.now()));
      if (await pathExists(expanded)) {
        // A legacy reader might still be opening pages of this file. New
        // readers now select the complete gzip at its immutable location.
        await finishPendingDetailsRead(sha);
        for (const path of [expanded, `${expanded}.verified`, `${expanded}.created`]) {
          await deletePath(path).catch(() => undefined);
        }
      }
      return;
    }
    await writeVersionedAsset(DETAILS, json, sha);
    if (verifiedAssetSha) await writeText(`${versionedAsset(DETAILS, sha)}.verified`, JSON.stringify(await detailsCacheIdentity(json, verifiedAssetSha)));
  },

  async readPreviousRateEdition(): Promise<SelectedRateEdition | null> {
    const primary = await readJson<SelectedRateEdition>(PREVIOUS_RATE_EDITION);
    if (validSelectedRateEdition(primary)) return primary;
    const temporary = await readJson<SelectedRateEdition>(PREVIOUS_RATE_EDITION_TMP);
    return validSelectedRateEdition(temporary) ? temporary : null;
  },

  async writePreviousRateEdition(
    edition: SelectedRateEdition | null,
    isCurrent: () => boolean = () => true,
  ): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      if (!isCurrent()) return;
      if (!edition) {
        await deletePath(PREVIOUS_RATE_EDITION);
        await deletePath(PREVIOUS_RATE_EDITION_TMP);
        return;
      }
      if (!validSelectedRateEdition(edition)) throw new Error('Invalid previous selected-rate edition');
      await writeText(PREVIOUS_RATE_EDITION_TMP, JSON.stringify(edition));
      if (!isCurrent()) {
        await deletePath(PREVIOUS_RATE_EDITION_TMP);
        return;
      }
      await deletePath(PREVIOUS_RATE_EDITION);
      await movePath(PREVIOUS_RATE_EDITION_TMP, PREVIOUS_RATE_EDITION);
    });
  },

  async readSearchIndex(): Promise<SearchIndexPayload | null> {
    const meta = await cache.readMeta();
    if (meta?.manifest.payload_revision && !meta.manifest.files.search_index) return null;
    return readJson<SearchIndexPayload>(versionedAsset(SEARCH_INDEX, meta?.manifest.payload_revision ? meta.manifest.files.search_index?.sha256 : undefined));
  },

  async writeSearchIndex(json: string, sha?: string): Promise<void> {
    await ensureDir();
    await writeVersionedAsset(SEARCH_INDEX, json, sha);
  },

  async readHistoryBanks(): Promise<HistoryBanksPayload | null> {
    const meta = await cache.readMeta();
    if (meta?.manifest.payload_revision && !meta.manifest.files.history_banks) return null;
    return readJson<HistoryBanksPayload>(versionedAsset(HISTORY_BANKS, meta?.manifest.payload_revision ? meta.manifest.files.history_banks?.sha256 : undefined));
  },

  async clearHistoryBanks(): Promise<void> {
    await deletePath(HISTORY_BANKS);
  },

  async writeHistoryBanks(json: string, sha?: string, isCurrent: () => boolean = () => true): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      if (!isCurrent()) return;
      await writeVersionedAsset(HISTORY_BANKS, json, sha);
    });
  },

  async readBankInsights(): Promise<BankInsightsPayload | null> {
    const meta = await cache.readMeta();
    if (meta?.manifest.payload_revision && !meta.manifest.files.bank_history) return null;
    return readJson<BankInsightsPayload>(versionedAsset(BANK_INSIGHTS, meta?.manifest.payload_revision ? meta.manifest.files.bank_history?.sha256 : undefined));
  },

  async writeBankInsights(json: string, sha?: string): Promise<void> {
    await ensureDir();
    await writeVersionedAsset(BANK_INSIGHTS, json, sha);
  },

  async clearBankInsights(): Promise<void> {
    await deletePath(BANK_INSIGHTS);
  },

  async readBankSpreadHistoryFor(
    coreSha: string,
    spreadSha: string,
    runDate: string,
    stillCurrent: () => boolean,
  ) {
    return bankSpreadContentCache.load({ coreSha, spreadSha, runDate }, stillCurrent);
  },

  async writeBankSpreadHistoryFor(
    coreSha: string,
    spreadSha: string,
    runDate: string,
    verifiedRawBytes: Uint8Array,
    stillCurrent: () => boolean,
  ) {
    return bankSpreadContentCache.install(
      { coreSha, spreadSha, runDate },
      verifiedRawBytes,
      stillCurrent,
    );
  },

  async readProductHistory(): Promise<ProductHistoryPayload | null> {
    const primary = normalizeProductHistoryPayload(
      await readJson<ProductHistoryPayload>(PRODUCT_HISTORY),
    );
    // A complete primary cannot hide an oversized temporary checkpoint that
    // might contain stronger rollback barriers. Validate both before choosing.
    const temporary = await readJson<ProductHistoryPayload>(PRODUCT_HISTORY_TMP);
    assertProductHistoryCapacity(temporary);
    if (primary) return primary;
    // Recover the last complete checkpoint if the app stopped between writing
    // the temp file and moving it over the primary path.
    const recovered = normalizeProductHistoryPayload(temporary);
    if (!recovered) await deletePath(PRODUCT_HISTORY_TMP);
    return recovered;
  },

  async writeProductHistory(json: string): Promise<void> {
    return serialize(async () => {
      assertProductHistoryCapacity(JSON.parse(json));
      // Recheck prior and temporary checkpoints under the lock before any
      // destructive rename, even when the store already has in-memory history.
      assertProductHistoryCapacity(await readJson<ProductHistoryPayload>(PRODUCT_HISTORY));
      assertProductHistoryCapacity(await readJson<ProductHistoryPayload>(PRODUCT_HISTORY_TMP));
      await ensureDir();
      await writeText(PRODUCT_HISTORY_TMP, json);
      await deletePath(PRODUCT_HISTORY);
      await movePath(PRODUCT_HISTORY_TMP, PRODUCT_HISTORY);
    });
  },

  async clearProductHistory(): Promise<void> {
    return serialize(async () => {
      await deletePath(PRODUCT_HISTORY);
      await deletePath(PRODUCT_HISTORY_TMP);
    });
  },

  async readEconomicOutlook(): Promise<EconomicOutlookPayload | null> {
    return readJson<EconomicOutlookPayload>(ECONOMIC_OUTLOOK);
  },

  async writeEconomicOutlook(payload: EconomicOutlookPayload): Promise<void> {
    await ensureDir();
    await writeText(ECONOMIC_OUTLOOK, JSON.stringify(payload));
  },

  async readRbaMarketOutlook(): Promise<RbaMarketOutlook | null> {
    const [primary, temporary] = (await Promise.all([
      readJson<unknown>(RBA_MARKET_OUTLOOK),
      readJson<unknown>(RBA_MARKET_OUTLOOK_TMP),
    ])).map((value) => normalizeRbaMarketOutlook(value));
    if (!primary) return temporary;
    if (!temporary) return primary;
    const preferred = temporary.checkedAt > primary.checkedAt ? temporary : primary;
    const fallback = preferred === primary ? temporary : primary;
    const newerSource = <T extends { publicationDate: string }>(
      current: T | null, prior: T | null, observed: (source: T) => string,
    ): T | null => {
      if (!current) return prior;
      if (!prior) return current;
      const order = observed(prior).localeCompare(observed(current))
        || prior.publicationDate.localeCompare(current.publicationDate);
      return order > 0 ? prior : current;
    };
    const bondForwards = newerSource(preferred.bondForwards, fallback.bondForwards, (source) => source.observationDate);
    const economists = newerSource(preferred.economists, fallback.economists, (source) => source.surveyDate);
    return {
      ...preferred,
      fetchedAt: [primary.fetchedAt, temporary.fetchedAt].sort().at(-1)!,
      refreshStatus: preferred.refreshStatus === 'offline' ? 'offline'
        : bondForwards !== preferred.bondForwards || economists !== preferred.economists ? 'partial'
          : preferred.refreshStatus,
      bondForwards,
      economists,
    };
  },

  async writeRbaMarketOutlook(payload: RbaMarketOutlook): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      await writeText(RBA_MARKET_OUTLOOK_TMP, JSON.stringify(payload));
      await deletePath(RBA_MARKET_OUTLOOK);
      await movePath(RBA_MARKET_OUTLOOK_TMP, RBA_MARKET_OUTLOOK);
    });
  },

  async readSuitabilityIndex(): Promise<PersistedSuitabilityIndex | null> {
    return readJson<PersistedSuitabilityIndex>(SUITABILITY_INDEX);
  },

  async writeSuitabilityIndex(payload: PersistedSuitabilityIndex): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      await writeText(SUITABILITY_INDEX_TMP, JSON.stringify(payload));
      await deletePath(SUITABILITY_INDEX);
      await movePath(SUITABILITY_INDEX_TMP, SUITABILITY_INDEX);
    });
  },

  async readOptionalMeta(): Promise<OptionalMeta | null> {
    return readJson<OptionalMeta>(OPTIONAL_META);
  },

  /**
   * Merge optional-asset hashes into the sidecar. When the coreSha changes the
   * file is replaced wholesale so hashes from a previous core can never be
   * mistaken for the current one. Serialized against the write chain so
   * concurrent prefetch writers don't clobber each other.
   */
  async writeOptionalMeta(patch: OptionalMeta, isCurrent: () => boolean = () => true): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      const existing = await readJson<OptionalMeta>(OPTIONAL_META);
      const base = existing && existing.coreSha === patch.coreSha ? existing : { coreSha: patch.coreSha };
      const merged: OptionalMeta = { ...base, ...patch };
      if (!isCurrent()) return;
      await writeText(OPTIONAL_META, JSON.stringify(merged));
    });
  },

  async clear(): Promise<void> {
    await deletePath(DIR);
  },

  async readBankRateHistory<T>(decode: (text: string) => T | null | Promise<T | null>): Promise<T | null> {
    // A complete temporary write is newer than the primary. Decode before
    // choosing it so an interrupted write cannot hide the last valid cache.
    for (const path of [`${BANK_RATE_HISTORY}.tmp`, BANK_RATE_HISTORY]) {
      try {
        if (!await pathExists(path)) continue;
        const value = await decode(await readText(path));
        if (value !== null) return value;
      } catch (error) {
        if (error instanceof HistoryCapacityError) throw error;
        /* Try the other checkpoint if this read or decode failed. */
      }
    }
    return null;
  },

  async writeBankRateHistory(text: string): Promise<void> {
    return serialize(async () => {
      await ensureDir();
      const temporary = `${BANK_RATE_HISTORY}.tmp`;
      await writeText(temporary, text);
      await deletePath(BANK_RATE_HISTORY);
      await movePath(temporary, BANK_RATE_HISTORY);
    });
  },

  /** A bounded prepared-only public checkpoint, independent of the currently
   * installed producer's transport slot. Reads wait for in-flight writes. */
  async readRetainedReadyHistory<T>(decode: (text: string) => Promise<T | null>, strictCapacity = false): Promise<T | null> {
    return serialize(() => readRetainedReadyHistoryFiles(decode, strictCapacity));
  },

  async writeRetainedReadyHistory(text: string, isCurrent: () => boolean = () => true,
    strictDecode?: (text: string) => Promise<unknown | null>): Promise<void> {
    if (!text || text.length > RETAINED_READY_HISTORY_MAX_TEXT) throw new HistoryCapacityError('prepared history cache');
    return serialize(async () => {
      if (!isCurrent()) return;
      // Recheck both existing paths under the write lock; do not overwrite a
      // newly discovered oversized receipt between the initial read and rename.
      if (strictDecode) await readRetainedReadyHistoryFiles(strictDecode, true);
      if (!isCurrent()) return;
      await ensureDir();
      const temporary = `${RETAINED_READY_HISTORY}.tmp`;
      await writeText(temporary, text);
      if (!isCurrent()) { await deletePath(temporary); return; }
      await deletePath(RETAINED_READY_HISTORY);
      await movePath(temporary, RETAINED_READY_HISTORY);
    });
  },

  /** Exact detached asset bytes encoded as base64, distinct from derived checkpoints.
   * The caller authenticates bytes and current manifest binding before accepting a slot. */
  async readDetachedBankRateHistoryAsset<T>(decode: (base64: string) => Promise<T | null>): Promise<T | null> {
    for (const path of [`${DETACHED_BANK_RATE_HISTORY_ASSET}.tmp`, DETACHED_BANK_RATE_HISTORY_ASSET]) {
      try {
        if (!IS_WEB) {
          const info = await FileSystem.getInfoAsync(path);
          if (!info.exists || info.isDirectory || (typeof info.size === 'number' && info.size > DETACHED_HISTORY_MAX_ENCODED)) continue;
        }
        const text = await readText(path);
        if (!text.length || text.length > DETACHED_HISTORY_MAX_ENCODED) continue;
        const value = await decode(text);
        if (value !== null) return value;
      } catch (error) {
        if (error instanceof HistoryCapacityError) throw error;
        /* A torn or mismatched temporary asset cannot hide a valid primary. */
      }
    }
    return null;
  },

  async writeDetachedBankRateHistoryAsset(base64: string, isCurrent: () => boolean = () => true): Promise<void> {
    if (!base64.length || base64.length > DETACHED_HISTORY_MAX_ENCODED) throw new Error('Detached history cache exceeds byte budget');
    return serialize(async () => {
      if (!isCurrent()) return;
      await ensureDir();
      const temporary = `${DETACHED_BANK_RATE_HISTORY_ASSET}.tmp`;
      await writeText(temporary, base64);
      if (!isCurrent()) return;
      await deletePath(DETACHED_BANK_RATE_HISTORY_ASSET);
      await movePath(temporary, DETACHED_BANK_RATE_HISTORY_ASSET);
    });
  },
};

/** Dormant v3 content-addressed cache; no production network path writes it. */
export const v3GenerationCache = createV3GenerationCache(
  {
    async read(path) {
      return (await pathExists(path)) ? await readText(path) : null;
    },
    async write(path, value) {
      await ensureDir();
      await ensureParentDirectory(path);
      await writeText(path, value);
    },
    async remove(path) {
      await deletePath(path);
    },
    async move(from, to) {
      await ensureParentDirectory(to);
      await movePath(from, to);
    },
  },
  `${DIR}v3`,
);
