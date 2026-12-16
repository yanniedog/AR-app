import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { archiveReference, completedExplore, releaseSessionVerdict } from './release-session-verdict.mjs';

const explore = { name: 'explore', conclusion: 'success' };

test('prepares the matching SDK image before a single Explorer attempt', async () => {
  const { releaseInputs } = await import('../../scripts/prepare-android-sdk.mjs');
  const workflow = readFileSync(new URL('../../../.github/workflows/app-explorer.yml', import.meta.url), 'utf8');
  const job = workflow.split('\n  explore:\n')[1].split(/\n  \S+:\n/u)[0];
  const setup = job.indexOf('uses: android-actions/setup-android@');
  const prepare = job.indexOf('run: node mobile/scripts/prepare-android-sdk.mjs upgrade');
  const runner = job.indexOf('uses: ReactiveCircus/android-emulator-runner@');
  assert.ok(setup > 0 && prepare > setup && runner > prepare);
  assert.equal(job.match(/android-emulator-runner@/gu)?.length, 1);
  const config = job.slice(runner);
  const value = key => config.match(new RegExp(key + ': (\\S+)', 'u'))[1];
  const image = ['system-images', 'android-' + value('api-level'), value('target'), value('arch')].join(';');
  assert.ok(releaseInputs('upgrade').some(([name]) => name === image));
});

test('deposit candidate SDK preparation follows source and artifact verification', () => {
  const workflow = readFileSync(new URL('../../../.github/workflows/deposit-candidate-evidence.yml', import.meta.url), 'utf8');
  const job = name => workflow.split('\n  ' + name + ':\n')[1].split(/\n  \S+:\n/u)[0];
  const apk = job('candidate-apk');
  const expectOrdered = (source, steps) => {
    let previous = -1;
    for (const step of steps) {
      const index = source.indexOf(step);
      assert.ok(index > previous, 'missing or misplaced ' + step);
      previous = index;
    }
  };
  expectOrdered(apk, ['uses: android-actions/setup-android@', 'working-directory: mobile', 'HEAD^2^{tree}',
    'npm ci', 'node scripts/prepare-android-sdk.mjs build', './gradlew :app:assembleRelease']);
  for (const name of ['savings-display', 'candidate-session']) {
    const run = job(name);
    expectOrdered(run, ['sha256sum -c apk.sha256', 'uses: android-actions/setup-android@',
      'run: node mobile/scripts/prepare-android-sdk.mjs upgrade', 'uses: ReactiveCircus/android-emulator-runner@',
      'api-level: 34', 'target: google_apis', 'arch: x86_64']);
    assert.equal(run.match(/android-emulator-runner@/gu)?.length, 1);
  }
});

test('a successful push still requires a verdict after an issue delivery failure', async () => {
  const workflow = readFileSync(new URL('../../../.github/workflows/app-explorer.yml', import.meta.url), 'utf8');
  assert.ok(workflow.indexOf('echo "sha=$(git rev-parse HEAD)"') > workflow.indexOf('git push -q "$remote" "HEAD:refs/heads/$branch"'));
  assert.match(workflow, /needs[.]publish[.]outputs[.]archive_sha != ''/);
  assert.match(workflow, /node --test release-session-verdict[.]test[.]mjs/);
  assert.match(workflow, /python3 -B -m unittest test_disclosure_scope/);
  assert.match(workflow, /app-explorer run [$]GITHUB_RUN_ID attempt [$]GITHUB_RUN_ATTEMPT/);
  assert.match(workflow, /"[$]b" != "[$]branch"/);
  assert.match(workflow, /"[$]stamp" -lt "[$]cutoff"/);
  assert.match(workflow, /"[$]remote_sha" = "[$]PRUNE_SHA"/);
  assert.match(workflow, /PRUNE_REF="refs\/heads\/[$]b" PRUNE_SHA="[$]oid"/);
  assert.equal(await archiveReference({ embedded: true, sha: 'a'.repeat(40) }), 'a'.repeat(40));
  for (const value of [undefined, 'main', 'explorer/run-42', 'a'.repeat(41)]) {
    await assert.rejects(archiveReference({ embedded: true, sha: value }));
  }
  const read = async () => ({ jobs: [explore, { name: 'publish', conclusion: 'failure' }] });
  assert.equal(await completedExplore('jobs', true, read), explore);
  const timeout = async () => ({ jobs: [explore, { name: 'publish', conclusion: 'timed_out' }] });
  assert.equal(await completedExplore('jobs', true, timeout), explore);
  const run = { runId: 42, tag: 'app-v1.0.1', mode: 'audit', event: 'workflow_dispatch' };
  const report = { app: { versionName: '1.0.1' }, mode: 'audit', steps: [{ session: true }],
    session: { outcome: 'fail' } };
  assert.equal(releaseSessionVerdict(run, report, run.tag, '42')[0], 'fail');
  assert.equal(releaseSessionVerdict(run, report, run.tag, '43')[0], 'incomplete');
});

test('eventually consistent jobs settle and remain bounded', async () => {
  const waits = [];
  const sleep = async ms => waits.push(ms);
  const read = async () => ({ jobs: waits.length ? [explore, { name: 'publish', conclusion: 'success' }] : [explore] });
  assert.equal(await completedExplore('jobs', true, read, sleep), explore);
  assert.deepEqual(waits, [1000]);
  waits.length = 0;
  await assert.rejects(completedExplore('jobs', true, async () => ({ jobs: [explore] }), sleep), /did not settle/);
  assert.deepEqual(waits, [1000, 2000, 4000]);
  assert.equal(await completedExplore('jobs', false, async () => ({ jobs: [explore] })), explore);
});

test('the external verifier selects the triggering attempt after a later push', async () => {
  const first = { sha: 'a'.repeat(40), commit: { message: 'app-explorer run 42 attempt 1' } };
  const later = { sha: 'b'.repeat(40), commit: { message: 'app-explorer run 42 attempt 2' } };
  const input = { id: '42', attempt: '1', repo: 'owner/project', embedded: false };
  const history = async url => {
    assert.match(url, /commits[?]sha=explorer%2Frun-42&/);
    return [later, first];
  };
  const sleep = async () => {};
  assert.equal(await archiveReference(input, history), first.sha);
  assert.equal(await archiveReference({ ...input, attempt: '2' }, history), later.sha);
  await assert.rejects(archiveReference(input, async () => [later], sleep), /Missing published/);
  await assert.rejects(archiveReference(input, async () => [first, first], sleep), /Ambiguous/);
});

test('transient jobs failures share a bounded retry budget with delayed API responses', async () => {
  const waits = [];
  const sleep = async ms => waits.push(ms);
  const transient = Object.assign(Error('bad gateway'), { status: 502 });
  const read = async () => {
    if (!waits.length) throw transient;
    if (waits.length === 1) return { jobs: [explore] };
    return { jobs: [explore, { name: 'publish', conclusion: 'success' }] };
  };
  assert.equal(await completedExplore('jobs', true, read, sleep), explore);
  assert.deepEqual(waits, [1000, 2000]);
  waits.length = 0;
  await assert.rejects(completedExplore('jobs', true, async () => { throw transient; }, sleep), /gateway/);
  assert.deepEqual(waits, [1000, 2000, 4000]);
  waits.length = 0;
  await assert.rejects(completedExplore('jobs', true, async () => { throw Error('denied'); }, sleep), /denied/);
  assert.equal(waits.length, 0);
});

test('legacy archives require a single root commit and no subsequent attempt', async () => {
  const root = { sha: 'a'.repeat(40), parents: [], commit: { message: 'app-explorer run 42' } };
  const input = { id: '42', attempt: '1', repo: 'owner/project', embedded: false };
  const read = run_attempt => async url => url.endsWith('/actions/runs/42') ? { id: 42, run_attempt } : [root];
  const sleep = async () => {};
  assert.equal(await archiveReference(input, read(1)), root.sha);
  await assert.rejects(archiveReference(input, read(2), sleep), /Ambiguous legacy/);
  await assert.rejects(archiveReference({ ...input, attempt: '2' }, read(2), sleep), /Missing published/);
  await assert.rejects(archiveReference(input, async () => [root, root], sleep), /Missing published/);
});
