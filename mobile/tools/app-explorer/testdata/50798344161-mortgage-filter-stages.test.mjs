import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { mortgageFilterNativeStage } from '../driver.mjs';

const fixture = JSON.parse(readFileSync(new URL('./50798344161-mortgage-filter-stages.json', import.meta.url)));

test('Explorer 50798344161 distinguishes absent sheet, loading facets and an enabled Fixed control', () => {
  assert.equal(mortgageFilterNativeStage(fixture.fixtures['023-switch-to-home-loans'].nodes), 'sheet-not-observed');
  assert.equal(mortgageFilterNativeStage(fixture.fixtures['064-open-mortgage-filter-draft'].nodes), 'facets-loading');
  assert.equal(mortgageFilterNativeStage(fixture.fixtures['065-open-mortgage-filter-draft-again'].nodes), 'fixed-ready');
});
