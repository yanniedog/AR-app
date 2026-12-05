import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { candidateHeadChecks, presentationOnly, releasedFinding } from './released-apk-evidence.mjs';

const identity = { sha: 'a'.repeat(40), number: 12, repo: 'owner/app' };
const artifact = 'b'.repeat(40);
const base = { filename: 'mobile/src/theme/colors.ts', status: 'modified', additions: 1, deletions: 0,
  patch: "+  repaymentPI: '#112233'," };
const expected = ['mobile-ci', 'rate-evidence', 'publish', 'explore'];
const screenshot = { filename: 'mobile/tools/app-explorer/shots.json', status: 'modified', additions: 1, deletions: 1,
  patch: '-  "why": "old",\n+  "why": "new",' };
const digest = 'sha256:' + 'c'.repeat(64);

function fixture() {
  const checks = ['rate-evidence', 'explore', 'publish', 'nativeRelease x86_64 (artifact only)', 'mobile-ci'].map((name, i) => ({
    id: i + 1, name, head_sha: identity.sha, check_suite: { id: i < 3 ? 11 : 22 },
    app: { slug: 'github-actions', id: 1 }, status: 'completed', conclusion: i ? 'success' : 'failure',
  }));
  const api = {};
  for (const [i, workflow, blob, runId, step] of [
    [0, 'app-explorer', 'bf094cf87371ef34e6b05ff4ebf804da3a17b11d', 111, 'Check rate findings and evidence coverage'],
    [3, 'app-ci', 'b09927628437ba1eab7310c153deff477d46a128', 222, 'Verify core navigation and the ANZ selected rate on the candidate APK'],
  ]) {
    const check = checks[i];
    const path = '.github/workflows/' + workflow + '.yml';
    api['contents/' + path + '?ref=' + identity.sha] = { sha: blob };
    const jobId = check.id + 1000;
    check.details_url = 'https://github.com/' + identity.repo + '/actions/runs/' + runId + '/job/' + jobId;
    api['actions/jobs/' + jobId] = { ...check, id: jobId,
      check_run_url: 'https://api.github.com/repos/' + identity.repo + '/check-runs/' + check.id, run_id: runId, steps: [{ name: step, conclusion: check.conclusion }] };
    api['actions/runs/' + runId] = { id: runId, check_suite_id: check.check_suite.id, path, event: 'pull_request',
      head_sha: identity.sha, head_repository: { full_name: identity.repo }, pull_requests: [{ number: identity.number, head: { sha: identity.sha } }] };
  }
  const listing = { total_count: 1, artifacts: [{ name: 'explorer-out', id: 333, expired: false, digest,
    workflow_run: { id: 111, head_sha: identity.sha } }] };
  api['actions/runs/111/artifacts?name=explorer-out&per_page=100'] = listing;
  const receipt = { event: 'pull_request', mode: 'session', tag: 'app-v1.0.452', runId: 111 };
  const findings = { stagesComplete: true, coverage: { bankRowStates: { value_absent: 1 } }, completeCheckpoints: true, outcome: 'findings', captureBinding: 'core_sha256', source: { sha256: 'c'.repeat(64) } };
  const evaluate = () => candidateHeadChecks([base, screenshot], checks, expected, identity, key => api[key],
    (id, sha) => id === 333 && sha === digest ? { receipt, evidence: findings } : null);
  return { api, checks, findings, receipt, listing, evaluate };
}

test('two independently verified binaries allow only the released finding to be reported separately', () => {
  const f = fixture();
  assert.deepEqual(f.evaluate(), { blockers: [], release: { checkId: 1, tag: 'app-v1.0.452', releaseRun: 111, candidateRun: 222, coverage: f.findings.coverage } });
  assert.equal(f.checks[0].conclusion, 'failure');
  f.checks.push({ ...f.checks[0], id: 15, name: 'Analyze' });
  assert.deepEqual(f.evaluate().blockers, ['Analyze: failure']);
});

for (const state of ['payment_frequency_differs', 'retail_scope_differs']) {
  test(state + ' requires a definitive, source-bound release finding and a successful candidate', () => {
    const f = fixture();
    f.findings.coverage.bankRowStates = { [state]: 1 };
    assert.equal(f.evaluate().release?.coverage.bankRowStates[state], 1);
    for (const count of [0, -1, 1.5, '1', null]) {
      f.findings.coverage.bankRowStates[state] = count;
      assert.equal(f.evaluate().release, null);
    }
    f.findings.coverage.bankRowStates[state] = 1;
    f.findings.completeCheckpoints = false;
    assert.equal(f.evaluate().release, null);
    f.findings.completeCheckpoints = true;
    f.findings.outcome = 'incomplete';
    assert.equal(f.evaluate().release, null);
    f.findings.outcome = 'findings';
    f.checks[3].conclusion = 'failure';
    assert.equal(f.evaluate().release, null);
  });
}

for (const [name, change] of Object.entries({
  'candidate check missing': f => f.checks.splice(3, 1),
  'candidate check failed': f => f.checks[3].conclusion = 'failure',
  'candidate check stale': f => f.checks[3].head_sha = artifact,
  'candidate check ambiguous': f => f.checks.push({ ...f.checks[3], id: 33 }),
  'candidate check from another app': f => f.checks[3].app = { slug: 'external' },
  'candidate suite mismatch': f => f.checks[4].check_suite = { id: 55 },
  'mobile CI pending': f => f.checks[4].status = 'queued',
  'release check missing': f => f.checks.shift(),
  'release publication incomplete': f => f.checks[2].conclusion = 'skipped',
  'candidate verification skipped': f => f.api['actions/jobs/1004'].steps[0].conclusion = 'skipped',
  'job links to different check': f => f.api['actions/jobs/1004'].check_run_url += '1',
  'job link belongs to different run': f => f.checks[3].details_url = f.checks[3].details_url.replace('/222/', '/111/'),
  'candidate workflow wrong': f => f.api['actions/runs/222'].path = 'app-ci.yml',
  'candidate PR wrong': f => f.api['actions/runs/222'].pull_requests[0].number++,
  'release job stale': f => f.api['actions/jobs/1001'].head_sha = artifact,
  'release run stale': f => f.api['actions/runs/111'].head_sha = artifact,
  'candidate is tested by financial workflow': f => f.api['contents/.github/workflows/app-explorer.yml?ref=' + identity.sha].sha = artifact,
  'candidate financial tag': f => f.receipt.tag = 'candidate-' + identity.sha,
  'unbound release report': f => f.receipt.runId++,
  'missing immutable artifact': f => f.listing.total_count = 0,
  'artifact from different head': f => f.listing.artifacts[0].workflow_run.head_sha = artifact,
  'artifact digest mismatch': f => f.listing.artifacts[0].digest = 'sha256:' + 'd'.repeat(64),
  'failed audit stage': f => f.findings.stagesComplete = false,
  'no verified financial finding': f => f.findings.coverage.bankRowStates = { source_unit_unverified: 12 },
  'incomplete checkpoint capture': f => f.findings.completeCheckpoints = false,
  'rate findings inconclusive': f => f.findings.outcome = 'incomplete',
  'source not bound': f => f.findings.captureBinding = null,
  'source hash missing': f => delete f.findings.source.sha256,
})) test(name + ' keeps financial evidence blocking', () => {
  const f = fixture();
  change(f);
  const result = f.evaluate();
  assert.equal(result.release, null);
  if (name === 'release publication incomplete') assert.ok(result.blockers.some(s => s.startsWith('publish:')));
  assert.ok(result.blockers.some(s => s.startsWith('rate-evidence:')));
});

test('classify only known presentation changes and complete in-place replacements', () => {
  const change = (filename, patch, extra) => ({ filename, patch, status: 'modified', additions: 1, deletions: 1, ...extra });
  const colors = change('mobile/src/components/ProductCard.tsx', "-color={mode === 'P_AND_I' ? 'aaa' : 'bbb'}\n+color={mode === 'P_AND_I' ? 'ccc' : 'bbb'}");
  const why = change('mobile/tools/app-explorer/shots.json', '-  "why": "old",\n+  "why": "new",');
  for (const files of [[base, why], [colors, why], [base, why, change('mobile/__tests__/a.test.tsx',
    '+  useNavigationContainerRef: () => ({ current: null }),', { deletions: 0 })]]) {
    assert.equal(presentationOnly(files), true);
  }
  for (const file of [
    { ...base, patch: '+  recalculateFees();' }, { ...base, status: 'renamed' }, { ...base, previous_filename: 'other.ts' }, { ...why, patch: undefined },
    { ...why, additions: 2, deletions: 2 }, { ...why, patch: why.patch.replace('+  "why"', '+  "target"') },
    { ...colors, patch: colors.patch.replace("+color={mode", "+color={rate") },
    { ...colors, patch: colors.patch.replace('\n+', '\n@@ next hunk @@\n+') },
    change('mobile/src/lib/primaryNavigation.ts', "-router.dismissTo(href);\n+router.dismissTo('/rates');"),
    change('mobile/src/lib/primaryNavigation.ts', '-return;\n+recalculateFees();'),
    change('mobile/src/components/AppTabBar.tsx', '-navigateToPrimaryTab(route, pathname);\n+submitLoan();'),
    { ...base, filename: 'mobile/src/lib/rates.ts' }, { ...base, filename: 'mobile/tools/app-explorer/rate-evidence.mjs' },
    { ...base, filename: '.github/workflows/app-explorer.yml' },
  ]) assert.equal(presentationOnly([base, screenshot, file]), false, JSON.stringify(file));
  assert.equal(presentationOnly([base]), false);
  assert.equal(presentationOnly([why]), false);
});

test('artifact reader verifies bytes before evaluating complete checkpoints', () => {
  const python = process.platform === 'win32' ? 'python' : 'python3';
  const fixture = [
    'import io, json, sys, zipfile',
    'archive = io.BytesIO()',
    'with zipfile.ZipFile(archive, "w") as stream:',
    '    stream.writestr("run.json", json.dumps({"tag": "app-v1.0.452"}))',
    '    stream.writestr("rate-evidence.json", json.dumps({"checkpoints": [{"errors": json.loads(sys.argv[1]), "rows": [{}]}]}))',
    'sys.stdout.buffer.write(archive.getvalue())',
  ].join('\n');
  for (const errors of [[], ['Checkpoint missing']]) {
    const zip = spawnSync(python, ['-c', fixture, JSON.stringify(errors)]);
    assert.equal(zip.status, 0);
    const digest = 'sha256:' + createHash('sha256').update(zip.stdout).digest('hex');
    const read = value => spawnSync(python, ['scripts/read-released-apk-evidence.py', value], { input: zip.stdout, encoding: 'utf8' });
    assert.notEqual(read('sha256:' + '0'.repeat(64)).status, 0);
    const result = read(digest);
    assert.equal(result.status, 0);
    assert.equal(JSON.parse(result.stdout).evidence.completeCheckpoints, !errors.length);
  }
});

test('only the released workflow finding can be tracked beside the independently verified paired edition', () => {
  const f = fixture();
  const day = 'app-payload-2026-12-03-r000001';
  f.findings.source.tag = day;
  const pair = { report: { edition: { tag: day, coreSha256: f.findings.source.sha256 } } };
  const changed = [{ filename: 'mobile/src/components/FilterSheet.tsx', additions: 1, deletions: 0, patch: '@@ -1,1 +1,2 @@ function FilterSheetInner({\n+  const draftCount = counted.count;', status: 'modified', sha: 'c'.repeat(40) }];
  const read = key => f.api[key];
  const report = () => ({ receipt: f.receipt, evidence: f.findings });
  const evaluate = () => releasedFinding(changed, f.checks, { ...identity, baseSha: 'e'.repeat(40) }, read, report, pair);
  assert.equal(evaluate().checkId, 1);
  assert.equal(evaluate().artifactId, 333);
  f.receipt.tag = 'candidate-' + identity.sha;
  assert.equal(evaluate(), null);
  f.receipt.tag = 'app-v1.0.452';
  f.findings.source.tag = 'app-payload-2026-12-03-r000002';
  assert.equal(evaluate(), null);
  f.findings.source.tag = day;
  pair.report.edition.coreSha256 = 'e'.repeat(64);
  assert.equal(evaluate(), null);
});

test('movement reader requires positive native and historical receipts on both release outcomes', () => {
  const f = fixture();
  f.findings.source.tag = 'app-payload-2026-12-04-r000001';
  const pair = { report: {
    changedBehavior: [{ id: 'released-movement-reader' }],
    edition: { tag: f.findings.source.tag, coreSha256: f.findings.source.sha256 },
  } };
  const readArtifact = (id, hash, kind) => {
    assert.equal(kind, 'released-movement');
    return { receipt: f.receipt, evidence: f.findings };
  };
  const evaluate = () => releasedFinding([base, screenshot], f.checks, identity, key => f.api[key], readArtifact, pair);
  for (const outcome of ['failure', 'success']) {
    f.checks[0].conclusion = outcome;
    const job = f.api['actions/jobs/1001'];
    job.conclusion = job.steps[0].conclusion = outcome;
    f.findings.outcome = outcome === 'failure' ? 'findings' : 'sample_matched';
    for (const proof of [undefined, { occurrences: 5 }, { occurrences: 0, historicalMovements: 3 }]) {
      f.findings.movementProof = proof;
      assert.equal(evaluate(), null);
    }
    f.findings.movementProof = { occurrences: 15, historicalMovements: 8 };
    if (outcome === 'failure') assert.equal(evaluate().checkId, 1);
    else assert.deepEqual(evaluate(), { passingMovementReader: true });
  }
});
