import type { CorePayload, Manifest, RateRow } from '../src/types';
import { selectedOfferIdentityIds } from '../src/data/exactRateMove';

const row: RateRow = {
  provider: 'Example Bank',
  product_key: 'example|saver',
  product_id: 'saver',
  product_name: 'Example Saver',
  rate: '0.0639',
  rate_index: 2,
  exact_alert_eligible: true,
};

const cloned: RateRow = { ...row };

const emptyRibbon = {
  counts: { rates: 1, products: 1, providers: 1 },
  range: { min: 0.0639, max: 0.0639, mean: 0.0639, median: 0.0639 },
  providers: [],
};

const core: CorePayload = {
  schema_version: 1,
  run_date: '2026-12-05',
  sections: {
    Mortgage: { rates: [], ribbon: { ...emptyRibbon, counts: { rates: 0, products: 0, providers: 0 } } },
    Savings: { rates: [row], ribbon: emptyRibbon },
    TD: { rates: [], ribbon: { ...emptyRibbon, counts: { rates: 0, products: 0, providers: 0 } } },
  },
  brands: {},
  rba: [],
};

const coreSha = 'a'.repeat(64);
const manifest = {
  tag: 'app-payload-2026-12-05-r000001',
  files: { core: { sha256: coreSha } },
} as Manifest;

// Independent of rateEvidenceId so a malformed helper cannot pass by circular compare.
const structured = JSON.stringify([
  'rate-evidence',
  'app-payload-2026-12-05-r000001',
  coreSha,
  'Savings',
  'example|saver',
  2,
]);

test('exact-rate hero keeps selected-offer-rate and structured parent when price-match fails', () => {
  const ids = selectedOfferIdentityIds({
    exactRateRequested: true,
    requestedRateIndex: 2,
    row,
    section: 'Savings',
    manifest,
    core,
    // Cloned row is not the WeakSet member, so matchesPublishedRate is false.
    sourceRow: cloned,
    displayedForMatch: '6.39%',
  });
  expect(ids.heroId).toBe('selected-offer-rate');
  expect(ids.structuredParentId).toBe(structured);
});

test('exact-rate structured parent remains when comparison figure is shown', () => {
  const ids = selectedOfferIdentityIds({
    exactRateRequested: true,
    requestedRateIndex: 2,
    row,
    section: 'Savings',
    manifest,
    core,
    sourceRow: row,
    displayedForMatch: '6.69%',
  });
  expect(ids.heroId).toBe('selected-offer-rate');
  expect(ids.structuredParentId).toBe(structured);
});

test('non-exact heroes only expose structured id when the published price matches', () => {
  const matched = selectedOfferIdentityIds({
    exactRateRequested: false,
    requestedRateIndex: undefined,
    row,
    section: 'Savings',
    manifest,
    core,
    sourceRow: row,
    displayedForMatch: row.rate,
  });
  expect(matched).toEqual({ heroId: structured, structuredParentId: undefined });

  const unmatched = selectedOfferIdentityIds({
    exactRateRequested: false,
    requestedRateIndex: undefined,
    row,
    section: 'Savings',
    manifest,
    core,
    sourceRow: cloned,
    displayedForMatch: row.rate,
  });
  expect(unmatched).toEqual({ heroId: undefined, structuredParentId: undefined });
});
