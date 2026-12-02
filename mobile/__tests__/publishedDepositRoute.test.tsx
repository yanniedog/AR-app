import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import Catalogue from '../app/catalogue';
import { router } from 'expo-router';

const mockParams = { section: 'Savings', view: 'public-only', productKey: undefined as string | undefined };
const publicProduct = { productKey: 'public-key', name: 'Account', section: 'Savings', status: 'current', providerName: 'Bank' };
const mockCatalogue = { status: 'ready', products: [publicProduct], allLoaded: true, getProduct: () => publicProduct };
jest.mock('expo-router', () => ({ router: { push: jest.fn() }, Stack: { Screen: 'StackScreen' }, useLocalSearchParams: () => mockParams }));
jest.mock('../src/data/store', () => ({ useStore: (select: (state: unknown) => unknown) =>
  select({ core: { run_date: '2026-12-02', sections: { Savings: { rates: [] } } }, prefs: { profileFilters: require('../src/data/profile').EMPTY_PROFILE } }) }));
jest.mock('../src/data/publicRateCatalogue', () => ({ usePublicRateCatalogue: () => mockCatalogue }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: undefined, storageStatus: 'ready' }) }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 0 }));
jest.mock('../src/data/eligibilityGate', () => ({ hasMandatoryRequirements: () => true, isMandatoryEligibilityReady: () => true }));
jest.mock('../src/data/publicProductEligibility', () => ({ isPublicProductEligible: () => false }));
jest.mock('../src/components/product/DetailsOnlyProduct', () => ({ DetailsOnlyProduct: 'ProductEvidence' }));
jest.mock('../src/components/product/RateConditionsDisclosure', () => ({ SelectedRateConditions: 'SelectedRateConditions' }));
jest.mock('../src/components/LegacyRatesRoute', () => ({ LegacyRatesRoute: 'Legacy' }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen' }));
jest.mock('../src/components/ui', () => ({ Button: 'Button', AppText: 'AppText' }));
jest.mock('../src/components/controls', () => ({ SearchBar: 'SearchBar' }));

test('a public-only deposit outside saved matches opens inspectable published evidence', async () => {
  let tree!: TestRenderer.ReactTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Catalogue />); });
  const button = tree.root.findByProps({ title: 'Account · Bank' });
  await act(async () => { button.props.onPress(); });
  expect(router.push).toHaveBeenCalledWith({ pathname: '/catalogue',
    params: { view: 'public-only', section: 'Savings', productKey: 'public-key' } });
  mockParams.productKey = 'public-key';
  await act(async () => { tree.update(<Catalogue />); });
  expect(tree.root.findByProps({ savedMatch: 'Outside saved requirements' }).props.productKey).toBe('public-key');
  await act(async () => tree.unmount());
});
