import React, { useState } from 'react';
import { View } from 'react-native';
import { useChartScrub } from '../charts/ChartSliceControls';
import type { UiChild, UiCopy } from '../../lib/uiCopy';

/** positions are fractions of the actual rendered axis, in time order.
 * Do not steal vertical scroll or infer equal spacing for sparse events. */
export function TimeCursor({ positions, index, select, label, value, testID, children }: {
  positions: number[]; index: number; select: (index: number) => void; label: UiCopy; value: UiCopy;
  testID: string; children: UiChild;
}) {
  const [width, measure] = useState(0);
  const { onTouchStart, onTouchMove, onTouchCancel, onTouchEnd } = useChartScrub({
    plotWidth: width, sliceCount: width > 0 ? positions.length : 0,
    onSelectIndex: select, onHoverIndex: next => { if (next != null && next !== index) select(next); },
    indexFromPlotX: (x, w) => {
      const fraction = x / Math.max(1, w);
      let nearest = 0;
      for (let i = 1; i < positions.length; i++) {
        if (Math.abs(fraction - positions[i]!) < Math.abs(fraction - positions[nearest]!)) nearest = i;
      }
      return nearest;
    },
  });
  return <View accessible accessibilityRole="adjustable" accessibilityLabel={label}
    accessibilityValue={{ text: value }} testID={testID}
    accessibilityActions={[{ name: 'decrement' }, { name: 'increment' }]}
    onAccessibilityAction={event => {
      if (event.nativeEvent.actionName === 'decrement') select(Math.max(0, index - 1));
      if (event.nativeEvent.actionName === 'increment') select(Math.min(positions.length - 1, index + 1));
    }}
    onLayout={event => measure(event.nativeEvent.layout.width)}
    onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchCancel={onTouchCancel} onTouchEnd={onTouchEnd}
    style={{ minHeight: 48, alignSelf: 'stretch', justifyContent: 'center' }}>
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {children}
    </View>
  </View>;
}
