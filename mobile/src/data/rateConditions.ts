import { rowWork, type RowWorkControl } from './cooperativeRows';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import type { CorePayload, DetailsPayload, Manifest, RateConditionEntry, RateConditions, RateRow, SectionKey, StandardizedProductDetail } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';
import { verifiedDetailsSha } from './detailsIdentity';
import { isPublishedRateRow } from './rateRowIndex';
import { getStandardizedDetail } from './standardizedProductDetail';

export interface RateConditionContext { core: CorePayload | null; details: DetailsPayload | null; manifest: Manifest | null; coreIntegrity: CoreIntegrityContext | null }
export interface ScopedRateConditions {
  status: 'available' | 'unavailable'; reason: string; entries: RateConditionEntry[];
  sourceSha256: string | null; generationId: string | null; coreSha256: string | null; detailsSha256: string | null;
}
const hex = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const standardizedIdHex = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9]{12,64}$/.test(value);
const pointer = (value: unknown): value is string => typeof value === 'string' && value.length <= 512 && /^\/[A-Za-z0-9/]+$/.test(value);
const utf8Fits = (text: string, maxBytes: number): boolean => text.length * 3 <= maxBytes || utf8ToBytes(text).length <= maxBytes;
const ratePointerPattern = {
  deposit: /^((?:\/data)?)\/depositRates\/(?:0|[1-9][0-9]*)$/,
  lending: /^((?:\/data)?)\/lendingRates\/(?:0|[1-9][0-9]*)$/,
};
const tierPointerSuffix = /^\/tiers\/(?:0|[1-9][0-9]*)$/;
const conditionPointerSuffix = /^\/(?:additionalInfo|applicabilityConditions\/(?:(?:0|[1-9][0-9]*)\/)?additionalInfo)$/;
const keys = (value: object, allowed: string[]) => Object.keys(value).every(key => allowed.includes(key));
// Hashes are pure functions of these two strings. Reusing the hash never caches
// validation or provenance: mutations still pass every admission check below.
// Product cards and receipts revisit the same published clauses many times.
const conditionIds = new Map<string, string>();
export function rateConditionId(sourceSha: string, sourcePointer: string): string {
  const key = JSON.stringify([sourceSha, sourcePointer]);
  const cached = conditionIds.get(key);
  if (cached) {
    conditionIds.delete(key);
    conditionIds.set(key, cached);
    return cached;
  }
  const id = bytesToHex(sha256(utf8ToBytes(key)));
  if (key.length <= 1_024) {
    if (conditionIds.size >= 2_048) conditionIds.delete(conditionIds.keys().next().value!);
    conditionIds.set(key, id);
  }
  return id;
}
export function validRateConditions(value: unknown): value is RateConditions {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const e = value as RateConditions;
  if (!keys(e, ['schemaVersion', 'sourceSha256', 'entries']) || e.schemaVersion !== 1 || !hex(e.sourceSha256) || !Array.isArray(e.entries) || !e.entries.length || e.entries.length > 1024) return false;
  try { if (!utf8Fits(JSON.stringify(e), 1048576)) return false; } catch { return false; }
  const ids = new Set<string>();
  const ordinalPointers = new Map<string, string>(), pointerOrdinals = new Map<string, number>();
  let sourceRoot: string | undefined;
  for (const row of e.entries) {
    if (!row || !keys(row, ['id', 'rateFamily', 'rateIndex', 'rateSourcePointer', 'tierSourcePointer', 'sourcePointer', 'text']) || !hex(row.id) || ids.has(row.id) || !['deposit', 'lending'].includes(row.rateFamily) || !Number.isSafeInteger(row.rateIndex) || row.rateIndex < 1 ||
        !pointer(row.rateSourcePointer) || !pointer(row.sourcePointer) || typeof row.text !== 'string' || !row.text.trim() || !utf8Fits(row.text, 16384)) return false;
    const match = row.rateSourcePointer.match(ratePointerPattern[row.rateFamily]);
    if (!match) return false;
    const root = match[1] ?? '';
    if (sourceRoot !== undefined && sourceRoot !== root) return false;
    sourceRoot = root;
    const ordinal = `${row.rateFamily}:${row.rateIndex}`;
    if ((ordinalPointers.has(ordinal) && ordinalPointers.get(ordinal) !== row.rateSourcePointer) ||
        (pointerOrdinals.has(row.rateSourcePointer) && pointerOrdinals.get(row.rateSourcePointer) !== row.rateIndex)) return false;
    ordinalPointers.set(ordinal, row.rateSourcePointer); pointerOrdinals.set(row.rateSourcePointer, row.rateIndex);
    let base = row.rateSourcePointer;
    if (row.tierSourcePointer !== undefined) {
      if (!pointer(row.tierSourcePointer) || !row.tierSourcePointer.startsWith(base) || !tierPointerSuffix.test(row.tierSourcePointer.slice(base.length))) return false;
      base = row.tierSourcePointer;
    }
    const suffix = row.sourcePointer.slice(base.length);
    if (!row.sourcePointer.startsWith(`${base}/`) || !conditionPointerSuffix.test(suffix) ||
        row.id !== rateConditionId(e.sourceSha256, row.sourcePointer)) return false;
    ids.add(row.id);
  }
  return true;
}

type StandardizedConditionResult =
  | { valid: true; entries: RateConditionEntry[]; sourceSha256: string }
  | { valid: false }
  | null;

type StandardizedConditionIndex =
  | { sourceSha256: string; byRateIndex: Map<number, RateConditionEntry[]>; invalidIndices: Set<number> }
  | null;

function indexStandardizedRateConditions(
  standardized: StandardizedProductDetail,
  family: RateConditionEntry['rateFamily'],
): StandardizedConditionIndex {
  const sourceSha256 = standardized.sourceProvenance?.sourceSha256;
  if (!hex(sourceSha256)) return null;
  const byRateIndex = new Map<number, RateConditionEntry[]>();
  const seenIdsByIndex = new Map<number, Set<string>>();
  const invalidIndices = new Set<number>();
  for (const fact of standardized.facts) {
    if (fact.kind !== 'condition') continue;
    const rateIndices = fact.scope?.rateIndices;
    if (fact.scope?.rateFamily !== family || !rateIndices?.length) continue;
    const rateSourcePointer = fact.provenance?.rateSourcePointer;
    const sourcePointer = fact.provenance?.sourcePointer;
    const tierSourcePointer = fact.provenance?.tierSourcePointer;
    if (fact.parsedCondition?.kind === 'winner_rate' && !rateSourcePointer && !sourcePointer) continue;

    let base = rateSourcePointer;
    const validPointers =
      standardizedIdHex(fact.id)
      && pointer(rateSourcePointer)
      && ratePointerPattern[family].test(rateSourcePointer)
      && (tierSourcePointer === undefined || (
        pointer(tierSourcePointer)
        && tierSourcePointer.startsWith(rateSourcePointer)
        && tierPointerSuffix.test(tierSourcePointer.slice(rateSourcePointer.length))
        && Boolean((base = tierSourcePointer))
      ))
      && pointer(sourcePointer)
      && Boolean(base)
      && sourcePointer.startsWith(`${base}/`)
      && conditionPointerSuffix.test(sourcePointer.slice(base!.length));

    const rawText = validPointers
      ? (typeof fact.value === 'string' && fact.value.trim()
        ? fact.value
        : fact.condition?.trim()
          ? fact.condition
          : fact.label).trim()
      : '';
    const validFact = validPointers && Boolean(rawText) && utf8Fits(rawText, 16384);

    if (!validFact) {
      for (const rateIndex of rateIndices) invalidIndices.add(rateIndex);
      continue;
    }

    const handled = rateIndices.length > 1 ? new Set<number>() : null;
    for (const rateIndex of rateIndices) {
      if (handled) {
        if (handled.has(rateIndex)) continue;
        handled.add(rateIndex);
      }
      if (invalidIndices.has(rateIndex)) continue;
      let seenIds = seenIdsByIndex.get(rateIndex);
      if (!seenIds) {
        seenIds = new Set<string>();
        seenIdsByIndex.set(rateIndex, seenIds);
      }
      if (seenIds.has(fact.id)) {
        invalidIndices.add(rateIndex);
        continue;
      }
      seenIds.add(fact.id);
      const entry: RateConditionEntry = {
        id: fact.id,
        rateFamily: family,
        rateIndex,
        rateSourcePointer: rateSourcePointer!,
        ...(tierSourcePointer !== undefined ? { tierSourcePointer } : {}),
        sourcePointer: sourcePointer!,
        text: rawText,
        ...(fact.parsedCondition ? { parsedCondition: fact.parsedCondition } : {}),
        conditionStatus: fact.conditionStatus,
      };
      const list = byRateIndex.get(rateIndex);
      if (list) list.push(entry);
      else byRateIndex.set(rateIndex, [entry]);
    }
  }
  return { sourceSha256, byRateIndex, invalidIndices };
}

function readStandardizedRateConditions(
  standardized: StandardizedProductDetail,
  family: RateConditionEntry['rateFamily'],
  rateIndex: number,
): StandardizedConditionResult {
  const sourceSha256 = standardized.sourceProvenance?.sourceSha256;
  if (!hex(sourceSha256)) return null;
  const entries: RateConditionEntry[] = [];
  const seenIds = new Set<string>();
  for (const fact of standardized.facts) {
    if (fact.kind !== 'condition') continue;
    if (fact.scope?.rateFamily !== family || !fact.scope.rateIndices?.includes(rateIndex)) continue;
    const rateSourcePointer = fact.provenance?.rateSourcePointer;
    const sourcePointer = fact.provenance?.sourcePointer;
    const tierSourcePointer = fact.provenance?.tierSourcePointer;
    // Product-level winner disclosures without rate source pointers are not row-scoped condition entries.
    if (fact.parsedCondition?.kind === 'winner_rate' && !rateSourcePointer && !sourcePointer) continue;
    if (!standardizedIdHex(fact.id) || seenIds.has(fact.id)) return { valid: false };
    if (!pointer(rateSourcePointer) || !ratePointerPattern[family].test(rateSourcePointer)) return { valid: false };
    let base = rateSourcePointer;
    if (tierSourcePointer !== undefined) {
      if (!pointer(tierSourcePointer) || !tierSourcePointer.startsWith(base) || !tierPointerSuffix.test(tierSourcePointer.slice(base.length))) {
        return { valid: false };
      }
      base = tierSourcePointer;
    }
    if (!pointer(sourcePointer) || !sourcePointer.startsWith(`${base}/`) || !conditionPointerSuffix.test(sourcePointer.slice(base.length))) {
      return { valid: false };
    }
    const rawText = (typeof fact.value === 'string' && fact.value.trim()
      ? fact.value
      : fact.condition?.trim()
        ? fact.condition
        : fact.label).trim();
    if (!rawText || !utf8Fits(rawText, 16384)) return { valid: false };
    seenIds.add(fact.id);
    entries.push({
      id: fact.id,
      rateFamily: family,
      rateIndex,
      rateSourcePointer,
      ...(tierSourcePointer !== undefined ? { tierSourcePointer } : {}),
      sourcePointer,
      text: rawText,
      ...(fact.parsedCondition ? { parsedCondition: fact.parsedCondition } : {}),
      conditionStatus: fact.conditionStatus,
    });
  }
  return { valid: true, entries, sourceSha256 };
}

export function hasValidPublicationContext(section: SectionKey, context: RateConditionContext | undefined): boolean {
  const { core, details, manifest, coreIntegrity } = context ?? {};
  return Boolean(
    core && details && manifest && coreIntegrity
    && coreIntegrity.core === core
    && coreIntegrity.runDate === core.run_date
    && coreIntegrity.coreSha256 === manifest.files.core.sha256
    && hex(manifest.files.core.sha256)
    && hex(manifest.files.details.sha256)
    && verifiedDetailsSha(details) === manifest.files.details.sha256
    && core.run_date === details.run_date
    && core.run_date === manifest.run_date
    && core.sections[section],
  );
}

function readScopedRateConditions(row: RateRow, section: SectionKey, context: RateConditionContext | undefined,
  validate: typeof validRateConditions,
  lookup?: (value: RateConditions, family: RateConditionEntry['rateFamily'], index: number) => RateConditionEntry[],
  lookupStandardized?: (standardized: StandardizedProductDetail, family: RateConditionEntry['rateFamily'], index: number) => StandardizedConditionResult,
  publicationVerified?: boolean): ScopedRateConditions {
  const unavailable = (reason: string): ScopedRateConditions => ({ status: 'unavailable', reason, entries: [], sourceSha256: null, generationId: null, coreSha256: null, detailsSha256: null });
  if (!Number.isSafeInteger(row.rate_index) || row.rate_index! < 1) return unavailable('Rate conditions unavailable: an exact published rate index is required.');
  const { core, details, manifest } = context ?? {};
  if (publicationVerified === false || (publicationVerified === undefined && !hasValidPublicationContext(section, context))
      || !core || !details || !manifest || !isPublishedRateRow(core.sections[section].rates, row)) {
    return unavailable('Rate conditions unavailable: this rate and details are not verified from the same publication.');
  }
  const productDetail = details.products[row.product_key];
  const family = section === 'Mortgage' ? 'lending' : 'deposit';
  const standardized = getStandardizedDetail(productDetail);
  if (standardized) {
    const stdResult = lookupStandardized
      ? lookupStandardized(standardized, family, row.rate_index!)
      : readStandardizedRateConditions(standardized, family, row.rate_index!);
    if (stdResult) {
      if (!stdResult.valid) return unavailable('Rate conditions unavailable: the published condition record is invalid.');
      if (!stdResult.entries.length) {
        return unavailable('No rate-condition wording was supplied for this exact row. Eligibility remains unassessed.');
      }
      return {
        status: 'available',
        reason: 'Published wording for this exact rate row. This is not an eligibility decision.',
        entries: stdResult.entries,
        sourceSha256: stdResult.sourceSha256,
        generationId: manifest.payload_revision?.generation_id ?? null,
        coreSha256: manifest.files.core.sha256,
        detailsSha256: manifest.files.details.sha256,
      };
    }
  }
  const value = productDetail?.rateConditions;
  if (value === undefined) return unavailable('Rate conditions unavailable in this publication. This does not mean the rate is unconditional.');
  if (!validate(value)) return unavailable('Rate conditions unavailable: the published condition record is invalid.');
  const entries = lookup ? lookup(value, family, row.rate_index!)
    : value.entries.filter(entry => entry.rateFamily === family && entry.rateIndex === row.rate_index);
  if (!entries.length) return unavailable('No rate-condition wording was supplied for this exact row. Eligibility remains unassessed.');
  return { status: 'available', reason: 'Published wording for this exact rate row. This is not an eligibility decision.', entries,
    sourceSha256: value.sourceSha256, generationId: manifest.payload_revision?.generation_id ?? null,
    coreSha256: manifest.files.core.sha256, detailsSha256: manifest.files.details.sha256 };
}

export function scopedRateConditions(row: RateRow, section: SectionKey, context?: RateConditionContext): ScopedRateConditions {
  return readScopedRateConditions(row, section, context, validRateConditions);
}

/** One synchronous product batch shares envelope validation, never provenance
 * admission. No cache survives the call: subsequent mutations/replacements must
 * pass validation again, and every row still proves its exact source identity. */
export function scopedRateConditionsForRows(rows: readonly RateRow[], section: SectionKey,
  context?: RateConditionContext): ScopedRateConditions[] {
  return rows.map(scopedRateConditionsReader(section, context));
}

/** Cache lifetime is one preparation call, never a later publication/read. */
function scopedRateConditionsReader(section: SectionKey, context?: RateConditionContext) {
  const publicationVerified = hasValidPublicationContext(section, context);
  const validated = new Map<unknown, boolean>();
  const validate = (value: unknown): value is RateConditions => {
    let result = validated.get(value);
    if (result === undefined) { result = validRateConditions(value); validated.set(value, result); }
    return result;
  };
  const byEnvelope = new WeakMap<RateConditions, Map<number, RateConditionEntry[]>>();
  const byTier = (value: RateConditions, family: RateConditionEntry['rateFamily'], index: number) => {
    let tiers = byEnvelope.get(value);
    if (!tiers) {
      tiers = new Map();
      for (const entry of value.entries) {
        if (entry.rateFamily !== family) continue;
        const group = tiers.get(entry.rateIndex);
        if (group) group.push(entry);
        else tiers.set(entry.rateIndex, [entry]);
      }
      byEnvelope.set(value, tiers);
    }
    // Preserve independently owned result arrays even for repeated exact rows.
    return tiers.get(index)?.slice() ?? [];
  };
  // Share one admitted index across tiers of the same product, but re-admit after
  // cooperative yields when the facts array or provenance sha is replaced.
  type StandardizedCache = {
    facts: StandardizedProductDetail['facts'];
    sourceSha256: string | undefined;
    index: StandardizedConditionIndex;
  };
  const byStandardized = new WeakMap<StandardizedProductDetail, StandardizedCache>();
  const lookupStandardized = (
    standardized: StandardizedProductDetail,
    family: RateConditionEntry['rateFamily'],
    index: number,
  ): StandardizedConditionResult => {
    const sourceSha256 = standardized.sourceProvenance?.sourceSha256;
    const cached = byStandardized.get(standardized);
    let indexed = cached?.index;
    if (!cached || cached.facts !== standardized.facts || cached.sourceSha256 !== sourceSha256) {
      indexed = indexStandardizedRateConditions(standardized, family);
      byStandardized.set(standardized, {
        facts: standardized.facts,
        sourceSha256,
        index: indexed,
      });
    }
    if (!indexed) return null;
    if (indexed.invalidIndices.has(index)) return { valid: false };
    return {
      valid: true,
      entries: indexed.byRateIndex.get(index)?.slice() ?? [],
      sourceSha256: indexed.sourceSha256,
    };
  };
  return (row: RateRow) => readScopedRateConditions(row, section, context, validate, byTier, lookupStandardized, publicationVerified);
}

/** Yield within a large product while retaining its envelope validation/index. */
export async function scopedRateConditionsForRowsCooperatively(rows: readonly RateRow[], section: SectionKey,
  context?: RateConditionContext, control: RowWorkControl = {}): Promise<ScopedRateConditions[] | null> {
  const work = rowWork(control), read = scopedRateConditionsReader(section, context);
  const result: ScopedRateConditions[] = [];
  await work.pause();
  for (const row of rows) {
    if (work.cancelled()) return null;
    result.push(read(row));
    if (work.expired()) await work.pause();
  }
  return work.cancelled() ? null : result;
}
