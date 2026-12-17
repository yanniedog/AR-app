import type { RateRow } from '../types';
import { jsonContentHash } from '../lib/jsonContentHash';
import { books } from './publishedLoadingCorrections.registry.json';

/**
 * Some v1 cores promoted a supplementary charge to an annual price. Their
 * independently loaded detail is not available on every offline start. Bind
 * corrections to the verified wire digest and every enumerable row field.
 * Source hashes identify the retained product responses, not app metadata.
 * A corrected revision of the same day automatically stops matching.
 */
export function publishedLoadingRows(
  day: string, coreSha256: string | null | undefined, rates: readonly RateRow[],
): Set<RateRow> {
  const excluded = new Set<RateRow>();
  if (!coreSha256) return excluded;
  const book = books.find(({ editions }) =>
    Object.hasOwn(editions, day) && (editions as Record<string, string | undefined>)[day] === coreSha256);
  if (!book) return excluded;
  const targets = new Map(book.charges.map(charge => [charge.productKey, charge]));
  for (const row of rates) {
    const charge = targets.get(row.product_key);
    if (charge && charge.rateIndex === row.rate_index && jsonContentHash(row) === charge.rowSha256) {
      excluded.add(row);
    }
  }
  return excluded;
}
