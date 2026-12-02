import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { LegacyRatesRoute } from '../src/components/LegacyRatesRoute';
import { Screen } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { SearchBar } from '../src/components/controls';
import { useStore } from '../src/data/store';
import { depositProducts } from '../src/data/depositCatalogue';
import { formatBalanceRange, formatRate, formatTerm, humanizeEnum, toFraction } from '../src/data/format';
import { uiCount, uiDate, uiJoin, uiLabel, uiProductName, uiProviderName, uiRatesQuery, uiSectionName } from '../src/lib/uiCopy';
import { openProduct } from '../src/lib/nav';
import { mandatoryEligibleRows } from '../src/data/eligibilityGate';
import { useSuitabilityRevision } from '../src/hooks/useSuitabilityRevision';
import type { RateRow } from '../src/types';

const noRows: RateRow[] = [];

function PublishedDeposits({ section }: { section: 'Savings' | 'TD' }) {
  const core = useStore(state => state.core);
  const [query, setQuery] = useState('');
  const [selectedKey, select] = useState<string | null>(null);
  useSuitabilityRevision();
  const rows = core?.sections[section].rates ?? noRows;
  const products = useMemo(() => depositProducts(rows), [rows]);
  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term ? products.filter(([row]) => [row.provider, row.product_name].some(value => value.toLowerCase().includes(term))) : products;
  }, [products, query]);
  const selected = products.find(([row]) => row.product_key === selectedKey);
  return <Screen>
    <Stack.Screen options={{ title: uiSectionName(section) }} />
    <View style={{ flex: 1, gap: 8, paddingHorizontal: 16 }}>
      <AppText variant="h3">{selected ? uiProductName(selected[0]) : uiLabel('All published products')}</AppText>
      {core ? <AppText variant="small">{uiJoin('Observed', ' · ', uiDate(core.run_date))}</AppText> : null}
      {selected ? <>
        <AppText variant="small">{uiProviderName(selected[0])}</AppText>
        <Button title="All published products" variant="secondary" onPress={() => select(null)} />
        <FlatList data={selected} key={selectedKey} keyExtractor={(row, index) => String(row.rate_index) + '-' + index}
          renderItem={({ item }) => <View style={{ paddingVertical: 8, gap: 4 }}>
            <AppText weight="700">{uiJoin('Advertised rate', ' · ', toFraction(item.rate) === null ? 'Unknown' : formatRate(item.rate))}</AppText>
            <AppText variant="small">{uiJoin(humanizeEnum(item.ribbon_deposit_kind), ' · ', formatBalanceRange(item.balance_min, item.balance_max) || 'Balance unverified')}</AppText>
            {section === 'TD' ? <AppText variant="small">{uiJoin(formatTerm(item) || 'Term unverified', ' · ', humanizeEnum(item.interest_payment) || 'Payment frequency unverified')}</AppText> : null}
            {mandatoryEligibleRows([item]).length && item.rate_index != null ? <Button title="Product details" variant="ghost"
              onPress={() => openProduct(item.product_key, item.rate_index)} /> : null}
          </View>} />
      </> : <>
        <SearchBar value={uiRatesQuery({ query })} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" />
        <AppText variant="small" testID="published-deposit-count">{core
          ? uiJoin(uiCount(results.length), ' / ', uiCount(products.length), ' ', 'products', ' · ', uiCount(rows.length), ' ', 'rates')
          : uiLabel('Rates unavailable')}</AppText>
        <FlatList data={results} key={section} keyExtractor={([row]) => row.product_key}
          renderItem={({ item }) => <Button variant="ghost" testID="published-deposit-product" title={uiJoin(uiProductName(item[0]), ' · ', uiProviderName(item[0]), ' · ', uiCount(item.length), ' ', 'rates')}
            onPress={() => select(item[0].product_key)} />} />
      </>}
    </View>
  </Screen>;
}

export default function Catalogue() {
  const { section, view } = useLocalSearchParams();
  return view === 'published' && (section === 'Savings' || section === 'TD')
    ? <PublishedDeposits key={section} section={section} />
    : <LegacyRatesRoute defaults={{ availability: 'unlisted', query: '', path: '', scope: '' }} />;
}
