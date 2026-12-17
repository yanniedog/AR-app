import type { DetailsPayload } from '../types';

// The only writer to this set is the JSON parser below. Object.isFrozen alone
// would also accept shallow copies with mutable entries or accessor properties.
const immutable = new WeakSet<object>();
export function fromConditionPage(value: unknown): boolean {
  return !!value && typeof value === 'object' && immutable.has(value);
}

/** Seal just the v1 occurrence records, while each bounded page is still private.
 * Every admitted field on an entry is a scalar. The product, standardized facts
 * and row membership can still change and are checked independently.
 * Inclusion here does not establish validity or publication provenance.
 */
export function parseConditionPage(text: string) {
  const parsed = JSON.parse(text) as DetailsPayload | { products: DetailsPayload['products'] };
  for (const key of Object.keys(parsed.products)) {
    const envelope = parsed.products[key]?.rateConditions;
    if (!envelope || typeof envelope !== 'object' || Array.isArray(envelope) ||
        !Array.isArray(envelope.entries) || envelope.entries.length > 1024) continue;
    for (const entry of envelope.entries) {
      if (entry && typeof entry === 'object') Object.freeze(entry);
    }
    Object.freeze(envelope.entries);
    Object.freeze(envelope);
    immutable.add(envelope);
  }
  return parsed;
}
