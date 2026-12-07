import {
  FIXTURE_NOW_MS,
  makeHealthyDataFixture,
} from '../__fixtures__/appHealth';
import {
  loadSampleDetails,
  sampleCore,
  sampleCoreIntegrity,
  sampleManifest,
} from '../src/data/sample';
import { evaluateAppHealthDataQuality } from '../src/lib/appHealth/dataQuality';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../src/lib/appHealth/sourceContract';
import { APP_HEALTH_CHECK_CODES, type AppHealthCheck } from '../src/lib/appHealth/types';
import retainedNegativeRates from '../__fixtures__/cdr-negative-rates.json';

function byCode(checks: readonly AppHealthCheck[], code: AppHealthCheck['code']): AppHealthCheck {
  const found = checks.find((check) => check.code === code);
  if (!found) throw new Error(`Missing check: ${code}`);
  return found;
}

describe('app-health v1 source contract', () => {
  it('preserves the shipping public AR-local endpoints', () => {
    expect(CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.repo).toBe('yanniedog/AR-local');
    expect(CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.rollingTag).toBe('app-payload-latest');
    expect(CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.manifestUrl).toBe(
      'https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json',
    );
    expect(CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.datesIndexUrl).toBe(
      'https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json',
    );
  });
});

describe('app-health data quality', () => {
  it('identifies the optional asset not observed without inventing a loaded result', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.assets!.rba_calendar = { state: 'not-requested' };
    const result = byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS), APP_HEALTH_CHECK_CODES.ASSET_AVAILABILITY);
    expect(result).toMatchObject({ status: 'pass', metrics: { optionalNotObserved: 1, rba_calendarState: 'not-requested', requiredUnavailable: 0 } });
  });
  it.each(['1e308', '0x10', ' '])('rejects malformed published rate %j', rate => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.sections.Savings.rates[0].rate = rate;
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS), APP_HEALTH_CHECK_CODES.RATE_VALUES).status).toBe('fail');
  });

  it.each(retainedNegativeRates.observations)(
    'accepts retained CommBank foreign currency rates from $source',
    ({ records }) => {
      const { snapshot, contract } = makeHealthyDataFixture();
      snapshot.core!.sections.Savings.rates = records;
      expect(records.every((row) => Number(row.rate) < 0)).toBe(true);
      expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
        APP_HEALTH_CHECK_CODES.RATE_VALUES)).toMatchObject({
        status: 'pass', metrics: { invalidHeadlineRates: 0, invalidOptionalRates: 0 },
      });
    },
  );

  it.each(['-1.234567', '-0.056', '0', '1', '23.456'])(
    'accepts the CDR common-field-types RateString example %s',
    (rate) => {
      const { snapshot, contract } = makeHealthyDataFixture();
      Object.assign(snapshot.core!.sections.Savings.rates[0], {
        rate, ongoing_rate: rate, comparison_rate: rate,
      });
      expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
        APP_HEALTH_CHECK_CODES.RATE_VALUES)).toMatchObject({
        status: 'pass', metrics: { invalidHeadlineRates: 0, invalidOptionalRates: 0 },
      });
    },
  );

  it.each(['not-a-number', 'NaN', 'Infinity', '-Infinity', '1,000', '0.05%'])(
    'retains integrity failures for malformed or non-finite rates: %s',
    (rate) => {
      const { snapshot, contract } = makeHealthyDataFixture();
      Object.assign(snapshot.core!.sections.Savings.rates[0], {
        rate, ongoing_rate: rate, comparison_rate: rate,
      });
      expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
        APP_HEALTH_CHECK_CODES.RATE_VALUES)).toMatchObject({
        status: 'fail', metrics: { invalidHeadlineRates: 1, invalidOptionalRates: 2 },
      });
    },
  );

  it('passes a coherent, complete, fresh v1 publication', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(checks).toHaveLength(17);
    expect(checks.filter(check => check.code !== APP_HEALTH_CHECK_CODES.CATALOGUE_COVERAGE && check.code !== APP_HEALTH_CHECK_CODES.BANK_RESPONSE_COVERAGE)
      .every((check) => check.status === 'pass')).toBe(true);
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.CATALOGUE_COVERAGE).status).toBe('unavailable');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.BANK_RESPONSE_COVERAGE).status).toBe('unavailable');
  });

  it('does not infer product identity coverage from equal detail counts', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    delete snapshot.details!.matchedProductCount;
    delete snapshot.details!.orphanProductCount;
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS)).toMatchObject({ status: 'unavailable',
      metrics: { matchedProducts: null, coveragePercent: null } });
  });

  it('records accounted producer partials without treating them as an app defect', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.coverage!.providers_attempted = 116;
    snapshot.core!.coverage!.providers_succeeded = 116;
    snapshot.core!.coverage!.counts = { providers_failed: 0, providers_partial: 7 };
    snapshot.core!.coverage!.provider_failures = [];
    snapshot.core!.coverage!.limitations = [];
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({
      status: 'pass',
      metrics: { providersAttempted: 116, providersSucceeded: 116, providersFailed: 0, providersPartial: 7, unaccountedProviders: 0 },
    });
  });

  it('treats reconciled disclosed producer failures and limitations as pass', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.coverage!.providers_attempted = 115;
    snapshot.core!.coverage!.providers_succeeded = 105;
    snapshot.core!.coverage!.counts = { providers_failed: 2, providers_partial: 8 };
    snapshot.core!.coverage!.provider_failures = [{ provider: 'withheld-from-public-report' }];
    snapshot.core!.coverage!.limitations = ['upstream endpoint failed'];
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({
      status: 'pass',
      metrics: {
        providersAttempted: 115,
        providersSucceeded: 105,
        providersFailed: 2,
        providersPartial: 8,
        unaccountedProviders: 0,
        limitations: 1,
      },
    });
  });

  it('does not pass when attempted providers have no recorded outcome', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.coverage!.providers_attempted = 4;
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({ status: 'warn', metrics: { unaccountedProviders: 1 } });
  });

  it('rejects provider totals where succeeded plus failed exceed attempted despite partials', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.coverage!.providers_attempted = 10;
    snapshot.core!.coverage!.providers_succeeded = 10;
    snapshot.core!.coverage!.counts = { providers_failed: 1, providers_partial: 1 };
    snapshot.core!.coverage!.provider_failures = [{ provider: 'withheld-from-public-report' }];
    expect(byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({ status: 'fail', metrics: { invalidCounts: true } });
  });

  it('rejects a core payload schema that the app contract does not support', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    Object.assign(snapshot.core!, { schema_version: 99 });

    expect(
      byCode(
        evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
        APP_HEALTH_CHECK_CODES.CORE_SCHEMA,
      ),
    ).toMatchObject({
      status: 'fail',
      metrics: { schemaVersion: 99, schemaSupported: false },
    });
  });

  it('surfaces independent integrity, completeness, and freshness failures', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    if (!snapshot.core || !snapshot.manifest || !snapshot.details) throw new Error('fixture');
    snapshot.core.sections.Savings.rates[0].rate = 'not-a-number';
    snapshot.core.sections.TD.rates[0].taxonomy_path = 'SAVINGS.WRONG';
    snapshot.details.runDate = '2026-08-31';
    snapshot.manifest.schedule.next_due_utc = '2026-08-01T00:00:00.000Z';
    snapshot.core.coverage!.providers_succeeded = 1;
    snapshot.core.coverage!.counts!.providers_failed = 1;
    snapshot.core.coverage!.provider_failures = [{ provider: 'withheld-from-public-report' }];
    snapshot.quarantine = {
      rowsByReason: { wrong_section: 2 },
      bankHistoryPairs: 1,
    };

    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.RATE_VALUES).status).toBe('fail');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.TAXONOMY_ROOTS).status).toBe('warn');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.RUN_IDENTITY).status).toBe('fail');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS).status).toBe('fail');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.FRESHNESS).status).toBe('fail');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.COVERAGE).status).toBe('warn');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.QUARANTINE).status).toBe('warn');
  });

  it('rejects ambiguous multi-tier product identities', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const savings = snapshot.core!.sections.Savings.rates[0];
    delete savings.rate_index;
    snapshot.core!.sections.Savings.rates.push({ ...savings, rate: '0.052' });

    const result = byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.EXACT_TIER_IDENTITIES,
    );

    expect(result.status).toBe('fail');
    expect(result.metrics.ambiguousMultiTierProducts).toBe(1);
  });

  it('does not treat sample or missing optional evidence as live health', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.source = 'sample';
    snapshot.manifest = null;
    snapshot.assets = undefined;
    snapshot.details = null;

    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.SOURCE_STATE).status).toBe('warn');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.MANIFEST_CONTRACT).status).toBe('unavailable');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.ASSET_AVAILABILITY).status).toBe('fail');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS).status).toBe('unavailable');
  });

  it('detects manifest count drift and assets from a different run', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.manifest!.counts.rates = 999;
    snapshot.assets!.bank_history!.runDate = '2026-08-31';

    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION)).toMatchObject({
      status: 'fail',
      metrics: { declaredCountMismatches: 1 },
    });
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.ASSET_AVAILABILITY)).toMatchObject({
      status: 'fail',
      metrics: { mismatchedRunDates: 1 },
    });
  });

  it('distinguishes a valid publication ahead of a lagging dates index', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.datesIndex = { dates: ['2026-08-31'], latestRunDate: '2026-08-31' };

    expect(byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.RUN_IDENTITY,
    )).toMatchObject({
      status: 'warn',
      metrics: { mismatches: 0, indexLag: true },
    });
  });

  it('fails when the dates index is ahead of the loaded publication', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.datesIndex = { dates: ['2026-09-02'], latestRunDate: '2026-09-02' };

    expect(byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.RUN_IDENTITY,
    )).toMatchObject({
      status: 'fail',
      metrics: { mismatches: 1, indexLag: false },
    });
  });

  it('does not use a quarantined row as a generic excuse for unrelated count gaps', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.manifest!.counts.rates += 1;
    snapshot.manifest!.counts.products += 1;
    snapshot.manifest!.counts.providers = 4;
    snapshot.quarantine = {
      rowsByReason: { invalid_row: 1 },
      bankHistoryPairs: 0,
      countImpacts: { rates: 1, products: 1, providers: 0 },
    };

    expect(byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION,
    )).toMatchObject({
      status: 'fail',
      metrics: {
        declaredCountAdjustments: 2,
        declaredCountMismatches: 1,
        quarantineImpactsAvailable: true,
        quarantineRateImpact: 1,
        quarantineProductImpact: 1,
        quarantineProviderImpact: 0,
      },
    });
  });

  it('reconciles non-additive count changes using exact quarantine impacts', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.manifest!.counts.rates += 1;
    snapshot.manifest!.counts.products += 1;
    snapshot.manifest!.counts.providers = 4;
    snapshot.quarantine = {
      rowsByReason: { invalid_row: 1 },
      bankHistoryPairs: 0,
      countImpacts: { rates: 1, products: 1, providers: 1 },
    };

    expect(byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION,
    )).toMatchObject({
      status: 'pass',
      metrics: { declaredCountAdjustments: 3, declaredCountMismatches: 0 },
    });
  });

  it('rejects section ribbon counts that under-report loaded rows and sets', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const counts = snapshot.core!.sections.Savings.ribbon!.counts!;
    counts.rates -= 1;
    counts.products -= 1;
    counts.providers -= 1;

    expect(byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION,
    )).toMatchObject({ status: 'fail', metrics: { invalidSections: 1 } });
  });

  it('does not fabricate live-source evidence when acquisition is unavailable', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.source = 'unavailable';
    snapshot.core = null;
    snapshot.manifest = null;

    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.SOURCE_STATE)).toMatchObject({
      status: 'fail',
      metrics: { source: 'unavailable', coreAvailable: false },
    });
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.MANIFEST_CONTRACT).status).toBe('unavailable');
  });

  it('treats missing coverage totals as unavailable and rejects impossible run dates', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    snapshot.core!.coverage = { provider_failures: [], counts: { providers_failed: 0 } };
    snapshot.core!.run_date = '2026-02-31';
    snapshot.manifest!.run_date = '2026-02-31';

    const checks = evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS);

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.COVERAGE)).toMatchObject({
      status: 'unavailable',
      metrics: { coverageAvailable: true, totalsAvailable: false },
    });
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.MANIFEST_CONTRACT)).toMatchObject({
      status: 'fail',
      metrics: { validRunDate: false },
    });
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.RUN_IDENTITY)).toMatchObject({
      status: 'fail',
      metrics: { validCoreRunDate: false },
    });
  });

  it('audits the shipping bundled sample without treating bundled URLs as live hosts', () => {
    const details = loadSampleDetails();
    const productKeys = new Set(
      Object.values(sampleCore.sections).flatMap((section) =>
        section.rates.map((row) => row.product_key),
      ),
    );
    const detailKeys = new Set(Object.keys(details.products));
    const matchedProductCount = [...productKeys].filter((key) => detailKeys.has(key)).length;
    const checks = evaluateAppHealthDataQuality(
      {
        source: 'sample',
        core: sampleCore,
        manifest: sampleManifest,
        details: {
          runDate: details.run_date,
          productCount: detailKeys.size,
          matchedProductCount,
          orphanProductCount: [...detailKeys].filter((key) => !productKeys.has(key)).length,
        },
        assets: {
          core: { state: 'ready', runDate: sampleCore.run_date, itemCount: productKeys.size },
          details: { state: 'ready', runDate: details.run_date, itemCount: detailKeys.size },
        },
        quarantine: {
          rowsByReason: sampleCoreIntegrity.quarantines.rowsByReason,
          bankHistoryPairs: sampleCoreIntegrity.quarantines.bankHistoryPairs.size,
          countImpacts: sampleCoreIntegrity.quarantines.countImpacts,
        },
      },
      CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
      Date.parse(sampleManifest.generated_at),
    );

    expect(byCode(checks, APP_HEALTH_CHECK_CODES.SOURCE_STATE).status).toBe('warn');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.MANIFEST_CONTRACT).status).toBe('pass');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.ASSET_DESCRIPTORS).status).toBe('pass');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.REQUIRED_SECTIONS).status).toBe('pass');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.RATE_VALUES).status).toBe('pass');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.EXACT_TIER_IDENTITIES).status).toBe('pass');
    expect(byCode(checks, APP_HEALTH_CHECK_CODES.TAXONOMY_ROOTS)).toMatchObject({
      status: 'warn',
      metrics: { wrongRoot: 1 },
    });
    const sampleDetails = byCode(checks, APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS);
    expect(sampleDetails.status).toBe('warn');
    expect(Number(sampleDetails.metrics.orphanProducts)).toBeGreaterThan(0);
    expect(sampleDetails.summary).toBe(
      'The details asset contains records that are not present in the active core snapshot.',
    );
    const sampleRibbon = byCode(checks, APP_HEALTH_CHECK_CODES.RIBBON_RECONCILIATION);
    expect(sampleRibbon).toMatchObject({
      status: 'pass',
      metrics: {
        declaredCountMismatches: 0,
        declaredCountAdjustments: 3,
        quarantineImpactsAvailable: true,
        quarantineRateImpact: 3,
        quarantineProductImpact: 3,
        quarantineProviderImpact: 1,
      },
    });
  });

  it('passes details-completeness when product detail records have complete internal fields', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const mortgageKey = snapshot.core!.sections.Mortgage.rates[0].product_key;
    const savingsKey = snapshot.core!.sections.Savings.rates[0].product_key;
    const tdKey = snapshot.core!.sections.TD.rates[0].product_key;
    const baseDetail = {
      description: 'Complete product description',
      last_updated: '2026-09-01T00:00:00Z',
      fees: [{ name: 'Annual fee', label: 'PERIODIC', amountStatus: 'fixed' as const, amount: '0' }],
      features: [{ label: 'OFFSET' }],
      eligibility: [{ label: 'RESIDENCY_STATUS', value: 'Australian resident' }],
      links: { overview: 'https://example.com/overview' },
      sourceDocuments: [{ url: 'https://example.com/doc', sourcePath: 'doc.json', relation: 'overview' }],
      rateConditions: {
        schemaVersion: 1 as const,
        sourceSha256: 'a'.repeat(64),
        entries: [{ id: 'rc-1', rateFamily: 'lending' as const, rateIndex: 0, rateSourcePointer: '/0', sourcePointer: '/0', text: 'Standard' }],
      },
    };
    snapshot.details!.products = {
      [mortgageKey]: {
        ...baseDetail,
        constraints: [{ label: 'MAX_LVR', value: '80' }],
        facts: [{ id: 'f-1', kind: 'constraint', canonicalKey: 'MAX_LVR', value: 80 }],
      },
      [savingsKey]: {
        ...baseDetail,
        constraints: [{ label: 'MIN_BALANCE', value: '0' }],
        facts: [{ id: 'f-2', kind: 'constraint', canonicalKey: 'MIN_BALANCE', value: 0 }],
      },
      [tdKey]: {
        ...baseDetail,
        constraints: [{ label: 'MIN_BALANCE', value: '1000' }],
        facts: [{ id: 'f-3', kind: 'constraint', canonicalKey: 'MIN_BALANCE', value: 1000 }],
      },
    };

    snapshot.manifest = { ...snapshot.manifest!, product_evidence_v1: { schema: 'ar-product-evidence-reference-v1' }, product_response_evidence_v1: { schema: 'ar-product-response-evidence-reference-v1' },
      files: { ...snapshot.manifest!.files, terms_index: { sha256: 'a'.repeat(64) } } } as never;
    const detailsCheck = byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS,
    );
    expect(detailsCheck.status).toBe('pass');
    expect(detailsCheck.metrics).toMatchObject({
      internalDetailsAudited: true,
      auditedDetailProducts: 3,
      missingDescriptionProducts: 0,
      descriptionCoveragePercent: 100,
      missingFeesProducts: 0,
      unpublishedFeeCount: 0,
      productsWithUnpublishedFees: 0,
      missingFeaturesProducts: 0,
      missingEligibilityProducts: 0,
      missingConstraintsProducts: 0,
      mortgageDetailProducts: 1,
      missingMortgageLvrProducts: 0,
      mortgageLvrCoveragePercent: 100,
      depositDetailProducts: 2,
      missingDepositBalanceProducts: 0,
      depositBalanceCoveragePercent: 100,
      missingFactsProducts: 0,
      missingRateConditionsProducts: 0,
      missingLinksProducts: 0,
      missingSourceDocumentsProducts: 0,
      missingLastUpdatedProducts: 0,
    });
  });

  it('a removed source duplicate alone does not change the details completeness status', () => {
    const statusWith = (eligibility: object[]) => {
      const { snapshot, contract } = makeHealthyDataFixture();
      const key = snapshot.core!.sections.Mortgage.rates[0].product_key;
      snapshot.details!.products = {
        [key]: { description: 'Loan', last_updated: '2026-01-01', links: { overview: 'https://example.com/o' },
          fees: [{ label: 'UPFRONT', name: 'Establishment Fee', value: '100' }], eligibility,
          features: [{ label: 'OFFSET' }], constraints: [{ label: 'MAX_LVR', value: '80' }],
          facts: [{ id: 'f-1', kind: 'feature', canonicalKey: 'feature.offset', sourceType: 'OFFSET' }],
          rateConditions: { entries: [{}] }, sourceDocuments: [{ url: 'https://example.com/d' }] },
      } as never;
      return byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS), APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS);
    };
    const entry = { label: 'NATURAL_PERSON' };
    const without = statusWith([entry]), withDuplicate = statusWith([entry, { ...entry }]);
    expect(withDuplicate.metrics.sourceDuplicateItemsRemoved).toBe(1);
    expect(without.metrics.sourceDuplicateItemsRemoved).toBe(0);
    expect(without.status).toBe('pass');
    expect(withDuplicate.status).toBe(without.status);
  });

  it('records rendered gaps and counts removed source duplicates separately', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const key = snapshot.core!.sections.Mortgage.rates[0].product_key;
    snapshot.details!.products = {
      [key]: {
        description: 'Loan', last_updated: '2026-01-01', links: { overview: 'https://example.com/o' },
        fees: [{ label: 'EVENT', name: 'Service fee', value: '40' }, { label: 'EVENT', name: 'Service fee', value: '40' }],
        eligibility: [{ label: 'RESIDENCY_STATUS', value: 'Martian' }, { label: 'NATURAL_PERSON' }],
        features: [{ label: 'OFFSET' }], constraints: [{ label: 'MAX_LVR', value: '80' }],
        facts: [{ id: 'f-1', kind: 'feature', canonicalKey: 'OFFSET', sourceType: 'OFFSET' }],
      },
    } as never;
    const metrics = byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS).metrics;
    expect(metrics).toMatchObject({
      renderedGapsAudited: true, sourceDuplicateItemsRemoved: 1, renderedUnknownEligibilityValues: 1,
      renderedUnknownFeeValues: 0, renderedRawCodeLabels: 0, companionChannelsExpected: 3, companionChannelsAbsent: 3,
    });
    expect(metrics.renderedSuppressedFeeNames).toBe(1);
    expect(metrics.feeListsWithoutUpfrontFee).toBe(1);
  });

  it('breaks unknown values down by CDR code without publishing bank wording', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const key = snapshot.core!.sections.Mortgage.rates[0].product_key;
    snapshot.details!.products = {
      [key]: {
        description: 'Loan', last_updated: '2026-01-01', links: { overview: 'https://example.com/o' },
        fees: [{ label: 'EVENT', name: 'Unreviewed courier charge' }, { label: 'EVENT', name: 'Another unreviewed charge' }],
        eligibility: [{ label: 'OTHER', info: 'Members of the Example Club only' }, { label: 'OTHER' }, { label: 'free text code', value: 'x' }, { label: 'BANK_SPECIAL_OFFER', value: 'y' }],
        facts: [{ id: 'n-1', kind: 'eligibility', canonicalKey: 'eligibility.other', sourceType: 'OTHER', evidenceState: 'unknown' }],
      },
    } as never;
    const metrics = byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS).metrics;
    expect(metrics.renderedUnknownSourceAbsent).toBe(1);
    expect(metrics.renderedSuppressedFeeNamesDistinct).toBe(2);
    const breakdown = JSON.parse(String(metrics.renderedUnknownByCode)) as [string, number, number, number][];
    expect(breakdown).toEqual(expect.arrayContaining([['Eligibility:OTHER', 2, 0, 1], ['Eligibility:NONSTANDARD', 2, 2, 0], ['Fees:EVENT', 2, 0, 0], ['Facts:OTHER', 1, 0, 0]]));
    expect(String(metrics.renderedUnknownByCode)).not.toMatch(/Example Club|courier|free text|BANK_SPECIAL_OFFER/);
  });

  it('counts unverified conditions that appear only in normalized facts', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const key = snapshot.core!.sections.Mortgage.rates[0].product_key;
    snapshot.details!.products = {
      [key]: {
        description: 'Loan', last_updated: '2026-01-01', links: { overview: 'https://example.com/o' },
        facts: [{ id: 'f-2', kind: 'feature', canonicalKey: 'feature.offset', sourceType: 'OFFSET', condition: 'Subject to approval' }],
      },
    } as never;
    const metrics = byCode(evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS).metrics;
    expect(metrics.renderedUnverifiedConditions).toBeGreaterThanOrEqual(1);
  });

  it('warns and records internal product detail gaps and unpublished fees', () => {
    const { snapshot, contract } = makeHealthyDataFixture();
    const mortgageKey = snapshot.core!.sections.Mortgage.rates[0].product_key;
    const savingsKey = snapshot.core!.sections.Savings.rates[0].product_key;
    const tdKey = snapshot.core!.sections.TD.rates[0].product_key;
    snapshot.details!.products = {
      [mortgageKey]: {
        description: '   ',
        fees: [
          { name: 'Establishment fee', amountStatus: 'unpublished' },
          { name: 'Valuation fee', amountStatus: 'unpublished' },
        ],
        links: { bundle: 'https://example.com/bundle-only' },
      },
      [savingsKey]: {
        description: 'Saver account',
        last_updated: '2026-09-01T00:00:00Z',
        fees: [],
        features: [{ label: 'ONLINE', value: 'Yes' }],
        eligibility: [{ label: 'MIN_AGE', value: '18' }],
        constraints: [{ label: 'MIN_AGE', value: '18' }],
        facts: [{ id: 'f-1', kind: 'feature', canonicalKey: 'ONLINE', value: true }],
        rateConditions: {
          schemaVersion: 1,
          sourceSha256: 'b'.repeat(64),
          entries: [{ id: 'rc-1', rateFamily: 'deposit', rateIndex: 0, rateSourcePointer: '/0', sourcePointer: '/0', text: 'Bonus' }],
        },
        links: { terms: 'https://example.com/terms' },
        sourceDocuments: [{ url: 'https://example.com/doc', sourcePath: 'doc.json', relation: 'terms' }],
      },
      [tdKey]: {
        description: 'Term deposit',
        last_updated: '2026-09-01T00:00:00Z',
        fees: [{ name: 'Early withdrawal', amountStatus: 'fixed', amount: '30' }],
        features: [{ label: 'FIXED', value: 'Yes' }],
        eligibility: [{ label: 'RESIDENCY', value: 'AU' }],
        constraints: [{ label: 'MIN_BALANCE', value: '5000' }],
        facts: [{ id: 'f-2', kind: 'constraint', canonicalKey: 'MIN_BALANCE', value: 5000 }],
        rateConditions: {
          schemaVersion: 1,
          sourceSha256: 'c'.repeat(64),
          entries: [{ id: 'rc-2', rateFamily: 'deposit', rateIndex: 0, rateSourcePointer: '/0', sourcePointer: '/0', text: 'Fixed' }],
        },
        links: { fees: 'https://example.com/fees' },
        sourceDocuments: [{ url: 'https://example.com/doc2', sourcePath: 'doc2.json', relation: 'fees' }],
      },
    };

    const detailsCheck = byCode(
      evaluateAppHealthDataQuality(snapshot, contract, FIXTURE_NOW_MS),
      APP_HEALTH_CHECK_CODES.DETAILS_COMPLETENESS,
    );
    expect(detailsCheck.status).toBe('warn');
    expect(detailsCheck.metrics).toMatchObject({
      internalDetailsAudited: true,
      auditedDetailProducts: 3,
      missingDescriptionProducts: 1,
      descriptionCoveragePercent: 66.67,
      missingFeesProducts: 1,
      feesCoveragePercent: 66.67,
      unpublishedFeeCount: 2,
      productsWithUnpublishedFees: 1,
      missingFeaturesProducts: 1,
      featuresCoveragePercent: 66.67,
      missingEligibilityProducts: 1,
      eligibilityCoveragePercent: 66.67,
      missingConstraintsProducts: 1,
      constraintsCoveragePercent: 66.67,
      mortgageDetailProducts: 1,
      missingMortgageLvrProducts: 1,
      mortgageLvrCoveragePercent: 0,
      depositDetailProducts: 2,
      missingDepositBalanceProducts: 1,
      depositBalanceCoveragePercent: 50,
      missingFactsProducts: 1,
      factsCoveragePercent: 66.67,
      missingRateConditionsProducts: 1,
      rateConditionsCoveragePercent: 66.67,
      missingLinksProducts: 1,
      linksCoveragePercent: 66.67,
      missingSourceDocumentsProducts: 1,
      sourceDocumentsCoveragePercent: 66.67,
      missingLastUpdatedProducts: 1,
      lastUpdatedCoveragePercent: 66.67,
    });
    expect(detailsCheck.summary).toBe(
      'Some product detail records have missing fields, constraints, documents, or unpublished fees.',
    );
  });
});
