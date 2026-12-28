#!/usr/bin/env node
/**
 * Unattended merge and release reconciler (run by .github/workflows/pr-auto-merge.yml).
 *
 *   node scripts/pr-auto-merge-reconcile.mjs prs [--pr N]   reconcile guarded merges and branch updates
 *   node scripts/pr-auto-merge-reconcile.mjs release        dispatch the APK release for unreleased main
 *   node scripts/pr-auto-merge-reconcile.mjs explore        dispatch the full explorer audit for the newest untested APK
 *
 * Never checks out or executes PR code. Required gates stay with branch protection.
 */
import { appendFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { EXPLORE_AUTO_RUN_NAMES, EXPLORE_RETRY_COOLDOWN_MS, pendingReviewerChecks, currentReviewReceipt, productCheckRuns, blockingCommitStatuses, expectedProductChecks, decideExploreDispatch, decidePullRequest, RELEASE_SETTLE_MS, isBaseSyncCommit, needsBranchUpdate } from './lib/pr-auto-merge-policy.mjs';

import { financialPrequalificationBlockers } from './lib/financial-prequalification.mjs';
import { reviewBlockers } from './lib/premerge-review.mjs';
import { fetchRequiredCheckState, REVIEW_SETTLED_CHECK } from './lib/required-ci-checks.mjs';
import { candidateHeadChecks } from './lib/released-apk-evidence.mjs';
import { observedPublishedSources } from './lib/release-observations.mjs';

const REPO = process.env.GITHUB_REPOSITORY || 'yanniedog/AR-app';
const OWNER = process.env.GITHUB_REPOSITORY_OWNER || REPO.split('/')[0];
// Agent commits are attributed to these accounts; anything else needs a human.

// GitHub's unstable state is insufficient: independently inspect exact-head checks.
// Branch protection still enforces required gates on the merge call itself.
const MERGEABLE_STATES = new Set(['clean', 'unstable']);
const TRUSTED_AUTHORS = [OWNER, 'claude', ...(process.env.AUTO_MERGE_TRUSTED_AUTHORS || '').split(',').filter(Boolean)];

function gh(args, { json = true, allowFail = false } = {}) {
  const r = spawnSync('gh', args, { encoding: 'utf8', timeout: 120_000, maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) {
    if (allowFail) return null;
    throw new Error(`gh ${args.join(' ')} failed: ${(r.stderr || r.error?.message || '').trim()}`);
  }
  return json ? JSON.parse(r.stdout || 'null') : r.stdout.trim();
}
const api = (path, extra = []) => gh(['api', ...extra, path]);
const paginate = path => gh(['api', '--paginate', '--slurp', path]).flat();

/** True when sha is an ancestor of (or equal to) main. */
function onMain(sha) {
  const status = gh(['api', `repos/${REPO}/compare/${sha}...main`, '--jq', '.status'], { json: false, allowFail: true });
  return status === 'ahead' || status === 'identical';
}

const reviewTimeline = number => paginate(`repos/${REPO}/issues/${number}/timeline?per_page=100`);
function reviewStart(pr, timeline) {
  const number = pr.number;
  // Anchor to GitHub's lifecycle timestamp for this head. Comments, replies and
  // reviews run the feedback gate separately and cannot keep resetting the clock.
  const headRuns = event => gh(['api', '--paginate', '--slurp',
    `repos/${REPO}/actions/workflows/pr-bot-feedback-check.yml/runs?event=${event}&head_sha=${pr.head.sha}&per_page=100`])
    .flatMap(page => page.workflow_runs)
    .filter(run => run.head_sha === pr.head.sha && run.head_branch === pr.head.ref &&
      run.head_repository?.full_name === pr.head.repo?.full_name);
  const lifecycleRuns = headRuns('pull_request').filter(run => run.pull_requests.some(link => link.number === number));
  // Historical or unassociated checks fall back to the latest PR change. The
  // fallback can wait longer when the PR is active but cannot use an old commit date.
  // Token-generated branches can have only a manually dispatched gate; the first
  // dispatch after PR creation starts the clock. Later refreshes do not reset it.
  const dispatchStarts = lifecycleRuns.length ? [] : headRuns('workflow_dispatch')
    .map(run => Date.parse(run.created_at)).filter(start => start >= Date.parse(pr.created_at));
  const headObservedAt = lifecycleRuns.length
    ? Math.max(...lifecycleRuns.map(run => Date.parse(run.created_at)))
    : dispatchStarts.length ? Math.min(...dispatchStarts) : Date.parse(pr.updated_at);
  const ready = timeline.filter(event => ['ready_for_review', 'reopened'].includes(event.event));
  const anchor = Math.max(Date.parse(pr.created_at), ...ready.map(event => Date.parse(event.created_at)),
    headObservedAt);
  return anchor;
}

// A workflow run can start after the first review command. The repository
// activity timestamp is the server's observation of this branch acquiring the
// SHA. If the event aged out, keep requests back to the PR opening.
function commandStart(pr, timeline) {
  const opened = Date.parse(pr.created_at);
  if (!timeline.some(event => event.event === 'commented' && /@(codex|coderabbitai)\s+(?:security\s+)?review/i.test(event.body || ''))) return opened;
  if (!pr.head.repo?.full_name) return opened;
  const ref = encodeURIComponent('refs/heads/' + pr.head.ref);
  const rows = api(`repos/${pr.head.repo.full_name}/activity?ref=${ref}&per_page=100`);
  const pushed = rows.find(row => row.after === pr.head.sha &&
    ['push','force_push','branch_creation','pr_merge','merge_queue_merge'].includes(row.activity_type));
  return pushed ? Math.max(opened, Date.parse(pushed.timestamp)) : opened;
}

function reconcilePull(number) {
  const pr = api(`repos/${REPO}/pulls/${number}`);
  const listed = paginate(`repos/${REPO}/pulls/${number}/commits?per_page=100`);
  // The endpoint stops at 250 commits; an incomplete list cannot establish trust.
  const commits = listed.length === pr.commits ? listed : [];
  const authored = commits.filter(commit => !isBaseSyncCommit({ parentCount: commit.parents?.length ?? 0,
    message: commit.commit?.message, authorLogin: commit.author?.login ?? null, owner: OWNER,
    parentOnMain: (commit.parents?.length ?? 0) === 2 && commit.parents.some(parent => onMain(parent.sha)) }));
  const decision = decidePullRequest(pr, { owner: OWNER, repo: REPO, trustedAuthors: TRUSTED_AUTHORS,
    commitAuthors: authored.map(commit => commit.author?.login ?? null) });
  const enabled = pr.state === 'open' && pr.auto_merge != null;
  console.log(`#${number}: ${decision.action} (${decision.reason}); auto-merge ${enabled ? 'on' : 'off'}; state ${pr.mergeable_state}`);
  // A standing native auto-merge request can fire before this reconciler observes a new head.
  if (enabled && pr.user?.login === OWNER && pr.head?.repo?.full_name === REPO) {
    gh(['pr', 'merge', String(number), '--repo', REPO, '--disable-auto'], { json: false });
    console.log(`#${number}: native auto-merge disabled; reevaluating on the next run`);
    return;
  }
  if (decision.action !== 'enable') return;
  if (needsBranchUpdate(pr)) {
    if (process.env.PR_AUTO_MERGE_SKIP_BRANCH_UPDATE === 'true') {
      console.log(`#${number}: behind main; branch update skipped for this request`);
    } else if (process.env.OWNER_TOKEN_CONFIGURED === 'true') {
      // An owner-token push fires the normal pull_request workflows, so every
      // required check (including dependency review) reruns on the new head.
      const updated = gh(['api', '-X', 'PUT', `repos/${REPO}/pulls/${number}/update-branch`,
        '-f', `expected_head_sha=${pr.head.sha}`], { allowFail: true });
      console.log(`#${number}: ${updated ? 'branch updated from main' : 'branch update not possible (conflict or race); left for the author'}`);
    } else {
      // A workflow-token push fires no pull_request workflows; never substitute
      // reduced dispatched checks for the real ones. Leave the update to the agent.
      console.log(`#${number}: behind main; branch update needs BOT_GATE_TOKEN, left for the author`);
    }
    return;
  }
  if (!MERGEABLE_STATES.has(pr.mergeable_state)) { console.log(`#${number}: waiting for required gates (${pr.mergeable_state})`); return; }
  const timeline = reviewTimeline(number);
  const anchor = reviewStart(pr, timeline);
  const requestedSince = commandStart(pr, timeline);
  const waiting = reviewBlockers(pr, timeline, anchor, Date.now(), requestedSince);
  if (waiting.length) {
    console.log(`#${number}: ${waiting.join('; ')}`);
    return;
  }
  // Inspect actual check runs, not just GitHub's two required contexts.
  // A stale passing attempt cannot excuse a newer failure or unfinished job.
  const checks = gh(['api', '--paginate', '--slurp',
    `repos/${REPO}/commits/${pr.head.sha}/check-runs?filter=latest&per_page=100`])
    .flatMap(page => page.check_runs);
  const changed = paginate(`repos/${REPO}/pulls/${number}/files?per_page=100`);
  if (changed.length !== pr.changed_files) { console.log(`#${number}: incomplete changed-file list`); return; }
  const expected = expectedProductChecks(changed.flatMap(file => [file.filename, file.previous_filename].filter(Boolean)));
  const publisherSuites = new Map();
  const isPublisherSuite = id => {
    if (!publisherSuites.has(id)) {
      const result = api(`repos/${REPO}/actions/workflows/pr-review-settled.yml/runs?check_suite_id=${id}&per_page=1`);
      publisherSuites.set(id, result.workflow_runs.some(run => run.check_suite_id === id &&
        (['pull_request_target', 'check_run', 'status', 'issue_comment', 'workflow_run', 'schedule'].includes(run.event) ||
          (run.event === 'workflow_dispatch' && run.head_branch === pr.base.ref && run.head_repository?.full_name === REPO))));
    }
    return publisherSuites.get(id);
  };
  const evidenceReads = new Map();
  const readEvidence = path => {
    if (!evidenceReads.has(path)) evidenceReads.set(path, gh(['api', `repos/${REPO}/${path}`], { allowFail: true }));
    return evidenceReads.get(path);
  };
  const readArtifact = (id, digest, kind = 'released') => {
    const key = 'artifact/' + id + '/' + digest + '/' + kind;
    if (!evidenceReads.has(key)) {
      const archive = spawnSync('gh', ['api', 'repos/' + REPO + '/actions/artifacts/' + id + '/zip'],
        { timeout: 90_000, maxBuffer: 64 * 1024 * 1024 });
      const parsed = archive.status === 0 && spawnSync(process.platform === 'win32' ? 'python' : 'python3',
        ['scripts/read-released-apk-evidence.py', digest, kind], { input: archive.stdout, encoding: 'utf8', timeout: 30_000 });
      evidenceReads.set(key, parsed?.status === 0 ? JSON.parse(parsed.stdout) : null);
    }
    return evidenceReads.get(key);
  };
  let dispatchedPair = false;
  let summarizedPair = false;
  const readBlockers = runs => {
    // Reruns and newer dispatches can supersede an earlier successful run.
    for (const key of evidenceReads.keys()) if (!key.startsWith('artifact/')) evidenceReads.delete(key);
    const required = fetchRequiredCheckState({ prNumber: number, repo: REPO, headSha: pr.head.sha, baseRefName: pr.base.ref });
    const statuses = paginate(`repos/${REPO}/commits/${pr.head.sha}/statuses?per_page=100`);
    const productRuns = productCheckRuns(runs, pr.head.sha, number, isPublisherSuite);
    const { release, blockers, measurement = {} } = candidateHeadChecks(changed, productRuns, expected,
      { sha: pr.head.sha, baseSha: pr.base.sha, number, repo: REPO }, readEvidence, readArtifact);
    if (measurement.needsDispatch && !dispatchedPair) {
      const eligible = productRuns.some(check => check.name === 'mobile-ci' && check.head_sha === pr.head.sha &&
        check.app?.slug === 'github-actions' && check.conclusion === 'success');
      if (eligible && api('repos/' + REPO + '/commits/main').sha === pr.base.sha) {
        dispatchedPair = true;
        gh(['workflow', 'run', 'paired-financial-evidence.yml', '--repo', REPO, '--ref', 'main',
          '-f', 'pr_number=' + number, '-f', 'base_sha=' + pr.base.sha, '-f', 'head_sha=' + pr.head.sha], { json: false });
      }
    }
    if (measurement.report && !summarizedPair) {
      summarizedPair = true;
      const url = 'https://github.com/' + REPO + '/actions/runs/' + measurement.runId;
      if (process.env.GITHUB_STEP_SUMMARY) {
        const lines = [
          `### PR #${number} financial comparison`,
          `Base \`${pr.base.sha}\` and candidate \`${pr.head.sha}\` used \`${measurement.report.edition.tag}\`.`,
          `${measurement.report.base.findingCount} inherited findings, ${measurement.report.base.denominatorCount} denominator entries. [Full findings and frozen bank responses](${url}/artifacts/${measurement.frozenArtifactId})`,
          `Required behaviors: ${measurement.report.changedBehavior.map(p => p.id).join(', ')}. [Comparison receipt](${url}/artifacts/${measurement.artifactId})`,
        ];
        if (release) {
          const audit = 'https://github.com/' + REPO + '/actions/runs/' + release.releaseRun;
          lines.push(`Released APK \`${release.tag}\` still reports findings. [Release audit](${audit}) | [Original evidence](${audit}/artifacts/${release.artifactId})`);
        }
        appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n\n') + '\n\n');
      }
      console.log(`#${number}: protected comparison https://github.com/${REPO}/actions/runs/${measurement.runId}; ${measurement.report.base.findingCount} inherited findings, ${measurement.report.base.denominatorCount} denominators, behaviors ${measurement.report.changedBehavior.map(proof => proof.id).join(', ')}`);
    }
    if (release) {
      console.log(`#${number}: released APK ${release.tag} has financial findings: https://github.com/${REPO}/actions/runs/${release.releaseRun}. Released coverage ${JSON.stringify(release.coverage)}. Candidate ${pr.head.sha} passed https://github.com/${REPO}/actions/runs/${release.candidateRun}`);
    }
    return [...blockers, ...blockingCommitStatuses(statuses), ...pendingReviewerChecks(runs, statuses, pr.head.sha),
      ...(required.error ? [required.error] : []), ...required.failedNames, ...required.pendingNames];
  };
  const blockers = readBlockers(checks);
  if (blockers.length) { console.log(`#${number}: blocked by exact-head checks: ${blockers.join('; ')}`); return; }
  // Re-read just before merging so a hold, draft or new push since the decision wins.
  const fresh = api(`repos/${REPO}/pulls/${number}`);
  if (fresh.updated_at !== pr.updated_at || fresh.base.sha !== pr.base.sha || fresh.head.sha !== pr.head.sha || decidePullRequest(fresh, { owner: OWNER, repo: REPO, trustedAuthors: TRUSTED_AUTHORS,
    commitAuthors: authored.map(commit => commit.author?.login ?? null) }).action !== 'enable' || !MERGEABLE_STATES.has(fresh.mergeable_state)) {
    console.log(`#${number}: changed since evaluation; retrying on the next run`);
    return;
  }
  // Recompute live thread closure rather than trusting a historical green gate.
  const feedback = spawnSync(process.execPath, ['scripts/pr-bot-feedback-check.mjs', '--pr', String(number), '--skip-bot-presence'], { encoding: 'utf8', timeout: 120_000 });
  if (feedback.status !== 0) { console.log(`#${number}: fresh feedback check blocked merge: ${feedback.stderr || feedback.stdout || feedback.error?.message}`); return; }
  const finalChecks = gh(['api', '--paginate', '--slurp',
    `repos/${REPO}/commits/${pr.head.sha}/check-runs?filter=latest&per_page=100`]).flatMap(page => page.check_runs);
  const finalBlockers = readBlockers(finalChecks);
  if (finalBlockers.length) { console.log(`#${number}: checks changed: ${finalBlockers.join('; ')}`); return; }
  const finalTimeline = reviewTimeline(number);
  const finalPr = api(`repos/${REPO}/pulls/${number}`);
  if (finalPr.updated_at !== fresh.updated_at || finalPr.base.sha !== pr.base.sha || finalPr.head.sha !== pr.head.sha || finalPr.draft || finalPr.labels?.some(label => label.name === 'hold') || !MERGEABLE_STATES.has(finalPr.mergeable_state)) return;
  const pendingReview = reviewBlockers(finalPr, finalTimeline, anchor, Date.now(), commandStart(finalPr, finalTimeline));
  if (pendingReview.length) { console.log(`#${number}: ${pendingReview.join('; ')}`); return; }
  const merged = gh(['api', '-X', 'PUT', `repos/${REPO}/pulls/${number}/merge`, '-f', 'merge_method=squash',
    '-f', `sha=${pr.head.sha}`], { allowFail: true });
  if (!merged?.merged) { console.log(`#${number}: merge refused (head moved or gates changed); retrying on the next run`); return; }
  // The repository deletes merged head branches itself (delete_branch_on_merge).
  console.log(`#${number}: merged as ${merged.sha.slice(0, 7)}`);
  // Owner-token merges trigger the normal push release workflow.
  if (process.env.OWNER_TOKEN_CONFIGURED === 'true') return;
  if (!releaseRunsFor(merged.sha).length) {
    dispatchExactRelease(merged.sha);
    console.log(`#${number}: APK release dispatched for ${merged.sha}`);
  }
}

function reconcilePulls(only) {
  const numbers = only ? [only] : paginate(`repos/${REPO}/pulls?state=open&per_page=100`).map(pr => pr.number);
  let failures = 0;
  for (const number of numbers) {
    try { reconcilePull(number); } catch (error) { failures += 1; console.error(`#${number}: ${error.message}`); }
  }
  if (failures) process.exitCode = 1;
}

function releasedSha() {
  // Project only the fields used, so history size cannot exhaust the buffer.
  const release = gh(['api', '--paginate', `repos/${REPO}/releases?per_page=100`, '--jq',
    '.[] | {tag_name, draft, published_at, created_at}'], { json: false })
    .split('\n').filter(Boolean).map(line => JSON.parse(line))
    .filter(item => !item.draft && item.tag_name.startsWith('app-arm-v'))
    .sort((a, b) => Date.parse(b.published_at ?? b.created_at) - Date.parse(a.published_at ?? a.created_at))[0];
  // The tag, not target_commitish (which can be a branch name), identifies the packaged commit.
  return release ? api(`repos/${REPO}/commits/${encodeURIComponent(release.tag_name)}`).sha : null;
}

// Dispatch event head may differ from the exact reviewed source. The full
// SHA in the run-name is the stable identity for new automatic runs.
function releaseRunsFor(sha) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('Invalid exact release source SHA');
  const workflow = `repos/${REPO}/actions/workflows/mobile-android-apk.yml/runs`;
  const commit = api(`repos/${REPO}/commits/${sha}`);
  const created = new Date(Date.parse(commit.commit.committer.date) - 60_000).toISOString();
  const recent = gh(['api', '--paginate', '--slurp', `${workflow}?branch=main&created=${encodeURIComponent('>='+created)}&per_page=100`])
    .flatMap(page => page.workflow_runs);
  return recent.filter(run => run.display_title === `Android APK release ${sha}` ||
    (run.head_sha === sha && run.display_title === 'Android APK release'));
}
function dispatchExactRelease(sha) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('Invalid exact release source SHA');
  gh(['workflow', 'run', 'mobile-android-apk.yml', '--repo', REPO, '--ref', 'main', '-f',
    `release_source_sha=${sha}`], { json: false });
}
// One actual release index and one actual run inventory per catch-up. Date
// windows avoid GitHub's 1,000-result limit on filtered workflow-run searches.
function releaseRunInventory(firstCommit) {
  const workflow = `repos/${REPO}/actions/workflows/mobile-android-apk.yml/runs`;
  const first = Date.parse(execFileSync('git', ['show','-s','--format=%cI',firstCommit], {encoding:'utf8'}).trim());
  if (!Number.isFinite(first)) throw new Error('Invalid actual migration date');
  const day = 24*60*60*1000;
  const begin = Math.floor((first-60_000)/day)*day;
  const today = Math.floor(Date.now()/day)*day;
  const runs = new Map();
  for (let start=begin; start<=today;start+=30*day) {
    const date = value => new Date(value).toISOString().slice(0,10);
    const span = `${date(start)}..${date(Math.min(today,start+29*day))}`;
    const pages = gh(['api','--paginate','--slurp', `${workflow}?branch=main&created=${encodeURIComponent(span)}&per_page=100`]);
    const rows = pages.flatMap(page => page.workflow_runs);
    if (!pages.length || pages.some(page => page.total_count !== rows.length) || new Set(rows.map(run=>run.id)).size !== rows.length || rows.length > 1000)
      throw new Error(`APK catch-up HOLD: incomplete actual workflow inventory ${span}`);
    for (const run of rows) runs.set(run.id,run);
  }
  return [...runs.values()];
}
function inventoryRunsFor(runs,sha) {
  return runs.filter(run => run.display_title === `Android APK release ${sha}` ||
    (run.head_sha === sha && run.display_title === 'Android APK release'));
}
function successfulConfigPreflight(run) {
  const jobs = api(`repos/${REPO}/actions/runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`).jobs;
  const build = jobs.find(job => job.name === 'Build and verify both APKs');
  if (!build) return false;
  const step = name => build.steps.find(item => item.name === name)?.conclusion;
  if (step('Require genuine protected Android configuration before dependency work') !== 'success') return false;
  // At most one retry for cancellation or a failed dependency/SDK acquisition.
  // Never retry an invalid config, financial/runtime rejection or publishing
  // failure automatically. A persistent dependency error needs repair.
  if (jobs.some(job => ["Upgrade yesterday's cache on a 128 MiB Android heap", 'Publish verified APK pair'].includes(job.name) &&
    job.conclusion !== 'skipped' && job.started_at && job.steps?.some(item => item.started_at && item.conclusion !== 'skipped'))) return false;
  return ['Install production build dependencies', 'Prepare release SDK and React Native NDK']
    .some(name => ['failure', 'cancelled'].includes(step(name)));
}
function supportedAndroidRecipe(sha) {
  const source = execFileSync('git', ['show', `${sha}:mobile/scripts/ensure-firebase-config.mjs`], { encoding: 'utf8' });
  return source.includes("process.argv[2] === '--android-only-release'");
}
function releaseCatchUp() {
  const head = api(`repos/${REPO}/commits/main`);
  const released = releasedSha();
  execFileSync('git', ['fetch', '--quiet', '--filter=blob:none', 'origin', 'main', ...(released ? [released] : [])], { stdio: 'inherit' });
  if (execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() === 'true') {
    execFileSync('git', ['fetch', '--quiet', '--filter=blob:none', '--unshallow', 'origin', 'main'], { stdio: 'inherit' });
  }
  if (released) execFileSync('git', ['merge-base', '--is-ancestor', released, head.sha]);
  // Derive the earliest supported commit from actual first-parent source
  // history, not a guessed future merge SHA. Refuse ambiguous removal/re-add.
  const floor = execFileSync('git', ['log', '--first-parent', '--format=%H', '-S',
    "process.argv[2] === '--android-only-release'", head.sha, '--', 'mobile/scripts/ensure-firebase-config.mjs'],
    { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  if (floor.length !== 1 || !supportedAndroidRecipe(floor[0]) || !supportedAndroidRecipe(head.sha)) {
    console.log('APK catch-up HOLD: genuine Android release recipe migration floor unavailable'); return;
  }
  // Include the migration commit itself. This also reports older failed
  // squash attempts after a newer release advances, without republishing old APKs.
  const commits = execFileSync('git', ['rev-list', '--reverse', '--first-parent', `${floor[0]}^..${head.sha}`],
    { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
  const published = observedPublishedSources(REPO);
  const inventory = releaseRunInventory(floor[0]);
  for (const sha of commits) {
    if (published.has(sha)) continue; // exact observed pair, not a green quality verdict
    const runs = inventoryRunsFor(inventory,sha);
    if (runs.some(run => run.status !== 'completed')) continue;
    if (runs.length && sha !== head.sha) {
      console.log(`APK ${sha} HOLD: exact published pair absent; existing run ${runs[0].id} ${runs[0].conclusion}; manual diagnosis required (no automatic replay)`);
      continue;
    }
    const commit = api(`repos/${REPO}/commits/${sha}`);
    const pulls = api(`repos/${REPO}/commits/${sha}/pulls`);
    const reviewed = pulls.filter(pr => pr.merged_at && pr.base?.ref === 'main' && pr.merge_commit_sha === sha);
    if (commit.parents?.length !== 1 || reviewed.length !== 1 || !supportedAndroidRecipe(sha)) continue;
    const age = Date.now() - Date.parse(reviewed[0].merged_at);
    if (!(age >= RELEASE_SETTLE_MS)) continue;
    if (!runs.length) {
      // An older missed squash still receives its exact build attempt. The
      // existing publication ancestry gate refuses stale rolling publication.
      if (!releaseRunsFor(sha).length) dispatchExactRelease(sha);
      return;
    }
    if (sha === head.sha && runs.length === 1 && Number(runs[0].run_attempt) === 1 &&
        successfulConfigPreflight(runs[0])) {
      const current = releaseRunsFor(sha);
      if (current.length === 1 && current[0].id === runs[0].id && current[0].run_attempt === runs[0].run_attempt) {
        dispatchExactRelease(sha); return;
      }
    }
    console.log(`APK ${sha} HOLD: exact published pair absent; existing run ${runs[0].id} ${runs[0].conclusion}; manual diagnosis required (no automatic replay)`);
  }
}

// ls-remote --exit-code: 0 found, 2 no match; anything else is a transport error, not "untested".
function markerExists(tag) {
  const r = spawnSync('git', ['ls-remote', '--exit-code', `https://github.com/${REPO}`, `refs/heads/explorer/tested/${tag}`], { timeout: 60_000 });
  if (r.status === 0) return true;
  if (r.status === 2) return false;
  throw new Error(`marker lookup for ${tag} failed: ${String(r.stderr || r.error?.message || r.status).trim()}`);
}

function exploreNewRelease() {
  // workflow_run never fires for token-dispatched release runs, so this job (which already
  // runs on every CI completion and on a schedule) starts the audit itself.
  const raw = gh(['api', `repos/${REPO}/releases?per_page=30`, '--jq',
    '[.[] | select(.draft|not) | select(.tag_name|startswith("app-v")) | select(any(.assets[]; .name=="app-preview.apk"))][0].tag_name'],
  { json: false });
  const tag = raw === 'null' ? '' : raw;
  const tested = tag ? markerExists(tag) : false;
  const inFlight = ['queued', 'in_progress'].some(status =>
    api(`repos/${REPO}/actions/workflows/app-explorer.yml/runs?status=${status}&per_page=50`)
      .workflow_runs.some(run => EXPLORE_AUTO_RUN_NAMES.includes(run.display_title)));
  // A failed audit leaves the release untested; retry at most once per cooldown, not every reconcile.
  const cooling = api(`repos/${REPO}/actions/workflows/app-explorer.yml/runs?status=completed&per_page=50`)
    .workflow_runs.some(run => run.display_title === EXPLORE_AUTO_RUN_NAMES[0] && Date.now() - Date.parse(run.created_at) < EXPLORE_RETRY_COOLDOWN_MS);
  const decision = decideExploreDispatch({ tag, tested, inFlight, cooling });
  console.log(`explorer: ${decision.reason}`);
  if (decision.dispatch) {
    gh(['workflow', 'run', 'app-explorer.yml', '--repo', REPO, '--ref', 'main', '-f', `tag=${tag}`, '-f', 'mode=full', '-f', 'audit=live', '-f', 'nonce=auto'], { json: false });
    console.log('Explorer audit dispatched');
  }
}

// Only the protected status workflow uses this mode. A separate job per PR
// serializes writers; the merge path independently repeats its live reads.
function publishReviewCheck(number) {
  const name = REVIEW_SETTLED_CHECK;
  const externalId = `review-settled-pr-${number}`;
  let sha = process.env.EVENT_HEAD;
  let own;
  let blockers;
  let verifiedBaseSha;
  try {
    const pr = api(`repos/${REPO}/pulls/${number}`);
    if (pr.state !== 'open' || pr.base.ref !== 'main') return;
    sha = pr.head.sha;
    const headRuns = filter => gh(['api', '--paginate', '--slurp',
      `repos/${REPO}/commits/${sha}/check-runs?filter=${filter}&per_page=100`]).flatMap(page => page.check_runs);
    const statuses = () => paginate(`repos/${REPO}/commits/${sha}/statuses?per_page=100`);
    const runs = headRuns('all');
    // A suite rerun can leave our old receipt in history while removing it
    // from the current rollup. Only reuse a receipt branch protection can see.
    own = currentReviewReceipt(headRuns('latest'), sha, number);
    const timeline = reviewTimeline(number);
    const anchor = reviewStart(pr, timeline);
    const since = commandStart(pr, timeline);
    blockers = [...reviewBlockers(pr, timeline, anchor, Date.now(), since), ...pendingReviewerChecks(runs, statuses(), sha)];
    if (!blockers.length) {
      const finalTimeline = reviewTimeline(number);
      const fresh = api(`repos/${REPO}/pulls/${number}`);
      if (fresh.head.sha !== sha || fresh.state !== 'open' || fresh.base.ref !== 'main') return;
      if (fresh.base.sha !== pr.base.sha) blockers.push('Protected base changed during verification');
      if (fresh.updated_at !== pr.updated_at) blockers.push('Review activity changed during verification');
      blockers.push(...reviewBlockers(fresh, finalTimeline, anchor, Date.now(), since), ...pendingReviewerChecks(headRuns('all'), statuses(), sha));
      if (!blockers.length) {
        const files = paginate(`repos/${REPO}/pulls/${number}/files?per_page=100`);
        const identity = { sha, baseSha: fresh.base.sha, headRef: fresh.head.ref, repo: REPO, number };
        verifiedBaseSha = identity.baseSha;
        blockers.push(...financialPrequalificationBlockers(identity, files, fresh.changed_files,
          route => api(`repos/${REPO}/${route}`)));
        const final = api(`repos/${REPO}/pulls/${number}`);
        if (final.state !== 'open' || final.head.sha !== sha || final.base.ref !== 'main') return;
        if (final.base.sha !== identity.baseSha || final.updated_at !== fresh.updated_at) {
          blockers.push('PR or protected base changed during financial verification');
        }
      }
    }
  } catch (error) {
    blockers = ['GitHub review data unavailable'];
    console.error(error.message);
    process.exitCode = 1;
    if (!/^[0-9a-f]{40}$/.test(sha || '')) {
      // Issue comments and scheduled refreshes do not carry the PR head SHA.
      const ref = `refs/pull/${number}/head`;
      const line = execFileSync('git', ['ls-remote','--exit-code','origin',ref], {encoding:'utf8', timeout:30000});
      sha = line.trim().split(/\s+/)[0];
      if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('Unable to identify the PR head');
    }
  }
  // A protected-base advance after the final comparison and before the write
  // would otherwise leave a success receipt for the old base on this head.
  if (!blockers.length && verifiedBaseSha) {
    try {
      const live = api(`repos/${REPO}/pulls/${number}`);
      if (live.state !== 'open' || live.head.sha !== sha || live.base.ref !== 'main') return;
      if (live.base.sha !== verifiedBaseSha) {
        blockers = ['Protected base changed before publishing review status'];
      }
    } catch (error) {
      blockers = ['GitHub review data unavailable'];
      console.error(error.message);
      process.exitCode = 1;
    }
  }
  const details = blockers.length ? blockers.join('; ') : 'Review work settled on this commit';
  if (process.env.REVIEW_STATUS_DRY_RUN === 'true') { console.log(details); return; }
  const status = blockers.length ? 'in_progress' : 'completed';
  console.log(`#${number} ${sha}: ${details}`);
  // Classic branch protection still requires a commit *status* context named
  // review-settled. The Actions check_run alone leaves mergeable_state=blocked.
  const commitState = blockers.length ? 'pending' : 'success';
  try {
    const latestStatus = paginate(`repos/${REPO}/commits/${sha}/statuses?per_page=100`)
      .find(row => row.context === name);
    if (latestStatus?.state !== commitState || latestStatus?.description !== details.slice(0, 140)) {
      execFileSync('gh', ['api', '-X', 'POST', `repos/${REPO}/statuses/${sha}`,
        '-f', `state=${commitState}`, '-f', `context=${name}`,
        '-f', `description=${details.slice(0, 140)}`],
        { stdio: ['pipe', 'ignore', 'inherit'] });
    }
  } catch (error) {
    console.error(`#${number}: commit status ${name} failed: ${error.message}`);
  }
  if (own?.status === status && own.output?.summary === details && (status !== 'completed' || own.conclusion === 'success')) return;
  const payload = {name, external_id:externalId, status, output:{title:name, summary:details}};
  if (status === 'completed') payload.conclusion = 'success';
  const updating = own && own.status !== 'completed';
  if (!updating) payload.head_sha = sha;
  execFileSync('gh', ['api', '-X', updating ? 'PATCH' : 'POST',
    `repos/${REPO}/check-runs${updating ? '/' + own.id : ''}`, '--input', '-'],
    {input:JSON.stringify(payload), stdio:['pipe','ignore','inherit']});
}

const [mode, flag, value] = process.argv.slice(2);
if (mode === 'review' && flag === '--pr' && /^[1-9][0-9]*$/.test(value)) publishReviewCheck(Number(value));
else if (mode === 'prs') reconcilePulls(flag === '--pr' && value ? Number(value) : null);
else if (mode === 'release') releaseCatchUp();
else if (mode === 'explore') exploreNewRelease();
else { console.error('Usage: pr-auto-merge-reconcile.mjs prs [--pr N] | release | explore'); process.exitCode = 2; }
