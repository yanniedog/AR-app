import { rateConditionFixture } from '../testUtils/rateConditions';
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
