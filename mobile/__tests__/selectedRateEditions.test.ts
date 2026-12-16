import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { createHash } from 'node:crypto';
import type { CorePayload, DetailsPayload, Manifest } from '../src/types';
import { legacyRateTierSignature, rateTierSignature } from '../src/data/deviceRateTierSignature';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { buildSelectedRateEdition, buildSelectedRateEditionCooperatively, previousRateEditionForRefresh, selectedRateChange, selectedRateMetricForRankedValue, validSelectedRateEdition } from '../src/data/selectedRateChange';
import { ProductRateChangeLine, productRateChangeText } from '../src/components/product/ProductRateChangeLine';
import { useStore } from '../src/data/store';

jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => jest.requireActual('../src/theme/theme').lightTheme,
}));

// Product extracts from the two immutable releases identified in each manifest.
// Use the extracts' own hashes when binding them in the test.
function edition(data: { core: CorePayload; details: DetailsPayload; manifest: Manifest }) {
  const digest = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const { files } = data.manifest;
  const manifest = { ...data.manifest, files: { ...files,
    core: { ...files.core, sha256: digest(data.core) }, details: { ...files.details, sha256: digest(data.details) } } };
  const { core, integrity } = normalizeCoreWithIntegrity(data.core, { coreSha256: manifest.files.core.sha256 });
  return { core, coreIntegrity: integrity, manifest, details: bindVerifiedDetails(data.details, manifest.files.details.sha256) };
}

function sourceIdentity(value: ReturnType<typeof edition>): string {
  const revision = value.manifest.payload_revision!;
  return `revision:${revision.revision}:${revision.bundle_sha256}:${'a'.repeat(64)}`;
}

it('withholds the ANZ cross-tier badge and retains the BCU six-month monthly increase', () => {
  const before = edition(require('../test-support/selected-rate/27.json'));
  const after = edition(require('../test-support/selected-rate/28.json'));
  const beforeIdentity = sourceIdentity(before);
  const previous = previousRateEditionForRefresh(
    undefined,
    before.core.run_date,
    after.core.run_date,
    buildSelectedRateEdition(before, beforeIdentity)!,
    true,
    beforeIdentity,
  )!;
  expect(validSelectedRateEdition(JSON.parse(JSON.stringify(previous)))).toBe(true);
  expect(JSON.stringify(previous)).not.toContain('products');
  const rows = after.core.sections.TD.rates;
  const anz = rows.find(row => row.provider === 'ANZ' && row.rate_index === 13)!;
  expect([anz.term, anz.interest_payment, anz.rate]).toEqual(['P2M', 'monthly', '0.0175']);
  expect(productRateChangeText(selectedRateChange(previous, after, anz, 'TD', 'rate', anz.rate))).toBeNull();
  const bcu = rows.find(row => row.provider === 'BCU Bank')!;
  const change = selectedRateChange(previous, after, bcu, 'TD', 'rate', bcu.rate);
  expect(change).toMatchObject({ kind: 'changed', fromRate: 0.053, toRate: 0.0545, bps: 15 });
  expect(productRateChangeText(change)).toContain('5.30% → 5.45%');
  expect(selectedRateChange(previous, after, bcu, 'TD', 'rate', '0.01')).toBeNull();

  const enrichedExtract = JSON.parse(JSON.stringify(require('../test-support/selected-rate/28.json'))) as typeof after;
  for (const row of enrichedExtract.core.sections.TD.rates) row.rate_structure = row.ribbon_rate_structure;
  const enriched = edition(enrichedExtract);
  const selected = enriched.core.sections.TD.rates.find(row => row.provider === 'BCU Bank')!;
  const currentKey = JSON.stringify(['TD', selected.product_key, rateTierSignature(selected)]);
  const legacyKey = JSON.stringify(['TD', selected.product_key, legacyRateTierSignature(selected)]);
  expect(legacyKey).not.toBe(currentKey);
  const legacy = { ...previous, offers: { [legacyKey]: previous.offers[currentKey] } };
  delete legacy.tierIdentityVersion;
  expect(validSelectedRateEdition(legacy)).toBe(true);
  expect(selectedRateChange(legacy, enriched, selected, 'TD', 'rate', selected.rate)).toEqual(change);
  expect(validSelectedRateEdition({ ...legacy, tierIdentityVersion: 2 })).toBe(false);

  const sameDay = buildSelectedRateEdition(after, sourceIdentity(after))!;
  expect(previousRateEditionForRefresh(previous, after.core.run_date, after.core.run_date, sameDay, true, beforeIdentity))
    .toBe(previous);
  expect(previousRateEditionForRefresh({ ...previous, runDate: '2020-01-01' },
    after.core.run_date, after.core.run_date, sameDay, true, beforeIdentity)).toBeUndefined();
  expect(previousRateEditionForRefresh(previous, before.core.run_date, after.core.run_date, sameDay, false, beforeIdentity))
    .toBeUndefined();
  const correctedIdentity = `revision:2:${'b'.repeat(64)}:${'c'.repeat(64)}`;
  expect(previousRateEditionForRefresh(previous, after.core.run_date, after.core.run_date,
    sameDay, true, correctedIdentity)).toBeUndefined();

  useStore.setState({
    previousRateEdition: previous,
    core: after.core,
    coreIntegrity: after.coreIntegrity,
    manifest: after.manifest,
    details: after.details,
  });

  type MountedLine = ReturnType<typeof TestRenderer.create> & { toJSON(): unknown };
  let tree: MountedLine | undefined;
  const line = (row: typeof bcu) => React.createElement(ProductRateChangeLine, {
    row, section: 'TD', displayed: row.rate,
  });
  try {
    act(() => { tree = TestRenderer.create(line(bcu)) as MountedLine; });
    expect(JSON.stringify(tree!.toJSON())).toContain('5.30% → 5.45%');
    act(() => tree!.update(line(anz)));
    expect(tree!.toJSON()).toBeNull();

    const exactRaw = JSON.parse(JSON.stringify(require('../test-support/selected-rate/28.json')));
    const exactRawBcu = exactRaw.core.sections.TD.rates.find(
      (row: { provider: string }) => row.provider === 'BCU Bank',
    );
    exactRaw.core.exact_rate_moves = { TD: {
      [exactRawBcu.product_key]: {
        [exactRawBcu.rate_index]: ['2026-11-27', 0.053, '2026-11-28', 0.0545],
      },
    } };
    const exact = edition(exactRaw);
    const exactBcu = exact.core.sections.TD.rates.find(row => row.provider === 'BCU Bank')!;
    act(() => {
      useStore.setState({
        previousRateEdition: undefined,
        core: exact.core,
        coreIntegrity: exact.coreIntegrity,
        manifest: exact.manifest,
        details: exact.details,
      });
      tree!.update(line(exactBcu));
    });
    expect(JSON.stringify(tree!.toJSON())).toContain('5.30% → 5.45%');
  } finally {
    act(() => tree?.unmount());
  }
});

it('builds selected-rate editions in cancellable UI-safe slices', async () => {
  const before = edition(require('../test-support/selected-rate/27.json'));
  const identity = sourceIdentity(before);
  const yieldControl = jest.fn(async () => {});
  const built = await buildSelectedRateEditionCooperatively(before, identity, {
    shouldContinue: () => true,
    yieldControl,
    chunkSize: 1,
  });
  expect(built).toEqual(buildSelectedRateEdition(before, identity));
  expect(yieldControl).toHaveBeenCalled();

  let active = true;
  const cancelled = await buildSelectedRateEditionCooperatively(before, identity, {
    shouldContinue: () => active,
    yieldControl: async () => { active = false; },
    chunkSize: 1,
  });
  expect(cancelled).toBeNull();
});

it('treats normalized rate facts as observations rather than changed offer terms', () => {
  const rawBefore = JSON.parse(JSON.stringify(require('../test-support/selected-rate/27.json')));
  const rawAfter = JSON.parse(JSON.stringify(require('../test-support/selected-rate/28.json')));
  const productKey = rawAfter.core.sections.TD.rates.find(
    (row: { provider: string }) => row.provider === 'BCU Bank',
  ).product_key;
  for (const [raw, value] of [[rawBefore, 0.053], [rawAfter, 0.0545]] as const) {
    const detail = raw.details.products[productKey];
    detail.facts = [...(detail.facts ?? []), {
      id: 'published-interest-rate', kind: 'rate', canonicalKey: 'INTEREST_RATE',
      value, unit: 'fraction', condition: 'New customers only', appliesTo: ['retail'],
    }];
  }
  const before = edition(rawBefore);
  const after = edition(rawAfter);
  const identity = sourceIdentity(before);
  const previous = previousRateEditionForRefresh(undefined, before.core.run_date, after.core.run_date,
    buildSelectedRateEdition(before, identity)!, true, identity)!;
  const bcu = after.core.sections.TD.rates.find(row => row.provider === 'BCU Bank')!;
  expect(selectedRateChange(previous, after, bcu, 'TD', 'rate', bcu.rate))
    .toMatchObject({ kind: 'changed', fromRate: 0.053, toRate: 0.0545, bps: 15 });

  const changedTermsRawAfter = JSON.parse(JSON.stringify(rawAfter));
  const changedFact = changedTermsRawAfter.details.products[productKey].facts.find(
    (fact: { id: string }) => fact.id === 'published-interest-rate',
  );
  changedFact.condition = 'All customers';
  const changedTerms = edition(changedTermsRawAfter);
  const changedTermsRow = changedTerms.core.sections.TD.rates.find(row => row.provider === 'BCU Bank')!;
  expect(selectedRateChange(previous, changedTerms, changedTermsRow, 'TD', 'rate', changedTermsRow.rate))
    .toBeNull();
});

it('selects the actual ranking metric after preferred-metric fallbacks', () => {
  expect(selectedRateMetricForRankedValue({ rate: '0.054' }, 'comparison_rate', 0.054)).toBe('rate');
  expect(selectedRateMetricForRankedValue(
    { rate: '0.054', comparison_rate: '0.058' },
    'comparison_rate',
    0.058,
  )).toBe('comparison_rate');
  expect(selectedRateMetricForRankedValue({ rate: '0.047' }, 'ongoing_rate', 0.047)).toBe('rate');
  expect(selectedRateMetricForRankedValue(
    { rate: '0.052', ongoing_rate: '0.047' },
    'ongoing_rate',
    0.047,
  )).toBe('ongoing_rate');
});
