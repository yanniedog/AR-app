import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { rateCohorts, type DistributionInputs } from '../../data/rateCohorts';
import { uiCount, uiDuration, uiJoin, uiLabel, uiNumber, uiRateRangeEndpoint, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { SegmentedControl } from '../controls';
import { AppText, Button } from '../ui';
import { TouchTarget } from '../TouchTarget';
import { ChartInk } from '../viz/ChartInk';
import { Fact } from '../viz/DecisionGraphics';

type Band = ReturnType<typeof rateCohorts>['bands'][number];
function groupName(key: Band['key']): UiCopy {
  if (typeof key === 'number') return uiDuration(key, 'months');
  if (key.startsWith('days:')) return uiDuration(Number(key.slice(5)), 'days');
  return uiLabel(key === 'variable' ? 'Variable' : key === 'bonus' ? 'Bonus' : key === 'intro' ? 'Introductory' : 'Base rate');
}

const pageSize = 6;
export function CohortPlot(props: DistributionInputs) {
  const { rows, section, deposit, mortgage, unverified } = props;
  const { bands: all, label, assigned, excluded } = useMemo(() => rateCohorts({ rows, section, deposit, mortgage, unverified }),
    [rows, section, deposit, mortgage, unverified]);
  const [mode, setMode] = useState<'byBank' | 'byOffer'>('byBank');
  const [unit, pickUnit] = useState<'months' | 'days'>('months');
  const [key, select] = useState<Band['key'] | null>(null);
  const { colors } = useTheme();
  if (!all.length || (all.length === 1 && all[0]!.banks < 2)) return null;
  const both = section === 'TD' && typeof all[0]!.key === 'number' && typeof all.at(-1)!.key === 'string';
  const bands = both ? all.filter(b => (typeof b.key === 'number') === (unit === 'months')) : all;
  const active = bands.find(b => b.key === key) ?? bands[0]!;
  const first = Math.floor(bands.indexOf(active) / pageSize) * pageSize;
  // Every page and both weighting options share one axis. Never join
  // independent term points with a line or interpolate a missing term.
  const low = Math.min(...all.map(b => Math.min(b.byBank.q1, b.byOffer.q1)));
  const high = Math.max(...all.map(b => Math.max(b.byBank.q3, b.byOffer.q3)));
  const at = (value: number): `${number}%` => `${high === low ? 50 : (value - low) * 100 / (high - low)}%`;
  const range = (b: Band) => uiJoin(uiRateRangeEndpoint(b[mode].q1), ' – ', uiRateRangeEndpoint(b[mode].q3));
  const detail = (b: Band) => uiJoin(uiCount(b.banks), ' ', 'banks', ' · ', uiCount(b.offers), ' ', 'rates');
  const delta = Math.abs(active.byBank.median - active.byOffer.median) * 10000;
  const headline = section === 'TD' ? 'Median by term' : section === 'Savings' ? 'Median by rate type' : 'Median by structure';
  return <View style={{ gap: 8 }} testID="cohort-plot">
    <Fact label={headline} result={label} />
    {both ? <SegmentedControl value={unit} onChange={v => { pickUnit(v); select(null); }} options={[
      { value: 'months', label: 'Months' }, { value: 'days', label: 'Days' },
    ]} /> : null}
    <SegmentedControl value={mode} onChange={setMode} options={[
      { value: 'byBank', label: 'Each bank once' }, { value: 'byOffer', label: 'All rate rows' },
    ]} />
    <Fact label={uiRateRangeEndpoint(low)} result={uiRateRangeEndpoint(high)} />
    <View style={{ gap: 3 }}>
      {bands.slice(first, first + pageSize).map(band => {
        const selected = active === band;
        const ink = selected ? colors.primary : colors.textMuted;
        const stats = band[mode];
        const name = groupName(band.key), median = uiRateRangeEndpoint(stats.median);
        return <TouchTarget key={band.key} onPress={() => select(band.key)}
          accessibilityRole="button" accessibilityState={{ selected }}
          accessibilityLabel={uiJoin(name, ' · ', 'Median', ' ', median, ' · ', 'Middle 50%', ' ', range(band), ' · ', detail(band))}
          style={{ borderRadius: 12, backgroundColor: selected ? colors.primaryMuted : colors.surface }}
          contentStyle={{ alignItems: 'stretch', paddingHorizontal: 10, paddingVertical: 6, minHeight: 50 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4 }}>
            <AppText variant="small" weight="600">{name}</AppText>
            <AppText variant="small" weight="700">{median}</AppText>
          </View>
          <View style={{ alignSelf: 'stretch', marginHorizontal: 7 }}>
            <ChartInk revision={mode + band.key} height={20}>
              <View style={{ height: 1, backgroundColor: colors.border }} />
              <View style={{ position: 'absolute', left: at(stats.q1), width: `${high === low ? 0 : (stats.q3 - stats.q1) * 100 / (high - low)}%`,
                height: 8, borderRadius: 4, backgroundColor: ink, opacity: .65 }} />
              <View style={{ position: 'absolute', left: at(stats.median), width: 14, marginLeft: -7,
                height: 14, borderRadius: 7, backgroundColor: colors.surface, borderWidth: 4, borderColor: ink }} />
            </ChartInk>
          </View>
        </TouchTarget>;
      })}
    </View>
    {bands.length > pageSize ? <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' }}>
      <Button title="Previous" variant="ghost" disabled={!first} onPress={() => select(bands[first - pageSize]!.key)} />
      <AppText variant="small" color="textMuted" style={{ alignSelf: 'center' }}>
        {uiJoin(uiCount(1 + first / pageSize), ' / ', uiCount(Math.ceil(bands.length / pageSize)))}
      </AppText>
      <Button title="Next" variant="ghost" disabled={first + pageSize >= bands.length} onPress={() => select(bands[first + pageSize]!.key)} />
    </View> : null}
    <AppText accessibilityLiveRegion="polite" variant="small" weight="700">{uiJoin(groupName(active.key), ' · ', detail(active))}</AppText>
    <Fact label="Middle 50%" result={range(active)} />
    <Fact label="Bank medians" result={uiRateRangeEndpoint(active.byBank.median)} />
    <Fact label="All rate rows" result={uiRateRangeEndpoint(active.byOffer.median)} />
    <Fact label="Median gap" result={uiJoin(uiNumber(delta, 2), ' ', 'bps')} />
    <AppText variant="tiny" color="textMuted">{uiJoin('Included rows', ' · ', uiCount(assigned), ' · ', 'Not grouped', ' · ', uiCount(excluded))}</AppText>
  </View>;
}
