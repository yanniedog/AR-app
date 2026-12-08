import type { CorePayload, RateRow, SectionKey } from '../types';
import { SECTION_KEYS } from '../types';
import { toFraction } from './rateNumbers';
import type { RbaCalendar } from './rbaCalendar';

export type RateStatistic = 'min' | 'mean' | 'median' | 'max';
/** Numeric safety bound for up to ten million encoded observations. This is
 * deliberately far above product rates, but keeps weighted totals and chart
 * coordinates within a representable, finite range. */
export const MAX_BANK_RATE_PERCENT = Number.MAX_SAFE_INTEGER / 10_000_000;
export interface RateSummary { min: number; mean: number; median: number; max: number; count: number }
export type BankRateSnapshot = Partial<Record<SectionKey, Record<string, RateSummary>>> & {
  /** Exact pooled tier statistics; bank medians cannot reconstruct a section median. */
  sectionTotals?: Partial<Record<SectionKey, RateSummary>>;
};
export interface BankRateScope { rows: Record<SectionKey, RateRow[]>; signatures: Record<SectionKey, Set<string>> }
export const RATE_OBSERVATION_FIELDS = new Set(['rate', 'comparison_rate', 'ongoing_rate', 'last_updated', 'rate_index', 'exact_alert_eligible', 'bank_rate_tier']);
export interface BankRatePoint { date: string; value: number; count: number }
export interface BankRateChartModel {
  dates: string[];
  lines: { provider: string; points: BankRatePoint[] }[];
  decisions: NonNullable<RbaCalendar>['decisions'];
  min: number;
  max: number;
}

// Hermes creates an Android ICU collator for each String.localeCompare call.
// Adjacent publisher rows usually share their fields. Retain just one layout.
const fieldCollator = new Intl.Collator();
let previousFields: string[] = [];
let signatureFields: string[] = [];

/** Match exact currently eligible tiers, never a product's unfiltered best rate.
 * Descriptive changes break continuity conservatively; only rate/observation
 * metadata may change without changing the tier's scope. */
export function rateTierSignature(row: RateRow): string {
  const fields = Object.keys(row);
  if (fields.length !== previousFields.length || fields.some((field, i) => field !== previousFields[i])) {
    signatureFields = fields.filter(key => !RATE_OBSERVATION_FIELDS.has(key)).sort(fieldCollator.compare);
    previousFields = fields;
  }
  return JSON.stringify(signatureFields.map(key => [key, row[key as keyof RateRow]]));
}

export function bankRateScope(rows: Record<SectionKey, RateRow[]>): BankRateScope {
  let signatures: BankRateScope['signatures'] | undefined;
  return { rows, get signatures() {
    return signatures ??= Object.fromEntries(SECTION_KEYS.map(section =>
      [section, new Set(rows[section].map(rateTierSignature))])) as BankRateScope['signatures'];
  } };
}

export function summarizeBankRates(rows: RateRow[]): Record<string, RateSummary> {
  const banks = new Map<string, number[]>();
  for (const row of rows) {
    const value = toFraction(row.rate);
    if (value == null || !Number.isFinite(value) || value < 0 || value * 100 > MAX_BANK_RATE_PERCENT) continue;
    const values = banks.get(row.provider) ?? [];
    values.push(value * 100); banks.set(row.provider, values);
  }
  return Object.fromEntries([...banks].map(([provider, values]) => [provider, summarizeRateValues(values)]));
}

/** Use the admitted tiers themselves, preserving each observation's weight. */
export function summarizeSectionRates(rows: RateRow[]): RateSummary | undefined {
  const values: number[] = [];
  for (const row of rows) {
    const value = toFraction(row.rate);
    if (value == null || !Number.isFinite(value) || value < 0 || value * 100 > MAX_BANK_RATE_PERCENT) continue;
    values.push(value * 100);
  }
  return values.length ? summarizeRateValues(values) : undefined;
}

/** Values are percentage points; the caller owns this array. */
export function summarizeRateValues(values: number[]): RateSummary {
  values.sort((a, b) => a - b);
  const middle = values.length >> 1;
  return { min: values[0], max: values.at(-1)!,
    mean: values.reduce((a, b) => a + b, 0) / values.length,
    median: values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2,
    count: values.length };
}

export function snapshotBankRates(scope: BankRateScope, historicalCore?: CorePayload): BankRateSnapshot {
  const snapshot: BankRateSnapshot = { sectionTotals: {} };
  for (const section of SECTION_KEYS) {
    const rows = historicalCore
      ? historicalCore.sections[section].rates.filter(row => scope.signatures[section].has(rateTierSignature(row)))
      : scope.rows[section];
    snapshot[section] = summarizeBankRates(rows);
    const total = summarizeSectionRates(rows);
    if (total) snapshot.sectionTotals![section] = total;
  }
  return snapshot;
}

export function buildBankRateChart(
  snapshots: Record<string, BankRateSnapshot>, section: SectionKey, statistic: RateStatistic,
  gap: boolean, calendar: RbaCalendar | null,
): BankRateChartModel {
  const dates = Object.keys(snapshots).sort();
  const byBank = new Map<string, BankRatePoint[]>();
  for (const date of dates) {
    const snapshot = snapshots[date];
    for (const [provider, stats] of Object.entries(snapshot[gap ? 'Mortgage' : section] ?? {})) {
      const savings = snapshot.Savings?.[provider];
      if (gap && !savings) continue;
      const points = byBank.get(provider) ?? [];
      points.push({ date, value: gap ? stats.mean - savings!.mean : stats[statistic],
        count: gap ? stats.count + savings!.count : stats.count });
      byBank.set(provider, points);
    }
  }
  const lines = [...byBank].map(([provider, points]) => ({ provider, points })).sort((a, b) => a.provider.localeCompare(b.provider));
  let min = Infinity, max = -Infinity;
  for (const line of lines) for (const point of line.points) { min = Math.min(min, point.value); max = Math.max(max, point.value); }
  const padding = Math.max(0.05, (max - min) * 0.08);
  return { dates, lines, min: lines.length ? min - padding : 0, max: lines.length ? max + padding : 1,
    decisions: (calendar?.decisions ?? []).filter(d => d.date >= dates[0] && d.date <= dates.at(-1)!) };
}
