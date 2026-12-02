import type { RateRow } from '../types';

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

export const distinctRateProducts = (rows: readonly RateRow[]) => new Set(rows.map(row => row.product_key)).size;
