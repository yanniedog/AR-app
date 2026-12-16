import type { CorePayload, DetailsPayload, RateRow } from '../types';
import { projectedProducts, type BrowseManifest } from './browseProjection';
import type { CoreIntegrityContext } from './sectionIntegrity';
import { SECTION_ORDER } from '../constants';
import { isBroadlyAvailable, isConditionalDepositRate, isNonStandard } from './format';
import { setSuitabilityAllowed } from './suitabilityGate';
import { afterFirstValue, cooperativeSliceMs, isFirstValuePending } from '../lib/firstValue';
import { yieldToUi } from '../lib/yieldToUi';
import { debugLog } from '../lib/debugLog';
import { cache } from './cache';

/**
 * One-shot suitability gate for the current core+details pair.
 * Built once after details warm; every list/filter then does O(1) Set lookups
 * instead of re-running assessAccess regexes across ~3.7k products per navigation.
 */
export type SuitabilityIndex = {
  runDate: string;
  /** Rolling core sha when known — distinguishes same-date republishes. */
  coreSha: string;
  /** Manifest details sha when known; empty when built without a sha. */
  detailsSha: string;
  allowed: Set<string>;
};

// Reclassify employer-sponsored visa eligibility on cached starts with unchanged payload hashes.
export const SUITABILITY_INDEX_SCHEMA_VERSION = 7 as const;

export type PersistedSuitabilityIndex = {
  schemaVersion: typeof SUITABILITY_INDEX_SCHEMA_VERSION;
  runDate: string;
  coreSha: string;
  detailsSha: string;
  allowed: string[];
};

let installed: SuitabilityIndex | null = null;
let inFlight: Promise<SuitabilityIndex | null> | null = null;
let inFlightKey = '';
let inFlightBeforeInstall: Array<() => void> = [];

export function getSuitabilityIndex(): SuitabilityIndex | null {
  return installed;
}

export function clearSuitabilityIndex(): void {
  installed = null;
  setSuitabilityAllowed(null);
  inFlight = null;
  inFlightKey = '';
}

/**
 * Fail closed while a replacement core/details pair is being classified.
 * Keeping the previous pair's Set can expose a product whose eligibility
 * changed; falling back to core-only name checks has the same integrity gap.
 */
export function closeSuitabilityGateUntilRebuild(): void {
  installed = null;
  setSuitabilityAllowed(new Set(), { rebuildClosed: true });
  inFlight = null;
  inFlightKey = '';
}

/**
 * The producer runs the pinned Android classifier against both exact assets.
 * Only use its complete product bitmap on the selected immutable edition.
 * This opens browsing only. The details index remains absent for alerts,
 * persistence and evidence consumers until the full rebuild succeeds.
 */
export function openProjectedBrowseGate(
  core: CorePayload, integrity: CoreIntegrityContext | null | undefined, manifest: BrowseManifest,
): boolean {
  if (installed) return false;
  const projected = projectedProducts(core, integrity, manifest);
  if (!projected) return false;
  setSuitabilityAllowed(projected.allowed);
  return true;
}

export function installSuitabilityIndex(index: SuitabilityIndex | null): void {
  installed = index;
  setSuitabilityAllowed(index?.allowed ?? null);
}

export function suitabilityIndexMatches(
  index: SuitabilityIndex | null,
  runDate: string,
  coreSha: string,
  detailsSha: string,
): boolean {
  return !!index &&
    index.runDate === runDate &&
    index.coreSha === coreSha &&
    index.detailsSha === detailsSha;
}

/** Install the tiny persisted gate when it exactly matches this payload pair. */
export async function hydrateSuitabilityIndex(
  runDate: string,
  coreSha: string,
  detailsSha: string,
): Promise<SuitabilityIndex | null> {
  const saved = await cache.readSuitabilityIndex();
  if (
    !saved ||
    saved.schemaVersion !== SUITABILITY_INDEX_SCHEMA_VERSION ||
    saved.runDate !== runDate ||
    saved.coreSha !== coreSha ||
    saved.detailsSha !== detailsSha ||
    !Array.isArray(saved.allowed) ||
    saved.allowed.some((key) => typeof key !== 'string')
  ) {
    return null;
  }
  const index: SuitabilityIndex = {
    runDate,
    coreSha,
    detailsSha,
    allowed: new Set(saved.allowed),
  };
  installSuitabilityIndex(index);
  debugLog.info('suitability', `index hydrated run_date=${runDate} allowed=${index.allowed.size}`);
  return index;
}

/** Collect every rate row across sections (shared with diagnostics). */
export function allCoreRateRows(core: CorePayload): RateRow[] {
  return SECTION_ORDER.flatMap((section) => core.sections[section]?.rates ?? []);
}

/**
 * Fields consumed by `isBroadlyAvailable`. A product key can occasionally carry
 * inconsistent duplicate identities in the upstream rows; retain each distinct
 * identity so the allowed Set keeps its historical "any allowed row wins"
 * semantics while identical rate tiers are classified only once.
 */
function suitabilityIdentity(row: RateRow): string {
  const key = row.product_key;
  const provider = row.provider ?? '';
  const name = row.product_name ?? '';
  const accountClass = row.account_class ?? '';
  const broad = row.broadly_available === true ? '1' : row.broadly_available === false ? '0' : '';
  const nonStd = isNonStandard(row) ? '1' : '0';
  const cond = isConditionalDepositRate(row) ? '1' : '0';
  if (!key.includes('\u0001') && !provider.includes('\u0001') && !name.includes('\u0001') && !accountClass.includes('\u0001')) {
    return `${key}\u0001${provider}\u0001${name}\u0001${accountClass}\u0001${broad}\u0001${nonStd}\u0001${cond}`;
  }
  return JSON.stringify([
    key,
    provider,
    name,
    accountClass,
    row.broadly_available ?? null,
    nonStd === '1',
    cond === '1',
  ]);
}

/**
 * Build the allowed-product Set in bounded work slices, including deduplication.
 * Processing yields let queued input run without waiting for a loading animation.
 */
export async function buildSuitabilityIndex(
  core: CorePayload,
  details: DetailsPayload | null | undefined,
  detailsSha = '',
  coreSha = '',
  chunkSize = 400,
): Promise<SuitabilityIndex> {
  const rows = allCoreRateRows(core);
  const products = details?.products ?? null;
  const allowed = new Set<string>();
  const identities = new Set<string>();
  const t0 = Date.now();
  let sliceStarted = t0;
  let processed = 0;
  // Check the clock periodically, without adding a promise per rate row. Keep
  // the existing chunkSize=0 opt-out for synchronous tooling/parity comparisons.
  const clockInterval = chunkSize > 0 ? Math.max(1, Math.min(32, Math.floor(chunkSize))) : 0;
  const sliceExpired = () => clockInterval > 0 &&
    ++processed % clockInterval === 0 && Date.now() - sliceStarted >= cooperativeSliceMs(8);

  for (const row of rows) {
    // The index is an existential product-key gate: once any identity passes,
    // no later tier can revoke it. Avoid repeating row classifiers and identity
    // serialization for the remaining tiers of that already-allowed product.
    // Rendering still applies its existing row-level exclusions independently.
    if (!allowed.has(row.product_key)) {
      const identity = suitabilityIdentity(row);
      if (!identities.has(identity)) {
        identities.add(identity);
        if (isBroadlyAvailable(row, products?.[row.product_key] ?? null)) {
          allowed.add(row.product_key);
        }
      }
    }
    if (sliceExpired()) {
      await yieldToUi(0);
      sliceStarted = Date.now();
    }
  }

  const index: SuitabilityIndex = {
    runDate: core.run_date,
    coreSha,
    detailsSha,
    allowed,
  };
  debugLog.info(
    'suitability',
    `index built run_date=${index.runDate} rows=${rows.length} identities=${identities.size} allowed=${allowed.size} ms=${Date.now() - t0} details=${products ? 'yes' : 'no'}`,
  );
  return index;
}

/**
 * Rebuild + install when the live store core/details match `core`.
 * No-ops if a newer refresh already replaced the dataset.
 * Coalesces concurrent rebuilds for the same run_date+coreSha+detailsSha.
 */
export async function rebuildAndInstallSuitabilityIndex(
  core: CorePayload,
  details: DetailsPayload | null | undefined,
  detailsSha: string,
  isCurrent: () => boolean,
  coreSha = '',
  beforeInstall?: () => void,
): Promise<SuitabilityIndex | null> {
  const key = `${core.run_date}|${coreSha}|${detailsSha}`;
  if (
    installed &&
    installed.runDate === core.run_date &&
    installed.coreSha === coreSha &&
    installed.detailsSha === detailsSha
  ) {
    return installed;
  }
  if (inFlight && inFlightKey === key) {
    // A joining caller still gets its publish step in the install tick.
    if (beforeInstall) inFlightBeforeInstall.push(beforeInstall);
    return inFlight;
  }
  const callbacks: Array<() => void> = beforeInstall ? [beforeInstall] : [];
  inFlightBeforeInstall = callbacks;

  const promise = (async () => {
    const index = await buildSuitabilityIndex(core, details, detailsSha, coreSha);
    if (!isCurrent()) return null;
    // Same tick as the install, so one render sees the open gate and the new details together.
    for (const publish of callbacks) publish();
    installSuitabilityIndex(index);
    const persist = async () => {
      // A deferred write must not overwrite a newer rebuild after publication refresh.
      if (!isCurrent()) return;
      try {
        await cache.writeSuitabilityIndex({
          schemaVersion: SUITABILITY_INDEX_SCHEMA_VERSION,
          runDate: index.runDate,
          coreSha: index.coreSha,
          detailsSha: index.detailsSha,
          allowed: [...index.allowed],
        });
      } catch (err) {
        debugLog.warn(
          'suitability',
          `index cache write failed: ${String((err as Error)?.message ?? err)}`,
        );
      }
    };
    if (isFirstValuePending()) {
      void afterFirstValue().then(persist);
    } else {
      await persist();
    }
    return index;
  })();

  inFlightKey = key;
  const tracked = promise.finally(() => {
    if (inFlight === tracked) {
      inFlight = null;
      inFlightKey = '';
    }
  });
  inFlight = tracked;
  return tracked;
}
