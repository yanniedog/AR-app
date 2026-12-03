/** The dispatch runs on main, so its trusted job is not a check attached to the candidate SHA. */
import { savingsCandidateVerified } from './paired-savings-candidate.mjs';
const HEX = /^[0-9a-f]{64}$/;
const WORKFLOW = 'paired-financial-evidence.yml';
const workflowPath = '.github/workflows/' + WORKFLOW;
const safeCount = value => Number.isSafeInteger(value) && value >= 0;
const positive = value => safeCount(value) && value > 0;
const boundDigest = value => typeof value === 'string' && HEX.test(value);

export function validComparison(report, identity, scope, run) {
  if (!report || report.schemaVersion !== 1 || report.result !== 'matched' ||
      report.repository !== identity.repo || report.prNumber !== identity.number ||
      report.baseSha !== identity.baseSha || report.headSha !== identity.sha ||
      report.baseSha === report.headSha || report.workflowSha !== identity.baseSha ||
      report.runId !== run.id || report.runAttempt !== run.run_attempt ||
      report.scopeSha256 !== scope.scopeSha256 || !boundDigest(report.snapshotSha256)) return false;
  const edition = report.edition;
  if (!/^app-payload-\d{4}-\d{2}-\d{2}-r\d{6}$/.test(edition?.tag ?? '') ||
      !['manifestSha256', 'coreSha256', 'detailsSha256'].every(key => boundDigest(edition[key]))) return false;
  const { base, candidate } = report;
  if (base?.sourceSha !== identity.baseSha || candidate?.sourceSha !== identity.sha) return false;
  for (const side of [base, candidate]) {
    if (!['apkSha256', 'displaySha256', 'findingsSha256', 'coverageSha256', 'denominatorsSha256']
      .every(key => boundDigest(side[key])) || !positive(side.denominatorCount) ||
      !positive(side.observationCount) || !safeCount(side.findingCount)) return false;
  }
  if (!['displaySha256', 'coverageSha256', 'denominatorsSha256', 'findingsSha256', 'denominatorCount', 'observationCount',
    'findingCount'].every(key => base[key] === candidate[key])) return false;
  const proofs = report.changedBehavior;
  if (!Array.isArray(proofs) || proofs.length !== scope.behaviors.length ||
      !proofs.every(proof => proof?.status === 'passed' && boundDigest(proof.evidenceSha256))) return false;
  return scope.behaviors.every(id => proofs.filter(proof => proof.id === id).length === 1);
}

function candidateBuildVerified(source, identity, run, read) {
  if (!source || ![source.runId, source.runAttempt, source.artifactId].every(positive) ||
      run.id === source.runId || !/^sha256:[0-9a-f]{64}$/.test(source.artifactDigest)) return false;
  const path = '.github/workflows/paired-financial-candidate.yml';
  const { repo, number, sha, baseSha } = identity;
  const build = read('actions/runs/' + source.runId);
  if (build?.id !== source.runId || build.run_attempt !== source.runAttempt || build.event !== 'pull_request' ||
      build.path !== path || build.status !== 'completed' || build.conclusion !== 'success' ||
      build.head_sha !== sha || build.repository?.full_name !== repo || build.head_repository?.full_name !== repo ||
      !build.pull_requests?.some(pr => pr.number === number && pr.head?.sha === sha && pr.base?.sha === baseSha)) return false;
  const workflow = ref => read('contents/' + path + '?ref=' + ref);
  const protectedBlob = workflow(baseSha)?.sha;
  if (!/^[0-9a-f]{40}$/.test(protectedBlob ?? '') || workflow(sha)?.sha !== protectedBlob) return false;
  const jobs = read(`actions/runs/${build.id}/attempts/${source.runAttempt}/jobs?per_page=100`);
  if (!Array.isArray(jobs?.jobs) || jobs.total_count !== jobs.jobs.length) return false;
  const matches = jobs.jobs.filter(job => job.name === 'paired-financial-candidate-build');
  const job = matches.length === 1 && matches[0];
  if (!job || job.run_id !== build.id || job.run_attempt !== source.runAttempt || job.head_sha !== sha ||
      job.status !== 'completed' || job.conclusion !== 'success' || !job.steps?.some(step =>
        step.name === 'Build an APK from the requested exact commit' && step.conclusion === 'success')) return false;
  const asset = read('actions/artifacts/' + source.artifactId);
  return asset?.id === source.artifactId && asset.name === 'paired-apk-candidate-' + source.runAttempt &&
    asset.expired === false && positive(asset.size_in_bytes) && asset.workflow_run?.id === build.id &&
    asset.workflow_run.head_sha === sha && asset.digest === source.artifactDigest;
}

export function pairedMeasurement(identity, scope, read, download) {
  const { repo, number, sha, baseSha } = identity;
  if (!scope || !/^[0-9a-f]{40}$/.test(baseSha ?? '') || !/^[0-9a-f]{40}$/.test(sha) || sha === baseSha)
    return { reason: 'missing exact base and candidate scope' };
  const ancestry = read('compare/' + baseSha + '...' + sha + '?per_page=1');
  if (ancestry?.status !== 'ahead' || ancestry.behind_by !== 0 ||
      ancestry.base_commit?.sha !== baseSha || ancestry.merge_base_commit?.sha !== baseSha)
    return { reason: 'candidate does not include the exact protected base' };
  const title = `paired-financial pr-${number} ${baseSha} ${sha}`;
  const query = 'actions/workflows/' + WORKFLOW + '/runs?branch=main&event=workflow_dispatch&head_sha=' + baseSha + '&per_page=100';
  const listing = read(query);
  if (!Array.isArray(listing?.workflow_runs) || !safeCount(listing.total_count) ||
      listing.workflow_runs.length !== listing.total_count) return { reason: 'incomplete protected dispatch listing' };
  const runs = listing.workflow_runs.filter(run => run.display_title === title);
  if (!runs.length) return { needsDispatch: true };
  const latest = runs.sort((a, b) => b.run_number - a.run_number)[0];
  if (!positive(latest.id) || !positive(latest.run_number)) return { reason: 'invalid dispatch identity' };
  const pending = reason => ({ runId: latest.id, reason });
  const run = read('actions/runs/' + latest.id);
  if (run?.id !== latest.id || run.run_number !== latest.run_number || run.display_title !== title ||
      run.path !== workflowPath || run.status !== 'completed' || run.conclusion !== 'success' ||
      run.event !== 'workflow_dispatch' || run.head_branch !== 'main' || run.head_sha !== baseSha ||
      run.repository?.full_name !== repo || run.head_repository?.full_name !== repo || !positive(run.run_attempt)) return pending('latest protected dispatch is not a successful exact-base run');
  const jobs = read(`actions/runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`);
  if (jobs?.total_count !== jobs?.jobs?.length || !Array.isArray(jobs?.jobs)) return pending('incomplete comparison job listing');
  const matches = jobs.jobs.filter(job => job.name === 'financial-evidence-comparison');
  const job = matches.length === 1 && matches[0];
  if (!job || job.run_id !== run.id || job.run_attempt !== run.run_attempt || job.head_sha !== baseSha ||
      job.status !== 'completed' || job.conclusion !== 'success' || !job.steps?.some(step =>
        step.name === 'Replay the same saved bank observations and compare exact financial identities' &&
        step.conclusion === 'success')) return pending('protected comparison step incomplete');
  const name = `paired-financial-${baseSha}-${sha}`;
  const artifacts = read(`actions/runs/${run.id}/artifacts?per_page=100`);
  if (!Array.isArray(artifacts?.artifacts) || artifacts.total_count !== artifacts.artifacts.length) return pending('incomplete artifact listing');
  function retained(name) {
    const matches = artifacts.artifacts.filter(a => a.name === name);
    const item = matches.length === 1 && matches[0];
    return item && item.expired === false && positive(item.id) && positive(item.size_in_bytes) &&
      item.workflow_run?.id === run.id && item.workflow_run.head_sha === baseSha &&
      /^sha256:[0-9a-f]{64}$/.test(item.digest) ? item : null;
  }
  const artifact = retained(name);
  const attempt = run.run_attempt;
  const frozen = retained('paired-frozen-financial-evidence-' + attempt);
  if (!artifact || artifact.size_in_bytes > 64 * 1024 ** 2 || !frozen ||
      !['paired-inputs', 'paired-apk-base', 'paired-apk-candidate', 'paired-native-base', 'paired-native-candidate']
        .every(prefix => retained(prefix + '-' + attempt))) return pending('native, frozen or build evidence missing or expired');
  const report = download(artifact.id, artifact.digest, 'paired');
  if (scope.behaviors.includes('savings-publication-catalogue')) {
    if (!['Savings', 'Savings-unpriced', 'Savings-selected'].every(section =>
      retained('paired-savings-census-' + section + '-' + attempt)) || !savingsCandidateVerified(identity, read))
      return pending('verified candidate workflow and all protected native Savings census artifacts required');
  }
  if (scope.behaviors.includes('lender-website-availability')) {
    const roles = ['Savings-website-on','Savings-website-off','Savings-unpriced-website-on','Savings-unpriced-website-off'];
    if (!roles.every(role => retained('paired-savings-census-' + role + '-' + attempt)) ||
        !savingsCandidateVerified(identity, read, true))
      return pending('all four retained protected Android website roles and candidate comparison required');
  }
  return validComparison(report, identity, scope, run) && candidateBuildVerified(report.candidateBuild, identity, run, read) ?
    { report, runId: run.id, artifactId: artifact.id, frozenArtifactId: frozen.id } : pending('receipt does not prove identical financial evidence and all changed behaviors');
}
