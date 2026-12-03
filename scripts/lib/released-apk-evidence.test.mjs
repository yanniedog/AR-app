import assert from 'node:assert/strict';
import test from 'node:test';
import { candidateHeadChecks, presentationOnly } from './released-apk-evidence.mjs';

const identity = { sha: 'a'.repeat(40), number: 12, repo: 'owner/app' };
const artifact = 'b'.repeat(40);
const base = { filename: 'mobile/src/theme/colors.ts', status: 'modified' };
const expected = ['mobile-ci', 'rate-evidence', 'publish', 'explore'];
const encoded = obj => ({ encoding: 'base64', content: Buffer.from(JSON.stringify(obj)).toString('base64') });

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
    api['actions/jobs/' + check.id] = { ...check, run_id: runId, steps: [{ name: step, conclusion: check.conclusion }] };
    api['actions/runs/' + runId] = { id: runId, check_suite_id: check.check_suite.id, path, event: 'pull_request',
      head_sha: identity.sha, head_repository: { full_name: identity.repo }, pull_requests: [{ number: identity.number, head: { sha: identity.sha } }] };
  }
  api['git/ref/heads/explorer/run-111'] = { object: { type: 'commit', sha: artifact } };
  const receipt = { event: 'pull_request', mode: 'session', tag: 'app-v1.0.452', runId: 111 };
  const findings = { outcome: 'findings', captureBinding: 'core_sha256', source: { sha256: 'c'.repeat(64) } };
  const evaluate = () => candidateHeadChecks([base], checks, expected, identity, key => {
    if (key === 'contents/run.json?ref=' + artifact) return encoded(receipt);
    if (key === 'contents/rate-evidence.json?ref=' + artifact) return encoded(findings);
    return api[key];
  });
  return { api, checks, findings, receipt, evaluate };
}

test('two independently verified binaries allow only the released finding to be reported separately', () => {
  const f = fixture();
  assert.deepEqual(f.evaluate(), { blockers: [], release: { checkId: 1, tag: 'app-v1.0.452', releaseRun: 111, candidateRun: 222 } });
  assert.equal(f.checks[0].conclusion, 'failure');
  f.checks.push({ ...f.checks[0], id: 15, name: 'Analyze' });
  assert.deepEqual(f.evaluate().blockers, ['Analyze: failure']);
});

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
  'candidate verification skipped': f => f.api['actions/jobs/4'].steps[0].conclusion = 'skipped',
  'candidate workflow wrong': f => f.api['actions/runs/222'].path = 'app-ci.yml',
  'candidate PR wrong': f => f.api['actions/runs/222'].pull_requests[0].number++,
  'release job stale': f => f.api['actions/jobs/1'].head_sha = artifact,
  'release run stale': f => f.api['actions/runs/111'].head_sha = artifact,
  'candidate is tested by financial workflow': f => f.api['contents/.github/workflows/app-explorer.yml?ref=' + identity.sha].sha = artifact,
  'candidate financial tag': f => f.receipt.tag = 'candidate-' + identity.sha,
  'unbound release report': f => f.receipt.runId++,
  'missing published report': f => delete f.api['git/ref/heads/explorer/run-111'],
  'rate findings inconclusive': f => f.findings.outcome = 'incomplete',
  'source not bound': f => f.findings.captureBinding = null,
  'source hash missing': f => delete f.findings.source.sha256,
})) test(name + ' keeps financial evidence blocking', () => {
  const f = fixture();
  change(f);
  const result = f.evaluate();
  assert.equal(result.release, null);
  assert.ok(result.blockers.some(s => s.startsWith('rate-evidence:')));
});

test('classify only known presentation changes and complete in-place replacements', () => {
  const change = (filename, patch, extra) => ({ filename, patch, status: 'modified', additions: 1, deletions: 1, ...extra });
  const colors = change('mobile/src/components/ProductCard.tsx', "-color={mode === 'P_AND_I' ? 'aaa' : 'bbb'}\n+color={mode === 'P_AND_I' ? 'ccc' : 'bbb'}");
  const why = change('mobile/tools/app-explorer/shots.json', '-  "why": "old",\n+  "why": "new",');
  for (const files of [[base], [colors], [base, why], [base, change('mobile/__tests__/a.test.tsx',
    '+  useNavigationContainerRef: () => ({ current: null }),', { deletions: 0 })]]) {
    assert.equal(presentationOnly(files), true);
  }
  for (const file of [
    { ...base, status: 'renamed' }, { ...base, previous_filename: 'other.ts' }, { ...why, patch: undefined },
    { ...why, additions: 2, deletions: 2 }, { ...why, patch: why.patch.replace('+  "why"', '+  "target"') },
    { ...colors, patch: colors.patch.replace("+color={mode", "+color={rate") },
    { ...colors, patch: colors.patch.replace('\n+', '\n@@ next hunk @@\n+') },
    { ...base, filename: 'mobile/src/lib/rates.ts' }, { ...base, filename: 'mobile/tools/app-explorer/rate-evidence.mjs' },
    { ...base, filename: '.github/workflows/app-explorer.yml' },
  ]) assert.equal(presentationOnly([base, file]), false, JSON.stringify(file));
  assert.equal(presentationOnly([why]), false);
});
