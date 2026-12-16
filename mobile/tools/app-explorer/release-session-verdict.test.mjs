import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { archiveReference, completedExplore, releaseSessionVerdict } from './release-session-verdict.mjs';

const explore = { name: 'explore', conclusion: 'success' };

test('a successful push still requires a verdict after an issue delivery failure', async () => {
  const workflow = readFileSync(new URL('../../../.github/workflows/app-explorer.yml', import.meta.url), 'utf8');
  assert.ok(workflow.indexOf('echo "sha=$(git rev-parse HEAD)"') > workflow.indexOf('git push -q "$remote" "HEAD:refs/heads/$branch"'));
  assert.match(workflow, /needs[.]publish[.]outputs[.]archive_sha != ''/);
  assert.equal(archiveReference(true, 'a'.repeat(40), '42'), 'a'.repeat(40));
  for (const value of [undefined, 'main', 'explorer/run-42', 'a'.repeat(41)]) {
    assert.throws(() => archiveReference(true, value, '42'));
  }
  const read = async () => ({ jobs: [explore, { name: 'publish', conclusion: 'failure' }] });
  assert.equal(await completedExplore('jobs', true, read), explore);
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
