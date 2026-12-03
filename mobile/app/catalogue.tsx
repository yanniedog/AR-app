import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { LegacyRatesRoute } from '../src/components/LegacyRatesRoute';
import { Screen } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { LenderWebsiteToggle } from '../src/components/LenderWebsiteToggle';
import { useDetailsCatalogue } from '../src/hooks/useDetailsCatalogue';
import { usePublicRateCatalogue } from '../src/data/publicRateCatalogue';
import { lenderPageLookup } from '../src/lib/productPageUrl';
import { SearchBar } from '../src/components/controls';
import { useRatesSession } from '../src/data/ratesSession';
import { useStore } from '../src/data/store';
import { depositMembershipDigest, depositProducts } from '../src/data/depositCatalogue';
import { formatBalanceRange, humanizeEnum } from '../src/data/format';
import { uiCount, uiDate, uiJoin, uiLabel, uiProductName, uiProviderName, uiPublishedDepositRate, uiRatesQuery, uiSectionName } from '../src/lib/uiCopy';
import { rateQualifier } from '../src/lib/rateQualifier';
import { openProduct } from '../src/lib/nav';
import { SelectedRateConditions } from '../src/components/product/RateConditionsDisclosure';
import { RatesPagination } from '../src/components/RatesPagination';
import { normalizeRatesPageSize, ratesPageWindow } from '../src/data/ratesPagination';
import { hasMandatoryRequirements, isMandatoryEligibilityReady, mandatoryEligibleRows } from '../src/data/eligibilityGate';
import { useSuitabilityRevision } from '../src/hooks/useSuitabilityRevision';
import type { RateRow } from '../src/types';

const noRows: RateRow[] = [];

function PublishedTier({ item, section, showProduct = false }: { item: RateRow; section: 'Savings'; showProduct?: boolean }) {
  return <View style={{ paddingVertical: 8, gap: 4 }}>
    <AppText weight="700" testID={JSON.stringify(['published-deposit-tier', item.product_key, item.rate_index ?? null])}>
      {uiJoin(showProduct ? uiJoin(uiProductName(item), ' · ', uiProviderName(item), ' · ') : null,
        'Advertised rate', ' · ', uiPublishedDepositRate(item))}
    </AppText>
    <AppText variant="small">{uiJoin(rateQualifier(item, section).label || humanizeEnum(item.ribbon_deposit_kind), ' · ', formatBalanceRange(item.balance_min, item.balance_max) || 'Balance unverified')}</AppText>
    {hasMandatoryRequirements() ? <AppText variant="small">{uiLabel(!isMandatoryEligibilityReady() ? 'Saved match unverified'
      : mandatoryEligibleRows([item]).length ? 'Matches saved requirements' : 'Outside saved requirements')}</AppText> : null}
    <SelectedRateConditions row={item} section={section} />
    {mandatoryEligibleRows([item]).length && item.rate_index != null ? <Button title="Product details" variant="ghost" testID={JSON.stringify(['published-deposit-details', item.product_key, item.rate_index])}
      onPress={() => openProduct(item.product_key, item.rate_index)} /> : null}
  </View>;
}

function PublishedDeposits({ section, productKey, allRates }: { section: 'Savings'; productKey?: string; allRates: boolean }) {
  const { core, manifest, details, loading, retry } = useDetailsCatalogue();
  const catalogue = usePublicRateCatalogue(manifest);
  const defaultWebsiteOnly = useStore(state => state.prefs.lenderWebsiteOnly !== false);
  const websiteOnly = useRatesSession(state => state.sections[section].filters.lenderWebsiteOnly) ?? defaultWebsiteOnly;
  const membershipPending = websiteOnly && (!details || catalogue.status === 'loading');
  const linked = useMemo(() => lenderPageLookup(details?.products, key => catalogue.getProduct(key)?.sourceEvidence?.url), [details, catalogue]);
  const [query, setQuery] = useState('');
  const [requestedPage, setPage] = useState(1);
  const pageSize = useStore(state => normalizeRatesPageSize(state.prefs.ratesPageSize));
  useSuitabilityRevision();
  const sourceRows = core?.sections[section].rates ?? noRows;
  const rows = useMemo(() => websiteOnly ? sourceRows.filter(row => linked(row.product_key)) : sourceRows, [websiteOnly, sourceRows, linked]);
  useEffect(() => { setPage(1); }, [websiteOnly]);
  const products = useMemo(() => depositProducts(rows), [rows]);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? products.filter(([row]) => [row.provider, row.product_name].some(value => value.toLowerCase().includes(term))) : products;
  }, [products, query]);
  const tiers = useMemo(() => allRates ? results.flat() : noRows, [allRates, results]);
  const page = ratesPageWindow(tiers.length, requestedPage, pageSize);
  const selected = productKey ? products.find(([row]) => row.product_key === productKey) : undefined;
  const digest = useMemo(() => allRates || productKey || query.trim() ? null : depositMembershipDigest(results), [allRates, productKey, query, results]);
  return <Screen>
    <Stack.Screen options={{ title: uiSectionName(section) }} />
    <View style={{ flex: 1, gap: 8, paddingHorizontal: 16 }}>
      <AppText variant="h3">{selected ? uiProductName(selected[0]) : uiLabel(allRates ? 'All published rates' : 'All published products')}</AppText>
      {core ? <AppText variant="small">{uiJoin('Observed', ' · ', uiDate(core.run_date))}</AppText> : null}
      <LenderWebsiteToggle checked={websiteOnly} />
      {membershipPending ? <>
        <AppText>{uiLabel(loading || catalogue.status === 'loading' ? 'Loading' : 'Catalogue unavailable')}</AppText>
        {!details && !loading ? <Button title="Retry" onPress={retry} /> : null}
      </> : selected ? <>
        <AppText variant="small">{uiProviderName(selected[0])}</AppText>
        <Button title="All published products" variant="secondary" onPress={() => router.back()} />
        <FlatList data={selected} key={productKey} keyExtractor={(row, index) => String(row.rate_index) + '-' + index}
          renderItem={({ item }) => <PublishedTier item={item} section={section} />} />
      </> : productKey ? <AppText>{uiLabel('Rates unavailable')}</AppText> : <>
        <SearchBar value={uiRatesQuery({ query })} onChangeText={value => { setPage(1); setQuery(value); }} placeholder="Search" accessibilityLabel="Search rates or banks" />
        {!allRates ? <Button variant="secondary" testID="open-published-deposit-tiers" title={uiJoin('All published rates', ' · ', uiCount(rows.length))}
          onPress={() => router.push({ pathname: '/catalogue', params: { view: 'tiers', section } })} /> : null}
        <AppText variant="small" testID="published-deposit-count">{core
          ? uiJoin(uiCount(results.length), ' / ', uiCount(products.length), ' ', 'products', ' · ', uiCount(allRates ? tiers.length : rows.length), ' ', 'rates')
          : uiLabel('Rates unavailable')}</AppText>
        {allRates ? <ScrollView key={page.page + '-' + pageSize}
          testID={'published-deposit-tiers-' + section + '-' + (manifest?.files.core.sha256 ?? 'unverified') + '-' + page.page + '-' + page.pages}>
          {tiers.slice(page.offset, page.to).map((item, index) =>
            <PublishedTier key={JSON.stringify([item.product_key, item.rate_index, index])} item={item} section={section} showProduct />)}
          {tiers.length > 0 ? <RatesPagination total={tiers.length} page={page.page} size={pageSize}
            onPage={setPage} onSize={size => { setPage(1); useStore.getState().setPref('ratesPageSize', size); }} /> : null}
        </ScrollView> : <FlatList testID={digest ? 'published-deposit-data-' + digest : undefined} data={results} key={section} keyExtractor={([row]) => row.product_key}
          renderItem={({ item }) => <Button variant="ghost" testID="published-deposit-product" title={uiJoin(uiProductName(item[0]), ' · ', uiProviderName(item[0]), ' · ', uiCount(item.length), ' ', 'rates')}
            onPress={() => router.push({ pathname: '/catalogue', params: { view: 'published', section, productKey: item[0].product_key } })} />} />}
      </>}
    </View>
  </Screen>;
}

export default function Catalogue() {
  const { section, view, productKey } = useLocalSearchParams();
  return (view === 'published' || view === 'tiers') && section === 'Savings'
    ? <PublishedDeposits key={section + view} allRates={view === 'tiers'} section={section} productKey={typeof productKey === 'string' ? productKey : undefined} />
    : <LegacyRatesRoute defaults={{ availability: 'unlisted', query: '', path: '', scope: '' }} />;
}
