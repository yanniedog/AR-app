import { bootCount, beginBootPricingRequest, endBootPricingRequest, countBootPricingDetail, type PricingBootDetail, type PricingBootPhase, type PricingRequestOutcome } from './bootCounters';
import { yieldToUi, type ProcessingYieldOutcome } from './yieldToUi';
import type { AuditWorkDiagnostic } from './performanceAuditWorkDiagnostic';

type Stage = 'candidatePreparationMs' | 'pricingResolutionMs' | 'mortgageScopeMs';
const STAGE_COUNTER: Record<Stage, string> = { candidatePreparationMs: 'pricing-cand-ms', pricingResolutionMs: 'pricing-resolve-ms', mortgageScopeMs: 'pricing-scope-ms' };
const STAGE_PHASE: Record<Stage, PricingBootPhase> = { candidatePreparationMs: 'candidate', pricingResolutionMs: 'resolution', mortgageScopeMs: 'scope' };
export type PricingScopePhase = Exclude<PricingBootPhase, 'initial' | 'candidate' | 'resolution' | 'scope'>;
type Detail = { request: number; phase: PricingBootPhase; started: number; value: PricingBootDetail };
const detail = (request: number, phase: PricingBootPhase, started: number): Detail => ({ request, phase, started,
  value: { runs: 1, elapsedMs: 0, waitMs: 0, maxWaitMs: 0, yields: 0, native: 0, fallback: 0, timer: 0, custom: 0, unobserved: 0, returned: 0, nullResult: 0, threw: 0 } });
function finishDetail(item: Detail | null, at: number): void {
  if (!item || !Number.isFinite(at) || !Number.isFinite(item.started)) return;
  item.value.elapsedMs = Math.max(0, at - item.started);
  try { countBootPricingDetail(item.request, item.phase, item.value); } catch { /* diagnostic only */ }
}
function countYield(item: Detail | null, wait: number, outcome: ProcessingYieldOutcome | 'custom' | undefined): void {
  if (!item || !Number.isFinite(wait) || wait < 0) return;
  item.value.waitMs += wait; item.value.maxWaitMs = Math.max(item.value.maxWaitMs, wait); item.value.yields++;
  if (outcome === 'native') item.value.native++;
  else if (outcome === 'native-fallback') item.value.fallback++;
  else if (outcome === 'timer') item.value.timer++;
  else if (outcome === 'custom') item.value.custom++;
  else item.value.unobserved++;
}

/** Stage elapsed time includes host waits; slices measure the uninterrupted
 * elapsed interval between cooperative yields, excluding each host wait. These
 * are runtime observations, not native CPU-thread profiling. */
export function createPricingWorkTiming(now: () => number = () => performance.now(),
  yieldControl?: () => Promise<void>) {
  const metrics: Pick<AuditWorkDiagnostic, Stage | 'pricingMaxSliceMs'> = {};
  let sliceStarted = now();
  const request = beginBootPricingRequest();
  let activeStage: Detail | null = null;
  let activePhase: Detail | null = null;
  // This pricing request alone can choose one ordinary task after two real
  // consecutive native-fallback losses, then immediately probe native again.
  let consecutiveNativeFallbacks = 0;
  const yieldPricingTask = async (observe?: (outcome: ProcessingYieldOutcome) => void) => {
    let actual: ProcessingYieldOutcome | undefined;
    const preferTimer = consecutiveNativeFallbacks >= 2;
    try {
      await yieldToUi(0, outcome => { actual = outcome; observe?.(outcome); }, preferTimer);
    } finally {
      // Missing observations and any non-fallback winner cannot carry a streak.
      consecutiveNativeFallbacks = actual === 'native-fallback'
        ? consecutiveNativeFallbacks + 1 : 0;
    }
  };
  const finishSlice = (at = now()) => {
    const elapsed = at - sliceStarted;
    if (Number.isFinite(elapsed) && elapsed >= 0) metrics.pricingMaxSliceMs = Math.max(metrics.pricingMaxSliceMs ?? 0, elapsed);
  };
  return {
    snapshot: () => ({ ...metrics }),
    requestOrdinal: request,
    finishRequest(outcome: PricingRequestOutcome) { if (request !== null) endBootPricingRequest(request, outcome); },
    async initialYield() {
      if (request === null) { await yieldPricingTask(); return; }
      const before = now(); const observation = detail(request, 'initial', before);
      let outcome: ProcessingYieldOutcome | undefined;
      try { await yieldPricingTask(result => { outcome = result; }); observation.value.returned++; }
      catch (error) { observation.value.threw++; throw error; }
      finally { const at = now(); countYield(observation, at - before, outcome); finishDetail(observation, at); }
    },
    markScopePhase(phase: PricingScopePhase) {
      if (request === null || activeStage?.phase !== 'scope') return;
      const at = now();
      finishDetail(activePhase, at);
      activePhase = detail(request, phase, at);
    },
    async yieldControl() {
      if (request === null) {
        finishSlice(); bootCount('pricing-yields');
        if (yieldControl) { consecutiveNativeFallbacks = 0; await yieldControl(); }
        else await yieldPricingTask();
        sliceStarted = now(); return;
      }
      const before = now();
      finishSlice(before);
      bootCount('pricing-yields');
      const stage = activeStage, phase = activePhase;
      let outcome: ProcessingYieldOutcome | 'custom' | undefined;
      try {
        if (yieldControl) { consecutiveNativeFallbacks = 0; outcome = 'custom'; await yieldControl(); }
        else await yieldPricingTask(result => { outcome = result; });
      } catch (error) {
        const at = now(); countYield(stage, at - before, outcome); countYield(phase, at - before, outcome);
        throw error;
      }
      sliceStarted = now();
      countYield(stage, sliceStarted - before, outcome);
      countYield(phase, sliceStarted - before, outcome);
    },
    async measure<T>(stage: Stage, work: () => Promise<T>): Promise<T> {
      const started = now();
      sliceStarted = started;
      if (request === null) {
        try { return await work(); }
        finally { finishSlice(); metrics[stage] = Math.max(0, now() - started); bootCount(STAGE_COUNTER[stage], metrics[stage]); }
      }
      const stageDetail = detail(request, STAGE_PHASE[stage], started);
      activeStage = stageDetail;
      try { const result = await work();
        if (result == null) stageDetail.value.nullResult++; else stageDetail.value.returned++;
        return result;
      } catch (error) { stageDetail.value.threw++; throw error; }
      finally {
        finishSlice(); const ended = now();
        metrics[stage] = Math.max(0, ended - started); bootCount(STAGE_COUNTER[stage], metrics[stage]);
        finishDetail(activePhase, ended); finishDetail(stageDetail, ended);
        activePhase = null; activeStage = null;
      }
    },
  };
}
