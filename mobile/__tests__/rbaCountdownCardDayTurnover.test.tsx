import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { RbaCountdownCard } from '../src/components/RbaCountdownCard';

const calendar = {
  timezone: 'Australia/Sydney',
  decisions: [],
  schedule: [{ date: '2026-12-02', announce_utc: '2026-12-02T03:30:00Z' }],
};
jest.mock('../src/data/store', () => ({
  useStore: (select: (state: unknown) => unknown) => select({ rbaCalendar: calendar, ensureRbaCalendar: jest.fn() }),
}));

type Node = { props: { children?: unknown } };
function texts(tree: ReactTestRenderer): string[] {
  const root = (tree as unknown as { root: unknown }).root as { findAll: (match: (node: Node) => boolean) => Node[] };
  return root.findAll(node => typeof node.props.children === 'string').map(node => String(node.props.children));
}

describe('RbaCountdownCard day turnover', () => {
  afterEach(() => jest.useRealTimers());

  it('turns "Tomorrow" into "Today" at Sydney midnight without another store update', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-01T12:30:00Z')); // 23:30 Sydney, 1 December
    let tree!: ReactTestRenderer;
    act(() => { tree = TestRenderer.create(<RbaCountdownCard expandable={false} />); });
    expect(texts(tree)).toContain('Tomorrow');
    act(() => { jest.advanceTimersByTime(31 * 60_000); }); // 00:01 Sydney, 2 December
    expect(texts(tree)).toContain('Today');
    act(() => tree.unmount());
  });
});
