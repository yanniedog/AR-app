import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import type { CorePayload, Manifest } from '../src/types';
import { evaluateAppHealthDataQuality } from '../src/lib/appHealth/dataQuality';
import { validatePayloadAccounting } from '../src/lib/appHealth/payloadAccounting';
import { registeredProviderCount, type ProviderRegisterCoverage } from '../src/lib/appHealth/registeredProviders';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../src/lib/appHealth/sourceContract';
import { APP_HEALTH_CHECK_CODES, type AppHealthDataSnapshot } from '../src/lib/appHealth/types';

// Original AR-local publication used by Explorer 48959380715.
const dir = join(__dirname, '../__fixtures__/public-2026-12-11');
const bytes = readFileSync(join(dir, 'core.json.gz'));
const manifest: Manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
const core: CorePayload = JSON.parse(gunzipSync(bytes).toString('utf8'));
const snapshot: AppHealthDataSnapshot = { source: 'remote', core, manifest };
const published = validatePayloadAccounting(snapshot);
const coverage: ProviderRegisterCoverage = core.coverage!;
const manifestCounts = manifest.counts;
const checks = evaluateAppHealthDataQuality(snapshot, CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT);

test('December register, product and priced provider populations reconcile through app health', () => {
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(manifest.files.core.sha256);
  expect(manifest.files.core.sha256).toBe('29125221865aa1163f87e22fc701259bb6f2e75b4adbc6b64b03e7be6e156e3f');
  expect(checks.find(c => c.code === APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION)).toMatchObject({
    status: 'pass', metrics: {
      registeredProviders: 306, productProviders: 179, pricedProviders: 151,
      declaredCountMismatches: 0, declaredCountAdjustments: 3,
    },
  });
});

test('v2 partial observations are included in successful attempts', () => {
  expect(checks.find(c => c.code === APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({
    status: 'pass', metrics: {
      providersAttempted: 262, providersSucceeded: 259, providersFailed: 3,
      providersPartial: 4, unaccountedProviders: 0, invalidCounts: false,
    },
  });
});

test('partial successes cannot conceal missing failure evidence', () => {
  const { provider_failures: _groups, failures: _failures, counts, ...rest } = coverage;
  const { providers_failed: _failed, ...remaining } = counts!;
  const incomplete = evaluateAppHealthDataQuality(
    { ...snapshot, core: { ...core, coverage: { ...rest, counts: remaining } } },
    CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
  );
  expect(incomplete.find(c => c.code === APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({
    status: 'warn', metrics: { providersPartial: 4, unaccountedProviders: 3 },
  });
});

test('missing, duplicated or unaccounted observations cannot explain a provider difference', () => {
  const remaining = coverage.provider_observations!.slice(1);
  for (const entries of [remaining, [...remaining, remaining[0]]]) {
    expect(registeredProviderCount({ ...coverage, provider_observations: entries }, manifestCounts, published)).toBeNull();
  }
  const { holder_attempts: _attempts, ...incomplete } = manifestCounts;
  expect(registeredProviderCount(coverage, incomplete, published)).toBeNull();
  expect(registeredProviderCount(coverage, manifestCounts, { ...published, valid: false })).toBeNull();
});

test('a product count cannot stand in for the registered total', () => {
  const counts = { ...manifestCounts, providers: published.providersWithRates + published.providersWithoutRates };
  expect(registeredProviderCount(coverage, counts, published)).toBeNull();
});

test('failure to supply the released register never validates the provider total', () => {
  const { provider_observations: _observations, ...withoutLedger } = coverage;
  expect(registeredProviderCount(withoutLedger, manifestCounts, published)).toBeNull();
  const incomplete = evaluateAppHealthDataQuality(
    { ...snapshot, core: { ...core, coverage: withoutLedger } }, CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
  );
  expect(incomplete.find(c => c.code === APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION)).toMatchObject({
    status: 'fail', metrics: { registeredProviders: null, declaredCountMismatches: 1 },
  });
});
