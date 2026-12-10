const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { installFixtureClock } = require('./paired_financial_tcu_probe_clock.cjs');

const AS_OF = '2026-12-03T00:00:00Z';

describe('TCU probe fixture clock', () => {
  it('pins Date.now, Date(), and bare new Date() to the fixture asOf', () => {
    const restore = installFixtureClock(AS_OF);
    try {
      assert.equal(Date.now(), Date.parse(AS_OF));
      assert.equal(new Date().toISOString(), '2026-12-03T00:00:00.000Z');
      assert.match(Date(), /Dec 03 2026/);
      assert.equal(Date.parse(AS_OF), Date.parse('2026-12-03T00:00:00Z'));
    } finally {
      restore();
    }
  });

  it('keeps the probe and candidate preload wiring that install the fixture clock', () => {
    const dir = __dirname;
    const probe = fs.readFileSync(path.join(dir, 'paired_financial_tcu_probe.cjs'), 'utf8');
    const preload = fs.readFileSync(path.join(dir, 'paired_financial_tcu_probe_clock_preload.cjs'), 'utf8');
    const workflow = fs.readFileSync(
      path.join(dir, '../../../.github/workflows/paired-financial-candidate.yml'),
      'utf8',
    );
    assert.match(probe, /require\('\.\/paired_financial_tcu_probe_clock\.cjs'\)\.installFixtureClock\(AS_OF\)/);
    assert.match(probe, /request === 'expo-secure-store'/);
    assert.match(probe, /request === 'expo-crypto'/);
    assert.match(probe, /request === 'expo-modules-core'/);
    assert.match(probe, /\^expo-\[a-z0-9-\]\+\(\\\/\|\$\)/);
    assert.match(probe, /Refusing vendor TypeScript under Node/);
    assert.match(probe, /globalThis\.__DEV__/);
    assert.match(preload, /installFixtureClock/);
    assert.match(workflow, /paired_financial_tcu_probe_clock_preload\.cjs/);
  });
});
