const RUN_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Validate a publication day without letting Date roll impossible dates forward. */
export function isValidCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = RUN_DATE_RE.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year
    && parsed.getUTCMonth() === month - 1
    && parsed.getUTCDate() === day;
}

/** Publication dates are calendar days, independent of local DST offsets. */
export function consecutiveDays(before: string, after: string): boolean {
  return isValidCalendarDate(before) && isValidCalendarDate(after) &&
    Date.parse(after) - Date.parse(before) === 86_400_000;
}

/** Ambiguous or unordered dates cannot identify a unique preceding observation. */
export function dailyPredecessor(dates: readonly string[], target: string): number {
  const i = dates.indexOf(target);
  return i > 0 && consecutiveDays(dates[i - 1], target) &&
    dates.lastIndexOf(target) === i && dates.indexOf(dates[i - 1]) === i - 1 &&
    dates.lastIndexOf(dates[i - 1]) === i - 1 ? i - 1 : -1;
}
