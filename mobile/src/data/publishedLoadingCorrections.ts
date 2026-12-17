import type { CorePayload, RateRow } from '../types';
import { jsonContentHash } from '../lib/jsonContentHash';
import { attachBankRateHistoryTiers } from './bankRateHistoryWire';
import { withBundledBankRateHistory } from './bundledBankRateHistory';
import { bankHistoryPairKey, normalizeCoreWithIntegrity, rebuildSectionRibbon } from './sectionIntegrity';
import { books } from './publishedLoadingCorrections.registry.json';

type Charge = typeof books[number]['charges'][number];

function reconcile(rates: RateRow[], charges: Charge[]) {
  const excluded = new Set<RateRow>();
  const providers = new Set<string>();
  const products = new Map(charges.map(c => [c.productKey, [] as RateRow[]]));
  for (const row of rates) products.get(row.product_key)?.push(row);
  let alreadyExcluded = 0;
  for (const charge of charges) {
    const rows = products.get(charge.productKey)!;
    const target = rows.filter(r => r.rate_index === charge.rateIndex);
    const matches = target.filter(r => jsonContentHash(r) === charge.rowSha256);
    if (matches.length > 1) throw new Error('Ambiguous published mortgage adjustment');
    if (matches.length === 1) {
      excluded.add(matches[0]);
      providers.add(matches[0].provider);
    } else if (!target.length && rows.length === 1 && jsonContentHash(rows[0]) === charge.payableRowSha256) {
      // A previously filtered copy retains only this exact, verified sibling.
      // A missing product or a changed sibling cannot prove that correction.
      alreadyExcluded++;
      providers.add(rows[0].provider);
    }
  }
  return { excluded, providers, corrected: excluded.size + alreadyExcluded };
}

function lost(rows: RateRow[], retained: RateRow[], key: 'product_key' | 'provider') {
  const size = (items: RateRow[]) => new Set(items.map(r => r[key]).filter(Boolean)).size;
  return size(rows) - size(retained);
}

/**
 * Apply only to verified v1 downloads and cache reads. These cores published
 * an additive charge as an annual price. Separate detail can be unavailable
 * offline. Each reviewed entry pins the core, the published row and its
 * original source response. A revised core automatically stops matching.
 * Keep the shared historical compiler's transport inputs immutable.
 */
export function normalizePublishedCore(core: CorePayload, provenance: { coreSha256: string | null }) {
  const sha = provenance.coreSha256;
  const book = sha && books.find(({ editions }) => Object.hasOwn(editions, core.run_date) &&
    (editions as Record<string, string | undefined>)[core.run_date] === sha);
  const section = core.sections?.Mortgage;
  if (!book || !Array.isArray(section?.rates)) return normalizeCoreWithIntegrity(core, provenance);

  // Attach original tier IDs before any removal can change row positions.
  const bound = attachBankRateHistoryTiers(withBundledBankRateHistory(core, sha));
  const mortgage = bound.sections.Mortgage;
  const { excluded, providers, corrected } = reconcile(mortgage.rates, book.charges);
  if (!corrected) return normalizeCoreWithIntegrity(bound, provenance);
  const rates = excluded.size ? mortgage.rates.filter(row => !excluded.has(row)) : mortgage.rates;
  const input = !excluded.size ? bound : {
    ...bound, sections: { ...bound.sections, Mortgage: { ...mortgage, rates, ribbon: rebuildSectionRibbon(rates) } },
  };
  const normalized = normalizeCoreWithIntegrity(input, { ...provenance, normalizationVersion: 'app-section-integrity-v2' });
  const prior = normalized.integrity.quarantines;
  const pairs = new Set(prior.bankHistoryPairs);
  for (const provider of providers) pairs.add(bankHistoryPairKey(provider, 'Mortgage'));
  const counts = prior.countImpacts;
  const impact = { rates: corrected, products: lost(mortgage.rates, rates, 'product_key'), providers: lost(mortgage.rates, rates, 'provider') };
  // Section counts can overlap in provider and product. Compare globally only
  // for missing keys. In the reviewed editions every base price survives.
  const remaining = impact.products || impact.providers ? Object.values(input.sections).flatMap(s => s.rates) : [];
  const all = [...remaining, ...excluded];
  normalized.integrity.quarantines = {
    bankHistoryPairs: pairs,
    rowsByReason: Object.freeze({ ...prior.rowsByReason, lending_loading_as_price: corrected }),
    countImpacts: Object.freeze({
      bySection: { ...counts.bySection, Mortgage: impact }, rates: counts.rates + corrected,
      products: counts.products + (impact.products ? lost(all, remaining, 'product_key') : 0),
      providers: counts.providers + (impact.providers ? lost(all, remaining, 'provider') : 0),
    }),
  };
  return normalized;
}
