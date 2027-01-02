// Launch timeline: milliseconds since the JS runtime started, one line per launch.
// The first mark is taken when this module evaluates, so it is imported first from index.ts.

import { freezeBootCounts, readBootPricingDetails, resetBootCountsForTests } from './bootCounters';
import { debugLog } from './debugLog';

// The line is written once, when Rates is ready or the launch ended without data.
const FINAL_MARKS = new Set(['rates-ready', 'load-failed']);
const marks: Record<string, number> = {};
let flushed = false;
let pricingDetailTimer: ReturnType<typeof setTimeout> | undefined;

function now(): number {
  const perf = (globalThis as { performance?: { now?: () => number } }).performance;
  return Math.round(typeof perf?.now === 'function' ? perf.now() : Date.now());
}

export function bootMark(name: string): void {
  if (flushed || marks[name] !== undefined) return;
  marks[name] = now();
  if (FINAL_MARKS.has(name)) flush(name);
}

function flush(terminal: string): void {
  flushed = true;
  const line = [...Object.entries(marks), ...freezeBootCounts()].map(([key, at]) => `${key}=${Math.round(at)}`).join(' ');
  try {
    debugLog.warn('boot', `launch ms ${line}`);
  } catch { /* Tracing is best-effort. */ }
  // Separate bounded local info on the existing terminal launch boundary.
  // Keep the original boot line and counters intact; no active worker logging.
  try {
    if (terminal !== 'rates-ready' || typeof __DEV__ === 'undefined' || __DEV__) return;
    const details = readBootPricingDetails();
    // Counts are frozen above. Print only the detached snapshot on a later turn,
    // after the existing rates-ready caller has marked first value.
    pricingDetailTimer = setTimeout(() => {
      pricingDetailTimer = undefined;
      try {
        console.info(`[AR pricing-work-v1] terminal=${terminal} requests=${details.requests} omitted=${details.omitted} rows=${details.values.length} ready-request=${details.readyRequest ?? 'unobserved'}`);
        for (const [request, outcome] of details.outcomes) console.info(`[AR pricing-work-v1] terminal=${terminal} request=${request} outcome=${outcome}`);
        for (const [request, phase, data] of details.values) {
          const rounded = (n: number) => Math.round(n);
          console.info(`[AR pricing-work-v1] terminal=${terminal} request=${request} phase=${phase} runs=${data.runs} elapsed-ms=${rounded(data.elapsedMs)} wait-ms=${rounded(data.waitMs)} max-wait-ms=${rounded(data.maxWaitMs)} residual-ms=${rounded(Math.max(0, data.elapsedMs - data.waitMs))} yields=${data.yields} native=${data.native} fallback=${data.fallback} timer=${data.timer} custom=${data.custom} unobserved=${data.unobserved} returned=${data.returned} null=${data.nullResult} threw=${data.threw}`);
        }
      } catch { /* Missing local diagnostics are not successful evidence. */ }
    }, 500);
  } catch { /* Missing local diagnostics are not successful evidence. */ }
}

/** Test hook. */
export function resetBootTraceForTests(): void {
  if (pricingDetailTimer !== undefined) clearTimeout(pricingDetailTimer);
  pricingDetailTimer = undefined;
  flushed = false;
  for (const key of Object.keys(marks)) delete marks[key];
  resetBootCountsForTests();
}

bootMark('js-start');
