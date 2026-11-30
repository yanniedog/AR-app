import { productRatePageUrl } from '../src/lib/productPageUrl';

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
