import { AS_OF, catalogue, product, programme } from '../testUtils/publicRateJourney';
import type { ProductDetail, RateRow } from '../src/types';
import { type BalanceScopeEvidence, sourcedBalanceMatch } from '../src/data/balanceScopeEvidence';
import { balanceScopeFacts } from '../src/lib/financialUiCopy';
import { depositBalanceFitsListedTier, selectedTargetConstraint } from '../src/lib/selectedTargetConstraints';
import { selectedDepositCalculation } from '../src/lib/calculationTarget';
import { normalizeUserRateScenario } from '../src/data/userRateScenario';
import { EMPTY_FILTERS, filterRows } from '../src/data/selectors';
import { publicRecommendationRows, publicRecommendationRowsCooperatively, resolveRowPublicRate,
  resolvedPublicRankingRows, type PublicCatalogueView } from '../src/data/publicRateIntegration';

const row: RateRow = { product_key: 'TCU004', product_name: 'S4 Family/Clan/Group Account', provider: 'Traditional Credit Union',
  rate: '0.02', ribbon_deposit_kind: 'base', rate_type: 'VARIABLE', rate_index: 2, balance_min: '1000', balance_max: '0', account_class: 'standard' };
const hash = 'a'.repeat(64);
const evidence: BalanceScopeEvidence = { schemaVersion: 1, status: 'conflict', minimumStatus: 'conflict', maximumStatus: 'unverified',
  cdr: { minimum: '1000', maximum: '0', minimumKind: 'inclusive', maximumKind: 'unknown', sourceSha256: hash, sourcePointer: '/data/depositRates/1/tiers/0', observedOn: '2026-12-03' },
  retail: { minimum: '10000', maximum: null, maximumKind: 'open', precision: 'cent', url: 'https://example.com/rates.pdf',
    sha256: hash, page: 2, observedOn: '2026-12-03' } };
const ambiguous = { ...row, balance_scope_evidence: evidence };
const agreed: BalanceScopeEvidence = { ...evidence, status: 'verified', minimumStatus: 'verified', maximumStatus: 'verified',
  cdr: { ...evidence.cdr, minimum: '10000', maximum: null, maximumKind: 'open' } };
const verified = { ...row, balance_min: '10000', balance_max: undefined, balance_scope_evidence: agreed };
const unavailable: PublicCatalogueView = { status: 'unavailable', products: [], allLoaded: false, references: [],
  getProduct: () => undefined, getProgrammes: () => [] };
const scenario = normalizeUserRateScenario({ savings: { balance: '15000', currentRate: '1' } });

it('keeps exact rates discoverable and displays each source bound including literal zero', () => {
  expect(publicRecommendationRows([ambiguous], unavailable, 'Savings', {})).toEqual([ambiguous]);
  expect(ambiguous.rate).toBe('0.02');
  expect(balanceScopeFacts(ambiguous)).toEqual([
    { label: 'CDR balance', value: '≥$1000 · Maximum balance $0 · Unverified' },
    { label: 'Bank brochure balance', value: '≥$10000 · No upper limit' },
    { label: 'Balance scope', value: 'Unverified' },
  ]);
  expect(balanceScopeFacts(row)).toEqual([]);
  expect(balanceScopeFacts({ ...row, balance_scope_evidence: { ...evidence, retail: undefined } })[1].value).toBe('Unverified');
});

it('keeps conflicts out of balance-priced rows, selections and projected returns, including the unavailable-catalogue path', async () => {
  const inputs = { balance: '15000' };
  expect(await publicRecommendationRowsCooperatively([ambiguous], unavailable, 'Savings', inputs)).toEqual([]);
  expect(publicRecommendationRows([ambiguous], unavailable, 'Savings', inputs)).toEqual([]);
  expect(resolvedPublicRankingRows([ambiguous], unavailable, () => inputs).rows).toEqual([]);
  expect(resolveRowPublicRate(ambiguous, unavailable, inputs)?.status).toBe('unresolved');
  expect(depositBalanceFitsListedTier(ambiguous, 15000, 'Savings')).toBe(false);
  expect(selectedTargetConstraint(ambiguous, 'Savings', scenario).status).toBe('unverified-balance');
  expect(selectedDepositCalculation(ambiguous, 'Savings', scenario).status).not.toBe('ready');
  const filters = { ...EMPTY_FILTERS, factCriteria: [{ canonicalKey: 'constraint.min_balance', operator: 'exists' as const }] };
  const details: Record<string, ProductDetail> = { [row.product_key]: { facts: [{ id: 'min', kind: 'constraint',
    canonicalKey: 'constraint.min_balance', criteriaVersion: 1, valueType: 'decimal', evidenceState: 'observed',
    sourcePath: '/constraints/0', sourcePathBasis: 'raw-cdr', value: '1000', unit: 'AUD' }] } };
  expect(filterRows([row], filters, details, null, 'Savings')).toEqual([row]);
  expect(filterRows([ambiguous], filters, details, null, 'Savings')).toEqual([]);
});

it('restores exact balance matches following verified convergence, preserving the previous edition behavior', () => {
  expect(depositBalanceFitsListedTier(verified, 10000, 'Savings')).toBe(true);
  expect(depositBalanceFitsListedTier(verified, 9999.99, 'Savings')).toBe(false);
  expect(selectedDepositCalculation(verified, 'Savings', scenario).status).toBe('ready');
  expect(publicRecommendationRows([ambiguous, verified], unavailable, 'Savings', { balance: '15000' })).toEqual([verified]);
  expect(sourcedBalanceMatch(row, '15000')).toBeUndefined();
  expect(depositBalanceFitsListedTier({ ...row, balance_max: '16000' }, 15000, 'Savings')).toBe(true);
});

it('requires cent-precise adjacent exclusive ceilings and rejects malformed or conflicting marked rows', () => {
  const bounded: BalanceScopeEvidence = { ...agreed, cdr: { ...agreed.cdr, minimum: '0', maximum: '1000', maximumKind: 'exclusive' },
    retail: { ...agreed.retail!, minimum: '0', maximum: '999.99', maximumKind: 'inclusive' } };
  expect(sourcedBalanceMatch({ balance_scope_evidence: bounded }, '999.99')).toBe(true);
  expect(sourcedBalanceMatch({ balance_scope_evidence: bounded }, '1000')).toBe(false);
  for (const bad of [{ ...bounded, retail: { ...bounded.retail!, maximum: '999', precision: 'whole_dollar' } },
    { ...agreed, cdr: { ...agreed.cdr, maximum: '0' } }, { ...agreed, maximumStatus: 'unverified' },
    { ...agreed, cdr: { ...agreed.cdr, sourceSha256: null } }, null]) {
    expect(sourcedBalanceMatch({ balance_scope_evidence: bad as BalanceScopeEvidence }, 10000)).toBe(false);
  }
});

it('holds an exact previously disputed tier without assigning a historical brochure to that edition', () => {
  const legacy: RateRow = { ...row, product_key: 'Traditional Credit Union|TCU004|TRANS_AND_SAVINGS_ACCOUNTS|S4 Family/Clan/Group Account', rate: '0.0225' };
  expect(publicRecommendationRows([legacy], unavailable, 'Savings', {})).toEqual([legacy]);
  expect(sourcedBalanceMatch(legacy, '15000')).toBe(false);
  expect(sourcedBalanceMatch({ ...verified, balance_max: '0' }, '15000')).toBe(false);
  expect(balanceScopeFacts(legacy)).toEqual([
    { label: 'Listed balance', value: 'Minimum balance $1000 · Unverified · Maximum balance $0 · Unverified' },
    { label: 'Bank brochure balance', value: 'Unverified' }, { label: 'Balance scope', value: 'Unverified' },
  ]);
  for (const other of [{ ...legacy, rate_index: 3 }, { ...legacy, product_key: 'Other|' + legacy.product_key },
    { ...legacy, rate: '0.05' }, { ...legacy, balance_min: '5000' }]) {
    expect(sourcedBalanceMatch(other, '15000')).toBeUndefined();
  }
  expect(sourcedBalanceMatch({ ...legacy, rate_index: 4, balance_min: '10000', balance_max: undefined, balance_scope_evidence: agreed }, '15000')).toBe(true);
});

it('prevents synthesized public offers from reinstating disputed or unbound occurrences', async () => {
  const savingsProduct = { ...product, section: 'Savings' as const, productKey: row.product_key };
  const price = (index: number | null) => catalogue([programme({ section: 'Savings', sourceBindings:
    index === null ? [] : [{ rateIndex: index, pointer: '/depositRates/1' }] })], [savingsProduct]);
  for (const view of [price(2), price(null)]) {
    expect(publicRecommendationRows([ambiguous], view, 'Savings', { balance: '15000' }, false, () => AS_OF)).toEqual([]);
    expect(await publicRecommendationRowsCooperatively([ambiguous], view, 'Savings', { balance: '15000' }, {}, false, () => AS_OF)).toEqual([]);
  }
  expect(publicRecommendationRows([verified], price(2), 'Savings', { balance: '15000' }, false, () => AS_OF)).toHaveLength(1);
});
