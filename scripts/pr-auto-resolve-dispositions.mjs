#!/usr/bin/env node
/**
 * Reconcile every review thread on a PR: resolve those whose latest comment is
 * a trusted disposition reply, then re-run the PR head's failed
 * bot-feedback-gate. Reads current comment bodies, so a reply edited before
 * this run is judged as it now stands, and a dropped queued run loses nothing.
 * Env: GH_TOKEN, GITHUB_REPOSITORY, PR_NUMBER, HEAD_SHA.
 */
import { isTrustedDisposition, threadsToResolve } from './lib/pr-disposition.mjs';

const repositoryName = process.env.GITHUB_REPOSITORY;
const [owner, repo] = (repositoryName ?? '').split('/');
const number = Number(process.env.PR_NUMBER);
const headSha = process.env.HEAD_SHA;
if (!owner || !repo || repositoryName !== `${owner}/${repo}` ||
    !Number.isSafeInteger(number) || number < 1 || !/^[0-9a-f]{40}$/.test(headSha ?? '')) {
  throw new Error('Missing exact PR event identity');
}
// Leave time for runner setup and output drainage within the five-minute job.
const deadline = performance.now() + 210_000;
const remaining = () => Math.floor(deadline - performance.now());
function budget() {
  const ms = remaining();
  if (ms < 1) throw new Error('Resolver time budget exhausted; no further mutation');
  return ms;
}
const sleep = async ms => {
  if (ms >= budget()) throw new Error('Resolver retry would exceed time budget');
  await new Promise(resolve => setTimeout(resolve, ms));
};

// Only fixed error classes/status may leave this function. GraphQL partial
// data and malformed response text may contain private review comments.
// Never expose a raw response, header, original error/cause or token in logs.
class ResolverRequestError extends Error {}
async function request(url, init = {}, attempts = 4, graphqlRead = false) {
  const operation = url === 'https://api.github.com/graphql'
    ? (graphqlRead ? 'GraphQL read' : 'GraphQL mutation')
    : (init.method === 'POST' ? 'REST mutation' : 'REST read');
  for (let attempt = 1; ; attempt++) {
    let retryMs = 1_000 * 2 ** attempt;
    try {
      const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(Math.min(15_000, budget())),
        headers: { authorization: `bearer ${process.env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'content-type': 'application/json', ...init.headers },
      });
      const text = await res.text();
      let json;
      try {
        json = text ? JSON.parse(text) : null;
      } catch {
        throw new ResolverRequestError(`${operation}: invalid JSON (HTTP ${res.status})`);
      }
      const graphqlLimited = graphqlRead && res.ok && Array.isArray(json?.errors) && json.errors.length > 0
        && json.errors.every(error => error.type === 'RATE_LIMITED' || error.extensions?.type === 'RATE_LIMITED'
          || /\brate limit\b/i.test(error.message ?? ''));
      const transient = res.status >= 500 || res.status === 429 || (res.status === 403 && /rate limit/i.test(text))
        || graphqlLimited;
      if (res.ok && !json?.errors) return json;
      if (!transient || attempt >= attempts) {
        throw new ResolverRequestError(`${operation}: ${transient ? 'retry limit reached' : 'request rejected'} (HTTP ${res.status})`);
      }
      const retryAfter = res.headers.get('retry-after');
      if (retryAfter != null) {
        if (!/^\d+$/.test(retryAfter) || !Number.isSafeInteger(Number(retryAfter))) {
          throw new ResolverRequestError(`${operation}: unverified rate-limit retry delay; no further request`);
        }
        retryMs = Math.max(retryMs, Number(retryAfter) * 1_000);
      } else if (res.headers.get('x-ratelimit-remaining') === '0') {
        const reset = Number(res.headers.get('x-ratelimit-reset'));
        if (!Number.isSafeInteger(reset) || reset < 1) throw new ResolverRequestError(`${operation}: unverified rate-limit reset`);
        retryMs = Math.max(retryMs, reset * 1_000 - Date.now());
      } else if (graphqlLimited || res.status === 429 || res.status === 403) {
        retryMs = Math.max(retryMs, 60_000);
      }
    } catch (error) {
      if (error instanceof ResolverRequestError) throw error;
      const retryable = error instanceof TypeError || error?.name === 'TimeoutError';
      if (attempt >= attempts || !retryable) {
        throw new ResolverRequestError(`${operation}: ${retryable ? 'transport failure or timeout' : 'request unavailable'}; no further request`);
      }
    }
    await sleep(retryMs);
  }
}
const graphql = async (query, variables, attempts = 4) => (await request('https://api.github.com/graphql', {
  method: 'POST', body: JSON.stringify({ query, variables }),
}, attempts, query.startsWith('query('))).data;
const rest = (path, init, attempts = 4) => request(`https://api.github.com/repos/${owner}/${repo}${path}`, init, attempts);

const identityFields = 'number state headRefOid headRepository{nameWithOwner} repository{nameWithOwner}';
const threadFields = 'id isResolved viewerCanResolve comments(last:1){ totalCount nodes{ id body updatedAt authorAssociation author{ __typename login } } }';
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
const threadIds = new Set();
const threadCursors = new Set();
let threadTotal = null;
let after = null;
do {
  const data = await graphql(`query($owner:String!,$repo:String!,$number:Int!,$after:String){
    repository(owner:$owner,name:$repo){ pullRequest(number:$number){ ${identityFields} reviewThreads(first:100,after:$after){
      totalCount pageInfo{ hasNextPage endCursor }
      nodes{ ${threadFields} }
    } } }
  }`, { owner, repo, number, after });
  const pr = data.repository?.pullRequest;
  assertCurrentPr(pr);
  const page = pr.reviewThreads;
  if (!Array.isArray(page?.nodes) || !Number.isSafeInteger(page.totalCount) ||
      page.totalCount < 0 || page.totalCount > 1_000 || typeof page.pageInfo?.hasNextPage !== 'boolean' ||
      (threadTotal !== null && page.totalCount !== threadTotal)) {
    throw new Error('Review thread enumeration incomplete; no mutation');
  }
  threadTotal = page.totalCount;
  for (const thread of page.nodes) {
    if (!thread?.id || threadIds.has(thread.id)) throw new Error('Ambiguous review thread listing; no mutation');
    threadIds.add(thread.id);
    threads.push(thread);
  }
  after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  if (page.pageInfo.hasNextPage && (!after || threadCursors.has(after) || threads.length >= threadTotal)) {
    throw new Error('Review thread cursor or total changed; no mutation');
  }
  if (after) threadCursors.add(after);
} while (after);
if (threads.length !== threadTotal) throw new Error('Review thread enumeration incomplete; no mutation');

const toResolve = threadsToResolve(threads);
let resolved = 0;
let externallyResolved = 0;
let ownerRequired = 0;
let resolutionFailed = false;
let unverifiableWrite = false;
const confirmed = new Map();
function ownerActionRequired(id) {
  ownerRequired += 1;
  console.error(`OWNER_ACTION_REQUIRED: answered thread ${id} is unresolved; authorised owner must check its latest disposition, resolve it through the standard review UI or owner tool, then verify the current head feedback gate`);
}
async function readThread(id) {
  const data = await graphql(`query($id:ID!){
    node(id:$id){ ... on PullRequestReviewThread {
      ${threadFields}
      pullRequest{ ${identityFields} }
    } }
  }`, { id });
  const fresh = data.node;
  if (!fresh || fresh.id !== id) throw new Error('Exact review thread unavailable');
  assertCurrentPr(fresh.pullRequest);
  return fresh;
}
// A trusted body alone is insufficient to bind a post-mutation observation.
// Never print comment contents. GitHub offers no conditional thread-ID mutation;
// even immediate before/after observations cannot guarantee atomicity.
function trustedReply(thread) {
  const comment = thread.comments?.nodes?.at(-1);
  if (thread.comments?.totalCount > 1 && comment?.id && comment.updatedAt &&
      isTrustedDisposition(comment)) {
    return JSON.stringify([thread.comments.totalCount, comment.id, comment.updatedAt,
      comment.body, comment.authorAssociation, comment.author.__typename, comment.author.login]);
  }
  return null;
}
async function confirmResolved(id, reply) {
  const current = await readThread(id);
  if (current.isResolved !== true || trustedReply(current) !== reply) {
    throw new Error('Resolved thread/current trusted reply not verified; owner reconciliation required');
  }
  confirmed.set(id, reply);
}
async function confirmAllResolved() {
  for (const [id, reply] of confirmed) await confirmResolved(id, reply);
}
for (const thread of toResolve) {
  try {
    // Re-read current reply and PR immediately before any write.
    const fresh = await readThread(thread.id);
    const reply = trustedReply(fresh);
    if (!reply) continue;
    if (fresh.isResolved === true) {
      confirmed.set(fresh.id, reply);
      externallyResolved += 1;
      continue;
    }
    if (threadsToResolve([fresh]).length !== 1) continue;
    if (fresh.viewerCanResolve !== true) {
      ownerActionRequired(fresh.id);
      continue;
    }
    // One write attempt. Stop all further thread writes after any ambiguous
    // result. Only direct exact readback can establish a resolved observation.
    try {
      const result = await graphql('mutation($id:ID!){ resolveReviewThread(input:{threadId:$id}){ thread{ id isResolved } } }', { id: fresh.id }, 1);
      if (result.resolveReviewThread?.thread?.id !== fresh.id ||
          result.resolveReviewThread.thread.isResolved !== true) {
        throw new Error('Review-thread resolution response not verified');
      }
      await confirmResolved(fresh.id, reply);
      resolved += 1;
    } catch {
      resolutionFailed = true;
      process.exitCode = 1;
      console.error(`RESOLUTION_UNKNOWN: thread ${fresh.id}; no further thread mutation`);
      try {
        await confirmResolved(fresh.id, reply);
        resolved += 1;
        console.log(`Resolution observed by exact readback: ${fresh.id}; prior error retained`);
      } catch {
        unverifiableWrite = true;
        console.error(`OWNER_ACTION_REQUIRED: exact resolved state/latest reply not confirmed for ${fresh.id}; no gate rerun`);
      }
      break;
    }
  } catch {
    resolutionFailed = true;
    process.exitCode = 1;
    console.error('Resolver read failed; stopped further thread writes; exact prior confirmations required before gate reconciliation');
    break;
  }
}
console.log(`resolved ${resolved} of ${threads.filter(t => !t.isResolved).length} observed open threads; externally resolved: ${externallyResolved}; owner action required: ${ownerRequired}`);
if (ownerRequired || resolutionFailed) process.exitCode = 1;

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
// Complete bounded pages. GitHub caps filtered searches at 1,000; a
// saturated result cannot prove completeness. Duplicates or shifting totals
// are not safe to silently deduplicate into a possibly incomplete set.
async function latestBoundGateRun() {
  const seen = new Set();
  const candidates = [];
  let total = null;
  for (let page = 1; page <= 10; page++) {
    const runs = await rest(`/actions/workflows/pr-bot-feedback-check.yml/runs?head_sha=${headSha}&per_page=100&page=${page}`);
    if (!Array.isArray(runs?.workflow_runs) || !Number.isSafeInteger(runs.total_count) ||
        runs.total_count < 0 || runs.total_count >= 1_000 ||
        (total !== null && runs.total_count !== total)) {
      throw new Error('Bounded gate run enumeration incomplete; no rerun');
    }
    total = runs.total_count;
    if (runs.workflow_runs.length !== Math.min(100, total - seen.size)) {
      throw new Error('Gate run page length mismatch; no rerun');
    }
    for (const run of runs.workflow_runs) {
      if (!Number.isSafeInteger(run?.id) || run.id < 1 || seen.has(run.id)) {
        throw new Error('Duplicate or invalid gate run identity; no rerun');
      }
      seen.add(run.id);
      if (boundGateRun(run)) candidates.push(run);
    }
    if (seen.size === total) break;
  }
  if (seen.size !== total) throw new Error('Bounded gate run enumeration incomplete; no rerun');
  candidates.sort((a, b) => b.run_number - a.run_number);
  const latest = candidates[0];
  if (latest && candidates.filter(run => run.run_number === latest.run_number).length !== 1) {
    throw new Error('Latest positively bound gate run is ambiguous; no rerun');
  }
  return latest;
}
function sameRunState(a, b) {
  return boundGateRun(b) && b.id === a.id && b.run_number === a.run_number &&
    b.run_attempt === a.run_attempt && b.status === a.status && b.conclusion === a.conclusion;
}
async function reconcileGate() {
  for (let attempt = 0; attempt < 24; attempt++) {
    const run = await latestBoundGateRun();
    if (!run || run.status !== 'completed') { await sleep(5_000); continue; }
    if (!['success', 'failure'].includes(run.conclusion)) {
      throw new Error('Bound gate is not a completed success or failure; no rerun');
    }
    const freshRun = await rest(`/actions/runs/${run.id}`);
    if (!sameRunState(run, freshRun)) { await sleep(5_000); continue; }
    const latest = await latestBoundGateRun();
    if (!sameRunState(run, latest)) { await sleep(5_000); continue; }
    // Refresh exact trusted replies and head after the complete run listing,
    // not before a potentially long pagination pass.
    await confirmAllResolved();
    await assertCurrentHead();
    // Read-only observations cannot lock GitHub's run/event state atomically.
    if (latest.conclusion === 'success') {
      console.log(`Latest positively bound gate observed green: ${latest.id}; not merge approval`);
      return;
    }
    // One POST only. An unknown response is a failure, not a retry or green.
    await rest(`/actions/runs/${latest.id}/rerun`, { method: 'POST' }, 1);
    console.log(`Rerun accepted for gate ${latest.id}; awaiting observable attempt transition`);
    // Hold the per-PR resolver slot while the accepted attempt becomes visible.
    // This does not assert pass/fail of the new attempt or lock external actors.
    for (let poll = 0; poll < 12; poll++) {
      const observed = await rest(`/actions/runs/${latest.id}`);
      if (!boundGateRun(observed) || observed.id !== latest.id || observed.run_number !== latest.run_number ||
          observed.run_attempt < latest.run_attempt) throw new Error('Accepted gate rerun identity not verified');
      if (observed.run_attempt > latest.run_attempt) {
        console.log(`Gate rerun transition observed: ${observed.id}; result not asserted`);
        return;
      }
      await sleep(5_000);
    }
    throw new Error('Accepted rerun transition not yet visible; no second POST');
  }
  throw new Error('Bound gate did not settle during the bounded wait; no rerun');
}
// A verified earlier or externally resolved disposition can justify one
// reconciliation even after a later read/mutation error, but an unverified
// write cannot. An owner-required/ambiguous job remains nonzero. Let Node drain.
if (!unverifiableWrite && confirmed.size > 0) {
  await reconcileGate();
}
