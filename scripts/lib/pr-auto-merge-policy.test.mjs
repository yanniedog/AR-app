import { reviewBlockers } from './premerge-review.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_REQUIRED_CHECKS } from './required-ci-checks.mjs';
import { pendingReviewerChecks, currentReviewReceipt, productCheckRuns, blockingHeadChecks, blockingCommitStatuses, expectedProductChecks, decideExploreDispatch, decidePullRequest, isBaseSyncCommit, decideReleaseCatchUp, isReleasePath, needsBranchUpdate, RELEASE_SETTLE_MS } from './pr-auto-merge-policy.mjs';

const ctx = (commitAuthors = ['yanniedog', 'claude']) => ({ owner: 'yanniedog', repo: 'yanniedog/AR-app',
  trustedAuthors: ['yanniedog', 'claude'], commitAuthors });
const pr = (over = {}) => ({ state: 'open', draft: false, labels: [], user: { login: 'yanniedog' },
  head: { repo: { full_name: 'yanniedog/AR-app' } }, base: { ref: 'main' }, ...over });

test('owner PRs to main with trusted commits enable auto-merge', () => {
  assert.equal(decidePullRequest(pr(), ctx()).action, 'enable');
});

test('drafts and held PRs disable auto-merge', () => {
  assert.equal(decidePullRequest(pr({ draft: true }), ctx()).action, 'disable');
  assert.equal(decidePullRequest(pr({ labels: [{ name: 'hold' }] }), ctx()).action, 'disable');
});

test('forks, other authors, other bases and foreign commits are skipped', () => {
  assert.equal(decidePullRequest(pr({ head: { repo: { full_name: 'x/AR-app' } } }), ctx()).action, 'skip');
  assert.equal(decidePullRequest(pr({ user: { login: 'dependabot[bot]' } }), ctx()).action, 'skip');
  assert.equal(decidePullRequest(pr({ base: { ref: 'release' } }), ctx()).action, 'skip');
  // Owner PRs that gain foreign or unattributed commits lose auto-merge.
  assert.equal(decidePullRequest(pr(), ctx(['yanniedog', 'someone-else'])).action, 'disable');
  assert.equal(decidePullRequest(pr(), ctx(['yanniedog', null])).action, 'disable');
  assert.equal(decidePullRequest(pr(), ctx([])).action, 'disable');
  // A held non-owner PR is never touched.
  assert.equal(decidePullRequest(pr({ draft: true, user: { login: 'other' } }), ctx()).action, 'skip');
});

test('only behind branches are updated', () => {
  assert.equal(needsBranchUpdate({ mergeable_state: 'behind' }), true);
  assert.equal(needsBranchUpdate({ mergeable_state: 'blocked' }), false);
});

test('release catch-up dispatches once, after push-triggered runs had time to start', () => {
  const now = Date.parse('2026-11-07T12:00:00Z');
  const base = { head: 'b', headCommittedAt: new Date(now - RELEASE_SETTLE_MS - 1).toISOString(), releasedSha: 'a',
    mobileChanged: true, runsForHead: 0, now };
  assert.equal(decideReleaseCatchUp(base).dispatch, true);
  assert.equal(decideReleaseCatchUp({ ...base, runsForHead: 1 }).dispatch, false);
  assert.equal(decideReleaseCatchUp({ ...base, releasedSha: 'b' }).dispatch, false);
  assert.equal(decideReleaseCatchUp({ ...base, releasedSha: null }).dispatch, false);
  assert.equal(decideReleaseCatchUp({ ...base, mobileChanged: false }).dispatch, false);
  assert.equal(decideReleaseCatchUp({ ...base, headCommittedAt: new Date(now - 60_000).toISOString() }).dispatch, false);
});

test('release paths cover the app and its release workflow only', () => {
  assert.equal(isReleasePath('mobile/src/x.ts'), true);
  assert.equal(isReleasePath('.github/workflows/mobile-android-apk.yml'), true);
  assert.equal(isReleasePath('scripts/pr-merge.mjs'), false);
});

test('only genuine update-branch merges from main are recognised as sync commits', () => {
  const sync = { parentCount: 2, message: "Merge branch 'main' into ci/x", authorLogin: 'github-actions[bot]', owner: 'yanniedog', parentOnMain: true };
  assert.equal(isBaseSyncCommit(sync), true);
  assert.equal(isBaseSyncCommit({ ...sync, authorLogin: 'yanniedog' }), true);
  assert.equal(isBaseSyncCommit({ ...sync, parentOnMain: false }), false);
  assert.equal(isBaseSyncCommit({ ...sync, parentCount: 1 }), false);
  assert.equal(isBaseSyncCommit({ ...sync, message: 'Add feature' }), false);
  assert.equal(isBaseSyncCommit({ ...sync, authorLogin: 'someone-else' }), false);
});

test('the explorer audit starts once per untested published release', () => {
  const base = { tag: 'app-v1', tested: false, inFlight: false };
  assert.equal(decideExploreDispatch(base).dispatch, true);
  assert.equal(decideExploreDispatch({ ...base, tag: '' }).dispatch, false);
  assert.equal(decideExploreDispatch({ ...base, tested: true }).dispatch, false);
  assert.equal(decideExploreDispatch({ ...base, inFlight: true }).dispatch, false);
  assert.equal(decideExploreDispatch({ ...base, cooling: true }).dispatch, false);
});

test('exact-head checks reject audit failures and pending native builds, not superseded attempts', () => {
  const sha = 'head';
  const check = (name, conclusion, id, head_sha = sha) => ({
    name, conclusion, id, head_sha, app: { id: 1, slug: 'github-actions' }, status: conclusion ? 'completed' : 'in_progress'
  });
  const green = [check('mobile-ci', 'success', 1), check('bot-feedback-gate', 'success', 2), check('review-settled', 'success', 6)];
  assert.deepEqual(blockingHeadChecks(green, sha), []);
  assert.ok(blockingHeadChecks(green.slice(0, 2), sha).some(blocker => blocker.startsWith('review-settled:')));
  assert.ok(blockingHeadChecks([...green.slice(0, 2), check('review-settled', 'in_progress', 7)], sha).length);
  assert.ok(blockingHeadChecks([...green, check('nativeRelease x86_64 (artifact only)', null, 3)], sha).length);
  assert.ok(blockingHeadChecks([...green, check('bot-feedback-gate', 'failure', 3)], sha).length);
  assert.ok(blockingHeadChecks([green[0], check('bot-feedback-gate', 'success', 2, 'old')], sha).length);
  assert.deepEqual(blockingHeadChecks([...green, check('rate-evidence', 'failure', 3),
    check('rate-evidence', 'success', 4), check('Reconcile auto-merge', null, 5)], sha), []);
});

test('rate-evidence is advisory once finished and only blocks when listed as required', () => {
  const sha = 'head';
  const check = (name, conclusion, id, slug = 'github-actions') => ({
    name, conclusion, id, head_sha: sha, app: { id: slug === 'github-actions' ? 15368 : 2, slug }, status: conclusion ? 'completed' : 'in_progress'
  });
  const green = [check('mobile-ci', 'success', 1), check('bot-feedback-gate', 'success', 2), check('review-settled', 'success', 3)];
  for (const conclusion of ['failure', 'cancelled', 'timed_out']) {
    assert.deepEqual(blockingHeadChecks([...green, check('rate-evidence', conclusion, 4)], sha), []);
    assert.deepEqual(blockingHeadChecks([...green, check('candidate-rate-evidence', conclusion, 5)], sha), []);
  }
  assert.ok(blockingHeadChecks([...green, check('rate-evidence', null, 4)], sha).length, 'a running audit is awaited, not ignored');
  assert.ok(blockingHeadChecks([...green, check('candidate-rate-evidence', null, 5)], sha).length, 'a running candidate audit is awaited');
  assert.ok(blockingHeadChecks([...green, check('rate-evidence', 'failure', 4, 'other-app')], sha).length, 'only the GitHub Actions job is advisory');
  assert.ok(blockingHeadChecks([...green, check('rate-evidence', 'failure', 4)], sha, [...DEFAULT_REQUIRED_CHECKS, 'rate-evidence']).length);
  assert.ok(blockingHeadChecks([...green, check('explore', 'failure', 4)], sha).length, 'evidence-matching code and test failures still block through explore');
  assert.ok(blockingHeadChecks([...green, check('candidate-session', 'failure', 6)], sha).length, 'candidate session still blocks on hard failure');
});

test('a successful review receipt supersedes only cancelled jobs from its publisher workflow', () => {
  const check = { id: 1, head_sha: 'head', app: { slug: 'github-actions' }, status: 'completed' };
  const receipt = { ...check, name: 'review-settled', conclusion: 'success', external_id: 'review-settled-pr-713' };
  const refresh = { ...check, name: 'refresh (713)', check_suite: { id: 33 }, conclusion: 'cancelled' };
  const keep = [
    { ...refresh, name: 'mobile-ci' },
    { ...refresh, check_suite: { id: 44 } },
    { ...refresh, conclusion: 'failure' },
    { ...refresh, status: 'in_progress', conclusion: null },
    { ...refresh, name: 'refresh (714)' },
  ];
  const productRuns = runs => productCheckRuns(runs, 'head', 713, suiteId => suiteId === 33);
  // A retried suite may expose only its refresh job in GitHub's latest rollup.
  assert.equal(currentReviewReceipt([refresh], 'head', 713), undefined);
  assert.equal(currentReviewReceipt([refresh, receipt], 'head', 713), receipt);
  assert.deepEqual(productRuns([receipt, refresh, { ...refresh, name: 'select' }, ...keep]), [receipt, ...keep]);
  for (const other of [{ external_id: 'review-settled-pr-714' }, { head_sha: 'old' }, { app: { slug: 'unrelated' } }]) {
    assert.ok(productRuns([{ ...receipt, ...other }, refresh]).includes(refresh));
  }
  const pending = { ...receipt, id: 2, status: 'in_progress', conclusion: null };
  assert.ok(productRuns([receipt, refresh, pending]).includes(refresh));
  assert.ok(productRuns([refresh]).includes(refresh));
});

test('advisory vendor availability cannot block CI and a CI name cannot spoof a vendor', () => {
  const sha = 'head';
  const row = (name, slug, conclusion, id) => ({ name, app: { id, slug }, conclusion,
    head_sha: sha, id, status: conclusion ? 'completed' : 'in_progress' });
  const green = [row('mobile-ci', 'github-actions', 'success', 1), row('bot-feedback-gate', 'github-actions', 'success', 2),
    row('review-settled', 'github-actions', 'success', 9)];
  assert.ok(blockingHeadChecks([...green, row('CodeRabbit', 'coderabbitai', null, 3)], sha).length);
  assert.deepEqual(blockingHeadChecks([...green, row('CodeRabbit', 'coderabbitai', 'failure', 3)], sha), []);
  assert.ok(blockingHeadChecks([...green, row('CodeRabbit', 'github-actions', 'failure', 3)], sha).length);
  assert.ok(blockingHeadChecks([green[0], row('bot-feedback-gate', 'coderabbitai', 'success', 2), green[2]], sha).length);
  const mobileChecks = expectedProductChecks(['mobile/src/x.ts']);
  assert.ok(mobileChecks.includes('mobile-ci'));
  assert.ok(!mobileChecks.includes('nativeRelease x86_64 (artifact only)'));
  const explorerChecks = expectedProductChecks(['mobile/tools/app-explorer/x.mjs']);
  assert.ok(explorerChecks.includes('explore') && explorerChecks.includes('publish'));
  for (const names of [explorerChecks, mobileChecks]) {
    assert.ok(!names.includes('rate-evidence'));
    assert.ok(DEFAULT_REQUIRED_CHECKS.every(name => names.includes(name)));
  }
  assert.deepEqual(DEFAULT_REQUIRED_CHECKS, ['mobile-ci', 'bot-feedback-gate', 'review-settled']);
  assert.ok(blockingCommitStatuses([{context:'CodeRabbit', creator:{login:'coderabbitai[bot]'}, id:1, state:'pending'}]).length);
  assert.deepEqual(blockingCommitStatuses([{context:'CodeRabbit', creator:{login:'coderabbitai[bot]'}, id:1, state:'error'}]), []);
  assert.deepEqual(blockingCommitStatuses([{context:'deploy', id:1, state:'failure'},{context:'deploy', id:2, state:'success'}]), []);
  assert.ok(blockingCommitStatuses([{context:'deploy', id:1, state:'failure'}]).length);
});
test('requested reviewers and work that is still running block the merge', () => {
  const now = Date.UTC(2026, 11, 2, 8), start = now - 3600000;
  const pr = {created_at:new Date(start-60000).toISOString(),head:{sha:'head'}, requested_reviewers:[{login:'Copilot'}], requested_teams:[{slug:'mobile'}]};
  const time = ms => new Date(ms).toISOString();
  const comment = (body, login, at, extra = {}) => ({
    event:'commented', body, user:{login}, created_at:time(at), updated_at:time(at), ...extra,
  });
  const codex = (status, at, sha = 'head') => comment(
    '<!-- codex-pull-request-review-summary -->\n<!-- codex-review-state:v1 ' +
    JSON.stringify({code_review:{commit_sha:sha,status},security_review:{commit_sha:null,status:null}}) +
    ' -->\n| 📝 **Code Review** | Completed <relative-time datetime="' + time(at) + '">',
    'chatgpt-codex-connector[bot]', at);
  assert.equal(reviewBlockers(pr, [], start, now).length, 2);
  const open = {...pr,requested_reviewers:[],requested_teams:[]};
  assert.deepEqual(reviewBlockers(open, [], start, now), []);
  assert.match(reviewBlockers(open, [codex('running', start, 'old')], start, now).join(), /running/);
  assert.deepEqual(reviewBlockers(open, [codex('completed', start)], start, now), []);
  const late = {event:'reviewed', submitted_at:time(now-1000), commit_id:'head',user:{login:'Copilot'}};
  assert.match(reviewBlockers(open, [late], start, now).join(), /quiet/);
  const ask = comment('@codex review','owner',start + 10000,{author_association:'OWNER'});
  const spoof = {...codex('completed', start+20000),user:{login:'stranger'}};
  assert.match(reviewBlockers(open, [ask,spoof,codex('completed',start)], start, now).join(), /awaiting/);
  assert.deepEqual(reviewBlockers(open, [ask,codex('completed', start+20000)], start, now), []);
  assert.match(reviewBlockers(open, [{...ask,body:'@codex security review'},codex('completed',start+20000)], start, now).join(), /awaiting/);
  const retry = {...ask, body:'<!-- ar-app-coderabbit-rate-limit-retry -->\n@coderabbitai review'};
  const quota = comment('Review limit reached.','coderabbitai[bot]',start+20000);
  assert.deepEqual(reviewBlockers(open,[retry,quota],start,now),[]);
  assert.match(reviewBlockers(open,[retry,{...late,commit_id:'old',user:{login:'coderabbitai[bot]'}}],start,now).join(),/awaiting/);
});

test('early review requests survive a late lifecycle check and terminal service errors close both Codex lanes', () => {
  const opened = Date.UTC(2026,11,2), now = opened + 3600000;
  const pr = {created_at:new Date(opened).toISOString(), head:{sha:'head'}, requested_reviewers:[], requested_teams:[]};
  const event = (login, body, ms, association) => ({event:'commented',user:{login},body,
    created_at:new Date(opened+ms).toISOString(), author_association:association});
  const request = event('owner','@codex security review',1000,'OWNER');
  const quota = event('chatgpt-codex-connector[bot]','Review limit reached.',4000,'NONE');
  assert.match(reviewBlockers(pr,[request],opened+3000,now,opened).join(),/awaiting/);
  assert.deepEqual(reviewBlockers(pr,[request,quota],opened+3000,now,opened),[]);
  assert.deepEqual(reviewBlockers(pr,[request],opened+3000,now,opened+2000),[]);
});
test('terminal reviewer work restarts the window and superseded checks settle', () => {
  const now = Date.now(), sha = 'head', stamp = ms => new Date(now - ms).toISOString();
  const job = {app:{slug:'sourcery-ai',id:42},id:7,head_sha:sha,name:'Sourcery review',status:'completed',conclusion:'success',completed_at:stamp(1100)};
  assert.match(pendingReviewerChecks([job],[],sha,now).join(),/quiet/);
  assert.deepEqual(pendingReviewerChecks([{...job,completed_at:stamp(610000)}],[],sha,now),[]);
  assert.deepEqual(pendingReviewerChecks([{...job,head_sha:'old'}],[],sha,now),[]);
  const status = {context:'CodeRabbit',creator:{login:'coderabbitai[bot]'},state:'error',id:88,updated_at:stamp(1000)};
  assert.match(pendingReviewerChecks([],[status],sha,now).join(),/quiet/);
});

test('command edits and vendor replies advance the review window and completed legacy receipts settle', () => {
  const now = Date.now(), start = now-3600000;
  const pr = {head:{sha:'head'}, created_at:new Date(start).toISOString(), requested_reviewers:[],requested_teams:[]};
  const comment = (login,body,ms) => ({event:'commented',user:{login},body,created_at:new Date(start).toISOString(),
    updated_at:new Date(ms).toISOString(),author_association:'OWNER'});
  const edit = comment('owner','@codex review',now-100);
  assert.match(reviewBlockers(pr,[edit],start,now,start+1).join(),/awaiting/);
  const old = comment('chatgpt-codex-connector[bot]','<!-- codex-pull-request-review-summary -->\n<summary><strong>Codex Review Summary</strong>: ✅ Completed</summary>',start+1);
  assert.deepEqual(reviewBlockers(pr,[old],start,now),[]);
  assert.match(reviewBlockers(pr,[{...old,body:old.body.replace('Completed','In progress')}],start,now).join(),/unreadable/);
  assert.match(reviewBlockers(pr,[comment('cursor[bot]','One finding',now-100)],start,now).join(),/quiet/);
  assert.deepEqual(reviewBlockers(pr,[comment('cursor[bot]','## Ship bar\nRequesting refresh',now-100)],start,now),[]);
  assert.deepEqual(reviewBlockers(pr,[comment('cursor[bot]','## Feedback plan\n| Thread | Disposition |',now-100)],start,now),[]);
  assert.deepEqual(reviewBlockers(pr,[comment('cursor[bot]','implemented in abcdef1',now-100)],start,now),[]);
  assert.deepEqual(reviewBlockers(pr,[comment('cursor[bot]','deferred — out of scope for this PR',now-100)],start,now),[]);
  assert.deepEqual(reviewBlockers(pr,[comment('cursor[bot]','declined — intentional',now-100)],start,now),[]);
});


test('a new legacy completion settles a request and repeated quota noise cannot postpone merging', () => {
  const start = Date.UTC(2026,11,2), now = start+3600000, iso = ms => new Date(ms).toISOString();
  const pr = {head:{sha:'head'},created_at:iso(start),requested_reviewers:[],requested_teams:[]};
  const e = (login,body,at) => ({event:'commented',user:{login},body,created_at:iso(at),author_association:'OWNER'});
  const request = e('owner','@codex review',start+1000);
  const legacy = e('chatgpt-codex-connector[bot]','<!-- codex-pull-request-review-summary -->\n<summary><strong>Codex Review Summary</strong>: ✅ Completed</summary>',start+5000);
  assert.deepEqual(reviewBlockers(pr,[request,legacy],start,now),[]);
  const receipt = e('chatgpt-codex-connector[bot]', "Codex Review: Didn't find any major issues. 🚀", start+5000);
  assert.deepEqual(reviewBlockers(pr,[request,receipt],start,now),[]);
  assert.match(reviewBlockers(pr,[request,{...receipt,user:{login:'other'}}],start,now).join(),/awaiting/);
  assert.match(reviewBlockers(pr,[{...request,body:'@codex security review'},receipt],start,now).join(),/awaiting/);
  const later = e('owner','@codex review',start+9000);
  assert.match(reviewBlockers(pr,[receipt,later],start,now).join(),/awaiting/);
  const quota = at => e('chatgpt-codex-connector[bot]','Review limit reached.',at);
  assert.deepEqual(reviewBlockers(pr,[request,quota(start+1500),quota(now-1000)],start,now),[]);
  assert.match(reviewBlockers(pr,[request,quota(now-1000)],start,now).join(),/quiet/);
});
