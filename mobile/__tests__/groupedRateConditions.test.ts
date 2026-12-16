import real from './fixtures/rateConditions/mcca-grouped-2026-12-16.json';
import { selectedConstraintFixture } from '../testUtils/selectedTargetConstraints';
import type { RateConditions, RateRow, StandardizedProductDetail } from '../src/types';
import {
  scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively,
} from '../src/data/rateConditions';
import { getStandardizedDetail } from '../src/data/standardizedProductDetail';

jest.mock('expo-crypto', () => ({}));

// Projected from immutable r000002. Only the condition facts are needed.
function publication() {
  const { rows, rateConditions, standardized } = JSON.parse(JSON.stringify(real)) as {
    rows: RateRow[]; rateConditions: RateConditions; standardized: StandardizedProductDetail;
  };
  const context = selectedConstraintFixture('Mortgage', rows, []);
  const detail = context.details.products[rows[0].product_key];
  detail.rateConditions = rateConditions;
  detail.standardized = standardized;
  expect(getStandardizedDetail(detail)).toBe(standardized);
  return { context, rateConditions, standardized, detail };
}

async function read({ context }: ReturnType<typeof publication>) {
  const single = context.rows.map(row => scopedRateConditions(row, 'Mortgage', context));
  expect(scopedRateConditionsForRows(context.rows, 'Mortgage', context)).toEqual(single);
  expect(await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context)).toEqual(single);
  return single;
}

test('a shared MCCA condition keeps two distinct original occurrence IDs and citations', async () => {
  const value = publication();
  const results = await read(value);
  expect(results).toHaveLength(2);
  expect(results.map(result => result.status)).toEqual(['available', 'available']);
  expect(results.map(result => result.entries)).toEqual(value.rateConditions.entries.map(entry => [entry]));
  expect(results[0].entries[0].id).not.toBe(results[1].entries[0].id);
  expect(results[1].entries[0].rateSourcePointer).toBe('/data/lendingRates/1');
  expect(results[1].entries[0].parsedCondition).toBeUndefined();
});

test('keeps verbatim outer whitespace omitted by the grouped projection', async () => {
  const value = publication();
  value.rateConditions.entries[1].text += ' ';
  const results = await read(value);
  expect(results[1].entries[0].text).toEqual(value.rateConditions.entries[1].text);
});

test.each(['missing', 'wording', 'scope'] as const)('the remaining row cannot supply a %s occurrence', async fault => {
  const value = publication();
  if (fault === 'missing') value.rateConditions.entries.pop();
  if (fault === 'wording') value.rateConditions.entries[1].text += '!';
  if (fault === 'scope') value.standardized.facts[0].scope!.rateIndices = [1];
  expect((await read(value)).map(result => result.status)).toEqual(['available', 'unavailable']);
});

test.each(['envelope', 'source', 'id', 'anchor', 'fact', 'duplicate', 'publication'] as const)(
  'rejects an unverified group with a bad %s', async fault => {
    const value = publication();
    const fact = value.standardized.facts[0];
    if (fault === 'envelope') delete value.detail.rateConditions;
    if (fault === 'source') value.standardized.sourceProvenance!.sourceSha256 = 'b'.repeat(64);
    if (fault === 'id') value.rateConditions.entries[1].id = 'a'.repeat(64);
    if (fault === 'anchor') fact.provenance!.rateSourcePointer = '/data/lendingRates/1';
    if (fault === 'fact') fact.value = '!';
    if (fault === 'duplicate') value.standardized.facts.push(fact);
    if (fault === 'publication') value.context.details.run_date = '2026-12-01';
    expect((await read(value)).map(result => result.status)).toEqual(['unavailable', 'unavailable']);
  },
);
