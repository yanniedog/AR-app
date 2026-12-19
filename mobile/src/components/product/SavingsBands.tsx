import React, { useState } from 'react';
import { View } from 'react-native';
import { formatBalanceRange, formatMoneyShort, formatRate } from '../../data/format';
import type { savingsBands } from '../../data/savingsBands';
import { uiCount, uiJoin, uiLabel, uiPublishedDepositRate } from '../../lib/uiCopy';
import { chartPanel as ink } from '../../theme/chartPanel';
import { AppText, IconButton } from '../ui';
import { ChartInk } from '../viz/ChartInk';
import { TimeCursor } from '../viz/TimeCursor';

type Model = NonNullable<ReturnType<typeof savingsBands>>;

/** Equal-width categories in ascending balance order. Height is the
 * advertised rate from zero. Inspection never changes Save or Calculate. */
export function SavingsBands({ model }: { model: Model }) {
  const [pick, change] = useState<{ model: Model; index: number }>();
  const { bands, start, peak, count, original } = model;
  const index = pick?.model === model ? pick.index : start;
  const select = (i: number) => change({ model, index: i });
  const { low, high, price, exclusive } = bands[index]!;
  const amount = exclusive && high != null
    ? uiJoin(formatMoneyShort(low / 100), ' – ', '<', formatMoneyShort(high / 100))
    : formatBalanceRange(low / 100, high == null ? undefined : high / 100);
  const rate = price ? uiPublishedDepositRate(price, formatRate(price.rate)) : uiLabel('No listed rate');
  const kind = !price ? 'Missing evidence' : price.method === 'PER_TIER' ? 'Marginal tier' :
    price.method === 'WHOLE_BALANCE' ? 'Whole balance' : 'Method unknown';
  const summary = uiJoin('Variable', ' · ', original ? 'Source tiers' : 'Published rows', ' · ', uiCount(count));
  const rates = bands.flatMap(b => b.price ? [b.price] : []).sort((a, b) => Number(a.rate) - Number(b.rate));
  const endpoint = (p: typeof rates[number]) => uiPublishedDepositRate(p, formatRate(p.rate));
  const lowRate = endpoint(rates[0]!), highRate = endpoint(rates.at(-1)!);
  const value = uiJoin(amount, ' · ', rate, ' · ', kind);
  const origin = original ? 'Source tiers' : 'Published rows';
  const numbered = uiJoin(origin, ' · ', uiCount(index + 1), ' / ', uiCount(bands.length));
  return <View testID="savings-bands" style={{ gap: 4, marginVertical: 4 }}>
    <View style={{ backgroundColor: ink.fill, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, gap: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
        <AppText variant="tiny" weight="700" style={{ color: ink.primary }}>{summary}</AppText>
        <AppText variant="tiny" style={{ color: ink.helper }}>
          {lowRate === highRate ? lowRate : uiJoin(lowRate, ' – ', highRate)}
        </AppText>
      </View>
      <TimeCursor testID="balance-cursor" index={index} select={select}
        label={uiJoin('Balance tiers', ' · ', numbered)} value={value}
        positions={bands.map((_, i) => (i + .5) / bands.length)}>
        <ChartInk height={56} revision={String(count) + '/' + peak}>
          <View style={{ flexDirection: 'row', height: 56, alignItems: 'flex-end', borderBottomColor: ink.axis, borderBottomWidth: 1 }}>
            {bands.map((band, i) => {
              const active = i === index;
              const fraction = Number(band.price?.rate ?? 0);
              const fill = active ? ink.marker : ink.area;
              return <View key={i} style={{ flex: 1, paddingHorizontal: 1, height: 55, justifyContent: 'flex-end' }}>
                {band.price ? <View style={{ height: fraction && peak ? 42 * fraction / peak : 2,
                  borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: fill }} /> :
                  <View style={{ height: 36, borderStyle: 'dashed', borderColor: active ? ink.marker : ink.helper,
                    borderRadius: 4, borderWidth: 2 }} />}
                {active ? <View style={{ alignSelf: 'center', position: 'absolute', top: 1,
                  height: 7, width: 7, transform: [{ rotate: '45deg' }], backgroundColor: ink.primary }} /> : null}
              </View>;
            })}
          </View>
        </ChartInk>
      </TimeCursor>
    </View>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <IconButton icon="chevron-back" accessibilityLabel="Previous balance band" disabled={index === 0}
        onPress={() => select(index - 1)} />
      <View style={{ flex: 1, alignItems: 'center' }} accessible accessibilityLabel={value} accessibilityLiveRegion="polite">
        <AppText variant="small" weight="700" style={{ textAlign: 'center' }}>{amount}</AppText>
        <AppText variant="tiny" color="textMuted" style={{ textAlign: 'center' }}>
          {price ? uiJoin(rate, ' · ', kind) : rate}
        </AppText>
      </View>
      <IconButton icon="chevron-forward" accessibilityLabel="Next balance band" disabled={index === bands.length - 1}
        onPress={() => select(index + 1)} />
    </View>
  </View>;
}
