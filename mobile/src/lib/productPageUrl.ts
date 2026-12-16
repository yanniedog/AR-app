import { StandardUrl } from './standardUrl';
import { trustedExternalUrl } from './trustedExternalUrl';
import type { ProductDetail } from '../types';
import { getStandardizedDetail } from '../data/standardizedProductDetail';

export const PRODUCT_WEB_KINDS = ['overview', 'fees', 'eligibility', 'terms', 'bundle'] as const;
const NON_PAGE_URL = /\.(?:pdf|json|xml|ya?ml|csv|rss|atom|txt)\/?$|(?:^|\/)(?:feed|rss|atom)(?:\/|$)/i;
const LANDING_PATH = /^\/(?:index\.(?:html?|php)\/?|home\/?|(?:en|en-au)\/?)?$/i;

/** A web page the app may open: not a document, feed or API host, and a landing page only when allowed. */
export function productPageUrl(url: string, allowLanding: boolean): string | null {
  const result = trustedExternalUrl({ url, purpose: 'lender_source', label: 'Product' });
  if (!result.ok) return null;
  let hostname: string, pathname: string;
  try { ({ hostname, pathname } = new StandardUrl(result.url)); pathname = decodeURIComponent(pathname); } catch { return null; }
  if (NON_PAGE_URL.test(pathname) || /^(?:apis?|cdr|cds|open-?banking)[.-]/i.test(hostname)
    || /(?:^|\/)(?:apis?|cds-au|open-?banking)(?:\/|$)/i.test(pathname)) return null;
  if (!allowLanding && LANDING_PATH.test(pathname)) return null;
  return result.url;
}

/**
 * An approved external page that shows this product's rate: the lender's own
 * product overview page (never a homepage, document, feed or API host), or the
 * page the public rate was read from.
 */
export function productRatePageUrl(links: ProductDetail['links'] | undefined, sourceUrl?: string | null): string | null {
  const overview = links?.overview ? productPageUrl(links.overview, false) : null;
  if (overview) return overview;
  return sourceUrl ? productPageUrl(sourceUrl, true) : null;
}

/**
 * Row predicate for "Only rates on lender website". Null (no restriction)
 * until product details are available, so missing details never empty a list.
 */
export function ratePageRowFilter(products: Record<string, ProductDetail> | null | undefined,
  sourceUrl?: (productKey: string) => string | null | undefined): ((row: { product_key: string }) => boolean) | null {
  if (!products) return null;
  const known = new Map<string, boolean>();
  // Many tiers and products share the same absolute URL. Reuse a decision
  // only inside this catalogue and only under the same landing-page rule.
  const overviewPages = new Map<string, boolean>();
  const sourcePages = new Map<string, boolean>();
  const approved = (url: string | null | undefined, allowLanding: boolean) => {
    if (!url) return false;
    const pages = allowLanding ? sourcePages : overviewPages;
    const cached = pages.get(url);
    if (cached !== undefined) return cached;
    const valid = productPageUrl(url, allowLanding) !== null;
    pages.set(url, valid);
    return valid;
  };
  return row => {
    let linked = known.get(row.product_key);
    if (linked === undefined) {
      const detail = products[row.product_key];
      // This predicate tests existence only. An approved overview suffices
      // without parsing the full standardized record for the same address.
      linked = approved(detail?.links?.overview, false);
      if (!linked) {
        const standardized = getStandardizedDetail(detail)?.links;
        linked = approved(standardized?.productPageUrl, true)
          || approved(standardized?.overview, false)
          || approved(sourceUrl?.(row.product_key), true);
      }
      known.set(row.product_key, linked);
    }
    return linked;
  };
}
