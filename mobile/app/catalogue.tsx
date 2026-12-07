import React, { useCallback, useMemo, useState } from 'react';
import { BackHandler, FlatList, ScrollView, View } from 'react-native';
import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { LegacyRatesRoute } from '../src/components/LegacyRatesRoute';
import { Screen } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { SearchBar } from '../src/components/controls';
import { useStore } from '../src/data/store';
import { usePublicRateCatalogue } from '../src/data/publicRateCatalogue';
import { depositMembershipDigest, depositProducts, publishedDepositInventory } from '../src/data/depositCatalogue';
import { formatBalanceRange, formatTerm, humanizeEnum } from '../src/data/format';
import { uiCount, uiDate, uiJoin, uiLabel, uiProductName, uiProviderName, uiPublishedDepositRate, uiRatesQuery, uiSectionName } from '../src/lib/uiCopy';
import { rateQualifier } from '../src/lib/rateQualifier';
import { openProduct } from '../src/lib/nav';
import { DetailsOnlyProduct } from '../src/components/product/DetailsOnlyProduct';
import { isPublicProductEligible } from '../src/data/publicProductEligibility';
import { publicRateScenario, type PublicCatalogueView } from '../src/data/publicRateIntegration';
import type { PublicProduct } from '../src/data/publicRateModel';
import { useUserRateScenario } from '../src/hooks/useUserRateScenario';
import { SelectedRateConditions } from '../src/components/product/RateConditionsDisclosure';
import { RatesPagination } from '../src/components/RatesPagination';
import { normalizeRatesPageSize, ratesPageWindow } from '../src/data/ratesPagination';
import { hasMandatoryRequirements, isMandatoryEligibilityReady, mandatoryEligibleRows } from '../src/data/eligibilityGate';
import { useSuitabilityRevision } from '../src/hooks/useSuitabilityRevision';
import type { RateRow } from '../src/types';

const noRows: RateRow[] = [];

function PublishedPublicDeposit({ product, catalogue }: { product: PublicProduct; catalogue: PublicCatalogueView }) {
  const { scenario, storageStatus } = useUserRateScenario();
  const profile = useStore(state => state.prefs.profileFilters);
  useSuitabilityRevision();
  const rateScenario = publicRateScenario(product.section, scenario, profile);
  const match = !hasMandatoryRequirements() ? null : !isMandatoryEligibilityReady() || !catalogue.allLoaded || storageStatus !== 'ready'
    ? uiLabel('Saved match unverified') : isPublicProductEligible(catalogue, product, rateScenario) ? uiLabel('Matches saved requirements') : uiLabel('Outside saved requirements');
  return <Screen>
    {match ? <AppText variant="small" testID="public-deposit-saved-match">{match}</AppText> : null}
    <DetailsOnlyProduct productKey={product.productKey} rateScenario={rateScenario} />
  </Screen>;
}

function PublishedTier({ item, section, showProduct = false }: { item: RateRow; section: 'Savings' | 'TD'; showProduct?: boolean }) {
  return <View style={{ paddingVertical: 8, gap: 4 }}>
    <AppText weight="700" testID={JSON.stringify(['published-deposit-tier', item.product_key, item.rate_index ?? null])}>
      {uiJoin(showProduct ? uiJoin(uiProductName(item), ' · ', uiProviderName(item), ' · ') : null,
        'Advertised rate', ' · ', uiPublishedDepositRate(item))}
    </AppText>
    <AppText variant="small">{uiJoin(rateQualifier(item, section).label || humanizeEnum(item.ribbon_deposit_kind), ' · ', formatBalanceRange(item.balance_min, item.balance_max) || 'Balance unverified')}</AppText>
    {section === 'TD' ? <AppText variant="small">{uiJoin(formatTerm(item) || uiLabel('Unverified'), ' · ', humanizeEnum(item.interest_payment) || uiLabel('Unverified'))}</AppText> : null}
    {hasMandatoryRequirements() ? <AppText variant="small">{uiLabel(!isMandatoryEligibilityReady() ? 'Saved match unverified'
      : mandatoryEligibleRows([item]).length ? 'Matches saved requirements' : 'Outside saved requirements')}</AppText> : null}
    <SelectedRateConditions row={item} section={section} />
    {mandatoryEligibleRows([item]).length && item.rate_index != null ? <Button title="Product details" variant="ghost" testID={JSON.stringify(['published-deposit-details', item.product_key, item.rate_index])}
      onPress={() => openProduct(item.product_key, item.rate_index)} /> : null}
  </View>;
}

function PublishedDeposits({ section, productKey, publicOnly, allRates }: { section: 'Savings' | 'TD'; productKey?: string; publicOnly: boolean; allRates: boolean }) {
  const core = useStore(state => state.core);
  const manifest = useStore(state => state.manifest);
  const catalogue = usePublicRateCatalogue(manifest);
  const [query, setQuery] = useState('');
  const [requestedPage, setPage] = useState(1);
  const pageSize = useStore(state => normalizeRatesPageSize(state.prefs.ratesPageSize));
  useSuitabilityRevision();
  // Same /catalogue path with different view params does not push a stack entry, so
  // the hardware back key would skip groups or Rates. Register only while focused —
  // otherwise an unfocused catalogue steals Product details Back.
  useFocusEffect(useCallback(() => {
    if (productKey) return undefined;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (allRates || publicOnly) {
        router.replace({ pathname: '/catalogue', params: { view: 'published', section } });
        return true;
      }
      router.replace('/(tabs)/browse');
      return true;
    });
    return () => sub.remove();
  }, [allRates, publicOnly, productKey, section]));
  const rows = core?.sections[section].rates ?? noRows;
  const inventory = useMemo(() => publishedDepositInventory(rows, section, catalogue), [rows, section, catalogue]);
  const publicResults = useMemo(() => inventory.publicOnly.filter(product =>
    !query.trim() || [product.name, product.providerName].some(value => value.toLowerCase().includes(query.trim().toLowerCase()))),
  [inventory, query]);
  const products = useMemo(() => depositProducts(rows), [rows]);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? products.filter(([row]) => [row.provider, row.product_name].some(value => value.toLowerCase().includes(term))) : products;
  }, [products, query]);
  const tiers = useMemo(() => allRates ? results.flat() : noRows, [allRates, results]);
  const page = ratesPageWindow(tiers.length, requestedPage, pageSize);
  const selected = productKey ? products.find(([row]) => row.product_key === productKey) : undefined;
  const digest = useMemo(() => allRates || publicOnly || productKey || query.trim() ? null : depositMembershipDigest(results), [allRates, publicOnly, productKey, query, results]);
  if (publicOnly && productKey) {
    const product = inventory.publicOnly.find(entry => entry.productKey === productKey);
    if (product) return <PublishedPublicDeposit product={product} catalogue={catalogue} />;
    return <Screen><AppText>{uiLabel(catalogue.status === 'loading' ? 'Loading' : 'Rates unavailable')}</AppText></Screen>;
  }
  return <Screen>
    <Stack.Screen options={{ title: uiSectionName(section) }} />
    <View style={{ flex: 1, gap: 8, paddingHorizontal: 16 }}>
      <AppText variant="h3">{selected ? uiProductName(selected[0]) : uiLabel(allRates ? 'All published rates' : publicOnly ? 'Public products' : 'All published products')}</AppText>
      {core ? <AppText variant="small">{uiJoin('Observed', ' · ', uiDate(core.run_date))}</AppText> : null}
      {publicOnly ? <>
        <SearchBar value={uiRatesQuery({ query })} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" />
        <FlatList data={publicResults} keyExtractor={product => product.productKey}
          renderItem={({ item }) => <Button title={uiJoin(uiProductName({ product_name: item.name }), ' · ',
            uiProviderName({ provider: item.providerName }))} variant="ghost" onPress={() => router.push({ pathname: '/catalogue', params: { view: 'public-only', section, productKey: item.productKey } })} />} />
      </> : selected ? <>
        <AppText variant="small">{uiProviderName(selected[0])}</AppText>
        <Button title="All published products" variant="secondary" onPress={() => router.back()} />
        <FlatList data={selected} key={productKey} keyExtractor={(row, index) => String(row.rate_index) + '-' + index}
          renderItem={({ item }) => <PublishedTier item={item} section={section} />} />
      </> : productKey ? <AppText>{uiLabel('Rates unavailable')}</AppText> : <>
        <SearchBar value={uiRatesQuery({ query })} onChangeText={value => { setPage(1); setQuery(value); }} placeholder="Search" accessibilityLabel="Search rates or banks" />
        {!allRates ? <Button variant="secondary" testID="open-published-deposit-tiers" title={uiJoin('All published rates', ' · ', uiCount(rows.length))}
          onPress={() => router.push({ pathname: '/catalogue', params: { view: 'tiers', section } })} /> : null}
        {!allRates && inventory.publicOnly.length > 0 ? <Button variant="secondary" testID="open-public-only-deposits" title={uiJoin('Public products', ' · ', uiCount(inventory.publicOnly.length))}
          onPress={() => router.push({ pathname: '/catalogue', params: { view: 'public-only', section } })} /> : null}
        <AppText variant="small" testID="published-deposit-count">{core
          ? uiJoin(uiCount(results.length), ' / ', uiCount(inventory.count), ' ', 'products', ' · ', uiCount(allRates ? tiers.length : rows.length), ' ', 'rates')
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
  return (view === 'published' || view === 'public-only' || view === 'tiers') && (section === 'Savings' || section === 'TD')
    ? <PublishedDeposits key={section + view} allRates={view === 'tiers'} section={section} publicOnly={view === 'public-only'} productKey={typeof productKey === 'string' ? productKey : undefined} />
    : <LegacyRatesRoute defaults={{ availability: 'unlisted', query: '', path: '', scope: '' }} />;
}
