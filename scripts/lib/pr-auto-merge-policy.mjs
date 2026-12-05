/**
 * Pure decisions for unattended owner PR merging and APK release catch-up.
 * Everything that talks to GitHub lives in scripts/pr-auto-merge-reconcile.mjs.
 */

import { REVIEW_WINDOW } from './premerge-review.mjs';
import { BOT_ALIASES } from './bot-wait-config.mjs';
import { DEFAULT_REQUIRED_CHECKS, REVIEW_SETTLED_CHECK } from './required-ci-checks.mjs';

export const HOLD_LABEL = 'hold';
export const PROTECTED_BASE = 'main';
/** Release runs pushed by a merge appear within a few minutes; wait past that. */
export const RELEASE_SETTLE_MS = 20 * 60 * 1000;

/**
 * @param {object} pr REST pull request
 * @param {{ owner: string, repo: string, trustedAuthors: string[], commitAuthors: (string|null)[] }} ctx
 * @returns {{ action: 'enable'|'disable'|'skip', reason: string }}
 */
export function decidePullRequest(pr, ctx) {
  if (pr.state !== 'open') return { action: 'skip', reason: 'not open' };
  if (pr.head?.repo?.full_name !== ctx.repo) return { action: 'skip', reason: 'fork or deleted head' };
  if (pr.user?.login !== ctx.owner) return { action: 'skip', reason: 'not an owner PR' };
  const held = pr.draft || (pr.labels ?? []).some(label => label?.name === HOLD_LABEL);
  if (held) return { action: 'disable', reason: pr.draft ? 'draft' : `labelled ${HOLD_LABEL}` };
  if (pr.base?.ref !== PROTECTED_BASE) return { action: 'skip', reason: `base ${pr.base?.ref} is not ${PROTECTED_BASE}` };
  const trusted = new Set(ctx.trustedAuthors);
  const foreign = ctx.commitAuthors.filter(login => !login || !trusted.has(login));
  if (!ctx.commitAuthors.length || foreign.length) {
    // Revoke any earlier enablement: the PR no longer meets the trust policy.
    return { action: 'disable', reason: `commits not all from trusted authors (${[...new Set(foreign.map(l => l ?? 'unattributed'))].join(', ') || 'none'})` };
  }
  return { action: 'enable', reason: 'owner PR to main with trusted commits' };
}

/** GitHub "Update branch" merges from main carry no PR authorship of their own. */
export const SYNC_COMMIT_AUTHORS = ['github-actions[bot]', 'web-flow'];

/**
 * A base-sync merge commit: two parents, the standard update-branch message,
 * made by the owner, the workflow token or GitHub, with one parent already on main.
 * Such commits are excluded from the trusted-author check; anything else counts.
 */
export function isBaseSyncCommit({ parentCount, message, authorLogin, owner, parentOnMain }) {
  return parentCount === 2 && parentOnMain === true &&
    typeof message === 'string' && message.startsWith(`Merge branch '${PROTECTED_BASE}' into `) &&
    (authorLogin === owner || SYNC_COMMIT_AUTHORS.includes(authorLogin));
}

/** Behind main and mergeable: update the branch so strict checks can pass. */
export function needsBranchUpdate(pr) {
  return pr.mergeable_state === 'behind';
}

/**
 * @param {{ head: string, headCommittedAt: string, releasedSha: string|null, mobileChanged: boolean,
 *   runsForHead: number, now: number }} input
 * @returns {{ dispatch: boolean, reason: string }}
 */
export function decideReleaseCatchUp(input) {
  if (!input.releasedSha) return { dispatch: false, reason: 'no previous APK release found' };
  if (input.releasedSha === input.head) return { dispatch: false, reason: 'main is already released' };
  if (!input.mobileChanged) return { dispatch: false, reason: 'no mobile changes since the last release' };
  if (input.runsForHead > 0) return { dispatch: false, reason: 'a release run already exists for this commit' };
  const age = input.now - Date.parse(input.headCommittedAt);
  if (!(age >= RELEASE_SETTLE_MS)) return { dispatch: false, reason: 'main changed recently; waiting for any push-triggered release' };
  return { dispatch: true, reason: 'main has unreleased mobile changes' };
}

/** Paths whose change warrants a new APK. */
export function isReleasePath(file) {
  return file.startsWith('mobile/') || file === '.github/workflows/mobile-android-apk.yml';
}

// Start the full explorer audit for the newest published APK once. The explorer
// pushes explorer/tested/<tag> when an auto run ends, so a tested tag never repeats.
// Run names of every automatic audit (ours, the cron fallback and workflow_run), for the in-flight check.
export const EXPLORE_AUTO_RUN_NAMES = ['app-explorer auto', 'app-explorer schedule', 'app-explorer workflow_run'];
export const EXPLORE_RETRY_COOLDOWN_MS = 90 * 60 * 1000;
export function decideExploreDispatch({ tag, tested, inFlight, cooling = false }) {
  if (!tag) return { dispatch: false, reason: 'no published APK release' };
  if (tested) return { dispatch: false, reason: `${tag} already audited` };
  if (inFlight) return { dispatch: false, reason: `audit for ${tag} already running` };
  if (cooling) return { dispatch: false, reason: `${tag} audit retried too recently` };
  return { dispatch: true, reason: `${tag} not audited yet` };
}

// Match known advisory app identities, not substrings of job names. GitHub
// Actions bookkeeping is exempt only for exact names under its own identity.
const ADVISORY_APPS = new Set(Object.entries(BOT_ALIASES)
  .filter(([key]) => key !== 'qwen')
  .flatMap(([, aliases]) => aliases.map(login => login.toLowerCase().replace(/\[bot\]$/, ''))));
function isReviewRun(check) {
  return ADVISORY_APPS.has(check.app?.slug) ||
    (check.app?.slug === 'github-actions' && check.name === 'copilot-pull-request-reviewer');
}
const ACTIONS_BOOKKEEPING = new Set([
  'Reconcile auto-merge', 'Dispatch APK release for unreleased main', 'resolve',
  'bot-presence-gate', 'qwen-review-runner', 'qwen-code-review'
]);

/**
 * `rate-evidence` compares the released APK with live CDR data, so a finding there
 * reflects upstream data, not the PR. It is advisory by default: a finished run never
 * blocks. Breakage or regression in the evidence-matching code or its tests fails the
 * required `explore` job instead (test_rate_evidence.py and rate_evidence.py run there).
 */
export const ADVISORY_EVIDENCE_CHECK = 'rate-evidence';

/**
 * Native financial session prequalification replays historical driver pairs on an
 * emulator. A finished `Verify financial reference N` failure is often session
 * jank on an unaffected walkthrough step, not a product regression on the PR.
 * Treat completed verifies as advisory (same shape as rate-evidence): await an
 * in-flight verify, but do not block merge on a finished failure. Enrolled
 * financial changes still gate through paired-financial-evidence on main.
 */
export function isAdvisoryFinancialVerify(name) {
  return typeof name === 'string' && name.startsWith('Verify financial reference ');
}

export function expectedProductChecks(files) {
  const names = [...DEFAULT_REQUIRED_CHECKS,
    'Analyze (actions)', 'Analyze (javascript-typescript)', 'Analyze (java-kotlin)'];
  // Required mobile-ci includes the applicable exact-head candidate walkthrough.
  if (files.some(file => file.startsWith('mobile/tools/app-explorer/') || file === '.github/workflows/app-explorer.yml')) {
    names.push('explore', 'publish');
  }
  return names;
}

export function currentReviewReceipt(latestRuns, sha, number) {
  return latestRuns.filter(run => run.head_sha === sha && run.app?.slug === 'github-actions' &&
    run.name === REVIEW_SETTLED_CHECK && run.external_id === `review-settled-pr-${number}`)
    .sort((a, b) => b.id - a.id)[0];
}

// A PR event can attach the publisher workflow to the PR head. GitHub cancels
// an older waiting job when another refresh for that PR takes its place.
export function productCheckRuns(runs, sha, number, isPublisherSuite) {
  const receipt = currentReviewReceipt(runs, sha, number);
  if (receipt?.status !== 'completed' || receipt.conclusion !== 'success') return runs;
  return runs.filter(run => !(run.head_sha === sha && run.app?.slug === 'github-actions' &&
    run.status === 'completed' && run.conclusion === 'cancelled' &&
    (run.name === 'select' || run.name === `refresh (${number})`) &&
    Number.isSafeInteger(run.check_suite?.id) && isPublisherSuite(run.check_suite.id)));
}

/** Reject pending/failing exact-head checks; superseded attempts do not count. */
export function blockingHeadChecks(checks, headSha, required = DEFAULT_REQUIRED_CHECKS) {
  const latest = new Map();
  for (const check of checks) {
    if (check.head_sha !== headSha) continue;
    const key = `${check.app?.id ?? 'unknown'}:${check.name}`;
    if (!latest.has(key) || check.id > latest.get(key).id) latest.set(key, check);
  }
  const current = [...latest.values()];
  const blockers = required.filter(name => !current.some(check =>
    check.name === name && check.app?.slug === 'github-actions' &&
    check.status === 'completed' && check.conclusion === 'success'))
    .map(name => `${name}: missing or not successful`);
  for (const check of current) {
    const slug = check.app?.slug;
    if (!required.includes(check.name) && ((isReviewRun(check) && check.status === 'completed') ||
        (slug === 'github-actions' && check.name === ADVISORY_EVIDENCE_CHECK && check.status === 'completed') ||
        (slug === 'github-actions' && isAdvisoryFinancialVerify(check.name) && check.status === 'completed') ||
        (slug === 'github-actions' && ACTIONS_BOOKKEEPING.has(check.name)))) continue;
    if (check.status !== 'completed' || !['success', 'skipped', 'neutral'].includes(check.conclusion)) {
      blockers.push(`${check.name}: ${check.conclusion || check.status}`);
    }
  }
  return blockers;
}

/** Commit statuses also carry check results. Ignore only known vendor identities. */
export function blockingCommitStatuses(statuses) {
  const latest = new Map();
  for (const status of statuses) {
    const key = status.context;
    if (!latest.has(key) || status.id > latest.get(key).id) latest.set(key, status);
  }
  return [...latest.values()].filter(status =>
    (status.state === 'pending' || !ADVISORY_APPS.has(String(status.creator?.login || '').toLowerCase().replace(/\[bot\]$/, ''))) &&
    status.state !== 'success').map(status => `${status.context}: ${status.state}`);
}

/** The protected review check considers only started reviewer work. */
export function pendingReviewerChecks(runs, statuses, sha, now = Date.now()) {
  const reviewRuns = runs.filter(run => run.head_sha === sha && isReviewRun(run));
  const reviewStatuses = statuses.filter(s => ADVISORY_APPS.has(String(s.creator?.login || '').toLowerCase().replace(/\[bot\]$/, '')));
  const recent = reviewRuns.some(run => run.status === 'completed' && now - Date.parse(run.completed_at) < REVIEW_WINDOW) ||
    reviewStatuses.some(status => status.state !== 'pending' && now - Date.parse(status.updated_at || status.created_at) < REVIEW_WINDOW);
  return [...(recent ? ['waiting for ten quiet minutes after reviewer work completed'] : []), ...blockingHeadChecks(reviewRuns, sha, []),
    ...blockingCommitStatuses(reviewStatuses)];
}
