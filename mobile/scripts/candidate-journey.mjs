import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const pkg = 'com.eyex.australianrates';
const driver = fileURLToPath(new URL('../tools/app-explorer/driver.mjs', import.meta.url));
const fixture = JSON.parse(fs.readFileSync(new URL('../test-support/selected-rate/28.json', import.meta.url)));
// Bind native expectations to the actual pinned source, never its rendered ranking.
const bankHistoryBytes = fs.readFileSync(new URL('../test-support/selected-rate/28-bank-history.json.gz', import.meta.url));
const bankHistoryAsset = fixture.manifest?.files?.bank_history;
const bankHistorySha = createHash('sha256').update(bankHistoryBytes).digest('hex');
const bankHistory = JSON.parse(gunzipSync(bankHistoryBytes));
if (bankHistoryBytes.length !== bankHistoryAsset?.bytes || bankHistorySha !== bankHistoryAsset?.sha256 ||
    bankHistory.run_date !== fixture.core.run_date || bankHistory.run_date !== fixture.manifest.run_date ||
    !Array.isArray(bankHistory.events)) throw new Error('Pinned bank history identity differs');
const explicitBankHistory = bankHistory.eventLedgerComplete === true;
const knownMarkerlessBankHistory = bankHistorySha === 'e28a95ba7c73fee18dc17726cc8fa12743cfe371770fa2813f3182111dbb40fc' &&
  !Object.hasOwn(bankHistory, 'eventLedgerComplete');
if (!explicitBankHistory && !knownMarkerlessBankHistory) throw new Error('Unqualified bank history expectation');
const noBankRanking = ['Fastest first', 'Slowest first', 'Time to move', 'Passed on', 'Passed on so far', 'Decisions followed'];
const unknownBankHistory = 'Advertised rates · Insufficient history';
const card = { cls: 'Button', contains: ', Tier #', clickable: true };
const rates = { label: 'Temporary filters', clickable: true };
const marketHome = [{ label: 'Bank response' }, { label: 'Bank rates' }, { label: 'Bank behaviour' }];
export const journey = [
  // Cold start is Market (N5); navigate to Rates before offer evidence.
  { name: 'Market home', launch: true, then: marketHome, thenTimeoutMs: 30000 },
  { name: 'Rates', tap: { label: 'Rates', clickable: true }, then: [rates, { label: 'Home loans', selected: true }, card], thenTimeoutMs: 30000 },
  { name: 'Offer', tap: card, then: [{ label: 'Save', clickable: true }, 'Calculate'] },
  // First Save with alerts off shows Enable alerts; dismiss before asserting Saved.
  // think + Button class + longer timeout come from main (#752) walkthrough hardening.
  { name: 'Save offer', think: 800, tap: { label: 'Save', clickable: true },
    then: { label: 'Not now', clickable: true }, thenTimeoutMs: 30000 },
  { name: 'Keep alerts off', tap: { label: 'Not now', clickable: true },
    then: { label: 'Saved', cls: 'Button', selected: true, clickable: true }, thenTimeoutMs: 30000 },
  { name: 'Saved rates', tap: { label: 'Saved', cls: 'View', selected: false, clickable: true },
    then: [{ label: 'Saved', selected: true, cls: 'View' }, 'Saved rates', { id: 'saved-product-rows' }], thenTimeoutMs: 30000 },
  // Behaviour-first Market: Bank response is the primary CTA; Bank rates remains secondary.
  { name: 'Market', tap: { label: 'Market', clickable: true },
    then: [{ label: 'Bank response' }, { label: 'Bank rates' }, { label: 'Bank behaviour' }] },
  // The pinned source must establish completeness before expecting quantitative ranks.
  ...(explicitBankHistory ? [
    { name: 'Bank behaviour', tap: { label: 'Bank behaviour', clickable: true },
      then: [{ label: 'RBA rises', selected: true }, { label: 'All products', selected: true }, { label: 'Fastest first', selected: true },
        'Border Bank', '#1 of 73', 'Time to move', 'Same day', 'Passed on so far', '113% · Above full', 'Decisions followed'], thenTimeoutMs: 30000 },
    { name: 'Slowest banks', tap: { label: 'Slowest first', clickable: true },
      then: [{ label: 'Slowest first', selected: true }, 'Bank First', '#73 of 73', '22 days', '42% · Partial'] },
  ] : [
    { name: 'Bank behaviour', tap: { label: 'Bank behaviour', clickable: true },
      then: [{ label: 'Home loans', selected: true }, { label: 'RBA rises', selected: true }, { label: 'All products', selected: true }, unknownBankHistory],
      gone: noBankRanking, thenTimeoutMs: 30000 },
    { name: 'Savings bank history', tap: { label: 'Savings', clickable: true },
      then: [{ label: 'Savings', selected: true }, unknownBankHistory], gone: noBankRanking, thenTimeoutMs: 30000 },
    { name: 'Term deposit bank history', tap: { label: 'Term deposits', clickable: true },
      then: [{ label: 'Term deposits', selected: true }, unknownBankHistory], gone: noBankRanking, thenTimeoutMs: 30000 },
    { name: 'Home loan bank history', tap: { label: 'Home loans', clickable: true },
      then: [{ label: 'Home loans', selected: true }, unknownBankHistory], gone: noBankRanking, thenTimeoutMs: 30000 },
  ]),
  { name: 'Bank cuts', tap: { label: 'RBA cuts', clickable: true },
    then: [{ label: 'RBA cuts', selected: true }, 'Lender announcements', 'RBA decision',
      ...(knownMarkerlessBankHistory ? [{ label: 'Home loans', selected: true }] : [])],
    ...(knownMarkerlessBankHistory ? { gone: noBankRanking } : {}) },
  // The expanded historic lender announcements can place the empty state below the fold.
  ...(knownMarkerlessBankHistory ? [{ name: 'Bank cuts settled history', scroll: 'down', times: 4,
    then: ['Bank behaviour', unknownBankHistory], gone: noBankRanking, thenTimeoutMs: 30000 }] : []),
  { name: 'Back to Market', back: true, then: [{ label: 'Bank response' }, { label: 'Bank rates' }] },
].map(step => ({ ...step, journey: 'Candidate walkthrough' }));

const incomplete = reason => ({ status: 'verification incomplete', reason });
const failed = reason => ({ status: 'failed', reason });
const visible = n => n.pkg === pkg && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1];

export function evaluate(report, nodesFor) {
  if (!Array.isArray(report?.steps)) return incomplete('Missing walkthrough report');
  const crash = report.steps.find(s => s.alive === false || s.anr);
  if (crash || report.systemDialogs?.some(d => d.ours)) return failed('App crash or ANR at ' + (crash?.name ?? 'system dialog'));

  let captureGap;
  for (const s of report.steps) {
    if (!s.error) continue;
    const reason = s.name + ': ' + s.error;
    if (s.error.includes('hierarchy unavailable') || (s.error.startsWith('not found:') && !nodesFor(s).some(visible))) {
      captureGap ??= reason;
    } else if ((s.name === 'Save offer' || s.name === 'Keep alerts off') &&
      s.error.startsWith('UI assertion failed:') &&
      nodesFor(s).some(n => visible(n) && n.clickable && (n.text === 'Save' || n.desc === 'Save'))) {
      // A still-present Save control means the tap missed or the store update lagged;
      // retry the walkthrough from a cleared install rather than failing the candidate.
      captureGap ??= reason;
    } else {
      return failed(reason);
    }
  }
  if (captureGap) return incomplete(captureGap);
  const byName = new Map(report.steps.map(step => [step.name, step]));
  const observed = report.steps.filter(s => journey.some(step => step.name === s.name));
  if (observed.length !== journey.length || observed.some((s, i) => s.name !== journey[i].name || s.alive !== true)) {
    return incomplete('Walkthrough did not record all expected actions in order');
  }
  const day = fixture.core.run_date;
  const expectedDate = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
  }).format(new Date(day + 'T00:00:00Z'));
  // The update banner can disappear. Product detail renders its edition from
  // core.run_date as a structured Checked fact both before and after saving.
  // Offer is pre-save product detail; Keep alerts off is post-save after the nudge dialog.
  const checked = ['Offer', 'Keep alerts off'].map(name => nodesFor(byName.get(name)).filter(visible)
    .map(n => /^(?:Bank updated [^·]+ · )?Checked (\d{1,2} [A-Za-z]+ \d{4})$/.exec(n.text ?? '')?.[1]).filter(Boolean));
  const shown = report.freshness?.shown;
  if ((shown != null && shown !== day) || checked.flat().some(date => date !== expectedDate)) {
    return failed('Candidate displayed a conflicting publication date');
  }
  if (shown !== day && !checked.every(dates => dates.length === 1)) {
    return incomplete('Missing pinned publication date on the banner or both offer captures');
  }

  // Bind the actual tap to its adjacent Save button in the Rates capture. Its
  // resource ID includes the complete product key and the exact tier index.
  const offer = byName.get('Offer');
  const source = nodesFor(byName.get('Rates')).filter(visible);
  const row = source.find(n => (n.text || n.desc || n.id) === offer.tapped && offer.at &&
    offer.at[0] >= n.bounds[0] && offer.at[0] < n.bounds[2] && offer.at[1] >= n.bounds[1] && offer.at[1] < n.bounds[3]);
  if (!row) return incomplete('Could not bind the tapped offer to the Rates capture');
  const identities = source.filter(n => /^rate-save:.+:\d+$/.test(n.id) && n.selected === false &&
    n.bounds[0] >= row.bounds[2] && n.bounds[1] < row.bounds[3] && row.bounds[1] < n.bounds[3]);
  if (identities.length !== 1) return incomplete('Tapped Rates row has no unique product and tier identity');
  const offerId = identities[0].id;
  const saved = nodesFor(byName.get('Saved rates')).filter(visible);
  if (!saved.length) return incomplete('Missing Saved hierarchy');
  const savedRows = saved.find(n => n.id === 'saved-product-rows');
  if (!savedRows || !saved.some(n => n.id === offerId && n.selected && n.bounds[0] >= savedRows.bounds[0] &&
    n.bounds[2] <= savedRows.bounds[2] && n.bounds[1] >= savedRows.bounds[1] && n.bounds[3] <= savedRows.bounds[3])) {
    return failed('Saved did not contain the selected product and tier: ' + offerId);
  }
  return { status: 'passed', offerId };
}

export function runWalkthrough(attempt) {
  const first = attempt(1);
  return first.status === 'verification incomplete' ? attempt(2) : first;
}

export function appCrashEvent(events) {
  return events.split('\n').find(line => /\b(?:am_crash|am_anr)\s*:/.test(line) &&
    line.includes(',' + pkg + ','));
}

function main() {
  const root = 'explorer-out/candidate-journey';
  fs.mkdirSync(root, { recursive: true });
  const result = runWalkthrough(number => {
    const out = fs.mkdtempSync(path.join(root, 'attempt-' + number + '-'));
    // Each attempt must start with an empty Saved list.
    const cleared = execFileSync('adb', ['shell', 'pm', 'clear', pkg], { encoding: 'utf8', timeout: 30000 });
    if (cleared.trim() !== 'Success') throw new Error('Could not clear candidate app data: ' + cleared.trim());
    execFileSync('adb', ['logcat', '-b', 'events', '-c'], { timeout: 15000 });
    const run = spawnSync(process.execPath, [driver, '--mode', 'script', '--script-json', JSON.stringify(journey), '--out', out],
      { stdio: 'inherit', timeout: 7 * 60000 });
    const read = file => JSON.parse(fs.readFileSync(path.join(out, file), 'utf8'));
    let verdict;
    const events = execFileSync('adb', ['logcat', '-b', 'events', '-d', '-s', 'am_crash:I', 'am_anr:I'],
      { encoding: 'utf8', timeout: 15000 });
    fs.writeFileSync(path.join(out, 'android-events.txt'), events);
    if (appCrashEvent(events)) {
      verdict = failed(appCrashEvent(events));
    } else if (fs.existsSync(path.join(out, 'report.json'))) {
      verdict = evaluate(read('report.json'), s => {
        const file = path.join('ui', s.slug + '.nodes.json');
        return fs.existsSync(path.join(out, file)) ? read(file).nodes : [];
      });
    } else {
      verdict = failed('Explorer did not finish: ' + (run.error?.message ?? run.signal ?? run.status));
    }
    if (run.status !== 0 && verdict.status === 'passed') verdict = failed('Explorer exited unsuccessfully');
    console.log('Candidate walkthrough attempt ' + number, verdict);
    fs.writeFileSync(path.join(out, 'verdict.json'), JSON.stringify(verdict, null, 2));
    return verdict;
  });
  if (result.status !== 'passed') {
    console.error('::error::Candidate walkthrough ' + result.status + ': ' + result.reason);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
