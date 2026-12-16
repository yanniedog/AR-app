import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { BankFavourabilityBoard } from '../src/components/market/BankFavourabilityBoard';
import { MarketBankRow } from '../src/components/market/MarketBankRow';
import { BankMoveRow, MoversLeaderboard } from '../src/components/BankInsights';
import type { BankInsightsPayload } from '../src/data/bankInsights';
import { openBank } from '../src/lib/nav';

type TestNode = { props: Record<string, unknown> };
type Renderer = ReactTestRenderer & {
  root: {
    findByProps: (props: object) => TestNode;
    findAllByType: (type: unknown) => TestNode[];
  };
};

jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => jest.requireActual('../src/theme/theme').lightTheme,
}));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/ui', () => ({
  AppText: 'AppText',
  Button: 'Button',
  Divider: 'Divider',
  Row: 'Row',
}));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn() }));

const payload: BankInsightsPayload = {
  schema_version: 1,
  run_date: '2026-06-01',
  run_dates: ['2026-04-01', '2026-05-01', '2026-06-01'],
  banks: {
    GoodBank: {
      Mortgage: {
        median: [0.05, 0.05, 0.05],
        best: [0.048, 0.048, 0.048],
        count: [8, 8, 8],
      },
    },
    HighBank: {
      Mortgage: {
        median: [0.07, 0.07, 0.07],
        best: [0.068, 0.068, 0.068],
        count: [8, 8, 8],
      },
    },
  },
  eventLedgerComplete: true,
  events: [
    {
      date: '2026-05-01',
      provider: 'GoodBank',
      section: 'Mortgage',
      dir: 'cut',
      moved: 4,
      total: 4,
      avg_bps: -25,
    },
  ],
};

function textBlob(tree: Renderer): string {
  return tree.root
    .findAllByType('AppText')
    .map((node) => JSON.stringify(node.props.children))
    .join(' ');
}

test('renders ranked customer-benefit rows from live insights', () => {
  let tree!: Renderer;
  act(() => {
    tree = TestRenderer.create(
      <BankFavourabilityBoard payload={payload} section="Mortgage" windowDays={90} />,
    ) as Renderer;
  });
  try {
    expect(tree.root.findByProps({ testID: 'bank-favourability-board' })).toBeTruthy();
    const text = textBlob(tree);
    expect(text).toContain('Home loans');
    expect(text).toContain('bp·days');
    expect(text).toContain('vs peers');
    expect(text).toContain('Magnitude');
    expect(text).toContain('Timing');
    expect(text).toContain('Median advertised');
    expect(text).toContain('GoodBank');
  } finally {
    act(() => tree.unmount());
  }
});

test('empty section reports no observations', () => {
  let tree!: Renderer;
  act(() => {
    tree = TestRenderer.create(
      <BankFavourabilityBoard
        payload={{ ...payload, banks: {}, events: [] }}
        section="Savings"
      />,
    ) as Renderer;
  });
  try {
    expect(textBlob(tree)).toContain('No observations');
  } finally {
    act(() => tree.unmount());
  }
});

test('benefit rows distinguish missing move evidence from a verified zero, including in the spoken facts', () => {
  let tree!: Renderer;
  act(() => {
    tree = TestRenderer.create(<BankFavourabilityBoard payload={{ ...payload, eventLedgerComplete: false }} section="Mortgage" />) as Renderer;
  });
  try {
    const label = () => tree.root.findAllByType(MarketBankRow)[0]!.props.accessibilityLabel;
    expect(label()).toContain('Favourable Unverified');
    expect(label()).toContain('Adverse Unverified');
    expect(label()).toContain('vs peers');
    expect(textBlob(tree)).toContain('Unverified');
    act(() => { tree.update(<BankFavourabilityBoard payload={payload} section="Mortgage" />); });
    expect(label()).toContain('Favourable 1');
    expect(label()).toContain('Adverse 0');
    expect(textBlob(tree)).not.toContain('Unverified');
  } finally {
    act(() => tree.unmount());
  }
});

test('the preview expands and collapses without losing ranks or the lender destination', () => {
  const banks = Object.fromEntries(['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'].map((name, i) => {
    const series = { ...payload.banks.GoodBank!.Mortgage!, median: Array(3).fill(0.05 + i * 0.001) };
    return [name, { Mortgage: series, Savings: series }];
  }));
  const edition = { ...payload, banks };
  let tree!: Renderer;
  act(() => {
    tree = TestRenderer.create(<BankFavourabilityBoard payload={edition} section="Mortgage" />) as Renderer;
  });
  try {
    const rows = () => tree.root.findAllByType(MarketBankRow);
    const toggle = () => act(() => (tree.root.findAllByType('Button')[0]!.props.onPress as () => void)());
    expect(rows()).toHaveLength(3);
    toggle();
    expect(rows().map(row => row.props.rank)).toEqual([1, 2, 3, 4, 5]);
    act(() => (rows()[4]!.props.onPress as () => void)());
    expect(openBank).toHaveBeenCalledWith('Epsilon', { section: 'Mortgage' });
    toggle();
    expect(rows()).toHaveLength(3);
    toggle();
    act(() => { tree.update(<BankFavourabilityBoard payload={edition} section="Mortgage" />); });
    expect(rows()).toHaveLength(5);
    act(() => { tree.update(<BankFavourabilityBoard payload={edition} section="Savings" />); });
    expect(rows()).toHaveLength(3);
    toggle();
    expect(rows()).toHaveLength(5);
    act(() => { tree.update(<BankFavourabilityBoard payload={{ ...edition }} section="Savings" />); });
    expect(rows()).toHaveLength(3);
  } finally {
    act(() => tree.unmount());
  }
});

test('mover and event rows keep full bank, median and movement facts and open the dated lender', () => {
  const provider = 'A very long customer owned mutual bank';
  const banks = { [provider]: { Mortgage: { ...payload.banks.GoodBank!.Mortgage!, median: [0.06, 0.05, 0.05] } } };
  const event = { ...payload.events[0]!, provider };
  let tree!: Renderer;
  act(() => {
    tree = TestRenderer.create(<MoversLeaderboard payload={{ ...payload, banks }} section="Mortgage" windowDays={90} />) as Renderer;
  });
  try {
    const row = () => tree.root.findAllByType(MarketBankRow)[0]!;
    expect(row().props.tone).toBe('success');
    expect(row().props.accessibilityLabel).toContain('Median 5.00%');
    expect(textBlob(tree)).toContain(provider);
    // The full-window comparison is valid, but sparse endpoints cannot date a daily change.
    expect(textBlob(tree)).not.toContain('1 May 2026');
    const consecutive = {
      ...payload, banks, run_date: '2026-05-02', run_dates: ['2026-04-30', '2026-05-01', '2026-05-02'],
    };
    act(() => { tree.update(<MoversLeaderboard payload={consecutive} section="Mortgage" windowDays={90} />); });
    expect(textBlob(tree)).toContain('1 May 2026');
    act(() => (row().props.onPress as () => void)());
    expect(openBank).toHaveBeenCalledWith(provider, { section: 'Mortgage', date: '2026-05-01' });
    act(() => { tree.update(<BankMoveRow event={event} rateContext={{ before: 0.06, after: 0.05, medianBps: -100 }} />); });
    expect(textBlob(tree)).toContain('Median 6.00% → 5.00%');
    expect(textBlob(tree)).toContain('Average −25.0 bps');
    expect(textBlob(tree)).toContain('4/4 products');
    expect(tree.root.findAllByType('AppText').every(node => node.props.numberOfLines == null)).toBe(true);
  } finally {
    act(() => tree.unmount());
  }
});
