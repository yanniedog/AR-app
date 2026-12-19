// Builds the markdown posted to GitHub when an explorer run ends.
// Usage: node post-summary.mjs <explorer-out dir> <run id>
import fs from 'node:fs';
import path from 'node:path';
import { auditCompletion, auditCoverageLine, auditOutcomeLine, decodeAuditExport } from './audit-export.mjs';
import { renderOutcome, renderSessionCoverage } from './session-verdict.mjs';
import { groupAuditFailures, renderAuditFailureGroups } from './audit-findings.mjs';

import { rateSummary } from './rate-summary.mjs';

const [dir, runId] = process.argv.slice(2);
const read = f => { try { return fs.readFileSync(path.join(dir, f), 'utf8'); } catch { return ''; } };
const json = f => { try { return JSON.parse(read(f)); } catch { return {}; } };

const run = json('run.json');
const audit = json('audit.json');
const report = read('report.md');
const logcat = read('logcat.txt');
const out = [];
const reportData = json('report.json');
const steps = reportData.steps ?? [];
// audit.json is assigned after the finished snapshot. Bind observation
// windows to that specific elapsed time and never borrow an earlier audit.
const finishIndex = steps.findLastIndex(step => step.name === 'audit finished'
  && Number.isFinite(audit.elapsedMs) && step.auditElapsedMs === audit.elapsedMs);
const priorFinishIndex = finishIndex < 0 ? -1 : steps.slice(0, finishIndex).findLastIndex(step => step.name === 'audit finished');
const auditProgressSteps = finishIndex < 0 ? [] : steps.slice(priorFinishIndex + 1, finishIndex);
const nextAuditIndex = finishIndex < 0 ? -1 : steps.findIndex((step, index) => index > finishIndex && step.name === 'audit screen');
const auditDeliverySteps = finishIndex < 0 ? [] : steps.slice(finishIndex + 1, nextAuditIndex < 0 ? undefined : nextAuditIndex);
const sessionVerdict = reportData.session;
const auditLine = (report.match(/^\*\*Audit.*$/m) || report.match(/^Mode .*$/m) || ['no run summary'])[0];
out.push(`explorer run ${runId} on ${run.tag || '?'} (${run.mode || '?'})`, '');
if (sessionVerdict) out.push(...renderOutcome(sessionVerdict));
if (['session', 'full', 'audit'].includes(run.mode)) out.push(...rateSummary(dir));
out.push(...renderSessionCoverage(reportData));
let decoded;
if (fs.existsSync(path.join(dir, 'audit-log.txt'))) {
  try {
    const body = read('audit-log.txt');
    // A multi-audit script can retain an earlier export file if a later
    // upload fails. Only the current attempt's recorded receipt binds it.
    if (!audit.url || !Number.isSafeInteger(audit.logBytes) || audit.logBytes !== Buffer.byteLength(body)) {
      throw new Error('Retained export is not bound to the current audit upload');
    }
    decoded = decodeAuditExport(body);
  } catch (error) {
    out.push(`Audit log could not be verified: ${error.message}`, '');
  }
}
const completion = auditCompletion(decoded);
out.push(audit.kind ? `**${auditOutcomeLine({ ...audit, completion })}**` : auditLine, '');
function auditCounter(match) {
  if (!match) return null;
  const [done, total] = match.slice(1).map(value => Number(value.replaceAll(',', '')));
  return Number.isSafeInteger(done) && Number.isSafeInteger(total) && done >= 0 && total > 0 && done <= total
    ? `${match[1]} / ${match[2]}` : null;
}

function reportGapCounts(title, gaps, fields) {
  const counts = fields.flatMap(([key, singular, plural = singular + 's']) => {
    const count = gaps?.[key];
    return Number.isSafeInteger(count) && count > 0
      ? [`${count} ${count === 1 ? singular : plural}`] : [];
  });
  if (counts.length) out.push(`${title}: ${counts.join(', ')}`, '');
}

if (completion) {
  out.push(auditCoverageLine(completion), '');
  const gaps = decoded.completion.gaps;
  if (completion.coverageComplete === false) reportGapCounts('Coverage gaps', gaps, [
    ['unverifiedLinks', 'unverified link'],
    ['pendingProbes', 'pending probe'],
    ['unavailableChecks', 'unavailable check'],
    ['depositPopulationGaps', 'deposit population gap'],
    ['unavailableResponsivenessChecks', 'unavailable responsiveness check'],
    ['bankResponseCoverageGaps', 'bank response coverage gap'],
  ]);
  if (completion.detailsComplete === false) reportGapCounts('Diagnostic detail gaps', gaps, [
    ['truncatedEvidenceFields', 'truncated evidence field'],
    ['omittedEvidenceChars', 'omitted evidence character'],
    ['truncatedJournalEntries', 'truncated journal entry', 'truncated journal entries'],
    ['omittedJournalEntries', 'omitted journal entry', 'omitted journal entries'],
    ['omittedJournalChars', 'omitted journal character'],
    ['uncertainJournalOmissions', 'uncertain journal omission'],
  ]);
} else if (audit.kind) {
  // A finished visible result is not a checksum-verified export. Keep
  // each completeness dimension explicitly unknown if collection failed.
  out.push(auditCoverageLine({}), '');
  const progress = auditProgressSteps.filter(step => /^audit \d+ min$/.test(step.name)
    && step.alive === true && !step.anr).flatMap(step => (step.visible ?? []).flatMap(label => {
      const counter = auditCounter(/^Checks ([\d,]+) \/ ([\d,]+)$/.exec(label)
        ?? /^([\d,]+) \/ ([\d,]+) Checks$/.exec(label));
      return counter ? [counter] : [];
    })).at(-1);
  const hasObservedProgress = Boolean(progress);
  const FINISHED_RESULT_OUTCOMES = new Set([
    'result upload uncertain',
    'result upload failed',
    'result export not found',
    'result report scan incomplete',
    'result report viewport unavailable',
  ]);
  const finished = steps[finishIndex];
  const labels = finished?.visible ?? [];
  const resultStageReached = (FINISHED_RESULT_OUTCOMES.has(audit.outcome) || (!audit.outcome && Boolean(audit.url)))
    && !labels.some(label => /Audit (?:cancelled|runner failed)/.test(label));
  const executedIndex = labels.indexOf('Executed');
  const executed = hasObservedProgress && resultStageReached
    && finished?.alive === true && !finished.anr && !finished.captureWithheld
    && labels.includes('App health audit') && executedIndex >= 0 && executedIndex === labels.lastIndexOf('Executed')
    ? auditCounter(/^([\d,]+) \/ ([\d,]+)$/.exec(labels[executedIndex + 1] ?? ''))
    : null;
  if (executed) {
    out.push(`Finished audit screen: Executed ${executed} (screen observation only; ${decoded ? 'final counts unverified' : 'export unverified'})`, '');
  } else if (progress) {
    out.push(`Last observed audit progress: Checks ${progress} (screen observation only; final counts unverified)`, '');
  }
}

function reportAuditStop(completed, planned, error) {
  const text = typeof error === 'string' ? error : typeof error?.message === 'string' ? error.message : '';
  const timeout = text.replace(/^[A-Za-z][A-Za-z -]{0,79} failed: PerformanceAuditStepTimeoutError: /, '')
    .match(/^[A-Za-z][A-Za-z -]{0,79} (?:timed out after \d{1,8}ms|exceeded the \d{1,3}-second step limit)\b/)?.[0];
  const pending = error?.type === 'PerformanceAuditPendingMutationError' || /\bdid not settle before its deadline\b/.test(text);
  const reason = timeout || (pending ? 'An audit action did not settle before its deadline' : '');
  out.push(`App audit stopped after ${completed} of ${planned} checks.${reason ? ` ${reason}.` : ''}`, '');
}

if (audit.kind && completion?.collectionComplete === false) {
  // A partial export includes the terminal check. Its metrics retain the
  // original plan, even when the shortened export has its own smaller tally.
  // Setup-stage failures keep their stage id, so pick the last failed check that carries the stop tally.
  const failed = decoded.checks.findLast(check => check?.status === 'fail'
    && Number.isSafeInteger(check.metrics?.completedBeforeFailure) && Number.isSafeInteger(check.metrics?.plannedChecks));
  const { completedBeforeFailure, plannedChecks } = failed?.metrics ?? {};
  if (Number.isSafeInteger(completedBeforeFailure) && Number.isSafeInteger(plannedChecks)
    && completedBeforeFailure >= 0 && plannedChecks >= completedBeforeFailure) {
    reportAuditStop(completedBeforeFailure, plannedChecks, failed.error);
  }
} else if (audit.kind && !completion) {
  // Use the final audit start marker to bind any terminal failure to this run.
  // Match the structured payload rather than a logcat prefix so brief and -v time formats both work.
  const currentSession = Array.from(logcat.matchAll(
    /\[AR info\] perf-audit: \{[^\r\n]*"kind":"start"[^\r\n]*"sessionId":"([^"]+)"/g,
  )).at(-1)?.[1];
  const stop = currentSession
    ? Array.from(logcat.matchAll(
        /\[AR error\] perf-audit: PERFORMANCE_AUDIT_FAILURE session=(\S+) completed=(\d+) planned=(\d+) path=\S+ error=(?:Error: )?([^\\\r\n]*)/g,
      )).filter(match => match[1] === currentSession).at(-1)
    : null;
  if (stop) {
    reportAuditStop(stop[2], stop[3], { message: stop[4] });
  }
}
const network = decoded?.appHealth?.checks?.find(check => check.code === 'network-policy')?.metrics;
if (network?.policyViolations > 0) {
  const counts = [network.unattributedTransportViolations, network.untrustedExternalLinkResponses, network.untrustedNonLinkResponses];
  if (counts.every(Number.isSafeInteger)) {
    out.push(`Network policy: ${counts[0]} unattributed transports, ${counts[1]} untrusted external-link responses, ${counts[2]} untrusted non-link responses`, '');
  }
}
if (audit.debugLog?.url) {
  out.push(`Debug log: ${audit.debugLog.url}${audit.debugLog.error ? ` (fetch failed: ${audit.debugLog.error})` : ''}`, '');
} else if (audit.kind || audit.debugLog) {
  // A missing URL is not evidence that no upload was attempted. Preserve
  // the final visible status, without claiming a public copy or host fault.
  const step = auditDeliverySteps.findLast(step => step.name === 'debug log uploaded');
  const visible = step?.alive === true && !step.anr && step.visible?.includes('Debug log') ? step.visible : [];
  const status = visible.includes('Upload uncertain') ? 'Upload uncertain'
    : visible.includes('Upload failed') ? 'Upload failed' : null;
  out.push(`Debug log: no verified URL${status ? ` (device reported ${status})` : ' (upload outcome unverified)'}${audit.debugLog?.error ? ` · ${audit.debugLog.error}` : ''}`, '');
}
if (audit.url) out.push(`Audit log: ${audit.url}`, '');
if (audit.logContentUrl && audit.logContentUrl !== audit.url) out.push(`Audit log (full file): ${audit.logContentUrl}`, '');
if ((audit.kind || /audit|full/.test(run.mode || '')) && !audit.url) out.push(`Audit log: no URL${audit.outcome ? ` (outcome: ${audit.outcome})` : ''}`, '');
{
  const repo = process.env.GITHUB_REPOSITORY || 'yanniedog/AR-app';
  const raw = f => `https://github.com/${repo}/blob/explorer/run-${runId}/${f}?raw=true`;
  const files = ['rate-evidence.json', 'logcat.txt', 'report.md', 'audit.json', 'audit-log.txt', 'ux-review.md'].filter(f => fs.existsSync(path.join(dir, f)));
  if (files.length) out.push(`Run files: ${files.map(f => `[${f}](${raw(f)})`).join(' | ')}`, '');
}

const shots = json('shots/shots-result.json');
if (read('shots/shots-failed')) out.push('Screenshot pass failed', '');
if (shots.results) {
  const repo = process.env.GITHUB_REPOSITORY || 'yanniedog/AR-app';
  const base = `https://github.com/${repo}/blob/explorer/run-${runId}/shots`;
  out.push(`Screens: ${shots.count} captured | ${shots.flagged} flagged`, '');
  for (const r of shots.results.filter(x => x.flags.length)) out.push(`- ${r.name}: ${r.flags.join('; ')}${r.flags.includes('contact sheet failed') ? ` ([thumb](${base}/thumbs/${r.name}.jpg?raw=true))` : ''}`);
  const sheets = (shots.sheets || []).map(n => `[${n}](${base}/contact-${n}.jpg?raw=true)`);
  out.push('', sheets.length ? `Contact sheets: ${sheets.join(' | ')}` : 'No screenshots captured', '');
}

const ux = json('ux-review.json');
if (ux.summaryLines) out.push(...ux.summaryLines, '');
else if (read('ux-review-failed')) out.push(`UX review failed (status ${read('ux-review-failed').trim()}), no rubric for this run`, '');

if (decoded) {
  const finalCounts = completion?.collectionComplete === true && completion.detailsComplete === true;
  if (!finalCounts) out.push('Exported results below are partial observations; final counts unverified.', '');
  const checks = decoded.checks || [];
  const count = s => checks.filter(c => c.status === s).length;
  out.push(`${finalCounts ? 'Checks' : 'Checks present in export (final counts unverified)'}: ${checks.length} | pass ${count('pass')} | warn ${count('warn')} | fail ${count('fail')}`, '');
  const failed = checks.filter(c => c.status === 'fail');
  const byCode = {};
  for (const c of failed) byCode[c.failureCode || 'none'] = (byCode[c.failureCode || 'none'] || 0) + 1;
  out.push((finalCounts ? 'Failures by code: ' : 'Exported failures by code: ') + JSON.stringify(byCode), '');
  const positions = decoded.completion?.failurePositions ?? [];
  if (positions.length) {
    const timing = positions.filter(position => position.category === 'timing').length;
    out.push(`${finalCounts ? 'Failure positions' : 'Exported failure positions'}: ${positions.length - timing} non-timing | ${timing} timing`, '');
  }
  const timingPositions = new Set(positions.filter(position => position.source === 'performance'
    && position.category === 'timing').map(position => position.position));
  const performanceFailures = checks.flatMap((check, index) => check.status === 'fail'
    ? [{ ...check, timing: timingPositions.has(index + 1) }] : []);
  out.push(...renderAuditFailureGroups(groupAuditFailures(performanceFailures)), '');
  const healthFailures = (decoded.appHealth?.checks ?? []).filter(check => check.status === 'fail')
    .map(check => ({ id: check.code, kind: 'app health', failureCode: check.domain }));
  const ordered = [...healthFailures, ...performanceFailures].sort((a, b) => Number(Boolean(a.timing)) - Number(Boolean(b.timing)));
  out.push('| check | kind | ms | code |', '| --- | --- | --- | ----- |');
  for (const c of ordered.slice(0, 60)) {
    out.push(`| ${c.id ?? '(redacted)'} | ${c.kind} | ${Math.round(c.durationMs || 0)} | ${c.failureCode || ''} |`);
  }
  if (ordered.length > 60) out.push(`| ... ${ordered.length - 60} more in the results branch | | | |`);
}

const crash = logcat.split('\n').filter(l => /AndroidRuntime.*(FATAL EXCEPTION|addViewAt|Caused by|Exception)/.test(l)).slice(0, 12);
if (crash.length) {
  out.push('', 'Crash:', '```', ...crash.map(l => l.slice(0, 220)), '```');
  const journeys = logcat.split('\n').filter(l => /perf-audit.*"id":"journey-/.test(l)).slice(-6)
    .map(l => (l.match(/"id":"(journey-[^"]+)".*?"status":"(\w+)"/) || []).slice(1).join(' '));
  if (journeys.length) out.push('', 'Last journeys before crash: ' + journeys.join(', '));
}
const official = new Map();
for (const line of logcat.split('\n')) {
  const m = line.match(/official-data-summary: stage=(\w+) source=(\S+) reason=(.+?)\s*$/);
  if (m) official.set(`${m[2]} ${m[1]} ${m[3]}`, (official.get(`${m[2]} ${m[1]} ${m[3]}`) || 0) + 1);
}
if (official.size) {
  out.push('', 'Official data fetch failures (app log, each distinct failure once):', '| source | stage | reason | times |', '| --- | --- | --- | --- |');
  for (const [key, count] of [...official].slice(0, 12)) {
    const [source, stage, ...reason] = key.split(' ');
    out.push(`| ${source} | ${stage} | ${reason.join(' ').replace(/\|/g, '/')} | ${count} |`);
  }
}
const reach = read('source-reachability.txt').split('\n').filter(Boolean);
if (reach.length) {
  out.push('', 'Official data reachability from the runner (curl):', '```', ...reach.slice(0, 12).map(l => l.slice(0, 200)), '```');
}
const tls = read('rba-tls.txt').split('\n').filter(Boolean);
if (tls.length) {
  out.push('', 'RBA TLS chain and emulator clock:', '```', ...tls.slice(0, 10).map(l => l.slice(0, 200)), '```');
}
out.push('', `Results branch: explorer/run-${runId}`);
let body = out.join('\n');
if (body.length > 60000) body = body.slice(0, 60000) + '\n...truncated';
process.stdout.write(body);
