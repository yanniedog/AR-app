import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { debugLog } from '../src/lib/debugLog';
import { rateConditionId } from '../src/data/rateConditions';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { scopedOfferEvidence, type OfferProductDetail } from '../src/data/offerEvidence';
import type { DetailsPayload } from '../src/types';
import { rateConditionFixture } from '../testUtils/rateConditions';
import original from './fixtures/rateConditions/macquarie-digital-2026-09-15.json';
import explicit from './fixtures/rateConditions/macquarie-digital-2026-09-15.offers.json';
import packed from './fixtures/rateConditions/macquarie-digital-2026-09-15.packed.json';

jest.mock('../src/lib/debugLog', () => ({ debugLog: { warn: jest.fn() } }));

function terms() {
  const values: unknown[] = [];
  const slots = original.data.depositRates.map(row => {
    const item = [{}, row.tiers.map(({ applicabilityConditions }) => ({ applicabilityConditions }))];
    const prior = values.findIndex(old => JSON.stringify(old) === JSON.stringify(item));
    if (prior >= 0) return prior;
    values.push(item);
    return values.length - 1;
  });
  return JSON.parse(JSON.stringify({ schemaVersion: 1, sourceSha256: explicit.sourceSha256, values, slots }));
}

function fixture(evidence: unknown, offerTerms: unknown, extra = {}) {
  const f = rateConditionFixture();
  const detail = { ...f.details.products[f.productKey], offerEvidence: evidence, offerTerms, ...extra } as OfferProductDetail;
  const details: DetailsPayload = { ...f.details, products: { [f.productKey]: detail } };
  const sha = createHash('sha256').update(gzipSync(JSON.stringify(details))).digest('hex');
  f.manifest.files.details.sha256 = sha;
  bindVerifiedDetails(details, sha);
  return (index = 0) => scopedOfferEvidence(f.rows[index], 'TD', { ...f, details });
}

for (const evidence of [explicit, packed]) {
  test(`v${evidence.schemaVersion} reads scoped terms from the original Macquarie tiers and detects later edits`, () => {
    const input = terms();
    const read = fixture(evidence, input);
    for (const [i, row] of original.data.depositRates.entries()) {
      const selected = read(i);
      expect(selected?.offer.rateIndex).toBe(i + 1);
      expect(selected?.offer.tiers.map(t => t.applicabilityConditions)).toStrictEqual(
        row.tiers.map(t => t.applicabilityConditions));
    }
    input.values[0][0].paymentTiming = 'UPFRONT';
    expect(read()).toBeNull();
  });

  test(`v${evidence.schemaVersion} rejects missing, reordered, unbound and malformed scope`, () => {
    const changed = terms();
    changed.values[0][1][0].applicabilityConditions.additionalInfo = 'mismatched tier';
    expect(fixture(evidence, changed)()).toBeNull();
    const good = terms();
    for (const bad of [null, {}, { ...good, sourceSha256: '0'.repeat(64) },
      { ...good, slots: good.slots.slice(1) }, { ...good, slots: [1, ...good.slots.slice(1)] },
      { ...good, values: [...good.values, good.values[0]] }, { ...good, schemaVersion: true },
      { ...good, slots: [false, ...good.slots.slice(1)] }]) {
      expect(fixture(evidence, bad)()).toBeNull();
    }
    for (const pair of [[{}, []], [{ loanPurpose: 0 }, [{}]], [{ rate: '0' }, [{}]],
      [{}, [{ applicabilityConditions: [null] }]], [{}, [{ applicabilityConditions: { unrelated: true } }]]]) {
      expect(fixture(evidence, { ...good, values: [pair, ...good.values.slice(1)] })()).toBeNull();
    }
    expect(fixture(evidence, good, { offerEvidenceStatus: 'retained_source_unavailable' })()).toBeNull();
  });
}


test('an explicitly null v1 sibling occupies its ordinal without invalidating other tier evidence', () => {
  const input = terms();
  const evidence = JSON.parse(JSON.stringify(explicit));
  evidence.entries[1].tiers = null;
  expect(fixture(evidence, input)()).toBeNull();
  const slots = explicit.entries.map((_, i) => i);
  const values = input.slots.map((slot: number) => input.values[slot]);
  values[1] = [{}, null];
  const scoped = { ...input, slots, values };
  expect(fixture(explicit, scoped)()).toBeNull();
  expect(fixture(packed, scoped)()).toBeNull();
  const read = fixture(evidence, scoped);
  expect(read()?.offer.rateIndex).toBe(1);
  expect(read(1)).toBeNull();
  expect(read(2)?.offer.rateIndex).toBe(3);
});

test('a lending disclosure at the same ordinal cannot invalidate the selected deposit', () => {
  const f = rateConditionFixture();
  const disclosures = f.details.products[f.productKey].rateConditions!;
  const rateSourcePointer = '/data/lendingRates/0';
  const sourcePointer = rateSourcePointer + '/applicabilityConditions/additionalInfo';
  const other = { rateFamily: 'lending', rateIndex: 1, rateSourcePointer, sourcePointer,
    text: disclosures.entries[0].text, id: rateConditionId(disclosures.sourceSha256, sourcePointer) };
  const rateConditions = { ...disclosures, entries: [...disclosures.entries, other] };
  expect(fixture(explicit, terms(), { rateConditions })()?.offer.rateFamily).toBe('deposit');
});

test('an invalid v1 terms mapping emits one bounded warning per edition', () => {
  const warn = jest.mocked(debugLog.warn);
  warn.mockClear();
  const read = fixture(explicit, { ...terms(), slots: [] });
  expect(read()).toBeNull();
  expect(read(1)).toBeNull();
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledWith('offer-evidence', 'Rejected explicit source terms during validation.');
});
