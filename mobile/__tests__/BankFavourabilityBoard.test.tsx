import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { BankFavourabilityBoard } from '../src/components/market/BankFavourabilityBoard';
import type { BankInsightsPayload } from '../src/data/bankInsights';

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
