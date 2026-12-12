import { registeredProviderCount } from '../src/lib/appHealth/registeredProviders';
import release from '../__fixtures__/provider-counts-2026-12-11.json';

// Projection of the checksum-verified publication used by Explorer 48959380715.
// Only aggregate counts, provider IDs, attempt states and availability are retained.
const { coverage, manifestCounts, accounting } = release;
const published = {
  valid: true,
  providersWithRates: accounting.providers_with_published_rates,
  providersWithoutRates: accounting.providers_with_products - accounting.providers_with_published_rates,
  sourceProducts: accounting.source_products,
};

test('registered IDs, brands with products and brands with priced offers remain distinct', () => {
  expect(release.coreSha256).toBe('29125221865aa1163f87e22fc701259bb6f2e75b4adbc6b64b03e7be6e156e3f');
  expect(registeredProviderCount(coverage, manifestCounts, published)).toBe(306);
  expect(accounting.providers_with_products).toBe(179);
  expect(published.providersWithRates).toBe(151);
});

test('missing, duplicated or unaccounted observations cannot explain a provider difference', () => {
  const remaining = coverage.provider_observations.slice(1);
  for (const entries of [remaining, [...remaining, remaining[0]]]) {
    expect(registeredProviderCount({ ...coverage, provider_observations: entries }, manifestCounts, published)).toBeNull();
  }
  const { holder_attempts: _attempts, ...incomplete } = manifestCounts;
  expect(registeredProviderCount(coverage, incomplete, published)).toBeNull();
  expect(registeredProviderCount(coverage, manifestCounts, { ...published, valid: false })).toBeNull();
});

test('a product count cannot stand in for the registered total', () => {
  const counts = { ...manifestCounts, providers: accounting.providers_with_products };
  expect(registeredProviderCount(coverage, counts, published)).toBeNull();
});

test('failure to supply the released register never validates the provider total', () => {
  const { provider_observations: _observations, ...withoutLedger } = coverage;
  expect(registeredProviderCount(withoutLedger, manifestCounts, published)).toBeNull();
});
