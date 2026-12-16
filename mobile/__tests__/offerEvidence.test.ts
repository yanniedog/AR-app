import { rateConditionFixture } from '../testUtils/rateConditions';
import { getStandardizedDetail } from '../src/data/standardizedProductDetail';
import { rateConditionId } from '../src/data/rateConditions';
import { scopedOfferEvidence } from '../src/data/offerEvidence';
import { buildRateReceipt, rateReceiptShareText } from '../src/data/rateReceipt';
import wire from './fixtures/rateConditions/macquarie-digital-2026-09-15.offers.json';

function fixture() {
  const f = rateConditionFixture();
  const evidence = JSON.parse(JSON.stringify(wire)) as typeof wire;
  Object.assign(f.details.products[f.productKey], { offerEvidence: evidence });
  return { ...f, evidence };
}

test('all eight legacy ordinals select the retained Macquarie source and tier pointers', () => {
  const f = fixture();
  f.rows.forEach((row, i) => {
    const receipt = buildRateReceipt({ row, section: 'TD', evidenceDate: f.core.run_date, rateConditionContext: f });
    expect(receipt.offerEvidence).toEqual({ offer: wire.entries[i], sourceSha256: wire.sourceSha256 });
    expect(rateReceiptShareText(receipt)).not.toContain(wire.sourceSha256);
    expect(receipt.offerEvidence!.offer.rateSourcePointer).toBe('/data/depositRates/' + i);
  });
});

test('the legacy form remains readable without invented evidence', () => {
  const f = rateConditionFixture();
  expect(scopedOfferEvidence(f.rows[0], 'TD', f)).toBeNull();
});

test('cross-edition data, duplicate pointers and malformed scopes fail closed', () => {
  const f = fixture();
  const read = () => scopedOfferEvidence(f.rows[0], 'TD', f);
  expect(scopedOfferEvidence({ ...f.rows[0] }, 'TD', f)).toBeNull();
  expect(scopedOfferEvidence(f.rows[0], 'Savings', f)).toBeNull();
  f.evidence.sourceSha256 = '0'.repeat(64);
  expect(read()).toBeNull();
  f.evidence.sourceSha256 = wire.sourceSha256;
  f.evidence.entries[1].rateSourcePointer = f.evidence.entries[0].rateSourcePointer;
  expect(read()).toBeNull();
  f.evidence.entries[1].rateSourcePointer = wire.entries[1].rateSourcePointer;
  Object.assign(f.evidence.entries[0], { tiers: [null] });
  expect(read()).toBeNull();
});

test('source references must agree with both standardized and legacy disclosures', () => {
  const f = fixture();
  const detail = f.details.products[f.productKey];
  const read = () => scopedOfferEvidence(f.rows[0], 'TD', f);
  delete detail.rateConditions;
  detail.standardized = {
    schemaVersion: 2, identity: { accountClass: 'standard', productId: f.rows[0].product_id, dataset: 'TD' },
    access: { status: 'verify', categories: [], verify: true, structuredConfirmed: false, broadlyAvailable: false },
    links: {}, documents: [], facts: [], filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
    sourceProvenance: { sourceSha256: wire.sourceSha256 },
  };
  expect(getStandardizedDetail(detail)).toBe(detail.standardized);
  expect(read()?.sourceSha256).toBe(wire.sourceSha256);
  for (const sourceProvenance of [{ sourceSha256: '0'.repeat(64) }, { sourceSha256: 'malformed' }, {}]) {
    detail.standardized = { ...detail.standardized, sourceProvenance };
    expect(getStandardizedDetail(detail)).toBe(detail.standardized);
    expect(read()).toBeNull();
  }
});

test('a valid condition ID cannot introduce a tier absent from the original source', () => {
  const f = fixture();
  const read = () => scopedOfferEvidence(f.rows[0], 'TD', f);
  const conditions = f.details.products[f.productKey].rateConditions!;
  const first = conditions.entries[0];
  first.tierSourcePointer = first.rateSourcePointer + '/tiers/1';
  first.sourcePointer = first.tierSourcePointer + '/applicabilityConditions/additionalInfo';
  first.id = rateConditionId(conditions.sourceSha256, first.sourcePointer);
  expect(read()).toBeNull();
});

test('a source pointer assigned to another ordinal cannot also authorize this offer', () => {
  const f = fixture();
  const conditions = f.details.products[f.productKey].rateConditions!;
  conditions.entries = [conditions.entries[0]];
  conditions.entries[0].rateIndex = 2;
  expect(scopedOfferEvidence(f.rows[0], 'TD', f)).toBeNull();
});

test('invalid fields fail closed while blank and zero remain distinct', () => {
  const f = fixture();
  const read = () => scopedOfferEvidence(f.rows[0], 'TD', f);
  const tier = f.evidence.entries[0].tiers[0];
  tier.minimumValue = '';
  tier.maximumValue = '0';
  expect(read()?.offer.tiers[0]).toMatchObject({ minimumValue: '', maximumValue: '0' });
  Object.assign(tier, { invalidFields: ['currency'] });
  expect(read()).toBeNull();
});

test('provider disclosure text has a larger bounded field without widening other values', () => {
  const f = fixture();
  const read = () => scopedOfferEvidence(f.rows[0], 'TD', f);
  const entry = f.evidence.entries[0];
  entry.additionalValue = 'x'.repeat(16_384);
  expect(read()?.offer.additionalValue).toBe(entry.additionalValue);
  entry.additionalValue += 'x';
  expect(read()).toBeNull();
  entry.additionalValue = wire.entries[0].additionalValue;
  entry.applicationFrequency = 'x'.repeat(257);
  expect(read()).toBeNull();
});

test('a different observation date never receives the current source', () => {
  const f = fixture();
  const receipt = buildRateReceipt({ row: f.rows[0], section: 'TD', evidenceDate: '2026-09-14', rateConditionContext: f });
  expect(receipt.offerEvidence).toBeNull();
});
