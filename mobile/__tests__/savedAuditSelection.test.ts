import fixture from './fixtures/public_rates/resolver-golden-v1.json';
import capturedNab from './fixtures/public_rates/nab-tailored-cdr-20261013.json';
import { catalogue, core } from '../testUtils/publicRateJourney';
import type { PublicProduct, PublicProgramme } from '../src/data/publicRateModel';
import { publicOfferSelectionToken } from '../src/data/publicOfferIdentity';
import { canonicalSavedAuditToken, isVerifiedSavedComparisonSelection } from '../src/lib/savedAuditSelection';

const programme = fixture.cases.find(item => item.name === capturedNab.data.name)!.programme as unknown as PublicProgramme;
const productKey = ['NAB', capturedNab.data.productId, capturedNab.data.productCategory, capturedNab.data.name].join('|');
const product: PublicProduct = {
  productId: programme.productId, productKey, providerId: 'NAB',
  providerName: 'NAB', name: capturedNab.data.name, section: programme.section, aliases: [],
  status: 'current', programmeIds: [programme.programmeId], referenceIds: [], reasonCodes: [],
};
const rows = programme.sourceBindings!.map(({ rateIndex }) => ({
  product_key: productKey, provider: product.providerName, product_name: product.name,
  category: capturedNab.data.productCategory, rate_index: rateIndex,
  rate: capturedNab.data.lendingRates[rateIndex - 1].rate,
}));
const data = core(rows);
const view = catalogue([programme], [product], []);
const tokens = rows.map(row => `${row.rate_index}#${row.product_key}`);
const offer = publicOfferSelectionToken(productKey, programme.offerId);

test('both retained NAB source bounds identify one current public offer, not an exact pair', () => {
  expect(tokens).toHaveLength(2);
  const canonical = tokens.map(token => canonicalSavedAuditToken(data, view, token));
  expect(canonical).toEqual([offer, offer]);
  expect(new Set(canonical).size).toBe(1);
  expect(canonicalSavedAuditToken(data, view, offer)).toBe(offer);
  expect(canonicalSavedAuditToken(data, view, productKey)).toBeNull();
  expect(canonicalSavedAuditToken(data, { ...view, allLoaded: false }, tokens[0])).toBe(tokens[0]);
});

test('only matching exact retries may satisfy Saved comparison action evidence', () => {
  const receipt = { selectionModeBefore: true, selectedBefore: true, selectionToken: tokens[0], resolvedSelectionToken: offer };
  expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', tokens[0], receipt)).toBe(true);
  expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', tokens[1], receipt)).toBe(false);
  expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', tokens[0], { ...receipt, selectedBefore: false })).toBe(false);
  expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', tokens[0], { ...receipt, resolvedSelectionToken: tokens[1] })).toBe(false);
  expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', tokens[0], { ...receipt, resolvedSelectionToken: productKey })).toBe(false);
  expect(isVerifiedSavedComparisonSelection('saved.compare.open', tokens[0], receipt)).toBe(false);
  expect(isVerifiedSavedComparisonSelection('saved.compare.mode', undefined, { selectionModeBefore: true, requestedSelectionMode: false })).toBe(false);
});
