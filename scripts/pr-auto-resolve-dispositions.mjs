#!/usr/bin/env node
/**
 * Reconcile every review thread on a PR: resolve those whose latest comment is
 * a trusted disposition reply, then re-run the PR head's failed
 * bot-feedback-gate. Reads current comment bodies, so a reply edited before
 * this run is judged as it now stands, and a dropped queued run loses nothing.
 * Env: GH_TOKEN, GITHUB_REPOSITORY, PR_NUMBER, HEAD_SHA.
 */
import { threadsToResolve } from './lib/pr-disposition.mjs';

const repositoryName = process.env.GITHUB_REPOSITORY;
const [owner, repo] = (repositoryName ?? '').split('/');
const number = Number(process.env.PR_NUMBER);
const headSha = process.env.HEAD_SHA;
if (!owner || !repo || repositoryName !== `${owner}/${repo}` ||
    !Number.isSafeInteger(number) || number < 1 || !/^[0-9a-f]{40}$/.test(headSha ?? '')) {
  throw new Error('Missing exact PR event identity');
}
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function request(url, init = {}, attempts = 4) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, {
        ...init,
        headers: { authorization: `bearer ${process.env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'content-type': 'application/json', ...init.headers },
      });
      const text = await res.text();
      const json = text ? JSON.parse(text) : null;
      const transient = res.status >= 500 || res.status === 429 || (res.status === 403 && /rate limit/i.test(text));
      if (res.ok && !json?.errors) return json;
      if (!transient || attempt >= attempts) throw new Error(`${res.status} ${text.slice(0, 500)}`);
    } catch (error) {
      if (attempt >= attempts || !(error instanceof TypeError)) throw error;
    }
    await sleep(1_000 * 2 ** attempt);
  }
}
const graphql = async (query, variables, attempts = 4) => (await request('https://api.github.com/graphql', {
  method: 'POST', body: JSON.stringify({ query, variables }),
}, attempts)).data;
const rest = (path, init, attempts = 4) => request(`https://api.github.com/repos/${owner}/${repo}${path}`, init, attempts);

const identityFields = 'number state headRefOid headRepository{nameWithOwner} repository{nameWithOwner}';
const threadFields = 'id isResolved viewerCanResolve comments(last:1){ totalCount nodes{ body authorAssociation author{ __typename login } } }';
function assertCurrentPr(pr) {
  if (!pr || pr.number !== number || pr.state !== 'OPEN' || pr.headRefOid !== headSha ||
      pr.repository?.nameWithOwner !== repositoryName || pr.headRepository?.nameWithOwner !== repositoryName) {
    throw new Error('PR event no longer identifies the exact open same-repository head; no further mutation');
  }
}
async function assertCurrentHead() {
  const data = await graphql(`query($owner:String!,$repo:String!,$number:Int!){
    repository(owner:$owner,name:$repo){pullRequest(number:$number){${identityFields}}}
  }`, { owner, repo, number });
  assertCurrentPr(data.repository?.pullRequest);
}

const threads = [];
let after = null;
do {
  const data = await graphql(`query($owner:String!,$repo:String!,$number:Int!,$after:String){
    repository(owner:$owner,name:$repo){ pullRequest(number:$number){ ${identityFields} reviewThreads(first:100,after:$after){
      pageInfo{ hasNextPage endCursor }
      nodes{ ${threadFields} }
    } } }
  }`, { owner, repo, number, after });
  const pr = data.repository?.pullRequest;
  assertCurrentPr(pr);
  const page = pr.reviewThreads;
  threads.push(...page.nodes);
  after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
} while (after);

const toResolve = threadsToResolve(threads);
let resolved = 0;
let ownerRequired = 0;
function ownerActionRequired(id) {
  ownerRequired += 1;
  console.error(`OWNER_ACTION_REQUIRED: answered thread ${id} cannot be resolved by this integration; thread observed unresolved; use the authorised owner path if still open`);
}
for (const thread of toResolve) {
  // Re-read the exact latest reply and its PR identity immediately before the
  // mutation. A stale event or edited/replaced reply cannot authorize it.
  const data = await graphql(`query($id:ID!){
    node(id:$id){ ... on PullRequestReviewThread {
      ${threadFields}
      pullRequest{ ${identityFields} }
    } }
  }`, { id: thread.id });
  const fresh = data.node;
  if (!fresh || fresh.id !== thread.id) throw new Error('Exact review thread unavailable');
  assertCurrentPr(fresh.pullRequest);
  if (threadsToResolve([fresh]).length !== 1) continue;
  if (fresh.viewerCanResolve !== true) {
    ownerActionRequired(fresh.id);
    continue;
  }
  // A write has one attempt. A lost/forbidden response is unknown, not a
  // reason to retry after the reply/head check or to rerun the gate.
  const result = await graphql('mutation($id:ID!){ resolveReviewThread(input:{threadId:$id}){ thread{ id isResolved } } }', { id: fresh.id }, 1);
  if (result.resolveReviewThread?.thread?.id !== fresh.id ||
      result.resolveReviewThread.thread.isResolved !== true) {
    throw new Error('Review-thread resolution not verified');
  }
  resolved += 1;
}
console.log(`resolved ${resolved} of ${threads.filter(t => !t.isResolved).length} observed open threads; owner action required: ${ownerRequired}`);
if (ownerRequired) process.exitCode = 1;
if (resolved === 0) process.exit(process.exitCode ?? 0);

// GitHub emits no event on resolve. Re-run only a positively bound ordinary
// PR gate run, not another PR or an unbound workflow_dispatch sharing the SHA.
// The workflow endpoint may return ties in created_at out of run-number order.
function boundGateRun(run) {
  if (!run || !Number.isSafeInteger(run.id) || run.id < 1 ||
      !Number.isSafeInteger(run.run_number) || run.run_number < 1 ||
      !Number.isSafeInteger(run.run_attempt) || run.run_attempt < 1 ||
      run.path !== '.github/workflows/pr-bot-feedback-check.yml' ||
      !['pull_request', 'pull_request_review', 'pull_request_review_comment'].includes(run.event) ||
      run.head_sha !== headSha || run.repository?.full_name !== repositoryName ||
      run.head_repository?.full_name !== repositoryName ||
      !Number.isSafeInteger(run.repository?.id) || run.repository.id < 1 ||
      run.head_repository?.id !== run.repository.id ||
      !Array.isArray(run.pull_requests) || run.pull_requests.length !== 1) return false;
  const pr = run.pull_requests[0];
  return pr.number === number && pr.head?.sha === headSha &&
    pr.head?.repo?.id === run.repository.id && pr.base?.repo?.id === run.repository.id &&
    typeof run.head_branch === 'string' && run.head_branch.length > 0 && pr.head?.ref === run.head_branch;
}
let gateHandled = false;
for (let attempt = 0; attempt < 24; attempt++) {
  const runs = await rest(`/actions/workflows/pr-bot-feedback-check.yml/runs?head_sha=${headSha}&per_page=100`);
  if (!Array.isArray(runs.workflow_runs) || !Number.isSafeInteger(runs.total_count) ||
      runs.total_count !== runs.workflow_runs.length || runs.total_count > 100) {
    throw new Error('Bounded gate run enumeration incomplete; no rerun');
  }
  const candidates = runs.workflow_runs.filter(boundGateRun).sort((a, b) => b.run_number - a.run_number);
  if (!candidates.length) throw new Error('No positively bound ordinary PR gate run; no rerun');
  const run = candidates[0];
  if (candidates.filter(r => r.run_number === run.run_number).length !== 1) {
    throw new Error('Latest positively bound gate run is ambiguous; no rerun');
  }
  if (run.status !== 'completed') { await sleep(5_000); continue; }
  if (run.conclusion === 'success') { console.log('bound gate already green'); gateHandled = true; break; }
  if (run.conclusion !== 'failure') throw new Error('Bound gate is not a completed failure; no rerun');
  // Re-read the selected immutable run identity and current head. An
  // ambiguous POST response fails closed; never retry a write blindly.
  const freshRun = await rest(`/actions/runs/${run.id}`);
  if (!boundGateRun(freshRun) || freshRun.id !== run.id || freshRun.run_number !== run.run_number ||
      freshRun.status !== 'completed' || freshRun.conclusion !== 'failure' ||
      freshRun.run_attempt !== run.run_attempt) {
    throw new Error('Gate run identity or result changed; no rerun');
  }
  await assertCurrentHead();
  await rest(`/actions/runs/${run.id}/rerun`, { method: 'POST' }, 1);
  console.log(`re-ran gate run ${run.id}`);
  gateHandled = true;
  break;
}
if (!gateHandled) throw new Error('Bound gate did not settle during the existing wait; no rerun');
