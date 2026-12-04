import {
  buildLifecycleProjection,
  MAX_PROJECTION_YEARS,
  metricValue,
  mortgageOffsetImpact,
  projectionMetricLabel,
  projectionCurrency,
} from '../src/data/projections';
import { normalizeUserRateScenario } from '../src/data/userRateScenario';

const NOW = new Date('2026-08-04T10:00:00Z');
// Full-term numerical regression cases explicitly opt in to their historical
// constant-rate assumptions. New defaults and missing assumptions have separate tests.
function constantRateScenario(value: unknown) {
  const scenario = normalizeUserRateScenario(value);
  scenario.projections.mortgage.holdVariableRate = true;
  scenario.projections.savings.holdVariableRate = true;
  scenario.projections.termDeposit.holdVariableRate = true;
  scenario.projections.mortgage.horizonYears = scenario.mortgage.years || '3';
  return scenario;
}

describe('lifecycle projections', () => {
  it('parses explicit K/M principal exactly and never uses a stale refi balance for invalid buying inputs', () => {
    const refi = constantRateScenario({ mortgage: { mode: 'refi', loanBalance: '$0.65M', currentRate: '6', years: '25' } });
    const valid = buildLifecycleProjection('Mortgage', refi, NOW);
    expect(valid.ready).toBe(true);
    expect(valid.rateSeries[1].points[0].balance).toBe(650000);
    refi.mortgage.mode = 'buy'; refi.mortgage.propertyValue = 'invalid';
    expect(buildLifecycleProjection('Mortgage', refi, NOW).ready).toBe(false);
    refi.mortgage.mode = 'refi'; refi.mortgage.loanBalance = '650e3';
    expect(buildLifecycleProjection('Mortgage', refi, NOW).ready).toBe(false);
  });

  it('preserves an explicit zero repayment rather than silently substituting an automatic payment', () => {
    const value = constantRateScenario({ mortgage: { mode: 'refi', loanBalance: '100000', currentRate: '6', years: '1' }, projections: { mortgage: { periodicAmount: '0' } } });
    const result = buildLifecycleProjection('Mortgage', value, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[1].points[1].balance).toBe(100500);
    expect(result.rateSeries[1].points[1].periodPrincipal).toBe(0);
    expect(result.rateSeries[1].payoffDate).toBeNull();
  });

  it('models mortgage rate and offset scenarios through payoff', () => {
    const scenario = constantRateScenario({
      mortgage: {
        mode: 'refi',
        loanBalance: '500000',
        currentRate: '6',
        years: '25',
      },
      projections: {
        mortgage: {
          periodicAmount: '3500',
          periodicFrequency: 'monthly',
          offsetBalance: '25000',
          offsetContributionAmount: '200',
          offsetContributionFrequency: 'weekly',
          offsetBoostAmount: '100',
          lowerRate: '5',
          higherRate: '7',
        },
      },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries).toHaveLength(3);
    expect(result.offsetSeries.map((item) => item.id)).toEqual([
      'offset-none',
      'offset-steady',
      'offset-plan',
      'offset-boost',
    ]);
    expect(result.rateSeries[0].totalInterest).toBeLessThan(result.rateSeries[2].totalInterest);
    expect(result.offsetSeries[2].totalInterest).toBeLessThan(result.offsetSeries[1].totalInterest);
    expect(result.rateSeries[1].payoffDate).toMatch(/^20\d\d-\d\d-\d\d$/);
    expect(result.availableMetrics).toContain('cumulativeRatio');
    const impact = mortgageOffsetImpact(result)!;
    expect(impact.effectiveInterestBearingBalance).toBe(475000);
    expect(impact.interestDifference).toBeGreaterThan(0);
    expect(impact.payoffMonthsEarlier).toBeGreaterThan(0);
    expect(impact.netDifference).toBeNull();
    expect(impact.feeCoverage).toBe('unverified');
  });

  it('labels the offset comparison window by the longer series when the offset plan pays off early', () => {
    const result = buildLifecycleProjection('Mortgage', constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '500000', currentRate: '6', years: '25' },
      projections: { mortgage: { offsetBalance: '50000' } },
    }), NOW);
    const plan = result.offsetSeries.find(item => item.id === 'offset-plan')!;
    const none = result.offsetSeries.find(item => item.id === 'offset-none')!;
    const truncated = { ...result, offsetSeries: result.offsetSeries.map(item => item.id === 'offset-plan'
      ? { ...plan, points: plan.points.slice(0, 160) } : item) };
    expect(mortgageOffsetImpact(truncated)!.comparisonMonths).toBe(none.points.length - 1);
  });

  it('preserves the constant-balance offset calculation from AR-local PR #427', () => {
    const scenario = constantRateScenario({
      mortgage: {
        mode: 'refi',
        loanBalance: '500000',
        currentRate: '6',
        years: '25',
      },
      projections: { mortgage: { offsetBalance: '50000' } },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    const impact = mortgageOffsetImpact(result)!;
    expect(impact.effectiveInterestBearingBalance).toBe(450000);
    expect(impact.interestDifference).toBeCloseTo(142160.77, 2);
    expect(impact.payoffMonthsEarlier).toBe(44);
    expect(impact.netDifference).toBeNull();
  });

  it('adds an explicitly approximate historical segment and re-anchors future points to today', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '460000', currentRate: '6.2', years: '22' },
      projections: {
        mortgage: {
          startDate: '2021-08-04',
          startBalance: '600000',
          startRate: '2.8',
          periodicAmount: '2800',
          periodicFrequency: 'monthly',
        },
      },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.history[0].date).toBe('2021-08-04');
    expect(result.history.at(-1)?.date).toBe('2026-08-04');
    expect(result.rateSeries[1].points[0].balance).toBe(460000);
    expect(result.facts).toContainEqual(expect.objectContaining({ kind: 'history-model', reanchor: 'current-entered-balance', anchorBalance: 600000 }));
    expect(result.facts).toContainEqual(expect.objectContaining({ kind: 'history-balance-mismatch', currentEnteredAmount: 460000 }));
  });

  it('models savings contributions, withdrawals and rate outcomes', () => {
    const scenario = constantRateScenario({
      savings: { balance: '20000', currentRate: '4.5' },
      projections: {
        savings: {
          horizonYears: '10',
          periodicAmount: '250',
          periodicFrequency: 'weekly',
          withdrawalAmount: '100',
          withdrawalFrequency: 'monthly',
          lowerRate: '3.5',
          higherRate: '5.5',
        },
      },
    });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[2].endBalance).toBeGreaterThan(result.rateSeries[0].endBalance);
    expect(result.rateSeries[1].points).toHaveLength(121);
    expect(result.rateSeries[1].totalPrincipal).toBeGreaterThan(0);
    expect(metricValue(result.rateSeries[1].points.at(-1)!, 'cumulativeInterest')).toBeGreaterThan(0);
  });

  it('rejects a historical starting balance above the section limit', () => {
    const history = (startBalance: string) => constantRateScenario({
      savings: { balance: '20000', currentRate: '4.5' },
      projections: { savings: { horizonYears: '10', startDate: '2021-08-04', startBalance, startRate: '2.8' } },
    });
    expect(buildLifecycleProjection('Savings', history('19000000'), NOW).ready).toBe(true);
    const capped = buildLifecycleProjection('Savings', history('25000000'), NOW);
    expect(capped.ready).toBe(false);
    expect(capped.missing).toContain('historical starting balance from $0 to $20 million');
  });

  it('ends a term-deposit projection at maturity or the requested rollovers', () => {
    const scenario = constantRateScenario({
      termDeposit: { balance: '50000', currentRate: '4.8' },
      projections: {
        termDeposit: { termMonths: '12', rollovers: '2', reinvestInterest: true },
      },
    });
    const result = buildLifecycleProjection('TD', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[1].points).toHaveLength(37);
    expect(result.rateSeries[1].endBalance).toBeGreaterThan(50000);
    expect(result.availableMetrics).toEqual(['balance', 'periodInterest', 'cumulativeInterest']);
  });

  it('stops a fixed mortgage at the known fixed period without inventing a reversion rate', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '500000', currentRate: '6', years: '25' },
      projections: { mortgage: { mortgageRateStructure: 'fixed', fixedPeriodMonths: '24' } },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.projectionScope).toBe('fixed-period');
    expect(result.rateSeries[1].points).toHaveLength(25);
    expect(result.rateSeries[1].endBalance).toBeGreaterThan(0);
    expect(result.facts.some(f => f.kind === 'residual-loan-balance')).toBe(false);
    expect(result.facts).toContainEqual({ kind: 'future-reversion-rate', state: 'unknown' });
  });

  it('models term-deposit maturity interest without savings-style monthly compounding', () => {
    const scenario = constantRateScenario({
      termDeposit: { balance: '50000', currentRate: '4.8' },
      projections: { termDeposit: { termMonths: '12', rollovers: '0', reinvestInterest: false } },
    });
    const result = buildLifecycleProjection('TD', scenario, NOW);
    expect(result.rateSeries[1].projectedInterest).toBeCloseTo(2400, 6);
    expect(result.rateSeries[1].endBalance).toBe(50000);
    expect(result.rateSeries[1].totalValue).toBeCloseTo(52400, 6);
    expect(result.rateSeries[0].totalValue).toBeCloseTo(52400, 6);
    expect(result.rateSeries[2].totalValue).toBeCloseTo(52400, 6);
  });

  it('uses rate scenarios only for term-deposit rollovers, not the contracted first term', () => {
    const scenario = constantRateScenario({
      termDeposit: { balance: '50000', currentRate: '4.8' },
      projections: {
        termDeposit: { termMonths: '12', rollovers: '1', reinvestInterest: true, lowerRate: '3', higherRate: '6' },
      },
    });
    const result = buildLifecycleProjection('TD', scenario, NOW);
    const firstMaturities = result.rateSeries.map((series) => series.points[12].balance);
    expect(firstMaturities[0]).toBeCloseTo(firstMaturities[1], 6);
    expect(firstMaturities[1]).toBeCloseTo(firstMaturities[2], 6);
    expect(result.rateSeries[0].totalValue).toBeLessThan(result.rateSeries[2].totalValue);
  });

  it.each([[-120, '-$120'], [-1500, '-$1.5k'], [-2500000, '-$2.50m']])(
    'formats the sign before the currency symbol for %s', (value, label) => {
      expect(projectionCurrency(Number(value))).toBe(label);
    },
  );

  it.each([['unmet', '3'], ['met', '0']])('uses the ongoing savings rate with %s qualification and %s bonus months', (qualification, months) => {
    const scenario = constantRateScenario({
      savings: { balance: '5000', currentRate: '' },
      projections: { savings: { horizonYears: '1', savingsRateStructure: 'conditional-bonus',
        ongoingRate: '2', bonusMonthsRemaining: months, bonusQualification: qualification } },
    });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[1].points[1].periodInterest).toBeCloseTo(5000 * 0.02 / 12, 6);
    expect(result.facts).toContainEqual(expect.objectContaining({ kind: 'savings-bonus-model', conditionalRateFraction: null }));
  });

  it('reports a missing ongoing rate when both conditional savings rates are blank', () => {
    const scenario = constantRateScenario({ savings: { balance: '5000', currentRate: '' },
      projections: { savings: { horizonYears: '1', savingsRateStructure: 'conditional-bonus',
        ongoingRate: '', bonusMonthsRemaining: '0', bonusQualification: 'unmet' } } });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toContain('ongoing savings rate from 0% to 100%');
  });

  it('steps a conditional savings rate down only after its entered bonus period', () => {
    const met = constantRateScenario({
      savings: { balance: '5000', currentRate: '5' },
      projections: {
        savings: {
          horizonYears: '1',
          savingsRateStructure: 'conditional-bonus',
          ongoingRate: '2',
          bonusMonthsRemaining: '3',
          bonusConditionsMet: true,
        },
      },
    });
    const unmet = constantRateScenario({
      ...met,
      projections: { savings: { ...met.projections.savings, bonusConditionsMet: false, bonusQualification: 'unmet' } },
    });
    const metResult = buildLifecycleProjection('Savings', met, NOW);
    const unmetResult = buildLifecycleProjection('Savings', unmet, NOW);
    expect(metResult.rateSeries[1].points[1].periodInterest).toBeCloseTo(5000 * 0.05 / 12, 6);
    expect(unmetResult.rateSeries[1].points[1].periodInterest).toBeCloseTo(5000 * 0.02 / 12, 6);
    expect(metResult.rateSeries[1].endBalance).toBeGreaterThan(unmetResult.rateSeries[1].endBalance);
  });

  it('honours an explicit 0% lower scenario and omits an empty offset boost', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '300000', currentRate: '5', years: '20' },
      projections: { mortgage: { lowerRate: '0', offsetBoostAmount: '' } },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.rateSeries[0].annualRate).toBe(0);
    expect(result.offsetSeries).toHaveLength(3);
  });

  it('blocks incomplete history and invalid directional scenarios instead of silently replacing them', () => {
    const scenario = constantRateScenario({
      savings: { balance: '1000', currentRate: '4' },
      projections: { savings: { horizonYears: '2', startDate: '2024-01-01', lowerRate: '5' } },
    });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toEqual(expect.arrayContaining([
      expect.stringMatching(/historical starting/i),
      expect.stringMatching(/lower-rate scenario/i),
    ]));
  });

  it('blocks negative or unbounded optional cash-flow inputs', () => {
    const scenario = constantRateScenario({
      savings: { balance: '1000', currentRate: '4' },
      projections: { savings: { horizonYears: '2', periodicAmount: '-1' } },
    });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toContain('regular amount from $0 to $1 million per selected period');
  });

  it('preserves month-end dates and uses section-correct savings labels', () => {
    const scenario = constantRateScenario({
      savings: { balance: '1000', currentRate: '4' },
      projections: { savings: { horizonYears: '1' } },
    });
    const result = buildLifecycleProjection('Savings', scenario, new Date('2027-01-31T10:00:00Z'));
    expect(result.rateSeries[1].points[1].date).toBe('2027-02-28');
    expect(result.rateSeries[1].points[2].date).toBe('2027-03-31');
    expect(projectionMetricLabel('Savings', 'periodPrincipal')).toBe('Net deposits / month');
    expect(projectionMetricLabel('Mortgage', 'periodPrincipal')).toBe('Principal / month');
  });

  it('reports the exact missing basics instead of inventing a projection', () => {
    const result = buildLifecycleProjection('Mortgage', constantRateScenario({}), NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toEqual([
      'current loan balance up to $100 million',
      'current interest rate from 0% to 100%',
      `remaining term from 1 month to ${MAX_PROJECTION_YEARS} years`,
    ]);
  });

  it('uses LVR-derived loan balance in buy mode', () => {
    const scenario = constantRateScenario({
      mortgage: {
        mode: 'buy',
        propertyValue: '800000',
        deposit: '160000',
        costs: '10000',
        currentRate: '6',
        years: '25',
      },
      projections: { mortgage: {} },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[1].points[0].balance).toBe(650000);
  });

  it('accepts remaining terms up to the shared maximum and rejects above it', () => {
    const atMax = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '300000', currentRate: '5', years: String(MAX_PROJECTION_YEARS) },
      projections: { mortgage: {} },
    });
    const aboveMax = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '300000', currentRate: '5', years: String(MAX_PROJECTION_YEARS + 1) },
      projections: { mortgage: {} },
    });
    expect(buildLifecycleProjection('Mortgage', atMax, NOW).ready).toBe(true);
    const blocked = buildLifecycleProjection('Mortgage', aboveMax, NOW);
    expect(blocked.ready).toBe(false);
    expect(blocked.missing).toContain(`remaining term from 1 month to ${MAX_PROJECTION_YEARS} years`);
  });

  it('rejects an offset above the current loan instead of silently presenting a clamped result', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '500000', currentRate: '6', years: '25' },
      projections: { mortgage: { offsetBalance: '500001' } },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toContain('offset balance from $0 to the current loan balance');
    expect(mortgageOffsetImpact(result)).toBeNull();
  });

  it('keeps a fixed-period offset comparison interest-only and withholds a payoff delta', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '500000', currentRate: '6', years: '25' },
      projections: {
        mortgage: {
          mortgageRateStructure: 'fixed',
          fixedPeriodMonths: '24',
          offsetBalance: '50000',
        },
      },
    });
    const impact = mortgageOffsetImpact(buildLifecycleProjection('Mortgage', scenario, NOW))!;
    expect(impact.interestDifference).toBeGreaterThan(0);
    expect(impact.payoffMonthsEarlier).toBeNull();
    expect(impact.comparisonScope).toBe('fixed-period'); expect(impact.comparisonMonths).toBe(24);
  });

  it('carries historical offset into forward scenarios and warns on mismatch', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '460000', currentRate: '6.2', years: '22' },
      projections: {
        mortgage: {
          startDate: '2021-08-04',
          startBalance: '600000',
          startRate: '2.8',
          offsetBalance: '50000',
          startOffsetBalance: '10000',
          offsetContributionAmount: '500',
          offsetContributionFrequency: 'monthly',
          periodicAmount: '2800',
          periodicFrequency: 'monthly',
        },
      },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    const historicalLastOffset = result.history.at(-1)!.offsetBalance;
    expect(historicalLastOffset).toBeGreaterThan(10000);
    expect(result.rateSeries[1].points[0].offsetBalance).toBe(historicalLastOffset);
    expect(result.facts).toContainEqual(expect.objectContaining({ kind: 'history-offset-mismatch', simulatedEndAmount: historicalLastOffset, forwardSource: 'simulated-history' }));
  });

  it('keeps the entered offset when history has no starting offset or offset contributions', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '460000', currentRate: '6.2', years: '22' },
      projections: {
        mortgage: {
          startDate: '2021-08-04',
          startBalance: '600000',
          startRate: '2.8',
          offsetBalance: '50000',
          periodicAmount: '2800',
          periodicFrequency: 'monthly',
        },
      },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.history.length).toBeGreaterThan(0);
    expect(result.rateSeries[1].points[0].offsetBalance).toBe(50000);
    expect(result.facts.some((fact) => fact.kind === 'history-offset-mismatch')).toBe(false);
    expect(JSON.stringify(result.facts)).not.toContain('simulated-history');
    scenario.projections.mortgage.offsetContributionAmount = '0';
    const zeroContribution = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(zeroContribution.rateSeries[1].points[0].offsetBalance).toBe(50000);
  });

  it('rejects term-deposit rollovers that run past the projection cap instead of truncating mid-term', () => {
    const scenario = constantRateScenario({
      termDeposit: { balance: '50000', currentRate: '4.8' },
      projections: { termDeposit: { termMonths: '60', rollovers: '10', reinvestInterest: true, renewalRate: '4.8' } },
    });
    const result = buildLifecycleProjection('TD', scenario, NOW);
    expect(result.ready).toBe(false);
    expect(result.missing).toContain(`term and rollovers covering no more than ${MAX_PROJECTION_YEARS} years`);
  });

  it('labels conditional savings ongoing rate distinctly during the bonus period', () => {
    const scenario = constantRateScenario({
      savings: { balance: '5000', currentRate: '5' },
      projections: {
        savings: {
          horizonYears: '1',
          savingsRateStructure: 'conditional-bonus',
          ongoingRate: '2',
          bonusMonthsRemaining: '3',
          bonusConditionsMet: true,
        },
      },
    });
    const result = buildLifecycleProjection('Savings', scenario, NOW);
    expect(result.rateSeries[1].label).toBe('Ongoing rate');
    expect(result.facts).toContainEqual({ kind: 'savings-bonus-model', conditions: 'entered-met', periodMonths: 3, conditionalRateFraction: 0.05, ongoingRateFraction: 0.02, startingRate: 'conditional' });
    expect(result.facts).toContainEqual({ kind: 'rate-scenarios', lowerFraction: 0.01, baseFraction: 0.02, higherFraction: 0.03, holding: 'constant' });
  });

  it('treats every local rate field as percentage points without magnitude guessing', () => {
    const scenario = constantRateScenario({
      mortgage: { mode: 'refi', loanBalance: '100000', currentRate: '0.064', years: '10' },
      projections: { mortgage: {} },
    });
    const result = buildLifecycleProjection('Mortgage', scenario, NOW);
    expect(result.ready).toBe(true);
    expect(result.rateSeries[1].annualRate).toBeCloseTo(0.00064, 6);
    expect(result.rateSeries[1].points[1].periodInterest).toBeCloseTo(100000 * 0.00064 / 12, 6);
  });
});
