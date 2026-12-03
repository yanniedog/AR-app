import test from 'node:test';
import assert from 'node:assert/strict';
import { pairedMeasurement, validComparison } from './paired-financial-evidence.mjs';
import { pairedScope } from './paired-financial-scope.mjs';
import { candidateHeadChecks } from './released-apk-evidence.mjs';

const hex = digit => digit.repeat(64);
const identity = { repo: 'owner/repo', number: 17, baseSha: 'a'.repeat(40), sha: 'b'.repeat(40) };
const file = { filename: 'mobile/src/components/FilterSheet.tsx', additions: 1, deletions: 0, patch: '@@ -1,1 +1,2 @@ function FilterSheetInner({\n+  const draftCount = counted.count;', status: 'modified', sha: 'c'.repeat(40) };
const scope = pairedScope([file]);
const ancestor = () => ({ status: 'ahead', behind_by: 0, base_commit: { sha: identity.baseSha }, merge_base_commit: { sha: identity.baseSha } });
const title = `paired-financial pr-17 ${identity.baseSha} ${identity.sha}`;
function fixture() {
  const artifact = { id: 77, name: `paired-financial-${identity.baseSha}-${identity.sha}`, expired: false,
    size_in_bytes: 431, digest: 'sha256:' + hex('a'), workflow_run: { id: 22, head_sha: identity.baseSha } };
  const run = { id: 22, run_number: 3, run_attempt: 1, display_title: title,
    path: '.github/workflows/paired-financial-evidence.yml', status: 'completed', conclusion: 'success',
    event: 'workflow_dispatch', head_branch: 'main', head_sha: identity.baseSha,
    repository: { full_name: identity.repo }, head_repository: { full_name: identity.repo } };
  const job = { name: 'financial-evidence-comparison', run_id: 22, run_attempt: 1,
    head_sha: identity.baseSha, status: 'completed', conclusion: 'success',
    steps: [{ name: 'Replay the same saved bank observations and compare exact financial identities', conclusion: 'success' }] };
  const side = { apkSha256: hex('1'), displaySha256: hex('2'), findingsSha256: hex('3'), coverageSha256: hex('4'),
    denominatorsSha256: hex('5'), denominatorCount: 20, observationCount: 8, findingCount: 3 };
  const report = { schemaVersion: 1, result: 'matched', repository: identity.repo, prNumber: identity.number,
    baseSha: identity.baseSha, headSha: identity.sha, workflowSha: identity.baseSha, runId: 22, runAttempt: 1,
    edition: { tag: 'app-payload-2026-12-03-r000001', coreSha256: hex('6'), detailsSha256: hex('7'), manifestSha256: hex('8') },
    snapshotSha256: hex('9'), scopeSha256: scope.scopeSha256,
    base: { ...side, sourceSha: identity.baseSha }, candidate: { ...side, sourceSha: identity.sha, apkSha256: hex('a') },
    changedBehavior: [{ id: 'rates-filter-paging', status: 'passed', evidenceSha256: hex('f') }] };
  const build = { ...run, id: 33, path: '.github/workflows/paired-financial-candidate.yml', event: 'pull_request',
    head_sha: identity.sha, pull_requests: [{number:17, head:{sha:identity.sha}, base:{sha:identity.baseSha}}] };
  const sourceAsset = {...artifact, id:90, name:'paired-apk-candidate-1', workflow_run:{id:33, head_sha:identity.sha}};
  const buildJob = {...job, name:'paired-financial-candidate-build', run_id:33, head_sha:identity.sha,
    steps:[{name:'Build an APK from the requested exact commit', conclusion:'success'}]};
  const workflow = {sha:'d'.repeat(40)};
  report.candidateBuild = {runId:33, runAttempt:1, artifactId:90, artifactDigest:sourceAsset.digest};
  const listing = { total_count: 1, workflow_runs: [structuredClone(run)] };
  const jobs = { total_count: 1, jobs: [job] };
  const companions = ['paired-inputs','paired-apk-base','paired-apk-candidate','paired-native-base',
    'paired-native-candidate','paired-frozen-financial-evidence'].map((prefix, i) =>
      ({ ...artifact, id: artifact.id + i + 1, name: prefix + '-1' }));
  const artifacts = { total_count: 7, artifacts: [artifact, ...companions] };
  const ancestry = ancestor();
  const read = path => path === 'actions/runs/33' ? build :
    path === 'actions/artifacts/90' ? sourceAsset : path.startsWith('contents/') ?
      (path.endsWith(identity.sha) ? workflow : {sha:'d'.repeat(40)}) :
    path.startsWith('actions/runs/33/attempts/') ? {total_count:1,jobs:[buildJob]} : path.startsWith('compare/') ? ancestry : path.startsWith('actions/workflows/') ? listing : path === 'actions/runs/22' ? run :
    path.endsWith('/jobs?per_page=100') ? jobs : path.includes('/artifacts?') ? artifacts : null;
  const measure = () => pairedMeasurement(identity, scope, read, (id, digest, kind) =>
    id === 77 && digest === 'sha256:' + hex('a') && kind === 'paired' ? report : null);
  return { read, workflow, build, buildJob, sourceAsset, report, run, job, listing, jobs, artifact, artifacts, ancestry, measure };
}

test('protected main run binds both Android identities, frozen sources and explicit feature proof', () => {
  const f = fixture();
  assert.equal(f.measure().report, f.report);
});

for (const [name, corrupt] of Object.entries({
  'missing candidate origin': f => delete f.report.candidateBuild,
  'untrusted PR build workflow': f => f.workflow.sha = 'e'.repeat(40),
  'candidate origin changed after comparison': f => f.build.run_attempt++,
  'candidate build against another base': f => f.build.pull_requests[0].base.sha = identity.sha,
  'candidate APK from another PR': f => f.build.pull_requests[0].number++,
  'candidate APK from trusted dispatch namespace': f => f.build.event = 'workflow_dispatch',
  'skipped candidate APK build': f => f.buildJob.steps[0].conclusion = 'skipped',
  'expired candidate source asset': f => f.sourceAsset.expired = true,
  'candidate asset digest changed': f => f.sourceAsset.digest = 'sha256:' + hex('d'),
  'changed denominator count': f => f.report.candidate.denominatorCount--,
  'changed denominator membership at same count': f => f.report.candidate.denominatorsSha256 = hex('1'),
  'changed display of a rate': f => f.report.candidate.displaySha256 = hex('e'),
  'missing finding': f => f.report.candidate.findingCount--,
  'new finding': f => f.report.candidate.findingCount++,
  'same number but different finding identities': f => f.report.base.findingsSha256 = hex('a'),
  'evidence regression': f => f.report.candidate.coverageSha256 = hex('b'),
  'identical empty denominators': f => { f.report.candidate.denominatorCount = 0; f.report.base.denominatorCount = 0; },
  'missing frozen inputs': f => delete f.report.snapshotSha256,
  'missing immutable details': f => delete f.report.edition.detailsSha256,
  'missing independent tested behavior': f => f.report.changedBehavior = [],
  'unknown behavior substitution': f => f.report.changedBehavior[0].id = 'other',
  'failed feature': f => f.report.changedBehavior[0].status = 'failed',
  'unbound feature': f => delete f.report.changedBehavior[0].evidenceSha256,
  'behind branch': f => f.ancestry.merge_base_commit.sha = identity.sha,
  'new PR scope': f => f.report.scopeSha256 = hex('c'),
  'stale Android head': f => f.report.candidate.sourceSha = identity.baseSha,
  'unbound Android binary': f => delete f.report.base.apkSha256,
  'future or stale base': f => f.report.baseSha = identity.sha,
  'different PR': f => f.report.prNumber++,
  'candidate-run workflow': f => f.run.head_sha = identity.sha,
  'pull_request workflow event': f => f.run.event = 'pull_request',
  'different workflow job': f => f.run.path = '.github/workflows/app-explorer.yml',
  'forked verifier': f => f.run.head_repository.full_name = 'fork/repo',
  'failed trusted run': f => f.run.conclusion = 'failure',
  'stale attempt': f => f.run.run_attempt++,
  'stale job': f => f.job.run_id++,
  'comparison step skipped': f => f.job.steps[0].conclusion = 'skipped',
  'failed comparison job': f => f.job.conclusion = 'failure',
  'artifact from other run': f => f.artifact.workflow_run.id++,
  'duplicate artifact': f => f.artifacts.total_count++,
  'unverified artifact': f => f.artifact.digest = 'sha256:' + hex('0'),
  'missing frozen bank asset': f => { f.artifacts.artifacts.pop(); f.artifacts.total_count--; },
  'expired native counterpart': f => f.artifacts.artifacts[4].expired = true,
  'expired artifact': f => f.artifact.expired = true,
  'latest measurement pending': f => { f.listing.workflow_runs.unshift({ ...f.run, id: 23, run_number: 4 }); f.listing.total_count++; },
  'incomplete dispatch history': f => f.listing.total_count++,
})) test(name + ' prevents treating financial findings as inherited', () => {
  const f = fixture(); corrupt(f); assert.equal(f.measure().report, undefined);
});

test('missing protected run is explicit and independently existing failing candidate checks survive', () => {
  const read = path => path.startsWith('compare/') ? ancestor() : ({ total_count: 0, workflow_runs: [] });
  assert.deepEqual(pairedMeasurement(identity, scope, read, () => null), { needsDispatch: true });
  const result = candidateHeadChecks([file], [], ['rate-evidence', 'mobile-ci'], identity, read, () => null);
  assert.equal(result.release, null);
  for (const name of ['mobile-ci', 'rate-evidence', 'protected base/candidate'])
    assert.ok(result.blockers.some(blocker => blocker.includes(name)));
});

test('changed paths, renames, policy modifications and an unsupported source do not inherit feature proof', () => {
  for (const extra of ['scripts/pr-auto-merge-reconcile.mjs', 'mobile/src/data/publicProductEligibility.ts',
    '.github/workflows/paired-financial-evidence.yml']) assert.equal(pairedScope([file, { ...file, filename: extra }]), null);
  assert.equal(pairedScope([{ ...file, previous_filename: 'mobile/src/data/interest.ts' }]), null);
  assert.equal(pairedScope([{ ...file, filename: 'mobile/__tests__/ratesWorkspacePaging.test.tsx' }]), null);
  assert.notEqual(pairedScope([{ ...file, sha: 'e'.repeat(40) }]).scopeSha256, scope.scopeSha256);
  assert.equal(validComparison(fixture().report, identity, { ...scope, behaviors: [...scope.behaviors, 'another'] }, fixture().run), false);
});

test('reject unreviewed source hunks and truncated files even with a valid blob identity', () => {
  assert.equal(pairedScope([{ ...file, patch: undefined }]), null);
  assert.equal(pairedScope([{ ...file, additions: 2 }]), null);
  assert.equal(pairedScope([{ ...file, patch: file.patch + '\n+  return 0;', additions: 2 }]), null);
  assert.equal(pairedScope([{ ...file, filename: 'mobile/tools/app-explorer/rate_sources.py' }]), null);
});

test('a successful paired receipt cannot substitute for the three native Savings inventories and candidate workflow', () => {
  const feature = {...scope, behaviors:['savings-publication-catalogue']};
  for (const missing of ['Savings', 'Savings-unpriced', 'Savings-selected', 'candidate-workflow']) {
    const f = fixture();
    f.report.changedBehavior[0].id = feature.behaviors[0];
    for (const section of ['Savings', 'Savings-unpriced', 'Savings-selected']) {
      if (section === missing) continue;
      f.artifacts.artifacts.push({...f.artifact, id: 200 + f.artifacts.total_count,
        name: 'paired-savings-census-' + section + '-1'});
      f.artifacts.total_count++;
    }
    const result = pairedMeasurement(identity, feature, f.read, () => f.report);
    assert.equal(result.report, undefined);
    assert.match(result.reason, /candidate workflow and all protected native Savings census/);
  }
});

test('paging admits only the verified stale-query assertion change in the search-index suite', () => {
  const patch = [
    "@@ -294,9 +294,9 @@ test('only the committed nonempty query waits for and consumes the actual deep-s",
    "     expect(tree.root.findByType('SearchBar' as any).props.value).toBe('indexed details');",
    '-    expect(list.props.data.length).toBeGreaterThan(0);',
    "-    expect(dataProbe().status).toBe('ready');",
    '-    // The live input has changed, but exporting cannot use the previous committed query.',
    '+    expect(list.props.data).toHaveLength(0);',
    "+    expect(dataProbe().status).toBe('pending');",
    '+    // The typed query already owns the result surface. The old query cannot be shown or exported.',
    "     expect(tree.root.findByType('SearchReportExport' as any).props.disabled).toBe(true);",
  ].join('\n');
  const assertion = {...file, filename:'mobile/__tests__/searchSuitabilityRecovery.test.tsx', additions:3, deletions:3, patch};
  assert.deepEqual(pairedScope([file, assertion]).behaviors, ['rates-filter-paging']);
  assert.equal(pairedScope([assertion]), null);
  for (const changed of [
    patch.replace("'pending'", "'ready'"), patch.replace('the committed nonempty query', 'a different test'),
    patch.replace("'indexed details'", "'unrelated'"), patch + '\n+    skipSomething();',
    patch + '\n@@ -100,1 +100,1 @@ other',
  ]) assert.equal(pairedScope([file, {...assertion, patch:changed}]), null);
});
