import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const pkg = 'com.eyex.australianrates';
const driver = fileURLToPath(new URL('../tools/app-explorer/driver.mjs', import.meta.url));
const fixture = JSON.parse(fs.readFileSync(new URL('../test-support/selected-rate/28.json', import.meta.url)));
const card = { cls: 'Button', contains: ', Tier #', clickable: true };
const rates = { label: 'Temporary filters', clickable: true };
const tdOffer = fixture.core.sections.TD.rates.find(row => row.provider === 'ANZ' && row.rate_index === 13);
if (!tdOffer) throw new Error('Pinned ANZ TD offer is unavailable');
const marketHome = [{ label: 'Bank response' }, { label: 'Bank rates' }, { label: 'Bank behaviour' }];
export const journey = [
  // Cold start is Market (N5); navigate to Rates before offer evidence.
  { name: 'Market home', launch: true, then: marketHome, thenTimeoutMs: 30000 },
  // Actual pinned Nov 28 default: named same-roster banks without a saved rate.
  { name: 'Default bank behaviour', tap: { label: 'Bank behaviour', clickable: true },
    then: [{ label: 'Home loans', selected: true }, { id: 'bank-behaviour-bank-picker', label: 'Choose bank', clickable: true },
      { id: 'bank-behaviour-panel-heading:hike', label: 'RBA rises' },
      { id: 'bank-behaviour-compare-row:hike:0', contains: 'pp', minHeightPx: 40 },
      { id: 'bank-behaviour-compare-row:hike:1', contains: 'days', minHeightPx: 40 },
      { id: 'bank-behaviour-compare-row:hike:2', contains: 'days', minHeightPx: 40 },
      { id: 'bank-behaviour-panel-evidence:hike', contains: 'Incomplete · not pass-through' }],
    gone: [{ id: 'bank-behaviour-observed-selected:hike' }, { id: 'bank-behaviour-observed-amount:hike' },
      { id: 'bank-behaviour-cohort-plot:hike' }], thenTimeoutMs: 10000 },
  { name: 'Show more named banks', tap: { id: 'bank-behaviour-more-banks', label: 'Show more', clickable: true },
    then: [{ id: 'bank-behaviour-more-banks', label: 'Show less' }, { id: 'bank-behaviour-compare-row:hike:3', contains: 'days', minHeightPx: 40 }] },
  { name: 'Restore compact named banks', tap: { id: 'bank-behaviour-more-banks', label: 'Show less', clickable: true },
    then: [{ id: 'bank-behaviour-more-banks', label: 'Show more' }, { id: 'bank-behaviour-compare-row:hike:2', contains: 'days' }],
    gone: [{ id: 'bank-behaviour-compare-row:hike:3' }] },
  { name: 'Default cut evidence', scroll: 'down', scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-panel-heading:cut', label: 'RBA cuts' },
      { id: 'bank-behaviour-compare-row:cut:0', contains: 'No move captured', minHeightPx: 32 },
      { id: 'bank-behaviour-compare-row:cut:1', contains: 'No move captured', minHeightPx: 32 },
      { id: 'bank-behaviour-compare-row:cut:2', contains: 'No move captured', minHeightPx: 32 }],
    gone: [{ id: 'bank-behaviour-cohort-plot:cut' }], thenTimeoutMs: 10000 },
  { name: 'Return from default bank behaviour', back: true, then: marketHome },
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
  // Exact retained November 28 markerless publication: direct recorded events
  // are visible, but cannot qualify complete RBA response comparisons.
  { name: 'Bank behaviour', tap: { label: 'Bank behaviour', clickable: true },
    then: [{ label: 'Home loans', selected: true }, { id: 'bank-behaviour-bank-picker', clickable: true }, { contains: 'Advertised rates · Eligibility unverified' },
      { id: 'bank-behaviour-panel-heading:hike', label: 'RBA rises' }, { id: 'bank-behaviour-compare-row:hike:0', contains: 'Saved' }],
    gone: ['Fastest first', 'Slowest first', 'Matching products'], thenTimeoutMs: 10000 },
  { name: 'Choose a bank', tap: { id: 'bank-behaviour-bank-picker', clickable: true }, then: { id: 'bank-picker-list' } },
  { name: 'Focus Bank First', tap: { id: 'bank-behaviour-picker-option:Bank%20First', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Bank First' }, { id: 'bank-behaviour-observed-amount:hike', label: '+0.25 pp' },
      { id: 'bank-behaviour-observed-plot:hike', minHeightPx: 180 }, { id: 'bank-behaviour-observed-status:hike', label: 'Incomplete · not pass-through' },
      { contains: 'Worse for borrowers · 57 / 137' }], gone: { id: 'bank-picker-list' } },
  { name: 'Choose actual event', tap: { id: 'bank-behaviour-observed-evidence:hike', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: { id: 'bank-behaviour-event:hike:Bank%20First:2026-11-25', clickable: true } },
  { name: 'Bank First direct recorded move', tap: { id: 'bank-behaviour-event:hike:Bank%20First:2026-11-25', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Bank First' }, { id: 'bank-behaviour-observed-facts:hike' }, { id: 'bank-behaviour-observed-amount:hike', label: '+0.25 pp' }, { contains: 'Worse for borrowers · 57 / 137' }],
    gone: 'Passed on so far' },
  { name: 'Return to named comparison', tap: { id: 'bank-behaviour-compare-banks', clickable: true },
    then: [{ id: 'bank-behaviour-compare-row:hike:0', contains: 'Saved' }, { id: 'bank-behaviour-bank-picker', label: 'Choose bank' }],
    gone: [{ id: 'bank-behaviour-observed-selected:hike' }] },
  { name: 'Choose another bank', tap: { id: 'bank-behaviour-bank-picker', clickable: true }, then: { id: 'bank-picker-list' } },
  { name: 'Focus Border Bank', tap: { id: 'bank-behaviour-picker-option:Border%20Bank', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Border Bank' }, { id: 'bank-behaviour-event-previous:hike', clickable: true }] },
  { name: 'Border Bank direct recorded move', tap: { id: 'bank-behaviour-event-previous:hike', clickable: true },
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Border Bank' }, { id: 'bank-behaviour-observed-amount:hike', label: '+0.075 pp' }, { contains: 'Worse for borrowers · 2 / 3' }], gone: 'Passed on so far' },
  { name: 'Bank cuts source', tap: { contains: 'Show Lender announcements', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ contains: 'Hide Lender announcements', clickable: true }, 'Lender announcements', 'RBA cuts', { id: 'bank-behaviour-panel-evidence:cut', label: 'Insufficient history' }] },
  { name: 'Official source confirmation', tap: { label: 'RBA decision', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: ['Open external website', { id: 'external-link-host', contains: 'rba.gov.au' }, { label: 'Cancel', clickable: true }] },
  { name: 'Cancel external source', tap: { label: 'Cancel', clickable: true }, gone: 'Open external website' },
  { name: 'Back to Market', back: true, then: [{ label: 'Bank response' }, { label: 'Bank rates' }] },
  { name: 'Savings behaviour', open: '/bank-behaviour?section=Savings',
    then: [{ label: 'Savings', selected: true }, 'RBA rises', 'RBA cuts', { id: 'bank-behaviour-bank-picker', clickable: true }], thenTimeoutMs: 10000 },
  { name: 'Savings choose bank', tap: { id: 'bank-behaviour-bank-picker', clickable: true }, then: { id: 'bank-picker-list' } },
  { name: 'Savings Bank First move', tap: { id: 'bank-behaviour-picker-option:Bank%20First', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Bank First' }, { id: 'bank-behaviour-observed-amount:hike', label: '+0.223 pp' }, { contains: 'Better for savers · 11 / 14' },
      { id: 'bank-behaviour-observed-plot:hike', minHeightPx: 180 }, { id: 'bank-behaviour-observed-status:hike', label: 'Incomplete · not pass-through' }] },
  { name: 'Term deposit behaviour', tap: { label: 'Term deposits', clickable: true },
    then: [{ label: 'Term deposits', selected: true }, { bankBehaviourDirectionHeading: true, minHeightPx: 36 }, { id: 'bank-behaviour-bank-picker', clickable: true }, { contains: 'New accounts / Rollovers' }], thenTimeoutMs: 10000 },
  // The actual update banner and two-line TD scope can put the other panel
  // below the fold. Verify its real heading and direction-specific evidence
  // after one deliberate contained user scroll, never mere label existence.
  { name: 'Term deposit opposite RBA direction', scroll: 'down', scrollFraction: 0.3,
    bankBehaviourSecondPanel: true, thenTimeoutMs: 10000 },
  // Exercise a real saved requirement from the pinned published TD rates,
  // without claiming that the current matching products establish history.
  { name: 'Saved requirements profile', open: '/profile', then: 'Saved requirements' },
  { name: 'Choose TD payment requirement', tap: { id: 'profile:TD:interestPayments:open' }, scroll: true, then: 'Monthly' },
  // Saving inserts the section Clear button ahead of the unchanged selector.
  // Prove the sheet closed and section count changed before a passive viewport move.
  { name: 'Require monthly TD interest', tap: { label: 'Monthly', clickable: true },
    then: [{ label: 'Term deposits · Saved requirements 1' }, { label: 'Clear Term deposits requirements', clickable: true }],
    gone: [{ label: 'Close Interest paid', clickable: true }, { label: 'Monthly', clickable: true }] },
  { name: 'Verify saved monthly TD requirement', scroll: 'down', scrollFraction: 0.3, times: 1,
    then: { id: 'profile:TD:interestPayments:open', contains: 'Monthly' }, thenTimeoutMs: 10000 },
  { name: 'Matching TD history remains unverified', open: '/bank-behaviour?section=TD',
    then: [{ label: 'Term deposits', selected: true }, { contains: 'Saved match unverified' },
      { id: 'bank-behaviour-current-matches', label: 'Matching products · 94' }],
    gone: [{ id: 'bank-behaviour-plot:hike' }, { id: 'bank-behaviour-plot:cut' }, { id: 'bank-behaviour-observed-plot:hike' }, { id: 'bank-behaviour-observed-plot:cut' },
      { id: 'bank-behaviour-bank-picker' }, { id: 'bank-behaviour-observed-amount:hike' }, { id: 'bank-behaviour-observed-amount:cut' },
      { id: 'bank-behaviour-observed-selected:hike' }, { id: 'bank-behaviour-observed-selected:cut' },
      { id: 'bank-behaviour-cohort-plot:hike' }, { id: 'bank-behaviour-cohort-plot:cut' },
      { id: 'bank-behaviour-compare-row:hike:0' }, { id: 'bank-behaviour-compare-row:cut:0' }], thenTimeoutMs: 10000 },
  { name: 'Restore profile', open: '/profile', then: 'Saved requirements' },
  { name: 'Clear test requirement', tap: { contains: 'Clear all saved requirements', clickable: true }, scroll: true,
    gone: { contains: 'Clear all saved requirements' } },
  { name: 'Restore broad TD behaviour', open: '/bank-behaviour?section=TD',
    then: [{ label: 'Term deposits', selected: true }, { id: 'bank-behaviour-bank-picker', clickable: true }, { contains: 'New accounts / Rollovers' }],
    gone: { id: 'bank-behaviour-current-matches' }, thenTimeoutMs: 10000 },
  { name: 'Broad TD choose bank', tap: { id: 'bank-behaviour-bank-picker', clickable: true }, then: { id: 'bank-picker-list' } },
  { name: 'Broad TD Bank First move', tap: { id: 'bank-behaviour-picker-option:Bank%20First', clickable: true }, scroll: true, scrollFraction: 0.3,
    then: [{ id: 'bank-behaviour-observed-selected:hike', label: 'Bank First' }, { id: 'bank-behaviour-observed-amount:hike', label: '+0.145 pp' }, { contains: 'Better for depositors · 11 / 15' },
      { id: 'bank-behaviour-observed-plot:hike', minHeightPx: 180 }, { id: 'bank-behaviour-observed-status:hike', label: 'Incomplete · not pass-through' }] },
  { name: 'Open pinned ANZ TD offer', open: '/product/' + encodeURIComponent(tdOffer.product_key) + '?ri=' + tdOffer.rate_index,
    then: [tdOffer.product_name, { id: 'selected-offer-rate', contains: '1.75%' }, 'Calculate'], thenTimeoutMs: 10000 },
  // The actual terminal capture puts this collapsed anchor just above the
  // unseen Bank behaviour heading. Observe it without toggling its accordion.
  // The actual a8b882aa run exhausted its first bounded search with the
  // Negotiation summary fully visible and Maturity return only at the bottom.
  // Establish that real earlier anchor before searching the next source-ordered section.
  { name: 'Reach pinned TD Negotiation summary',
    scrollUntilVisible: { desc: 'Negotiation summary', cls: 'Button', clickable: true, enabled: true, minHeightPx: 48, pkg },
    scrollFraction: 0.3 },
  { name: 'Reach pinned TD Recorded criteria',
    scrollUntilVisible: { desc: 'Show Recorded criteria', cls: 'Button', clickable: true, enabled: true, minHeightPx: 48, pkg },
    scrollFraction: 0.3 },
  // Actual 6051ee4 native capture: the Bank behaviour heading is fully visible,
  // but its exact TD scope is a 9px bottom-edge sliver. Use the existing guarded
  // single gesture on that clipped scope, never past the history marker.
  { name: 'Pinned TD detail bank behaviour', nudgeDownFromVisible: {
      anchor: { desc: 'Show Recorded criteria', cls: 'Button', clickable: true, enabled: true, minHeightPx: 48, pkg },
      target: { label: 'Term deposits · Advertised rates · All published rates · Eligibility unverified · New accounts / Rollovers' }, stopAt: { label: 'Published product history' }, continueClippedTarget: true, continueClippedRbaAfterScope: true,
    }, scrollFraction: 0.3,
    then: [{ label: 'Term deposits · Advertised rates · All published rates · Eligibility unverified · New accounts / Rollovers' }, { label: 'Bank behaviour' }, 'RBA rises', 'Insufficient history'], thenTimeoutMs: 10000 },
  { name: 'Return Market after profile', open: '/market', then: [{ label: 'Bank response' }, { label: 'Bank rates' }] },
].map(step => ({ ...step, journey: [
  'Market home', 'Rates', 'Offer', 'Save offer', 'Keep alerts off', 'Saved rates', 'Market',
  'Bank behaviour', 'Bank First direct recorded move', 'Bank cuts source', 'Back to Market',
].includes(step.name) ? 'Candidate walkthrough' : 'Bank behaviour graph' }));
// Preserve the eleven original core walkthrough responsibilities and require
// every additional graph/profile/TD evidence action as a separate cohort.
const baselineCount = journey.filter(step => step.journey === 'Candidate walkthrough').length;
if (baselineCount !== 11) throw new Error('Candidate walkthrough baseline membership changed');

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
  for (const group of ['Candidate walkthrough','Bank behaviour graph']) {
    const expectedCount = journey.filter(step=>step.journey===group).length;
    const actual = report.journeyCoverage?.[group];
    if (!actual || actual.passed !== expectedCount || actual.failed !== 0 || actual.blocked !== 0) return failed('Incomplete genuine journey group: '+group);
  }
  // Verify names and ordering in actual native captures of both lanes.
  const comparisonNames=(name,direction)=>[0,1,2].map(index=>{
    const ns=nodesFor(byName.get(name)).filter(visible).filter(n=>n.id==='bank-behaviour-compare-row:'+direction+':'+index);
    return ns.length===1?(ns[0].desc||ns[0].text||'').split(' · ')[0]:null;
  });
  const rising=comparisonNames('Default bank behaviour','hike');
  const cutting=comparisonNames('Default cut evidence','cut');
  if(rising.some(n=>!n)||new Set(rising).size!==3||rising.some((n,i)=>n!==cutting[i]))return failed('Named default compared banks differ between rise and cut evidence');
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

// Both phases share the same driver, Android process and saved journey state.
// Actual n1–25 completed in ~278 s, n26–42 in ~192 s before the 480 s
// subprocess deadline. The remaining actions keep their existing native
// assertion/settle budgets, with one deliberate opposite-direction capture.
// Phase and total watchdogs bound the extra capture
// overhead; progress never admits a partial journey.
const FIRST_PHASE_STEPS = 25;
const FIRST_PHASE_MS = 330000;
const SECOND_PHASE_MS = 300000;
const TOTAL_MS = FIRST_PHASE_MS + SECOND_PHASE_MS;
function runCandidateDriver(out) {
  if (process.platform !== 'linux') throw new Error('Candidate progress watchdog requires process-group ownership on Linux');
  return new Promise(resolve => {
    const began = performance.now();
    let phaseStarted = began, completed = 0, observed = [], stopReason = null;
    let previousElapsed = 0, done = false, childExited = false, exitStatus = null, exitSignal = null;
    let terminateStarted = null, killSent = false;
    const child = spawn(process.execPath, [driver, '--mode', 'script', '--script-json', JSON.stringify(journey),
      '--out', out, '--candidate-walkthrough-progress'], { stdio: 'inherit', detached: true });
    const groupState = () => {
      if (!child.pid) return 'unknown';
      try { process.kill(-child.pid, 0); return 'present'; }
      catch (error) { return error.code === 'ESRCH' ? 'absent' : 'unknown'; }
    };
    const signalGroup = signal => {
      if (!child.pid) return;
      try { process.kill(-child.pid, signal); }
      catch (error) { if (error.code !== 'ESRCH') stopReason += ': ' + String(error.message || error); }
    };
    const finish = (ownedGroupAbsent, error = null) => {
      if (done) return;
      done = true; clearInterval(timer);
      resolve({ status: exitStatus, signal: exitSignal, completed, ownedGroupAbsent,
        timedOut: Boolean(stopReason), error: error ?? (stopReason ? { message: stopReason } : undefined) });
    };
    const stop = reason => {
      if (stopReason) return;
      stopReason = reason; terminateStarted = performance.now();
      if (groupState() === 'present') signalGroup('SIGTERM');
    };
    const scan = () => {
      while (completed < journey.length) {
        const file = path.join(out, 'actual-progress', String(completed + 1).padStart(2, '0') + '.json');
        if (!fs.existsSync(file)) break;
        const receipt = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (receipt.schema !== 1 || !Array.isArray(receipt.prefix) || receipt.prefix.length !== completed + 1 ||
            JSON.stringify(receipt.prefix.slice(0, completed)) !== JSON.stringify(observed)) throw new Error('Candidate native progress prefix mismatch');
        const last = receipt.prefix.at(-1);
        if (last.index !== completed + 1 || last.name !== journey[completed].name ||
            !['recorded','blocked','aborted','conditional-skip'].includes(last.outcome) ||
            !Number.isSafeInteger(last.elapsedMs) || last.elapsedMs < previousElapsed ||
            !Number.isSafeInteger(last.durationMs) || last.durationMs < 0 ||
            (last.outcome === 'recorded' ? !last.record || last.record.name !== last.name : last.record !== null)) {
          throw new Error('Candidate native progress record mismatch');
        }
        previousElapsed = last.elapsedMs;
        observed = receipt.prefix;
        completed += 1;
        if (completed === FIRST_PHASE_STEPS) phaseStarted = performance.now();
      }
    };
    const overDeadline = now => now - began >= TOTAL_MS ||
      now - phaseStarted >= (completed < FIRST_PHASE_STEPS ? FIRST_PHASE_MS : SECOND_PHASE_MS);
    const tick = () => {
      if (done) return;
      if (!stopReason) {
        try {
          if (overDeadline(performance.now())) stop('Candidate native phase watchdog expired after ' + completed + '/' + journey.length + ' plan actions');
          else {
            scan();
            if (overDeadline(performance.now())) stop('Candidate native phase watchdog expired after ' + completed + '/' + journey.length + ' plan actions');
          }
        } catch (error) { stop(String(error.message || error)); }
      }
      if (childExited && !stopReason) {
        if (groupState() === 'absent') { finish(true); return; }
        stop('Explorer exited without owned native process-group absence');
      }
      if (!stopReason) return;
      const state = groupState();
      if (state === 'absent') { finish(true); return; }
      const elapsed = performance.now() - terminateStarted;
      if (elapsed >= 5000 && !killSent) {
        killSent = true;
        if (state === 'present') signalGroup('SIGKILL');
      }
      if (elapsed >= 10000) {
        stopReason += '; owned process-group absence not proven';
        finish(false);
      }
    };
    const timer = setInterval(tick, 500);
    child.on('error', error => {
      if (!child.pid) { finish(true, error); return; } // spawn failed before any child group existed
      stop(String(error.message || error));
      tick();
    });
    child.on('close', (status, signal) => {
      if (done) return;
      childExited = true; exitStatus = status; exitSignal = signal;
      tick();
    });
  });
}

async function main() {
  const root = 'explorer-out/candidate-journey';
  fs.mkdirSync(root, { recursive: true });
  const attempt = async number => {
    const out = fs.mkdtempSync(path.join(root, 'attempt-' + number + '-'));
    // Each attempt must start with an empty Saved list.
    const cleared = execFileSync('adb', ['shell', 'pm', 'clear', pkg], { encoding: 'utf8', timeout: 30000 });
    if (cleared.trim() !== 'Success') throw new Error('Could not clear candidate app data: ' + cleared.trim());
    execFileSync('adb', ['logcat', '-b', 'events', '-c'], { timeout: 15000 });
    const run = await runCandidateDriver(out);
    const read = file => JSON.parse(fs.readFileSync(path.join(out, file), 'utf8'));
    let verdict;
    if (!run.ownedGroupAbsent) {
      // Do not touch adb or retry while an old owned process may still run.
      verdict = failed(run.error?.message ?? 'Explorer owned process-group absence not proven');
      fs.writeFileSync(path.join(out, 'verdict.json'), JSON.stringify(verdict, null, 2));
      console.log('Candidate walkthrough attempt ' + number, verdict);
      return verdict;
    }
    const events = execFileSync('adb', ['logcat', '-b', 'events', '-d', '-s', 'am_crash:I', 'am_anr:I'],
      { encoding: 'utf8', timeout: 15000 });
    fs.writeFileSync(path.join(out, 'android-events.txt'), events);
    if (appCrashEvent(events)) {
      verdict = failed(appCrashEvent(events));
    } else if (run.timedOut) {
      verdict = failed(run.error.message);
    } else if (run.completed !== journey.length && fs.existsSync(path.join(out, 'report.json'))) {
      verdict = failed('Explorer final report lacks a complete actual progress prefix');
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
  };
  const first = await attempt(1);
  const result = first.status === 'verification incomplete' ? await attempt(2) : first;
  if (result.status !== 'passed') {
    console.error('::error::Candidate walkthrough ' + result.status + ': ' + result.reason);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(error => {
  console.error(error); process.exitCode = 1;
});
