// Pass/fail for a real-use session. A person judges the app by whether it crashed, froze,
// showed nothing, made them tap twice or got slower than last time, not by emulator-scaled
// millisecond budgets. Absolute timings stay in the report as information only.

export const THRESHOLDS = {
  stuckSpinnerMs: 15000,
  emptyFailMs: 15000,
  emptyFrictionMs: 5000,
  unresponsiveMs: 3000,
  layoutJumps: 2,
  jankFailRatio: 0.95,
  jankRegressionDelta: 0.15,
  jankMinFrames: 20,
  // A fail needs sustained jank, not a 20-frame blip on a step that settled in 20 ms.
  jankFailMinFrames: 60,
  regressionFactor: 1.5,
  regressionMinMs: 1500,
  responseRegressionMinMs: 1000,
};

const ms = n => `${(n / 1000).toFixed(1)} s`;
const contentMs = s => (Number.isFinite(s.firstContentMs) ? s.firstContentMs : s.settleMs);

function loadingWindow(step) {
  const span = step.loadingObservedLowerBoundMs;
  return `${ms(step.maxLoadingMs)} loading capture window${span > 0
    ? ` · loading samples at least ${ms(span)} apart`
    : ' · loading duration unverified'}`;
}

/** Steps that belong to the session (tagged by the driver), or all steps when none are tagged. */
export function sessionSteps(report) {
  const tagged = (report.steps || []).filter(s => s.session);
  return tagged.length ? tagged : report.steps || [];
}

function jankRatio(s, minFrames = THRESHOLDS.jankMinFrames) {
  const f = s.frames || {};
  return f.frames >= minFrames ? f.janky / f.frames : null;
}

/** Time the screen had changed but still showed no real content (blank or spinner only). */
export function emptyMs(s) {
  return Number.isFinite(s.firstContentMs) && Number.isFinite(s.responseMs) ? Math.max(0, s.firstContentMs - s.responseMs) : null;
}

/**
 * @param report   explorer report.json
 * @param baseline previous real-use session report.json, or null
 * @returns {{outcome:'pass'|'attention'|'fail', findings:object[], informational:object[], baselineVersion:string|null}}
 */
export function computeVerdict(report, baseline) {
  const t = THRESHOLDS;
  const steps = sessionSteps(report);
  const baseByName = new Map(((baseline && baseline.steps) || []).map(s => [s.name, s]));
  const findings = [];
  const add = (severity, kind, step, text) => findings.push({ severity, kind, step: step.n, name: step.name, text });

  // The app must always be showing the newest published payload, whatever the connection.
  // An APK that predates the run-date logger reports nothing, which is friction rather than a failure.
  const fresh = report.freshness;
  if (fresh?.latest) {
    const stage = { n: 0, name: 'Data freshness' };
    if (!fresh.shown) add('friction', 'stale-data', stage, `Data date unreported · Latest ${fresh.latest}`);
    else if (fresh.shown < fresh.latest) add('fail', 'stale-data', stage, `Data date ${fresh.shown} · Latest ${fresh.latest}`);
  }

  // A scroll step can move the screen's one refresh action out of view; the user still has it.
  let actionOnScreen = false;
  for (const s of steps) {
    const launch = s.activityStartMs != null;
    if (s.alive === false) add('fail', 'crash', s, `Crashed on "${s.name}"`);
    if (s.anr) add('fail', 'anr', s, `Stopped responding on "${s.name}"`);
    if (s.error) add('fail', 'journey', s, `"${s.name}" failed: ${s.error}`);
    // The journey explicitly declares a keyboard-free destination, independent
    // of the display name. Keep missing capture evidence distinct.
    if (s.expectKeyboardHidden === true) {
      if (s.keyboardMeasurement !== 'measured') {
        add('friction', 'keyboard-evidence-gap', s, `Keyboard state unverified after "${s.name}"`);
      } else if (Array.isArray(s.keyboardBounds) && s.keyboardBounds[3] > s.keyboardBounds[1]) {
        add('fail', 'unexpected-keyboard', s, `Search keyboard reopened after "${s.name}"`);
      }
    }
    if (s.deadEnd) add('fail', 'dead-end', s, `No way back on "${s.name}"`);
    // Cold launch can hydrate the catalogue for well over 15 s and still finish
    // with real content. Treat that as friction; a spinner that never clears,
    // or a non-launch freeze, remains a failure.
    const launchRecovered = launch && !s.error && !s.settleTimedOut && Number.isFinite(s.firstContentMs);
    const prolongedLoading = s.maxLoadingMs >= t.stuckSpinnerMs;
    const loadingEvidenceGap = s.loadingUnverifiedMs >= t.stuckSpinnerMs;
    if (prolongedLoading) {
      add(launchRecovered ? 'friction' : 'fail', 'stuck-spinner', s, `${loadingWindow(s)} on "${s.name}"`);
    } else if (loadingEvidenceGap) {
      add(launchRecovered ? 'friction' : 'fail', 'spinner-evidence-gap', s, `Could not verify that the spinner cleared within ${ms(t.stuckSpinnerMs)} on "${s.name}" because the UI hierarchy was unavailable`);
    }
    if (s.settleTimedOut) {
      const alreadyFailed = prolongedLoading || loadingEvidenceGap || s.error;
      if (s.destinationVerifiedAfterSettleTimeout) {
        add(alreadyFailed ? 'friction' : 'fail', alreadyFailed ? 'late-destination' : 'never-settled', s,
          `Settle budget exceeded on "${s.name}" · destination verified afterwards`);
      } else if (!alreadyFailed) {
        add('fail', 'never-settled', s, `Screen never settled on "${s.name}"`);
      }
    }
    if (s.blank) add('fail', 'blank-screen', s, `Blank screen after "${s.name}"`);
    if ((s.visible || []).some(v => /Data unavailable/.test(v))) add('fail', 'data-unavailable', s, `Data unavailable on "${s.name}"`);
    const empty = emptyMs(s);
    if (empty != null && empty >= t.emptyFailMs) {
      add(launchRecovered ? 'friction' : 'fail', 'no-content', s, `Nothing to read for ${ms(empty)} on "${s.name}"`);
    } else if (empty != null && empty >= t.emptyFrictionMs) add('friction', 'empty-wait', s, `Nothing to read for ${ms(empty)} on "${s.name}"`);
    // The driver proves a scroll boundary by moving in the opposite direction and
    // restoring the original position. An unchanged hierarchy alone can also mean
    // that a frozen screen ignored the gesture.
    const noOpScroll = !Number.isFinite(s.responseMs) && s.scrollEndVerified === true;
    if (!launch && !s.skipped && !noOpScroll && s.responseLowerBoundMs >= t.unresponsiveMs) add('friction', 'unresponsive', s, `No reaction for at least ${ms(s.responseLowerBoundMs)} after "${s.name}"`);
    if (s.retapped) add('friction', 'repeated-tap', s, `"${s.name}" needed a second tap`);
    if (s.shifts >= t.layoutJumps) add('friction', 'layout-jump', s, `Layout moved ${s.shifts} times after content showed on "${s.name}"`);
    if (s.errorState) {
      if (s.errorState.action || (actionOnScreen && /^scroll /.test(s.name))) add('friction', 'error-shown', s, `"${s.errorState.text}" shown on "${s.name}"`);
      else add('fail', 'error-no-action', s, `"${s.errorState.text}" with no action on "${s.name}"`);
    }
    actionOnScreen = /^scroll /.test(s.name) ? actionOnScreen || Boolean(s.errorState?.action) : Boolean(s.errorState?.action);
    const ratio = jankRatio(s);
    const base = baseByName.get(s.name);
    const baseRatio = base ? jankRatio(base) : null;
    const sustained = jankRatio(s, t.jankFailMinFrames);
    // Emulator IME inset animation routinely drops nearly every frame while the
    // soft keyboard opens or dismisses during type/search steps. When the step
    // still completed, treat that as friction rather than a freeze.
    const imeInsetJank = [s.log?.errors, s.log?.warnings].flat().some(line =>
      /IME_INSETS_ANIMATION/i.test(String(line || '')));
    const jankSeverity = imeInsetJank && !s.error && s.alive !== false ? 'friction' : 'fail';
    if (sustained != null && sustained >= t.jankFailRatio) add(jankSeverity, 'jank', s, `${Math.round(ratio * 100)}% dropped frames on "${s.name}"`);
    else if (ratio != null && baseRatio != null && ratio - baseRatio >= t.jankRegressionDelta) add('regression', 'jank', s, `Dropped frames ${Math.round(baseRatio * 100)}% to ${Math.round(ratio * 100)}% on "${s.name}"`);
    if (base) {
      const now = contentMs(s);
      const was = contentMs(base);
      if (now >= was * t.regressionFactor && now - was >= t.regressionMinMs) add('regression', 'slower', s, `"${s.name}" content ${ms(was)} to ${ms(now)}`);
      const responseEvidence = launch ? s.responseMs : s.responseLowerBoundMs;
      if (!s.skipped && !noOpScroll && responseEvidence != null && base.responseMs != null && responseEvidence >= base.responseMs * t.regressionFactor && responseEvidence - base.responseMs >= t.responseRegressionMinMs) {
        const qualifier = launch ? '' : 'at least ';
        add('regression', 'slower-response', s, `"${s.name}" reaction from ${ms(base.responseMs)} to ${qualifier}${ms(responseEvidence)}`);
      }
    }
  }

  const informational = steps.map(s => ({ step: s.n, name: s.name, responseMs: s.responseMs ?? null, responseLowerBoundMs: s.responseLowerBoundMs ?? null, firstContentMs: s.firstContentMs ?? null, settleMs: s.settleMs, jankRatio: jankRatio(s) }));
  // Retain exact contextual Market data gaps independently of the real-use
  // outcome. Repeat sightings remain linked to their source steps.
  const coverageByText = new Map();
  for (const step of steps) {
    if (!Array.isArray(step.marketCoverageWarnings)) continue;
    for (const text of new Set(step.marketCoverageWarnings)) {
      if (typeof text !== 'string' || !text) continue;
      if (!coverageByText.has(text)) coverageByText.set(text, []);
      coverageByText.get(text).push({ step: step.n, name: step.name });
    }
  }
  const marketCoverageWarnings = [...coverageByText].map(([text, observations]) => ({ text, observations }));
  const outcome = findings.some(f => f.severity === 'fail') ? 'fail' : findings.length ? 'attention' : 'pass';
  return { outcome, findings, informational, baselineVersion: baseline?.app?.versionName ?? null,
    ...(marketCoverageWarnings.length ? { marketCoverageWarnings } : {}) };
}

export function outcomeLine(verdict) {
  const count = sev => verdict.findings.filter(f => f.severity === sev).length;
  const label = { pass: 'PASS', attention: 'ATTENTION', fail: 'FAIL' }[verdict.outcome];
  const vs = verdict.baselineVersion ? ` vs ${verdict.baselineVersion}` : ' (no earlier session)';
  if (verdict.outcome === 'pass') return `Real-use session ${label}${vs}`;
  return `Real-use session ${label}${vs}: ${count('fail')} broken, ${count('friction')} friction, ${count('regression')} slower`;
}

/** Lines that lead a report: outcome first, then what a user would have hit. */
export function renderOutcome(verdict) {
  const lines = [`**${outcomeLine(verdict)}**`, ''];
  const word = { fail: 'Broken', friction: 'Friction', regression: 'Slower' };
  for (const sev of ['fail', 'friction', 'regression']) {
    for (const f of verdict.findings.filter(x => x.severity === sev)) lines.push(`- ${word[sev]}: ${f.text}`);
  }
  if (verdict.findings.length) lines.push('');
  if (verdict.marketCoverageWarnings?.length) {
    lines.push('**Market data coverage warnings (informational; not a screen failure)**', '');
    for (const warning of verdict.marketCoverageWarnings) {
      lines.push(`- ${warning.text} (observed on ${warning.observations.map(o => `#${o.step}`).join(', ')})`);
    }
    lines.push('');
  }
  return lines;
}

export function renderSessionCoverage(report) {
  const lines = [];
  if (report.abort) lines.push(`**Run aborted: ${report.abort.reason} on ${report.abort.step}; ${report.abort.skippedSteps} remaining script steps not executed**`, '');
  const steps = report.steps || [];
  const launch = steps.findIndex(step => step.session && step.name === 'open app');
  if (launch >= 0) {
    const nextLaunch = steps.findIndex((step, index) => index > launch && step.activityStartMs != null);
    const launchSteps = steps.slice(launch, nextLaunch < 0 ? steps.length : nextLaunch);
    // Rates can finish after the launch screenshot. Attribute the trace to
    // the same process launch, but don't mistake time spent inspecting a
    // product for time continuously waiting on the first Rates screen.
    const bootIndex = launchSteps.findIndex(step => step.boot);
    const boot = launchSteps[bootIndex]?.boot;
    const entryIndex = launchSteps.findIndex(step => step.session && step.name === 'open Rates from Market');
    const entry = launchSteps[entryIndex];
    const productAttempt = entryIndex >= 0 ? launchSteps.findIndex((step, index) =>
      index > entryIndex && step.session && !step.skipped && /^open product(?: again)?$/.test(step.name)) : -1;
    const start = boot?.['js-start'];
    const ready = boot?.['rates-ready'];
    if (Number.isFinite(start) && Number.isFinite(ready) && ready >= start) {
      const elapsed = ready - start;
      const lastBlocker = Object.keys(boot).reverse().find(mark => mark.startsWith('last-'));
      // Logcat is drained after the action, so a boot trace on the product
      // step could have been emitted before or during navigation. A later
      // trace may include time off Rates (the scoped worker cancels on blur).
      // Retain the actual launch interval and threshold comparison, but
      // do not certify an uninterrupted cold Rates measurement from it.
      const interrupted = productAttempt >= 0 && bootIndex >= productAttempt
        ? ` · full-ready trace captured ${bootIndex === productAttempt
          ? 'on first product-open step (timing relative to navigation unknown)'
          : 'after first product-open attempt'}; uninterrupted cold readiness unverified (3 s target not demonstrated)`
        : '';
      lines.push(`**Initial Rates readiness:** ${ms(elapsed)} from JS start (${elapsed < 3000 ? 'under' : 'at or above'} the 3 s target)${lastBlocker ? ` · last blocker: ${lastBlocker.slice(5)}` : ''}${interrupted}`);
    } else {
      lines.push('**Initial Rates readiness:** no complete boot trace captured');
    }
    if (entry) {
      const verified = step => Number.isFinite(step?.firstRateQuoteMs) && step.firstRateQuoteMs >= 0 && step.alive && !step.error && !step.anr;
      const retry = launchSteps[launchSteps.indexOf(entry) + 1];
      const quote = verified(entry) ? entry : retry?.session && retry.retapped && retry.name === `${entry.name} again` && verified(retry) ? retry : null;
      const observed = quote?.firstRateQuoteMs;
      lines.push(quote
        ? `**First verified priced Rates card:** ${ms(observed)} from first Rates tap${quote.retapped ? ' (retap required)' : ''} (capture upper bound ${observed < 3000 ? 'under 3 s' : 'at or above 3 s; exact latency unverified'}; distinct from full launch readiness)`
        : '**First verified priced Rates card:** not verified or not measured');
    }
    lines.push('');
  }
  const journeys = Object.entries(report.journeyCoverage || {});
  if (journeys.length) {
    lines.push('**Extended journeys**', '');
    for (const [name, counts] of journeys) {
      lines.push(`- ${name}: ${counts.passed} passed, ${counts.failed} failed, ${counts.blocked} blocked${counts.notApplicable ? `, ${counts.notApplicable} not applicable` : ''}`);
    }
    lines.push('');
  }
  // A crawl can run without a scripted session. An observed loading period
  // and a capture gap can occur on the same step and both remain relevant.
  const crawlLoading = steps.filter(step => !step.session).flatMap(step => {
    const observed = step.maxLoadingMs >= THRESHOLDS.stuckSpinnerMs ? step.maxLoadingMs : 0;
    const unverified = step.loadingUnverifiedMs >= THRESHOLDS.stuckSpinnerMs ? step.loadingUnverifiedMs : 0;
    return observed || unverified ? [{ step, observed, unverified }] : [];
  });
  if (crawlLoading.length) {
    const observedCount = crawlLoading.filter(item => item.observed).length;
    const gapCount = crawlLoading.filter(item => item.unverified).length;
    lines.push(`**Loading outside the scripted session:** ${observedCount} capture windows of at least 15 s, ${gapCount} with incomplete hierarchy evidence`, '');
    crawlLoading.sort((a, b) => Math.max(b.observed, b.unverified) - Math.max(a.observed, a.unverified));
    for (const { step, observed, unverified } of crawlLoading.slice(0, 8)) {
      const evidence = [];
      if (observed) evidence.push(loadingWindow(step));
      if (unverified) evidence.push(`${ms(unverified)} without confirming that loading cleared`);
      lines.push(`- #${step.n} ${step.name}: ${evidence.join(' · ')}`);
    }
    if (crawlLoading.length > 8) lines.push('- Further observations are in report.json.');
    lines.push('');
  }
  const routeChecks = steps.filter(step => step.routeDestination);
  if (routeChecks.length) {
    const failed = routeChecks.filter(step => !step.routeDestination.verified);
    lines.push(`**Crawl destination verification:** ${routeChecks.length - failed.length} verified, ${failed.length} unverified`, '');
    for (const step of failed) {
      const dest = step.routeDestination;
      const after = dest.observedAfterHeaders ? `; after screenshot ${dest.observedAfterHeaders.join(', ') || 'no primary header'}` : '';
      const timeout = dest.settleTimedOut
        ? '; settle budget exceeded' + (step.destinationVerifiedAfterSettleTimeout ? ', tab confirmed' : '')
        : '';
      lines.push(`- #${step.n} ${step.name}: expected ${dest.expectedHeader}; observed ${dest.observedHeaders.join(', ') || 'no primary header'}${after}${timeout} (audit coverage gap)`);
    }
    if (failed.length) lines.push('');
  }
  return lines;
}
