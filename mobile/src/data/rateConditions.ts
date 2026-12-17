import { rowWork, type RowWorkControl } from './cooperativeRows';
import { fromConditionPage } from './conditionPage';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import type { CorePayload, DetailsPayload, Manifest, RateConditionEntry, RateConditions, RateRow, SectionKey, StandardizedProductDetail } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';
import { verifiedDetailsSha } from './detailsIdentity';
import { isPublishedRateRow } from './rateRowIndex';
import { getStandardizedDetail, isValidStandardizedFact } from './standardizedProductDetail';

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
// Reuse the full v1 proof only by the identity of an immutable, parsed
// envelope. Never key it by product, edition date, rate index or claimed SHA.
const provedEnvelopes = new WeakSet<object>();
export function validRateConditions(value: unknown): value is RateConditions {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  if (provedEnvelopes.has(value)) return true;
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
  if (fromConditionPage(value)) provedEnvelopes.add(value);
  return true;
}

type StandardizedConditionResult =
  | { valid: true; entries: RateConditionEntry[]; sourceSha256: string }
  | { valid: false }
  | null;

type StandardizedConditionIndex =
  | { sourceSha256: string; byRateIndex: Map<number, RateConditionEntry[]>; invalidIndices: Set<number> }
  | 'invalid'
  | null;

type Family = RateConditionEntry['rateFamily'];
type Fact = StandardizedProductDetail['facts'][number];

// The flattened ordinal skips non-objects in the raw array. As the ordinal
// increases, the number of skipped slots cannot decrease or become negative.
function orderedSources(byRateIndex: Map<number, RateConditionEntry[]>) {
  let skipped = 0;
  for (const index of Array.from(byRateIndex.keys()).sort((a, b) => a - b)) {
    const pointer = byRateIndex.get(index)![0].rateSourcePointer;
    const rawIndex = Number(pointer.slice(pointer.lastIndexOf('/') + 1));
    const gap = rawIndex - (index - 1);
    if (!Number.isSafeInteger(rawIndex) || gap < skipped) return false;
    skipped = gap;
  }
  return true;
}

// Compare the producer's collapsed form, never rewrite the cited occurrence.
const groupedText = (text: string) => text.trim().replace(/\s+/g, ' ');
function occurrenceKey(entry: RateConditionEntry) {
  const tier = entry.tierSourcePointer?.slice(entry.rateSourcePointer.length) ?? null;
  return JSON.stringify([tier, groupedText(entry.text)]);
}

function supportedProjection(fact: Fact) {
  if (fact.conditionStatus === 'unparsed') {
    return fact.canonicalKey === 'condition.rate_scope' && fact.parsedCondition === undefined;
  }
  // Parsed facts may accompany shared wording. A single rate can recover its
  // own original citation, but a parsed bound is never copied to another rate.
  if (fact.conditionStatus !== 'parsed' || fact.scope?.rateIndices?.length !== 1) return false;
  switch (fact.parsedCondition?.kind) {
    case 'balance_range': return fact.canonicalKey === 'condition.balance';
    case 'loan_amount_range': return fact.canonicalKey === 'condition.amount';
    case 'lvr_range': return fact.canonicalKey === 'condition.lvr';
    case 'term_range': return fact.canonicalKey === 'condition.term';
    case 'winner_rate': return fact.canonicalKey === 'condition.winner_rate';
    default: return false;
  }
}

// Producer v2 groups equal wording across rates and retains only the first
// pointer. That pointer establishes the group, never another rate's citation.
function groupedWording(fact: Fact, family: Family, originals: Map<string, RateConditionEntry>) {
  const provenance = fact.provenance;
  const anchor = originals.get(provenance?.sourcePointer ?? '');
  const text = fact.condition;
  if (!anchor || !text || anchor.rateFamily !== family || groupedText(anchor.text) !== text
      || !fact.scope?.rateIndices?.includes(anchor.rateIndex)
      || provenance?.sourcePathBasis !== 'raw-cdr'
      || provenance.rateSourcePointer !== anchor.rateSourcePointer
      || provenance.tierSourcePointer !== anchor.tierSourcePointer
      || (fact.scope.tierSourcePointer !== undefined && fact.scope.tierSourcePointer !== anchor.tierSourcePointer)
      || (fact.value !== undefined && fact.value !== text)
      || !supportedProjection(fact) || fact.groupId !== `rate-scope:${family}`
      || !/^condition-[a-f0-9]{10}$/.test(fact.id)) return null;
  return occurrenceKey(anchor);
}

function matchGroupedOccurrences(entries: RateConditionEntry[], expected: Map<string, Fact['conditionStatus']>) {
  const observed = new Set<string>();
  const matched: RateConditionEntry[] = [];
  for (const entry of entries) {
    const key = occurrenceKey(entry);
    const status = expected.get(key);
    if (!status) return null;
    observed.add(key);
    // An explicit unresolved projection must not enter legacy numeric parsing.
    matched.push(status === 'unparsed' ? { ...entry, conditionStatus: status } : entry);
  }
  return observed.size === expected.size ? matched : null;
}

function indexGroupedConditions(
  facts: Fact[], family: Family, sourceSha256: string, original: RateConditions | undefined,
  validate: typeof validRateConditions,
): NonNullable<StandardizedConditionIndex> {
  const invalidIndices = new Set<number>();
  const byRateIndex = new Map<number, RateConditionEntry[]>();
  const originals = new Map<string, RateConditionEntry>();
  if (original?.sourceSha256 === sourceSha256 && validate(original)) {
    for (const entry of original.entries) {
      if (entry.rateFamily !== family) continue;
      originals.set(entry.sourcePointer, entry);
      const group = byRateIndex.get(entry.rateIndex);
      if (group) group.push(entry);
      else byRateIndex.set(entry.rateIndex, [entry]);
    }
  }
  const expected = new Map<number, Map<string, Fact['conditionStatus']>>();
  const validGroup = new Set(facts.map(fact => fact.id)).size === facts.length && orderedSources(byRateIndex);
  for (const fact of facts) {
    const key = validGroup && groupedWording(fact, family, originals);
    for (const index of fact.scope!.rateIndices!) {
      const keys = expected.get(index) ?? new Map<string, Fact['conditionStatus']>();
      if (!key || keys.has(key)) invalidIndices.add(index);
      else keys.set(key, fact.conditionStatus);
      expected.set(index, keys);
    }
  }
  // Require agreement both ways, including additional tier conditions. Keep
  // separate occurrences with identical wording and distinct original IDs.
  for (const [index, entries] of byRateIndex) {
    const expectedKeys = expected.get(index);
    const matched = expectedKeys && matchGroupedOccurrences(entries, expectedKeys);
    if (!matched) invalidIndices.add(index);
    else byRateIndex.set(index, matched);
  }
  for (const index of expected.keys()) if (!byRateIndex.has(index)) invalidIndices.add(index);
  return { sourceSha256, byRateIndex, invalidIndices };
}

function projectionScope(standardized: StandardizedProductDetail, family: Family) {
  const sourceSha256 = standardized.sourceProvenance?.sourceSha256;
  // Document admission is cached by identity. Recheck the facts themselves at
  // each index build in case a cooperative yield changed them in place.
  if (!Array.isArray(standardized.facts) || !standardized.facts.every(isValidStandardizedFact)) return 'invalid';
  const scoped = standardized.facts.filter(fact => fact.kind === 'condition'
    && fact.scope?.rateFamily === family && fact.scope.rateIndices?.length);
  // Never expand an anchor across ordinals, including malformed projections
  // whose group declaration survives but whose ID looks like a legacy hash.
  const grouped = scoped.some(fact => fact.id.startsWith('condition-') || fact.groupId?.startsWith('rate-scope:')
      || fact.scope!.rateIndices!.length > 1);
  if (!hex(sourceSha256)) return grouped ? 'invalid' : null;
  return { sourceSha256, scoped, grouped };
}

function indexStandardizedRateConditions(
  standardized: StandardizedProductDetail,
  family: Family, original: RateConditions | undefined, validate: typeof validRateConditions,
): StandardizedConditionIndex {
  const scope = projectionScope(standardized, family);
  if (!scope || scope === 'invalid') return scope;
  const { sourceSha256, scoped, grouped } = scope;
  if (grouped) {
    return indexGroupedConditions(scoped, family, sourceSha256, original, validate);
  }
  const byRateIndex = new Map<number, RateConditionEntry[]>();
  const seenIdsByIndex = new Map<number, Set<string>>();
  const invalidIndices = new Set<number>();
  for (const fact of scoped) {
    const rateIndices = fact.scope!.rateIndices!;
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

function copyOccurrence(entry: RateConditionEntry): RateConditionEntry {
  const parsed = entry.parsedCondition;
  if (!parsed) return { ...entry };
  return { ...entry, parsedCondition: {
    ...parsed,
    ...(parsed.lower ? { lower: { ...parsed.lower } } : {}),
    ...(parsed.upper ? { upper: { ...parsed.upper } } : {}),
  } };
}

function readIndexedConditions(indexed: StandardizedConditionIndex, index: number): StandardizedConditionResult {
  if (!indexed) return null;
  if (indexed === 'invalid' || indexed.invalidIndices.has(index)) return { valid: false };
  return { valid: true, entries: indexed.byRateIndex.get(index)?.map(copyOccurrence) ?? [], sourceSha256: indexed.sourceSha256 };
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
  lookupStandardized?: (standardized: StandardizedProductDetail, family: RateConditionEntry['rateFamily'], index: number, original?: RateConditions) => StandardizedConditionResult,
  publicationVerified?: boolean, conditionsVerified = true): ScopedRateConditions {
  const unavailable = (reason: string): ScopedRateConditions => ({ status: 'unavailable', reason, entries: [], sourceSha256: null, generationId: null, coreSha256: null, detailsSha256: null });
  if (!Number.isSafeInteger(row.rate_index) || row.rate_index! < 1) return unavailable('Rate conditions unavailable: an exact published rate index is required.');
  const { core, details, manifest } = context ?? {};
  if (publicationVerified === false || (publicationVerified === undefined && !hasValidPublicationContext(section, context))
      || !core || !details || !manifest || !isPublishedRateRow(core.sections[section].rates, row)) {
    return unavailable('Rate conditions unavailable: this rate and details are not verified from the same publication.');
  }
  if (!conditionsVerified) return unavailable('Rate conditions unavailable: the published condition record is invalid.');
  const productDetail = details.products[row.product_key];
  const family = section === 'Mortgage' ? 'lending' : 'deposit';
  const value = productDetail?.rateConditions;
  const standardized = getStandardizedDetail(productDetail);
  if (standardized) {
    const stdResult = lookupStandardized
      ? lookupStandardized(standardized, family, row.rate_index!, value)
      : readIndexedConditions(indexStandardizedRateConditions(standardized, family, value, validate), row.rate_index!);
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
  if (value === undefined) return unavailable('Rate conditions unavailable in this publication. This does not mean the rate is unconditional.');
  if (!validate(value)) return unavailable('Rate conditions unavailable: the published condition record is invalid.');
  const entries = lookup ? lookup(value, family, row.rate_index!)
    : value.entries.filter(entry => entry.rateFamily === family && entry.rateIndex === row.rate_index);
  if (!entries.length) return unavailable('No rate-condition wording was supplied for this exact row. Eligibility remains unassessed.');
  return { status: 'available', reason: 'Published wording for this exact rate row. This is not an eligibility decision.', entries: entries.map(copyOccurrence),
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

// The publication digest authenticates the installed object, but does not
// change if its contents are edited while a cooperative reader is suspended.
// Pin just the selected products' source fields before the first pause.
function conditionProjection(value?: StandardizedProductDetail): string | null {
  if (!value) return '';
  if (!Array.isArray(value.facts)) return 'no-facts';
  try {
    return JSON.stringify([value.sourceProvenance, value.facts.filter(fact => fact?.kind === 'condition')]);
  } catch { return null; }
}

function conditionSource(detail: DetailsPayload['products'][string] | undefined) {
  const projection = conditionProjection(detail?.standardized);
  const original = detail?.rateConditions;
  if (projection === null) return null;
  if (original === undefined) return { projection };
  const entries = original?.entries;
  // Preserve the projection proof even when an unrelated v1 envelope cannot
  // be captured. It must still fail closed if that envelope is required.
  if (!Array.isArray(entries) || entries.length > 1024) return { projection, invalidEnvelope: true };
  // Each v1 entry has only scalar fields. Copy the records, sharing immutable
  // strings instead of serializing an entire catalogue of source wording.
  return { projection, schemaVersion: original.schemaVersion, sourceSha256: original.sourceSha256,
    entries: entries.map(entry => ({ ...entry })) };
}

function unchangedSource(before: ReturnType<typeof conditionSource>, original: RateConditions | undefined,
  standardized: StandardizedProductDetail | undefined, standalone = false) {
  if (!before || before.projection !== conditionProjection(standardized)) return false;
  if (standalone) return true;
  if (before.invalidEnvelope) return false;
  if (!before.entries || !original) return !before.entries && !original;
  return before.schemaVersion === original.schemaVersion && before.sourceSha256 === original.sourceSha256
    && before.entries.length === original.entries.length
    && before.entries.every((entry, index) => {
      const current = original.entries[index];
      return entry.id === current.id && entry.rateFamily === current.rateFamily && entry.rateIndex === current.rateIndex
        && entry.sourcePointer === current.sourcePointer && entry.rateSourcePointer === current.rateSourcePointer
        && entry.tierSourcePointer === current.tierSourcePointer && entry.text === current.text;
    });
}

function pinConditions(rows: readonly RateRow[], section: SectionKey, context?: RateConditionContext) {
  const { core, details, manifest } = context ?? {};
  if (!core || !details || !manifest || !hasValidPublicationContext(section, context)) return null;
  const date = manifest.run_date, generation = manifest.payload_revision?.generation_id;
  const coreSha = manifest.files.core.sha256, detailSha = manifest.files.details.sha256;
  const products = new Map<string, ReturnType<typeof conditionSource>>();
  const selected = new WeakMap<RateRow, Pick<RateRow, 'product_key' | 'rate_index' | 'rate'>>();
  for (const row of rows) {
    const { product_key, rate_index, rate } = row;
    selected.set(row, { product_key, rate_index, rate });
    if (!products.has(product_key)) products.set(product_key, conditionSource(details.products[product_key]));
  }
  return {
    products,
    samePublication: () => context?.core === core && context.details === details && context.manifest === manifest
      && manifest.run_date === date && manifest.payload_revision?.generation_id === generation
      && manifest.files.core.sha256 === coreSha && manifest.files.details.sha256 === detailSha,
    sameRow(row: RateRow) {
      const initial = selected.get(row);
      return Boolean(initial && initial.product_key === row.product_key && initial.rate_index === row.rate_index && initial.rate === row.rate);
    },
  };
}

/** Cache lifetime is one synchronous slice, never a later publication/read. */
function scopedRateConditionsReader(section: SectionKey, context?: RateConditionContext,
  pinned?: ReturnType<typeof pinConditions>) {
  const publicationVerified = hasValidPublicationContext(section, context)
    && (pinned === undefined || Boolean(pinned?.samePublication()));
  const validated = new Map<unknown, RateConditions | null>();
  const validate = (value: unknown): value is RateConditions => {
    if (!validated.has(value)) {
      // Validate and index the same entries array. Read the legacy envelope
      // once per product in this slice, including when multiple tiers use it.
      const snapshot = fromConditionPage(value) ? value :
        value && typeof value === 'object' && !Array.isArray(value) ? { ...value } : null;
      validated.set(value, validRateConditions(snapshot) ? snapshot : null);
    }
    return Boolean(validated.get(value));
  };
  const checked = new Map<string, boolean>();
  function admitted(row: RateRow) {
    if (!publicationVerified || !pinned) return publicationVerified;
    if (!pinned.sameRow(row)) return false;
    const key = row.product_key;
    if (!checked.has(key)) {
      const detail = context!.details!.products[key];
      const original = detail?.rateConditions;
      // Use the same source selection as the synchronous reader. Only the
      // non-grouped standardized path can cite occurrences independently.
      const standardized = getStandardizedDetail(detail);
      const scope = standardized && projectionScope(standardized, section === 'Mortgage' ? 'lending' : 'deposit');
      const standalone = Boolean(scope && scope !== 'invalid' && !scope.grouped);
      checked.set(key, (standalone || original === undefined || validate(original))
        && unchangedSource(pinned.products.get(key) ?? null, validated.get(original) ?? undefined, detail?.standardized, standalone));
    }
    return checked.get(key)!;
  }
  const byEnvelope = new WeakMap<RateConditions, Map<number, RateConditionEntry[]>>();
  const byTier = (value: RateConditions, family: RateConditionEntry['rateFamily'], index: number) => {
    let tiers = byEnvelope.get(value);
    if (!tiers) {
      tiers = new Map();
      for (const entry of validated.get(value)!.entries) {
        if (entry.rateFamily !== family) continue;
        const group = tiers.get(entry.rateIndex);
        if (group) group.push(entry);
        else tiers.set(entry.rateIndex, [entry]);
      }
      byEnvelope.set(value, tiers);
    }
    return tiers.get(index) ?? [];
  };
  // One synchronous slice shares the index. At an asynchronous boundary the
  // same references may contain different facts, source pointers or wording.
  type StandardizedCache = {
    facts: StandardizedProductDetail['facts'];
    sourceSha256: string | undefined;
    original?: RateConditions;
    index: StandardizedConditionIndex;
  };
  const byStandardized = new WeakMap<StandardizedProductDetail, StandardizedCache>();
  const lookupStandardized = (
    standardized: StandardizedProductDetail,
    family: RateConditionEntry['rateFamily'],
    index: number, original?: RateConditions,
  ): StandardizedConditionResult => {
    const sourceSha256 = standardized.sourceProvenance?.sourceSha256;
    const cached = byStandardized.get(standardized);
    let indexed = cached?.index;
    if (!cached || cached.facts !== standardized.facts || cached.sourceSha256 !== sourceSha256 || cached.original !== original) {
      // Index the exact entries checked against the pre-yield snapshot.
      const source = validated.get(original) ?? original;
      indexed = indexStandardizedRateConditions(standardized, family, source, validRateConditions);
      byStandardized.set(standardized, {
        facts: standardized.facts,
        sourceSha256, original,
        index: indexed,
      });
    }
    return readIndexedConditions(indexed ?? null, index);
  };
  return (row: RateRow) => readScopedRateConditions(row, section, context, validate, byTier, lookupStandardized,
    publicationVerified, admitted(row));
}

/** Recheck publication, original occurrences and standardized facts after each yield. */
export async function scopedRateConditionsForRowsCooperatively(rows: readonly RateRow[], section: SectionKey,
  context?: RateConditionContext, control: RowWorkControl = {}): Promise<ScopedRateConditions[] | null> {
  const work = rowWork(control);
  const result: ScopedRateConditions[] = [];
  if (work.cancelled()) return null;
  const selected = rows.slice();
  const pinned = pinConditions(selected, section, context);
  await work.pause();
  let read = scopedRateConditionsReader(section, context, pinned);
  for (const row of selected) {
    if (work.cancelled()) return null;
    result.push(read(row));
    if (work.expired()) {
      await work.pause();
      read = scopedRateConditionsReader(section, context, pinned);
    }
  }
  return work.cancelled() ? null : result;
}
