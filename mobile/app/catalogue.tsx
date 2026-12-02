import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { LegacyRatesRoute } from '../src/components/LegacyRatesRoute';
import { Screen } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { SearchBar } from '../src/components/controls';
import { useStore } from '../src/data/store';
import { usePublicRateCatalogue } from '../src/data/publicRateCatalogue';
import { depositMembershipDigest, depositProducts, publishedDepositInventory } from '../src/data/depositCatalogue';
import { formatBalanceRange, formatRate, formatTerm, humanizeEnum, toFraction } from '../src/data/format';
import { uiCount, uiDate, uiJoin, uiLabel, uiProductName, uiProviderName, uiRatesQuery, uiSectionName } from '../src/lib/uiCopy';
import { rateQualifier } from '../src/lib/rateQualifier';
import { openProduct } from '../src/lib/nav';
import { DetailsOnlyProduct } from '../src/components/product/DetailsOnlyProduct';
import { isPublicProductEligible } from '../src/data/publicProductEligibility';
import { publicRateScenario, type PublicCatalogueView } from '../src/data/publicRateIntegration';
import type { PublicProduct } from '../src/data/publicRateModel';
import { useUserRateScenario } from '../src/hooks/useUserRateScenario';
import { SelectedRateConditions } from '../src/components/product/RateConditionsDisclosure';
import { hasMandatoryRequirements, isMandatoryEligibilityReady, mandatoryEligibleRows } from '../src/data/eligibilityGate';
import { useSuitabilityRevision } from '../src/hooks/useSuitabilityRevision';
import type { RateRow } from '../src/types';

const noRows: RateRow[] = [];

function PublishedPublicDeposit({ product, catalogue }: { product: PublicProduct; catalogue: PublicCatalogueView }) {
  const { scenario, storageStatus } = useUserRateScenario();
  const profile = useStore(state => state.prefs.profileFilters);
  useSuitabilityRevision();
  const rateScenario = publicRateScenario(product.section, scenario, profile);
  const match = !hasMandatoryRequirements() ? undefined : !isMandatoryEligibilityReady() || !catalogue.allLoaded || storageStatus !== 'ready'
    ? 'Saved match unverified' : isPublicProductEligible(catalogue, product, rateScenario) ? 'Matches saved requirements' : 'Outside saved requirements';
  return <DetailsOnlyProduct productKey={product.productKey} rateScenario={rateScenario} savedMatch={match} />;
}

function PublishedDeposits({ section, productKey, publicOnly }: { section: 'Savings' | 'TD'; productKey?: string; publicOnly: boolean }) {
  const core = useStore(state => state.core);
  const manifest = useStore(state => state.manifest);
  const catalogue = usePublicRateCatalogue(manifest);
  const [query, setQuery] = useState('');
  useSuitabilityRevision();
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
  const selected = productKey ? products.find(([row]) => row.product_key === productKey) : undefined;
  const digest = useMemo(() => publicOnly || productKey || query.trim() ? null : depositMembershipDigest(results), [publicOnly, productKey, query, results]);
  if (publicOnly && productKey) {
    const product = inventory.publicOnly.find(entry => entry.productKey === productKey);
    if (product) return <PublishedPublicDeposit product={product} catalogue={catalogue} />;
    return <Screen><AppText>{uiLabel(catalogue.status === 'loading' ? 'Loading' : 'Rates unavailable')}</AppText></Screen>;
  }
  return <Screen>
    <Stack.Screen options={{ title: uiSectionName(section) }} />
    <View style={{ flex: 1, gap: 8, paddingHorizontal: 16 }}>
      <AppText variant="h3">{selected ? uiProductName(selected[0]) : uiLabel(publicOnly ? 'Public products' : 'All published products')}</AppText>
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
          renderItem={({ item }) => <View style={{ paddingVertical: 8, gap: 4 }}>
            <AppText weight="700">{uiJoin('Advertised rate', ' · ', toFraction(item.rate) === null ? 'Unknown' : formatRate(item.rate))}</AppText>
            <AppText variant="small">{uiJoin(section === 'Savings' ? rateQualifier(item, section).label : humanizeEnum(item.ribbon_deposit_kind), ' · ', formatBalanceRange(item.balance_min, item.balance_max) || 'Balance unverified')}</AppText>
            {section === 'TD' ? <AppText variant="small">{uiJoin(formatTerm(item) || 'Term unverified', ' · ', humanizeEnum(item.interest_payment) || 'Payment frequency unverified')}</AppText> : null}
            {hasMandatoryRequirements() ? <AppText variant="small">{uiLabel(!isMandatoryEligibilityReady() ? 'Saved match unverified'
              : mandatoryEligibleRows([item]).length ? 'Matches saved requirements' : 'Outside saved requirements')}</AppText> : null}
            <SelectedRateConditions row={item} section={section} />
            {mandatoryEligibleRows([item]).length && item.rate_index != null ? <Button title="Product details" variant="ghost"
              onPress={() => openProduct(item.product_key, item.rate_index)} /> : null}
          </View>} />
      </> : productKey ? <AppText>{uiLabel('Rates unavailable')}</AppText> : <>
        <SearchBar value={uiRatesQuery({ query })} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" />
        {inventory.publicOnly.length > 0 ? <Button variant="secondary" title={uiJoin('Public products', ' · ', uiCount(inventory.publicOnly.length))}
          onPress={() => router.push({ pathname: '/catalogue', params: { view: 'public-only', section } })} /> : null}
        <AppText variant="small" testID="published-deposit-count">{core
          ? uiJoin(uiCount(results.length), ' / ', uiCount(products.length), ' ', 'products', ' · ', uiCount(rows.length), ' ', 'rates')
          : uiLabel('Rates unavailable')}</AppText>
        <FlatList testID={digest ? 'published-deposit-data-' + digest : undefined} data={results} key={section} keyExtractor={([row]) => row.product_key}
          renderItem={({ item }) => <Button variant="ghost" testID="published-deposit-product" title={uiJoin(uiProductName(item[0]), ' · ', uiProviderName(item[0]), ' · ', uiCount(item.length), ' ', 'rates')}
            onPress={() => router.push({ pathname: '/catalogue', params: { view: 'published', section, productKey: item[0].product_key } })} />} />
      </>}
    </View>
  </Screen>;
}

export default function Catalogue() {
  const { section, view, productKey } = useLocalSearchParams();
  return (view === 'published' || view === 'public-only') && (section === 'Savings' || section === 'TD')
    ? <PublishedDeposits key={section} section={section} publicOnly={view === 'public-only'} productKey={typeof productKey === 'string' ? productKey : undefined} />
    : <LegacyRatesRoute defaults={{ availability: 'unlisted', query: '', path: '', scope: '' }} />;
}
