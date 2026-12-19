import type { RateRow, SectionKey } from '../types';
import { rankFraction, rankedRateLabelForRow, rankedRateLabelForSection,
  type MortgageRateMetric, type RankMetric } from './selectors';
import { rateConditionality } from './rateConditionalFacts';

export type DistributionInputs = {
  rows: readonly RateRow[];
  section: SectionKey;
  deposit: RankMetric;
  mortgage: MortgageRateMetric;
  unverified: Pick<ReadonlySet<RateRow>, 'has'>;
};

type Group = 'variable' | 'base' | 'bonus' | 'intro' | number | `days:${number}` | `range:${number}:${number}`;
export type TermUnit = 'months' | 'days' | 'ranges';
export function termUnit(key: Group): TermUnit {
  if (typeof key === 'string' && key.startsWith('days:')) return 'days';
  if (typeof key === 'string' && key.startsWith('range:')) return 'ranges';
  return 'months';
}

// Older deposit rows can omit the currency even for an expressly foreign
// product. A contradiction excludes the row from either comparison. Never
// change the quote or infer a currency from the bank's name.
const otherCurrency = /\b(?:USD|HKD|CNY|CNH|RMB|NZD|GBP|EUR|CHF|SGD|CAD|JPY|INR|IDR|ZAR|MYR|THB|AED|FJD|KRW|PHP|Foreign Currency|Multi[- ]Currency|US Dollars?|New Zealand Dollars?|Swiss Francs?)\b/i;
export function excludedCurrency(row: RateRow, section: SectionKey) {
  if (row.currency != null && row.currency !== 'AUD') return true;
  return section !== 'Mortgage' && (otherCurrency.test(row.product_name ?? '') || otherCurrency.test(row.term ?? ''));
}

// Some lenders repeat the fixed duration in a human-readable term field.
// Require an exact match with the AUD product name. A bare title, a range
// or any appended rate condition is insufficient. Balance text is not
// interpreted as eligibility and never changes the source row.
function namedTerm(row: RateRow) {
  if (!row.term || row.term.length > 180) return null;
  const term = row.term.replace(/, rate apply for balance \d+(?:,\d{3})*(?:\.\d{1,2})? AUD and \d+(?:,\d{3})*(?:\.\d{1,2})?(?: AUD)?$/, '');
  if (term !== row.product_name) return null;
  const match = /^(?:Special )?Term Deposit AUD ([1-9]\d{0,2})([MY])$/.exec(term);
  return match ? Number(match[1]) * (match[2] === 'Y' ? 12 : 1) : null;
}

function groupFor(row: RateRow, section: SectionKey): Group | null {
  if (section === 'Savings') {
    const group = rateConditionality(row, section);
    return group === 'none' ? null : group;
  }
  if (section === 'Mortgage' && row.rate_type === 'VARIABLE') return 'variable';
  if (section === 'Mortgage' && row.rate_type !== 'FIXED') return null;
  // A range represents one published quote. Never fan it out to all the
  // days in the interval or substitute an average maturity.
  if (section === 'TD' && row.term_months == null) {
    const range = /^P(\d{1,5})D\s*[-–]\s*P(\d{1,5})D$/.exec(row.term ?? '');
    if (range) {
      const start = Number(range[1]), end = Number(range[2]);
      return start > 0 && end > start ? `range:${start}:${end}` : null;
    }
  }
  // term_months is also populated for day terms by a rounded conversion.
  // Never place P364D and P365D in P12M, or even in the same day band.
  const days = section === 'TD' && /^P(\d{1,5})D$/.exec(row.term ?? '');
  if (days) {
    const count = Number(days[1]);
    if (!count) return null;
    const expected = count < 30 ? count / 30 : Math.round(count / 30);
    if (row.term_months != null && (!/^\d+(?:\.\d+)?$/.test(String(row.term_months)) ||
      Number(row.term_months) !== expected)) return null;
    return `days:${count}`;
  }
  // Some banks publish padded periods (P07M). Keep the original rate
  // identity intact and compare the quantities only after validating units.
  const match = /^P(\d{1,3})([YM])$/.exec(row.term ?? '');
  const duration = match ? Number(match[1]) * (match[2] === 'Y' ? 12 : 1) : section === 'TD' ? namedTerm(row) : null;
  if (duration === 0) return null;
  const months = row.term_months;
  if (months != null && (!/^\d{1,3}$/.test(String(months)) || Number(months) === 0 ||
    (duration != null && duration !== Number(months)))) return null;
  if (row.term && duration === null) return null;
  return duration ?? (months != null ? Number(months) : null);
}

export function quantiles(values: number[]) {
  values.sort((a, b) => a - b);
  const at = (p: number) => {
    const index = p * (values.length - 1);
    const lower = Math.floor(index);
    return values[lower]! + (values[Math.ceil(index)]! - values[lower]!) * (index - lower);
  };
  return { q1: at(.25), median: at(.5), q3: at(.75) };
}

/** A lender with hundreds of near-identical rate rows should not crowd out
 * a lender with a single quote. The second view gives one median per named
 * provider in each group. No mixing of calculation bases or day/month terms. */
export function rateCohorts({ rows, section, deposit, mortgage, unverified }: DistributionInputs) {
  const label = rankedRateLabelForSection(section, deposit, mortgage);
  const groups = new Map<Group, Map<string, number[]>>();
  let assigned = 0, foreign = 0;
  for (const row of rows) {
    if (excludedCurrency(row, section)) { foreign++; continue; }
    if (!row.provider?.trim() ||
        rankedRateLabelForRow(row, section, deposit, mortgage) !== label ||
        (label === 'Comparison rate' && unverified.has(row))) continue;
    const group = groupFor(row, section), value = rankFraction(row, section, deposit, mortgage);
    if (group == null || value == null || !Number.isFinite(value)) continue;
    let providers = groups.get(group);
    if (!providers) groups.set(group, providers = new Map());
    const prior = providers.get(row.provider);
    if (prior) prior.push(value);
    else providers.set(row.provider, [value]);
    assigned++;
  }
  const order = (g: Group) => {
    if (typeof g === 'number') return g;
    if (g.startsWith('days:')) return 20_000 + Number(g.slice(5));
    if (g.startsWith('range:')) {
      const [, start, end] = g.split(':');
      return 120_000 + Number(start) * 100_000 + Number(end);
    }
    return ['variable', 'base', 'intro', 'bonus'].indexOf(g) - 4;
  };
  const bands = [...groups].sort(([a], [b]) => order(a) - order(b)).map(([key, providers]) => {
    const quotes = [...providers.values()];
    const all = quotes.flat();
    const perBank = new Map<string, number>();
    const byBank: number[] = [];
    for (const [provider, offers] of providers) {
      const median = quantiles(offers).median;
      byBank.push(median);
      // Only exact deposit maturities have a meaningful paired comparison.
      if (section === 'TD' && termUnit(key) !== 'ranges') perBank.set(provider, median);
    }
    return { key, banks: byBank.length, offers: all.length, perBank,
      byBank: quantiles(byBank), byOffer: quantiles(all) };
  });
  return { label, bands, assigned, foreign, excluded: rows.length - assigned };
}

/** Rank by distinct provider count within a single unit. Resolve ties
 * in maturity order, then put the chosen terms back on that same axis. */
export function mostCoveredTerms<T extends { banks: number }>(terms: T[], limit: number): T[] {
  if (terms.length <= limit) return terms;
  const top = new Set([...terms].sort((a, b) => b.banks - a.banks).slice(0, limit));
  return terms.filter(term => top.has(term));
}

type Band = ReturnType<typeof rateCohorts>['bands'][number];

/** Hold bank identity constant within each pair. The difference of two
 * market medians can even point the opposite way to the median difference. */
export function matchedTerms(active: Band, terms: readonly Band[]) {
  if (!active.perBank.size) return [];
  return terms.flatMap(other => {
    if (active.key === other.key || termUnit(active.key) !== termUnit(other.key)) return [];
    const differences: number[] = [];
    let higher = 0, lower = 0;
    for (const [bank, value] of other.perBank) {
      const selected = active.perBank.get(bank);
      if (selected == null) continue;
      // Stable ties for even-sized medians such as (4% + 6%) / 2 vs 5%.
      const bps = Math.round((selected - value) * 1e13) / 1e9;
      differences.push(bps);
      if (bps > 0) higher++;
      if (bps < 0) lower++;
    }
    const banks = differences.length;
    if (!banks) return [];
    return [{ key: other.key, banks, higher, lower, equal: banks - higher - lower,
      medianBps: quantiles(differences).median }];
  });
}
