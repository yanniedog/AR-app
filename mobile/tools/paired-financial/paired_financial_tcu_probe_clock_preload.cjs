/* Preload for protected (base) TCU probes so the head fixture clock applies
 * before the base-owned probe script starts. */
require('./paired_financial_tcu_probe_clock.cjs').installFixtureClock(
  process.env.TCU_FIXTURE_AS_OF || '2026-12-03T00:00:00Z',
);
