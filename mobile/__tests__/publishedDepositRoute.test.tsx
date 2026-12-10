import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Catalogue from '../app/catalogue';
import { router } from 'expo-router';
import type { RateRow } from '../src/types';

const mockParams = { section: 'Savings', view: 'public-only', productKey: undefined as string | undefined };
const mockRows: RateRow[] = [];
let mockEligible = false;
const publicProduct = { productKey: 'public-key', name: 'Account', section: 'Savings', status: 'current', providerName: 'Bank' };
const mockCatalogue = { status: 'ready', products: [publicProduct], allLoaded: true, getProduct: () => publicProduct };
jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn() },
  Stack: { Screen: 'StackScreen' },
  useLocalSearchParams: () => mockParams,
  useFocusEffect: (effect: () => undefined | (() => void)) => { effect(); },
}));
jest.mock('../src/data/store', () => ({ useStore: (select: (state: unknown) => unknown) =>
  select({ core: { run_date: '2026-12-02', sections: { [mockParams.section]: { rates: mockRows } } }, prefs: { profileFilters: require('../src/data/profile').EMPTY_PROFILE } }) }));
jest.mock('../src/data/publicRateCatalogue', () => ({ usePublicRateCatalogue: () => mockCatalogue }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: undefined, storageStatus: 'ready' }) }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 0 }));
jest.mock('../src/data/eligibilityGate', () => ({ hasMandatoryRequirements: () => true, isMandatoryEligibilityReady: () => true, mandatoryEligibleRows: (rows: RateRow[]) => mockEligible ? rows : [] }));
jest.mock('../src/data/publicProductEligibility', () => ({ isPublicProductEligible: () => false }));
jest.mock('../src/components/product/DetailsOnlyProduct', () => ({ DetailsOnlyProduct: 'ProductEvidence' }));
jest.mock('../src/components/product/RateConditionsDisclosure', () => ({ SelectedRateConditions: 'SelectedRateConditions' }));
jest.mock('../src/components/LegacyRatesRoute', () => ({ LegacyRatesRoute: 'Legacy' }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen' }));
jest.mock('../src/components/ui', () => ({ Button: 'Button', AppText: 'AppText' }));
jest.mock('../src/components/controls', () => ({ SearchBar: 'SearchBar' }));
jest.mock('../src/components/RatesPagination', () => ({ RatesPagination: 'Pagination' }));

beforeEach(() => {
  mockEligible = false;
  mockParams.section = 'Savings';
  mockParams.view = 'public-only';
  mockParams.productKey = undefined;
  mockRows.length = 0;
  mockCatalogue.products = [publicProduct];
  mockCatalogue.status = 'ready';
});

test('the all-rates view renders each Savings tier with its own identity and visible value', async () => {
  mockParams.view = 'tiers';
  mockEligible = true;
  mockRows.push(...['0', '0.0525', '', '0.02225', '0.03225', '0.04225', '2.225'].map((rate, i) => ({
    provider: 'Bank', product_key: 'account', product_name: 'Account', rate_index: i + 1, rate,
  })));
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  for (const [index, value] of ['0%', '5.25%', 'Unknown', '2.225%', '3.225%', '4.225%', '2.225%'].entries()) {
    const node = tree.root.findByProps({ testID: JSON.stringify(['published-deposit-tier', 'account', index + 1]) });
    expect(node.props.children).toBe('Account · Bank · Advertised rate · ' + value);
  }
  await act(async () => tree.unmount());
});

test('all published tiers are reachable across bounded pages and search starts on page one', async () => {
  mockParams.view = 'tiers';
  mockRows.push(...Array.from({ length: 25 }, (_, i) => ({
    provider: 'Bank', product_key: 'account', product_name: 'Account', rate_index: i + 1, rate: '0.025',
  })));
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const indexes = () => tree.root.findAllByType('AppText').flatMap(({ props }: { props: { testID?: string } }) =>
    props.testID?.startsWith('["published-deposit-tier",') ? [JSON.parse(props.testID)[2]] : []);
  const pager = () => tree.root.findByType('Pagination');
  expect(indexes()).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  await act(async () => pager().props.onPage(2));
  expect(indexes()).toEqual([21, 22, 23, 24, 25]);
  await act(async () => tree.root.findByType('SearchBar').props.onChangeText('Account'));
  expect(pager().props.page).toBe(1);
  await act(async () => tree.unmount());
});

test('a public-only deposit outside saved matches opens inspectable published evidence', async () => {
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const button = tree.root.findByProps({ title: 'Account · Bank' });
  await act(async () => { button.props.onPress(); });
  expect(router.push).toHaveBeenCalledWith({ pathname: '/catalogue',
    params: { view: 'public-only', section: 'Savings', productKey: 'public-key' } });
  mockParams.productKey = 'public-key';
  await act(async () => { tree.update(<Catalogue />); });
  expect(tree.root.findByProps({ testID: 'public-deposit-saved-match' }).props.children).toBe('Outside saved requirements');
  expect(tree.root.findByProps({ productKey: 'public-key' }).props.productKey).toBe('public-key');
  await act(async () => tree.unmount());
});

test('published Savings counts include ready public-only products behind the catalogue entry', async () => {
  mockParams.view = 'published';
  mockRows.push({ product_key: 'core', provider: 'Bank', product_name: 'Core account', rate: '0.04', rate_index: 1 });
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  expect(tree.root.findByProps({ testID: 'published-deposit-count' }).props.children).toBe('1 / 2 products · 1 rates');
  expect(tree.root.findByProps({ testID: 'open-public-only-deposits' }).props.title).toBe('Public products · 1');
  await act(async () => tree.unmount());
});

test('inspect an excluded promotional tier with its full duration and zero ongoing rate', async () => {
  mockParams.view = 'published';
  mockParams.productKey = 'intro';
  mockRows.push({ product_key: 'intro', provider: 'Bank', product_name: 'Intro account', rate: '0.05',
    rate_index: 1, ribbon_deposit_kind: 'intro', term: 'P6M', ongoing_rate: '0' });
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const content = JSON.stringify(tree.toJSON());
  expect(content).toContain('Introductory period: 6 months');
  expect(content).toContain('Ongoing rate: 0%');
  expect(content).toContain('Outside saved requirements');
  await act(async () => tree.unmount());
});

test('a conditional TD outside the saved requirements still discloses its bonus and unknown ongoing rate', async () => {
  mockParams.view = 'published';
  mockParams.section = 'TD';
  mockParams.productKey = 'bonus-td';
  mockRows.push({ product_key: 'bonus-td', provider: 'Bank', product_name: 'Bonus TD', rate: '0.05',
    rate_index: 1, ribbon_rate_structure: 'bonus', term: 'P6M', interest_payment: 'monthly' });
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const content = JSON.stringify(tree.toJSON());
  expect(content).toContain('Bonus rate · Conditions required · Ongoing rate: Unknown');
  expect(content).toContain('Outside saved requirements');
  await act(async () => tree.unmount());
});

test('Mortgage retains its existing unlisted catalogue route', async () => {
  mockParams.section = 'Mortgage';
  mockParams.view = 'tiers';
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  expect(tree.root.findByType('Legacy').props.defaults.availability).toBe('unlisted');
  await act(async () => tree.unmount());
});
