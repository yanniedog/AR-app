import { productRateChangeText } from '../src/components/product/ProductRateChangeLine';

describe('product rate-change copy', () => {
  it('does not narrate routine tracking or unchanged history on every card', () => {
    expect(productRateChangeText({
      kind: 'tracking',
      trackedSince: '2026-08-01',
      observations: 1,
    }, true)).toBeNull();
    expect(productRateChangeText({
      kind: 'unchanged',
      trackedSince: '2026-08-01',
      observations: 3,
    }, true)).toBeNull();
  });

  it('keeps a real move compact and dated', () => {
    expect(productRateChangeText({
      kind: 'changed',
      trackedSince: '2026-07-01',
      observations: 4,
      observedOn: '2026-08-01',
      fromRate: 0.06,
      toRate: 0.0595,
      bps: -5,
    }, true)).toBe('Advertised rate ↓ 5 bps · 1 Aug 2026');
  });

  it('labels the exact structured metric being compared', () => {
    const change = {
      kind: 'changed' as const,
      trackedSince: '2026-07-01',
      observations: 4,
      observedOn: '2026-08-01',
      fromRate: 0.061,
      toRate: 0.062,
      bps: 10,
    };
    expect(productRateChangeText(change, true, 'comparison_rate'))
      .toBe('Comparison rate ↑ 10 bps · 1 Aug 2026');
    expect(productRateChangeText(change, true, 'ongoing_rate'))
      .toBe('Ongoing rate ↑ 10 bps · 1 Aug 2026');
  });

  it('keeps the full product-page line with the best advertised rate endpoints', () => {
    expect(productRateChangeText({
      kind: 'changed',
      trackedSince: '2026-07-01',
      observations: 4,
      observedOn: '2026-08-01',
      fromRate: 0.0599,
      toRate: 0.0609,
      bps: 10,
    })).toBe('Advertised rate ↑ 10 bps · 1 Aug 2026 · 5.99% → 6.09%');
  });
});
