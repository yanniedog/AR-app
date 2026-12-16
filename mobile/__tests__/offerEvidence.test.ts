import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import type { DetailsPayload, StandardizedProductDetail } from '../src/types';
import { rateConditionFixture } from '../testUtils/rateConditions';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { formatRate, toFraction } from '../src/data/format';
import { getStandardizedDetail } from '../src/data/standardizedProductDetail';
import { rateConditionId } from '../src/data/rateConditions';
import { scopedOfferEvidence, type OfferEvidenceV1, type OfferProductDetail } from '../src/data/offerEvidence';
import { buildRateReceipt, rateReceiptShareText } from '../src/data/rateReceipt';
import wire from './fixtures/rateConditions/macquarie-digital-2026-09-15.offers.json';

function fixture(prepare?: (detail: OfferProductDetail, evidence: typeof wire) => void) {
  const f = rateConditionFixture();
  const evidence: typeof wire = JSON.parse(JSON.stringify(wire));
  const detail: OfferProductDetail = { ...f.details.products[f.productKey], offerEvidence: evidence as OfferEvidenceV1 };
  prepare?.(detail, evidence);
  // A new object and digest for the complete candidate. The old, separately
  // verified legacy payload cannot confer integrity on an added envelope.
  const details: DetailsPayload = { ...f.details, products: { [f.productKey]: detail } };
  const sha = createHash('sha256').update(gzipSync(JSON.stringify(details))).digest('hex');
  f.manifest.files.details.sha256 = sha;
  const context = { ...f, details };
  expect(scopedOfferEvidence(f.rows[0], 'TD', context)).toBeNull();
  bindVerifiedDetails(details, sha);
  return { ...context, detail, evidence, read: (i = 0) => scopedOfferEvidence(f.rows[i], 'TD', context) };
}

function standard(detail: OfferProductDetail): StandardizedProductDetail {
  const first = detail.rateConditions!.entries[0];
  const standardized: StandardizedProductDetail = {
    schemaVersion: 2, identity: { accountClass: 'standard', dataset: 'TD' },
    access: { status: 'verify', categories: [], verify: true, structuredConfirmed: false, broadlyAvailable: false },
    links: {}, documents: [], filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
    sourceProvenance: { sourceSha256: wire.sourceSha256 },
    facts: [{
      id: first.id, canonicalKey: 'condition', kind: 'condition', label: first.text, value: first.text,
      valueType: 'text', conditionStatus: 'unparsed', evidenceState: 'observed', labelStatus: 'generic',
      scope: { rateFamily: 'deposit', rateIndices: [1] },
      provenance: { rateSourcePointer: first.rateSourcePointer, tierSourcePointer: first.tierSourcePointer,
        sourcePointer: first.sourcePointer },
    }],
  };
  detail.standardized = standardized;
  return standardized;
}

test('all eight retained offers select the source ordinal without replacing the published rate', () => {
  const f = fixture();
  f.rows.forEach((row, i) => {
    const receipt = buildRateReceipt({ row, section: 'TD', evidenceDate: f.core.run_date, rateConditionContext: f });
    expect(receipt.offerEvidence).toEqual({ offer: wire.entries[i], sourceSha256: wire.sourceSha256 });
    expect(receipt.advertisedRate).toBe(formatRate(row.rate));
    expect(receipt.advertisedRateFraction).toBe(toFraction(row.rate));
    expect(receipt.offerEvidence!.offer.rateSourcePointer).toBe('/data/depositRates/' + i);
    expect(rateReceiptShareText(receipt)).toBe(rateReceiptShareText({ ...receipt, offerEvidence: null }));
  });
});

test('divergent source values are isolated from the advertised and shared receipt', () => {
  const f = fixture((_, evidence) => {
    evidence.entries[0].rate = wire.entries[1].rate;
    evidence.entries[0].tiers[0].minimumValue = wire.entries[7].tiers[0].minimumValue;
  });
  const row = f.rows[0];
  const receipt = buildRateReceipt({ row, section: 'TD', evidenceDate: f.core.run_date, rateConditionContext: f });
  const offer = receipt.offerEvidence!.offer;
  expect(offer.rate).not.toBe(row.rate);
  expect(receipt.advertisedRate).toBe(formatRate(row.rate));
  expect(receipt.advertisedRateFraction).toBe(toFraction(row.rate));
  const text = rateReceiptShareText(receipt);
  const previous = rateConditionFixture();
  const legacy = buildRateReceipt({ row: previous.rows[0], section: 'TD', evidenceDate: previous.core.run_date,
    rateConditionContext: previous });
  expect(text).toBe(rateReceiptShareText(legacy));
  expect(text).toBe(rateReceiptShareText({ ...receipt, offerEvidence: null }));
  for (const token of [wire.sourceSha256, offer.rate, offer.rateSourcePointer, offer.tiers[0].tierSourcePointer]) {
    expect(text).not.toContain(token);
  }
});

test('legacy data, copied rows and different observation dates have no inferred source', () => {
  const legacy = rateConditionFixture();
  expect(scopedOfferEvidence(legacy.rows[0], 'TD', legacy)).toBeNull();
  const f = fixture();
  expect(scopedOfferEvidence({ ...f.rows[0] }, 'TD', f)).toBeNull();
  expect(scopedOfferEvidence(f.rows[0], 'Savings', f)).toBeNull();
  const receipt = buildRateReceipt({ row: f.rows[0], section: 'TD', evidenceDate: '2026-09-14', rateConditionContext: f });
  expect(receipt.offerEvidence).toBeNull();
});

test('mutations before first lookup and after a successful receipt cannot reuse verification', () => {
  const first = fixture();
  first.rows[0].rate = first.rows[1].rate;
  expect(first.read()).toBeNull();
  const f = fixture();
  expect(f.read()).toBeTruthy();
  f.evidence.entries[0].rate = wire.entries[1].rate;
  expect(f.read()).toBeNull();
  f.evidence.entries[0].rate = wire.entries[0].rate;
  expect(f.read()).toBeTruthy();
  f.rows[0].rate = f.rows[1].rate;
  expect(f.read()).toBeNull();
});

test('admitted v2 requires matching source provenance even without legacy conditions', () => {
  for (const sourceProvenance of [{ sourceSha256: wire.sourceSha256 }, { sourceSha256: '0'.repeat(64) },
    { sourceSha256: 'malformed' }, {}]) {
    const f = fixture(detail => {
      standard(detail).sourceProvenance = sourceProvenance;
      delete detail.rateConditions;
    });
    expect(getStandardizedDetail(f.detail)).toBe(f.detail.standardized);
    expect(Boolean(f.read())).toBe(sourceProvenance.sourceSha256 === wire.sourceSha256);
  }
});

test.each([true, false])('standardized ordinal and tier bindings are bidirectional, legacy present %s', legacy => {
  const select = (change: (fact: StandardizedProductDetail['facts'][number]) => void) => fixture(detail => {
    change(standard(detail).facts[0]);
    if (!legacy) delete detail.rateConditions;
  }).read();
  expect(select(() => undefined)).toBeTruthy();
  expect(select(fact => { fact.scope!.rateIndices = [2]; })).toBeNull();
  expect(select(fact => {
    fact.provenance!.rateSourcePointer = wire.entries[1].rateSourcePointer;
    fact.provenance!.tierSourcePointer = wire.entries[1].tiers[0].tierSourcePointer;
    fact.provenance!.sourcePointer = fact.provenance!.tierSourcePointer + '/additionalInfo';
  })).toBeNull();
  expect(select(fact => {
    fact.provenance!.tierSourcePointer = fact.provenance!.rateSourcePointer + '/tiers/1';
    fact.provenance!.sourcePointer = fact.provenance!.tierSourcePointer + '/additionalInfo';
  })).toBeNull();
});

test('an unsupported standardized extension preserves the verified legacy source', () => {
  const f = fixture(detail => {
    Object.assign(standard(detail).access, { categories: [null] });
  });
  expect(getStandardizedDetail(f.detail)).toBeNull();
  expect(f.read()?.sourceSha256).toBe(wire.sourceSha256);
});

test('repeated standardized wording needs an original occurrence on both rates', () => {
  const select = (withProof: boolean) => fixture(detail => {
    standard(detail).facts[0].scope!.rateIndices = [1, 2];
    if (!withProof) delete detail.rateConditions;
  }).read(1);
  expect(select(true)?.offer.rateIndex).toBe(2);
  expect(select(false)).toBeNull();
});

test('legacy disclosures must corroborate each referenced tier and ordinal', () => {
  expect(fixture(detail => {
    const conditions = detail.rateConditions!;
    const first = conditions.entries[0];
    first.tierSourcePointer = first.rateSourcePointer + '/tiers/1';
    first.sourcePointer = first.tierSourcePointer + '/applicabilityConditions/additionalInfo';
    first.id = rateConditionId(conditions.sourceSha256, first.sourcePointer);
  }).read()).toBeNull();
  expect(fixture(detail => {
    const conditions = detail.rateConditions!;
    conditions.entries = [conditions.entries[0]];
    conditions.entries[0].rateIndex = 2;
  }).read()).toBeNull();
  expect(fixture((_, evidence) => { evidence.sourceSha256 = '0'.repeat(64); }).read()).toBeNull();
});

test('the original array is covered exactly once including any skipped source positions', () => {
  const select = (missingAt: number, skipped?: string[]) => fixture((detail, evidence) => {
    delete detail.rateConditions;
    if (skipped) detail.offerEvidence!.invalidRatePointers = skipped;
    evidence.entries.forEach((entry, i) => {
      if (i < missingAt) return;
      entry.rateSourcePointer = '/data/depositRates/' + (i + 1);
      entry.tiers[0].tierSourcePointer = entry.rateSourcePointer + '/tiers/0';
    });
  }).read(missingAt);
  for (const index of [0, 2]) {
    const pointer = '/data/depositRates/' + index;
    expect(select(index)).toBeNull();
    expect(select(index, [pointer])?.offer.rateIndex).toBe(index + 1);
    expect(select(index, [pointer, pointer])).toBeNull();
    expect(select(index, ['/depositRates/' + index])).toBeNull();
    expect(select(index, ['/data/lendingRates/' + index])).toBeNull();
  }
  expect(fixture((_, evidence) => {
    evidence.entries[1].rateSourcePointer = evidence.entries[0].rateSourcePointer;
  }).read()).toBeNull();
});

test('invalid fields fail closed while blank and zero remain distinct', () => {
  const f = fixture((_, evidence) => {
    const tier = evidence.entries[0].tiers[0];
    tier.minimumValue = '';
    tier.maximumValue = '0';
  });
  expect(f.read()?.offer.tiers[0]).toMatchObject({ minimumValue: '', maximumValue: '0' });
  for (const tiers of [null, [null], [{ ...wire.entries[0].tiers[0], invalidFields: ['currency'] }]]) {
    expect(fixture((_, evidence) => { Object.assign(evidence.entries[0], { tiers }); }).read()).toBeNull();
  }
});

test('long provider disclosures stay bounded separately from short fields', () => {
  const select = (length: number, other = 1) => fixture((_, evidence) => {
    evidence.entries[0].additionalValue = 'x'.repeat(length);
    evidence.entries[0].applicationFrequency = 'x'.repeat(other);
  }).read();
  expect(select(16_384)?.offer.additionalValue).toHaveLength(16_384);
  expect(select(16_385)).toBeNull();
  expect(select(1, 257)).toBeNull();
});
