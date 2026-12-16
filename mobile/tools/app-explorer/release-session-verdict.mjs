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
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw Error('Public evidence returned HTTP ' + response.status);
  const text = await response.text();
  if (text.length > 8_000_000) throw Error('Public report exceeds evidence size limit');
  return JSON.parse(text);
}

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

export function archiveReference(embedded, sha, id) {
  if (!embedded) return 'explorer/run-' + id;
  if (!/^[a-f0-9]{40}$/.test(sha || '')) throw Error('Missing immutable App Explorer archive');
  return sha;
}

export async function completedExplore(url, embedded, read = fetchJson, sleep = pause) {
  // The runner's push receipt is independent of subsequent issue, summary
  // and pruning operations. The jobs listing can lag a completed runner.
  for (let attempt = 0; attempt < 4; attempt++) {
    const jobs = await read(url);
    const explore = jobs.jobs?.find(job => job.name === 'explore');
    const publish = jobs.jobs?.find(job => job.name === 'publish');
    if (explore?.conclusion && (!embedded || ['success', 'failure'].includes(publish?.conclusion))) {
      return explore;
    }
    if (attempt < 3) await sleep(1000 * 2 ** attempt);
  }
  throw Error('App Explorer jobs did not settle for this attempt');
}

async function main() {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'));
  // A bot-dispatched Explorer can publish a report without triggering a
  // downstream workflow_run. Its read-only verdict job follows publication.
  const embedded = process.env.EXPLORER_PUBLISHED_RUN === 'true';
  const id = embedded ? process.env.GITHUB_RUN_ID : String(event.workflow_run?.id || event.inputs?.explorer_run || '');
  const repo = process.env.GITHUB_REPOSITORY;
  if (repo !== 'yanniedog/AR-app' || !/^\d+$/.test(id)) throw Error('Missing App Explorer run identity');
  const runApi = await fetchJson('https://api.github.com/repos/' + repo + '/actions/runs/' + id);
  if (runApi.path !== '.github/workflows/app-explorer.yml' || String(runApi.id) !== id || (embedded ? runApi.event !== 'workflow_dispatch' : runApi.status !== 'completed')) {
    throw Error('Expected a completed App Explorer run');
  }
  if (runApi.event === 'pull_request') {
    console.log('Diagnostic · PR self-test against an existing release');
    return;
  }
  const reference = archiveReference(embedded, process.env.EXPLORER_ARCHIVE_SHA, id);
  const attempt = embedded ? process.env.GITHUB_RUN_ATTEMPT : String(runApi.run_attempt);
  if (!/^[1-9][0-9]*$/.test(attempt || '')) throw Error('Missing App Explorer attempt');
  const explore = await completedExplore('https://api.github.com/repos/' + repo +
    '/actions/runs/' + id + '/attempts/' + attempt + '/jobs?per_page=100', embedded);
  if (explore?.conclusion === 'skipped' || explore?.conclusion === 'cancelled') {
    console.log('Diagnostic · No completed emulator exploration for this run');
    return;
  }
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
