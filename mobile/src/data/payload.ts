import { hasAppHealthFetchGuard } from '../lib/appHealthTransportGuard';
import { bindVerifiedDetails } from './detailsIdentity';
import { decodeCompressedDetails } from './compressedDetails';
import * as Application from 'expo-application';
import * as Crypto from 'expo-crypto';
import { Gunzip, strFromU8 } from 'fflate';

import { resolvePayloadKeyHex } from '../lib/keyVault';
import { automaticDataUrl, MissingPublicPayloadError } from '../lib/automaticDataAccess';
import { decryptAsset, isEncryptedAsset } from '../lib/payloadCrypto';
import { decryptReleaseTransport, isReleaseTransport, MAX_TRANSPORT_ENCODED_BYTES, RELEASE_TRANSPORT_OVERHEAD } from '../lib/releaseTransport';

import { MANIFEST_URL, SUPPORTED_SCHEMA } from '../config';
import { debugLog } from '../lib/debugLog';
import { logFetchHttpError } from '../lib/degradationLog';
import { versionLt } from '../lib/versionCompare';
import { parseJsonHeavy, yieldToUi } from '../lib/yieldToUi';
import type { CorePayload, DetailsPayload, Manifest } from '../types';
import { normalizePublishedCore } from './publishedLoadingCorrections';
import { sealCoreHistoryAsync, type CoreIntegrityContext } from './sectionIntegrity';
import { normalizeBankInsightsPayload } from './bankInsights';
import { normalizeBankSpreadHistoryPayload } from './bankSpreadHistory';
import { normalizeHistoryBanksPayload } from './historyPayload';
import { normalizeRbaCalendar } from './rbaCalendar';
import { decodePayloadUtf8, inflatePayloadOffThread, MAX_PAYLOAD_INFLATED_BYTES } from './payloadInflation';
import { isRetryableTransportError, PayloadTransportError } from './loadFailure';
import { payloadDownloadTimeoutMs } from './payloadNetworkBudget';
import {
  fileNameFromUrl,
  type PayloadProgressHandler,
  type PayloadProgressPhase,
  type PayloadProgressSnapshot,
} from './downloadProgress';

const INFLATE_CHUNK_BYTES = 64 * 1024;
export const BANK_SPREAD_MAX_COMPRESSED_BYTES = 8 * 1024 * 1024;
export const BANK_SPREAD_MAX_INFLATED_BYTES = 64 * 1024 * 1024;

/**
 * Decompress a large gzip without monopolising the JS thread for the entire
 * payload. Fflate's async worker API is unavailable in React Native, so feed
 * its streaming inflater bounded compressed chunks and yield between pushes.
 */
export async function gunzipCooperatively(
  bytes: Uint8Array,
  chunkBytes: number = INFLATE_CHUNK_BYTES,
  maxOutputBytes: number = Number.POSITIVE_INFINITY,
): Promise<Uint8Array> {
  const safeChunkBytes = Math.max(1, Math.floor(chunkBytes));
  const outputs: Uint8Array[] = [];
  let outputBytes = 0;
  const stream = new Gunzip((chunk) => {
    outputBytes += chunk.length;
    if (outputBytes > maxOutputBytes) {
      throw new Error(`inflated asset exceeds ${maxOutputBytes} byte limit`);
    }
    outputs.push(chunk);
  });
  for (let offset = 0; offset < bytes.length; offset += safeChunkBytes) {
    const end = Math.min(bytes.length, offset + safeChunkBytes);
    stream.push(bytes.subarray(offset, end), end === bytes.length);
    // Bounded inflate slices need an input macrotask, not an interaction wait:
    // a running audit animation can otherwise add 48 ms to every 64 KiB block.
    if (end < bytes.length) await yieldToUi(0);
  }
  const result = new Uint8Array(outputBytes);
  let writeOffset = 0;
  for (const chunk of outputs) {
    result.set(chunk, writeOffset);
    writeOffset += chunk.length;
  }
  return result;
}

export interface DownloadOpts {
  signal?: AbortSignal;
  fileName?: string;
  expectedBytes?: number;
  /** Hard ceiling for bytes received before hash verification. */
  maxCompressedBytes?: number;
  /** Hard ceiling enforced while inflating, not after allocation. */
  maxInflatedBytes?: number;
  /** Immutable descriptor's exact expanded byte count, when declared. */
  expectedInflatedBytes?: number;
  /** V3 immutable descriptors require exact compressed and inflated sizes. */
  requireExactBytes?: boolean;
  /** Optional immutable contract encoding assertion. */
  expectedEncoding?: 'gzip' | 'identity';
  /** Legacy domain encoding ARE1; independent ARE2 release transport is unwrapped first. */
  allowEncrypted?: boolean;
  /** Receives a copy of the exact downloaded bytes after descriptor SHA verification. */
  onVerifiedBytes?: (bytes: Uint8Array) => void;
  onProgress?: PayloadProgressHandler;
}

function emit(
  onProgress: PayloadProgressHandler | undefined,
  snapshot: PayloadProgressSnapshot,
): void {
  onProgress?.(snapshot);
}

/**
 * Download raw bytes with XMLHttpRequest progress events (works on iOS/Android).
 * Falls back to `expectedBytes` when Content-Length is missing.
 */

/**
 * Stable URL (no Date.now bust). Mutable Worker tags use max-age=30 — ≤30s
 * freshness lag is accepted. Isolate concurrency 503s need the AR-local Worker
 * MAX_ACTIVE raise; the Worker already strips `_` from its Cache API key.
 */
function manifestFetchUrl(url: string): string {
  return url;
}

export const PAYLOAD_FETCH_ATTEMPTS = 3;

/** Jittered exponential backoff between attempts of one download (0-based). */
export function payloadRetryBackoffMs(attempt: number, random: () => number = Math.random): number {
  const base = 500 * 2 ** Math.max(0, attempt);
  return Math.round(base * (0.5 + random()));
}

let retrySleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
/** Test seam: replace the backoff sleep. */
export function setPayloadRetrySleepForTests(sleep: ((ms: number) => Promise<void>) | null): void {
  retrySleep = sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
}

/**
 * Shared download path with bounded retries for transient failures: network
 * errors, timeouts, HTTP 5xx and 429. Integrity, size and 404 failures are
 * never retried.
 */
async function downloadWireBytes(
  url: string,
  opts: DownloadOpts & { phase?: PayloadProgressPhase; legacySha?: string; latestManifestSha?: string } = {},
): Promise<ArrayBuffer> {
  // Audit transport measures one deterministic attempt per request.
  if (hasAppHealthFetchGuard()) return downloadWireBytesOnce(url, opts);
  let mirror = false;
  for (let attempt = 0; ; attempt++) {
    try {
      if (!mirror) return await downloadWireBytesOnce(url, opts);
      // The two paths have separate gateway caches. A rolling alias can lag
      // during publication. Never parse it unless it is byte-identical to the
      // index-selected revision. Reserve the final attempt for that revision.
      const bytes = await downloadWireBytesOnce(MANIFEST_URL, opts);
      if (toHex(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(bytes))) === opts.latestManifestSha) return bytes;
      debugLog.warn('payload', 'latest mirror differs from selected manifest');
      mirror = false;
      continue;
    } catch (err) {
      if (attempt + 1 >= PAYLOAD_FETCH_ATTEMPTS || opts.signal?.aborted || (!mirror && !isRetryableTransportError(err))) throw err;
      mirror = attempt === 0 && !!opts.latestManifestSha && err instanceof PayloadTransportError && err.status === 502 &&
        url !== MANIFEST_URL && !!automaticDataUrl(url) && !!automaticDataUrl(MANIFEST_URL);
      const delay = payloadRetryBackoffMs(attempt);
      debugLog.warn('payload', `retry attempt=${attempt + 2}/${PAYLOAD_FETCH_ATTEMPTS} delay_ms=${delay} reason=${String((err as Error)?.message ?? err)} file=${opts.fileName ?? fileNameFromUrl(url)}`);
      await retrySleep(delay);
      if (opts.signal?.aborted) throw new Error('Payload download cancelled');
    }
  }
}

async function downloadWireBytesOnce(
  url: string,
  opts: DownloadOpts & { phase?: PayloadProgressPhase; legacySha?: string } = {},
): Promise<ArrayBuffer> {
  if (opts.signal?.aborted) throw new Error('Payload download cancelled');
  const deliveryUrl = automaticDataUrl(url);
  const legacyHeaders = opts.legacySha ? { 'X-AR-Legacy-SHA256': opts.legacySha } : undefined;
  if (opts.legacySha && (!deliveryUrl || !/^[a-f0-9]{64}$/.test(opts.legacySha))) {
    throw new Error('Historical data delivery identity is invalid');
  }
  if (
    opts.requireExactBytes &&
    (
      typeof opts.expectedBytes !== 'number' ||
      !Number.isSafeInteger(opts.expectedBytes) ||
      opts.expectedBytes <= 0 ||
      (
        typeof opts.maxCompressedBytes === 'number' &&
        opts.expectedBytes > opts.maxCompressedBytes
      )
    )
  ) {
    throw new Error(
      'exact compressed asset size requires a positive safe-integer expectedBytes within the compressed byte limit',
    );
  }
  const fileName = opts.fileName ?? fileNameFromUrl(url);
  const phase = opts.phase ?? 'download';
  const startedAt = Date.now();
  const timeoutMs = payloadDownloadTimeoutMs(opts.expectedBytes);
  emit(opts.onProgress, {
    phase,
    fileName,
    bytesReceived: 0,
    totalBytes: opts.expectedBytes ?? null,
    startedAt,
  });

  if (hasAppHealthFetchGuard()) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    opts.signal?.addEventListener('abort', abort, { once: true });
    if (opts.signal?.aborted) controller.abort();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await globalThis.fetch(url, { signal: controller.signal, headers: legacyHeaders });
      if (!response.ok) {
        if (deliveryUrl && response.status === 404) throw new MissingPublicPayloadError(url);
        throw new PayloadTransportError('http', response.status);
      }
      const buf = await response.arrayBuffer();
      if (opts.maxCompressedBytes != null && buf.byteLength > opts.maxCompressedBytes) {
        throw new Error(`compressed asset exceeds ${opts.maxCompressedBytes} byte limit`);
      }
      if (opts.requireExactBytes && buf.byteLength !== opts.expectedBytes) {
        throw new Error(`compressed asset size mismatch (expected ${opts.expectedBytes}, got ${buf.byteLength})`);
      }
      emit(opts.onProgress, { phase, fileName, bytesReceived: buf.byteLength, totalBytes: buf.byteLength, startedAt });
      return buf;
    } finally {
      clearTimeout(timer);
      opts.signal?.removeEventListener('abort', abort);
    }
  }

  return new Promise((resolve, reject) => {
    let lastEmitAt = 0;
    const xhr = new XMLHttpRequest();
    xhr.open('GET', deliveryUrl ?? url);
    if (opts.legacySha) xhr.setRequestHeader('X-AR-Legacy-SHA256', opts.legacySha);
    xhr.timeout = timeoutMs;
    xhr.responseType = 'arraybuffer';
    xhr.ontimeout = () => reject(new PayloadTransportError('timeout'));
    xhr.onprogress = (event) => {
      if (opts.maxCompressedBytes != null && event.loaded > opts.maxCompressedBytes) {
        xhr.abort();
        reject(new Error(`compressed asset exceeds ${opts.maxCompressedBytes} byte limit`));
        return;
      }
      const now = Date.now();
      const totalBytes = event.lengthComputable
        ? event.total
        : (opts.expectedBytes ?? null);
      const isFinal = totalBytes !== null && event.loaded >= totalBytes;
      if (!isFinal && now - lastEmitAt < 150) {
        return;
      }
      lastEmitAt = now;
      emit(opts.onProgress, {
        phase,
        fileName,
        bytesReceived: event.loaded,
        totalBytes,
        startedAt,
      });
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const buf = xhr.response as ArrayBuffer;
        if (!buf) {
          reject(new Error('empty response'));
          return;
        }
        if (opts.maxCompressedBytes != null && buf.byteLength > opts.maxCompressedBytes) {
          reject(new Error(`compressed asset exceeds ${opts.maxCompressedBytes} byte limit`));
          return;
        }
        if (opts.requireExactBytes && buf.byteLength !== opts.expectedBytes) {
          reject(new Error(`compressed asset size mismatch (expected ${opts.expectedBytes}, got ${buf.byteLength})`));
          return;
        }
        emit(opts.onProgress, {
          phase,
          fileName,
          bytesReceived: buf.byteLength,
          totalBytes: buf.byteLength,
          startedAt,
        });
        resolve(buf);
        return;
      }
      logFetchHttpError(url, xhr.status, phase);
      reject(deliveryUrl && xhr.status === 404 ? new MissingPublicPayloadError(url) : new PayloadTransportError('http', xhr.status));
    };
    xhr.onerror = () => {
      debugLog.error('payload', `download failed url=${url}`);
      logFetchHttpError(url, 0, `${phase}:network_error`);
      reject(new PayloadTransportError('network'));
    };
    const abort = () => { xhr.abort(); reject(new Error('Payload download cancelled')); };
    opts.signal?.addEventListener('abort', abort, { once: true });
    xhr.onloadend = () => opts.signal?.removeEventListener('abort', abort);
    if (opts.signal?.aborted) { abort(); return; }
    xhr.send();
  });
}

/** Authenticate transport before validating unchanged domain sizes and hashes. */
async function downloadBytes(
  url: string,
  opts: DownloadOpts & { phase?: PayloadProgressPhase; latestManifestSha?: string } = {},
): Promise<ArrayBuffer> {
  const limit = opts.maxCompressedBytes ?? MAX_TRANSPORT_ENCODED_BYTES;
  if (!Number.isSafeInteger(limit) || limit < 0 || limit > MAX_TRANSPORT_ENCODED_BYTES ||
      (opts.requireExactBytes && (!Number.isSafeInteger(opts.expectedBytes) ||
        opts.expectedBytes! <= 0 || opts.expectedBytes! > limit))) {
    throw new Error('exact compressed asset size requires a positive safe-integer expectedBytes within the compressed byte limit');
  }
  const wire = new Uint8Array(await downloadWireBytes(url, {
    ...opts, requireExactBytes: false, maxCompressedBytes: limit + RELEASE_TRANSPORT_OVERHEAD,
  }));
  // Managed transport must be opened on the service, never by a device key.
  // Legacy ARE1 domain bytes remain hashed before the service opens them below.
  if (automaticDataUrl(url) && isReleaseTransport(wire)) {
    throw new Error('Data service returned unopened transport');
  }
  const bytes = isReleaseTransport(wire)
    ? await decryptReleaseTransport(wire, resolvePayloadKeyHex, limit)
    : wire;
  if (bytes.length > limit) throw new Error(`compressed asset exceeds ${limit} byte limit`);
  if (opts.requireExactBytes && bytes.length !== opts.expectedBytes) {
    throw new Error(`compressed asset size mismatch (expected ${opts.expectedBytes}, got ${bytes.length})`);
  }
  return bytes.slice().buffer as ArrayBuffer;
}

/**
 * Fetch and parse the rolling manifest. Throws on network/HTTP errors, and on a
 * payload that needs a newer app build — so an out-of-date client never replaces
 * its compatible offline cache with an incompatible payload.
 */
export async function fetchManifest(
  url: string = MANIFEST_URL,
  onProgress?: PayloadProgressHandler,
  expectedSha?: string,
  selection?: 'selected-latest',
): Promise<Manifest> {
  const buf = await downloadBytes(manifestFetchUrl(url), {
    latestManifestSha: selection === 'selected-latest' ? expectedSha : undefined,
    maxCompressedBytes: 4 * 1024 * 1024,
    fileName: 'manifest.json',
    onProgress,
    phase: 'manifest',
  });
  // Stay on the manifest phase — never jump to "parse json" at 100% for this
  // tiny catalog while later finalize/download work is still outstanding.
  emit(onProgress, {
    phase: 'manifest',
    fileName: 'manifest.json',
    bytesReceived: buf.byteLength,
    totalBytes: buf.byteLength,
    startedAt: Date.now(),
    phaseComplete: true,
  });
  const text = strFromU8(new Uint8Array(buf));
  if (expectedSha && toHex(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(buf))) !== expectedSha) {
    throw new Error('Selected manifest sha256 mismatch');
  }
  const m = await parseJsonHeavy<Manifest>(text);
  if (typeof m.schema_version === 'number' && m.schema_version > SUPPORTED_SCHEMA) {
    throw new Error(`payload schema v${m.schema_version} unsupported (app supports v${SUPPORTED_SCHEMA}); update the app`);
  }
  const appVersion = Application.nativeApplicationVersion;
  if (m.app_min_version && appVersion && versionLt(appVersion, m.app_min_version)) {
    throw new Error(`payload requires app >= ${m.app_min_version} (have ${appVersion}); update the app`);
  }
  debugLog.info('payload', `manifest ok run_date=${m.run_date} schema=${m.schema_version ?? 'n/a'}`);
  return m;
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Download a gzipped JSON asset and inflate it to a UTF-8 string (no TextDecoder dep).
 * When `expectedSha` is given, the raw bytes are verified against it before inflating —
 * so a stale asset served during a same-URL clobber can't be cached under a new hash.
 */
async function downloadInflationInput(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
) {
  const fileName = opts.fileName ?? fileNameFromUrl(url);
  const buf = await downloadBytes(url, { ...opts, fileName, phase: 'download' });
  const byteLen = buf.byteLength;

  const verifyStarted = Date.now();
  emit(opts.onProgress, {
    phase: 'verify',
    fileName,
    bytesReceived: byteLen,
    totalBytes: byteLen,
    startedAt: verifyStarted,
    phaseComplete: false,
  });
  if (expectedSha) {
    // expo-crypto on Android bridges Uint8Array → Kotlin ByteArray; raw ArrayBuffer fails.
    await yieldToUi(0);
    const digest = await Crypto.digest(
      Crypto.CryptoDigestAlgorithm.SHA256,
      new Uint8Array(buf),
    );
    const actual = toHex(digest);
    if (actual !== expectedSha) {
      throw new Error(`asset sha256 mismatch (expected ${expectedSha.slice(0, 12)}…, got ${actual.slice(0, 12)}…)`);
    }
  }
  opts.onVerifiedBytes?.(new Uint8Array(buf).slice());
  emit(opts.onProgress, {
    phase: 'verify',
    fileName,
    bytesReceived: byteLen,
    totalBytes: byteLen,
    startedAt: verifyStarted,
    phaseComplete: true,
  });

  const inflateStarted = Date.now();
  emit(opts.onProgress, {
    phase: 'inflate',
    fileName,
    bytesReceived: byteLen,
    totalBytes: byteLen,
    startedAt: inflateStarted,
    phaseComplete: false,
  });
  // Always yield before inflate/decrypt/gunzip — compressed byteLen can be well
  // under the parse threshold while the expanded JSON is multi-MB on the JS thread.
  await yieldToUi(0);
  let bytes: Uint8Array = new Uint8Array(buf);
  // Encrypted assets (ARE1 magic) are decrypted to the gzip layer first; the
  // sha256 above was computed over the ciphertext, matching the manifest.
  if (isEncryptedAsset(bytes)) {
    if (opts.allowEncrypted === false) throw new Error('encrypted asset is not allowed by this contract');
    if (automaticDataUrl(url)) {
      const sourceSha = expectedSha ?? toHex(await Crypto.digest(Crypto.CryptoDigestAlgorithm.SHA256, new Uint8Array(bytes)));
      bytes = new Uint8Array(await downloadWireBytes(url, { ...opts, legacySha: sourceSha,
        requireExactBytes: false, expectedBytes: undefined,
        maxCompressedBytes: opts.maxCompressedBytes ?? MAX_TRANSPORT_ENCODED_BYTES }));
      if (isEncryptedAsset(bytes) || isReleaseTransport(bytes)) throw new Error('Historical data service returned unopened transport');
    } else bytes = decryptAsset(bytes, await resolvePayloadKeyHex());
  }
  // GitHub release assets are served raw; the bytes are our gzip. If a proxy
  // already decoded gzip transport, the bytes are plain JSON — handle both.
  const looksGzipped = bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
  if (opts.expectedEncoding === 'gzip' && !looksGzipped) {
    throw new Error('asset encoding mismatch (expected gzip)');
  }
  if (opts.expectedEncoding === 'identity' && looksGzipped) {
    throw new Error('asset encoding mismatch (expected identity)');
  }
  return { bytes, looksGzipped, originalBytes: bytes.buffer === buf, fileName, byteLen, inflateStarted };
}

export async function downloadInflate(url: string, expectedSha?: string, opts: DownloadOpts = {}): Promise<string> {
  return inflateText(await downloadInflationInput(url, expectedSha, opts), opts);
}

async function inflateText(input: Awaited<ReturnType<typeof downloadInflationInput>>, opts: DownloadOpts): Promise<string> {
  const { bytes, looksGzipped, fileName, byteLen, inflateStarted } = input;
  if (!looksGzipped) {
    if (opts.maxInflatedBytes != null && bytes.length > opts.maxInflatedBytes) {
      throw new Error(`inflated asset exceeds ${opts.maxInflatedBytes} byte limit`);
    }
    if (opts.requireExactBytes && opts.expectedInflatedBytes != null && bytes.length !== opts.expectedInflatedBytes) {
      throw new Error(`inflated asset size mismatch (expected ${opts.expectedInflatedBytes}, got ${bytes.length})`);
    }
    emit(opts.onProgress, {
      phase: 'inflate',
      fileName,
      bytesReceived: byteLen,
      totalBytes: byteLen,
      startedAt: inflateStarted,
      phaseComplete: true,
    });
    return decodePayloadUtf8(bytes);
  }
  const limit = Math.min(opts.maxInflatedBytes ?? MAX_PAYLOAD_INFLATED_BYTES, MAX_PAYLOAD_INFLATED_BYTES);
  const expectedInflated = opts.requireExactBytes ? opts.expectedInflatedBytes : undefined;
  const decoded = await inflatePayloadOffThread(bytes, limit, expectedInflated);
  if (decoded !== null) {
    emit(opts.onProgress, { phase: 'inflate', fileName, bytesReceived: byteLen, totalBytes: byteLen,
      startedAt: inflateStarted, phaseComplete: true });
    return decoded;
  }
  const inflated = await gunzipCooperatively(bytes, INFLATE_CHUNK_BYTES, limit);
  if (opts.requireExactBytes && opts.expectedInflatedBytes != null && inflated.length !== opts.expectedInflatedBytes) {
    throw new Error(`inflated asset size mismatch (expected ${opts.expectedInflatedBytes}, got ${inflated.length})`);
  }
  emit(opts.onProgress, {
    phase: 'inflate',
    fileName,
    bytesReceived: byteLen,
    totalBytes: byteLen,
    startedAt: inflateStarted,
    phaseComplete: true,
  });
  return decodePayloadUtf8(inflated);
}

export interface CoreResult {
  text: string;
  core: CorePayload;
  integrity: CoreIntegrityContext;
}

export async function downloadCore(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<CoreResult> {
  const fileName = opts.fileName ?? fileNameFromUrl(url);
  const text = await downloadInflate(url, expectedSha, opts);
  const parseStarted = Date.now();
  emit(opts.onProgress, {
    phase: 'parse',
    fileName,
    bytesReceived: 0,
    totalBytes: text.length,
    startedAt: parseStarted,
    phaseComplete: false,
  });
  const core = await parseJsonHeavy<CorePayload>(text);
  await sealCoreHistoryAsync(core, () => yieldToUi(0));
  const normalized = normalizePublishedCore(core, { coreSha256: expectedSha ?? null });
  // Leave parse incomplete until the caller finishes cache install — otherwise
  // the bar hits 100% while writeBundle is still flushing multi-MB JSON.
  emit(opts.onProgress, {
    phase: 'install',
    fileName,
    bytesReceived: 0,
    totalBytes: text.length,
    startedAt: Date.now(),
    phaseComplete: false,
  });
  return { text, core: normalized.core, integrity: normalized.integrity };
}

export type DetailsResult = { details: DetailsPayload } & (
  { text: string; compressed?: never } | { compressed: Uint8Array; text?: never }
);

export async function downloadDetails(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<DetailsResult> {
  const fileName = opts.fileName ?? fileNameFromUrl(url);
  const input = await downloadInflationInput(url, expectedSha, opts);
  if (expectedSha && opts.requireExactBytes && input.looksGzipped && input.originalBytes) {
    const details = await decodeCompressedDetails(input.bytes, expectedSha,
      Math.min(opts.maxInflatedBytes ?? MAX_PAYLOAD_INFLATED_BYTES, MAX_PAYLOAD_INFLATED_BYTES), opts.expectedInflatedBytes);
    if (details) {
      emit(opts.onProgress, { phase: 'parse', fileName, bytesReceived: input.byteLen, totalBytes: input.byteLen,
        startedAt: input.inflateStarted, phaseComplete: true });
      return { details, compressed: input.bytes };
    }
  }
  const text = await inflateText(input, opts);
  const parseStarted = Date.now();
  emit(opts.onProgress, {
    phase: 'parse',
    fileName,
    bytesReceived: 0,
    totalBytes: text.length,
    startedAt: parseStarted,
    phaseComplete: false,
  });
  const details = await parseJsonHeavy<DetailsPayload>(text);
  emit(opts.onProgress, {
    phase: 'parse',
    fileName,
    bytesReceived: text.length,
    totalBytes: text.length,
    startedAt: parseStarted,
    phaseComplete: true,
  });
  return { text, details: bindVerifiedDetails(details, expectedSha) };
}

export interface SearchIndexResult {
  text: string;
  searchIndex: import('./detailSearch').SearchIndexPayload;
}

export async function downloadSearchIndex(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<SearchIndexResult> {
  const text = await downloadInflate(url, expectedSha, opts);
  const searchIndex = await parseJsonHeavy<SearchIndexResult['searchIndex']>(text);
  return { text, searchIndex };
}

export interface BankInsightsResult {
  text: string;
  bankInsights: import('./bankInsights').BankInsightsPayload;
}

export async function downloadBankInsights(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<BankInsightsResult> {
  const text = await downloadInflate(url, expectedSha, opts);
  const parsed = await parseJsonHeavy<unknown>(text);
  const bankInsights = normalizeBankInsightsPayload(parsed);
  if (!bankInsights) {
    throw new Error('bank_history payload failed validation');
  }
  return { text, bankInsights };
}

export async function downloadBankSpreadHistory(
  url: string,
  expectedSha: string,
  opts: DownloadOpts = {},
): Promise<{
  text: string;
  bankSpreadHistory: import('./bankSpreadHistory').BankSpreadHistoryPayload;
  verifiedBytes: Uint8Array;
}> {
  if (!/^[0-9a-f]{64}$/.test(expectedSha)) {
    throw new Error('bank_spread_history requires a lowercase SHA-256 descriptor');
  }
  let verifiedBytes: Uint8Array | null = null;
  const callerVerifiedBytes = opts.onVerifiedBytes;
  const text = await downloadInflate(url, expectedSha, {
    ...opts,
    maxCompressedBytes: Math.min(
      opts.maxCompressedBytes ?? BANK_SPREAD_MAX_COMPRESSED_BYTES,
      BANK_SPREAD_MAX_COMPRESSED_BYTES,
    ),
    maxInflatedBytes: Math.min(
      opts.maxInflatedBytes ?? BANK_SPREAD_MAX_INFLATED_BYTES,
      BANK_SPREAD_MAX_INFLATED_BYTES,
    ),
    expectedEncoding: 'gzip',
    allowEncrypted: false,
    onVerifiedBytes(bytes) {
      verifiedBytes = bytes;
      callerVerifiedBytes?.(bytes.slice());
    },
  });
  if (!verifiedBytes) throw new Error('bank_spread_history raw bytes were not verified');
  const parsed = await parseJsonHeavy<unknown>(text);
  const bankSpreadHistory = normalizeBankSpreadHistoryPayload(parsed);
  if (!bankSpreadHistory) throw new Error('bank_spread_history payload failed validation');
  return { text, bankSpreadHistory, verifiedBytes };
}

export interface HistoryBanksResult {
  text: string;
  historyBanks: import('./historyPayload').HistoryBanksPayload;
}

export async function downloadHistoryBanks(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<HistoryBanksResult> {
  const text = await downloadInflate(url, expectedSha, opts);
  const parsed = await parseJsonHeavy<unknown>(text);
  const historyBanks = normalizeHistoryBanksPayload(parsed);
  if (!historyBanks) {
    throw new Error('history_banks payload failed validation');
  }
  return { text, historyBanks };
}

export interface RbaCalendarResult {
  text: string;
  rbaCalendar: import('./rbaCalendar').RbaCalendar;
}

export async function downloadRbaCalendar(
  url: string,
  expectedSha?: string,
  opts: DownloadOpts = {},
): Promise<RbaCalendarResult> {
  const text = await downloadInflate(url, expectedSha, opts);
  const parsed = await parseJsonHeavy<unknown>(text);
  const rbaCalendar = normalizeRbaCalendar(parsed);
  if (!rbaCalendar) {
    throw new Error('rba_calendar payload failed validation');
  }
  return { text, rbaCalendar };
}
