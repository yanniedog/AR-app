import real from './fixtures/rateConditions/mcca-grouped-2026-12-16.json';
import linked from './fixtures/linked-bonus-2026-12-16-r000002.json';
import { selectedConstraintFixture } from '../testUtils/selectedTargetConstraints';
import type { RateConditions, RateRow, StandardizedProductDetail } from '../src/types';
import {
  rateConditionId, scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively,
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

test('keeps verbatim whitespace collapsed by the grouped projection', async () => {
  const value = publication();
  value.rateConditions.entries[1].text = value.rateConditions.entries[1].text.replace(' ', '  \n') + ' ';
  const results = await read(value);
  expect(results[1].entries[0].text).toEqual(value.rateConditions.entries[1].text);
});

test('swapped ordinal citations cannot be disguised by identical text and valid occurrence IDs', async () => {
  const value = publication();
  const [first, second] = value.rateConditions.entries;
  [first.rateIndex, second.rateIndex] = [second.rateIndex, first.rateIndex];
  expect((await read(value)).map(result => result.status)).toEqual(['unavailable', 'unavailable']);
});

test('a non-object source entry can create a gap without changing the flattened ordinal', async () => {
  const value = publication();
  const second = value.rateConditions.entries[1];
  second.rateSourcePointer = '/data/lendingRates/2';
  second.sourcePointer = second.sourcePointer.replace('/lendingRates/1/', '/lendingRates/2/');
  second.id = rateConditionId(value.rateConditions.sourceSha256, second.sourcePointer);
  expect((await read(value))[1].entries).toEqual([second]);
});

test('a tier-only clause cannot attest to a shared rate-level group', async () => {
  const value = publication();
  const second = value.rateConditions.entries[1];
  second.tierSourcePointer = second.rateSourcePointer + '/tiers/0';
  second.sourcePointer = second.tierSourcePointer + '/additionalInfo';
  second.id = rateConditionId(value.rateConditions.sourceSha256, second.sourcePointer);
  expect((await read(value)).map(result => result.status)).toEqual(['available', 'unavailable']);
});

test('BCU retains all six original clauses in both legacy and mixed single-rate/group projections', async () => {
  const { row, detail } = JSON.parse(JSON.stringify(linked[0])) as {
    row: RateRow; detail: { standardized: StandardizedProductDetail; rateConditions: RateConditions };
  };
  const context = selectedConstraintFixture('Savings', [row], []);
  context.details.products[row.product_key] = detail;
  const original = detail.rateConditions.entries.filter(e => e.rateIndex === row.rate_index);
  expect(original).toHaveLength(6);
  // The historical fixture omits required document fields and uses producer
  // bounds. It still supplies valid original occurrences via the v1 envelope.
  expect(getStandardizedDetail(detail)).toBeNull();
  expect(scopedRateConditions(context.rows[0], 'Savings', context).entries).toEqual(original);

  // Project the same clauses into the app's admitted v2 wire types.
  const facts = detail.standardized.facts.filter(fact => fact.kind === 'condition');
  for (const fact of facts) {
    if (fact.canonicalKey !== 'condition.balance') continue;
    const parsed = fact.parsedCondition!;
    parsed.kind = 'balance_range';
    if (parsed.lower) parsed.lower.value = Number(parsed.lower.value);
    if (parsed.upper) parsed.upper.value = Number(parsed.upper.value);
  }
  detail.standardized = {
    ...detail.standardized, facts, documents: [],
    access: { status: 'verify', categories: [], verify: true, structuredConfirmed: false, broadlyAvailable: false },
    filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
  };
  expect(getStandardizedDetail(detail)).toBe(detail.standardized);
  const result = scopedRateConditions(context.rows[0], 'Savings', context);
  expect(result.entries).toEqual(original);
  expect(scopedRateConditionsForRows(context.rows, 'Savings', context)).toEqual([result]);
  expect(await scopedRateConditionsForRowsCooperatively(context.rows, 'Savings', context)).toEqual([result]);
  const balance = facts.find(fact => fact.canonicalKey === 'condition.balance')!;
  balance.provenance!.sourcePointer = original[0].sourcePointer;
  expect(scopedRateConditions(context.rows[0], 'Savings', context).status).toBe('unavailable');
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
