import type { StandardizedParsedCondition, StandardizedProductFact } from '../types';

/** Presentation only. Consume the output of existing scopedRateConditions. */
export interface ScopedConditionInput {
  status: 'available' | 'unavailable';
  reason?: string;
  sourceSha256: string | null;
  coreSha256: string | null;
  detailsSha256: string | null;
  generationId: string | null;
  entries: readonly {
    id: string; rateFamily: 'lending' | 'deposit'; rateIndex: number;
    rateSourcePointer: string; tierSourcePointer?: string; sourcePointer: string; text: string;
    parsedCondition?: StandardizedParsedCondition;
    conditionStatus?: StandardizedProductFact['conditionStatus'];
  }[];
}
export interface ConditionSourceReference {
  readonly conditionId: string;
  readonly sourceSha256: string;
  readonly coreSha256: string;
  readonly detailsSha256: string;
  readonly generationId: string | null;
  readonly rateFamily: 'lending' | 'deposit';
  readonly rateIndex: number;
  readonly rateSourcePointer: string;
  readonly tierSourcePointer: string | null;
  readonly sourcePointer: string;
}
export type NumericConditionBoundary =
  | { readonly state: 'known'; readonly value: number; readonly inclusive: boolean }
  | { readonly state: 'unspecified' };
export type PublishedNumericConditionFact =
  | { readonly kind: 'published-lvr-range'; readonly unit: 'percent'; readonly lower: NumericConditionBoundary; readonly upper: NumericConditionBoundary; readonly source: ConditionSourceReference }
  | { readonly kind: 'published-balance-range'; readonly unit: 'AUD'; readonly subject: 'balance' | 'deposit-balance' | 'loan-amount' | 'borrowing-amount'; readonly lower: NumericConditionBoundary; readonly upper: NumericConditionBoundary; readonly source: ConditionSourceReference }
  | { readonly kind: 'published-term-range'; readonly unit: 'months'; readonly subject: 'term' | 'deposit-term' | 'fixed-term' | 'loan-term'; readonly lower: NumericConditionBoundary; readonly upper: NumericConditionBoundary; readonly source: ConditionSourceReference };
export interface ScopedFinancialConditionPresentation {
  readonly state: 'admitted' | 'unverified';
  readonly eligibility: 'unassessed';
  readonly facts: readonly PublishedNumericConditionFact[];
  readonly unresolved: readonly { readonly kind: 'published-condition-unparsed'; readonly state: 'source-review-required'; readonly source: ConditionSourceReference }[];
}

const NUM = '(?:0|[1-9]\\d*)(?:\\.\\d+)?';
const CASH = '(?:[1-9]\\d{0,2}(?:,\\d{3})+|0|[1-9]\\d*)(?:\\.\\d{1,2})?';
const unspecified: NumericConditionBoundary = Object.freeze({ state: 'unspecified' });
function boundary(value: number, inclusive = true): NumericConditionBoundary { return { state: 'known', value, inclusive }; }
type BoundsMatcher = readonly [RegExp, (match: RegExpMatchArray, parse: (value: string) => number) => [NumericConditionBoundary, NumericConditionBoundary]];

function compileBoundsMatchers(numberPattern: string, suffix: string): readonly BoundsMatcher[] {
  const amount = `(${numberPattern})${suffix}`;
  return [
    [new RegExp(`^(?:from\\s+|between\\s+)?${amount}\\s+(?:to|and|[-–])\\s+${amount}$`, 'i'), (match, parse) => [boundary(parse(match[1])), boundary(parse(match[2]))]],
    [new RegExp(`^(?:up to|at most|maximum(?: of)?)\\s+${amount}$`, 'i'), (match, parse) => [unspecified, boundary(parse(match[1]))]],
    [new RegExp(`^(?:at least|minimum(?: of)?)\\s+${amount}$`, 'i'), (match, parse) => [boundary(parse(match[1])), unspecified]],
    [new RegExp(`^(?:less than|below)\\s+${amount}$`, 'i'), (match, parse) => [unspecified, boundary(parse(match[1]), false)]],
    [new RegExp(`^(?:greater than|above|over)\\s+${amount}$`, 'i'), (match, parse) => [boundary(parse(match[1]), false), unspecified]],
    [new RegExp(`^${amount}\\s+(?:or less|or below)$`, 'i'), (match, parse) => [unspecified, boundary(parse(match[1]))]],
    [new RegExp(`^${amount}\\s+(?:or more|or above)$`, 'i'), (match, parse) => [boundary(parse(match[1])), unspecified]],
    [new RegExp(`^(<=|<|>=|>|≤|≥)\\s*${amount}$`, 'i'), (match, parse) => {
      const value = parse(match[2]), inclusive = match[1] === '<=' || match[1] === '>=' || match[1] === '≤' || match[1] === '≥';
      return match[1] === '<=' || match[1] === '<' || match[1] === '≤'
        ? [unspecified, boundary(value, inclusive)]
        : [boundary(value, inclusive), unspecified];
    }],
  ];
}

const LVR_BOUNDS = compileBoundsMatchers(NUM, '%');
const CASH_BOUNDS = compileBoundsMatchers(CASH, '');
const TERM_BOUNDS = compileBoundsMatchers(NUM, '');
const CASH_GLOBAL_RE = new RegExp(CASH, 'g');
const TERM_UNIT_RE = /^(.+?)\s+(months?|years?)$/i;
const TERM_NUM_RE = new RegExp(`^${NUM}$`);
const DOLLAR_DIGIT_RE = /\$(?=\d)/g;
const LVR_PREFIX_RE = /^This rate is applicable to loans with an LVR /i;
const LOAN_FROM_PREFIX_RE = /^This rate is applicable to loans from /i;
const FOR_LVR_RE = /^(?:For\s+)?LVR\s+(.+)$/i;
const BALANCE_CLAUSE_RE = /^(Balance|Deposit balance|Loan amount|Borrowing amount)\s+(.+)$/i;
const TERM_CLAUSE_RE = /^(Term|Deposit term|Fixed term|Loan term)\s+(.+)$/i;
const HEX_64_RE = /^[a-f0-9]{64}$/;
const STANDARDIZED_HEX_RE = /^[a-f0-9]{12,64}$/;
const POINTER_RE = /^\/[A-Za-z0-9/]+$/;
const GENERATION_ID_RE = /^[A-Za-z0-9_.:-]{1,180}$/;

function validRange(lower: NumericConditionBoundary, upper: NumericConditionBoundary, maximum: number): boolean {
  const values = [lower, upper].filter((value): value is Extract<NumericConditionBoundary, { state: 'known' }> => value.state === 'known');
  return values.length > 0 && values.every(value => Number.isFinite(value.value) && value.value >= 0 && value.value <= maximum)
    && !(upper.state === 'known' && upper.value === 0 && !upper.inclusive)
    && !(lower.state === 'known' && lower.value === maximum && !lower.inclusive)
    && !(lower.state === 'known' && upper.state === 'known' && (lower.value > upper.value
      || (lower.value === upper.value && (!lower.inclusive || !upper.inclusive))));
}
function matchBounds(text: string, matchers: readonly BoundsMatcher[], parse: (value: string) => number): [NumericConditionBoundary, NumericConditionBoundary] | null {
  for (let i = 0; i < matchers.length; i++) {
    const [regex, build] = matchers[i];
    const match = regex.exec(text);
    if (match) return build(match, parse);
  }
  return null;
}
function parseCash(value: string): number {
  return Number(value.replace(/,/g, ''));
}
function parseAtomic(text: string, source: ConditionSourceReference): PublishedNumericConditionFact | null {
  if (text.length > 180 || /[\r\n]/.test(text)) return null;
  let clause = text.trim().replace(/\.$/, '').trim();
  if (source.rateFamily === 'lending') {
    clause = clause.replace(LVR_PREFIX_RE, 'LVR ')
      .replace(LOAN_FROM_PREFIX_RE, 'Loan amount from ');
  }
  const lvr = FOR_LVR_RE.exec(clause);
  if (lvr) {
    const range = matchBounds(lvr[1], LVR_BOUNDS, Number);
    return range && validRange(...range, 100) ? { kind: 'published-lvr-range', unit: 'percent', lower: range[0], upper: range[1], source } : null;
  }
  const balance = BALANCE_CLAUSE_RE.exec(clause);
  if (balance) {
    // Currency is explicit; unlabelled bare numerals do not become dollars.
    const remainder = balance[2].replace(DOLLAR_DIGIT_RE, '');
    const currencyCount = (balance[2].match(DOLLAR_DIGIT_RE) ?? []).length;
    const numericCount = (remainder.match(CASH_GLOBAL_RE) ?? []).length;
    if (!currencyCount || currencyCount !== numericCount) return null;
    const range = matchBounds(remainder, CASH_BOUNDS, parseCash);
    const subjects = { balance: 'balance', 'deposit balance': 'deposit-balance', 'loan amount': 'loan-amount', 'borrowing amount': 'borrowing-amount' } as const;
    return range && validRange(...range, 1_000_000_000_000) ? { kind: 'published-balance-range', unit: 'AUD', subject: subjects[balance[1].toLowerCase() as keyof typeof subjects], lower: range[0], upper: range[1], source } : null;
  }
  const term = TERM_CLAUSE_RE.exec(clause);
  if (!term) return null;
  // One explicit shared unit only. Mixed-unit or multi-clause text stays unresolved.
  const unit = TERM_UNIT_RE.exec(term[2]);
  if (!unit) return null;
  const multiplier = unit[2].toLowerCase().startsWith('year') ? 12 : 1;
  const parseTerm = (value: string) => Number(value) * multiplier;
  const range = matchBounds(unit[1], TERM_BOUNDS, parseTerm)
    ?? (TERM_NUM_RE.test(unit[1])
      ? [boundary(Number(unit[1]) * multiplier), boundary(Number(unit[1]) * multiplier)] as [NumericConditionBoundary, NumericConditionBoundary] : null);
  const subjects = { term: 'term', 'deposit term': 'deposit-term', 'fixed term': 'fixed-term', 'loan term': 'loan-term' } as const;
  return range && validRange(...range, 1200) && [range[0], range[1]].every(value => value.state === 'unspecified' || (Number.isSafeInteger(value.value) && value.value > 0))
    ? { kind: 'published-term-range', unit: 'months', subject: subjects[term[1].toLowerCase() as keyof typeof subjects], lower: range[0], upper: range[1], source } : null;
}

function parseDecimalNumber(raw: string | undefined): number | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(trimmed)) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
}

function parsedConditionToFact(
  parsed: StandardizedParsedCondition,
  source: ConditionSourceReference,
): PublishedNumericConditionFact | null {
  if (parsed.kind === 'winner_rate') return null;
  if (parsed.lower !== undefined && !Number.isFinite(parsed.lower.value)) return null;
  if (parsed.upper !== undefined && !Number.isFinite(parsed.upper.value)) return null;
  const multiplier = parsed.kind === 'term_range' && parsed.unit === 'years' ? 12 : 1;
  if (parsed.kind === 'term_range' && parsed.unit !== 'months' && parsed.unit !== 'years') {
    return null;
  }
  const lower = parsed.lower ? boundary(parsed.lower.value * multiplier, parsed.lower.inclusive) : unspecified;
  const upper = parsed.upper ? boundary(parsed.upper.value * multiplier, parsed.upper.inclusive) : unspecified;
  if (parsed.kind === 'lvr_range') {
    return validRange(lower, upper, 100)
      ? { kind: 'published-lvr-range', unit: 'percent', lower, upper, source }
      : null;
  }
  if (parsed.kind === 'balance_range' || parsed.kind === 'loan_amount_range') {
    const subject = parsed.subject === 'loan_amount' ? 'loan-amount' : 'balance';
    return validRange(lower, upper, 1_000_000_000_000)
      ? { kind: 'published-balance-range', unit: 'AUD', subject, lower, upper, source }
      : null;
  }
  if (parsed.kind === 'term_range') {
    return validRange(lower, upper, 1200) &&
      [lower, upper].every(value => value.state === 'unspecified' || (Number.isSafeInteger(value.value) && value.value > 0))
      ? { kind: 'published-term-range', unit: 'months', subject: 'term', lower, upper, source }
      : null;
  }
  return null;
}

/** This adapter does not replace publication/index/pointer/hash admission. */
export function scopedFinancialConditionFacts(model: ScopedConditionInput): ScopedFinancialConditionPresentation {
  const unverified: ScopedFinancialConditionPresentation = { state: 'unverified', eligibility: 'unassessed', facts: [], unresolved: [] };
  const hex = (value: unknown): value is string => typeof value === 'string' && HEX_64_RE.test(value);
  const standardizedHex = (value: unknown): value is string => typeof value === 'string' && STANDARDIZED_HEX_RE.test(value);
  if (model.status !== 'available' || !hex(model.sourceSha256) || !hex(model.coreSha256) || !hex(model.detailsSha256) || !model.entries.length) return unverified;
  const exact = model.entries[0];
  const pointer = (value: string): boolean => value.length <= 512 && POINTER_RE.test(value);
  const isEntryIdValid = (entry: ScopedConditionInput['entries'][number]): boolean =>
    entry.conditionStatus !== undefined || entry.parsedCondition !== undefined
      ? standardizedHex(entry.id)
      : hex(entry.id);
  if (!Number.isSafeInteger(exact.rateIndex) || exact.rateIndex < 1 || !['lending', 'deposit'].includes(exact.rateFamily)
    || model.entries.some(entry => entry.rateIndex !== exact.rateIndex || entry.rateFamily !== exact.rateFamily || !isEntryIdValid(entry)
      || !pointer(entry.rateSourcePointer) || !pointer(entry.sourcePointer) || (entry.tierSourcePointer !== undefined && !pointer(entry.tierSourcePointer)))) return unverified;
  const generationId = typeof model.generationId === 'string' && GENERATION_ID_RE.test(model.generationId) ? model.generationId : null;
  const facts: PublishedNumericConditionFact[] = [], unresolved: { kind: 'published-condition-unparsed'; state: 'source-review-required'; source: ConditionSourceReference }[] = [];
  for (const entry of model.entries) {
    const source: ConditionSourceReference = { conditionId: entry.id, sourceSha256: model.sourceSha256,
      coreSha256: model.coreSha256, detailsSha256: model.detailsSha256, generationId,
      rateFamily: entry.rateFamily, rateIndex: entry.rateIndex, rateSourcePointer: entry.rateSourcePointer,
      tierSourcePointer: entry.tierSourcePointer ?? null, sourcePointer: entry.sourcePointer };
    const isStandardizedEntry = entry.conditionStatus !== undefined || entry.parsedCondition !== undefined;
    const parsed = isStandardizedEntry
      ? (entry.conditionStatus === 'parsed' && entry.parsedCondition
          ? parsedConditionToFact(entry.parsedCondition, source)
          : null)
      : parseAtomic(entry.text, source);
    if (parsed) facts.push(parsed);
    else unresolved.push({ kind: 'published-condition-unparsed', state: 'source-review-required', source });
  }
  return { state: 'admitted', eligibility: 'unassessed', facts, unresolved };
}
