import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const explorer = path.join(__dirname, '..', 'tools', 'app-explorer');

test('release 1.0.536 incomplete export preserves visible progress and uncertain debug delivery', () => {
  // Unmodified audit.json and retained report step fields from the actual
  // full/live run 49144462082. The result was not available for verification.
  const capture = JSON.parse(fs.readFileSync(path.join(explorer, 'testdata', '49144462082-export-unverified.json'), 'utf8'));
  expect(capture.run.tag).toBe('app-v1.0.536');
  expect(capture.report.app).toEqual({versionName: '1.0.536', versionCode: 592});
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-export-gap-'));
  try {
    for (const name of ['run', 'report', 'audit']) {
      fs.writeFileSync(path.join(out, name + '.json'), JSON.stringify(capture[name]));
    }
    const lines = execFileSync(process.execPath, [path.join(explorer, 'post-summary.mjs'), out, String(capture.run.runId)], {encoding: 'utf8'}).split('\n');
    expect(lines).toContain('**Audit live: outcome unverified | runner: result export not found | 1085 s**');
    expect(lines).toContain('Collection: unverified | Coverage: unverified | Details: unverified');
    expect(lines).toContain('Last observed audit progress: Checks 2,839 / 2,840 (screen observation only; final counts unverified)');
    expect(lines).toContain('Debug log: no verified URL (device reported Upload uncertain)');
    expect(lines).toContain('Audit log: no URL (outcome: result export not found)');
    expect(lines.some(line => /^Checks: |^Failure positions: /.test(line))).toBe(false);
  } finally {
    fs.rmSync(out, {recursive: true, force: true});
  }
});
