const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { STALE_MS, freshnessState, installFixtureClock } = require('./paired_financial_tcu_probe_clock.cjs');

const AS_OF = '2026-12-03T00:00:00Z';

describe('TCU probe fixture clock', () => {
  it('marks fixture programmes stale once wall-clock exceeds the 48h freshness window', () => {
    assert.equal(freshnessState(AS_OF, AS_OF), 'current');
    assert.equal(freshnessState(AS_OF, '2026-12-04T23:59:59Z'), 'current');
    assert.equal(freshnessState(AS_OF, new Date(Date.parse(AS_OF) + STALE_MS + 1).toISOString()), 'stale');
  });

  it('pins Date.now and bare new Date() to the fixture asOf', () => {
    const restore = installFixtureClock(AS_OF);
    try {
      assert.equal(Date.now(), Date.parse(AS_OF));
      assert.equal(new Date().toISOString(), '2026-12-03T00:00:00.000Z');
      assert.equal(freshnessState(AS_OF, new Date().toISOString()), 'current');
    } finally {
      restore();
    }
  });
});
