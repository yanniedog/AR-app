import { cache, type CacheMeta } from './cache';
import { normalizeHistoryBanksPayload } from './historyPayload';
import {
  SAMPLE_MAX_AGE_DAYS,
  sampleCore,
  sampleFallbackIsUsable,
  sampleManifest,
} from './sample';
import { debugLog } from '../lib/debugLog';
import type { HistoryBanksPayload } from './historyPayload';

export async function readValidatedHistoryBanks(isCurrent: () => boolean = () => true): Promise<HistoryBanksPayload | null> {
  const raw = await cache.readHistoryBanks();
  if (!raw) return null;
  const normalized = normalizeHistoryBanksPayload(raw);
  if (normalized) return normalized;
  debugLog.warn('store', 'discarding invalid cached history banks payload');
  if (isCurrent()) await cache.clearHistoryBanks();
  return null;
}

export function noDataErrorMessage(): string {
  return 'No verified rates are available. Connect to refresh.';
}

export function sampleAgeErrorMessage(): string {
  return `Bundled sample observed ${sampleManifest.run_date} is outside the ${SAMPLE_MAX_AGE_DAYS}-day safety window. Connect to load verified rates.`;
}

/** Dated offline bootstrap pack — labelled source=sample, never silent mock rates. */
export async function installSampleSeed(
  opts: { allowWrite?: () => boolean | Promise<boolean> } = {},
): Promise<void> {
  if (!sampleFallbackIsUsable()) {
    throw new Error(sampleAgeErrorMessage());
  }
  const seedMeta: CacheMeta = {
    manifest: sampleManifest,
    source: 'sample',
    savedAt: new Date().toISOString(),
    coreSha: sampleManifest.files.core.sha256,
    detailsSha: null,
  };
  // Best-effort only: callers still paint the in-memory sample when disk is full
  // or a newer revisioned cache rejects the write. Never overwrite a verified
  // remote/cache bundle that landed while we were awaiting.
  try {
    if (opts.allowWrite && !(await opts.allowWrite())) {
      debugLog.info('store', 'skipping sample cache seed; verified data already present');
      return;
    }
    const existing = await cache.readMeta().catch(() => null);
    if (existing && existing.source !== 'sample') {
      debugLog.info(
        'store',
        `skipping sample cache seed; ${existing.source} cache already installed`,
      );
      return;
    }
    await cache.writeBundle(seedMeta, JSON.stringify(sampleCore));
  } catch (err) {
    debugLog.warn(
      'store',
      `sample cache seed failed (continuing in-memory): ${String((err as Error)?.message ?? err)}`,
    );
  }
}

/** Coalesce concurrent ensure* calls; `request` supersedes stale product-history writes. */
export const productHistorySyncState: {
  request: number;
  inFlight: Promise<void> | null;
  inFlightCoreSha: string | null;
  inFlightBundleSha: string | null;
} = { request: 0, inFlight: null, inFlightCoreSha: null, inFlightBundleSha: null };

export const historyBanksSyncState: {
  inFlight: Promise<void> | null;
  inFlightCoreSha: string | null;
  /** Manifest history_banks.sha256 (or daily-sync key) for the in-flight ensure. */
  inFlightHistorySha: string | null;
} = { inFlight: null, inFlightCoreSha: null, inFlightHistorySha: null };
