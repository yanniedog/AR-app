/**
 * Tiny gate for modules that must not import the full performance-audit graph
 * (which pulls debugLog and creates Jest load cycles).
 */
let active = false;

export function setPerformanceAuditGate(next: boolean): void {
  active = next === true;
}

export function isPerformanceAuditGateActive(): boolean {
  return active;
}
