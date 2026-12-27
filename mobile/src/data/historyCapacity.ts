import { isValidCalendarDate } from '../lib/calendarDate';

/** Match the published ready/portable-history resource ceilings. Never prune
 * revision receipts or silently truncate a date/series to get under a ceiling. */
export const HISTORY_CAPACITY = { days: 5000, products: 100_000, cells: 10_000_000 } as const;

export class HistoryCapacityError extends Error {
  constructor(part: string) {
    super(`Historical ${part} exceeds capacity; no replacement checkpoint published`);
    this.name = 'HistoryCapacityError';
  }
}

export function assertCapacityCount(count: number, limit: number, part: string): void {
  if (!Number.isSafeInteger(count) || count < 0 || !Number.isSafeInteger(limit) || limit < 1 || count > limit) {
    throw new HistoryCapacityError(part);
  }
}

/** Check both observed-day count and the represented calendar span. */
export function assertHistoryDateCapacity(dates: readonly string[]): void {
  assertCapacityCount(dates.length, HISTORY_CAPACITY.days, 'date axis');
  let first = '', last = '';
  for (const date of dates) {
    // Validation of individual date syntax belongs to the caller. Capacity
    // ignores malformed names rather than converting them into real dates.
    if (!isValidCalendarDate(date)) continue;
    if (!first || date < first) first = date;
    if (!last || date > last) last = date;
  }
  if (first) assertCapacityCount((Date.parse(last) - Date.parse(first)) / 86_400_000 + 1,
    HISTORY_CAPACITY.days, 'calendar span');
}

export function assertHistoryReceiptCapacity(...sources: readonly (Iterable<string> | undefined)[]): void {
  const dates = new Set<string>();
  for (const source of sources) if (source) for (const date of source) {
    dates.add(date);
    assertCapacityCount(dates.size, HISTORY_CAPACITY.days, 'revision receipt set');
  }
}

export function assertProductMatrixCapacity(days: number, products: number): void {
  assertCapacityCount(days, HISTORY_CAPACITY.days, 'date axis');
  assertCapacityCount(products, HISTORY_CAPACITY.products, 'product count');
  assertCapacityCount(days * products, HISTORY_CAPACITY.cells, 'product-date matrix');
}

const keys = (value: unknown): string[] =>
  value && typeof value === 'object' ? Object.keys(value) : [];

/** Called before normalization allocates aligned arrays. An over-capacity
 * checkpoint throws distinctly from malformed data. Cache recovery must not
 * interpret it as an absent checkpoint or fall back to a weaker old receipt. */
export function assertProductHistoryCapacity(raw: unknown): void {
  if (!raw || typeof raw !== 'object') return;
  const value = raw as Record<string, unknown>;
  const dates = Array.isArray(value.run_dates) ? value.run_dates : [];
  assertCapacityCount(dates.length, HISTORY_CAPACITY.days, 'date axis');
  assertHistoryDateCapacity(dates.map(date => String(date).slice(0, 10)));
  const productKeys = keys(value.products);
  assertProductMatrixCapacity(dates.length, productKeys.length);
  assertHistoryReceiptCapacity(keys(value.revision_high_water), keys(value.source_identities));
}

/** One budget for the complete output axis, including retained products and all
 * recursively selected sources. Check before allocating a new key or cell. */
export class ProductHistoryBudget {
  private readonly keys = new Set<string>();
  private observedCells = 0;
  constructor(private readonly days: number) {
    assertProductMatrixCapacity(days, 0);
  }
  reserveKey(key: string): void {
    if (this.keys.has(key)) return;
    assertProductMatrixCapacity(this.days, this.keys.size + 1);
    this.keys.add(key);
  }
  setRate(rates: Map<string, number>, key: string, value: number): void {
    this.reserveKey(key);
    if (!rates.has(key)) {
      assertCapacityCount(this.observedCells + 1, HISTORY_CAPACITY.cells, 'observed product-date cells');
      this.observedCells++;
    }
    rates.set(key, value);
  }
}
