import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenContent } from '../src/components/Screen';
import { AppText, Card } from '../src/components/ui';
import { SegmentedControl } from '../src/components/controls';
import { BehaviourFacts, useBankBehaviour } from '../src/components/passthrough/BankBehaviour';
import { sectionSegmentOptions } from '../src/data/interests';
import { useStore } from '../src/data/store';
import { scalarRouteParam } from '../src/lib/nav';
import { isSectionKey } from '../src/lib/sectionKey';
import { uiLabel, uiJoin, uiProviderName } from '../src/lib/uiCopy';

export default function BankBehaviourScreen() {
  const requested = scalarRouteParam(useLocalSearchParams<{ section?: string }>().section);
  const active = useStore(s => s.activeSection);
  const [section, setSection] = useState(isSectionKey(requested) ? requested : active);
  const [direction, setDirection] = useState<'hike' | 'cut'>('hike');
  const model = useBankBehaviour(section);
  return <Screen><FlatList
    data={model[direction]}
    keyExtractor={row => row.provider}
    ListHeaderComponent={<ScreenContent style={{ paddingBottom: 16 }}><View style={{ gap: 12 }}>
      <SegmentedControl value={section} onChange={setSection} options={sectionSegmentOptions()} />
      <SegmentedControl value={direction} onChange={setDirection} options={[{ value: 'hike', label: 'RBA rises' }, { value: 'cut', label: 'RBA cuts' }]} />
      <AppText variant="h3">{uiLabel('Fastest observed response')}</AppText>
      <AppText variant="small" color="textMuted">{uiJoin('Advertised rates', ' · ', '28-day estimates')}</AppText>
    </View></ScreenContent>}
    renderItem={({ item }) => <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}><Card variant="outlined" style={{ gap: 6 }}>
      <AppText weight="700">{uiJoin(item.rank == null ? null : uiJoin(item.rank, ' · '), uiProviderName(item))}</AppText>
      <BehaviourFacts row={item} />
    </Card></View>}
    ListEmptyComponent={<ScreenContent><AppText>{uiLabel(model.status === 'loading' ? 'Loading' : model.status === 'unavailable' ? 'Observations unavailable' : 'Insufficient history')}</AppText></ScreenContent>}
  /></Screen>;
}
