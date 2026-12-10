import type { LegacyProductAliasMap } from '../contracts/v3/canonicalCoreAdapter';
import type { CorePayload, RateRow, SectionKey } from '../types';
import { toFraction } from './format';
import { rowsForProductKey } from './rateRowIndex';
import { bindCurrentPublicRow, payableRateForRow, publicRecommendationRowsForProduct, publishedRowsForBalance, resolveRowPublicRate,
  rowWithPublicResolution, type PublicCatalogueView } from './publicRateIntegration';
import type { RateScenario } from './publicRateModel';
import { publicOfferRefId } from './publicOfferIdentity';

export interface SavedRateRef {
  schemaVersion: 1 | 2;
  id: string;
  scope: 'rate' | 'product';
  productKey: string;
  rateIndex: number | null;
  savedAt: string;
  savedRate: number | null;
  offerId?: string;
  programmeId?: string;
}

export interface ResolvedSavedRate {
  ref: SavedRateRef;
  row: RateRow;
  section: SectionKey;
}

export function unresolvedSavedRateRefs(
  refs: readonly SavedRateRef[],
  resolved: readonly ResolvedSavedRate[],
): SavedRateRef[] {
  const resolvedIds = new Set(resolved.map((item) => item.ref.id));
  return refs.filter((ref) => !resolvedIds.has(ref.id));
}

export function savedRateId(productKey: string, rateIndex: number | null, scope: SavedRateRef['scope'], offerId?: string): string {
  if (scope === 'rate' && offerId) return publicOfferRefId('rate', productKey, offerId);
  return scope === 'rate' && rateIndex != null
    ? `rate:${productKey}:${rateIndex}`
    : `product:${productKey}`;
}

export function makeSavedRateRef(
  row: RateRow,
  scope: SavedRateRef['scope'] = 'rate',
  savedAt = new Date().toISOString(),
): SavedRateRef {
  if (scope === 'rate' && (row.exact_alert_eligible === false || !Number.isInteger(row.rate_index) && !row.public_offer_id)) {
    throw new RangeError('An exact saved rate requires an integer rate_index');
  }
  const exact = scope === 'rate';
  const rateIndex = exact && Number.isInteger(row.rate_index) ? row.rate_index! : null;
  return {
    schemaVersion: exact && row.public_offer_id ? 2 : 1,
    id: savedRateId(row.product_key, rateIndex, exact ? 'rate' : 'product', row.public_offer_id),
    scope: exact ? 'rate' : 'product',
    productKey: row.product_key,
    rateIndex,
    savedAt,
    savedRate: exact ? toFraction(row.rate) : null,
    ...(exact && row.public_offer_id ? { offerId: row.public_offer_id } : {}),
    ...(exact && row.public_programme_id ? { programmeId: row.public_programme_id } : {}),
  };
}

export function makeLegacySavedRateRef(productKey: string, savedAt = new Date().toISOString()): SavedRateRef {
  return {
    schemaVersion: 1,
    id: savedRateId(productKey, null, 'product'),
    scope: 'product',
    productKey,
    rateIndex: null,
    savedAt,
    savedRate: null,
  };
}

export function normalizeSavedRates(raw: unknown, legacyFavorites: unknown = []): SavedRateRef[] {
  const out = new Map<string, SavedRateRef>();
  if (Array.isArray(raw)) {
    for (const value of raw) {
      if (!value || typeof value !== 'object') continue;
      const item = value as Partial<SavedRateRef>;
      if (typeof item.productKey !== 'string' || !item.productKey) continue;
      if (item.scope === 'rate' && !Number.isInteger(item.rateIndex) && !item.offerId) continue;
      const scope = item.scope === 'rate' ? 'rate' : 'product';
      const rateIndex = scope === 'rate' && Number.isInteger(item.rateIndex) ? Number(item.rateIndex) : null;
      const ref: SavedRateRef = {
        schemaVersion: scope === 'rate' && typeof item.offerId === 'string' && item.offerId ? 2 : 1,
        id: savedRateId(item.productKey, rateIndex, scope, typeof item.offerId === 'string' ? item.offerId : undefined),
        scope,
        productKey: item.productKey,
        rateIndex,
        savedAt: typeof item.savedAt === 'string' && item.savedAt ? item.savedAt : new Date(0).toISOString(),
        savedRate:
          scope === 'rate' && typeof item.savedRate === 'number' && Number.isFinite(item.savedRate)
            ? item.savedRate
            : null,
        ...(scope === 'rate' && typeof item.offerId === 'string' && item.offerId ? { offerId: item.offerId } : {}),
        ...(scope === 'rate' && typeof item.programmeId === 'string' && item.programmeId ? { programmeId: item.programmeId } : {}),
      };
      out.set(ref.id, ref);
    }
  }
  if (Array.isArray(legacyFavorites)) {
    for (const key of legacyFavorites) {
      if (typeof key !== 'string' || !key) continue;
      const legacy = makeLegacySavedRateRef(key, new Date(0).toISOString());
      if (![...out.values()].some((ref) => ref.productKey === key)) out.set(legacy.id, legacy);
    }
  }
  return [...out.values()];
}

/**
 * Move product-scoped v1 identities onto canonical v3 product UIDs. The v3
 * contract does not carry a proof linking legacy rate indexes to canonical
 * rate UIDs, so exact legacy saves deliberately downgrade to a product save
 * instead of attaching the user's saved value to an unrelated tier.
 */
export function migrateSavedRateProductAliases(
  refs: readonly SavedRateRef[],
  aliases: LegacyProductAliasMap,
): SavedRateRef[] {
  const migrated = new Map<string, SavedRateRef>();
  for (const ref of refs) {
    const target = aliases.get(ref.productKey);
    const next = target
      ? {
          ...ref,
          id: savedRateId(target.productKey, null, 'product'),
          scope: 'product' as const,
          productKey: target.productKey,
          rateIndex: null,
          savedRate: null,
        }
      : ref;
    if (next.scope === 'product') {
      for (const [id, existing] of migrated) {
        if (existing.productKey === next.productKey) migrated.delete(id);
      }
      if (!migrated.has(next.id)) migrated.set(next.id, next);
    } else if (!migrated.has(savedRateId(next.productKey, null, 'product'))) {
      migrated.set(next.id, next);
    }
  }
  return [...migrated.values()];
}

export function isSavedRate(
  refs: readonly SavedRateRef[],
  productKey: string,
  rateIndex: number | null,
  offerId?: string,
): boolean {
  return refs.some(
    (ref) =>
      ref.productKey === productKey &&
      (ref.scope === 'product' || (ref.scope === 'rate' && (offerId ? ref.offerId === offerId
        : !ref.offerId && rateIndex != null && ref.rateIndex === rateIndex))),
  );
}

export function toggleSavedRateRefs(
  refs: readonly SavedRateRef[],
  row: RateRow,
  scope: SavedRateRef['scope'] = 'rate',
): SavedRateRef[] {
  const next = makeSavedRateRef(row, scope);
  if (refs.some((ref) => ref.id === next.id)) {
    return refs.filter((ref) => ref.id !== next.id);
  }
  // A migrated product-scoped save is what makes every variant appear selected.
  // Tapping one of those selected stars must clear that all-variant save first,
  // rather than adding an exact save underneath an indefinitely selected star.
  if (scope === 'rate' && refs.some((ref) => ref.scope === 'product' && ref.productKey === row.product_key)) {
    return refs.filter((ref) => !(ref.scope === 'product' && ref.productKey === row.product_key));
  }
  if (scope === 'product') {
    return [...refs.filter((ref) => ref.productKey !== row.product_key), next];
  }
  return [...refs, next];
}

export function resolveSavedRates(core: CorePayload, refs: readonly SavedRateRef[], catalogue?: PublicCatalogueView,
  scenarioFor: (section: SectionKey) => RateScenario = () => ({})): ResolvedSavedRate[] {
  const resolved: ResolvedSavedRate[] = [];
  if (!refs.length) return resolved;
  const sections = Object.entries(core.sections) as [SectionKey, CorePayload['sections'][SectionKey]][];
  const candidates = new Map<SectionKey, Map<string, RateRow[]>>();
  for (const ref of refs) {
    let fallback: ResolvedSavedRate | null = null;
    for (const [section, data] of sections) {
      const sectionScenario = scenarioFor(section);
      let sectionCandidates = candidates.get(section);
      if (!sectionCandidates) { sectionCandidates = new Map(); candidates.set(section, sectionCandidates); }
      let rows = sectionCandidates.get(ref.productKey);
      if (!rows) {
        rows = catalogue && catalogue.status !== 'unavailable'
          ? publicRecommendationRowsForProduct(data?.rates ?? [], catalogue, section, sectionScenario, ref.productKey, true)
          : publishedRowsForBalance(rowsForProductKey(data?.rates ?? [], ref.productKey), sectionScenario.balance);
        sectionCandidates.set(ref.productKey, rows);
      }
      for (const original of rows) {
        const bound = catalogue ? bindCurrentPublicRow(original, catalogue) : original;
        const resolution = catalogue ? resolveRowPublicRate(bound, catalogue, sectionScenario) : undefined;
        const row = resolution && payableRateForRow(bound, resolution) !== null
          ? rowWithPublicResolution(bound, resolution) : bound;
        const candidate = { ref, row, section };
        if (
          ref.scope === 'rate' &&
          row.exact_alert_eligible !== false &&
          (ref.offerId ? row.public_offer_id === ref.offerId && (!ref.programmeId || row.public_programme_id === ref.programmeId)
            : (!catalogue || catalogue.status === 'unavailable') && row.rate_index === ref.rateIndex)
        ) {
          resolved.push(candidate);
          fallback = null;
          break;
        }
        if (ref.scope === 'product') fallback ??= candidate;
      }
      if (resolved.at(-1)?.ref.id === ref.id) break;
    }
    if (fallback) resolved.push(fallback);
  }
  return resolved;
}
