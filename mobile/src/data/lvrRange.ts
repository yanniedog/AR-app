/** Existing canonical facets are (lo, hi]; >= preserves inclusive CDR minima. */
export interface LvrRange { lo: number; hi: number; inclusive: boolean; hiInclusive?: boolean }

export interface LvrRowLike {
  lvr_tier?: string;
  lvr_min?: number;
  lvr_min_inclusive?: boolean;
  lvr_max?: number;
  lvr_max_inclusive?: boolean;
}

/** A few lenders publish LVR as a ratio (0.7 for 70%); no LVR band is 1% or lower. */
export const lvrRatioToPercent = (n: number): number => (n > 0 && n <= 1 ? Number((n * 100).toPrecision(12)) : n);

/** `lvr_atleast_80` selects every band that reaches 80% or higher. */
export function benchmarkLvrFloor(tier: string | undefined | null): number | null {
  const match = /^lvr_atleast_(\d+(?:\.\d+)?)$/.exec(tier ?? '');
  const value = match ? Number(match[1]) : NaN;
  return value > 0 && value <= 100 ? value : null;
}

export function parseLvrRange(value: string | undefined): LvrRange | null {
  // A "%" in the published tier marks it as already a percentage.
  const asRatio = !(value ?? '').includes('%');
  const scale = (n: number): number => (asRatio ? lvrRatioToPercent(n) : n);
  const text = (value ?? '').trim().toLowerCase().replace(/^lvr_/, '').replace(/%/g, '')
    .replace(/^le/, '<=').replace(/^lt/, '<').replace(/^ge/, '>=').replace(/^gt/, '>')
    .replace(/^≤/, '<=').replace(/^≥/, '>=').replace(/(\d)p(?=\d)/g, '$1.');
  let match = /^(=|<=|<)?(\d+(?:\.\d+)?)$/.exec(text);
  if (match) {
    const hi = scale(Number(match[2]));
    return hi > 0 && hi <= 100 ? { lo: 0, hi, inclusive: false,
      ...(match[1] === '<' ? { hiInclusive: false } : {}) } : null;
  }
  match = /^(>=|>)?(\d+(?:\.\d+)?)\s*[-–_]\s*(<=|<)?(\d+(?:\.\d+)?)$/.exec(text);
  if (match) {
    const ratio = asRatio && Number(match[4]) <= 1;
    const lo = ratio ? lvrRatioToPercent(Number(match[2])) : Number(match[2]), hi = ratio ? lvrRatioToPercent(Number(match[4])) : Number(match[4]), inclusive = match[1] === '>=';
    return lo >= 0 && hi <= 100 && (lo < hi || (inclusive && match[3] !== '<' && lo === hi))
      ? { lo, hi, inclusive, ...(match[3] === '<' ? { hiInclusive: false } : {}) } : null;
  }
  match = /^(>=|>)(\d+(?:\.\d+)?)$|^(\d+(?:\.\d+)?)\+$/.exec(text);
  if (!match) return null;
  const lo = scale(Number(match[2] ?? match[3]));
  return lo >= 0 && lo <= 100 ? { lo, hi: Infinity, inclusive: match[1] === '>=' } : null;
}

export function hasLvrBounds(row: LvrRowLike): boolean {
  return row.lvr_min !== undefined || row.lvr_max !== undefined
    || row.lvr_min_inclusive !== undefined || row.lvr_max_inclusive !== undefined;
}

export function lvrRangeForRow(row: LvrRowLike | null | undefined): LvrRange | null {
  if (!row) return null;
  const hasMin = typeof row.lvr_min === 'number' && Number.isFinite(row.lvr_min);
  const hasMax = typeof row.lvr_max === 'number' && Number.isFinite(row.lvr_max);
  if ((row.lvr_min !== undefined && !hasMin) || (row.lvr_max !== undefined && !hasMax)
    || (row.lvr_min_inclusive !== undefined && (!hasMin || typeof row.lvr_min_inclusive !== 'boolean'))
    || (row.lvr_max_inclusive !== undefined && (!hasMax || typeof row.lvr_max_inclusive !== 'boolean'))) {
    return null;
  }
  if (hasMin || hasMax) {
    const lo = hasMin ? (row.lvr_min as number) : 0;
    const hi = hasMax ? (row.lvr_max as number) : Infinity;
    const inclusive = row.lvr_min_inclusive ?? (lo > 0);
    const hiInclusive = row.lvr_max_inclusive ?? true;
    const validHi = hi === Infinity || (hi > 0 && hi <= 100);
    if (lo >= 0 && lo <= 100 && validHi && (lo < hi || (inclusive && hiInclusive && lo === hi))) {
      return { lo, hi, inclusive, ...(hiInclusive === false ? { hiInclusive: false } : {}) };
    }
    return null;
  }
  return parseLvrRange(row.lvr_tier);
}

/** Numeric endpoints are percentages, even below one. The saved interval grammar excludes exponents. */
function decimalPercent(value: number): string {
  const [mantissa, exponent] = String(value).split('e-');
  return exponent ? '0.' + '0'.repeat(Number(exponent) - 1) + mantissa.replace('.', '') : mantissa;
}

/** The v1 cohort wire has one LVR facet. Materialise the authoritative interval
 * before grouping so a conflicting display label cannot broaden eligibility. */
export function historyLvrTier(row: LvrRowLike): string | null {
  if (!hasLvrBounds(row)) return row.lvr_tier ?? null;
  const range = lvrRangeForRow(row);
  if (!range) throw new Error('Invalid mortgage LVR endpoints');
  const lower = (range.inclusive ? '>=' : '>') + decimalPercent(range.lo);
  const upper = range.hi === Infinity ? '' : (range.hiInclusive === false ? '-<' : '-<=') + decimalPercent(range.hi);
  return 'lvr_' + lower + upper + '%';
}

export function lvrRangeContains(range: LvrRange, value: number): boolean {
  return Number.isFinite(value) && value > 0 &&
    (range.hiInclusive === false ? value < range.hi : value <= range.hi) &&
    (range.inclusive ? value >= range.lo : value > range.lo);
}

function matchesAvailableLvrRange(
  available: LvrRange | null,
  rawValue: string | undefined | null,
  selected: readonly string[],
): boolean {
  if (rawValue != null && selected.includes(rawValue)) return true;
  if (!available) return false;
  return selected.some(tier => {
    if (tier === '>90') return available.hi > 90;
    // Benchmark key: the available band reaches the user's LVR or goes above it.
    const floor = benchmarkLvrFloor(tier);
    if (floor !== null) return available.hi > floor || (available.hi === floor && available.hiInclusive !== false);
    const required = parseLvrRange(tier);
    if (!required) return false;
    const first = required.inclusive ? required.lo : Math.round((required.lo + 0.01) * 100) / 100;
    const coversUpper = required.hi < available.hi
      || (required.hi === available.hi && (required.hiInclusive === false || available.hiInclusive !== false))
      || (tier === '<60' && available.hi >= 59.99 && available.hiInclusive !== false);
    return lvrRangeContains(available, first) && coversUpper;
  });
}

/** Require the whole selected band at the CDR's 0.01% steps. Unknown LVR rows
 * match only an explicitly selected identical facet, never a numeric band. */
export function matchesLvrTier(value: string | undefined | null, selected: readonly string[] | undefined): boolean {
  if (!selected?.length) return true;
  return matchesAvailableLvrRange(parseLvrRange(value ?? undefined), value, selected);
}

export function matchesLvrRow(row: LvrRowLike | undefined | null, selected: readonly string[] | undefined): boolean {
  if (!selected?.length) return true;
  if (!row) return false;
  const available = lvrRangeForRow(row);
  return matchesAvailableLvrRange(available, hasLvrBounds(row) ? undefined : row.lvr_tier, selected);
}
