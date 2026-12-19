import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { matchedTerms, mostCoveredTerms, rateCohorts, termUnit, type DistributionInputs, type TermUnit } from '../../data/rateCohorts';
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
  if (key.startsWith('range:')) {
    const [, start, end] = key.split(':');
    return uiJoin(uiCount(Number(start)), ' – ', uiDuration(Number(end), 'days'));
  }
  return uiLabel(key === 'variable' ? 'Variable' : key === 'bonus' ? 'Bonus' : key === 'intro' ? 'Introductory' : 'Base rate');
}

const pageSize = 6;

function SameBanks({ active, bands, overview }: { active: Band; bands: Band[]; overview: boolean }) {
  const { colors } = useTheme();
  const pairs = useMemo(() => {
    // Keep the overview's six maturities together. In the full explorer
    // choose the five terms with the most banks in common with this term.
    const peers = overview ? mostCoveredTerms(bands.filter(b => termUnit(b.key) === termUnit(active.key)), pageSize) : bands;
    return mostCoveredTerms(matchedTerms(active, peers), pageSize - 1);
  }, [active, bands, overview]);
  if (!active.perBank.size || !bands.some(b => b !== active && termUnit(b.key) === termUnit(active.key))) return null;
  if (!pairs.length) return <Fact label={groupName(active.key)} result="No shared banks" />;
  return <View style={{ gap: 12, paddingVertical: 8 }} testID="same-bank-terms">
    <Fact label={uiJoin('Same banks', ' · ', groupName(active.key))} result="Median difference" />
    {pairs.map(({ key, banks, higher, equal, lower, medianBps }) => {
      const parts = [['Higher', higher, colors.primary], ['Equal', equal, colors.textMuted], ['Lower', lower, colors.warning]] as const;
      const other = uiJoin('vs', ' ', groupName(key), ' · ', uiCount(banks), ' ', banks === 1 ? 'bank' : 'banks');
      const magnitude = Math.abs(medianBps);
      const difference = magnitude > 0 && magnitude < .01
        ? uiJoin(medianBps > 0 ? '↑' : '↓', ' ', '<', uiNumber(.01, 2), ' ', 'bps')
        : uiJoin(medianBps > 0 ? '+' : medianBps < 0 ? '−' : '', uiNumber(magnitude, 2), ' ', 'bps');
      return <View key={key} style={{ gap: 3 }} accessible
        accessibilityLabel={uiJoin(groupName(active.key), ' ', other, ' · ', 'Median difference', ' ', difference,
          ' · ', 'Higher', ' ', uiCount(higher), ' · ', 'Equal', ' ', uiCount(equal), ' · ', 'Lower', ' ', uiCount(lower))}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4 }}>
          <AppText variant="small" weight="600">{other}</AppText>
          <AppText variant="small" weight="700" style={{ fontVariant: ['tabular-nums'] }}>{difference}</AppText>
        </View>
        <ChartInk revision={[active.key, key, higher, equal, lower].join('/')} height={12}>
          <View style={{ flexDirection: 'row', borderRadius: 5, overflow: 'hidden', height: 10 }}>
            {parts.map(([name, count, ink]) => count > 0
              ? <View key={name} style={{ flex: count, backgroundColor: ink }} /> : null)}
          </View>
        </ChartInk>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4 }}>
          {parts.map(([name, count, ink]) => <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: ink }} />
            <AppText variant="tiny">{uiJoin(name, ' ', uiCount(count))}</AppText>
          </View>)}
        </View>
      </View>;
    })}
  </View>;
}

export function CohortPlot(props: DistributionInputs) {
  const { rows, section, deposit, mortgage, unverified } = props;
  const { bands: all, label, assigned, excluded, foreign } = useMemo(() => rateCohorts({ rows, section, deposit, mortgage, unverified }),
    [rows, section, deposit, mortgage, unverified]);
  const [mode, setMode] = useState<'byBank' | 'byOffer'>('byBank');
  const [unit, pickUnit] = useState<TermUnit>('months');
  const [breadth, setBreadth] = useState<'most' | 'all'>('most');
  const [key, select] = useState<Band['key'] | null>(null);
  const { colors } = useTheme();
  if (!all.length || (all.length === 1 && all[0]!.banks < 2)) return null;
  const units = [...new Set(all.map(b => termUnit(b.key)))];
  const activeUnit = units.includes(unit) ? unit : units[0]!;
  const terms = units.length > 1 ? all.filter(b => termUnit(b.key) === activeUnit) : all;
  const hasOverview = section === 'TD' && terms.length > pageSize && terms.some(b => b.banks !== terms[0]!.banks);
  const bands = hasOverview && breadth === 'most' ? mostCoveredTerms(terms, pageSize) : terms;
  const active = bands.find(b => b.key === key) ?? bands[0]!;
  const first = Math.floor(bands.indexOf(active) / pageSize) * pageSize;
  // Every page and both weighting options share one axis. Never join
  // independent term points with a line or interpolate a missing term.
  const low = Math.min(...all.map(b => Math.min(b.byBank.q1, b.byOffer.q1)));
  const high = Math.max(...all.map(b => Math.max(b.byBank.q3, b.byOffer.q3)));
  const at = (value: number): `${number}%` => `${high === low ? 50 : (value - low) * 100 / (high - low)}%`;
  const range = (b: Band) => uiJoin(uiRateRangeEndpoint(b[mode].q1), ' – ', uiRateRangeEndpoint(b[mode].q3));
  const bankCount = (b: Band) => uiJoin(uiCount(b.banks), ' ', b.banks === 1 ? 'bank' : 'banks');
  const detail = (b: Band) => uiJoin(bankCount(b), ' · ', uiCount(b.offers), ' ', b.offers === 1 ? 'rate' : 'rates');
  const delta = Math.abs(active.byBank.median - active.byOffer.median) * 10000;
  const headline = section === 'TD' ? 'Median by term' : section === 'Savings' ? 'Median by rate type' : 'Median by structure';
  return <View style={{ gap: 8 }} testID="cohort-plot">
    <Fact label={headline} result={label} />
    {units.length > 1 ? <SegmentedControl value={activeUnit} onChange={v => { pickUnit(v); select(null); }}
      options={units.map(value => ({ value, label: uiLabel(value === 'months' ? 'Months' : value === 'days' ? 'Days' : 'Day ranges') }))} /> : null}
    <SegmentedControl value={mode} onChange={setMode} options={[
      { value: 'byBank', label: 'Each bank once' }, { value: 'byOffer', label: 'All rate rows' },
    ]} />
    {hasOverview ? <SegmentedControl value={breadth} onChange={value => {
      select(active.key);
      setBreadth(value);
    }} options={[
      { value: 'most', label: 'Most banks' },
      { value: 'all', label: uiJoin('All terms', ' · ', uiCount(terms.length)) },
    ]} /> : null}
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
            <AppText variant="small" weight="600">{section === 'TD' ? uiJoin(name, ' · ', bankCount(band)) : name}</AppText>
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
    {(['byBank', 'byOffer'] as const).map(basis => {
      const median = active[basis].median;
      const ink = basis === mode ? colors.primary : colors.textMuted;
      return <View key={basis}>
        <Fact label={basis === 'byBank' ? 'Bank medians' : 'All rate rows'} result={uiRateRangeEndpoint(median)} />
        <View style={{ marginHorizontal: 17 }}>
          <ChartInk revision={basis + active.key + median} height={14}>
            <View style={{ height: 1, backgroundColor: colors.border }} />
            <View testID={'cohort-marker-' + basis} style={{ position: 'absolute', left: at(median), marginLeft: -5,
              width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: ink,
              backgroundColor: basis === mode ? ink : colors.surface }} />
          </ChartInk>
        </View>
      </View>;
    })}
    <Fact label="Median gap" result={uiJoin(uiNumber(delta, 2), ' ', 'bps')} />
    <AppText variant="tiny" color="textMuted">{uiJoin('Included rows', ' · ', uiCount(assigned), ' · ', 'Not grouped', ' · ', uiCount(excluded - foreign))}</AppText>
    {foreign ? <AppText variant="tiny" color="textMuted">{uiJoin('Excluded', ' · ', 'Currency', ' · ', uiCount(foreign))}</AppText> : null}
    {section === 'TD' && mode === 'byBank'
      ? <SameBanks active={active} bands={all} overview={hasOverview && breadth === 'most'} /> : null}
  </View>;
}
