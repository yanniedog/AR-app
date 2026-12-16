import { ForegroundElapsed, subscribePerformanceAudit } from './performanceAudit';
import { PerformanceAuditStepTimeoutError } from './performanceAuditTiming';

type AuditWorkOptions = {
  assertActive: () => void;
  label: string;
  timeoutMs: number;
  clock?: () => number;
};

async function observeAuditWork<T>(
  work: Promise<T> | (() => Promise<T>),
  options: AuditWorkOptions,
): Promise<{ result: T; foregroundMs: number }> {
  options.assertActive();
  let timer: ReturnType<typeof setInterval> | null = null;
  // Close foreground spans on state changes as well as control polls. A JS
  // thread suspended offscreen must not charge that pause after it resumes.
  const elapsed = new ForegroundElapsed(options.clock);
  const unsubscribe = subscribePerformanceAudit(() => elapsed.accrue());
  const control = new Promise<never>((_resolve, reject) => {
    timer = setInterval(() => {
      elapsed.accrue();
      try {
        options.assertActive();
        if (elapsed.foregroundMs >= options.timeoutMs) {
          throw new Error(`${options.label} timed out after ${options.timeoutMs}ms`);
        }
      } catch (error) {
        if (timer) clearInterval(timer);
        timer = null;
        reject(error);
      }
    }, 50);
  });
  try {
    // Include synchronous work before the first await in the same deadline.
    const promise = typeof work === 'function' ? work() : work;
    const result = await Promise.race([promise, control]);
    elapsed.accrue();
    options.assertActive();
    return { result, foregroundMs: elapsed.foregroundMs };
  } finally {
    if (timer) clearInterval(timer);
    unsubscribe();
  }
}

/** Enforce both the pending-work deadline and the measured completion limit. */
export async function awaitPerformanceAuditWork<T>(
  work: Promise<T> | (() => Promise<T>),
  options: AuditWorkOptions,
): Promise<T> {
  const { result, foregroundMs } = await observeAuditWork(work, options);
  if (foregroundMs > options.timeoutMs) {
    throw new PerformanceAuditStepTimeoutError(options.label, foregroundMs);
  }
  return result;
}

/** A confirmed native write can arrive before a delayed JS timeout callback. */
export async function persistNativeAuditChecks(options: AuditWorkOptions & {
  flush: () => Promise<void>;
  recordSlowWrite: (foregroundMs: number) => void;
  markStored: () => void;
}): Promise<void> {
  const { foregroundMs } = await observeAuditWork(options.flush, options);
  options.assertActive();
  if (foregroundMs > options.timeoutMs) {
    options.recordSlowWrite(foregroundMs);
    await observeAuditWork(options.flush, options);
    options.assertActive();
  }
  options.markStored();
}
