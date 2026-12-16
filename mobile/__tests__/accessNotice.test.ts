import { accessNotice } from '../src/data/accessNotice';
import { assessAccess } from '../src/data/access';
import { uiAccessBadge } from '../src/lib/financialUiCopy';
import type { ProductDetail } from '../src/types';

const association = { id: 'a', kind: 'eligibility', canonicalKey: 'eligibility.other', label: 'Other criterion',
  labelStatus: 'generic', valueType: 'text', conditionStatus: 'conditional', evidenceState: 'conditional',
  value: 'Club or Community Association' };
const age = { id: 'b', kind: 'eligibility', canonicalKey: 'eligibility.min_age', label: 'Minimum age',
  labelStatus: 'reviewed', valueType: 'decimal', conditionStatus: 'none', evidenceState: 'observed',
  value: '13', unit: 'years' };
function product(facts: unknown[], verify = true, categories: string[] = []) {
  return { standardized: {
    schemaVersion: 2, identity: { accountClass: 'standard' }, links: {}, documents: [], facts,
    filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
    access: { status: categories.length ? 'restricted' : verify ? 'verify' : 'open',
      categories, verify, structuredConfirmed: !!categories.length, broadlyAvailable: !verify && !categories.length },
  } } as unknown as ProductDetail;
}

test('conditional association criteria identify the unverified group without changing access', () => {
  const detail = product([association]);
  expect(uiAccessBadge(accessNotice('Club account', detail))).toBe('Membership · Eligibility unverified');
  expect(accessNotice('Club account', detail)).toMatchObject({ verify: true, restricted: false });
  expect(assessAccess('Club account', detail).categories).toEqual([]);
  expect(accessNotice('Club account', product([association], false)).categories).toEqual(['membership']);
  expect(accessNotice('Club account', product([{ ...association, value: 'No association required' }])).categories).toEqual([]);
});

test('a youth name and observed age signal warrant verification, never an inferred age limit', () => {
  const detail = product([age, { ...age, id: 'c', value: '25' }], false);
  expect(uiAccessBadge(accessNotice('Youth Transact', detail))).toBe('Youth · Eligibility unverified');
  expect(accessNotice('Youth Transact', detail)).toMatchObject({ verify: true, restricted: false });
  expect(accessNotice('Youth Transact', detail)).not.toHaveProperty('summary');
  expect(accessNotice('Youth Transact', product([{ ...age, unit: 'year' }], false)).categories).toEqual(['youth']);
  expect(accessNotice('Youth Transact', product([age], false, ['youth'])).categories).toEqual(['youth']);
  expect(assessAccess('Youth Transact', detail)).toMatchObject({ restricted: false, verify: false });
  expect(accessNotice('Transact', detail).categories).toEqual([]);
  expect(accessNotice('Youth Transact', product([], false)).categories).toEqual([]);
  expect(uiAccessBadge(accessNotice('Youth Transact', product([age], false, ['pension']))))
    .toBe('Pensioners / Youth · Eligibility unverified');
});
