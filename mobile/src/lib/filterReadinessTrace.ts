import { debugLog } from './debugLog';

// Diagnostic-only process ordinals. No query, product, account, profile,
// row content, pricing values or identifiers. Never used as a work/cache key.
type SheetTrace = { ordinal: number; events: string[]; dropped: number };
export type FilterTraceRef = { current: SheetTrace | null };
type Phase = 'scheduled' | 'started' | 'primary-install' | 'final-install' |
  'discarded' | 'failed' | 'cleanup-cancel' | 'project-start';
type Lane = 'facets' | 'criteria';
let nextSheet = 0;
let nextJob = 0;
let totalLines = 0;
const MAX_LINES = 120;
const MAX_SHEET_LINES = 28;
const active = new Set<number>();
const pending: { ordinal: number; events: string[]; dropped: number; closed: 'closed' | 'superseded' }[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;
let flushGeneration = 0;
let nextBatch = 0;

function emit(ref: FilterTraceRef, message: () => string): void {
  try {
    const sheet = ref.current;
    if (!sheet) return;
    if (sheet.events.length >= MAX_SHEET_LINES || totalLines >= MAX_LINES) {
      sheet.dropped += 1;
      return;
    }
    const now = globalThis.performance?.now();
    if (typeof now !== 'number' || !Number.isFinite(now)) return;
    totalLines += 1;
    // Only a bounded in-memory observation on the measured path. No logging,
    // console, journal notification, serialization, persistence or telemetry.
    sheet.events.push(`mono-ms=${Math.round(now)} ${message()}`);
  } catch { /* diagnostic failure never changes the filter */ }
}

function finishSheet(ref: FilterTraceRef, closed: 'closed' | 'superseded'): void {
  const sheet = ref.current;
  if (!sheet) return;
  emit(ref, () => closed === 'closed' ? 'sheet-closed' : 'sheet-superseded');
  active.delete(sheet.ordinal);
  ref.current = null;
  if (sheet.events.length) pending.push({ ...sheet, closed });
}

function invalidateFlush(): void {
  flushGeneration += 1;
  if (flushTimer !== null) clearTimeout(flushTimer);
  flushTimer = null;
}

/** Local release logcat only, after the same closed-sheet quiet interval.
 * Ordinal is process-local; the reader must group by PID+batch, reject missing
 * or duplicate sequence numbers and verify length plus checksum before parsing.
 * FNV-1a is accidental-corruption detection, not an authenticity assertion. */
function mirrorClosedBatch(payload: string): void {
  try {
    if (typeof __DEV__ === 'undefined' || __DEV__) return;
    const batch = ++nextBatch;
    const width = 700;
    const count = Math.ceil(payload.length / width);
    let hash = 0x811c9dc5;
    for (let i = 0; i < payload.length; i++) hash = Math.imul(hash ^ payload.charCodeAt(i), 0x01000193) >>> 0;
    const checksum = hash.toString(16).padStart(8, '0');
    for (let i = 0; i < count; i++) {
      const chunk = payload.slice(i * width, (i + 1) * width);
      const line = `[AR filter-readiness-v2] batch=${batch} part=${i + 1}/${count} chars=${payload.length} fnv32=${checksum} chunk=${chunk}`;
      if (line.length > 900) return;
      console.info(line);
    }
  } catch { /* absent or incomplete logcat is missing evidence */ }
}

function flushAfterClose(): void {
  if (active.size || !pending.length) return;
  const generation = flushGeneration;
  try {
    // Do not synchronously log as part of the close or any measured facet
    // worker. The most recent actual close owns a fresh 500 ms quiet interval.
    flushTimer = setTimeout(() => {
      if (generation !== flushGeneration) return;
      flushTimer = null;
      if (active.size || !pending.length) return;
      const batch = pending.splice(0);
      let payload: string;
      try { payload = JSON.stringify(batch); }
      catch { return; /* missing diagnostic is not successful evidence */ }
      try {
        // Existing local perf-audit sink: info does not mirror to logcat,
        // this tag avoids Crashlytics and the AsyncStorage tail serializer.
        // Normal local log flushing/export remains unchanged.
        debugLog.info('perf-audit', `filter-readiness-v2 ${payload}`);
      } catch { /* missing local diagnostic is not successful evidence */ }
      mirrorClosedBatch(payload);
    }, 500);
  } catch { flushTimer = null; }
}

export function beginFilterTrace(ref: FilterTraceRef): void {
  // A new actual open replaces the observation context, not any worker.
  invalidateFlush();
  finishSheet(ref, 'superseded');
  ref.current = { ordinal: ++nextSheet, events: [], dropped: 0 };
  active.add(ref.current.ordinal);
  emit(ref, () => 'sheet-open');
}
export function endFilterTrace(ref: FilterTraceRef): void {
  if (!ref.current) return;
  invalidateFlush();
  finishSheet(ref, 'closed');
  flushAfterClose();
}

export function traceFilterGate(ref: FilterTraceRef, pricing: boolean, suitability: boolean,
  draftingListed: boolean, prepared: boolean, facetReady: boolean, primaryPresent: boolean,
  criteria: 'idle' | 'loading' | 'ready' | 'failed' | 'unavailable'): void {
  emit(ref, () => `gate pricing=${Number(pricing)} suitability=${Number(suitability)} listed=${Number(draftingListed)} prepared=${Number(prepared)} facet-ready=${Number(facetReady)} primary-present=${Number(primaryPresent)} criteria=${criteria}`);
}

// Preserve the original job ordinal even if it began before the sheet opened.
// The batch sheet is the active observation context at event time, not job
// ownership; 'start-sheet=0' explicitly identifies earlier/background work.
export function beginFilterJob(ref: FilterTraceRef | undefined, lane: Lane): ((phase: Phase) => void) | undefined {
  if (!ref) return;
  const ordinal = ++nextJob;
  const startSheet = ref.current?.ordinal ?? 0;
  return phase => emit(ref, () => `lane=${lane} job=${ordinal} start-sheet=${startSheet} phase=${phase}`);
}
