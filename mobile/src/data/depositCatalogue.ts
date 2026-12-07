import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import type { PublicProduct } from './publicRateModel';
import type { PublicRateCatalogueState } from './publicRateCatalogue';
import type { RateRow, SectionKey } from '../types';

/** All published tiers of each deposit product, including zero and unknown rates. */
export function depositProducts(rows: readonly RateRow[]) {
  const products = new Map<string, RateRow[]>();
  for (const row of rows) {
    const tiers = products.get(row.product_key);
    if (tiers) tiers.push(row);
    else products.set(row.product_key, [row]);
  }
  return [...products.values()].sort(([a], [b]) =>
    a.provider.localeCompare(b.provider) || a.product_name.localeCompare(b.product_name));
}

/** Order-independent receipt for the exact product groups and tier identities supplied to the list. */
export function depositMembershipDigest(groups: readonly RateRow[][]): string {
  const membership = groups.map(tiers => JSON.stringify([tiers[0].product_key,
    tiers.map(tier => tier.rate_index ?? null).sort((a, b) => (a ?? -1) - (b ?? -1))])).sort();
  return bytesToHex(sha256(utf8ToBytes(membership.join('\n'))));
}

export function publishedDepositInventory(rows: readonly RateRow[], section: SectionKey,
  catalogue: Pick<PublicRateCatalogueState, 'products' | 'status'>) {
  const keys = new Set(rows.map(row => row.product_key));
  const coreProducts = keys.size;
  const publicOnly: PublicProduct[] = [];
  if (catalogue.status === 'ready') for (const product of catalogue.products) {
    // Only current public catalogue membership can enlarge the published total.
    if (product.section === section && product.status === 'current' && !keys.has(product.productKey)) {
      keys.add(product.productKey);
      publicOnly.push(product);
    }
  }
  return { coreProducts, publicOnly, count: keys.size };
}

export const distinctRateProducts = (rows: readonly RateRow[]) => new Set(rows.map(row => row.product_key)).size;
