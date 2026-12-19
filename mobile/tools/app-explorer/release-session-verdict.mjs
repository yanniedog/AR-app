// Independent read-only verdict after App Explorer has published its evidence.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function releaseSessionVerdict(run, report, currentTag, runId) {
  if (String(run?.runId) !== String(runId)) return ['incomplete', 'Archived run identity differs'];
  if (run.event === 'pull_request') return ['diagnostic', 'PR self-test against an existing release'];
  if (!['session', 'audit', 'full'].includes(run.mode)) return ['diagnostic', 'Run did not request a real-use session'];
  if (!/^app-v\d+(?:\.\d+){2}$/.test(currentTag || '')) return ['incomplete', 'Current APK release could not be identified'];
  if (run.tag !== currentTag) return ['diagnostic', 'Archived run targets a different release'];
  if (run.tag !== 'app-v' + report?.app?.versionName || report.mode !== run.mode) {
    return ['incomplete', 'APK version or session mode differs from the archived run'];
  }
  if (!report.steps?.some(step => step.session)) return ['incomplete', 'Session steps missing'];
  const outcome = report.session?.outcome;
  if (!['pass', 'attention', 'fail'].includes(outcome)) return ['incomplete', 'Session verdict missing'];
  const failures = (report.session.findings || []).filter(finding => finding.severity === 'fail').length;
  return [outcome === 'fail' || failures ? 'fail' : outcome, run.tag + ' · ' + failures + ' broken session findings'];
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw Object.assign(Error('Public evidence returned HTTP ' + response.status), { status: response.status });
  const text = await response.text();
  if (text.length > 8_000_000) throw Error('Public report exceeds evidence size limit');
  return JSON.parse(text);
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

function retryable(error) {
  return [408, 429, 500, 502, 503, 504].includes(error?.status)
    || ['AbortError', 'TimeoutError'].includes(error?.name)
    || (error instanceof TypeError && error.cause != null);
}

async function eventually(lookup, missing, sleep) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const value = await lookup();
      if (value) return value;
    } catch (error) {
      if (!retryable(error) || attempt === 3) throw error;
    }
    if (attempt < 3) await sleep(1000 * 2 ** attempt);
  }
  throw Error(missing);
}

function verifiedSha(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{40}$/.test(value)) throw Error('Missing immutable App Explorer archive');
  return value;
}

export async function archiveReference({ embedded, sha, repo, id, attempt }, read = fetchJson, sleep = pause) {
  if (embedded) return verifiedSha(sha);
  // The results branch is reused by reruns. Select the pushed commit for
  // this attempt before reading either JSON file, even if a later push won.
  const branch = encodeURIComponent('explorer/run-' + id);
  const url = 'https://api.github.com/repos/' + repo + '/commits?sha=' + branch + '&per_page=100';
  const message = 'app-explorer run ' + id + ' attempt ' + attempt;
  return eventually(async () => {
    const history = await read(url);
    const matches = history.filter(entry => entry.commit?.message === message);
    if (matches.length > 1) throw Error('Ambiguous App Explorer archive');
    if (matches.length) return verifiedSha(matches[0].sha);
    // Legacy archives lack an attempt in their commit message. Check the
    // latest attempt after taking the SHA, so a concurrent rerun cannot be
    // attributed to attempt one even if the old branch had been pruned.
    if (attempt === '1' && history.length === 1 && history[0].parents?.length === 0
        && history[0].commit?.message === 'app-explorer run ' + id) {
      const latest = await read('https://api.github.com/repos/' + repo + '/actions/runs/' + id);
      if (String(latest.id) === id && latest.run_attempt === 1) return verifiedSha(history[0].sha);
      throw Error('Ambiguous legacy App Explorer attempt');
    }
    return null;
  }, 'Missing published archive for this run attempt', sleep);
}

export async function completedExplore(url, embedded, read = fetchJson, sleep = pause) {
  // The push receipt is independent of subsequent issue, summary and pruning
  // operations. A runner can time out after it already pushed usable evidence.
  return eventually(async () => {
    const jobs = await read(url);
    const explore = jobs.jobs?.find(job => job.name === 'explore');
    const publish = jobs.jobs?.find(job => job.name === 'publish');
    const settled = ['success', 'failure', 'timed_out'].includes(publish?.conclusion);
    return explore?.conclusion && (!embedded || settled) ? explore : null;
  }, 'App Explorer jobs did not settle for this attempt', sleep);
}

async function main() {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
  // A bot-dispatched Explorer can publish a report without triggering a
  // downstream workflow_run. Its read-only verdict job follows publication.
  const embedded = process.env.EXPLORER_PUBLISHED_RUN === 'true';
  const id = embedded ? process.env.GITHUB_RUN_ID : String(event.workflow_run?.id || event.inputs?.explorer_run || '');
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo !== 'yanniedog/AR-app' || !/^\d+$/.test(id)) throw Error('Missing App Explorer run identity');
  // A later rerun may already have changed the run's status and attempt.
  const trigger = embedded ? process.env.GITHUB_RUN_ATTEMPT : event.workflow_run?.run_attempt;
  if ((embedded || event.workflow_run) && !/^[1-9][0-9]*$/.test(String(trigger))) {
    throw Error('Missing App Explorer attempt');
  }
  const runUrl = 'https://api.github.com/repos/' + repo + '/actions/runs/' + id;
  const runApi = await fetchJson(trigger ? runUrl + '/attempts/' + trigger : runUrl);
  const attempt = String(runApi.run_attempt);
  if (!/^[1-9][0-9]*$/.test(attempt) || (trigger && String(trigger) !== attempt)) {
    throw Error('App Explorer attempt differs from trigger');
  }
  if (runApi.path !== '.github/workflows/app-explorer.yml' || String(runApi.id) !== id || (embedded ? runApi.event !== 'workflow_dispatch' : runApi.status !== 'completed')) {
    throw Error('Expected a completed App Explorer run');
  }
  if (runApi.event === 'pull_request') {
    console.log('Diagnostic · PR self-test against an existing release');
    return;
  }
  const explore = await completedExplore(runUrl + '/attempts/' + attempt + '/jobs?per_page=100', embedded);
  if (explore?.conclusion === 'skipped' || explore?.conclusion === 'cancelled') {
    console.log('Diagnostic · No completed emulator exploration for this run');
    return;
  }
  const reference = await archiveReference({
    embedded, sha: process.env.EXPLORER_ARCHIVE_SHA, repo, id, attempt,
  });
  const path = 'https://raw.githubusercontent.com/' + repo + '/' + reference + '/';
  const [run, report, releases] = await Promise.all([
    fetchJson(path + 'run.json'), fetchJson(path + 'report.json'),
    fetchJson('https://api.github.com/repos/' + repo + '/releases?per_page=30'),
  ]);
  const latest = releases.find(r => !r.draft && /^app-v\d+(?:\.\d+){2}$/.test(r.tag_name) && r.assets?.some(a => a.name === 'app-preview.apk'));
  if (run.event !== runApi.event) throw Error('Archived run event differs from GitHub');
  const [state, detail] = releaseSessionVerdict(run, report, latest?.tag_name, id);
  console.log(state.toUpperCase() + ' · ' + detail);
  if (state === 'incomplete' || state === 'fail') process.exitCode = 1;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
