import { SECTION_KEYS } from '../types';
import { assertCapacityCount, HistoryCapacityError } from './historyCapacity';
import * as compiler from '../../contracts/history-ready/compiler-manifest.json';
import * as compatibility from '../../contracts/history-ready/compatible-compilers.json';
import { validateHistoricalBankRateReady, READY_SEMANTIC_REVISION, READY_HISTORY_LIMITS, type HistoricalBankRateReady } from './historicalBankRateReadyWire';

/** Exact reviewed compiler digests whose ready history the app may adopt: the
 * current pin plus explicitly listed earlier pins with the same semantic
 * revision and wire. A lagging producer must not strand every chart at the
 * bundled fallback, and an unlisted digest stays rejected. */
export const ACCEPTED_READY_COMPILERS: ReadonlySet<string> = new Set([
  compiler.sha256,
  ...(compatibility.semantic_revision === READY_SEMANTIC_REVISION
    ? compatibility.compatible.map(entry => entry.sha256).filter(sha => /^[a-f0-9]{64}$/.test(sha))
    : []),
]);

const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
/** Resource classification for app consumption, separate from semantic/compiler
 * acceptance. Keep the producer-pinned wire validator and digest unchanged. */
export function assertReadyHistoryCapacity(value: unknown): void {
  if (!object(value)) return;
  const L = READY_HISTORY_LIMITS;
  const check = (count: number, limit: number, part: string) => assertCapacityCount(count, limit, 'ready history ' + part);
  if (Array.isArray(value.run_dates)) check(value.run_dates.length, L.days, 'calendar');
  for (const field of ['sources', 'unavailable_dates'] as const) if (object(value[field])) check(Object.keys(value[field]).length, L.days, field);
  if (typeof value.quarantined_tier_count === 'number' && Number.isSafeInteger(value.quarantined_tier_count) && value.quarantined_tier_count > 100_000)
    throw new HistoryCapacityError('ready history quarantined tiers');
  if (!object(value.sections) || !object(value.products)) return;
  let cohorts = 0, products = 0, events = 0, changes = 0, cells = 0, productSpans = 0, productCells = 0;
  for (const section of SECTION_KEYS) {
    const items = value.sections[section], rows = value.products[section];
    if (Array.isArray(items)) {
      check(cohorts += items.length, L.cohorts, 'cohorts');
      for (const item of items) {
        if (!Array.isArray(item) || !Array.isArray(item[5])) continue;
        check(events += item[5].length, L.events, 'events');
        let previous = -1, total = 0;
        const counts = new Map<number, number>();
        for (const event of item[5]) {
          if (!Array.isArray(event) || !Array.isArray(event[1])) continue;
          check(changes += event[1].length, L.changes, 'changes');
          const position = event[0];
          if (!Number.isSafeInteger(position) || position <= previous || position < 0 ||
              !Array.isArray(value.run_dates) || position > value.run_dates.length) continue;
          if (total > 0 && previous >= 0) check(cells += (position - previous) * total, L.cells, 'cohort observation cells');
          for (const delta of event[1]) {
            if (!Array.isArray(delta) || typeof delta[0] !== 'number' || !Number.isSafeInteger(delta[1])) continue;
            if (Math.abs(delta[1]) > L.cells) throw new HistoryCapacityError('ready history cohort delta');
            const next = (counts.get(delta[0]) ?? 0) + delta[1];
            if (next > L.cells) throw new HistoryCapacityError('ready history cohort rate count');
            if (next) counts.set(delta[0], next); else counts.delete(delta[0]);
            total += delta[1];
          }
          if (total > L.cells) throw new HistoryCapacityError('ready history cohort count');
          previous = position;
        }
      }
    }
    if (Array.isArray(rows)) {
      check(products += rows.length, L.products, 'products');
      for (const row of rows) {
        if (!Array.isArray(row) || !Array.isArray(row[1])) continue;
        check(productSpans += row[1].length, L.events, 'product spans');
        for (const span of row[1]) if (Array.isArray(span) && Number.isSafeInteger(span[1]) && span[1] > 0)
          check(productCells += span[1], L.cells, 'product observation cells');
      }
    }
  }
}

const validated = new WeakSet<object>();

export function validateAcceptedHistoricalBankRateReady(value: unknown, strictCapacity = false): value is HistoricalBankRateReady {
  if (strictCapacity) assertReadyHistoryCapacity(value);
  if (!value || typeof value !== 'object') return false;
  if (validated.has(value)) return true;
  const sha = (value as { compiler_sha256?: unknown }).compiler_sha256;
  if (typeof sha !== 'string' || !ACCEPTED_READY_COMPILERS.has(sha) || !validateHistoricalBankRateReady(value, sha)) return false;
  validated.add(value); return true;
}
