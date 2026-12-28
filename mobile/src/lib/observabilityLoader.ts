import type { ObservabilityDeps } from './observability';
/** Paused build: no native Crashlytics SDK is imported or linked. */
export function loadNativeDeps(): ObservabilityDeps | null { return null; }
