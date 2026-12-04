import { lenderPageLookup, productRatePageUrl, productWebsiteTarget } from '../src/lib/productPageUrl';
import { productSourceUrl, productWebUrl } from '../src/components/product/ProductPageLink';

jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/hooks/useAuditExternalLinks', () => ({ useAuditExternalLinks: jest.fn() }));

describe('productWebUrl', () => {
  it('prefers the already validated overview page', () => {
    expect(productWebUrl({ overview: 'https://www.example.com.au/a' }, 'https://www.example.com.au/page')).toBe('https://www.example.com.au/page');
  });
  it('never returns documents or API hosts', () => {
    expect(productWebUrl({ overview: 'https://www.commbank.com.au/content/dam/commbank/personal/home-loans/fact-sheets/Fixed_Rate.pdf', fees: 'https://api.commbank.com.au/public' }, null)).toBeNull();
    expect(productWebUrl(undefined, null)).toBeNull();
  });
});

test('a product page beats a landing-page overview; the landing page is the last resort', () => {
  expect(productWebUrl({ overview: 'https://www.westpac.com.au/', fees: 'https://www.westpac.com.au/home-loans/fixed' } as never, null))
    .toBe('https://www.westpac.com.au/home-loans/fixed');
  expect(productWebUrl({ overview: 'https://www.westpac.com.au/' } as never, null)).toBe('https://www.westpac.com.au/');
});

test('a public-only product with no lender links uses the page its rate was read from, never a document or feed', () => {
  expect(productSourceUrl('https://www.mortgage-mart.com.au/portfolio-plus/')).toBe('https://www.mortgage-mart.com.au/portfolio-plus/');
  expect(productSourceUrl('https://www.mortgage-mart.com.au/')).toBe('https://www.mortgage-mart.com.au/');
  for (const url of ['https://www.commbank.com.au/rates.pdf', 'https://www.commbank.com.au/rates.csv', 'https://www.commbank.com.au/news.rss',
    'https://www.commbank.com.au/blog/feed', 'https://www.commbank.com.au/atom/', 'https://www.commbank.com.au/api/loans']) expect(productSourceUrl(url)).toBeNull();
  expect(productSourceUrl(null)).toBeNull();
  expect(productWebUrl({ overview: 'https://www.commbank.com.au/rates.csv', fees: 'https://www.commbank.com.au/news.xml' } as never, null)).toBeNull();
});

test('website membership and the detail action select the same lender destination', () => {
  const home = 'https://www.westpac.com.au/';
  const fees = home + 'personal-banking/bank-accounts/fees/';
  const apra = 'https://www.apra.gov.au/financial-claims-scheme';
  for (const [links, source, expected] of [
    [{overview:home}, null, home],
    [{overview:'http://www.westpac.com.au/'}, null, home],
    [{overview:home,fees}, null, fees],
    [{overview:apra,terms:fees}, null, fees],
    [{overview:apra}, home, home],
    [{}, fees, fees],
  ] as const) {
    expect(productRatePageUrl(links,source)).toBe(expected);
    expect(productWebsiteTarget(links,source)?.url).toBe(expected);
  }
  expect(productWebsiteTarget({overview:apra})).toEqual({url:apra,kind:'source'});
  for (const url of [apra, 'https://www.westpac.com.au/api/rates', home+'open-banking/products',
    'https://api.westpac.com.au/products',home+'prices.pdf',home+'blog/feed',home+'?token=private',
    'ftp://www.westpac.com.au/', '/product/local', 'https://unregistered.example/']) {
    expect(productRatePageUrl({overview:url},null)).toBeNull();
  }
  const source = jest.fn((key: string) => key === 'public' ? fees : undefined);
  const lookup = lenderPageLookup({homepage:{links:{overview:home}}} as never,source);
  expect(['homepage','missing','public','homepage'].filter(lookup)).toEqual(['homepage','public','homepage']);
  expect(source).toHaveBeenCalledTimes(2);
});
