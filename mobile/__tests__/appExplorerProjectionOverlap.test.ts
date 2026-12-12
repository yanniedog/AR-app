import { execFileSync } from 'node:child_process';
import path from 'node:path';

const checker = path.join(__dirname, '..', 'tools', 'app-explorer', 'ux-checks.mjs');

// Original redacted Android hierarchy from app-v1.0.533 (589),
// explorer/run-48810099330: ui/115-projections.nodes.json.
// The corresponding screenshot proves the current-rate/loan-balance
// and regular-repayment/frequency control intersections.
function findingsFrom(screen: 'projections' | 'calculator', redactFrequencyLabels = false) {
  const capture = path.join(__dirname, 'fixtures', `app-explorer-48810099330-${screen}.nodes.json`);
  const source = `
    import { readFileSync } from 'node:fs';
    import { pathToFileURL } from 'node:url';
    const { checkScreen } = await import(pathToFileURL(process.argv[1]).href);
    const data = JSON.parse(readFileSync(process.argv[2], 'utf8'));
    // Privacy-redaction invariance of the actual capture. Only remove optional
    // labels; every control and measured coordinate stays exactly as recorded.
    if (process.argv[4] === 'redact-frequency-labels') {
      for (const n of data.nodes) {
        if (n.clickable && ['Weekly', 'Fortnightly', 'Monthly'].includes(n.desc)) { n.text = ''; n.desc = ''; }
      }
    }
    console.log(JSON.stringify(checkScreen({ screen: '/' + process.argv[3], ...data, density: 320, pkg: 'com.eyex.australianrates' })));
  `;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', source, checker, capture, screen, redactFrequencyLabels ? 'redact-frequency-labels' : 'as-captured'], { encoding: 'utf8' })) as {
    findings: { check: string; severity: string; text: string; detail: string }[];
  };
  return result.findings;
}

test('projection UX review sees collided private inputs even without their values or descriptions', () => {
  const collisions = findingsFrom('projections').filter(finding => finding.check === 'overlap');
  expect(collisions).toEqual([
    expect.objectContaining({ severity: 'major', text: 'Current loan balance / %', detail: '75% of the smaller box overlaps' }),
    expect.objectContaining({ severity: 'major', text: 'EditText / EditText', detail: '27% of the smaller box overlaps (input touch target)' }),
    expect.objectContaining({ severity: 'major', text: 'Weekly / EditText', detail: '31% of the smaller box overlaps (input touch target)' }),
    expect.objectContaining({ severity: 'major', text: 'Fortnightly / EditText', detail: '46% of the smaller box overlaps (input touch target)' }),
    expect.objectContaining({ severity: 'major', text: 'Monthly / EditText', detail: '46% of the smaller box overlaps (input touch target)' }),
  ]);
});


// Adjacent labelled form controls from the same APK and same emulator are
// a negative control, not an invented hierarchy or a modified capture.
test('the correctly laid out rate-check inputs from the same run do not report overlap', () => {
  expect(findingsFrom('calculator').filter(finding => finding.check === 'overlap')).toEqual([]);
});


// The retained input collision must have the same geometry whether the
// frequency controls retain their labels or those labels are withheld.
test('redacting the recorded frequency control labels does not hide input collisions', () => {
  const collisions = findingsFrom('projections', true).filter(finding => finding.check === 'overlap');
  expect(collisions.filter(finding => finding.text === 'View / EditText').map(finding => finding.detail)).toEqual([
    '31% of the smaller box overlaps (input touch target)',
    '46% of the smaller box overlaps (input touch target)',
    '46% of the smaller box overlaps (input touch target)',
  ]);
});
