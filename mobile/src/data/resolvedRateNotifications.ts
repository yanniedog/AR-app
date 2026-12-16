import { consecutiveDays } from '../lib/calendarDate';
import { uiJoin, uiPublicProductName, uiPublicProviderName, uiProviderName, uiProductName, uiRate } from '../lib/uiCopy';
import type { CorePayload, ProductDetail, RateRow } from '../types';
import type { UserRateScenario } from './userRateScenario';
import type { ProfileFilters } from './profile';
import type { PublicCatalogueView } from './publicRateIntegration';
import { publicComparisonCore, publicRateScenario, resolveRowPublicRate } from './publicRateIntegration';
import { Decimal } from './publicRateDecimal';
import { resolvePublicRate } from './publicRateResolver';
import type { SavedRateRef } from './savedRates';
import { largestRateChange, rowsForSearchSubscription, trackedRateValue, type Subscription, type NotificationSuitability, type TrackedRateValue } from './subscriptions';
import { profileFilterRows } from './profile';
import { formatRate } from './format';
import type { MortgageRateMetric, RankMetric } from './selectors';
import type { NotifyMessage } from './notifications';

/** Stable programmes and matched assumptions replace source-array-index comparisons. */
export function resolvedRateNotificationChanges({ previous, current, oldCore, newCore, saved, subscriptions, scenario, profile, thresholdBps,
  oldDetailsProducts, newDetailsProducts, suitability, depositRankMetric = 'base', mortgageRateMetric = 'comparison',
  asOf = new Date().toISOString() }: {
  previous: PublicCatalogueView; current: PublicCatalogueView; oldCore: CorePayload | null; newCore: CorePayload;
  saved: readonly SavedRateRef[]; subscriptions: readonly Subscription[]; scenario: UserRateScenario; profile: ProfileFilters;
  thresholdBps: number; asOf?: string; suitability?: NotificationSuitability;
  oldDetailsProducts?: Record<string, ProductDetail> | null; newDetailsProducts?: Record<string, ProductDetail> | null;
  depositRankMetric?: RankMetric; mortgageRateMetric?: MortgageRateMetric;
}): NotifyMessage[] {
  if (!oldCore || !consecutiveDays(oldCore.run_date, newCore.run_date)) return [];
  if (previous.status !== 'ready' || current.status !== 'ready' || !previous.allLoaded || !current.allLoaded) return [];
  const watches = new Map<string, { productKey: string; offerId?: string; programmeId?: string }>();
  const watchKey = (watch: { productKey: string; offerId?: string }) => JSON.stringify([watch.productKey, watch.offerId ?? null]);
  for (const subscription of subscriptions) if (subscription.kind === 'product') {
    if (subscription.rateIndex != null && !subscription.offerId) continue;
    watches.set(watchKey(subscription), subscription);
  }
  for (const ref of saved) if (ref.offerId && subscriptions.some(subscription => subscription.kind === 'product' && subscription.productKey === ref.productKey && subscription.offerId === ref.offerId)) watches.set(watchKey(ref), ref);
  const messages: NotifyMessage[] = [];
  const threshold = Decimal.parse(String(Number.isFinite(thresholdBps) && thresholdBps >= 0 ? thresholdBps : 1)).div(Decimal.parse('10000'));
  for (const watch of watches.values()) {
    const oldProduct = previous.getProduct(watch.productKey), product = current.getProduct(watch.productKey);
    if (!oldProduct || !product || oldProduct.productId !== product.productId) continue;
    for (const programme of current.getProgrammes(product.productId)) {
      if (watch.offerId && programme.offerId !== watch.offerId || watch.programmeId && programme.programmeId !== watch.programmeId) continue;
      const matches = (view: PublicCatalogueView) => view.getProgrammes(product.productId)
        .filter(item => item.programmeId === programme.programmeId && item.offerId === programme.offerId);
      const prior = matches(previous);
      if (prior.length !== 1 || matches(current).length !== 1) continue;
      const oldProgramme = prior[0];
      const bindingRow = (core: CorePayload, bindings?: { rateIndex: number }[]): RateRow | undefined =>
        core.sections[product.section].rates.find(row => row.product_key === watch.productKey && bindings?.some(binding => binding.rateIndex === row.rate_index));
      const assumptions = publicRateScenario(product.section, scenario, profile);
      const oldRate = resolvePublicRate(oldProgramme, { ...assumptions, allowHistorical: true }, oldProgramme.freshness.lastSuccessAt ?? asOf);
      const rate = resolvePublicRate(programme, assumptions, asOf);
      if (oldRate.status !== 'exact' || rate.status !== 'exact' || oldRate.payableRate == null || rate.payableRate == null || !rate.verifiedCurrent) continue;
      const change = Decimal.parse(rate.payableRate).sub(Decimal.parse(oldRate.payableRate));
      const magnitude = change.compare(Decimal.parse('0')) < 0 ? Decimal.parse('0').sub(change) : change;
      if (magnitude.compare(threshold) < 0 || magnitude.compare(Decimal.parse('0')) === 0) continue;
      const row = bindingRow(newCore, programme.sourceBindings);
      const message: NotifyMessage = { title: uiJoin(uiPublicProviderName(product), ' · ', 'Rate changed'),
        body: uiJoin(uiPublicProductName(product), ': ', uiRate(Number(oldRate.payableRate)), ' → ', uiRate(Number(rate.payableRate)), ' · ', 'Basis', ': ', 'Selected public scenario', ' · ', 'Charged rate', ': ', 'Unverified'),
        productKey: product.productKey,
      };
      if (row?.rate_index != null) message.rateIndex = row.rate_index;
      messages.push(message);
    }
  }
  if (subscriptions.some(subscription => subscription.kind === 'search')) {
    const rateCore = (source: CorePayload, catalogue: PublicCatalogueView, historical: boolean): CorePayload => {
      const result = publicComparisonCore(source, catalogue, section => ({ ...publicRateScenario(section, scenario, profile), allowHistorical: historical }),
        programme => historical ? programme.freshness.lastSuccessAt ?? asOf : asOf);
      const sections = { ...result.sections };
      for (const section of ['Mortgage', 'Savings', 'TD'] as const) sections[section] = { ...result.sections[section], rates: result.sections[section].rates.flatMap(row => {
        const product = catalogue.getProduct(row.product_key);
        const programme = product ? catalogue.getProgrammes(product.productId).find(item => item.programmeId === row.public_programme_id && item.offerId === row.public_offer_id) : undefined;
        if (!programme) return [];
        const rate = resolveRowPublicRate(row, catalogue, { ...publicRateScenario(section, scenario, profile), allowHistorical: historical },
          historical ? programme.freshness.lastSuccessAt ?? asOf : asOf);
        return rate?.status === 'exact' && rate.verifiedCurrent && rate.payableRate != null ? [{ ...row, rate: rate.payableRate,
          ...(rate.comparisonRate ? { comparison_rate: rate.comparisonRate } : {}) }] : [];
      }) };
      return { ...result, sections };
    };
    const oldRates = rateCore(oldCore, previous, true), newRates = rateCore(newCore, current, false);
    for (const subscription of subscriptions) if (subscription.kind === 'search') {
      const map = (source: CorePayload, view: PublicCatalogueView, details?: Record<string, ProductDetail> | null, allowed?: ReadonlySet<string> | null): Map<string, TrackedRateValue> => {
        const selected = { ...source, sections: { ...source.sections, [subscription.section]: { ...source.sections[subscription.section],
          rates: profileFilterRows(source.sections[subscription.section].rates, profile, subscription.section, details) } } };
        const result = new Map<string, TrackedRateValue>(), seen = new Set<string>();
        for (const row of rowsForSearchSubscription(selected, subscription, details, allowed, key => view.getProduct(key)?.sourceEvidence?.url)) {
          if (!row.public_offer_id || !row.public_programme_id) continue;
          const key = JSON.stringify([row.product_key, row.public_offer_id, row.public_programme_id]);
          if (seen.has(key)) result.delete(key);
          else result.set(key, trackedRateValue(row, subscription.section, depositRankMetric, mortgageRateMetric));
          seen.add(key);
        }
        return result;
      };
      const hit = largestRateChange(map(oldRates, previous, oldDetailsProducts, suitability?.previous), map(newRates, current, newDetailsProducts, suitability?.current),

        Number.isFinite(thresholdBps) && thresholdBps >= 0 ? thresholdBps : 1);
      if (!hit) continue;
      const metric = trackedRateValue(hit.row, subscription.section, depositRankMetric, mortgageRateMetric).metric;
      messages.push({ title: uiJoin('Search alert', ' · ', 'Rate changed'), body: uiJoin(uiProviderName(hit.row), ' · ', uiProductName(hit.row), ': ', formatRate(hit.from), ' → ', formatRate(hit.to), ' · ', 'Basis', ': ', metric === 'comparison' ? 'Comparison rate' : metric === 'ranked' ? 'Selected rate' : 'Payable rate', ' · ', 'Selected public scenario', ' · ', 'Charged rate', ': ', 'Unverified'),
        search: { section: subscription.section, path: subscription.path, subscriptionId: subscription.id, sort: subscription.sort, hierarchyScoped: subscription.hierarchyScoped } });
    }
  }
  return [...new Map(messages.map(message => [`${message.title}:${message.body}`, message])).values()];
}
