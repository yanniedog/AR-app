import { mortgageHeadlineFacts } from '../src/components/product/ProductDetailParts';
import type { ProductDetail, RateRow } from '../src/types';

const facts = (detail: ProductDetail | null, rateType?: string) => Object.fromEntries(mortgageHeadlineFacts(detail, rateType ? { rate_type: rateType } as RateRow : undefined).map(row => [row.label, row.value]));

test('repeated fee conditions appear once when shared and stay with the qualified amount when mixed', () => {
  const first = { label: 'UPFRONT', name: 'Application fee', amount: 132, info: 'Package' };
  const other = { label: 'UPFRONT', name: 'Valuation fee', amount: 700 };
  const upfront = (fee: unknown) => facts({ fees: [first, fee] } as unknown as ProductDetail)['Upfront fee'];
  expect(upfront({ ...other, info: 'Case by case' })).toBe('$132 · $700 · Conditions: Unverified');
  expect(upfront(other)).toBe('$132 · Conditions: Unverified · $700');
});

test('headline fees keep condition status and recognise legacy ANNUAL_FEE', () => {
  const detail = { fees: [
    { label: 'ANNUAL_FEE', amount: 100 },
    { label: 'UPFRONT', name: 'Application fee', amount: 0, info: 'Waived with a package' },
  ] } as unknown as ProductDetail;
  const out = facts(detail);
  expect(out['Annual fee']).toContain('$100');
  expect(out['Upfront fee']).toContain('Conditions: Unverified');
  expect(facts(null)).toMatchObject({ 'Annual fee': 'Unknown', 'Upfront fee': 'Unknown', 'Offset account': 'Unknown' });
});

test('offset headline follows the published value and evidence state', () => {
  expect(facts({ features: [{ label: 'OFFSET' }] } as unknown as ProductDetail)['Offset account']).toBe('Yes');
  expect(facts({ features: [{ label: 'OFFSET', value: false }] } as unknown as ProductDetail)['Offset account']).toBe('No');
  const normalized = (evidenceState: string) => ({ facts: [{ id: 'f1', kind: 'feature', canonicalKey: 'features.OFFSET', sourceType: 'OFFSET',
    value: true, unit: 'boolean', evidenceState }] }) as unknown as ProductDetail;
  expect(facts(normalized('observed'))['Offset account']).toBe('Yes');
  expect(facts(normalized('unknown'))['Offset account']).toBe('Unknown');
  expect(facts(normalized('conflicting'))['Offset account']).toBe('Conflicting');
});

test('offset headline uses the selected rate scope before the legacy product feature', () => {
  const variable = { id: 'variable', kind: 'feature', canonicalKey: 'features.OFFSET', sourceType: 'OFFSET',
    value: true, unit: 'boolean', appliesTo: ['VARIABLE'] } as const;
  const fixed = { ...variable, id: 'fixed', value: false, appliesTo: ['FIXED'] };
  const detail = { facts: [variable, fixed], features: [{ label: 'OFFSET' }] } as unknown as ProductDetail;

  expect(facts(detail, 'VARIABLE')['Offset account']).toBe('Yes');
  expect(facts(detail, 'FIXED')['Offset account']).toBe('No');
  expect(facts(detail)['Offset account']).toBe('Unknown');
  expect(facts({ ...detail, facts: [...detail.facts!, { ...fixed, appliesTo: ['VARIABLE'] }] }, 'VARIABLE')['Offset account']).toBe('Conflicting');
});
