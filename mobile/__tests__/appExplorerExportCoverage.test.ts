import { execFileSync } from 'child_process';
import { createHash } from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { gzipSync } from 'zlib';

const explorer = path.join(__dirname, '..', 'tools', 'app-explorer');
const readCapture = (name: string) => JSON.parse(fs.readFileSync(path.join(explorer, 'testdata', name + '.json'), 'utf8'));
const missing = () => readCapture('49144462082-export-unverified');

function summary(capture: ReturnType<typeof missing>, body?: string) {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-export-gap-'));
  try {
    for (const name of ['run', 'report', 'audit']) {
      fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(capture[name]));
    }
    if (body !== undefined) fs.writeFileSync(path.join(out, 'audit-log.txt'), body);
    return execFileSync(process.execPath, [path.join(explorer, 'post-summary.mjs'), out, String(capture.run.runId)], {encoding: 'utf8'}).split('\n');
  } finally {
    fs.rmSync(out, {recursive: true, force: true});
  }
}

test('release 1.0.536 incomplete export preserves visible progress and uncertain debug delivery', () => {
  // Original audit.json and retained report step fields from full/live run 49144462082.
  const capture = missing();
  expect(capture.run.tag).toBe('app-v1.0.536');
  expect(capture.report.app).toEqual({versionName: '1.0.536', versionCode: 592});
  const lines = summary(capture);
  expect(lines).toContain('**Audit live: outcome unverified | runner: result export not found | 1085 s**');
  expect(lines).toContain('Collection: unverified | Coverage: unverified | Details: unverified');
  expect(lines).toContain('Last observed audit progress: Checks 2,839 / 2,840 (screen observation only; final counts unverified)');
  expect(lines).toContain('Debug log: no verified URL (device reported Upload uncertain)');
  expect(lines).toContain('Audit log: no URL (outcome: result export not found)');
  expect(lines.some(line => /^Checks: |^Failure positions: /.test(line))).toBe(false);
});

test('an actual suffix-order running counter is accepted when its prefix duplicate is absent', () => {
  const capture = missing();
  // Replay only the suffix-order label already present in this actual native snapshot.
  for (const step of capture.report.steps) step.visible = step.visible.filter((label: string) => !/^Checks \d/.test(label));
  expect(summary(capture)).toContain('Last observed audit progress: Checks 2,839 / 2,840 (screen observation only; final counts unverified)');
});

test('the earlier real audit observation cannot be attached to a later finished audit', () => {
  const capture = missing();
  const prior = readCapture('49097437246-audit-progress');
  // Replay two real captured boundaries, omitting the later progress observation
  // to exercise the missing-capture path; this is not a new device audit.
  capture.report.steps = [...prior.steps, ...capture.report.steps.filter((step: {name: string}) => !/^audit \d+ min$/.test(step.name))];
  const lines = summary(capture);
  expect(lines.some(line => line.startsWith('Last observed audit progress:'))).toBe(false);
  expect(lines).toContain('Collection: unverified | Coverage: unverified | Details: unverified');
});

test('a retained debug delivery error still states that no verified URL exists', () => {
  const capture = missing();
  const debug = capture.report.steps.find((step: {name: string}) => step.name === 'debug log uploaded');
  capture.audit.debugLog.error = debug.error;
  expect(summary(capture)).toContain('Debug log: no verified URL (device reported Upload uncertain) · debug log upload URL not shown');
  capture.report.steps = capture.report.steps.filter((step: {name: string}) => step.name !== 'debug log uploaded');
  expect(summary(capture)).toContain('Debug log: no verified URL (upload outcome unverified) · debug log upload URL not shown');
});

test('a checksum-bound excerpt of actual exported checks is not a final audit total', () => {
  const capture = missing();
  const excerpt = readCapture('49172039772-export-check-excerpt');
  // Re-encode only two actual check observations without their original completion
  // metadata to exercise the incomplete-evidence parser, not simulate bank data.
  const raw = Buffer.from(JSON.stringify({app: excerpt.app, checks: excerpt.checks}));
  const body = JSON.stringify({format: 'ar-audit-gzip-v1', bytes: raw.length,
    sha256: createHash('sha256').update(raw).digest('hex'), gzip_base64: gzipSync(raw).toString('base64')});
  capture.audit = {...excerpt.audit, logBytes: Buffer.byteLength(body)};
  const lines = summary(capture, body);
  expect(lines).toContain('Collection: unverified | Coverage: unverified | Details: unverified');
  expect(lines).toContain('Exported results below are partial observations; final counts unverified.');
  expect(lines).toContain('Checks present in export (final counts unverified): 2 | pass 1 | warn 0 | fail 1');
  expect(lines).toContain('Exported failures by code: {"step-limit-exceeded":1}');
  expect(lines.some(line => /^Checks: |^Failure positions: /.test(line))).toBe(false);
  // The same retained file cannot be attributed to the later missing upload.
  const stale = summary(missing(), body);
  expect(stale).toContain('Audit log could not be verified: Retained export is not bound to the current audit upload');
  expect(stale.some(line => line.startsWith('Checks present in export'))).toBe(false);
});

test('explains the recorded coverage and detail gaps without promoting partial findings to final counts', () => {
  const capture = readCapture('50240337138-export-gap-excerpt');
  const raw = Buffer.from(JSON.stringify(capture.export));
  const body = JSON.stringify({ format: 'ar-audit-gzip-v1', bytes: raw.length,
    sha256: createHash('sha256').update(raw).digest('hex'), gzip_base64: gzipSync(raw).toString('base64') });
  capture.audit.logBytes = Buffer.byteLength(body);
  const lines = summary(capture, body);
  expect(lines).toContain('Collection: complete | Coverage: incomplete | Details: incomplete');
  expect(lines).toContain('Coverage gaps: 934 unverified links, 33 pending probes, 5 unavailable checks, 4 deposit population gaps, 4 unavailable responsiveness checks, 1 bank response coverage gap');
  expect(lines).toContain('Diagnostic detail gaps: 2 truncated journal entries, 1653 omitted journal characters');
  expect(lines).toContain('Exported results below are partial observations; final counts unverified.');
  expect(summary(missing(), body).some(line => /^(Coverage gaps|Diagnostic detail gaps):/.test(line))).toBe(false);
});

test('reports the observed finished counter when the release audit upload is uncertain', () => {
  const capture = readCapture('50440960759-finished-audit-screen');
  const lines = summary(capture);
  expect(lines).toContain('Collection: unverified | Coverage: unverified | Details: unverified');
  expect(lines).toContain('Finished audit screen: Executed 2,859 / 2,881 (screen observation only; export unverified)');
  expect(lines.some(line => line.startsWith('Last observed audit progress:'))).toBe(false);
  expect(lines.some(line => /^(Checks|Failure positions):/.test(line))).toBe(false);

  const previousAttempt = readCapture('49144462082-export-unverified');
  capture.audit = previousAttempt.audit;
  expect(summary(capture).some(line => line.startsWith('Finished audit screen:'))).toBe(false);
});

test('rejects a finished Executed counter when the current audit lacks progress or result-stage outcome', () => {
  const withoutProgress = readCapture('50440960759-finished-audit-screen');
  withoutProgress.report.steps = withoutProgress.report.steps.filter((step: {name: string}) => !/^audit \d+ min$/.test(step.name));
  expect(summary(withoutProgress).some(line => line.startsWith('Finished audit screen:'))).toBe(false);

  for (const outcome of ['cancelled', 'runner failed', 'app crashed', 'stalled at 337 / 410']) {
    const capture = readCapture('50440960759-finished-audit-screen');
    capture.audit = { ...capture.audit, outcome };
    const lines = summary(capture);
    expect(lines.some(line => line.startsWith('Finished audit screen:'))).toBe(false);
    expect(lines).toContain('Last observed audit progress: Checks 337 / 410 (screen observation only; final counts unverified)');
  }

  const cancelledLabel = readCapture('50440960759-finished-audit-screen');
  cancelledLabel.report.steps.find((step: {name: string}) => step.name === 'audit finished').visible.push('Audit cancelled');
  expect(summary(cancelledLabel).some(line => line.startsWith('Finished audit screen:'))).toBe(false);

  const runnerFailedLabel = readCapture('50440960759-finished-audit-screen');
  runnerFailedLabel.report.steps.find((step: {name: string}) => step.name === 'audit finished').visible.push('Audit runner failed');
  expect(summary(runnerFailedLabel).some(line => line.startsWith('Finished audit screen:'))).toBe(false);
});

test('labels a verified export without recognised completion as final counts unverified', () => {
  const capture = readCapture('50440960759-finished-audit-screen');
  const excerpt = readCapture('49172039772-export-check-excerpt');
  const raw = Buffer.from(JSON.stringify({ app: excerpt.app, checks: excerpt.checks }));
  const body = JSON.stringify({
    format: 'ar-audit-gzip-v1',
    bytes: raw.length,
    sha256: createHash('sha256').update(raw).digest('hex'),
    gzip_base64: gzipSync(raw).toString('base64'),
  });
  capture.audit = {
    ...capture.audit,
    url: excerpt.audit.url,
    outcome: null,
    logBytes: Buffer.byteLength(body),
  };
  const lines = summary(capture, body);
  expect(lines).toContain('Finished audit screen: Executed 2,859 / 2,881 (screen observation only; final counts unverified)');
  expect(lines.some(line => line.includes('export unverified'))).toBe(false);
});
