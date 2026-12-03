// Launch timeline: milliseconds since the JS runtime started, one line per launch.
// The first mark is taken when this module evaluates, so it is imported first from index.ts.

import { freezeBootCounts, resetBootCountsForTests } from './bootCounters';
import { debugLog } from './debugLog';

// The line is written once, when Rates is ready or the launch ended without data.
const FINAL_MARKS = new Set(['rates-ready', 'load-failed']);
const marks: Record<string, number> = {};
let flushed = false;
let startedAt = now();

function now(): number {
  const perf = (globalThis as { performance?: { now?: () => number } }).performance;
  return Math.round(typeof perf?.now === 'function' ? perf.now() : Date.now());
}

export function bootMark(name: string): void {
  if (flushed || marks[name] !== undefined) return;
  const at = now();
  if (name === 'js-start') startedAt = at;
  marks[name] = name === 'js-start' ? 0 : Math.max(0, at - startedAt);
  if (FINAL_MARKS.has(name)) flush();
}

function flush(): void {
  flushed = true;
  const line = [...Object.entries(marks), ...freezeBootCounts()].map(([key, at]) => `${key}=${Math.round(at)}`).join(' ');
  try {
    debugLog.warn('boot', `launch ms ${line}`);
  } catch { /* Tracing is best-effort. */ }
}

/** Test hook. */
export function resetBootTraceForTests(): void {
  flushed = false;
  for (const key of Object.keys(marks)) delete marks[key];
  resetBootCountsForTests();
}

bootMark('js-start');
