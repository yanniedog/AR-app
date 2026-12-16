import { productRatePageUrl } from '../src/lib/productPageUrl';
jest.mock('../src/data/standardizedProductDetail', () => ({ getStandardizedDetail: (detail?: { standardized?: unknown }) => detail?.standardized ?? null }));

test('a lender product overview page counts as the rate page', () => {
  expect(productRatePageUrl({ overview: 'https://www.anz.com.au/personal/bank-accounts/savings-accounts/online-saver/' }))
    .toBe('https://www.anz.com.au/personal/bank-accounts/savings-accounts/online-saver/');
});

test('homepages, documents, API hosts and unregistered hosts do not count', () => {
  for (const overview of ['https://www.anz.com.au/', 'https://www.anz.com.au/terms.pdf',
    'https://api.anz.com.au/cds-au/v1/banking/products', 'https://example.com/savings']) {
    expect(productRatePageUrl({ overview })).toBeNull();
  }
  expect(productRatePageUrl({ terms: 'https://www.anz.com.au/personal/terms/' })).toBeNull();
  expect(productRatePageUrl(undefined)).toBeNull();
});

test('the page a public rate was read from counts when no overview qualifies', () => {
  expect(productRatePageUrl({ overview: 'https://www.anz.com.au/' }, 'https://www.anz.com.au/rates/'))
    .toBe('https://www.anz.com.au/rates/');
  expect(productRatePageUrl(undefined, 'https://example.com/rates/')).toBeNull();
});

test('standardized product pages count even without legacy links', () => {
  const { ratePageRowFilter } = jest.requireActual('../src/lib/productPageUrl') as typeof import('../src/lib/productPageUrl');
  const filter = ratePageRowFilter({
    std: { links: {}, standardized: { schemaVersion: 2, links: { productPageUrl: 'https://www.anz.com.au/personal/bank-accounts/savings-accounts/online-saver/', overview: 'https://www.anz.com.au/' } } },
    none: { links: {} },
  } as never)!;
  expect(filter({ product_key: 'std' })).toBe(true);
  expect(filter({ product_key: 'none' })).toBe(false);
});

test('shared addresses never transfer landing-page approval to an overview or vice versa', () => {
  const { ratePageRowFilter } = jest.requireActual('../src/lib/productPageUrl') as typeof import('../src/lib/productPageUrl');
  const url = 'https://www.anz.com.au/';
  const products = {
    overview: { links: { overview: url } },
    public: { links: {} },
    repeated: { links: { overview: url } },
    valid: { links: { overview: 'https://www.anz.com.au/personal/savings/' } },
  };
  for (const order of [['public', 'overview', 'repeated'], ['overview', 'public', 'repeated']]) {
    const filter = ratePageRowFilter(products, key => key === 'public' ? url : null)!;
    for (const product_key of order) expect(filter({ product_key })).toBe(product_key === 'public');
    expect(filter({ product_key: 'valid' })).toBe(true);
    expect(ratePageRowFilter(products)!({ product_key: 'public' })).toBe(false);
  }
});
