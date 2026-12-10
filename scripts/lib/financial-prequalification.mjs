import { latestPullRequestWorkflow } from './paired-savings-candidate.mjs';

const driver = 'financial-driver-prequalification.yml';
const savings = 'savings-catalogue-candidate.yml';

// Keep these in lockstep with the pull_request path filters. The regression test
// reads their workflow definitions, including any new or removed path patterns.
export const prequalificationPaths = {
  [driver]: [
    '.github/workflows/financial-driver-prequalification.yml',
    'scripts/lib/paired-tcu-scope.mjs',
    'scripts/lib/paired-financial-plan.mjs',
    'scripts/lib/paired-financial-scope.mjs',
    'scripts/lib/financial-prequalification.mjs',
    'scripts/lib/paired-savings-candidate.mjs',
    'mobile/tools/paired-financial/**',
  ],
  [savings]: [
    '.github/workflows/savings-catalogue-candidate.yml',
    'mobile/app/catalogue.tsx',
    'mobile/app/product/**',
    'mobile/src/lib/uiCopy.ts',
    'mobile/src/data/depositCatalogue.ts',
    'mobile/src/data/detailsCatalogue.ts',
    'mobile/src/components/rates/RatesWorkspace.tsx',
    'mobile/tools/app-explorer/savings_display.py',
    'mobile/tools/app-explorer/rate_sources.py',
    'mobile/tools/app-explorer/tcu_disclosures.py',
    'mobile/tools/app-explorer/cdr_rate_terms.py',
    'mobile/tools/app-explorer/deposit*.py',
    'mobile/tools/app-explorer/deposit-candidate-census.sh',
    'mobile/tools/app-explorer/test_savings_display.py',
  ],
};

function matches(path, pattern) {
  if (pattern.endsWith('/**')) return path.startsWith(pattern.slice(0, -2));
  const star = pattern.indexOf('*');
  if (star === -1) return path === pattern;
  const prefix = pattern.slice(0, star);
  const suffix = pattern.slice(star + 1);
  return path.startsWith(prefix) && path.endsWith(suffix) &&
    !path.slice(prefix.length, path.length - suffix.length).includes('/');
}

function step(job, name, conclusion = 'success') {
  return job?.steps?.some(item => item.name === name && item.conclusion === conclusion);
}

function savingsPassed(jobs) {
  const build = jobs.find(job => job.name === 'candidate-apk');
  return jobs.length === 3 && jobs.every(job => job.conclusion === 'success') &&
    step(build, 'Build the candidate APK against the live publication') &&
    ['Savings', 'Savings-unpriced'].every(section => {
      const job = jobs.find(job => job.name === `savings-display (Savings, ${section})`);
      return step(job, 'Read each published Savings tier from its visible Android text') &&
        step(job, 'Save on-screen evidence');
    });
}

function driverPassed(jobs) {
  const plan = jobs.find(job => job.name === 'Plan financial driver prequalification' || job.name === 'inputs');
  const legacy = plan?.name === 'inputs' && step(plan, 'Select the exact feature commits and freeze the public edition once');
  if (plan?.conclusion !== 'success' || !(legacy || step(plan, 'Select the exact feature commits'))) return false;
  const freeze = 'Freeze the public edition for the selected feature commits';
  const downstream = jobs.filter(job => job !== plan);
  if (step(plan, freeze, 'skipped') || (legacy && downstream.every(job => job.conclusion === 'skipped'))) {
    return downstream.length === 2 && downstream.every(job => job.conclusion === 'skipped') &&
      downstream.some(job => job.name === 'Build driver reference ${{ matrix.pr }}') &&
      downstream.some(job => job.name === 'Prequalify ${{ matrix.behavior }} on Android');
  }
  const builds = downstream.filter(job => /^Build driver reference [1-9]\d*$/.test(job.name));
  const measures = downstream.filter(job => /^Prequalify [\w-]+ on Android$/.test(job.name));
  if (new Set(downstream.map(job => job.name)).size !== downstream.length) return false;
  return (legacy || step(plan, freeze)) && builds.length > 0 && builds.length === measures.length &&
    downstream.length === builds.length + measures.length && downstream.every(job => job.conclusion === 'success') &&
    builds.every(job => step(job, 'Build exact live-data reference APK') || step(job, 'Import the verified exact-source reference APK')) &&
    measures.every(job => job.steps?.some(item => item.name.startsWith('Run ReactiveCircus/android-emulator-runner@') && item.conclusion === 'success'));
}

export function prequalificationJobsPassed(identity, workflow, run, result, read) {
  if (!Array.isArray(result?.jobs) || result.jobs.length !== result.total_count) return false;
  const jobs = [];
  for (const job of result.jobs) {
    if (job.run_id !== run.id || job.run_attempt !== run.run_attempt || job.head_sha !== identity.sha) return false;
    // GitHub can attach our own custom check to this Actions suite and include it
    // in /jobs. Waiting for that receipt here would make it depend on itself.
    if (job.name === 'review-settled' && Number.isSafeInteger(job.id)) {
      const check = read(`check-runs/${job.id}`);
      if (check?.id === job.id && check.head_sha === identity.sha && check.app?.id === 15368 &&
          run.check_suite_id && check.check_suite?.id === run.check_suite_id &&
          check.external_id === `review-settled-pr-${identity.number}`) continue;
    }
    if (job.status !== 'completed') return false;
    jobs.push(job);
  }
  return workflow === driver ? driverPassed(jobs) : workflow === savings && savingsPassed(jobs);
}

export function financialPrequalificationBlockers(identity, files, changedCount, read) {
  if (!Array.isArray(files) || !Number.isInteger(changedCount) || changedCount !== files.length ||
      files.some(file => typeof file?.filename !== 'string' || (file.status === 'renamed' && typeof file.previous_filename !== 'string'))) {
    return ['Incomplete PR diff for financial prequalification'];
  }
  const paths = files.flatMap(file => [file.filename, ...(file.previous_filename ? [file.previous_filename] : [])]);
  const applicable = Object.entries(prequalificationPaths)
    .filter(([, patterns]) => paths.some(path => patterns.some(pattern => matches(path, pattern))));
  if (!applicable.length) return [];
  // A protected status is attached to a SHA. One PR cannot certify another
  // simultaneously open PR from a different branch pointing at that SHA.
  const linked = read(`commits/${identity.sha}/pulls?per_page=100`);
  if (!Array.isArray(linked) || linked.length >= 100) return ['Incomplete PR head associations'];
  const open = linked.filter(pr => pr.state === 'open' && pr.base?.ref === 'main' && pr.head?.sha === identity.sha);
  if (open.length !== 1 || open[0].number !== identity.number) {
    return ['Ambiguous PR head for financial prequalification'];
  }
  const blockers = [];
  for (const [workflow] of applicable) {
    const run = latestPullRequestWorkflow(identity, workflow, read);
    if (!run || !Number.isSafeInteger(run.id) || run.id <= 0 || !Number.isSafeInteger(run.run_attempt) ||
        run.run_attempt <= 0 || run.status !== 'completed' || run.conclusion !== 'success') {
      blockers.push(`${workflow}: ${run?.conclusion || run?.status || 'missing exact PR/base/head run'}`);
      continue;
    }
    const result = read(`actions/runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`);
    if (!prequalificationJobsPassed(identity, workflow, run, result, read)) {
      blockers.push(`${workflow}: incomplete prequalification jobs in run ${run.id} attempt ${run.run_attempt}`);
      continue;
    }
    // A newer applicable attempt can start after the job list is read. Re-bind
    // to the live latest exact PR/base/head run before accepting success.
    const confirmed = latestPullRequestWorkflow(identity, workflow, read);
    if (!confirmed || confirmed.id !== run.id || confirmed.run_attempt !== run.run_attempt ||
        confirmed.status !== 'completed' || confirmed.conclusion !== 'success') {
      blockers.push(`${workflow}: latest exact PR/base/head run changed during verification`);
    }
  }
  return blockers;
}
