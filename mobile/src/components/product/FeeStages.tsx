import React, { useState } from 'react';
import { View } from 'react-native';
import type { DecisionDetail, DecisionFacts } from '../../data/bonusEvidence';
import { uiCount, uiJoin, uiLabel, type UiCopy } from '../../lib/uiCopy';
import { uiDetailItem } from '../../lib/productUiFacts';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText, Button } from '../ui';
import { TouchTarget } from '../TouchTarget';
import { PublishedFacts } from './PublishedFacts';

const stages: [string, UiCopy][] = [['open', 'Opening costs'], ['move', 'Moving costs'],
  ['switch', 'Switching costs'], ['close', 'Closing costs'], ['keep', 'Account costs'], ['other', 'Other']];

/** Stages may share a fee. Measure the number of records within a stage,
 * never add amounts or infer that a charge applies to this customer. */
export function FeeStages({ fees, refs }: { fees: DecisionDetail['fees']; refs: DecisionFacts['feeRefs'] }) {
  const { colors } = useTheme();
  const [pick, inspect] = useState({ group: '', index: 0 });
  const groups = stages.map(([key, title]) => {
    const indexes = refs[key];
    const valid = Array.isArray(indexes) && indexes.every(n => Number.isSafeInteger(n) && n >= 0 && fees?.[n]);
    return { key, title, entries: valid ? Array.from(new Set(indexes)) : [] };
  });
  const max = Math.max(1, ...groups.map(g => g.entries.length));
  const active = groups.find(g => g.key === pick.group);
  const ref = active?.entries[pick.index];
  const fee = ref != null ? fees?.[ref] : undefined;
  return <View testID="fee-stages" style={{ gap: 8 }}>
    <AppText variant="small" color="textMuted">{uiLabel('Review required')}</AppText>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {groups.map(g => {
        const seen = g.entries.length, current = g === active;
        const count = seen ? uiCount(seen) : uiLabel('Unknown');
        return <TouchTarget key={g.key} accessibilityRole="button"
          accessibilityLabel={uiJoin(g.title, ' · ', count)} accessibilityState={{ selected: current, disabled: !seen }}
          disabled={!seen} onPress={() => inspect({ group: current ? '' : g.key, index: 0 })}
          style={{ flexBasis: 126, flexGrow: 1, borderRadius: 12, backgroundColor: current ? colors.primaryMuted : colors.surfaceAlt }}
          contentStyle={{ alignItems: 'stretch', padding: 10, minHeight: 60, gap: 5 }}>
          <AppText variant="small" weight="600">{g.title}</AppText>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {seen ? <View style={{ height: 7, borderRadius: 4, flex: 1, backgroundColor: colors.border }}>
              <View style={{ backgroundColor: current ? colors.primary : colors.textMuted, height: 7, borderRadius: 4,
                width: `${100 * seen / max}%` }} />
            </View> : null}
            <AppText variant="tiny" weight="700" color={seen ? 'text' : 'textMuted'}>{count}</AppText>
          </View>
        </TouchTarget>;
      })}
    </View>
    {active && fee && ref != null ? <View style={{ gap: 6 }} accessibilityLiveRegion="polite">
      <AppText weight="700" variant="small">{uiJoin(active.title, ' · ', uiCount(pick.index + 1), ' / ', uiCount(active.entries.length))}</AppText>
      <PublishedFacts facts={[uiDetailItem(fee, ref, 'Fees')]} fees={[fee]} />
      {active.entries.length > 1 ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <Button title="Previous" variant="ghost" disabled={pick.index === 0}
          onPress={() => inspect({ ...pick, index: pick.index - 1 })} />
        <Button title="Next" variant="ghost" disabled={pick.index + 1 >= active.entries.length}
          onPress={() => inspect({ ...pick, index: pick.index + 1 })} />
      </View> : null}
    </View> : null}
  </View>;
}
