import React, { useState } from 'react';
import { View } from 'react-native';
import { uiJoin, uiLabel, uiMoney, uiNumber } from '../../lib/uiCopy';
import { chartPanel as ink } from '../../theme/chartPanel';
import type { SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { ChartInk } from './ChartInk';

// A unit illustration, kept entirely separate from saved balances and offers.
// No eligibility or fee assumptions are imported into the calculator.
export function RateImpact({ section }: { section: SectionKey }) {
  const [selected, select] = useState(25);
  const principal = section === 'Mortgage' ? 100000 : 10000;
  const gap = (bps: number) => uiJoin(uiNumber(bps / 100, 2), ' ', 'pp');
  const annual = (bps: number) => uiMoney(principal * bps / 10000);
  return <View testID="rate-impact" style={{ backgroundColor: ink.fill, gap: 8, borderRadius: 16, padding: 12 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, justifyContent: 'space-between' }}>
      <AppText variant="small" weight="700" style={{ color: ink.primary }}>{uiLabel('Annual interest gap')}</AppText>
      <AppText variant="small" style={{ color: ink.helper }}>{uiJoin('Illustrative', ' · ', uiMoney(principal))}</AppText>
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, alignItems: 'baseline', justifyContent: 'space-between' }}>
      <AppText variant="h3" accessibilityLiveRegion="polite" weight="700" style={{ color: ink.marker }}>
        {uiJoin(annual(selected), ' / ', 'yr')}
      </AppText>
      <AppText variant="tiny" style={{ color: ink.primary }}>
        {uiJoin('Percentage points', ' · ', uiNumber(selected / 100, 2))}
      </AppText>
    </View>
    <View style={{ flexDirection: 'row', gap: 4 }}>
      {[10, 25, 50, 100].map(bps => {
        const active = bps === selected;
        return <TouchTarget key={bps} testID={'impact-' + bps} accessibilityRole="button"
          accessibilityState={{ selected: active }} accessibilityLabel={uiJoin(gap(bps), ' · ', annual(bps), ' / ', 'yr')}
          onPress={() => select(bps)} style={{ flex: 1, borderRadius: 8, backgroundColor: active ? ink.rail : ink.fill }}
          contentStyle={{ alignItems: 'stretch', justifyContent: 'flex-end', paddingVertical: 6, gap: 4, flexGrow: 1 }}>
          <ChartInk height={44} revision={String(principal)}>
            <View style={{ height: 44, justifyContent: 'flex-end', borderBottomWidth: 1, borderColor: ink.axis }}>
              <View style={{ height: bps * .42, borderTopLeftRadius: 4, borderTopRightRadius: 4, width: '60%',
                alignSelf: 'center', backgroundColor: active ? ink.marker : ink.area }} />
            </View>
          </ChartInk>
          <AppText variant="tiny" weight="700" style={{ color: active ? ink.marker : ink.primary, textAlign: 'center' }}>
            {gap(bps)}
          </AppText>
        </TouchTarget>;
      })}
    </View>
    <AppText variant="tiny" style={{ color: ink.helper }}>
      {uiJoin('Simple interest', ' · ', 'Flat balances', ' · ', 'Before costs', ' · ', 'Before tax')}
    </AppText>
  </View>;
}
