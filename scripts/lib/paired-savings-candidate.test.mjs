import assert from 'node:assert/strict';
import test from 'node:test';
import { savingsCandidateVerified } from './paired-savings-candidate.mjs';

const source = 'e'.repeat(40);
const base = 'b'.repeat(40);
const repo = 'owner/repo';
const path = '.github/workflows/savings-catalogue-candidate.yml';
function fixture() {
  const identity = { sha: source, baseSha: base, number: 5, repo };
  const run = {
    id: 11,
    run_number: 2,
    run_attempt: 1,
    status: 'completed',
    conclusion: 'success',
    path,
    event: 'pull_request',
    head_sha: source,
    repository: { full_name: repo },
    head_repository: { full_name: repo },
    pull_requests: [{ number: 5, head: { sha: source }, base: { sha: base } }],
  };
  const names = [
    'candidate-apk',
    'savings-display (Savings, Savings)',
    'savings-display (Savings, Savings-unpriced)',
  ];
  const jobs = names.map((name) => ({
    name,
    run_id: 11,
    run_attempt: 1,
    head_sha: source,
    status: 'completed',
    conclusion: 'success',
    steps: [
      {
        name:
          name === 'candidate-apk'
            ? 'Build the candidate APK against the live publication'
            : 'Read each published Savings tier from its visible Android text',
        conclusion: 'success',
      },
      {
        name:
          name === 'candidate-apk'
            ? 'Run actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9'
            : 'Save on-screen evidence',
        conclusion: 'success',
        started_at: '2026-12-03T10:09:01Z',
        completed_at: '2026-12-03T10:09:05Z',
      },
    ],
  }));
  const assets = ['explorer-apk-', 'savings-display-Savings-', 'savings-display-Savings-unpriced-'].map(
    (prefix, index) => ({
      name: prefix + source,
      expired: false,
      created_at: '2026-12-03T10:09:04Z',
      id: index + 1,
      size_in_bytes: 100,
      workflow_run: { id: 11, head_sha: source },
      digest: 'sha256:' + 'f'.repeat(64),
    }),
  );
  const recipe = { sha: 'ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f' };
  const read = (key) => {
    if (key === 'contents/' + path + '?ref=' + source) return recipe;
    if (
      key ===
      'actions/workflows/savings-catalogue-candidate.yml/runs?event=pull_request&head_sha=' +
        source +
        '&per_page=100'
    )
      return { total_count: 1, workflow_runs: [run] };
    if (key === 'actions/runs/11/attempts/1/jobs?per_page=100') return { total_count: jobs.length, jobs };
    if (key === 'actions/runs/11/artifacts?per_page=100')
      return { total_count: assets.length, artifacts: assets };
    return null;
  };
  return { run, jobs, assets, recipe, evaluate: (website = false) => savingsCandidateVerified(identity, read, website) };
}
test('requires both independently attributed non-skipped candidate census jobs and their actual APK and evidence', () => {
  assert.equal(fixture().evaluate(), true);
  for (const alter of [
    (f) => (f.run.pull_requests[0].base.sha = source),
    (f) => (f.run.head_repository.full_name = 'other/repo'),
    (f) => (f.recipe.sha = source),
    (f) => (f.jobs[1].conclusion = 'skipped'),
    (f) => f.jobs.pop(),
    (f) => (f.jobs[1].steps[0].conclusion = 'skipped'),
    (f) => (f.jobs[2].name = f.jobs[1].name),
    (f) => delete f.assets[0].expired,
    (f) => (f.jobs[0].run_attempt = 2),
    (f) => (f.assets[1].created_at = '2026-12-03T10:00:00Z'),
    (f) => (f.jobs[0].steps[0].conclusion = 'skipped'),
    (f) => (f.assets[0].expired = true),
    (f) => f.assets.pop(),
    (f) => (f.assets[0].digest = 'unverified'),
  ]) {
    const f = fixture();
    alter(f);
    assert.equal(f.evaluate(), false);
  }
});

import { savingsCatalogueFiles } from './paired-savings-catalogue-scope.mjs';
test('catalogue enrollment rejects unrelated files, altered capture recipes and changes to the shared real-use journey', () => {
  const base = ['mobile/src/data/depositCatalogue.ts', 'mobile/app/catalogue.tsx'].map((filename) => ({
    filename,
  }));
  const capture = {
    filename: '.github/workflows/savings-catalogue-candidate.yml',
    sha: 'ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f',
  };
  const session = { filename: 'mobile/tools/app-explorer/scripts/session.json' };
  const name = 'switch to savings and see a priced account';
  const change = (before, after) => ({
    ...session,
    patch: '@@ -1 +1 @@\n-' + JSON.stringify(before) + '\n+' + JSON.stringify(after),
  });
  const step = { name, tap: 'Savings' };
  assert.equal(savingsCatalogueFiles([...base, capture, change(step, { ...step, shot: 'savings' })]), true);
  for (const extra of [
    { filename: 'mobile/app/market.tsx' },
    { ...capture, sha: 'f'.repeat(40) },
    change(step, { name, shot: 'savings' }),
    change(step, { name, tap: 'other', shot: 'savings' }),
    change({ name: 'other' }, { name: 'other', shot: 'other' }),
  ])
    assert.equal(savingsCatalogueFiles([...base, extra]), false);
});

test('website evidence requires the four unique modes, retained APK and successful cross-mode reduction', () => {
  const make = () => {
    const f = fixture();
    f.recipe.sha = '567e5f69fb993d361013ddcb545030e00d134c74';
    const [build,price,unpriced] = f.jobs;
    const roles = [
      ['Savings','Savings, Savings, off',price],['Savings-unpriced','Savings, Savings-unpriced, off',unpriced],
      ['Savings-website','Savings, Savings-website, on',price],['Savings-unpriced-website','Savings, Savings-unpriced-website, on',unpriced],
    ];
    const aggregate = {...price,name:'compare-website-populations',steps:[
      {...price.steps[0],name:'Compare every observed product, tier and label across filter settings'},build.steps[1]]};
    f.jobs.splice(1,2,...roles.map(([,name,job]) => ({...job,name:'savings-display (' + name + ')'})),aggregate);
    f.assets.splice(1,2,...roles.map(([name],i) => ({...f.assets[0],id:i+2,name:'savings-display-' + name + '-' + source})),
      {...f.assets[0],id:6,name:'lender-website-comparison-1'});
    return f;
  };
  assert.ok(make().evaluate(true));
  for (const mutate of [
    f => f.jobs.pop(), f => {f.jobs[3].conclusion='skipped';},
    f => {f.jobs[3].name=f.jobs[1].name;}, f => {f.jobs[5].steps=[];},
    f => {f.assets[5].name='lender-website-comparison-2';},
    f => {f.assets[3].expired=true;}, f => {f.assets[1].created_at='2000-01-01T00:00:00Z';},
  ]) {const f=make(); mutate(f); assert.equal(f.evaluate(true),false);}
});
