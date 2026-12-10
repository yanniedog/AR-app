import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { DetailsOnlyProduct } from '../src/components/product/DetailsOnlyProduct';
jest.mock('../src/components/passthrough/BankBehaviour', () => ({ ProductBankBehaviour: 'ProductBankBehaviour' }));
let mockCatalogue: any;
let mockPublicProduct: any;
const mockRequestExternalUrl = jest.fn();
jest.mock('../src/data/publicRateCatalogue', () => ({ usePublicRateCatalogue: () => ({ getProduct: () => mockPublicProduct }) }));
jest.mock('../src/hooks/useDetailsCatalogue', () => ({ useDetailsCatalogue: () => mockCatalogue }));
jest.mock('expo-router', () => ({ Stack: { Screen: 'StackScreen' } }));
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: mockRequestExternalUrl }) }));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Row: 'Row', Disclosure: 'Disclosure' }));
jest.mock('../src/components/product/ProductDetailParts', () => ({ DetailGroup: 'DetailGroup', OfficialLinks: 'OfficialLinks', ProductFacts: 'ProductFacts' }));
jest.mock('../src/components/product/ProductTermsDisclosure', () => ({ ProductTermsDisclosure: 'ProductTermsDisclosure' }));
jest.mock('../src/components/product/EligibilityAssessment', () => ({ EligibilityAssessment: 'EligibilityAssessment' }));
jest.mock('../src/components/product/SavingsPeriodCalculation', () => ({ SavingsPeriodCalculation: 'SavingsPeriodCalculation' }));
jest.mock('../src/components/product/ActivityPeriodCalculation', () => ({ ActivityPeriodCalculation: 'ActivityPeriodCalculation' }));

test.each(['HOME_LOANS', undefined, 'TRANS_AND_SAVINGS_ACCOUNTS'])('details-only calculator uses only explicit source category %s', async productCategory => {
  mockCatalogue = { details: { products: { product: { displayIdentity: { name: 'Savings named mortgage', ...(productCategory ? { productCategory } : {}) } } } }, manifest: { run_date: '2026-09-15' }, loading: false, retry: jest.fn() };
  let tree: any; await act(async () => { tree = TestRenderer.create(<DetailsOnlyProduct productKey="product" />); });
  expect(tree.root.findAllByType('ActivityPeriodCalculation')).toHaveLength(productCategory === 'TRANS_AND_SAVINGS_ACCOUNTS' ? 1 : 0);
  expect(tree.root.findAllByType('SavingsPeriodCalculation')).toHaveLength(productCategory === 'TRANS_AND_SAVINGS_ACCOUNTS' ? 1 : 0);
});

test('discovery-only legacy details preserve application availability and actual check dates', async () => {
  mockCatalogue = { details: { products: { product: {} } }, manifest: { run_date: '2026-09-15' }, loading: false };
  mockPublicProduct = { name: 'Unlisted product', section: 'Savings', providerName: 'Sample bank', status: 'legacy', programmeIds: [], freshness: {
    state: 'failed', checkedAt: '2026-09-12', lastSuccessAt: '2026-09-08', reasonCodes: [],
  } };
  let tree: any;
  try {
    await act(async () => { tree = TestRenderer.create(<DetailsOnlyProduct productKey="product" />); });
    const text = tree.root.findAllByType('AppText').map((entry: any) => entry.props.children).join(' ');
    expect(tree.root.findByType('ProductBankBehaviour').props).toMatchObject({ provider: 'Sample bank', section: 'Savings' });
    expect(text).toContain('No listed rate');
    expect(text).toContain('New applications: Unavailable');
    expect(text).toContain('Freshness: Failed · Checked 12 Sept 2026 · Last successful check 8 Sept 2026');
    expect(text).not.toContain('15 Sept 2026');
  } finally {
    mockPublicProduct = undefined;
    if (tree) act(() => tree.unmount());
  }
});

const buttons = (tree: any) => tree.root.findAllByType('Button').map((button: any) => button.props.title);
const button = (tree: any, title: string) => tree.root.findAllByType('Button').find((entry: any) => entry.props.title === title);

beforeEach(() => mockRequestExternalUrl.mockReset());

test('a public-only product with no lender links offers its source page, not a provider claim', async () => {
  mockCatalogue = { details: { products: { product: {} } }, manifest: { run_date: '2026-09-15' }, loading: false };
  mockPublicProduct = { name: 'Portfolio Code', status: 'current', programmeIds: [],
    sourceEvidence: { evidenceId: 'e1', url: 'https://www.mortgage-mart.com.au/portfolio-plus/', sha256: 'a', locator: 'rates' } };
  let tree: any;
  try {
    await act(async () => { tree = TestRenderer.create(<DetailsOnlyProduct productKey="product" />); });
    expect(buttons(tree)).toContain('Source page');
    expect(buttons(tree)).not.toContain('Provider website');
    act(() => button(tree, 'Source page').props.onPress());
    expect(mockRequestExternalUrl).toHaveBeenCalledWith({
      url: 'https://www.mortgage-mart.com.au/portfolio-plus/',
      purpose: 'lender_source',
      label: 'Product',
    });
  } finally {
    mockPublicProduct = undefined;
    if (tree) act(() => tree.unmount());
  }
});

test('a lender landing page still beats the public source page and keeps the provider label', async () => {
  mockCatalogue = { details: { products: { product: { links: { overview: 'https://www.mortgage-mart.com.au/' } } } }, manifest: { run_date: '2026-09-15' }, loading: false };
  mockPublicProduct = { name: 'Portfolio Code', status: 'current', programmeIds: [],
    sourceEvidence: { evidenceId: 'e1', url: 'https://www.mortgage-mart.com.au/portfolio-plus/', sha256: 'a', locator: 'rates' } };
  let tree: any;
  try {
    await act(async () => { tree = TestRenderer.create(<DetailsOnlyProduct productKey="product" />); });
    expect(buttons(tree)).toContain('Provider website');
    expect(buttons(tree)).not.toContain('Source page');
    act(() => button(tree, 'Provider website').props.onPress());
    expect(mockRequestExternalUrl).toHaveBeenCalledWith({
      url: 'https://www.mortgage-mart.com.au/',
      purpose: 'lender_source',
      label: 'Product',
    });
  } finally {
    mockPublicProduct = undefined;
    if (tree) act(() => tree.unmount());
  }
});
