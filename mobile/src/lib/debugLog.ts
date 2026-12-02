import { htmlPlainText } from './htmlPlainText';
import { measureAuditEvidence } from './auditEvidenceCapacity';
import { loadDebugLogUploadRecoveryReceipt, removeDebugLogUploadRecoveryReceipt } from './debugLogUploadRecovery';
import { clearCompletedPerformanceAudit } from './performanceAuditReportStorage';
import { clearCompletedPerformanceAuditState } from './performanceAudit';
import { beginPublicReportUploadAttemptsClear, recordPublicReportUploadAttempt } from './publicReportUploadAttempt';
import { resetClearedPublicReportUpload } from './debugLogSharing';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import * as SecureStore from 'expo-secure-store';

import { bridgeLogToCrashlytics } from './observability';
import { compactDebugLogExport } from './compactDebugLogExport';
import {
  LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS,
  LATEST_PERFORMANCE_AUDIT_STORAGE_KEY,
  PERFORMANCE_AUDIT_SCHEMA_VERSION,
} from './performanceAuditSchema';
import { SECURE_STORE_KEYS } from './secureStoreKey';
import { redactSecrets } from './redactSecrets';

export { redactSecrets };

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEntry {
  ts: string;
  level: LogLevel;
  tag: string;
  message: string;
}

export const MAX_LOG_LINES = 2000;
export const MAX_LOG_BYTES = 512 * 1024;
export const PERSIST_TAIL_LINES = 100;
export const MAX_LOG_FILE_BYTES = 2 * 1024 * 1024;
export const LOG_FILE_ROLLOVER_TARGET_BYTES = 1536 * 1024;
export const MAX_LOG_DISPLAY_BYTES = 16 * 1024;
export const LOG_FILE_FLUSH_MS = 100;
export const ANDROID_PACKAGE = 'com.eyex.australianrates';
export const ANDROID_LOG_PATH_HINT = `Android/data/${ANDROID_PACKAGE}/files/logs/ar-local.log`;

const STORAGE_KEY = 'ar-debug-log-tail';
const AUDIT_LOG_RESET_KEY = 'ar-debug-log-audit-reset-v1';
const LOG_DIR = `${FileSystem.documentDirectory ?? ''}logs/`;
const LOG_FILE = `${LOG_DIR}ar-local.log`;
/** One bounded previous process log, retained for crashes before a report exists. */
const PREVIOUS_LOG_FILE = `${LOG_DIR}ar-local-previous.log`;
export const DEBUG_LOG_SHARE_FILE = `${FileSystem.cacheDirectory ?? ''}ar-debug-log-share.txt`;
/** Full audit JSON kept beside the bounded ring so trim cannot drop the diagnosis. */
const PERFORMANCE_AUDIT_SIDECAR_FILE = `${LOG_DIR}ar-performance-audit-latest.json`;
export const DEBUG_LOG_UPLOAD_RECEIPT_KEY = SECURE_STORE_KEYS.debugLogUploadReceipt;

const LOG_LINE_RE = /^(\S+)\s+\[(\w+)\s*\]\s+([^:]+):\s(.*)$/;

const yieldLogExport = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function formatEntry(entry: LogEntry): string {
  const level = entry.level.toUpperCase().padEnd(5);
  return `${entry.ts} [${level}] ${entry.tag}: ${entry.message}`;
}

/**
 * Preserve the complete JS traceback in one physical log line so it survives
 * file-tail parsing and can be exported without orphaned stack frames.
 */
export function formatErrorTrace(error: unknown): string {
  let trace: string;
  if (error instanceof Error) {
    trace = error.stack ?? `${error.name}: ${error.message}`;
  } else {
    try {
      trace =
        typeof error === 'string'
          ? error
          : JSON.stringify(error) ?? String(error);
    } catch {
      trace = String(error);
    }
  }
  return trace.replace(/\r/g, '').replace(/\n/g, String.raw`\n`);
}

/** Parse a single persisted log line back into a LogEntry. */
export function parseLogLine(line: string): LogEntry | null {
  const match = line.match(LOG_LINE_RE);
  if (!match) return null;
  const level = match[2].toLowerCase() as LogLevel;
  if (!['debug', 'info', 'warn', 'error'].includes(level)) return null;
  return { ts: match[1], level, tag: match[3].trim(), message: redactSecrets(match[4]) };
}

function parseLogFile(text: string): LogEntry[] {
  const entries: LogEntry[] = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    const entry = parseLogLine(line);
    if (entry) entries.push(entry);
  }
  return entries;
}

const textEncoder = new TextEncoder();

function entryBytes(entry: LogEntry): number {
  return textEncoder.encode(formatEntry(entry) + "\n").length;
}

const textDecoder = new TextDecoder();

function trimToBudget(content: string, maxBytes: number): string {
  const limit = Math.max(0, Math.floor(maxBytes));
  const bytes = textEncoder.encode(content);
  if (bytes.length <= limit) return content;
  if (limit === 0) return '';
  let start = bytes.length - limit;
  // An exact line boundary already preserves a complete newest batch.
  if (bytes[start - 1] !== 0x0a) {
    while (start < bytes.length && bytes[start] !== 0x0a) start += 1;
    start += 1;
  }
  if (start >= bytes.length) return '';
  return textDecoder.decode(bytes.slice(start));
}

function trimFileTail(content: string, maxBytes = MAX_LOG_FILE_BYTES): string {
  return trimToBudget(content, maxBytes);
}

/**
 * Keep the interactive log screen cheap even when one structured audit report
 * occupies hundreds of KiB. This is display-only: copy/share/upload continue
 * to read the complete bounded in-memory log.
 */
export function formatLogDisplayTail(
  content: string,
  maxBytes = MAX_LOG_DISPLAY_BYTES,
): string {
  const limit = Math.max(0, Math.floor(maxBytes));
  const bytes = textEncoder.encode(content);
  if (bytes.length <= limit) return content;
  if (limit === 0) return '';
  const tail = textDecoder.decode(bytes.slice(bytes.length - limit));
  const newline = tail.indexOf('\n');
  const visible = newline >= 0 ? tail.slice(newline + 1) : tail;
  return `[Showing newest ${limit} bytes of ${bytes.length}; compact export and Share full evidence are available]\n${visible}`;
}

async function ensureLogDir(): Promise<void> {
  if (!FileSystem.documentDirectory) return;
  const info = await FileSystem.getInfoAsync(LOG_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(LOG_DIR, { intermediates: true });
  }
}

let pendingFileLines: string[] = [];
let pendingFileBytes = 0;
let pendingFileDroppedLines = 0;
let reportedPendingFileDroppedLines = 0;
let fileFlushTimer: ReturnType<typeof setTimeout> | null = null;
let fileFlushPromise: Promise<void> | null = null;
let fileContentCache: string | null = null;
/** Byte size of the on-disk log, so appends never need to read it back. */
let fileByteLength: number | null = null;
let fileWriteEpoch = 0;
let coldStartResetPromise: Promise<void> | null = null;
let pendingLogRotation = false;
type NativeFileAccessModule = {
  FileSystem?: { appendFile?: (path: string, data: string, encoding?: string) => Promise<void> };
};
let nativeFileAccessModule: NativeFileAccessModule | null | undefined;
type LogFileStage = 'idle' | 'directory' | 'read' | 'encode' | 'append' | 'rewrite';
const logFileClock = () => globalThis.performance?.now?.() ?? Date.now();
let logFileStage: LogFileStage = 'idle';
let logFileStageStarted = 0;
let logFileFlushStarted: number | null = null;
let logFileLastFlushMs = 0;
let logFileLastFailedStage: LogFileStage | null = null;
let logFileAppendAttempts = 0;
let logFileAppendBytes = 0;
let logFileRewriteAttempts = 0;
let logFileRewriteBytes = 0;

function setLogFileStage(stage: LogFileStage): void {
  logFileStage = stage;
  logFileStageStarted = logFileClock();
}

/** Fixed-size, in-memory evidence; never writes another diagnostic log line. */
export function getDebugLogFlushDiagnostics() {
  const now = logFileClock();
  return {
    stage: logFileStage,
    stageMs: logFileStage === 'idle' ? 0 : Math.max(0, now - logFileStageStarted),
    activeMs: logFileFlushStarted == null ? 0 : Math.max(0, now - logFileFlushStarted),
    lastFlushMs: logFileLastFlushMs,
    lastFailedStage: logFileLastFailedStage,
    nativeAppendAvailable: nativeFileAccessModule === undefined
      ? null : typeof nativeFileAccessModule?.FileSystem?.appendFile === 'function',
    appendAttempts: logFileAppendAttempts,
    appendBytes: logFileAppendBytes,
    rewriteAttempts: logFileRewriteAttempts,
    rewriteBytes: logFileRewriteBytes,
    fileBytes: fileByteLength,
    queuedLines: pendingFileLines.length,
    queuedBytes: pendingFileBytes,
    droppedPendingLines: pendingFileDroppedLines,
  };
}

function boundPendingFileLines(): void {
  while (pendingFileBytes > MAX_LOG_FILE_BYTES && pendingFileLines.length) {
    pendingFileBytes -= textEncoder.encode(pendingFileLines.shift()!).length;
    pendingFileDroppedLines += 1;
  }
}

function scheduleFileFlush(): void {
  if (fileFlushTimer) return;
  // Resolve the optional native bridge while the caller's module environment
  // is still alive. Deferring the first lazy require into the timer lets a
  // short-lived consumer (notably Jest, but also a fast native teardown) begin
  // shutdown before the append implementation is loaded.
  nativeAppendFile();
  fileFlushTimer = setTimeout(() => {
    fileFlushTimer = null;
    void flushPendingToFile();
  }, LOG_FILE_FLUSH_MS);
}

/**
 * Native append, when the platform provides one. Rewriting the whole file per
 * flush cost a full concat plus a full TextEncoder pass on the JS thread every
 * time — and the performance audit forces a physical flush after each of its
 * ~260 checks, so that quadratic cost dominated the entire run and left the JS
 * thread saturated before the final report was even serialized.
 */
function nativeAppendFile(): ((path: string, data: string) => Promise<void>) | null {
  if (nativeFileAccessModule === undefined) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- optional native bridge
      nativeFileAccessModule = require('react-native-file-access') as NativeFileAccessModule;
    } catch {
      nativeFileAccessModule = null;
    }
  }
  const append = nativeFileAccessModule?.FileSystem?.appendFile;
  if (typeof append !== 'function') return null;
  return (path, data) => append(path, data, 'utf8');
}

function debugLogFiles(): string[] {
  return [LOG_FILE, PREVIOUS_LOG_FILE, ...(FileSystem.cacheDirectory ? [DEBUG_LOG_SHARE_FILE] : [])];
}

async function eraseDebugLogFiles(storageKeys: string[], filePaths: string[]): Promise<void> {
  await Promise.all(storageKeys.map(key => AsyncStorage.removeItem(key)));
  await Promise.all(filePaths.map(path => FileSystem.deleteAsync(path, { idempotent: true })));
  const retained = await Promise.all([
    ...storageKeys.map(async key => (await AsyncStorage.getItem(key)) != null ? key : null),
    ...filePaths.map(async path => (await FileSystem.getInfoAsync(path)).exists ? path : null),
  ]);
  if (retained.some(Boolean)) throw new Error(`Clear verification found retained diagnostics: ${retained.filter(Boolean).join(', ')}`);
}

/** Never reuse the previous process file until its archive is durable. */
async function finishPendingLogRotation(): Promise<void> {
  if (!pendingLogRotation) return;
  const reset = /^pending:([a-f0-9]{64})$/.exec(await AsyncStorage.getItem(AUDIT_LOG_RESET_KEY) ?? '');
  if (reset) {
    // A process can die after confirming the paste but during the local reset.
    // Finish deleting both old generations before persisting startup entries.
    await eraseDebugLogFiles([STORAGE_KEY], debugLogFiles());
    await AsyncStorage.setItem(AUDIT_LOG_RESET_KEY, `done:${reset[1]}`);
    pendingLogRotation = false;
    return;
  }
  const previous = await FileSystem.getInfoAsync(LOG_FILE);
  if (previous.exists) {
    await FileSystem.deleteAsync(PREVIOUS_LOG_FILE, { idempotent: true });
    try {
      await FileSystem.moveAsync({ from: LOG_FILE, to: PREVIOUS_LOG_FILE });
    } catch {
      // A native copy is slower than rename, but still avoids moving the log
      // through JS and keeps new audit checkpoints durable if rename fails.
      await FileSystem.copyAsync({ from: LOG_FILE, to: PREVIOUS_LOG_FILE });
      const copied = await FileSystem.getInfoAsync(PREVIOUS_LOG_FILE);
      if (!copied.exists || !Number.isFinite(previous.size) || previous.size < 0
        || !Number.isFinite(copied.size) || copied.size !== previous.size) {
        throw new Error('Previous app session copy could not be verified');
      }
      await FileSystem.deleteAsync(LOG_FILE, { idempotent: true });
      if ((await FileSystem.getInfoAsync(LOG_FILE)).exists) {
        throw new Error('Previous app session could not be separated from the current log');
      }
    }
  }
  pendingLogRotation = false;
  fileContentCache = null;
  fileByteLength = null;
}

async function rewriteLogFile(appendText: string, epoch: number, maxBytes = MAX_LOG_FILE_BYTES): Promise<void> {
  setLogFileStage('read');
  const existing = fileContentCache ?? (await FileSystem.readAsStringAsync(LOG_FILE).catch(() => ''));
  if (epoch !== fileWriteEpoch) return;
  setLogFileStage('encode');
  const combined = trimFileTail(existing + appendText, maxBytes);
  const combinedBytes = textEncoder.encode(combined).length;
  logFileRewriteAttempts += 1;
  logFileRewriteBytes += combinedBytes;
  setLogFileStage('rewrite');
  await FileSystem.writeAsStringAsync(LOG_FILE, combined);
  if (epoch !== fileWriteEpoch) return;
  fileContentCache = combined;
  fileByteLength = combinedBytes;
}

async function syncLogFile(appendText: string, epoch: number): Promise<void> {
  if (!FileSystem.documentDirectory) {
    throw new Error('documentDirectory unavailable');
  }
  const append = nativeAppendFile();
  // The current file size is only known after opening the log directory.
  // Normal native appends don't need a separate directory round trip.
  if (!append || pendingLogRotation || fileByteLength == null) {
    setLogFileStage('directory');
    await ensureLogDir();
    await finishPendingLogRotation();
  }
  if (epoch !== fileWriteEpoch) return;
  if (!append) {
    await rewriteLogFile(appendText, epoch);
    return;
  }
  if (fileByteLength == null) {
    setLogFileStage('read');
    const existing = fileContentCache
      ?? (await FileSystem.readAsStringAsync(LOG_FILE).catch(() => ''));
    if (epoch !== fileWriteEpoch) return;
    fileByteLength = textEncoder.encode(existing).length;
  }
  setLogFileStage('encode');
  const appendBytes = textEncoder.encode(appendText).length;
  // Only a rollover needs the whole file in memory; ordinary flushes touch
  // nothing but the bytes they add.
  if (fileByteLength + appendBytes > MAX_LOG_FILE_BYTES) {
    // Leave room for subsequent batches, instead of reading/rewriting 2 MiB
    // again on the next flush. Keep the newest complete batch when it fits.
    const retentionBytes = Math.min(MAX_LOG_FILE_BYTES,
      Math.max(LOG_FILE_ROLLOVER_TARGET_BYTES, appendBytes));
    setLogFileStage('directory');
    await ensureLogDir();
    await rewriteLogFile(appendText, epoch, retentionBytes);
    return;
  }
  try {
    logFileAppendAttempts += 1;
    logFileAppendBytes += appendBytes;
    setLogFileStage('append');
    await append(LOG_FILE, appendText);
  } catch {
    // A missing/rotated file or an unavailable native module must still land
    // this batch; the rewrite path creates the file from scratch.
    if (epoch !== fileWriteEpoch) return;
    setLogFileStage('directory');
    await ensureLogDir();
    await rewriteLogFile(appendText, epoch);
    return;
  }
  if (epoch !== fileWriteEpoch) return;
  fileByteLength += appendBytes;
  // The cache would need a full concat to stay correct; readers re-read instead.
  fileContentCache = null;
}

async function flushPendingToFile(requirePhysical = false): Promise<void> {
  // The UI cold-start reset owns the file until the previous session is rotated.
  // New-session entries remain queued and are written immediately afterwards.
  if (coldStartResetPromise) await coldStartResetPromise;
  const epochAtRequest = fileWriteEpoch;
  if (clearState !== 'ready') {
    if (requirePhysical) throw new Error('Debug log reset is incomplete.');
    return;
  }
  while (fileFlushPromise) {
    try {
      await fileFlushPromise;
    } catch (error) {
      if (requirePhysical) throw error;
      return;
    }
    // Another waiter may have taken the queued batch and started its write.
    // An empty queue proves nothing until that writer has also completed.
  }

  if (epochAtRequest !== fileWriteEpoch) return;
  const batch = pendingFileLines.splice(0);
  const batchBytes = pendingFileBytes;
  pendingFileBytes = 0;
  if (batch.length === 0 && !pendingLogRotation
    && pendingFileDroppedLines === reportedPendingFileDroppedLines) return;
  const epoch = fileWriteEpoch;
  const droppedLines = pendingFileDroppedLines;
  const lossNotice = droppedLines > reportedPendingFileDroppedLines
    ? `${new Date().toISOString()} [WARN ] app: INCOMPLETE LOG: ${droppedLines} current-session entries exceeded the pending durable-log budget and were omitted\n`
    : '';
  logFileFlushStarted = logFileClock();

  fileFlushPromise = (async () => {
    try {
      await syncLogFile(batch.join('') + lossNotice, epoch);
      if (epoch === fileWriteEpoch) reportedPendingFileDroppedLines = droppedLines;
      logFileLastFailedStage = null;
    } catch (error) {
      logFileLastFailedStage = logFileStage;
      if (epoch === fileWriteEpoch) {
        pendingFileLines.unshift(...batch);
        pendingFileBytes += batchBytes;
        boundPendingFileLines();
      }
      // The shared writer retains failure for strict callers even when an
      // automatic flush started it. Optional callers suppress only their wait.
      throw error;
    } finally {
      fileFlushPromise = null;
      logFileLastFlushMs = Math.max(0, logFileClock() - (logFileFlushStarted ?? logFileClock()));
      logFileFlushStarted = null;
      setLogFileStage('idle');
    }
  })();

  try {
    await fileFlushPromise;
  } catch (error) {
    if (requirePhysical) throw error;
  }
}

export class RingBuffer {
  private entries: { entry: LogEntry; sequence: number }[] = [];
  private bytes = 0;
  private nextSequence = 1;

  append(entry: LogEntry): void {
    this.entries.push({ entry, sequence: this.nextSequence });
    this.nextSequence += 1;
    this.bytes += entryBytes(entry);
    while (
      this.entries.length > MAX_LOG_LINES ||
      this.bytes > MAX_LOG_BYTES
    ) {
      const removed = this.entries.shift();
      if (!removed) break;
      this.bytes -= entryBytes(removed.entry);
    }
  }

  clear(): void {
    this.entries = [];
    this.bytes = 0;
  }

  loadHistory(history: LogEntry[]): void {
    const merged = [...history, ...this.entries.map(({ entry }) => entry)];
    merged.sort((a, b) => new Date(a.ts).getTime() - new Date(b.ts).getTime());
    this.entries = [];
    this.bytes = 0;
    for (const entry of merged) {
      this.append(entry);
    }
  }

  getEntries(): LogEntry[] {
    return this.entries.map(({ entry }) => entry);
  }

  getCursor(): number {
    return this.nextSequence - 1;
  }

  getEntriesAfter(cursor: number): LogEntry[] {
    const first = this.entries[0]?.sequence;
    if (first == null || Number.isNaN(cursor)) return [];
    // Entries are contiguous after front eviction or a full reload. Only
    // copy the suffix emitted during the just-finished audit action.
    return this.entries.slice(Math.max(0, Math.floor(cursor) - first + 1)).map(({ entry }) => entry);
  }

  getText(): string {
    return this.entries.map(({ entry }) => formatEntry(entry)).join('\n');
  }

  getDisplayText(maxBytes = MAX_LOG_DISPLAY_BYTES): string {
    const limit = Math.max(0, Math.floor(maxBytes));
    if (limit === 0 || this.entries.length === 0) return '';
    const fullBytes = Math.max(0, this.bytes - 1);
    if (fullBytes <= limit) return this.getText();

    const visible: string[] = [];
    let visibleBytes = 0;
    for (let index = this.entries.length - 1; index >= 0; index -= 1) {
      const line = formatEntry(this.entries[index].entry);
      const lineBytes = textEncoder.encode(line).length;
      const separatorBytes = visible.length ? 1 : 0;
      if (lineBytes + separatorBytes + visibleBytes > limit) {
        if (visible.length === 0) {
          const bytes = textEncoder.encode(line);
          let start = Math.max(0, bytes.length - limit);
          while (start < bytes.length && (bytes[start] & 0xc0) === 0x80) start += 1;
          visible.push(textDecoder.decode(bytes.slice(start)));
        }
        break;
      }
      visible.unshift(line);
      visibleBytes += lineBytes + separatorBytes;
    }
    return `[Showing newest ${limit} bytes of ${fullBytes}; compact export and Share full evidence are available]\n${visible.join('\n')}`;
  }

  size(): number {
    return this.entries.length;
  }
}

type Listener = () => void;

const buffer = new RingBuffer();
const listeners = new Set<Listener>();
const applicationJournalListeners = new Set<(entry: LogEntry) => void>();

/** Observe each retained log line. Capture must not throw into the logger. */
export function subscribeApplicationJournal(listener: (entry: LogEntry) => void): () => void {
  applicationJournalListeners.add(listener);
  return () => applicationJournalListeners.delete(listener);
}
let persistTimer: ReturnType<typeof setTimeout> | null = null;
let persistPromise: Promise<void> = Promise.resolve();
let clearState: 'ready' | 'clearing' | 'failed' = 'ready';
let clearPromise: Promise<void> | null = null;
let clearIncludesReports = false;
let activeAuditResetHash: string | null = null;

function notify(): void {
  for (const fn of listeners) fn();
}

function schedulePersist(): void {
  if (persistTimer) return;
  persistTimer = setTimeout(() => {
    persistTimer = null;
    const epoch = fileWriteEpoch;
    persistPromise = persistPromise.then(async () => {
      if (coldStartResetPromise) await coldStartResetPromise;
      if (epoch === fileWriteEpoch && clearState === 'ready') await persistTail();
    });
  }, 500);
}

async function persistTail(): Promise<void> {
  try {
    const tail = buffer.getEntries().slice(-PERSIST_TAIL_LINES);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tail));
  } catch {
    // non-fatal
  }
}

const CONSOLE_MIRROR_MAX_LINES = 400;
const CONSOLE_MIRROR_MAX_CHARS = 1_000;
let consoleMirroredLines = 0;

/**
 * Release builds mirror warn/error lines to the console so logcat (tag
 * ReactNativeJS) carries them for device harnesses. Bounded per process and
 * per line; already redacted. Development builds skip this so LogBox is not
 * flooded by expected recoverable failures.
 */
/** Always mirrored so emulator runs can read the run date the app is showing. */
export const PAYLOAD_RUN_DATE_TAG = 'payload-run-date';

function mirrorToConsole(level: LogLevel, tag: string, messageRedacted: string): void {
  const auditStart = level === 'info'
    && tag === 'perf-audit'
    && messageRedacted.includes('"kind":"start"')
    && messageRedacted.includes('"sessionId":');
  if (level !== 'warn' && level !== 'error' && tag !== PAYLOAD_RUN_DATE_TAG && !auditStart) return;
  if (typeof __DEV__ === 'undefined' || __DEV__) return;
  if (consoleMirroredLines >= CONSOLE_MIRROR_MAX_LINES) return;
  consoleMirroredLines += 1;
  const text = messageRedacted.length > CONSOLE_MIRROR_MAX_CHARS
    ? `${messageRedacted.slice(0, CONSOLE_MIRROR_MAX_CHARS)}…`
    : messageRedacted;
  const line = consoleMirroredLines === CONSOLE_MIRROR_MAX_LINES
    ? `[AR ${level}] ${tag}: ${text} (console mirror limit reached)`
    : `[AR ${level}] ${tag}: ${text}`;
  try {
    if (level === 'error') console.error(line);
    else console.warn(line);
  } catch { /* Console mirroring is best-effort. */ }
}

/** Test hook. */
export function resetConsoleMirrorForTests(): void {
  consoleMirroredLines = 0;
}

function append(level: LogLevel, tag: string, message: string): void {
  // Collapse real newlines so stack traces and audit dumps stay one parseable
  // physical line (callers may also pre-escape via formatErrorTrace).
  const messageRedacted = redactSecrets(
    String(message).replace(/\r/g, '').replace(/\n/g, String.raw`\n`),
  );
  const entry: LogEntry = {
    ts: new Date().toISOString(),
    level,
    tag,
    message: messageRedacted,
  };
  buffer.append(entry);
  mirrorToConsole(level, tag, messageRedacted);
  for (const listener of applicationJournalListeners) {
    try { listener(entry); } catch { /* Journal capture must not drop the log line. */ }
  }
  const line = formatEntry(entry) + '\n';
  pendingFileLines.push(line);
  pendingFileBytes += textEncoder.encode(line).length;
  boundPendingFileLines();
  // Performance reports can be large and include device/app timing context.
  // Keep them local even when general Crashlytics diagnostics are enabled;
  // sharing remains an explicit action from the Debug log screen.
  if (tag !== 'perf-audit') {
    bridgeLogToCrashlytics(level, tag, messageRedacted);
  }
  notify();
  // Audit checkpoints are explicitly flushed by the runner. Avoid scheduling
  // a large AsyncStorage tail serialization in the middle of the next measured
  // navigation phase.
  if (clearState === 'ready') {
    if (tag !== 'perf-audit') schedulePersist();
    scheduleFileFlush();
  }
}

interface StoredPerformanceAudit {
  schemaVersion: typeof PERFORMANCE_AUDIT_SCHEMA_VERSION | 6;
  summaryMarker: string;
  reportJson: string;
}

const PERFORMANCE_AUDIT_REPORT_BEGIN = 'PERFORMANCE_AUDIT_REPORT_BEGIN';
const PERFORMANCE_AUDIT_REPORT_JSON = 'PERFORMANCE_AUDIT_REPORT_JSON';
const PERFORMANCE_AUDIT_REPORT_END = 'PERFORMANCE_AUDIT_REPORT_END';
const PERFORMANCE_AUDIT_REPORT_SIDECAR = 'PERFORMANCE_AUDIT_REPORT_SIDECAR';

function physicalAuditMarker(summaryMarker: string): string {
  return `${PERFORMANCE_AUDIT_REPORT_BEGIN} ${summaryMarker}`;
}

function isPerformanceAuditReportLine(line: string): boolean {
  return (
    line.includes(PERFORMANCE_AUDIT_REPORT_BEGIN) ||
    line.includes(PERFORMANCE_AUDIT_REPORT_JSON) ||
    line.includes(PERFORMANCE_AUDIT_REPORT_END) ||
    line.includes(PERFORMANCE_AUDIT_REPORT_SIDECAR)
  );
}

/** Drop prior audit dump lines so a new reserved-tail write does not stack blocks. */
function stripPerformanceAuditReportLines(content: string): string {
  if (!content) return '';
  // Splitting and rejoining a 2MB log costs two more full copies. Almost every
  // flush has no audit block to strip, so check before paying for it.
  if (
    !content.includes(PERFORMANCE_AUDIT_REPORT_BEGIN) &&
    !content.includes(PERFORMANCE_AUDIT_REPORT_JSON) &&
    !content.includes(PERFORMANCE_AUDIT_REPORT_END) &&
    !content.includes(PERFORMANCE_AUDIT_REPORT_SIDECAR)
  ) {
    return content;
  }
  const hadTrailingNewline = content.endsWith('\n');
  const kept = content
    .split('\n')
    .filter((line) => line.length > 0 && !isPerformanceAuditReportLine(line));
  if (kept.length === 0) return '';
  return kept.join('\n') + (hadTrailingNewline ? '\n' : '');
}

function ensureTrailingNewline(content: string): string {
  if (!content) return '';
  return content.endsWith('\n') ? content : `${content}\n`;
}

/**
 * AsyncStorage is SQLite-backed on Android and a multi-megabyte row is exactly
 * what makes later reads blow the cursor window. The sidecar file already holds
 * the full body, so oversized snapshots are skipped instead of stored, and any
 * previous snapshot is dropped so a stale smaller audit cannot look like the
 * newest one.
 */
export const MAX_AUDIT_SNAPSHOT_STORAGE_CHARS = 128 * 1024;
/** Body budget leaving room for JSON escaping to expand the stored record. */
export const MAX_AUDIT_SNAPSHOT_BODY_CHARS = Math.floor(MAX_AUDIT_SNAPSHOT_STORAGE_CHARS / 2);
async function removeLegacyPerformanceAuditSnapshots(): Promise<void> {
  await Promise.all(
    LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS
      // Schema v6 remains available to the compatibility reader. Only the
      // obsolete v5 snapshot is discarded automatically.
      .filter((key) => key.endsWith('-v5'))
      .map((key) =>
      AsyncStorage.removeItem(key).catch(() => {})),
  );
}

async function storeLatestAuditSnapshot(stored: StoredPerformanceAudit): Promise<void> {
  await removeLegacyPerformanceAuditSnapshots();
  // Measure the body directly: serializing an oversized record only to discard
  // it allocated another full copy of the report on the blocking path. The
  // record that actually lands is JSON.stringify(stored), which escapes every
  // quote in a quote-dense report body and carries summaryMarker too, so budget
  // the body at half the record limit rather than against it.
  if (stored.reportJson.length > MAX_AUDIT_SNAPSHOT_BODY_CHARS) {
    await AsyncStorage.removeItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY).catch(() => {});
    return;
  }
  try {
    await AsyncStorage.setItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // non-fatal once the sidecar exists
  }
}

/** Writes the sidecar and returns its byte length so durability can be checked by size. */
async function writePerformanceAuditSidecar(stored: StoredPerformanceAudit): Promise<number> {
  if (!FileSystem.documentDirectory) return 0;
  await ensureLogDir();
  const payload = JSON.stringify(stored);
  await FileSystem.writeAsStringAsync(PERFORMANCE_AUDIT_SIDECAR_FILE, payload);
  return textEncoder.encode(payload).length;
}

/**
 * Existence and size must stay distinguishable: a platform that does not report
 * a size is fine to skip comparing, but a file that is not there at all is a
 * failed write, and the sidecar is the only copy of the report body.
 */
async function statFile(path: string): Promise<{ exists: boolean; size: number | null }> {
  try {
    const info = await FileSystem.getInfoAsync(path);
    if (!info.exists) return { exists: false, size: null };
    const size = (info as { size?: number }).size;
    return { exists: true, size: typeof size === 'number' ? size : null };
  } catch {
    return { exists: false, size: null };
  }
}

async function readPerformanceAuditSidecar(): Promise<StoredPerformanceAudit | null> {
  if (!FileSystem.documentDirectory) return null;
  try {
    const raw = await FileSystem.readAsStringAsync(PERFORMANCE_AUDIT_SIDECAR_FILE);
    return parseStoredPerformanceAudit(raw);
  } catch {
    return null;
  }
}

/**
 * Persist the complete audit block at the end of the physical log, reserving
 * enough budget so begin/json/end cannot be sliced mid-line by the 2MB trim.
 */
async function writeReservedPerformanceAuditBlock(
  blockText: string,
  epoch: number,
): Promise<void> {
  if (!FileSystem.documentDirectory) {
    throw new Error('documentDirectory unavailable');
  }
  await ensureLogDir();
  await finishPendingLogRotation();
  const existing = fileContentCache ?? (await FileSystem.readAsStringAsync(LOG_FILE).catch(() => ''));
  if (epoch !== fileWriteEpoch) return;
  const cleaned = ensureTrailingNewline(stripPerformanceAuditReportLines(existing));
  const blockBytes = textEncoder.encode(blockText).length;
  if (blockBytes > MAX_LOG_FILE_BYTES) {
    throw new Error(
      `Performance audit block (${blockBytes} bytes) exceeds the ${MAX_LOG_FILE_BYTES}-byte physical log budget`,
    );
  }
  const head = trimToBudget(cleaned, MAX_LOG_FILE_BYTES - blockBytes);
  const combined = ensureTrailingNewline(head) + blockText;
  await FileSystem.writeAsStringAsync(LOG_FILE, combined);
  if (epoch !== fileWriteEpoch) return;
  fileContentCache = combined;
  fileByteLength = textEncoder.encode(combined).length;
}

function parseStoredPerformanceAudit(
  raw: string | null,
  expectedSchema: typeof PERFORMANCE_AUDIT_SCHEMA_VERSION | 6 = PERFORMANCE_AUDIT_SCHEMA_VERSION,
): StoredPerformanceAudit | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<StoredPerformanceAudit>;
    if (
      value.schemaVersion !== expectedSchema ||
      typeof value.summaryMarker !== 'string' ||
      typeof value.reportJson !== 'string'
    ) return null;
    return {
      schemaVersion: expectedSchema,
      summaryMarker: redactSecrets(value.summaryMarker),
      // Private intermediate only. The export redacts the compacted body once,
      // including decoded JSON escapes, immediately before returning it.
      reportJson: value.reportJson,
    };
  } catch {
    return null;
  }
}

const VALID_LOG_LEVELS: LogLevel[] = ['debug', 'info', 'warn', 'error'];

function isValidEntry(entry: unknown): entry is LogEntry {
  if (!entry || typeof entry !== 'object') return false;
  const e = entry as Partial<LogEntry>;
  if (typeof e.ts !== 'string' || !e.ts) return false;
  if (typeof e.level !== 'string' || !VALID_LOG_LEVELS.includes(e.level as LogLevel)) return false;
  if (typeof e.tag !== 'string' || !e.tag) return false;
  if (typeof e.message !== 'string') return false;
  return true;
}

function resetDebugLog(clearSavedReports: boolean, auditHash?: string): Promise<void> {
  if (clearPromise) {
    // A manual Clear must still remove saved reports after a log-only reset.
    return clearSavedReports && !clearIncludesReports
      ? clearPromise.catch(() => {}).then(() => resetDebugLog(true))
      : clearPromise;
  }
  const finishUploadAttemptsClear = clearSavedReports ? beginPublicReportUploadAttemptsClear() : null;
  clearState = 'clearing';
  clearIncludesReports = clearSavedReports;
  fileWriteEpoch += 1;
  if (!auditHash || activeAuditResetHash !== auditHash) {
    buffer.clear();
    pendingFileLines = [];
    pendingFileBytes = 0;
    pendingFileDroppedLines = 0;
    reportedPendingFileDroppedLines = 0;
  }
  activeAuditResetHash = auditHash ?? null;
  fileContentCache = null;
  fileByteLength = null;
  if (persistTimer) {
    clearTimeout(persistTimer);
    persistTimer = null;
  }
  if (fileFlushTimer) {
    clearTimeout(fileFlushTimer);
    fileFlushTimer = null;
  }
  const inFlight = fileFlushPromise;
  const erase = async () => {
    if (inFlight) await inFlight.catch(() => {});
    if (coldStartResetPromise) await coldStartResetPromise;
    await persistPromise;

    const storageKeys = [STORAGE_KEY];
    const filePaths = debugLogFiles();
    if (auditHash) await AsyncStorage.setItem(AUDIT_LOG_RESET_KEY, `pending:${auditHash}`);
    if (clearSavedReports) {
      storageKeys.push(AUDIT_LOG_RESET_KEY, LATEST_PERFORMANCE_AUDIT_STORAGE_KEY, ...LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS);
      filePaths.push(PERFORMANCE_AUDIT_SIDECAR_FILE, `${LOG_DIR}ar-performance-audit-completed.json`);
    }
    await eraseDebugLogFiles(storageKeys, filePaths);
    if (auditHash) await AsyncStorage.setItem(AUDIT_LOG_RESET_KEY, `done:${auditHash}`);
    if (clearSavedReports) clearCompletedPerformanceAuditState();
  };

  clearPromise = Promise.resolve().then(async () => {
    try {
      if (clearSavedReports) {
        await clearCompletedPerformanceAudit(async () => {
          try { await erase(); }
          finally { await finishUploadAttemptsClear?.(); }
        });
      } else {
        await erase();
      }
      pendingLogRotation = false;
      clearState = 'ready';
      activeAuditResetHash = null;
      if (buffer.getEntries().length > 0) schedulePersist();
      if (pendingFileLines.length > 0) scheduleFileFlush();
    } catch (error) {
      clearState = 'failed';
      throw new Error('Debug log clear is incomplete; exporting is blocked until Clear succeeds. ' +
        (error instanceof Error ? error.message : String(error)));
    } finally {
      clearPromise = null;
    }
  });
  if (clearSavedReports) resetClearedPublicReportUpload();
  notify();
  return clearPromise;
}

export const debugLog = {
  debug(tag: string, message: string): void {
    append('debug', tag, message);
  },
  info(tag: string, message: string): void {
    append('info', tag, message);
  },
  warn(tag: string, message: string): void {
    append('warn', tag, message);
  },
  error(tag: string, message: string): void {
    append('error', tag, message);
    void flushPendingToFile();
  },
  /**
   * Start one fresh log session for this UI process. Memory is cleared
   * synchronously before any startup entry can be appended; disk rotation runs
   * ahead of the first flush. Reopening an existing backgrounded process does
   * not reload this module, so its current session remains intact.
   */
  beginColdStartSession(): Promise<void> {
    if (coldStartResetPromise) return coldStartResetPromise;
    fileWriteEpoch += 1;
    buffer.clear();
    pendingFileLines = [];
    pendingFileBytes = 0;
    pendingFileDroppedLines = 0;
    reportedPendingFileDroppedLines = 0;
    fileContentCache = null;
    fileByteLength = null;
    pendingLogRotation = FileSystem.documentDirectory != null;
    if (fileFlushTimer) {
      clearTimeout(fileFlushTimer);
      fileFlushTimer = null;
    }
    const inFlight = fileFlushPromise;
    fileFlushPromise = null;
    notify();
    coldStartResetPromise = (async () => {
      if (inFlight) await inFlight.catch(() => {});
      await AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
      if (FileSystem.documentDirectory) {
        try {
          await finishPendingLogRotation();
        } catch {
          // Physical flushes retry rotation and reject if it is still unsafe.
          // Do not mix new writes into a crash log that rollover would trim.
          debugLog.warn('app', 'Previous session log rotation failed; durable current-session writes will retry before modifying the log');
        }
      }
      // The audit sidecar deliberately survives. A run that crashes the app is
      // precisely when its report matters, and deleting the sidecar on the next
      // launch destroyed the only copy before anyone could read it — which is
      // how a crashed 259-check audit left no trace at all. The AsyncStorage
      // snapshot already persists across launches; this matches it. An explicit
      // `clear()` still removes both.
    })();
    return coldStartResetPromise;
  },
  clear(): Promise<void> {
    return resetDebugLog(true);
  },
  /** Discard the exported log generations while retaining the report and receipt. */
  async startFreshAfterAuditUpload(contentSha256: string, isCurrent = () => true): Promise<void> {
    const reset = await AsyncStorage.getItem(AUDIT_LOG_RESET_KEY);
    if (isCurrent() && reset !== `done:${contentSha256}`) await resetDebugLog(false, contentSha256);
  },
  getText(): string {
    return buffer.getText();
  },
  getDisplayText(maxBytes = MAX_LOG_DISPLAY_BYTES): string {
    return buffer.getDisplayText(maxBytes);
  },
  getEntries(): LogEntry[] {
    return buffer.getEntries();
  },
  getCursor(): number {
    return buffer.getCursor();
  },
  getEntriesAfter(cursor: number): LogEntry[] {
    return buffer.getEntriesAfter(cursor);
  },
  getLogFileUri(): string {
    return LOG_FILE;
  },
  getAndroidLogPathHint(): string {
    return ANDROID_LOG_PATH_HINT;
  },
  async flushToFile(requirePhysical = false): Promise<void> {
    if (fileFlushTimer) {
      clearTimeout(fileFlushTimer);
      fileFlushTimer = null;
    }
    await flushPendingToFile(requirePhysical);
  },
  /**
   * Persist the canonical complete audit to its sidecar file and record a
   * crash-detectable begin/sidecar/end block in the physical diagnostic log.
   *
   * The report body itself lives in exactly one place: the sidecar. Writing a
   * second compacted copy into the log meant compacting the whole object graph,
   * re-serializing it, re-redacting it, appending a megabyte log entry (encoded
   * twice for ring accounting), and reserving that many bytes at the file tail —
   * a dozen megabyte-scale synchronous bursts on the JS thread while the user
   * watched a frozen 100% progress bar. `onStage` lets the caller surface each
   * remaining step and yield the thread between them.
   */
  async storePerformanceAudit(
    summaryMarker: string,
    report: unknown,
    onStage: (stage: string) => Promise<void> | void = () => {},
  ): Promise<void> {
    await onStage('Serializing the report');
    measureAuditEvidence(report);
    const stored: StoredPerformanceAudit = {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      summaryMarker: redactSecrets(summaryMarker),
      reportJson: redactSecrets(JSON.stringify(report)),
    };
    // Sidecar first: AsyncStorage can fail after a durable disk write; reverse order
    // would leave neither physical artifact when setItem throws.
    await onStage('Saving the complete report');
    const sidecarBytes = await writePerformanceAuditSidecar(stored);
    await storeLatestAuditSnapshot(stored);

    await onStage('Recording the report in the log');
    const beginMessage = physicalAuditMarker(stored.summaryMarker);
    const endMessage = `${PERFORMANCE_AUDIT_REPORT_END} ${stored.summaryMarker}`;
    const sidecarMessage = `${PERFORMANCE_AUDIT_REPORT_SIDECAR} ${PERFORMANCE_AUDIT_SIDECAR_FILE}`;
    const blockEntries: LogEntry[] = [beginMessage, sidecarMessage, endMessage].map(
      (message) => ({
        ts: new Date().toISOString(),
        level: 'info' as const,
        tag: 'perf-audit',
        message,
      }),
    );
    for (const entry of blockEntries) {
      buffer.append(entry);
    }
    notify();

    // Flush ordinary pending lines first so the reserved audit write sees a
    // coherent head, then pin the complete block at the file tail.
    if (fileFlushTimer) {
      clearTimeout(fileFlushTimer);
      fileFlushTimer = null;
    }
    await flushPendingToFile(FileSystem.documentDirectory != null);
    if (FileSystem.documentDirectory) {
      const epoch = fileWriteEpoch;
      const blockText = blockEntries.map((entry) => `${formatEntry(entry)}\n`).join('');
      await writeReservedPerformanceAuditBlock(blockText, epoch);
      await onStage('Verifying the saved report');
      // Verify durability by size, not by content. Reading the log back and
      // re-parsing plus re-redacting the sidecar re-processed the very bytes
      // just written — a megabyte of synchronous JS-thread work that blocked
      // long enough for Android to raise its "isn't responding" dialog. Both
      // writes throw on failure, so what is left to prove is that the bytes
      // landed whole, and a stat answers that in constant time.
      const [logStat, sidecarStat] = await Promise.all([
        statFile(LOG_FILE),
        statFile(PERFORMANCE_AUDIT_SIDECAR_FILE),
      ]);
      // Both files must be present. Sizes are compared only when the platform
      // reports them, so a stat without a size degrades to an existence check
      // rather than silently passing a truncated write.
      const logOk = logStat.exists
        && (logStat.size == null || fileByteLength == null || logStat.size === fileByteLength);
      const sidecarOk = sidecarStat.exists
        && (sidecarStat.size == null || sidecarStat.size === sidecarBytes);
      if (!logOk || !sidecarOk) {
        throw new Error('Complete performance audit was not verified in the physical log file');
      }
    }
  },
  /** Export the full retained log and canonical audit, without paste-size truncation. */
  async readCompleteText(audit?: { summaryMarker: string; report: unknown }): Promise<string> {
    if (clearState !== 'ready') {
      throw new Error('Debug log export is blocked until the incomplete Clear operation succeeds.');
    }
    const exportEpoch = fileWriteEpoch;
    const assertExportCurrent = () => {
      if (clearState !== 'ready' || fileWriteEpoch !== exportEpoch) {
        throw new Error('Debug log export was cancelled because Clear started while it was being prepared.');
      }
    };
    if (fileFlushTimer) {
      clearTimeout(fileFlushTimer);
      fileFlushTimer = null;
    }
    await flushPendingToFile();
    assertExportCurrent();
    const rotationPending = pendingLogRotation;
    const text = !FileSystem.documentDirectory || rotationPending
      ? buffer.getText()
      : await FileSystem.readAsStringAsync(LOG_FILE).catch(() => buffer.getText());
    assertExportCurrent();
    let previousText = '';
    if (FileSystem.documentDirectory) {
      const previousPath = rotationPending ? LOG_FILE : PREVIOUS_LOG_FILE;
      try {
        previousText = await FileSystem.readAsStringAsync(previousPath);
      } catch {
        // Missing is normal on a first launch or after Clear. A present or
        // unstatable archive must never disappear from an apparently full export.
        const previousInfo = await FileSystem.getInfoAsync(previousPath).catch(() => null);
        if (previousInfo == null || previousInfo.exists) {
          previousText = '[INCOMPLETE EXPORT: The previous app session could not be read.]';
        }
      }
    }
    assertExportCurrent();
    if (pendingLogRotation !== rotationPending) {
      throw new Error('The previous log was safely archived during export; retry the export.');
    }
    const currentText = pendingFileDroppedLines
      ? `[INCOMPLETE EXPORT: ${pendingFileDroppedLines} current-session entries exceeded the pending durable-log budget and were omitted.]\n${redactSecrets(text)}`
      : redactSecrets(text);
    const clean = previousText || rotationPending
      ? [
        '# Previous app session (retained before restart)',
        redactSecrets(previousText),
        '',
        rotationPending
          ? '# Current app session (memory only; log rotation is pending)\n[INCOMPLETE EXPORT: Current-session entries have not been durably saved.]'
          : '# Current app session',
        currentText,
      ].join('\n')
      : currentText;
    await yieldLogExport();
    await removeLegacyPerformanceAuditSnapshots();
    assertExportCurrent();
    // Prefer the sidecar so a failed/stale AsyncStorage write cannot hide a newer disk report.
    const latest = audit ? {
      summaryMarker: audit.summaryMarker,
      reportJson: JSON.stringify(audit.report),
    } : (await readPerformanceAuditSidecar()) ??
      parseStoredPerformanceAudit(
        await AsyncStorage.getItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY).catch(() => null),
      ) ??
      parseStoredPerformanceAudit(
        await AsyncStorage.getItem(
          LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS.find((key) => key.endsWith('-v6'))!,
        ).catch(() => null),
        6,
      );
    assertExportCurrent();
    if (!latest) return clean;
    // The local sidecar path is inaccessible to the recipient. Include its
    // actual JSON, even for large reports; the uploader selects a suitable host.
    // Normalize JSON escapes before redaction so older reports cannot conceal
    // a secret behind an escaped key or value. Preserve every report field.
    let reportJson = latest.reportJson;
    try {
      const parsed: unknown = JSON.parse(reportJson);
      await yieldLogExport();
      assertExportCurrent();
      reportJson = JSON.stringify(parsed);
    } catch {
      assertExportCurrent();
    }
    await yieldLogExport();
    assertExportCurrent();
    const complete = [
      clean,
      '',
      '# Latest saved performance audit (may be from an earlier app session)',
      redactSecrets(latest.summaryMarker),
      redactSecrets(reportJson),
    ].join('\n');
    assertExportCurrent();
    return complete;
  },
  subscribe(fn: Listener): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  async restoreFromStorage(): Promise<void> {
    const restored: LogEntry[] = [];

    try {
      if (FileSystem.documentDirectory) {
        await ensureLogDir();
        const info = await FileSystem.getInfoAsync(LOG_FILE);
        if (info.exists) {
          const text = await FileSystem.readAsStringAsync(LOG_FILE);
          fileContentCache = text;
          fileByteLength = textEncoder.encode(text).length;
          restored.push(...parseLogFile(text).slice(-MAX_LOG_LINES));
        }
      }
    } catch {
      // non-fatal
    }

    if (restored.length === 0) {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const tail = JSON.parse(raw) as LogEntry[];
          if (Array.isArray(tail)) {
            restored.push(...tail.filter(isValidEntry));
          }
        }
      } catch {
        // ignore corrupt snapshot
      }
    }

    if (restored.length === 0) return;
    // Startup logging may have flushed to the same file while this deferred
    // read was in flight. Do not merge those exact current-session entries a
    // second time into the bounded diagnostic buffer.
    const liveLines = new Set(buffer.getEntries().map(formatEntry));
    buffer.loadHistory(restored.filter((entry) => !liveLines.has(formatEntry(entry))));
    notify();
  },
};

/** Format log bundle for paste.rs upload (header + body). */
export function formatLogUploadBody(entriesText: string, meta?: Record<string, string>): string {
  const lines = ['# AR-app mobile debug log', `generated=${new Date().toISOString()}`];
  if (meta) {
    for (const [key, value] of Object.entries(meta)) {
      lines.push(redactSecrets(`${key}=${value}`));
    }
  }
  // Re-redact at the export boundary so logs restored from an older app build
  // receive the current privacy rules too.
  lines.push('', redactSecrets(entriesText));
  return lines.join('\n');
}

/** Canonical export wrapper: every exported artifact identifies its installed build. */
export function formatVersionedLogExport(
  entriesText: string,
  appVersion: string,
  buildVersion: string,
  meta: Record<string, string> = {},
  options: { fullEvidence?: boolean } = {},
): string {
  return formatLogUploadBody(options.fullEvidence ? entriesText : compactDebugLogExport(entriesText), {
    ...meta,
    app_version: appVersion,
    build_version: buildVersion,
  });
}

export const PASTE_RS_URL = 'https://paste.rs/';
export const PASTE_CNET_URL = 'https://paste.c-net.org/';
export const PASTE_RS_ATTEMPT_TIMEOUT_MS = 20_000;
export const PASTE_RS_TAIL_MAX_BYTES = 128 * 1024;
/** Live paste.rs accepts only this many bytes without returning a partial paste. */
export const PASTE_RS_MAX_FULL_UPLOAD_BYTES = 384 * 1024;

const PASTE_RS_RETRY_BACKOFF_MS = 1_000;
const PASTE_RS_MAX_RETRY_DELAY_MS = 5_000;

export interface PasteRsUploadResult {
  url: string;
  /** paste.rs returned 206 and truncated the submitted body. */
  truncated: boolean;
  /** The client submitted only the newest log tail after two transient failures. */
  clientTruncated: boolean;
  attempts: number;
  originalBytes: number;
  uploadedBytes: number;
}

export interface DebugLogUploadResult extends PasteRsUploadResult {
  provider: 'paste.rs' | 'paste.c-net.org';
  /** Present only for paste.c-net.org and persisted in SecureStore for deletion. */
  deleteKey?: string;
  /**
   * Optional paste.rs shortener whose body is only the content-host URL.
   * Clipboard/UI prefer this when present; `url` remains the deletable content host.
   */
  shareUrl?: string;
}

export interface DebugLogUploadReceipt {
  schemaVersion: 1;
  url: string;
  provider: DebugLogUploadResult['provider'];
  deleteKey?: string;
  /** paste.rs pointer to `url`; preferred for Copy link when present. */
  shareUrl?: string;
  createdAt: string;
  /** Persisted only after an exact full-body read-back succeeds. */
  verified?: boolean;
  /** Local-only identity of an allowlisted report; never sent to the host. */
  contentSha256?: string;
}

/** User-facing paste link: shortener when available, otherwise the content host. */
export function debugLogUploadShareUrl(
  receipt: Pick<DebugLogUploadReceipt, 'url' | 'shareUrl'>,
): string {
  return receipt.shareUrl ?? receipt.url;
}

// Serialize read/modify/write so a completed upload cannot erase another
// upload's deletion capability (or resurrect a concurrently deleted receipt).
let receiptWriteQueue: Promise<unknown> = Promise.resolve();
function mutateUploadReceipts<T>(operation: () => Promise<T>): Promise<T> {
  const result = receiptWriteQueue.then(operation);
  receiptWriteQueue = result.catch(() => {});
  return result;
}

async function writeUploadReceipts(receipts: DebugLogUploadReceipt[]): Promise<void> {
  if (!receipts.length) {
    await SecureStore.deleteItemAsync(DEBUG_LOG_UPLOAD_RECEIPT_KEY);
    return;
  }
  await SecureStore.setItemAsync(DEBUG_LOG_UPLOAD_RECEIPT_KEY, JSON.stringify(receipts), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}

function validateDebugLogUploadReceipt(value: unknown): DebugLogUploadReceipt {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('The saved upload deletion receipt is invalid.');
  }
  const receipt = value as Partial<DebugLogUploadReceipt>;
  let parsed: URL;
  try {
    parsed = new URL(receipt.url ?? '');
  } catch {
    throw new Error('The saved upload deletion receipt has an invalid URL.');
  }
  const expectedProvider = parsed.origin === new URL(PASTE_RS_URL).origin
    ? 'paste.rs'
    : parsed.origin === new URL(PASTE_CNET_URL).origin
      ? 'paste.c-net.org'
      : null;
  let shareUrl: string | undefined;
  if (receipt.shareUrl != null) {
    if (typeof receipt.shareUrl !== 'string') {
      throw new Error('The saved upload deletion receipt is invalid.');
    }
    let shareParsed: URL;
    try {
      shareParsed = new URL(receipt.shareUrl);
    } catch {
      throw new Error('The saved upload deletion receipt is invalid.');
    }
    if (
      shareParsed.protocol !== 'https:' ||
      shareParsed.hostname !== 'paste.rs' ||
      shareParsed.username !== '' ||
      shareParsed.password !== ''
    ) {
      throw new Error('The saved upload deletion receipt is invalid.');
    }
    shareUrl = shareParsed.toString();
  }
  if (
    receipt.schemaVersion !== 1 ||
    expectedProvider == null ||
    parsed.protocol !== 'https:' ||
    parsed.username !== '' ||
    parsed.password !== '' ||
    receipt.provider !== expectedProvider ||
    typeof receipt.createdAt !== 'string' ||
    !Number.isFinite(Date.parse(receipt.createdAt)) ||
    (expectedProvider === 'paste.c-net.org' &&
      (typeof receipt.deleteKey !== 'string' || !receipt.deleteKey)) ||
    (receipt.deleteKey != null && typeof receipt.deleteKey !== 'string') ||
    (receipt.verified != null && typeof receipt.verified !== 'boolean') ||
    (receipt.contentSha256 != null && !/^[a-f0-9]{64}$/.test(receipt.contentSha256))
  ) {
    throw new Error('The saved upload deletion receipt is invalid.');
  }
  return {
    schemaVersion: 1,
    url: parsed.toString(),
    provider: expectedProvider,
    ...(receipt.deleteKey ? { deleteKey: receipt.deleteKey } : {}),
    ...(shareUrl ? { shareUrl } : {}),
    createdAt: receipt.createdAt,
    ...(receipt.verified ? { verified: true } : {}),
    ...(receipt.contentSha256 ? { contentSha256: receipt.contentSha256 } : {}),
  };
}

export async function saveDebugLogUploadReceipt(
  result: Pick<DebugLogUploadResult, 'url' | 'provider' | 'deleteKey' | 'shareUrl'>,
  createdAt = new Date().toISOString(),
  contentSha256?: string,
): Promise<DebugLogUploadReceipt> {
  const receipt = validateDebugLogUploadReceipt({
    schemaVersion: 1,
    url: result.url,
    provider: result.provider,
    ...(result.deleteKey ? { deleteKey: result.deleteKey } : {}),
    ...(result.shareUrl ? { shareUrl: result.shareUrl } : {}),
    createdAt,
    ...(contentSha256 ? { contentSha256 } : {}),
  });
  await mutateUploadReceipts(async () => {
    const receipts = await loadDebugLogUploadReceipts();
    await writeUploadReceipts([receipt, ...receipts.filter((item) => item.url !== receipt.url)]);
  });
  return receipt;
}

export async function loadDebugLogUploadReceipt(): Promise<DebugLogUploadReceipt | null> {
  return (await loadDebugLogUploadReceipts())[0] ?? null;
}

export async function markDebugLogUploadReceiptVerified(
  receipt: DebugLogUploadReceipt,
): Promise<DebugLogUploadReceipt> {
  return mutateUploadReceipts(async () => {
    const receipts = await loadDebugLogUploadReceipts();
    const existing = receipts.find((item) => item.url === receipt.url);
    if (!existing) throw new Error('The upload deletion receipt is no longer available.');
    const verified = { ...existing, verified: true };
    await writeUploadReceipts(receipts.map((item) => item.url === receipt.url ? verified : item));
    return verified;
  });
}

export async function loadDebugLogUploadReceipts(): Promise<DebugLogUploadReceipt[]> {
  const recovery = await loadDebugLogUploadRecoveryReceipt();
  const raw = await SecureStore.getItemAsync(DEBUG_LOG_UPLOAD_RECEIPT_KEY);
  if (raw == null) return recovery ? [validateDebugLogUploadReceipt(recovery)] : [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('The saved upload deletion receipt cannot be read.');
  }
  // Migrate the original single receipt on the next write without losing it.
  const receipts = (Array.isArray(parsed) ? parsed : [parsed]).map(validateDebugLogUploadReceipt);
  return recovery ? [validateDebugLogUploadReceipt(recovery), ...receipts.filter(receipt => receipt.url !== recovery.url)] : receipts;
}

/** Read back the exact submitted text before claiming the link is usable. */
export async function verifyDebugLogUpload(
  receipt: DebugLogUploadReceipt,
  body: string,
  fetchImpl: typeof fetch = fetch,
  options: PasteRsUploadOptions = {},
): Promise<void> {
  const validated = validateDebugLogUploadReceipt(receipt);
  const sleep = options.sleep ?? ((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)));
  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const controller = new AbortController();
    let timedOut = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        (async () => {
          const response = await fetchImpl(validated.url, {
            method: 'GET',
            headers: { Accept: 'text/plain', 'Cache-Control': 'no-cache' },
            signal: controller.signal,
          });
          if (response.status !== 200) {
            throw new Error(`The paste link could not be read (status ${response.status}).`);
          }
          if (await response.text() !== body) {
            throw new Error('The paste link did not return the complete log.');
          }
        })(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            timedOut = true;
            controller.abort();
            reject(new Error('The paste link verification timed out.'));
          }, Math.max(1, options.attemptTimeoutMs ?? 60_000));
        }),
      ]);
      return;
    } catch (error) {
      lastError = error;
    } finally {
      if (timer) clearTimeout(timer);
    }
    // An abort-ignoring transport may still hold the previous GET. Leave the
    // next attempt to the user's explicit retry instead of stacking requests.
    if (timedOut) break;
    if (attempt < 2) await sleep(1_000 * (attempt + 1));
  }
  throw new Error(`${lastError instanceof Error ? lastError.message : 'The paste link could not be verified.'} The link was not copied; retry verification or share the local log.`);
}

export interface PasteRsUploadOptions {
  attemptTimeoutMs?: number;
  sleep?: (ms: number) => Promise<void>;
  now?: () => number;
  /**
   * Fired after paste.c-net.org accepts the full body and before the optional
   * paste.rs shortener runs, so a deletion receipt can be persisted without
   * waiting up to 60s for the shortener.
   */
  onContentHosted?: (result: DebugLogUploadResult) => void | Promise<void>;
}

type PasteRsFailureKind =
  | 'timeout'
  | 'network'
  | 'rate-limit'
  | 'server'
  | 'client'
  | 'invalid-response';

class PasteRsAttemptError extends Error {
  constructor(
    readonly kind: PasteRsFailureKind,
    readonly status?: number,
    readonly responseBody = '',
    readonly retryAfter?: string | null,
  ) {
    super(kind);
    this.name = 'PasteRsAttemptError';
  }

  get transient(): boolean {
    return (
      this.kind === 'timeout' ||
      this.kind === 'network' ||
      this.kind === 'rate-limit' ||
      this.kind === 'server'
    );
  }
}

export class PasteRsUploadError extends Error {
  constructor(
    message: string,
    readonly attempts: number,
    readonly mayHaveUploaded = false,
  ) {
    super(message);
    this.name = 'PasteRsUploadError';
  }
}

function decodePasteEntitiesOnce(text: string): string {
  return text.replace(/&(?:nbsp|lt|gt|amp|quot|#39);/gi, (entity) => {
    switch (entity.toLowerCase()) {
      case '&nbsp;': return ' ';
      case '&lt;': return '<';
      case '&gt;': return '>';
      case '&amp;': return '&';
      case '&quot;': return '"';
      case '&#39;': return "'";
      default: return entity;
    }
  });
}

function sanitizePasteRsResponse(raw: string): string {
  const bounded = raw.length > 65_536 ? raw.slice(0, 65_536) : raw;

  return decodePasteEntitiesOnce(htmlPlainText(bounded))
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);
}

function friendlyPasteRsError(error: PasteRsAttemptError): string {
  switch (error.kind) {
    case 'timeout':
      return 'paste.rs did not respond in time. Try again, or use Share or Copy instead.';
    case 'network':
      return 'Could not reach paste.rs. Check your connection, then try again or use Share or Copy instead.';
    case 'rate-limit':
      return 'paste.rs is rate-limiting uploads. Try again later, or use Share or Copy instead.';
    case 'server':
      return `paste.rs is temporarily unavailable (server error ${error.status ?? 'unknown'}). Try again later, or use Share or Copy instead.`;
    case 'client': {
      const detail = sanitizePasteRsResponse(error.responseBody);
      return `paste.rs rejected the upload (status ${error.status ?? 'unknown'})${detail ? `: ${detail}` : '.'} Use Share or Copy instead.`;
    }
    case 'invalid-response':
      return 'paste.rs returned an invalid upload link. Use Share or Copy instead.';
  }
}

function retryDelayMs(retryAfter: string | null | undefined, now: number): number {
  if (!retryAfter) return PASTE_RS_RETRY_BACKOFF_MS;

  const seconds = Number(retryAfter);
  const requestedMs = Number.isFinite(seconds)
    ? seconds * 1_000
    : Date.parse(retryAfter) - now;
  if (!Number.isFinite(requestedMs)) return PASTE_RS_RETRY_BACKOFF_MS;
  return Math.max(0, Math.min(PASTE_RS_MAX_RETRY_DELAY_MS, requestedMs));
}

function createNewestLogTail(body: string): {
  body: string;
  clientTruncated: boolean;
  originalBytes: number;
  uploadedBytes: number;
} {
  const encoded = textEncoder.encode(body);
  if (encoded.length <= PASTE_RS_TAIL_MAX_BYTES) {
    return {
      body,
      clientTruncated: false,
      originalBytes: encoded.length,
      uploadedBytes: encoded.length,
    };
  }

  let omittedBytes = encoded.length;
  let uploadBody = '';
  for (let pass = 0; pass < 4; pass += 1) {
    const marker =
      `# Earlier debug log content omitted locally before upload ` +
      `(omitted_bytes=${omittedBytes}). Only the newest log tail follows.\n`;
    const markerBytes = textEncoder.encode(marker).length;
    const tailBudget = Math.max(0, PASTE_RS_TAIL_MAX_BYTES - markerBytes);
    let tailStart = Math.max(0, encoded.length - tailBudget);

    // Do not start inside a multi-byte UTF-8 sequence.
    while (tailStart < encoded.length && (encoded[tailStart] & 0xc0) === 0x80) {
      tailStart += 1;
    }

    uploadBody = marker + textDecoder.decode(encoded.slice(tailStart));
    if (tailStart === omittedBytes) break;
    omittedBytes = tailStart;
  }

  return {
    body: uploadBody,
    clientTruncated: true,
    originalBytes: encoded.length,
    uploadedBytes: textEncoder.encode(uploadBody).length,
  };
}

async function runPasteRsAttempt(
  body: string,
  fetchImpl: typeof fetch,
  timeoutMs: number,
): Promise<{ url: string; truncated: boolean }> {
  const controller = new AbortController();
  let timedOut = false;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  const timeout = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
      reject(new PasteRsAttemptError('timeout'));
    }, timeoutMs);
  });

  try {
    const request = (async () => {
      const response = await fetchImpl(PASTE_RS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body,
        signal: controller.signal,
      });
      const raw = (await response.text()).trim();

      if (response.status === 201 || response.status === 206) {
        let parsed: URL;
        try {
          parsed = new URL(raw);
        } catch {
          throw new PasteRsAttemptError('invalid-response', response.status);
        }
        if (parsed.protocol !== 'https:' || parsed.hostname !== 'paste.rs') {
          throw new PasteRsAttemptError('invalid-response', response.status);
        }
        return { url: raw, truncated: response.status === 206 };
      }

      const retryAfter = response.headers?.get?.('Retry-After');
      if (response.status === 429) {
        throw new PasteRsAttemptError('rate-limit', response.status, raw, retryAfter);
      }
      if (response.status === 0) {
        throw new PasteRsAttemptError('network', response.status, raw, retryAfter);
      }
      if (response.status >= 500 && response.status <= 599) {
        throw new PasteRsAttemptError('server', response.status, raw, retryAfter);
      }
      throw new PasteRsAttemptError('client', response.status, raw, retryAfter);
    })();
    return await Promise.race([request, timeout]);
  } catch (error) {
    if (error instanceof PasteRsAttemptError) throw error;
    if (
      timedOut ||
      (error instanceof Error && error.name === 'AbortError')
    ) {
      throw new PasteRsAttemptError('timeout');
    }
    throw new PasteRsAttemptError('network');
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

async function runPasteCnetAttempt(
  body: string,
  fetchImpl: typeof fetch,
  timeoutMs: number,
): Promise<{ url: string; deleteKey?: string }> {
  const controller = new AbortController();
  let timedOut = false;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  const timeout = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
      reject(new PasteRsAttemptError('timeout'));
    }, timeoutMs);
  });

  try {
    const request = (async () => {
      const response = await fetchImpl(PASTE_CNET_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json, */*',
          'Content-Type': 'text/plain',
          'X-UUID': '1',
        },
        body,
        signal: controller.signal,
      });
      const raw = (await response.text()).trim();
      if (response.status < 200 || response.status > 299) {
        const retryAfter = response.headers?.get?.('Retry-After');
        if (response.status === 429) {
          throw new PasteRsAttemptError('rate-limit', response.status, raw, retryAfter);
        }
        if (response.status === 0) {
          throw new PasteRsAttemptError('network', response.status, raw, retryAfter);
        }
        if (response.status >= 500) {
          throw new PasteRsAttemptError('server', response.status, raw, retryAfter);
        }
        throw new PasteRsAttemptError('client', response.status, raw, retryAfter);
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        throw new PasteRsAttemptError('invalid-response', response.status);
      }
      const record = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
      const url = typeof record?.url === 'string' ? record.url.trim() : '';
      const deleteKey = typeof record?.delete_key === 'string' ? record.delete_key.trim() : '';
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(url);
      } catch {
        throw new PasteRsAttemptError('invalid-response', response.status);
      }
      if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== 'paste.c-net.org') {
        throw new PasteRsAttemptError('invalid-response', response.status);
      }
      if (!deleteKey) throw new PasteRsAttemptError('invalid-response', response.status);
      return { url, deleteKey };
    })();
    return await Promise.race([request, timeout]);
  } catch (error) {
    if (error instanceof PasteRsAttemptError) throw error;
    if (timedOut || (error instanceof Error && error.name === 'AbortError')) {
      throw new PasteRsAttemptError('timeout');
    }
    throw new PasteRsAttemptError('network');
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

/**
 * Upload the complete log to paste.c-net.org, then optionally shorten via paste.rs.
 * paste.rs receives only the content-host URL text — never the full log body.
 */
export async function uploadDebugLog(
  body: string,
  fetchImpl: typeof fetch = fetch,
  options: PasteRsUploadOptions = {},
): Promise<DebugLogUploadResult> {
  const timeoutMs = Math.max(1, options.attemptTimeoutMs ?? 60_000);
  const sleep = options.sleep ?? ((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)));
  const originalBytes = textEncoder.encode(body).length;
  let attempts = 0;

  // Primary: full body on paste.c-net.org (canonical content + delete key).
  attempts += 1;
  let content: { url: string; deleteKey?: string };
  try {
    content = await runPasteCnetAttempt(body, fetchImpl, timeoutMs);
  } catch (error) {
    // A timeout or lost response may occur after c-net accepted the POST. A
    // blind retry could create another public copy whose delete key is lost.
    const primaryFailure = error as PasteRsAttemptError;
    const detail = friendlyPasteRsError(primaryFailure)
      .replaceAll('paste.rs', 'paste.c-net.org');
    throw new PasteRsUploadError(
      `The complete debug-log upload failed. ${detail}`,
      attempts,
      ['timeout', 'network', 'invalid-response'].includes(primaryFailure.kind),
    );
  }

  const baseResult: DebugLogUploadResult = {
    url: content.url,
    provider: 'paste.c-net.org',
    ...(content.deleteKey ? { deleteKey: content.deleteKey } : {}),
    truncated: false,
    clientTruncated: false,
    attempts,
    originalBytes,
    uploadedBytes: originalBytes,
  };
  // Persist the deletable content receipt before optional shortening so a
  // process exit during paste.rs cannot strand a public c-net paste.
  if (options.onContentHosted) await options.onContentHosted(baseResult);

  // Secondary: paste.rs holds only the content URL for a shorter share link.
  // Bound independently so a slow shortener cannot block verification/copy of
  // the already-persisted c-net content URL for the full attemptTimeoutMs.
  const shortenerTimeoutMs = Math.min(timeoutMs, 8_000);
  attempts += 1;
  try {
    const shortened = await runPasteRsAttempt(content.url, fetchImpl, shortenerTimeoutMs);
    if (shortened.truncated) {
      for (let cleanupAttempt = 0; cleanupAttempt < 2; cleanupAttempt += 1) {
        try {
          await deleteDebugLogUpload(shortened.url, undefined, fetchImpl, timeoutMs);
          break;
        } catch {
          if (cleanupAttempt === 0) await sleep(PASTE_RS_RETRY_BACKOFF_MS);
        }
      }
      return { ...baseResult, attempts };
    }
    return { ...baseResult, shareUrl: shortened.url, attempts };
  } catch {
    // Shortener failure must not strand the user: the content URL remains usable.
    return { ...baseResult, attempts };
  }
}

/** Delete an allowlisted public upload without sending a deletion key to another host. */
export async function deleteDebugLogUpload(
  url: string,
  deleteKey?: string,
  fetchImpl: typeof fetch = fetch,
  timeoutMs = PASTE_RS_ATTEMPT_TIMEOUT_MS,
): Promise<void> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('The upload link is invalid.');
  }
  const pasteRsOrigin = new URL(PASTE_RS_URL).origin;
  const pasteCnetOrigin = new URL(PASTE_CNET_URL).origin;
  const isPasteRs = parsed.origin === pasteRsOrigin;
  const isPasteCnet = parsed.origin === pasteCnetOrigin;
  if (
    parsed.protocol !== 'https:' ||
    parsed.username !== '' ||
    parsed.password !== '' ||
    (!isPasteRs && !isPasteCnet) ||
    (isPasteCnet && !deleteKey)
  ) {
    throw new Error('This upload cannot be deleted from the app.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(1, timeoutMs));
  try {
    const response = await fetchImpl(url, {
      method: 'DELETE',
      ...(isPasteCnet ? { headers: { 'X-Delete-Key': deleteKey as string } } : {}),
      signal: controller.signal,
    });
    // A retained receipt can outlive an ambiguous successful DELETE. A later
    // 404 is positive absence proof and lets the app finish removing the local
    // receipt instead of stranding it forever.
    if ((response.status < 200 || response.status > 299) && response.status !== 404) {
      throw new Error(`The upload host could not delete the log (status ${response.status}).`);
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('The upload host did not confirm deletion in time.');
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Delete the public copy first, then remove its SecureStore capability receipt.
 * A timeout or host failure deliberately leaves the receipt available to retry.
 */
export async function deleteDebugLogUploadAndReceipt(
  receipt: DebugLogUploadReceipt,
  fetchImpl: typeof fetch = fetch,
  timeoutMs = PASTE_RS_ATTEMPT_TIMEOUT_MS,
): Promise<void> {
  const validated = validateDebugLogUploadReceipt(receipt);
  await deleteDebugLogUpload(validated.url, validated.deleteKey, fetchImpl, timeoutMs);
  if (validated.shareUrl) {
    try {
      await deleteDebugLogUpload(validated.shareUrl, undefined, fetchImpl, timeoutMs);
    } catch {
      // Content host is already gone; an orphaned shortener pointer is non-blocking.
    }
  }
  if (validated.contentSha256) await recordPublicReportUploadAttempt(validated.contentSha256, null);
  await mutateUploadReceipts(async () => {
    const receipts = await loadDebugLogUploadReceipts();
    await writeUploadReceipts(receipts.filter((item) => item.url !== validated.url));
    await removeDebugLogUploadRecoveryReceipt(validated.url);
  });
}

type GlobalErrorUtils = {
  getGlobalHandler?: () => (error: unknown, isFatal?: boolean) => void;
  setGlobalHandler?: (handler: (error: unknown, isFatal?: boolean) => void) => void;
};

let globalHandlersInstalled = false;

/** Test hook — allow reinstalling handlers between Jest cases. */
export function resetGlobalErrorHandlersForTests(): void {
  globalHandlersInstalled = false;
}

/** Log fatal JS errors and unhandled rejections before the process/native layer exits. */
export function installGlobalErrorHandlers(): void {
  if (globalHandlersInstalled) return;
  globalHandlersInstalled = true;

  const utils = (global as typeof global & { ErrorUtils?: GlobalErrorUtils }).ErrorUtils;
  if (utils?.setGlobalHandler) {
    const previous = utils.getGlobalHandler?.();
    utils.setGlobalHandler((error, isFatal) => {
      debugLog.error(
        'global',
        `${isFatal ? 'fatal' : 'js'} trace=${formatErrorTrace(error)}`,
      );
      previous?.(error, isFatal);
    });
  }

  const processLike = global as typeof global & {
    process?: { on?: (event: string, listener: (reason: unknown) => void) => void };
  };
  processLike.process?.on?.('unhandledRejection', (reason) => {
    debugLog.error('global', `unhandledRejection trace=${formatErrorTrace(reason)}`);
  });
}

/**
 * POST plain text to paste.rs. Transient failures get one bounded retry, then
 * one final attempt containing only a UTF-8-safe 128 KiB newest-log tail.
 */
export async function uploadLogsToPasteRs(
  body: string,
  fetchImpl: typeof fetch = fetch,
  options: PasteRsUploadOptions = {},
): Promise<PasteRsUploadResult> {
  const timeoutMs = Math.max(1, options.attemptTimeoutMs ?? PASTE_RS_ATTEMPT_TIMEOUT_MS);
  const sleep = options.sleep ?? ((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)));
  const now = options.now ?? Date.now;
  const originalBytes = textEncoder.encode(body).length;

  let firstFailure: PasteRsAttemptError;
  try {
    const result = await runPasteRsAttempt(body, fetchImpl, timeoutMs);
    return {
      ...result,
      clientTruncated: false,
      attempts: 1,
      originalBytes,
      uploadedBytes: originalBytes,
    };
  } catch (error) {
    firstFailure = error as PasteRsAttemptError;
    if (!firstFailure.transient) {
      throw new PasteRsUploadError(friendlyPasteRsError(firstFailure), 1);
    }
  }

  await sleep(retryDelayMs(firstFailure.retryAfter, now()));

  let secondFailure: PasteRsAttemptError;
  try {
    const result = await runPasteRsAttempt(body, fetchImpl, timeoutMs);
    return {
      ...result,
      clientTruncated: false,
      attempts: 2,
      originalBytes,
      uploadedBytes: originalBytes,
    };
  } catch (error) {
    secondFailure = error as PasteRsAttemptError;
    if (!secondFailure.transient) {
      throw new PasteRsUploadError(friendlyPasteRsError(secondFailure), 2);
    }
  }

  await sleep(retryDelayMs(secondFailure.retryAfter, now()));

  const tail = createNewestLogTail(body);
  try {
    const result = await runPasteRsAttempt(tail.body, fetchImpl, timeoutMs);
    return {
      ...result,
      clientTruncated: tail.clientTruncated,
      attempts: 3,
      originalBytes: tail.originalBytes,
      uploadedBytes: tail.uploadedBytes,
    };
  } catch (error) {
    const finalFailure = error as PasteRsAttemptError;
    throw new PasteRsUploadError(friendlyPasteRsError(finalFailure), 3);
  }
}
