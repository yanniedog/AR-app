import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { financialPrequalificationBlockers, prequalificationJobsPassed, prequalificationPaths } from './financial-prequalification.mjs';

const [driver, savings] = Object.keys(prequalificationPaths);
const identity = { sha: 'a'.repeat(40), baseSha: 'b'.repeat(40), number: 5, repo: 'owner/repo', headRef: 'feature' };
const successful = name => ({ name, conclusion: 'success' });
function fixture(workflow) {
  const run = { head_branch: 'feature', head_sha: identity.sha, run_number: 2, id: 12, run_attempt: 2, event: 'pull_request',
    head_repository: { full_name: identity.repo }, repository: { full_name: identity.repo },
    pull_requests: [{ number: identity.number, head: { sha: identity.sha }, base: { sha: identity.baseSha } }],
    path: '.github/workflows/' + workflow, status: 'completed', conclusion: 'success' };
  const job = (name, ...steps) => ({ name, run_id: run.id, run_attempt: run.run_attempt, head_sha: identity.sha,
    status: 'completed', conclusion: 'success', steps: steps.map(successful) });
  const jobs = workflow === savings ? [
    job('candidate-apk', 'Build the candidate APK against the live publication'),
    ...['Savings', 'Savings-unpriced'].map(section => job(`savings-display (Savings, ${section})`,
      'Read each published Savings tier from its visible Android text', 'Save on-screen evidence')),
  ] : [
    job('Plan financial driver prequalification', 'Select the exact feature commits',
      'Freeze the public edition for the selected feature commits'),
    job('Build driver reference 721', 'Import the verified exact-source reference APK'),
    job('Prequalify tcu-balance-scope on Android', 'Run ReactiveCircus/android-emulator-runner@abc'),
  ];
  const listing = {total_count: 1, workflow_runs: [run]};
  const linked = [{number: identity.number, state:'open', base:{ref:'main'}, head:{sha:identity.sha}}];
  const read = path => {
    if (path === `commits/${identity.sha}/pulls?per_page=100`) return linked;
    if (path === `actions/workflows/${workflow}/runs?event=pull_request&head_sha=${identity.sha}&per_page=100`) return listing;
    assert.equal(path, 'actions/runs/12/attempts/2/jobs?per_page=100');
    return {total_count: jobs.length, jobs};
  };
  return {run, jobs, listing, linked, evaluate: (files = [{filename: '.github/workflows/' + workflow}]) =>
    financialPrequalificationBlockers(identity, files, files.length, read)};
}

test('applicability equals the two registered PR workflow path filters', () => {
  for (const [workflow, patterns] of Object.entries(prequalificationPaths)) {
    const yaml = readFileSync(new URL('../../.github/workflows/' + workflow, import.meta.url), 'utf8');
    const paths = yaml.split(/\r?\n    paths:\r?\n/)[1].split(/\r?\n(?=\S)/, 1)[0];
    assert.deepEqual(paths.split(/\r?\n/).map(line => line.trim().match(/^- '(.+)'$/)?.[1]), patterns);
  }
});
test('checks both sides of renames, skips unrelated paths, rejects truncated file lists', () => {
  const ignore = () => assert.fail('unexpected GitHub call');
  for (const path of ['docs/savings.md', 'mobile/tools/app-explorer/deposit/foo.py']) {
    assert.deepEqual(financialPrequalificationBlockers(identity, [{filename:path}], 1, ignore), []);
  }
  assert.equal(financialPrequalificationBlockers(identity, [], 1, ignore).length, 1);
  const f = fixture(savings);
  f.run.conclusion = 'failure';
  assert.equal(f.evaluate([{status:'renamed', filename:'other.py', previous_filename:'mobile/tools/app-explorer/deposit_new.py'}]).length, 1);
});
test('requires authenticated latest workflow, exact base, head, PR and completed job evidence', () => {
  for (const workflow of [driver, savings]) {
    assert.deepEqual(fixture(workflow).evaluate(), []);
    for (const change of [
      f => f.run.event = 'workflow_dispatch', f => f.run.head_repository.full_name = 'other/repo',
      f => f.run.pull_requests[0].number++, f => f.run.pull_requests[0].base.sha = identity.sha,
      f => f.run.pull_requests[0].head.sha = identity.baseSha, f => f.run.conclusion = 'failure',
      f => f.run.path = '.github/workflows/other.yml', f => f.listing.total_count++,
      f => { f.listing.total_count++; f.listing.workflow_runs.push({...f.run,run_number:3,status:'in_progress'}); },
      f => f.jobs[0].run_attempt--, f => f.jobs[0].run_id++, f => f.jobs[1].steps = [],
      f => f.jobs[2].conclusion = 'skipped',
    ]) {
      const f = fixture(workflow); change(f);
      assert.equal(f.evaluate().length, 1, change.toString());
    }
  }
});
test('an explicitly empty driver plan permits both matrix jobs to skip', () => {
  const f = fixture(driver);
  f.jobs[0].steps[1].conclusion = 'skipped';
  f.jobs[1].name = 'Build driver reference ${{ matrix.pr }}';
  f.jobs[2].name = 'Prequalify ${{ matrix.behavior }} on Android';
  f.jobs[1].conclusion = f.jobs[2].conclusion = 'skipped';
  assert.deepEqual(f.evaluate(), []);
  f.jobs[0].steps[0].conclusion = 'skipped';
  assert.equal(f.evaluate().length, 1);
});

test('a second open PR with the same SHA cannot inherit another PR receipt', () => {
  const f = fixture(savings);
  f.linked.push({...f.linked[0], number: 6});
  assert.equal(f.evaluate().length, 1);
});

test('an unlinked newer attempt does not hide an earlier exact PR/base/head success', () => {
  const f = fixture(savings);
  f.listing.total_count++;
  f.listing.workflow_runs.push({...f.run, run_number: 3, pull_requests: [], conclusion:'failure'});
  assert.deepEqual(f.evaluate(), []);
});

test('a newer exact-identity attempt must still match after job evidence is checked', () => {
  const f = fixture(savings);
  let workflowReads = 0;
  const read = path => {
    if (path === `commits/${identity.sha}/pulls?per_page=100`) return f.linked;
    if (path.startsWith('actions/workflows/')) {
      workflowReads += 1;
      if (workflowReads > 1) {
        f.listing.total_count = 1;
        f.listing.workflow_runs = [{
          ...f.run, run_number: 4, id: 99, run_attempt: 1, status: 'in_progress', conclusion: null,
        }];
      }
      return f.listing;
    }
    return {total_count: f.jobs.length, jobs: f.jobs};
  };
  assert.equal(financialPrequalificationBlockers(identity, [{filename: '.github/workflows/' + savings}], 1, read).length, 1);
});

test('GitHub can attach a still-pending protected review receipt to the same suite', () => {
  const f = fixture(driver);
  f.run.check_suite_id = 45;
  f.jobs.push({...f.jobs[0], id: 13, name:'review-settled', status:'in_progress', conclusion:null, steps:[]});
  const check = {id:13, head_sha:identity.sha, app:{id:15368}, check_suite:{id:45}, external_id:'review-settled-pr-5'};
  const read = path => { assert.equal(path, 'check-runs/13'); return check; };
  const evaluate = () => prequalificationJobsPassed(identity, driver, f.run, {total_count:f.jobs.length, jobs:f.jobs}, read);
  assert.equal(evaluate(), true);
  check.external_id = 'review-settled-pr-6';
  assert.equal(evaluate(), false);
});
