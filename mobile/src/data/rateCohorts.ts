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

type Group = 'variable' | 'base' | 'bonus' | 'intro' | number | `days:${number}`;
function groupFor(row: RateRow, section: SectionKey): Group | null {
  if (section === 'Savings') {
    const group = rateConditionality(row, section);
    return group === 'none' ? null : group;
  }
  if (section === 'Mortgage' && row.rate_type === 'VARIABLE') return 'variable';
  if (section === 'Mortgage' && row.rate_type !== 'FIXED') return null;
  // term_months is also populated for day terms by a rounded conversion.
  // Never place P364D and P365D in P12M, or even in the same day band.
  const days = section === 'TD' && /^P([1-9]\d{0,4})D$/.exec(row.term ?? '');
  if (days) {
    const count = Number(days[1]);
    const expected = count < 30 ? count / 30 : Math.round(count / 30);
    if (row.term_months != null && (!/^\d+(?:\.\d+)?$/.test(String(row.term_months)) ||
      Number(row.term_months) !== expected)) return null;
    return `days:${count}`;
  }
  const match = /^P([1-9]\d{0,2})([YM])$/.exec(row.term ?? '');
  const duration = match ? Number(match[1]) * (match[2] === 'Y' ? 12 : 1) : null;
  const months = row.term_months;
  if (months != null && (!/^[1-9]\d{0,2}$/.test(String(months)) ||
    (duration != null && duration !== Number(months)))) return null;
  if (row.term && !match) return null;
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
  let assigned = 0;
  for (const row of rows) {
    if (!row.provider?.trim() || (row.currency != null && row.currency !== 'AUD') ||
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
  const order = (g: Group) => typeof g === 'number' ? g : g.startsWith('days:') ? 20000 + Number(g.slice(5))
    : ['variable', 'base', 'intro', 'bonus'].indexOf(g) - 4;
  const bands = [...groups].sort(([a], [b]) => order(a) - order(b)).map(([key, providers]) => {
    const quotes = [...providers.values()];
    const all = quotes.flat();
    const byBank = quotes.map(offers => quantiles(offers).median);
    return { key, banks: byBank.length, offers: all.length,
      byBank: quantiles(byBank), byOffer: quantiles(all) };
  });
  return { label, bands, assigned, excluded: rows.length - assigned };
}
