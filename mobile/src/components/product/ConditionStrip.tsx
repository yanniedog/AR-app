import React from 'react';
import { View } from 'react-native';

import type { ProductPresentationFact } from '../../lib/productUiFacts';
import { useTheme } from '../../theme/ThemeProvider';

type Segment = {
  left: number; right: number;
  lower?: boolean; upper?: boolean;
};
type Bound = { value: number; inclusive: boolean };

/** One fixed axis per measure for an entire product, even across pages.
 * A missing end is drawn as a chevron. No inferred numeric limit appears. */
export function conditionStrips(items: readonly { fact: ProductPresentationFact }[]) {
  const maxima = new Map<string, number>();
  const candidates: { fact: ProductPresentationFact; key: string; lower?: Bound; upper?: Bound }[] = [];
  for (const { fact } of items) {
    const b = fact.standardizedFact?.parsedCondition;
    if (!fact.rateReferences || !b) continue;
    const key = b.kind + '/' + b.unit;
    const top = Math.max(b.lower?.value ?? 0, b.upper?.value ?? 0);
    maxima.set(key, Math.max(maxima.get(key) ?? 0, top, b.kind === 'lvr_range' ? 100 : 0));
    candidates.push({ fact, key, lower: b.lower, upper: b.upper });
  }
  const segments = new Map<ProductPresentationFact, Segment>();
  for (const { fact, key, lower, upper } of candidates) {
    const max = maxima.get(key)!;
    if (!(max > 0)) continue;
    segments.set(fact, { left: lower ? 100 * lower.value / max : 0, right: upper ? 100 * upper.value / max : 100,
      lower: lower?.inclusive, upper: upper?.inclusive });
  }
  return segments;
}

export function ConditionStrip({ segment }: { segment: Segment }) {
  const { colors } = useTheme();
  const { left, right, lower, upper } = segment;
  const end = (at: number, inclusive: boolean | undefined, start: boolean) => {
    const leftEdge = `${at}%` as const;
    if (inclusive === undefined) return <View style={{ position: 'absolute', left: leftEdge,
      width: 8, height: 8, marginLeft: start ? -12 : 4, borderTopWidth: 2, borderRightWidth: 2,
      borderColor: colors.primary, transform: [{ rotate: start ? '-135deg' : '45deg' }] }} />;
    return <View style={{ position: 'absolute', left: leftEdge, marginLeft: -5, width: 10, height: 10,
      borderWidth: 2, borderColor: colors.primary, borderRadius: 5, backgroundColor: inclusive ? colors.primary : colors.surface }} />;
  };
  return <View testID="condition-strip" importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
    style={{ marginHorizontal: 14, height: 16, justifyContent: 'center' }}>
    <View style={{ height: 2, backgroundColor: colors.border }} />
    <View style={{ position: 'absolute', left: `${left}%`, width: `${right - left}%`,
      height: 4, backgroundColor: colors.primary }} />
    {end(left, lower, true)}
    {left === right && lower && upper ? null : end(right, upper, false)}
  </View>;
}
