const recipe = 'ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f';
const workflow = 'savings-catalogue-candidate.yml';
const positive = (value) => Number.isSafeInteger(value) && value > 0;
const complete = (list, field) => Array.isArray(list?.[field]) && list.total_count === list[field].length;

export function latestPullRequestWorkflow({ sha, baseSha, repo, number, headRef }, workflow, read) {
  const path = '.github/workflows/' + workflow;
  const listing = read(
    'actions/workflows/' + workflow + '/runs?event=pull_request&head_sha=' + sha + '&per_page=100',
  );
  if (!complete(listing, 'workflow_runs')) return null;
  const runs = listing.workflow_runs.filter(
    (r) =>
      r.head_sha === sha &&
      r.event === 'pull_request' &&
      r.path === path &&
      r.head_repository?.full_name === repo &&
      r.repository?.full_name === repo &&
      (!headRef || r.head_branch === headRef) &&
      r.pull_requests?.some(pr => pr.number === number && pr.head?.sha === sha && pr.base?.sha === baseSha),
  );
  // Exact PR/base/head identity is required before picking the latest run so a
  // newer attempt for another base cannot hide a still-valid qualification.
  return runs.reduce((prior, next) => !prior || next.run_number > prior.run_number ? next : prior, null);
}

export function savingsCandidateVerified(identity, read) {
  const { sha } = identity;
  const path = '.github/workflows/' + workflow;
  const file = read('contents/' + path + '?ref=' + sha);
  if (file?.sha !== recipe) return false;
  const run = latestPullRequestWorkflow(identity, workflow, read);
  if (
    !run ||
    !positive(run.id) ||
    !positive(run.run_attempt) ||
    run.status !== 'completed' ||
    run.conclusion !== 'success'
  )
    return false;
  const jobs = read('actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/jobs?per_page=100');
  if (
    !complete(jobs, 'jobs') ||
    jobs.jobs.length !== 3 ||
    jobs.jobs.some(
      (job) =>
        job.run_id !== run.id ||
        job.run_attempt !== run.run_attempt ||
        job.head_sha !== sha ||
        job.status !== 'completed' ||
        job.conclusion !== 'success',
    )
  )
    return false;
  const build = jobs.jobs.filter(
    (j) =>
      j.name === 'candidate-apk' &&
      j.steps?.some(
        (s) =>
          s.name === 'Build the candidate APK against the live publication' && s.conclusion === 'success',
      ),
  );
  const measures = jobs.jobs.filter(
    (j) =>
      j.name.startsWith('savings-display (') &&
      j.steps?.some(
        (s) =>
          s.name === 'Read each published Savings tier from its visible Android text' &&
          s.conclusion === 'success',
      ) &&
      j.steps?.some((s) => s.name === 'Save on-screen evidence' && s.conclusion === 'success'),
  );
  if (
    build.length !== 1 ||
    measures.length !== 2 ||
    !measures.some((j) => j.name === 'savings-display (Savings, Savings)') ||
    !measures.some((j) => j.name === 'savings-display (Savings, Savings-unpriced)')
  )
    return false;
  const artifacts = read('actions/runs/' + run.id + '/artifacts?per_page=100');
  if (!complete(artifacts, 'artifacts')) return false;
  // The feature workflow's archive names use only the SHA. Bind each archive
  // to its own successful upload step in this exact attempt.
  const uploads = [
    ['explorer-apk-', build[0], 'Run actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9'],
    ...['Savings', 'Savings-unpriced'].map((section) => [
      'savings-display-' + section + '-',
      measures.find((j) => j.name === 'savings-display (Savings, ' + section + ')'),
      'Save on-screen evidence',
    ]),
  ];
  return uploads.every(([prefix, job, stepName]) => {
    const matches = artifacts.artifacts.filter((a) => a.name === prefix + sha);
    const item = matches.length === 1 && matches[0];
    const steps = job.steps.filter((s) => s.name === stepName && s.conclusion === 'success');
    const step = steps.length === 1 && steps[0];
    const stamp = Math.floor(Date.parse(item?.created_at) / 1000);
    return Boolean(
      item &&
        step &&
        item.expired === false &&
        positive(item.id) &&
        positive(item.size_in_bytes) &&
        item.workflow_run?.id === run.id &&
        item.workflow_run?.head_sha === sha &&
        /^sha256:[a-f0-9]{64}$/.test(item.digest) &&
        Math.floor(Date.parse(step.started_at) / 1000) <= stamp &&
        stamp <= Math.floor(Date.parse(step.completed_at) / 1000),
    );
  });
}
