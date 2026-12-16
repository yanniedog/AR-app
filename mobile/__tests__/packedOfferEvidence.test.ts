import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import type { DetailsPayload } from '../src/types';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { scopedOfferEvidence, type OfferProductDetail } from '../src/data/offerEvidence';
import { unpackSelectedOffer, type PackedOfferEvidence } from '../src/data/packedOfferEvidence';
import { rateConditionFixture } from '../testUtils/rateConditions';
import original from './fixtures/rateConditions/macquarie-digital-2026-09-15.offers.json';
import packed from './fixtures/rateConditions/macquarie-digital-2026-09-15.packed.json';

function fixture(prepare?: (input: Record<string, unknown>) => void) {
  const f = rateConditionFixture();
  const evidence = JSON.parse(JSON.stringify(packed)) as PackedOfferEvidence;
  prepare?.(evidence);
  const detail: OfferProductDetail = { ...f.details.products[f.productKey], offerEvidence: evidence };
  const details: DetailsPayload = { ...f.details, products: { [f.productKey]: detail } };
  const sha = createHash('sha256').update(gzipSync(JSON.stringify(details))).digest('hex');
  f.manifest.files.details.sha256 = sha;
  const context = { ...f, details };
  const read = (i = 0) => scopedOfferEvidence(f.rows[i], 'TD', context);
  expect(read()).toBeNull();
  bindVerifiedDetails(details, sha);
  return { read, evidence };
}

test('all original ordinals, amounts, source pointers and tier references match the full encoding', () => {
  const f = fixture();
  original.entries.forEach((offer, i) => {
    expect(f.read(i)).toStrictEqual({ sourceSha256: original.sourceSha256, offer });
  });
  f.evidence.entries.reverse();
  expect(f.read()).toBeNull();
});

test('a different source, rate family, or mixed index contract cannot claim the disclosure', () => {
  for (const delta of [
    { sourceSha256: 'e'.repeat(64) }, { schemaVersion: 3 }, { path: '/data/lendingRates' },
    { path: '/depositRates' }, { path: '/data/depositRates/0' }, { invalidRatePointers: [] },
    { entries: [...packed.entries, null] },
  ]) expect(fixture(e => Object.assign(e, delta)).read()).toBeNull();
});

test('column masks require an exact count, known bits and original scalar types', () => {
  const [, tiers] = packed.entries[0];
  for (const rate of [[1], [1, 0], [1, ''], [1, '0', ''], [1, false], [1, '0'.repeat(257)],
    [-1], [1.1, '0'], ['1', '0'], [513, '0'], [2 ** 32 + 1, '0'], [0], null]) {
    expect(fixture(e => { e.entries = [[rate, tiers], ...packed.entries.slice(1)]; }).read()).toBeNull();
  }
  for (const bands of [null, [null], [[32]], [[1, {}]], [[2]], [[0, '']], Array(2049).fill([0])]) {
    expect(fixture(e => { e.entries = [[packed.entries[0][0], bands], ...packed.entries.slice(1)]; }).read()).toBeNull();
  }
});

test('preserve nulls, blank strings, exact zero, all currencies and multiple bands', () => {
  const input = {
    ...packed, path: '/lendingRates', entries: [
      [[511, '0', null, 'USD', 'PERIODIC', 'P1M', 'P1D', '', null, 'FIXED'],
        [[31, '0', '', 'USD', 'DOLLAR', 'WHOLE_BALANCE'], [5, null, 'AUD'], [0]]],
    ],
  };
  expect(unpackSelectedOffer(input, 1, 'lending')).toStrictEqual({
    rateFamily: 'lending', rateIndex: 1, rateSourcePointer: '/lendingRates/0',
    rate: '0', comparisonRate: null, currency: 'USD', applicationType: 'PERIODIC',
    applicationFrequency: 'P1M', calculationFrequency: 'P1D', additionalValue: '',
    depositRateType: null, lendingRateType: 'FIXED',
    tiers: [
      { tierSourcePointer: '/lendingRates/0/tiers/0', minimumValue: '0', maximumValue: '',
        currency: 'USD', unitOfMeasure: 'DOLLAR', rateApplicationMethod: 'WHOLE_BALANCE' },
      { tierSourcePointer: '/lendingRates/0/tiers/1', minimumValue: null, currency: 'AUD' },
      { tierSourcePointer: '/lendingRates/0/tiers/2' },
    ],
  });
  for (const index of [0, 1.5, 2]) expect(unpackSelectedOffer(input, index, 'lending')).toBeNull();
  expect(unpackSelectedOffer({ ...input, entries: Array(2049).fill(input.entries[0]) }, 1, 'lending')).toBeNull();
});
