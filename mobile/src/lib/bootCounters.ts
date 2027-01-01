// Launch diagnostics counters. No imports on purpose: data modules that scripts
// load under plain Node must be able to count without pulling in app storage.

const counts: Record<string, number> = {};
let frozen = false;

export type PricingBootPhase = 'initial' | 'candidate' | 'resolution' | 'scope' | 'scope-entry' |
  'tier-head' | 'tier-tail' | 'lead-filter' | 'full-filter' | 'source-rows' |
  'source-scopes' | 'prepared-facts' | 'lead-match' | 'full-match';
export type PricingBootDetail = { runs: number; elapsedMs: number; waitMs: number; maxWaitMs: number; yields: number;
  native: number; fallback: number; timer: number; custom: number; unobserved: number; returned: number; nullResult: number; threw: number };
const pricingDetails = new Map<number, Map<PricingBootPhase, PricingBootDetail>>();
let pricingRequests = 0;
const MAX_PRICING_REQUESTS = 4;
export type PricingRequestOutcome = 'pending' | 'installed' | 'error' | 'cancelled' | 'superseded' | 'not-installed';
const pricingOutcomes = new Map<number, PricingRequestOutcome>();
let readyPricingRequest: number | null = null;
export function beginBootPricingRequest(): number | null {
  if (frozen) return null;
  const request = ++pricingRequests;
  if (request > MAX_PRICING_REQUESTS) return null;
  pricingOutcomes.set(request, 'pending');
  return request;
}

/** Bounded process-local launch observations, kept out of the existing boot line. */
export function countBootPricingDetail(request: number, phase: PricingBootPhase, value: PricingBootDetail): void {
  if (frozen) return;
  let phases = pricingDetails.get(request);
  if (!phases) { phases = new Map(); pricingDetails.set(request, phases); }
  const prior = phases.get(phase);
  phases.set(phase, prior ? {
    runs: prior.runs + value.runs, elapsedMs: prior.elapsedMs + value.elapsedMs,
    waitMs: prior.waitMs + value.waitMs, maxWaitMs: Math.max(prior.maxWaitMs, value.maxWaitMs), yields: prior.yields + value.yields,
    native: prior.native + value.native, fallback: prior.fallback + value.fallback,
    timer: prior.timer + value.timer, custom: prior.custom + value.custom, unobserved: prior.unobserved + value.unobserved, returned: prior.returned + value.returned, nullResult: prior.nullResult + value.nullResult, threw: prior.threw + value.threw,
  } : { ...value });
}
export function endBootPricingRequest(request: number, outcome: PricingRequestOutcome): void {
  if (!frozen && pricingOutcomes.get(request) === 'pending') pricingOutcomes.set(request, outcome);
}
export function markBootPricingReady(request: number | null): void {
  if (!frozen) readyPricingRequest = request !== null && pricingOutcomes.get(request) === 'installed' ? request : null;
}
export function readBootPricingDetails() {
  const values: [number, PricingBootPhase, PricingBootDetail][] = [];
  for (const [request, phases] of pricingDetails) {
    for (const [phase, value] of phases) values.push([request, phase, { ...value }]);
  }
  return { requests: pricingRequests, omitted: Math.max(0, pricingRequests - MAX_PRICING_REQUESTS), values, outcomes: [...pricingOutcomes], readyRequest: readyPricingRequest };
}

/** Sum a counter (runs, yields, ms) for the launch line. Ignored once the line is written. */
export function bootCount(name: string, delta = 1): void {
  if (frozen) return;
  counts[name] = (counts[name] ?? 0) + delta;
}

/** Called when the launch line is written: stop counting and return the totals. */
export function freezeBootCounts(): [string, number][] {
  frozen = true;
  return Object.entries(counts);
}

/** Test hook. */
export function resetBootCountsForTests(): void {
  frozen = false;
  for (const key of Object.keys(counts)) delete counts[key];
  pricingDetails.clear(); pricingRequests = 0; pricingOutcomes.clear(); readyPricingRequest = null;
}
