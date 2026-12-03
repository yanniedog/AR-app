import { isLenderHost } from './registeredLenderHosts';
import { StandardUrl } from './standardUrl';
import { trustedExternalUrl } from './trustedExternalUrl';
import type { ProductDetail } from '../types';

export const PRODUCT_WEB_KINDS = ['overview', 'fees', 'eligibility', 'terms', 'bundle'] as const;
const NON_PAGE_URL = /\.(?:pdf|json|xml|ya?ml|csv|rss|atom|txt)\/?$|(?:^|\/)(?:feed|rss|atom)(?:\/|$)/i;
const LANDING_PATH = /^\/(?:index\.(?:html?|php)\/?|home\/?|(?:en|en-au)\/?)?$/i;

type Page = { url: string; lender: boolean; landing: boolean };

function classifyPage(url: string): Page | null {
  const result = trustedExternalUrl({ url, purpose: 'lender_source', label: 'Product' });
  if (!result.ok) return null;
  let pathname: string;
  try { pathname = decodeURIComponent(new StandardUrl(result.url).pathname); } catch { return null; }
  if (NON_PAGE_URL.test(pathname) || /^(?:apis?|cdr|cds|open-?banking)[.-]/i.test(result.host)
    || /(?:^|\/)(?:apis?|cdr|cds-au|open-?banking)(?:\/|$)/i.test(pathname)) return null;
  return { url: result.url, lender: isLenderHost(result.host), landing: LANDING_PATH.test(pathname) };
}

export function productPageUrl(url: string, allowLanding: boolean): string | null {
  const page = classifyPage(url);
  return page && (allowLanding || !page.landing) ? page.url : null;
}

/** The lender's own web page for the product: the product overview when it is a
 * real page, otherwise any other approved lender link, otherwise the overview
 * even when it is a landing page. Documents, feeds and API hosts never qualify. */
export function productWebUrl(links: ProductDetail['links'] | undefined, preferred: string | null): string | null {
  if (preferred) return preferred;
  const candidates = PRODUCT_WEB_KINDS.flatMap(kind => links?.[kind] ? [links[kind] as string] : []);
  for (const allowLanding of [false, true]) for (const url of candidates) {
    const page = productPageUrl(url, allowLanding);
    if (page) return page;
  }
  return null;
}

/** A product with no lender links (public-only) falls back to the page its rate was read from, shown as a source. */
export function productSourceUrl(url: string | null | undefined): string | null {
  return url ? productPageUrl(url, false) ?? productPageUrl(url, true) : null;
}

export type ProductWebTarget = { url: string; kind: 'provider' | 'source' };

export function productWebsiteTarget(links: ProductDetail['links'], sourceUrl?: string | null,
  overview = links?.overview): ProductWebTarget | null {
  const candidates = PRODUCT_WEB_KINDS.map(kind => links?.[kind]);
  if (overview && overview !== links?.overview) candidates.unshift(overview);
  let lenderHome: Page | null = null;
  let supplementary: Page | null = null;
  for (const candidate of candidates) {
    const page = candidate && classifyPage(candidate);
    if (!page) continue;
    if (page.lender && !page.landing) return { url: page.url, kind: 'provider' };
    if (page.lender) lenderHome ??= page;
    else if (!supplementary || supplementary.landing) supplementary = page;
  }
  if (lenderHome) return { url: lenderHome.url, kind: 'provider' };
  const source = sourceUrl ? classifyPage(sourceUrl) : null;
  if (source?.lender) return { url: source.url, kind: 'source' };
  if (supplementary) return { url: supplementary.url, kind: 'provider' };
  return source ? { url: source.url, kind: 'source' } : null;
}

export function productRatePageUrl(links: ProductDetail['links'], sourceUrl?: string | null): string | null {
  const target = productWebsiteTarget(links, sourceUrl);
  return target && isLenderHost(new StandardUrl(target.url).hostname) ? target.url : null;
}

export function lenderPageLookup(products: Record<string, ProductDetail> | null | undefined,
  sourceUrl?: (key: string) => string | null | undefined): (productKey: string) => boolean {
  // Many tiers and products share one website. Parse each candidate URL only
  // once per publication and membership lookup, including negative results.
  const urls = new Map<string, boolean>();
  const keys = new Map<string, boolean>();
  function isLenderPage(url?: string | null): boolean {
    if (!url) return false;
    const cached = urls.get(url);
    if (cached !== undefined) return cached;
    const lender = classifyPage(url)?.lender === true;
    urls.set(url, lender);
    return lender;
  }
  return key => {
    const cached = keys.get(key);
    if (cached !== undefined) return cached;
    const links = products?.[key]?.links;
    const available = PRODUCT_WEB_KINDS.some(kind => isLenderPage(links?.[kind])) || isLenderPage(sourceUrl?.(key));
    keys.set(key, available);
    return available;
  };
}

export function ratePageRowFilter(products: Record<string, ProductDetail> | null | undefined,
  sourceUrl?: (key: string) => string | null | undefined) {
  const included = lenderPageLookup(products, sourceUrl);
  return (row: { product_key: string }) => included(row.product_key);
}
