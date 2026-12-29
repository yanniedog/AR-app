import { gunzipSync, strFromU8 } from 'fflate';
import { bytesToHex, hexToBytes } from '@noble/hashes/utils';
import { sha256 } from '@noble/hashes/sha256';
import type { CoreIntegrityContext } from './sectionIntegrity';
import type { CorePayload, Manifest, RateRow, SectionKey } from '../types';
import { consecutiveDays, isValidCalendarDate } from '../lib/calendarDate';
import { rateTierSignature } from './deviceRateTierSignature';
import { toFraction } from './rateNumbers';
import { knownPublishedTdPaymentConflict } from './tdPaymentCadenceConflict';
import type { ProductBestRateSummary } from './productHistoryModel';

export type ExactRateMove = [priorDay: string, priorRate: number, firstSeen: string, rate: number];
export type RateMoves = Partial<Record<SectionKey, Record<string, Record<number, ExactRateMove>>>>;
type BoundCore = Pick<CoreIntegrityContext, 'core' | 'coreSha256'>;
type MovementCore = CorePayload & { exact_rate_moves?: RateMoves };
type LegacySnapshot = { core_sha256: string; run_date: string; gzip_hex: string; sha256: string };
const legacyMoves = new Map<string, RateMoves>();

function legacySnapshot(runDate: string): LegacySnapshot | undefined {
  // Keep the large archived observations out of startup for producer-backed publications.
  if (runDate === '2026-11-28') return require('./legacyExactMoves.snapshot.json') as LegacySnapshot;
  if (runDate === '2026-11-29') return require('./legacyExactMoves-2026-11-29.snapshot.json') as LegacySnapshot;
  return undefined;
}

export function rateMovesForCore(core: MovementCore | null, integrity?: BoundCore | null): RateMoves | undefined {
  if (!core || integrity?.core !== core) return undefined;
  if (core.exact_rate_moves) return core.exact_rate_moves;
  // Load archived observations only for an explicitly pinned, verified pre-migration edition.
  const snapshot = legacySnapshot(core.run_date);
  if (!snapshot || snapshot.core_sha256 !== integrity.coreSha256) return undefined;
  let moves = legacyMoves.get(snapshot.sha256);
  if (!moves) {
    const bytes = gunzipSync(hexToBytes(snapshot.gzip_hex));
    if (bytesToHex(sha256(bytes)) !== snapshot.sha256) return undefined;
    moves = JSON.parse(strFromU8(bytes)) as RateMoves;
    legacyMoves.set(snapshot.sha256, moves);
  }
  return moves;
}

export function rateEvidenceId(kind: 'rate-move' | 'rate-evidence', manifest: Manifest | null | undefined,
  section: SectionKey, row: RateRow): string {
  return JSON.stringify([kind, manifest?.tag, manifest?.files.core.sha256, section, row.product_key, row.rate_index]);
}
const members = new WeakMap<readonly RateRow[], WeakSet<RateRow>>();

// A verified publication authenticates its bytes, but it can still bind one
// index to two offers or list the same descriptor at multiple indices. Group
// the immutable rows once and only encode products with a displayed movement.
const moveCandidates = new WeakMap<readonly RateRow[], {
  pending: Map<string, RateRow[]>;
  unique: WeakSet<RateRow>;
}>();

function uniqueMovementRow(rows: readonly RateRow[], source: RateRow): boolean {
  let cache = moveCandidates.get(rows);
  if (!cache) {
    cache = { pending: new Map(), unique: new WeakSet() };
    for (const row of rows) {
      const group = cache.pending.get(row.product_key);
      if (group) group.push(row);
      else cache.pending.set(row.product_key, [row]);
    }
    moveCandidates.set(rows, cache);
  }
  const group = cache.pending.get(source.product_key);
  if (group) {
    cache.pending.delete(source.product_key);
    const indices = new Map<number, RateRow | null>();
    const offers = new Map<string, RateRow | null>();
    for (const row of group) {
      if (row.rate_index != null) indices.set(row.rate_index, indices.has(row.rate_index) ? null : row);
      const key = rateTierSignature(row);
      offers.set(key, offers.has(key) ? null : row);
    }
    for (const row of offers.values()) {
      if (row && row.rate_index != null && indices.get(row.rate_index) === row) cache.unique.add(row);
    }
  }
  return cache.unique.has(source);
}

/**
 * Exact-rate product details keep a stable short hero id for Android selectors and a
 * structured parent identity for audit binding. Price-match only gates the non-exact
 * hero id; selected-offer routes always expose structured identity when the edition
 * and tier are known, including when the visible figure is a comparison rate.
 */
export function selectedOfferIdentityIds(args: {
  exactRateRequested: boolean;
  requestedRateIndex: number | null | undefined;
  row: RateRow;
  section: SectionKey;
  manifest: Manifest | null | undefined;
  core: CorePayload | null;
  sourceRow: RateRow;
  displayedForMatch: number | string | null | undefined;
}): { heroId: string | undefined; structuredParentId: string | undefined } {
  const structured =
    args.row.rate_index != null && args.manifest?.tag && args.manifest.files?.core?.sha256
      ? rateEvidenceId('rate-evidence', args.manifest, args.section, args.row)
      : undefined;
  const matched = matchesPublishedRate(args.core, args.section, args.sourceRow, args.displayedForMatch);
  const priceEvidenceId = matched ? structured : undefined;
  if (args.exactRateRequested && args.requestedRateIndex === args.row.rate_index) {
    return { heroId: 'selected-offer-rate', structuredParentId: structured };
  }
  return { heroId: priceEvidenceId, structuredParentId: undefined };
}

/** Bind a displayed price to its unmodified published row before looking up history. */
export function matchesPublishedRate(core: CorePayload | null, section: SectionKey, source: RateRow,
  displayed: number | string | null | undefined): boolean {
  if (!core || source.rate_index == null || source.exact_alert_eligible === false) return false;
  const visible = toFraction(displayed), advertised = toFraction(source.rate);
  if (visible == null || advertised == null || Math.abs(visible - advertised) > 1e-9) return false;
  const rows = core.sections[section].rates;
  let known = members.get(rows);
  if (!known) { known = new WeakSet(rows); members.set(rows, known); }
  return known.has(source);
}

export function exactRateMove(core: CorePayload | null, section: SectionKey, source: RateRow,
  displayed: number | string | null | undefined, integrity?: BoundCore | null): ProductBestRateSummary | null {
  if (!core || source.rate_index == null || source.exact_alert_eligible === false) return null;
  if (section === 'TD' && knownPublishedTdPaymentConflict(core, integrity, source)) return null;
  const move = rateMovesForCore(core, integrity)?.[section]?.[source.product_key]?.[source.rate_index];
  if (!Array.isArray(move) || move.length !== 4) return null;
  const [priorDay, fromRate, observedOn, toRate] = move;
  if (!isValidCalendarDate(core.run_date) || !consecutiveDays(priorDay, observedOn) || observedOn > core.run_date ||
      !Number.isFinite(fromRate) || fromRate < 0 || !Number.isFinite(toRate) || toRate < 0) return null;
  const advertised = toFraction(source.rate);
  if (advertised == null || Math.abs(advertised - toRate) > 1e-9 || !matchesPublishedRate(core, section, source, displayed)) return null;
  if (!uniqueMovementRow(core.sections[section].rates, source)) return null;
  const bps = Math.round((toRate - fromRate) * 100000) / 10;
  return bps ? { kind: 'changed', trackedSince: priorDay, observations: 2, observedOn, fromRate, toRate, bps } : null;
}
