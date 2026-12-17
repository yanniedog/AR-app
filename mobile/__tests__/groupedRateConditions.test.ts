import real from './fixtures/rateConditions/mcca-grouped-2026-12-16.json';
import linked from './fixtures/linked-bonus-2026-12-16-r000002.json';
import { selectedConstraintFixture } from '../testUtils/selectedTargetConstraints';
import { parseConditionPage } from '../src/data/conditionPage';
import type { RateConditionEntry, RateConditions, RateRow, StandardizedProductDetail } from '../src/types';
import {
  rateConditionId, scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively, validRateConditions,
} from '../src/data/rateConditions';
import { getStandardizedDetail } from '../src/data/standardizedProductDetail';
import { scopedFinancialConditionFacts } from '../src/data/scopedFinancialConditionFacts';

jest.mock('expo-crypto', () => ({}));

const unparsed = (entry: RateConditionEntry) => ({ ...entry, conditionStatus: 'unparsed' });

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

test('native page validation is reused only for an immutable occurrence envelope', async () => {
  const fixture = publication();
  const { context, detail, rateConditions } = fixture;
  const parse = (record: RateConditions) =>
    parseConditionPage(JSON.stringify({ products: { item: { rateConditions: record } } })).products.item.rateConditions!;
  const envelope = parse(rateConditions);
  expect(Object.isFrozen(envelope)).toBe(true);
  expect(Object.isFrozen(envelope.entries)).toBe(true);
  expect(Reflect.set(envelope.entries[0], 'text', 'altered')).toBe(false);
  const stringify = jest.spyOn(JSON, 'stringify');
  let reads: number;
  try {
    expect(validRateConditions(envelope)).toBe(true);
    expect(validRateConditions(envelope)).toBe(true);
    reads = stringify.mock.calls.filter(([item]) => item === envelope).length;
  } finally { stringify.mockRestore(); }
  expect(reads).toBe(1);
  detail.rateConditions = envelope;
  const results = await read(fixture);
  expect(results[0].status).toBe('available');
  const shallow = Object.freeze({ ...rateConditions });
  expect(validRateConditions(shallow)).toBe(true);
  shallow.entries[0].id = '0'.repeat(64);
  expect(validRateConditions(shallow)).toBe(false);
  const forged = parse(shallow);
  expect(validRateConditions(forged)).toBe(false);
  const changed = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    yieldControl: async () => { detail.rateConditions = forged; },
  });
  expect(changed!.every(row => row.status === 'unavailable')).toBe(true);
});

test('explicitly unparsed grouped clauses cannot become numeric eligibility bounds', async () => {
  const value = publication();
  const [fact] = value.standardized.facts;
  const text = 'LVR up to 80%.';
  fact.condition = fact.value = text;
  for (const entry of value.rateConditions.entries) entry.text = text;
  const results = await read(value);
  results.forEach((result, i) => {
    const original = value.rateConditions.entries[i];
    const legacy = scopedFinancialConditionFacts({ ...result, entries: [original] });
    expect(legacy.facts[0]?.kind).toBe('published-lvr-range');
    const projected = scopedFinancialConditionFacts(result);
    expect(projected.facts).toEqual([]);
    expect(projected.unresolved).toEqual([expect.objectContaining({
      state: 'source-review-required',
      source: expect.objectContaining({ conditionId: original.id, sourcePointer: original.sourcePointer }),
    })]);
    expect(result.entries).toEqual([{ ...original, conditionStatus: 'unparsed' }]);
  });
});

test('a shared MCCA condition keeps two distinct original occurrence IDs and citations', async () => {
  const value = publication();
  const results = await read(value);
  expect(results).toHaveLength(2);
  expect(results.map(result => result.status)).toEqual(['available', 'available']);
  expect(results.map(result => result.entries)).toEqual(value.rateConditions.entries.map(entry => [unparsed(entry)]));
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
  expect((await read(value))[1].entries).toEqual([unparsed(second)]);
});

test('a tier-only clause cannot attest to a shared rate-level group', async () => {
  const value = publication();
  const second = value.rateConditions.entries[1];
  second.tierSourcePointer = second.rateSourcePointer + '/tiers/0';
  second.sourcePointer = second.tierSourcePointer + '/additionalInfo';
  second.id = rateConditionId(value.rateConditions.sourceSha256, second.sourcePointer);
  expect((await read(value)).map(result => result.status)).toEqual(['available', 'unavailable']);
});

test.each([true, false])('identical tier wording requires its own matching fact, second tier attested = %s', async attested => {
  const value = publication();
  const [first] = value.rateConditions.entries;
  const [original] = value.standardized.facts;
  for (const tier of [0, 1]) {
    const tierSourcePointer = first.rateSourcePointer + '/tiers/' + tier;
    const sourcePointer = tierSourcePointer + '/additionalInfo';
    value.rateConditions.entries.push({
      ...first, tierSourcePointer, sourcePointer, id: rateConditionId(value.rateConditions.sourceSha256, sourcePointer),
    });
    if (tier === 0 || attested) value.standardized.facts.push({
      ...original, id: 'condition-000000000' + tier, scope: { rateFamily: 'lending', rateIndices: [1] },
      provenance: { ...original.provenance, tierSourcePointer, sourcePointer },
    });
  }
  const [one, two] = await read(value);
  expect(one.status).toBe(attested ? 'available' : 'unavailable');
  expect(one.entries).toEqual(attested ? value.rateConditions.entries.filter(entry => entry.rateIndex === 1).map(unparsed) : []);
  expect(two.status).toBe('available');
});

test('a rate-level match cannot mask an additional unclaimed tier with the same wording', async () => {
  const value = publication();
  const [first] = value.rateConditions.entries;
  const tierSourcePointer = first.rateSourcePointer + '/tiers/0';
  const sourcePointer = tierSourcePointer + '/additionalInfo';
  value.rateConditions.entries.push({
    ...first, tierSourcePointer, sourcePointer, id: rateConditionId(value.rateConditions.sourceSha256, sourcePointer),
  });
  expect((await read(value)).map(result => result.status)).toEqual(['unavailable', 'available']);
});

test.each(['group', 'scope'] as const)('a legacy ID cannot expand a shared %s from its first pointer', async variant => {
  const value = publication();
  const [fact] = value.standardized.facts;
  fact.id = value.rateConditions.entries[0].id;
  if (variant === 'scope') delete fact.groupId;
  expect((await read(value)).map(result => result.status)).toEqual(['unavailable', 'unavailable']);
});

test('editing one result never changes another receipt or the original envelope', () => {
  const { context, rateConditions } = publication();
  const [row] = context.rows;
  const [first, second] = scopedRateConditionsForRows([row, row], 'Mortgage', context);
  const original = { ...rateConditions.entries[0] };
  first.entries[0].text += '!';
  expect(second.entries[0]).toEqual(unparsed(original));
  expect(rateConditions.entries[0]).toEqual(original);
  expect(scopedRateConditions(row, 'Mortgage', context).entries[0]).toEqual(unparsed(original));
});

test('a returned bound is independent of its legacy parsed fact', async () => {
  const value = publication();
  const [fact] = value.standardized.facts;
  fact.id = value.rateConditions.entries[0].id;
  delete fact.groupId;
  fact.scope!.rateIndices = [1];
  fact.canonicalKey = 'condition.rate.lvr';
  fact.conditionStatus = 'parsed';
  fact.parsedCondition = { kind: 'lvr_range', unit: 'percent', subject: 'lvr', upper: { value: 80, inclusive: true } };
  const [one] = await read(value);
  one.entries[0].parsedCondition!.upper!.inclusive = false;
  expect(fact.parsedCondition.upper!.inclusive).toBe(true);
});

function standalone() {
  const value = publication();
  const [fact] = value.standardized.facts;
  fact.id = value.rateConditions.entries[0].id;
  delete fact.groupId;
  fact.scope!.rateIndices = [1];
  fact.canonicalKey = 'condition.rate.lvr';
  return value;
}

test.each(['absent', 'bad-id', 'missing', 'oversized', 'null'] as const)(
  'independently cited single-rate facts ignore an optional %s envelope', async fault => {
    const value = standalone();
    const original = { ...value.rateConditions.entries[0] };
    if (fault === 'absent') delete value.detail.rateConditions;
    if (fault === 'bad-id') value.rateConditions.entries[0].id = '0'.repeat(64);
    if (fault === 'missing') Reflect.deleteProperty(value.rateConditions, 'entries');
    if (fault === 'oversized') value.rateConditions.entries = Array(1025).fill(original);
    if (fault === 'null') Reflect.set(value.detail, 'rateConditions', null);
    const [first, second] = await read(value);
    expect(first.entries).toEqual([unparsed(original)]);
    expect(second.status).toBe('unavailable');
  },
);

test('an independent citation still requires the original projection after a pause', async () => {
  const { context, rateConditions, standardized } = standalone();
  rateConditions.entries = [];
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    yieldControl: async () => { standardized.facts[0].condition += '!'; },
  });
  expect(results?.[0].status).toBe('unavailable');
});

test.each(['grouped', 'legacy'] as const)('%s evidence cannot ignore an invalid required envelope', async kind => {
  const value = publication();
  if (kind === 'legacy') delete value.detail.standardized;
  Reflect.deleteProperty(value.rateConditions, 'entries');
  expect((await read(value)).map(result => result.status)).toEqual(['unavailable', 'unavailable']);
});

test.each(['single', 'shared', 'unanchored'] as const)('winner projection requires one original occurrence (%s)', async kind => {
  const value = publication();
  const [fact] = value.standardized.facts;
  // Vary metadata only. The original wording remains the sole display source.
  fact.canonicalKey = 'condition.winner_rate';
  fact.conditionStatus = 'parsed';
  fact.parsedCondition = { kind: 'winner_rate', subject: 'rate_eligibility', unit: 'none' };
  if (kind !== 'shared') fact.scope!.rateIndices = [1];
  if (kind === 'unanchored') delete fact.provenance;
  const [first, second] = await read(value);
  expect(first.entries).toEqual(kind === 'single' ? [value.rateConditions.entries[0]] : []);
  expect(second.status).toBe('unavailable');
});

test.each(['id', 'ordinal', 'replacement'] as const)('legacy lookup rechecks the %s on resume', async fault => {
  const { context, detail, rateConditions } = publication();
  delete detail.standardized;
  let pauses = 0, time = 0;
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    now: () => time += 1_000,
    yieldControl: async () => {
      if (++pauses !== 2) return;
      if (fault === 'id') rateConditions.entries[1].id = '0'.repeat(64);
      if (fault === 'ordinal') rateConditions.entries[1].rateIndex = 1;
      if (fault === 'replacement') rateConditions.entries = rateConditions.entries.slice(0, 1);
    },
  });
  expect(results?.map(result => result.status)).toEqual(['available', 'unavailable']);
});

test.each(['entry', 'fact', 'id', 'malformed', 'source', 'publication'] as const)('a cooperative pause rechecks changed %s data', async fault => {
  const { context, rateConditions, standardized } = publication();
  let pauses = 0, time = 0;
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    now: () => time += 1_000,
    yieldControl: async () => {
      if (++pauses !== 2) return;
      if (fault === 'entry') rateConditions.entries[1].text += '!';
      if (fault === 'fact') standardized.facts[0].condition += '!';
      if (fault === 'id') rateConditions.entries[1].id = '0'.repeat(64);
      if (fault === 'malformed') Reflect.deleteProperty(standardized.facts[0], 'id');
      if (fault === 'source') delete standardized.sourceProvenance!.sourceSha256;
      if (fault === 'publication') context.details.run_date = '2026-12-01';
    },
  });
  expect(results?.map(result => result.status)).toEqual(['available', 'unavailable']);
});

test.each([1, 2])('consistent edits to both records during pause %i cannot become published wording', async at => {
  const { context, rateConditions, standardized } = publication();
  let pauses = 0, time = 0;
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    now: () => time += 1_000,
    yieldControl: async () => {
      if (++pauses !== at) return;
      const replacement = 'LVR up to 80%.';
      standardized.facts[0].condition = standardized.facts[0].value = replacement;
      rateConditions.entries.forEach(entry => { entry.text = replacement; });
    },
  });
  expect(results?.map(result => result.status)).toEqual([at === 1 ? 'unavailable' : 'available', 'unavailable']);
  if (at === 2) expect(results![0].entries[0].text).toBe(real.rateConditions.entries[0].text);
});

test.each(['legacy', 'ordinal', 'context'] as const)('resumed reads reject a changed %s even if valid in isolation', async fault => {
  const { context, detail, rateConditions } = publication();
  delete detail.standardized;
  let pauses = 0, time = 0;
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Mortgage', context, {
    now: () => time += 1_000,
    yieldControl: async () => {
      if (++pauses !== 2) return;
      if (fault === 'legacy') rateConditions.entries[1].text = 'LVR up to 80%.';
      if (fault === 'ordinal') context.rows[1].rate_index = 1;
      if (fault === 'context') {
        const next = publication();
        delete next.detail.standardized;
        next.rateConditions.entries[1].text = 'LVR up to 80%.';
        context.details = next.context.details;
      }
    },
  });
  expect(results?.map(result => result.status)).toEqual(['available', 'unavailable']);
});

test('the second product is protected even before its first read', async () => {
  const products = JSON.parse(JSON.stringify(linked)) as { row: RateRow; detail: { rateConditions: RateConditions } }[];
  const context = selectedConstraintFixture('Savings', products.map(p => p.row), []);
  products.forEach(({ row, detail }) => { context.details.products[row.product_key] = detail; });
  let pauses = 0, time = 0;
  const results = await scopedRateConditionsForRowsCooperatively(context.rows, 'Savings', context, {
    now: () => time += 1_000,
    yieldControl: async () => {
      if (++pauses === 2) products[1].detail.rateConditions.entries[0].text += '!';
    },
  });
  expect(results?.map(result => result.status)).toEqual(['available', 'unavailable']);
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
  expect(result.entries).toEqual(original.map(entry => {
    const projection = facts.find(fact => fact.provenance?.sourcePointer === entry.sourcePointer);
    return projection?.conditionStatus === 'unparsed' ? unparsed(entry) : entry;
  }));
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
