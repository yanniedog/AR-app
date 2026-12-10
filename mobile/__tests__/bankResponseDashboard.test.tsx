import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import {
  BankResponseDashboard,
  bankResponseDrillWidth,
} from '../src/components/passthrough/BankResponseDashboard';
import type { CompactBankResponseRow, CompactBankResponseWindow } from '../src/data/bankResponseModel';
import type { BankResponseReason } from '../src/data/bankResponseEvidence';
import { uiLabel } from '../src/lib/uiCopy';

type TestNode = { props: Record<string, unknown> };
type Renderer = ReactTestRenderer & { root: { findAllByType: (type: unknown) => TestNode[] } };

const mockWindows: CompactBankResponseWindow[] = [{
  decision: { date: '2026-08-12', delta_bps: -25, rate: 0.036, outcome: 'cut' } as any,
  observationStart: '2026-08-01',
  observedThrough: '2026-08-19',
  windowEnd: '2026-08-19',
  open: false,
  partialHistory: false,
  rows: (['no-recorded-move', 'filtered-history', 'history-gap', 'missing-baseline'] as BankResponseReason[]).map((reason, index) => ({
    provider: `Bank ${index}`,
    movePp: null,
    daysAfter: null,
    direction: null,
    evidence: {
      reason,
      observedDays: reason === 'history-gap' ? 6 : 8,
      missingDays: reason === 'history-gap' ? 2 : 0,
      baselineAvailable: reason !== 'missing-baseline',
      firstMoveVerified: false,
    },
  })) satisfies CompactBankResponseRow[],
}];

const mockPush = jest.fn();
const mockEnsureProductHistory = jest.fn(async () => undefined);
jest.mock('expo-router', () => ({ router: { push: (...args: unknown[]) => mockPush(...args) } }));
jest.mock('@shopify/flash-list', () => {
  const mockReact = jest.requireActual('react');
  return {
    FlashList: ({ data, renderItem, ListHeaderComponent }: any) => mockReact.createElement(
      'FlashList',
      { data },
      ListHeaderComponent,
      ...(data ?? []).map((item: any) => mockReact.createElement(mockReact.Fragment, { key: item.provider }, renderItem({ item }))),
    ),
  };
});
let mockSaved = new Set<string>();
jest.mock('../src/data/store', () => ({
  useStore: (selector: (s: {
    prefs: { interests: string[] };
    core: null;
    productHistory: null;
    ensureProductHistory: typeof mockEnsureProductHistory;
  }) => unknown) => selector({
    prefs: { interests: ['Mortgage'] },
    core: null,
    productHistory: null,
    ensureProductHistory: mockEnsureProductHistory,
  }),
}));
jest.mock('../src/hooks/useSavedProviders', () => ({ useSavedProviders: () => mockSaved }));
jest.mock('../src/data/bankResponseModel', () => ({
  ...jest.requireActual('../src/data/bankResponseModel'),
  buildCompactBankResponseWindows: () => mockWindows,
}));
jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => ({
    colors: {
      border: '#ccc',
      text: '#000',
      primary: '#00f',
      success: '#0a0',
      warning: '#a80',
      danger: '#a00',
      textMuted: '#666',
      textFaint: '#999',
      surfaceAlt: '#f5f5f5',
    },
  }),
}));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/controls', () => ({ SegmentedControl: 'SegmentedControl', SearchBar: 'SearchBar' }));
jest.mock('../src/components/Screen', () => ({ responsiveScreenContentStyle: () => ({}) }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Badge: 'Badge', Button: 'Button', Row: 'Row', Divider: 'Divider' }));
jest.mock('../src/components/icons/AppIcon', () => 'Ionicons');
jest.mock('../src/components/passthrough/BankResponseProductMoves', () => ({
  BankResponseProductMoves: 'BankResponseProductMoves',
}));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({
  usePerformanceAuditSurface: jest.fn(() => null),
  usePerformanceAuditProbe: jest.fn(),
}));

it('sizes the drill-down chart from the reading measure, not raw window width', () => {
  expect(bankResponseDrillWidth(1024)).toBe(628);
  expect(bankResponseDrillWidth(360)).toBe(276);
});

it('renders distinct structured statuses visibly when a bank has no observed move', () => {
  const payload = { run_date: '2026-08-20', run_dates: [], banks: {}, events: [] } as any;
  let tree!: Renderer;
  act(() => { tree = TestRenderer.create(<BankResponseDashboard payload={payload} calendar={null} />) as Renderer; });
  const textValues = tree.root.findAllByType('AppText').map(node => node.props.children);
  try {
    expect(textValues).toContain(uiLabel('No recorded move'));
    expect(textValues).toContain(uiLabel('Filtered history'));
    expect(textValues).toContain(uiLabel('History gaps'));
    expect(textValues).toContain(uiLabel('Baseline unavailable'));
    expect(textValues).toContain(uiLabel('Leaderboard'));
  } finally {
    act(() => tree.unmount());
  }
});

const movedRow = (provider: string, movePp: number, verified = true, daysAfter = 2): CompactBankResponseRow => ({
  provider, movePp, daysAfter, direction: movePp < 0 ? 'cut' : 'hike',
  evidence: { reason: 'recorded-move', observedDays: 8, missingDays: 0, baselineAvailable: true, firstMoveVerified: verified },
});

describe('bank list', () => {
  const original = mockWindows[0].rows;
  beforeEach(() => {
    mockPush.mockClear();
    mockEnsureProductHistory.mockClear();
    mockWindows[0].rows = [movedRow('Alpha', -0.25, true, 0), movedRow('Beta', -0.15, false, 2), movedRow('Gamma', -0.25, true, 1)];
  });
  afterEach(() => { mockWindows[0].rows = original; mockSaved = new Set(); });
  const render = () => {
    let tree!: Renderer;
    act(() => { tree = TestRenderer.create(<BankResponseDashboard payload={{ run_date: '2026-08-20', run_dates: [], banks: {}, events: [] } as any} calendar={null} />) as Renderer; });
    return tree;
  };
  const rows = (tree: Renderer) => (tree.root as any).findAll((node: any) => node.props.accessibilityRole === 'button' && typeof node.props.onPress === 'function' && node.props.style?.minHeight === 72);

  it('keeps Response Index order with saved as a badge, filters by search and shows status chips', () => {
    mockSaved = new Set(['Gamma']);
    const tree = render();
    try {
      expect(rows(tree).map((row: any) => row.props.accessibilityLabel)).toEqual([
        expect.stringContaining('Alpha'), expect.stringContaining('Gamma'), expect.stringContaining('Beta'),
      ]);
      expect(rows(tree)[1].props.accessibilityLabel).toContain('Saved');
      const badges = tree.root.findAllByType('Badge').map(node => node.props.label);
      expect(badges).toEqual(expect.arrayContaining([uiLabel('Full'), uiLabel('Partial'), uiLabel('Unverified')]));
      act(() => { (tree.root.findAllByType('SearchBar')[0].props.onChangeText as (text: string) => void)('bet'); });
      expect(rows(tree)).toHaveLength(1);
      expect(rows(tree)[0].props.accessibilityLabel).toContain('Beta');
    } finally { act(() => tree.unmount()); }
  });

  it('expands product-move drill-down instead of navigating away', () => {
    const tree = render();
    try {
      act(() => rows(tree)[0].props.onPress());
      expect(mockPush).not.toHaveBeenCalled();
      expect(mockEnsureProductHistory).toHaveBeenCalledWith({ purpose: 'bank_move' });
      expect(tree.root.findAllByType('BankResponseProductMoves')).toHaveLength(1);
      const profile = tree.root.findAllByType('Button').find((node) => node.props.title === 'Lender profile');
      expect(profile).toBeTruthy();
      act(() => { (profile!.props.onPress as () => void)(); });
      expect(mockPush).toHaveBeenCalledWith({ pathname: '/bank/[provider]', params: { provider: 'Alpha', date: '2026-08-12', section: 'Mortgage' } });
    } finally { act(() => tree.unmount()); }
  });

  it('exposes Share for the active RBA response fact sheet', () => {
    const { Share } = require('react-native') as typeof import('react-native');
    const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction });
    const tree = render();
    try {
      const { usePerformanceAuditSurface } = require('../src/hooks/usePerformanceAuditReadiness') as { usePerformanceAuditSurface: jest.Mock };
      const surface = usePerformanceAuditSurface.mock.calls.at(-1)?.[0];
      expect(surface.actions['moves.response.share']).toBeUndefined();
      act(() => { expect(surface.actions['moves.response.share.prepare']()).toBeUndefined(); });
      expect(share).not.toHaveBeenCalled();
      const shareButton = tree.root.findAllByType('Button').find((node) => node.props.title === 'Share');
      expect(shareButton).toBeTruthy();
      act(() => { (shareButton!.props.onPress as () => void)(); });
      expect(share).toHaveBeenCalledWith(expect.objectContaining({
        message: expect.stringContaining('Leaderboard'),
      }));
      const message = String(share.mock.calls[0]?.[0]?.message ?? '');
      expect(message).toContain('Response index: 85');
      expect(message).toContain('Rank 1 · Alpha · Response index: 85');
      expect(message).toContain('Source:');
      expect(message).toContain('Tracked to');
      expect(message).not.toContain('Here is');
    } finally {
      share.mockRestore();
      act(() => tree.unmount());
    }
  });

  it('lets the response header actions wrap on narrow layouts', () => {
    const tree = render();
    try {
      const header = tree.root.findAllByType('Row').find((node) => {
        const style = node.props.style as { flexWrap?: string } | undefined;
        const kids = node.props.children as unknown;
        return style?.flexWrap === 'wrap' && Array.isArray(kids);
      });
      expect(header?.props.style).toEqual(expect.objectContaining({ flexWrap: 'wrap' }));
      const actions = tree.root.findAllByType('Row').find((node) => {
        const style = node.props.style as { flexWrap?: string; justifyContent?: string } | undefined;
        return style?.flexWrap === 'wrap' && style.justifyContent === 'flex-end';
      });
      expect(actions).toBeTruthy();
      const titles = tree.root.findAllByType('Button').map((node) => node.props.title);
      expect(titles).toEqual(expect.arrayContaining(['Share', 'Bank rates']));
    } finally { act(() => tree.unmount()); }
  });
});
