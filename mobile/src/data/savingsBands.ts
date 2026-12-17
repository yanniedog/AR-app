import type { RateRow } from '../types';
import { hasBalanceScope } from './balanceScopeEvidence';
import { originalSavingsSchedule, type OfferProductDetail } from './offerEvidence';
import { hasValidPublicationContext, type RateConditionContext } from './rateConditions';
import { rowsForProductKey } from './rateRowIndex';
import { toFraction } from './rateNumbers';

type Method = 'PER_TIER' | 'WHOLE_BALANCE';
type Price = { rate: string; method?: Method; origin: number; tier: number };
type Band = { low: number; high: number | null; exclusive?: boolean; price: Price | null };

// Keep the exact cents. No exponent expansion, rounded boundaries, negative
// values or zero-as-unlimited sentinels. Refuse precision the UI cannot show.
function cents(value: unknown) {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const text = String(value);
  if (!/^\d{1,13}(?:\.\d{1,2}0{0,12})?$/.test(text)) return null;
  const [whole, part = ''] = text.split('.');
  const result = Number(whole) * 100 + Number(part.slice(0, 2).padEnd(2, '0'));
  return Math.round((result / 100) * 100) === result ? result : null;
}

function bounds(min: unknown, max: unknown) {
  const low = cents(min);
  const high = max === undefined ? null : cents(max);
  if (low == null || (max !== undefined && high == null) || (high != null && high < low)) return null;
  return { low, high };
}

function decimal(rate: unknown) {
  return typeof rate === 'string' && /^(?:0(?:\.\d{1,16})?|1(?:\.0{1,16})?)$/.test(rate)
    ? rate.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') : null;
}

function insertBreaks(source: Band[], original: boolean) {
  const ordered: Band[] = [];
  for (const band of source.sort((a, b) => a.low - b.low)) {
    const previous = ordered.at(-1);
    if (previous) {
      const end = previous.high;
      if (end == null || end > band.low || previous.low === band.low) return null;
      // CDR gives a shared boundary to the higher tier. Older flat rows
      // cannot independently establish whether a shared end is inclusive.
      if (end === band.low) {
        if (!original) return null;
        previous.exclusive = true;
      } else if (end + 1 < band.low && (original || end % 100 !== 0 || band.low - end !== 100)) {
        // Consecutive whole-dollar labels on older exports say nothing
        // about cents in between. Show those two labels verbatim instead
        // of inventing a 99-cent tier or extending either endpoint.
        ordered.push({ low: end + 1, high: band.low - 1, price: null });
      }
    }
    ordered.push(band);
  }
  return ordered;
}

/** Only advertised variable AUD rates, never combined with a bonus, an
 * introductory period or a retail override. A bar is one listed interval,
 * never a projection of interest on the customer's entire balance. */
export function savingsBands(context: RateConditionContext, selected: RateRow, displayed: unknown) {
  const { core, details, coreIntegrity } = context;
  if (!core || !details || !coreIntegrity || coreIntegrity.core !== core ||
      coreIntegrity.runDate !== core.run_date || !hasValidPublicationContext('Savings', context) ||
      !selected.product_id || !selected.provider || !selected.product_name ||
      selected.product_key !== [selected.provider, selected.product_id, 'TRANS_AND_SAVINGS_ACCOUNTS', selected.product_name].join('|') ||
      (typeof displayed !== 'string' && typeof displayed !== 'number') ||
      toFraction(displayed) !== toFraction(selected.rate)) return null;
  const key = selected.product_key;
  const detail: OfferProductDetail | undefined = details.products[key];
  if (!detail || 'offerEvidenceStatus' in detail) return null;
  const group = rowsForProductKey(core.sections.Savings.rates, key);
  const rows = group.filter(row => row.rate_type === 'VARIABLE');
  if (!rows.includes(selected) || group.length > 32 ||
      new Set(group.map(row => row.rate_index)).size !== group.length) return null;
  const original = 'offerEvidence' in detail || 'offerTerms' in detail;
  const offers = original ? originalSavingsSchedule(details, key) : null;
  if (original && (!offers || group.length !== offers.length ||
      group.some(row => offers[(row.rate_index ?? 0) - 1]?.depositRateType !== row.rate_type))) return null;

  const source: Band[] = [];
  for (const row of rows) {
    const index = row.rate_index;
    const rate = decimal(row.rate);
    if (!rate || !index || !Number.isSafeInteger(index) || index < 1 || row.public_offer_id ||
        row.provider !== selected.provider || row.product_id !== selected.product_id ||
        row.product_name !== selected.product_name || row.account_class !== selected.account_class ||
        row.account_type !== selected.account_type || row.ribbon_deposit_kind !== 'base' ||
        row.term || row.term_months || (row.currency ?? 'AUD') !== 'AUD' || hasBalanceScope(row)) return null;
    const flat = bounds(row.balance_min, row.balance_max);
    if (!flat) return null;
    if (!offers) {
      source.push({ ...flat, price: { rate, origin: index, tier: 0 } });
      continue;
    }
    const offer = offers[index - 1];
    if (!offer || decimal(offer.rate) !== rate || (offer.currency ?? 'AUD') !== 'AUD' ||
        !offer.tiers.length || offer.tiers.length + source.length > 24) return null;
    for (const [tier, item] of offer.tiers.entries()) {
      const range = bounds(item.minimumValue, item.maximumValue);
      const method = item.rateApplicationMethod;
      if (!range || item.unitOfMeasure !== 'DOLLAR' || (item.currency ?? 'AUD') !== 'AUD' ||
          (method !== 'PER_TIER' && method !== 'WHOLE_BALANCE') ||
          (tier === 0 && (flat.low !== range.low || flat.high !== range.high))) return null;
      source.push({ ...range, price: { rate: offer.rate, origin: index, tier, method } });
    }
  }
  if (source.length < 2 || source.length > 24) return null;
  const bands = insertBreaks(source, original);
  if (!bands || bands.length > 24) return null;
  const start = bands.findIndex(b => b.price?.origin === selected.rate_index && b.price?.tier === 0);
  if (start < 0) return null;
  const peak = Math.max(...bands.map(b => Number(b.price?.rate ?? 0)));
  return { bands, start, peak, original, count: source.length };
}
