import React, { useState } from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import Svg from 'react-native-svg';

import {
  LifecycleChart,
  type LifecycleChartController,
} from '../src/components/projections/LifecycleChart';
import type { ProjectionPoint, ProjectionSeries } from '../src/data/projections';

type TestNode = {
  props: Record<string, unknown>;
  findByProps: (props: Record<string, unknown>) => TestNode;
  findByType: (type: React.ElementType | string) => TestNode;
};
type InspectableRenderer = ReactTestRenderer & { root: TestNode };

const point: ProjectionPoint = {
  date: '2026-09-03',
  balance: 500_000,
  periodInterest: 2_000,
  cumulativeInterest: 2_000,
  periodPrincipal: 1_000,
  cumulativePrincipal: 1_000,
  periodRatio: 2,
  cumulativeRatio: 2,
  offsetBalance: 0,
};

const series: ProjectionSeries = {
  id: 'rate-base',
  label: 'Current rate',
  annualRate: 0.06,
  points: [point],
  payoffDate: null,
  totalInterest: 2_000,
  totalPrincipal: 1_000,
  projectedInterest: 2_000,
  projectedPrincipal: 1_000,
  endBalance: 500_000,
  totalValue: 500_000,
};

function measuredSvg(tree: InspectableRenderer) {
  act(() => (tree.root.findByType(Svg).props.onLayout as (event: unknown) => void)({
    nativeEvent: { layout: { width: 320, height: 220 } },
  }));
}

describe('LifecycleChart render evidence', () => {
  it('reports an undefined ratio through measured empty copy, without claiming a graph', () => {
    const onRenderReady = jest.fn();
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<LifecycleChart section="Mortgage" history={[]}
      series={[{ ...series, points: [{ ...point, periodRatio: null }] }]} metric="periodRatio"
      asAt={point.date} renderRevision="undefined-ratio" onRenderReady={onRenderReady} />) as InspectableRenderer; });
    try {
      expect(onRenderReady).not.toHaveBeenCalled();
      const empty = tree.root.findByProps({ children: 'No observations' });
      act(() => (empty.props.onLayout as (event: unknown) => void)({ nativeEvent: { layout: { width: 320, height: 24 } } }));
      expect(onRenderReady).toHaveBeenLastCalledWith(expect.objectContaining({ expectedCount: 0, pointCount: 0,
        layoutMeasured: true, emptyStateRendered: true, accessibleSummary: false }));
    } finally { act(() => tree.unmount()); }
  });
  it('does not loop when a parent recreates its render-ready callback', () => {
    let observedReadyCount = 0;

    function Harness() {
      const [readyCount, setReadyCount] = useState(0);
      observedReadyCount = readyCount;
      return (
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[series]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="test-revision-1"
          onRenderReady={() => setReadyCount((current) => current + 1)}
        />
      );
    }

    let tree: InspectableRenderer;
    act(() => {
      tree = TestRenderer.create(<Harness />) as InspectableRenderer;
    });
    const adjustableChart = tree!.root.findByProps({ accessibilityRole: 'adjustable' });
    act(() => {
      (adjustableChart.props.onLayout as (event: {
        nativeEvent: { layout: { width: number } };
      }) => void)({ nativeEvent: { layout: { width: 320 } } });
    });

    expect(observedReadyCount).toBe(0);
    measuredSvg(tree!);
    expect(observedReadyCount).toBe(1);
    act(() => tree!.unmount());
  });

  it('emits once for each explicit render revision without layout feedback churn', () => {
    const onRenderReady = jest.fn();
    let tree!: InspectableRenderer;
    act(() => {
      tree = TestRenderer.create(
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[series]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="revision-1"
          onRenderReady={onRenderReady}
        />,
      ) as InspectableRenderer;
    });
    const layout = (width: number) => {
      const chart = tree.root.findByProps({ accessibilityRole: 'adjustable' });
      (chart.props.onLayout as (event: {
        nativeEvent: { layout: { width: number } };
      }) => void)({ nativeEvent: { layout: { width } } });
    };
    act(() => layout(320));
    expect(onRenderReady).not.toHaveBeenCalled();
    measuredSvg(tree);
    expect(onRenderReady).toHaveBeenCalledTimes(1);
    expect(onRenderReady).toHaveBeenLastCalledWith({
      renderRevision: 'revision-1',
      selectionIndex: 0,
      accessibleSummary: true, expectedCount: 1, pointCount: 1, layoutMeasured: true, emptyStateRendered: false,
    });

    act(() => layout(320.2));
    expect(onRenderReady).toHaveBeenCalledTimes(1);

    act(() => {
      tree.update(
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[series]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="revision-2"
          onRenderReady={onRenderReady}
        />,
      );
    });
    expect(onRenderReady).toHaveBeenCalledTimes(1);
    measuredSvg(tree);
    expect(onRenderReady).toHaveBeenCalledTimes(2);
    expect(onRenderReady).toHaveBeenLastCalledWith({
      renderRevision: 'revision-2',
      selectionIndex: 0,
      accessibleSummary: true, expectedCount: 1, pointCount: 1, layoutMeasured: true, emptyStateRendered: false,
    });
    act(() => tree.unmount());
  });

  it('emits a new render-state token when the adjustable chart changes month', () => {
    const controllerRef: { current: LifecycleChartController | null } = { current: null };
    const onRenderReady = jest.fn();
    const secondPoint = { ...point, date: '2026-10-03', balance: 499_000 };
    let tree!: InspectableRenderer;
    act(() => {
      tree = TestRenderer.create(
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[{ ...series, points: [point, secondPoint] }]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="interactive-revision"
          controllerRef={controllerRef}
          onRenderReady={onRenderReady}
        />,
      ) as InspectableRenderer;
    });
    act(() => {
      const chart = tree.root.findByProps({ accessibilityRole: 'adjustable' });
      (chart.props.onLayout as (event: {
        nativeEvent: { layout: { width: number } };
      }) => void)({ nativeEvent: { layout: { width: 320 } } });
    });
    measuredSvg(tree);
    expect(onRenderReady).toHaveBeenLastCalledWith(expect.objectContaining({ selectionIndex: 0 }));

    act(() => controllerRef.current?.next());

    expect(onRenderReady).toHaveBeenLastCalledWith(expect.objectContaining({ selectionIndex: 0 }));
    measuredSvg(tree);
    expect(onRenderReady).toHaveBeenLastCalledWith(expect.objectContaining({ selectionIndex: 1 }));
    act(() => tree.unmount());
  });

  it('clamps the selected month when a revised scenario shortens the series', () => {
    const controllerRef: { current: LifecycleChartController | null } = { current: null };
    const withDates = (dates: string[]): ProjectionSeries => ({
      ...series,
      points: dates.map((date, index) => ({
        ...point,
        date,
        balance: point.balance - index * 1_000,
      })),
    });
    let tree!: InspectableRenderer;
    act(() => {
      tree = TestRenderer.create(
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[withDates(['2026-09-03', '2026-10-03', '2026-11-03'])]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="long-series"
          controllerRef={controllerRef}
        />,
      ) as InspectableRenderer;
    });
    act(() => {
      controllerRef.current?.next();
      controllerRef.current?.next();
    });
    expect(tree.root.findByProps({ accessibilityRole: 'adjustable' }).props.accessibilityValue)
      .toMatchObject({ min: 1, max: 3, now: 3 });

    act(() => {
      tree.update(
        <LifecycleChart
          section="Mortgage"
          history={[]}
          series={[withDates(['2026-09-03'])]}
          metric="balance"
          asAt="2026-09-03"
          renderRevision="short-series"
          controllerRef={controllerRef}
        />,
      );
    });
    expect(tree.root.findByProps({ accessibilityRole: 'adjustable' }).props.accessibilityValue)
      .toMatchObject({ min: 1, max: 1, now: 1 });
    act(() => tree.unmount());
  });

  it('keeps four offset scenarios distinct and emphasises the offset plan', () => {
    const ids = ['offset-none', 'offset-steady', 'offset-plan', 'offset-boost'] as const;
    const offsets = ids.map((id, index) => ({
      ...series, id,
      points: [point, { ...point, date: '2026-10-03', balance: 499_000 - index * 1_000 }],
    }));
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<LifecycleChart section="Mortgage" history={[]}
      series={offsets} metric="balance" asAt={point.date} renderRevision="offsets" />) as InspectableRenderer; });
    act(() => (tree.root.findByProps({ accessibilityRole: 'adjustable' }).props.onLayout as (event: unknown) => void)({
      nativeEvent: { layout: { width: 320 } },
    }));
    measuredSvg(tree);
    const root = tree.root as unknown as { findAll: (match: (node: TestNode) => boolean) => TestNode[] };
    const lines = root.findAll(node => node.props.fill === 'none' && node.props.strokeLinejoin === 'round'
      && typeof node.props.d === 'string');
    expect(lines).toHaveLength(4);
    expect(new Set(lines.map(node => `${String(node.props.stroke)}|${String(node.props.strokeDasharray)}`)).size).toBe(4);
    expect(lines.map(node => node.props.strokeWidth)).toEqual([2.1, 2.1, 2.8, 2.1]);
    act(() => tree.unmount());
  });
});
