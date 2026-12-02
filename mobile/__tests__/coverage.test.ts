import {
  coverageFailures,
  coverageFailureProvenanceReported,
  coverageObservedAt,
  coverageProvidersAttempted,
  coverageProvidersFailed,
  coverageProvidersSucceeded,
} from '../src/data/coverage';

describe('coverage compatibility', () => {
  it('prefers canonical producer fields and derives attempted coverage', () => {
    const coverage = {
      observed_on: '2026-08-04',
      provider_failures: [{ provider: 'Failed Bank', phase: 'rates', count: 2 }],
      failures: [{ provider: 'stale alias' }],
      counts: { brands_observed: 60, providers_failed: 2 },
    };
    expect(coverageObservedAt(coverage)).toBe('2026-08-04');
    expect(coverageFailures(coverage)).toEqual(coverage.provider_failures);
    expect(coverageProvidersSucceeded(coverage)).toBeNull();
    expect(coverageProvidersAttempted(coverage)).toBeNull();
  });

  it('derives failed providers from canonical failures when the count is omitted', () => {
    const coverage = {
      provider_failures: [{ provider: 'Group A', count: 2 }, { provider: 'Bank B' }],
      counts: { brands_observed: 60 },
    };
    expect(coverageProvidersAttempted(coverage)).toBeNull();
    expect(coverageProvidersAttempted({ ...coverage, providers_succeeded: 60 })).toBe(63);
    expect(coverageProvidersFailed(coverage)).toBe(3);
    expect(coverageProvidersFailed({ failures: [{ provider: 'Old alias' }] })).toBe(1);
    expect(coverageProvidersFailed({})).toBeNull();
  });

  it('keeps older payload aliases readable', () => {
    const coverage = {
      observed_at: '2026-08-04T01:00:00Z',
      providers_attempted: 62,
      providers_succeeded: 60,
      failures: [{ provider: 'Failed Bank', reason: 'timeout' }],
    };
    expect(coverageObservedAt(coverage)).toBe('2026-08-04');
    expect(coverageFailures(coverage)).toEqual(coverage.failures);
    expect(coverageProvidersAttempted(coverage)).toBe(62);
    expect(coverageProvidersSucceeded(coverage)).toBe(60);
  });

  it('treats an empty canonical failure list as authoritative', () => {
    const coverage = {
      provider_failures: [],
      failures: [{ provider: 'stale alias' }],
    };
    expect(coverageFailures(coverage)).toEqual([]);
    expect(coverageFailureProvenanceReported(coverage)).toBe(true);
    expect(coverageFailureProvenanceReported({ limitations: ['sample'] })).toBe(false);
  });
});
