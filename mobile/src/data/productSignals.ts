import { hasBalanceScope, verifiedBalanceScope } from './balanceScopeEvidence';
import { toFraction } from './rateNumbers';
import { rowsForProductKey } from './rateRowIndex';
import type { RateRow } from '../types';

function observed(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1;
}

/** Same product and rate type. No comparison-rate substitution, no
 * eligibility inference and no whole-catalogue scan on a product render. */
export function productSpread(rows: RateRow[], selected: RateRow, displayed: unknown) {
  const value = toFraction(selected.rate);
  if (!selected.product_key || !selected.provider || !selected.rate_type || selected.public_offer_id ||
      !observed(value) || (typeof displayed !== 'number' && typeof displayed !== 'string') ||
      toFraction(displayed) !== value) return null;
  const peers = rowsForProductKey(rows, selected.product_key).filter(row => !row.public_offer_id &&
    row.rate_type === selected.rate_type && row.provider === selected.provider &&
    row.product_id === selected.product_id && row.account_class === selected.account_class &&
    (row.currency ?? 'AUD') === 'AUD' && (!hasBalanceScope(row) || verifiedBalanceScope(row)));
  if (!peers.includes(selected)) return null;
  const rates = peers.map(row => toFraction(row.rate)).filter(observed);
  if (rates.length < 2) return null;
  const values = [...new Set(rates)].sort((a, b) => a - b);
  const low = values[0]!, high = values.at(-1)!;
  if (low === high) return null;
  // At most 81 marks even for products with hundreds of combinations.
  const marks = [...new Set(values.map(r => Math.round((r - low) * 80 / (high - low))))];
  return { low, high, value, count: rates.length, marks, position: (value - low) / (high - low) };
}

/** Rolling calendar days, never records in a forward-filled chart.
 * Only changes across adjacent observed dates have a known day. */
export function productPersistence(values: Record<string, number | null>, through: string, current: number | null) {
  const end = Date.parse(through);
  if (!Number.isFinite(end) || new Date(end).toISOString().slice(0, 10) !== through ||
      !observed(current) || values[through] !== current) return null;
  const days = Array.from({ length: 28 }, (_, n) => {
    const date = new Date(end - (27 - n) * 86400000).toISOString().slice(0, 10);
    const rate = values[date];
    return { date, rate: observed(rate) ? rate : null };
  });
  const rates = days.map(d => d.rate).filter(observed);
  if (rates.length < 2) return null;
  let run = 0, changes = 0, same = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const rate = days[i]!.rate, prior = days[i - 1]?.rate;
    if (rate === current) {
      same++;
      if (run === days.length - 1 - i) run++;
    }
    if (rate != null && prior != null && rate !== prior) changes++;
  }
  return { days, run, changes, same, count: rates.length, low: Math.min(...rates), high: Math.max(...rates) };
}
