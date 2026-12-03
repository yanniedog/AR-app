import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Catalogue from '../app/catalogue';
import type { RateRow } from '../src/types';

const mockParams = { section: 'Savings', view: 'published', productKey: undefined as string | undefined };
const mockRows: RateRow[] = [];
let mockEligible = false;
let mockWebsiteOnly = false;
let mockDetailsReady = true;
const mockLinkedDetails = {products:{account:{links:{overview:'https://www.westpac.com.au/'}}}};
jest.mock('../src/hooks/useDetailsCatalogue', () => ({useDetailsCatalogue: () => ({core:{run_date:'2026-12-02',sections:{[mockParams.section]:{rates:mockRows}}},details:mockDetailsReady ? mockLinkedDetails : null,loading:!mockDetailsReady})}));
jest.mock('../src/data/publicRateCatalogue', () => ({usePublicRateCatalogue: () => ({getProduct:() => undefined})}));
jest.mock('expo-router', () => ({ router: { push: jest.fn() }, Stack: { Screen: 'StackScreen' }, useLocalSearchParams: () => mockParams }));
jest.mock('../src/data/store', () => ({ useStore: (select: (state: unknown) => unknown) =>
  select({ hydrated: true, core: { run_date: '2026-12-02', sections: { [mockParams.section]: { rates: mockRows } } }, prefs: { lenderWebsiteOnly:mockWebsiteOnly, profileFilters: require('../src/data/profile').EMPTY_PROFILE } }) }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 0 }));
jest.mock('../src/data/eligibilityGate', () => ({ hasMandatoryRequirements: () => true, isMandatoryEligibilityReady: () => true, mandatoryEligibleRows: (rows: RateRow[]) => mockEligible ? rows : [] }));
jest.mock('../src/components/product/RateConditionsDisclosure', () => ({ SelectedRateConditions: 'SelectedRateConditions' }));
jest.mock('../src/components/LegacyRatesRoute', () => ({ LegacyRatesRoute: 'Legacy' }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen' }));
jest.mock('../src/components/ui', () => ({ Button: 'Button', AppText: 'AppText' }));
jest.mock('../src/components/controls', () => ({ SearchBar: 'SearchBar', CompactToggle:'CompactToggle' }));
jest.mock('../src/components/RatesPagination', () => ({ RatesPagination: 'Pagination' }));

beforeEach(() => {
  mockEligible = false;
  mockWebsiteOnly = false;
  mockDetailsReady = true;
  mockParams.section = 'Savings';
  mockParams.view = 'published';
  mockParams.productKey = undefined;
  mockRows.length = 0;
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

test.each(['TD', 'Mortgage'])('%s retains its existing catalogue route', async section => {
  mockParams.section = section;
  mockParams.view = 'tiers';
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  expect(tree.root.findByType('Legacy').props.defaults.availability).toBe('unlisted');
  await act(async () => tree.unmount());
});

test('published tiers, membership and count use the same website preference', async () => {
  mockWebsiteOnly = true;
  mockParams.view = 'tiers';
  for (const key of ['account','unlinked']) mockRows.push({product_key:key,product_name:key,provider:'Bank',rate:'0.02',rate_index:1});
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const ids = () => tree.root.findAllByType('AppText').map((node: any) => node.props.testID);
  expect(ids()).toContain(JSON.stringify(['published-deposit-tier','account',1]));
  expect(ids()).not.toContain(JSON.stringify(['published-deposit-tier','unlinked',1]));
  expect(tree.root.findByProps({testID:'published-deposit-count'}).props.children).toBe('1 / 1 products \u00b7 1 rates');
  mockWebsiteOnly = false;
  await act(async () => tree.update(<Catalogue />));
  expect(ids()).toContain(JSON.stringify(['published-deposit-tier','unlinked',1]));
  expect(tree.root.findByProps({testID:'published-deposit-count'}).props.children).toBe('2 / 2 products \u00b7 2 rates');
  await act(async () => tree.unmount());
});

test('pending website evidence never emits a terminal zero count or list membership receipt', async () => {
  mockWebsiteOnly = true;
  mockDetailsReady = false;
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  expect(tree.root.findAllByProps({testID:'published-deposit-count'})).toHaveLength(0);
  expect(tree.root.findAllByProps({testID:'open-published-deposit-tiers'})).toHaveLength(0);
  expect(tree.root.findAll((node: any) => String(node.props.testID).startsWith('published-deposit-data-'))).toHaveLength(0);
  mockDetailsReady = true;
  await act(async () => tree.update(<Catalogue />));
  expect(tree.root.findByProps({testID:'published-deposit-count'}).props.children).toBe('0 / 0 products \u00b7 0 rates');
  await act(async () => tree.unmount());
});
