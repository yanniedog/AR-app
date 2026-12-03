const fullCatalogue = [
  ['Savings', 'Savings, Savings'],
  ['Savings-unpriced', 'Savings, Savings-unpriced'],
];
const websiteCatalogue = [
  ['Savings', 'Savings, Savings, off'],
  ['Savings-unpriced', 'Savings, Savings-unpriced, off'],
  ['Savings-website', 'Savings, Savings-website, on'],
  ['Savings-unpriced-website', 'Savings, Savings-unpriced-website, on'],
];
const workflow = 'savings-catalogue-candidate.yml';
const positive = (value) => Number.isSafeInteger(value) && value > 0;
const complete = (list, field) => Array.isArray(list?.[field]) && list.total_count === list[field].length;

export function savingsCandidateVerified(identity, read, website = false) {
  const sections = website ? websiteCatalogue : fullCatalogue;
  const recipe = website ? '567e5f69fb993d361013ddcb545030e00d134c74' : 'ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f';
  const { sha, baseSha, repo, number } = identity;
  const path = '.github/workflows/' + workflow;
  const file = read('contents/' + path + '?ref=' + sha);
  if (file?.sha !== recipe) return false;
  const listing = read(
    'actions/workflows/' + workflow + '/runs?event=pull_request&head_sha=' + sha + '&per_page=100',
  );
  if (!complete(listing, 'workflow_runs')) return false;
  const runs = listing.workflow_runs.filter(
    (r) =>
      r.head_sha === sha &&
      r.event === 'pull_request' &&
      r.path === path &&
      r.head_repository?.full_name === repo &&
      r.repository?.full_name === repo &&
      r.pull_requests?.some((pr) => pr.number === number && pr.head?.sha === sha && pr.base?.sha === baseSha),
  );
  const run = runs.reduce((latest, next) => !latest || next.run_number > latest.run_number ? next : latest, null);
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
    jobs.jobs.length !== sections.length + (website ? 2 : 1) ||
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
    measures.length !== sections.length ||
    !sections.every(([, label]) => measures.some(job => job.name === 'savings-display (' + label + ')'))
  )
    return false;
  const artifacts = read('actions/runs/' + run.id + '/artifacts?per_page=100');
  if (!complete(artifacts, 'artifacts')) return false;
  // The feature workflow's archive names use only the SHA. Bind each archive
  // to its own successful upload step in this exact attempt.
  const uploads = [
    ['explorer-apk-', build[0], 'Run actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9'],
    ...sections.map(([section, label]) => [
      'savings-display-' + section + '-',
      measures.find((j) => j.name === 'savings-display (' + label + ')'),
      'Save on-screen evidence',
    ]),
  ];
  if (website) {
    const compare = jobs.jobs.find(job => job.name === 'compare-website-populations' && job.steps?.some(step =>
      step.name === 'Compare every observed product, tier and label across filter settings' && step.conclusion === 'success'));
    if (!compare) return false;
    uploads.push(['lender-website-comparison-',compare,
      'Run actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9',String(run.run_attempt)]);
  }
  return uploads.every(([prefix, job, stepName, suffix = sha]) => {
    const matches = artifacts.artifacts.filter((a) => a.name === prefix + suffix);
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
