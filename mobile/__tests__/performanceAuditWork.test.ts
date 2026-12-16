import {
  cancelPerformanceAudit,
  getPerformanceAuditState,
  markPerformanceAuditRunning,
  pausePerformanceAudit,
  PerformanceAuditInactivityWatchdog,
  requestPerformanceAudit,
  resetPerformanceAuditForTests,
  resumePerformanceAudit,
} from '../src/lib/performanceAudit';
import { awaitPerformanceAuditWork, persistNativeAuditChecks } from '../src/lib/performanceAuditWork';

beforeEach(() => {
  jest.useFakeTimers();
  resetPerformanceAuditForTests();
  requestPerformanceAudit();
  markPerformanceAuditRunning(10);
});
afterEach(() => { jest.useRealTimers(); });

function controls() {
  const watchdog = new PerformanceAuditInactivityWatchdog();
  // Restoration checkpoints still have their own ten-second budget after the
  // global stored-check inactivity guard has entered finalization.
  watchdog.beginFinalization();
  return {
    watchdog,
    label: 'Completed check log persistence',
    timeoutMs: 10_000,
    assertActive: () => {
      if (getPerformanceAuditState().cancelRequested) throw new Error('cancelled');
      if (watchdog.isExpired()) throw new Error('inactivity');
    },
  };
}

it('returns on actual fast completion without advancing a poll timer', async () => {
  const options = controls();
  let finish!: () => void;
  const physicalWrite = new Promise<void>(resolve => { finish = resolve; });
  const stored = awaitPerformanceAuditWork(() => physicalWrite, options)
    .then(() => options.watchdog.recordStoredCheck());
  expect(options.watchdog.storedCheckCount).toBe(0);
  finish();
  await stored;
  expect(options.watchdog.storedCheckCount).toBe(1);
  expect(jest.getTimerCount()).toBe(0);
  expect(performance.now()).toBe(0);
});

it('fails a blocked finalization write at ten seconds and never counts its late completion', async () => {
  const options = controls();
  let finish!: () => void;
  const physicalWrite = new Promise<void>(resolve => { finish = resolve; });
  const stored = awaitPerformanceAuditWork(() => physicalWrite, options)
    .then(() => options.watchdog.recordStoredCheck());
  const failed = expect(stored).rejects.toThrow('timed out after 10000ms');
  await jest.advanceTimersByTimeAsync(10_000);
  await failed;
  expect(options.watchdog.isExpired()).toBe(false);
  finish();
  await Promise.resolve();
  expect(options.watchdog.storedCheckCount).toBe(0);
  expect(jest.getTimerCount()).toBe(0);
});

it('fails synchronous work beyond ten seconds before a timer gets to run', async () => {
  let now = 0;
  await expect(awaitPerformanceAuditWork(() => {
    now = 10_001;
    return Promise.resolve();
  }, { ...controls(), clock: () => now })).rejects.toThrow('10-second step limit');
  expect(jest.getTimerCount()).toBe(0);
});

it('advances a confirmed late native check only after its warning is durable', async () => {
  const options = controls();
  const recordSlowWrite = jest.fn();
  const markStored = jest.fn();
  let finishWarning!: () => void;
  const warningWrite = new Promise<void>(resolve => { finishWarning = resolve; });
  let now = 0;
  const flush = jest.fn().mockImplementationOnce(() => {
    // Completed native flush from App Explorer run 49642856553, build 595.
    now = 10_675;
    return Promise.resolve();
  }).mockReturnValueOnce(warningWrite);
  const checkpoint = persistNativeAuditChecks({
    ...options, clock: () => now, flush, recordSlowWrite, markStored,
  });
  await jest.advanceTimersByTimeAsync(0);
  expect(recordSlowWrite).toHaveBeenCalledWith(10_675);
  expect(flush).toHaveBeenCalledTimes(2);
  expect(markStored).not.toHaveBeenCalled();
  finishWarning();
  await checkpoint;
  expect(markStored).toHaveBeenCalledTimes(1);
  expect(jest.getTimerCount()).toBe(0);
});

it('rejects a pending native write at the deadline and never advances it later', async () => {
  const options = controls();
  let finish!: () => void;
  const recordSlowWrite = jest.fn();
  const markStored = jest.fn();
  const write = new Promise<void>(resolve => { finish = resolve; });
  const pending = persistNativeAuditChecks({
    ...options, flush: () => write, recordSlowWrite, markStored,
  });
  const failed = expect(pending).rejects.toThrow('timed out after 10000ms');
  await jest.advanceTimersByTimeAsync(10_000);
  await failed;
  finish();
  await Promise.resolve();
  expect(recordSlowWrite).not.toHaveBeenCalled();
  expect(markStored).not.toHaveBeenCalled();
});

it('rejects a native checkpoint whose log is cleared before progress is confirmed', async () => {
  const controlsBeforeClear = controls();
  const markStored = jest.fn();
  let cleared = false;
  const checkpoint = persistNativeAuditChecks({
    ...controlsBeforeClear,
    flush: async () => { cleared = true; },
    assertActive: () => {
      if (cleared) throw new Error('log cleared');
    },
    recordSlowWrite: jest.fn(),
    markStored,
  });
  await expect(checkpoint).rejects.toThrow('log cleared');
  expect(markStored).not.toHaveBeenCalled();
});

it('excludes an offscreen pause while retaining the foreground deadline', async () => {
  let finish!: () => void;
  const pending = awaitPerformanceAuditWork(new Promise<void>(resolve => { finish = resolve; }), controls());
  await jest.advanceTimersByTimeAsync(4_000);
  pausePerformanceAudit();
  await jest.advanceTimersByTimeAsync(60_000);
  resumePerformanceAudit();
  await jest.advanceTimersByTimeAsync(5_999);
  finish();
  await pending;
  expect(jest.getTimerCount()).toBe(0);
});

it('keeps cancellation responsive while a physical write remains pending', async () => {
  const pending = awaitPerformanceAuditWork(new Promise<void>(() => {}), controls());
  const cancelled = expect(pending).rejects.toThrow('cancelled');
  cancelPerformanceAudit();
  await jest.advanceTimersByTimeAsync(50);
  await cancelled;
  expect(jest.getTimerCount()).toBe(0);
});
