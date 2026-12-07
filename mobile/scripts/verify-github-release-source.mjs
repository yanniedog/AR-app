#!/usr/bin/env node
/* global AbortController, clearTimeout, setTimeout */
import { setTimeout as delay } from 'node:timers/promises';

const REQUIRED_PR_CHECKS = ['mobile-ci', 'bot-feedback-gate'];
const DEFAULT_RETRY_MS = 20_000;
const MAX_RETRY_MS = 120_000;

function checkRunRecency(run) {
  const timestamp = Date.parse(
    run?.started_at ?? run?.created_at ?? run?.completed_at ?? run?.updated_at ?? '',
  );
  const id = Number(run?.id ?? 0);
  return {
    timestamp: Number.isFinite(timestamp) ? timestamp : 0,
    id: Number.isSafeInteger(id) ? id : 0,
  };
}

export function latestCheckRunsByName(checkRuns) {
  const latest = new Map();
  for (const run of Array.isArray(checkRuns) ? checkRuns : []) {
    if (!REQUIRED_PR_CHECKS.includes(run?.name)) continue;
    const current = latest.get(run.name);
    if (!current) {
      latest.set(run.name, run);
      continue;
    }
    const candidateRecency = checkRunRecency(run);
    const currentRecency = checkRunRecency(current);
    if (
      candidateRecency.timestamp > currentRecency.timestamp ||
      (candidateRecency.timestamp === currentRecency.timestamp && candidateRecency.id > currentRecency.id)
    ) {
      latest.set(run.name, run);
    }
  }
  return latest;
}

export function validateReleaseSourceSnapshot({ mainSha, requestedSha, sourceIsAncestor = false, pulls, checkRuns }) {
  if (!/^[a-f0-9]{40}$/i.test(requestedSha ?? '') || !/^[a-f0-9]{40}$/i.test(mainSha ?? '')
      || (mainSha !== requestedSha && !sourceIsAncestor)) {
    throw new Error('Release checkout is not a reviewed commit in main');
  }
  const pull = pulls.find((candidate) =>
    candidate?.merged_at &&
    candidate?.base?.ref === 'main' &&
    candidate?.merge_commit_sha === requestedSha,
  );
  if (!pull?.head?.sha) {
    throw new Error('Release commit is not backed by a merged pull request');
  }
  // Review activity on a closed PR enqueues a deliberately skipped job.
  // It produced no review verdict and cannot replace the gate that ran.
  const mergedAt = Date.parse(pull.merged_at);
  const latestChecks = latestCheckRunsByName((checkRuns ?? []).filter(run =>
    !(run?.name === 'bot-feedback-gate' && run.status === 'completed' && run.conclusion === 'skipped'
      && Date.parse(run.started_at ?? run.created_at) > mergedAt)));
  const missingChecks = REQUIRED_PR_CHECKS.filter((name) => {
    const latest = latestChecks.get(name);
    return latest?.status !== 'completed' || latest?.conclusion !== 'success';
  });
  return { pull, missingChecks };
}

export class GithubHttpError extends Error {
  constructor(message, { status, rateLimited = false, retryAfterMs = null } = {}) {
    super(message);
    this.name = 'GithubHttpError';
    this.status = status;
    this.rateLimited = Boolean(rateLimited);
    this.retryAfterMs = Number.isFinite(retryAfterMs) ? retryAfterMs : null;
  }
}

function parseRetryAfterMs(response, nowMs = Date.now()) {
  const retryAfter = response.headers.get('retry-after');
  if (retryAfter) {
    const asSeconds = Number(retryAfter);
    if (Number.isFinite(asSeconds) && asSeconds >= 0) return Math.ceil(asSeconds * 1000);
    const asDate = Date.parse(retryAfter);
    if (Number.isFinite(asDate)) return Math.max(0, asDate - nowMs);
  }
  const reset = response.headers.get('x-ratelimit-reset');
  if (reset) {
    const resetSec = Number(reset);
    if (Number.isFinite(resetSec) && resetSec > 0) return Math.max(0, Math.ceil(resetSec * 1000 - nowMs));
  }
  return null;
}

function responseLooksRateLimited(response, bodyText) {
  if (response.status === 429) return true;
  if (response.status !== 403) return false;
  const remaining = response.headers.get('x-ratelimit-remaining');
  if (remaining === '0') return true;
  return /rate.?limit|secondary rate|exceeded a secondary/i.test(bodyText || '');
}

/** Transient mid-release: rate-limit 429/403, HTTP 5xx, and network/abort failures. */
export function isTransientGithubError(error) {
  if (error instanceof GithubHttpError) {
    if (error.status === 429) return true;
    if (error.status === 403) return error.rateLimited;
    return error.status >= 500 && error.status <= 599;
  }
  const message = error instanceof Error ? error.message : String(error);
  if (/HTTP 429\b/.test(message)) return true;
  if (/HTTP 403\b/.test(message) && /rate.?limit|secondary rate|exceeded a secondary/i.test(message)) {
    return true;
  }
  if (/HTTP 5\d\d\b/.test(message)) return true;
  if (error?.name === 'AbortError' || /aborted|network|fetch failed|ECONNRESET|ETIMEDOUT|ENOTFOUND/i.test(message)) {
    return true;
  }
  return false;
}

export function retryDelayMs(error, fallbackMs = DEFAULT_RETRY_MS) {
  const hinted = error instanceof GithubHttpError ? error.retryAfterMs : null;
  const delayMs = Math.max(fallbackMs, Number.isFinite(hinted) ? hinted : 0);
  return Math.min(MAX_RETRY_MS, delayMs);
}

async function githubJson(repo, path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {}),
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      const bodyText = await response.text().catch(() => '');
      const rateLimited = responseLooksRateLimited(response, bodyText);
      const retryAfterMs = parseRetryAfterMs(response);
      throw new GithubHttpError(
        `GitHub ${path} returned HTTP ${response.status}${rateLimited ? ' (rate limited)' : ''}`,
        { status: response.status, rateLimited, retryAfterMs },
      );
    }
    return response.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function verifyGithubReleaseSource({
  repo,
  requestedSha,
  readJson = githubJson,
  sleep = delay,
  attempts = 60,
  allowAncestor = false,
} = {}) {
  if (!repo || !requestedSha) throw new Error('GITHUB_REPOSITORY and GITHUB_SHA are required');

  let lastMissing = REQUIRED_PR_CHECKS;
  let lastAssociationError = null;
  let lastTransientError = null;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      // Later merges do not invalidate this reviewed source. A force-reset that
      // removes it from main still fails closed.
      const ref = await readJson(repo, '/git/ref/heads/main');
      const mainSha = ref?.object?.sha;
      let sourceIsAncestor = false;
      if (mainSha !== requestedSha) {
        if (!allowAncestor) throw new Error('Release checkout is not the current main commit');
        const comparison = await readJson(repo, `/compare/${requestedSha}...${mainSha}`);
        sourceIsAncestor = comparison?.merge_base_commit?.sha === requestedSha
          && ['ahead', 'identical'].includes(comparison?.status);
        if (!sourceIsAncestor) throw new Error('Release checkout is not a reviewed commit in main');
      }
      // GitHub's commit-to-PR association can lag immediately after a squash
      // merge. Fetch and validate it inside the same retry window as check runs.
      const pulls = await readJson(repo, `/commits/${requestedSha}/pulls`);
      let preliminary;
      try {
        preliminary = validateReleaseSourceSnapshot({
          mainSha: ref?.object?.sha,
          requestedSha,
          sourceIsAncestor,
          pulls,
          checkRuns: [],
        });
        lastAssociationError = null;
      } catch (error) {
        lastAssociationError = error instanceof Error ? error : new Error(String(error));
        if (attempt < attempts - 1) {
          await sleep(DEFAULT_RETRY_MS);
          continue;
        }
        break;
      }
      const result = await readJson(
        repo,
        `/commits/${preliminary.pull.head.sha}/check-runs?per_page=100&filter=all`,
      );
      const validated = validateReleaseSourceSnapshot({
        mainSha: ref?.object?.sha,
        requestedSha,
        sourceIsAncestor,
        pulls,
        checkRuns: result?.check_runs ?? [],
      });
      lastMissing = validated.missingChecks;
      lastTransientError = null;
      if (!lastMissing.length) {
        console.log(
          `verify-github-release-source: reviewed main source ${requestedSha.slice(0, 12)} from merged PR #${validated.pull.number}; required PR checks passed`,
        );
        return validated;
      }
      if (attempt < attempts - 1) await sleep(DEFAULT_RETRY_MS);
    } catch (error) {
      if (!isTransientGithubError(error)) throw error;
      lastTransientError = error instanceof Error ? error : new Error(String(error));
      if (attempt < attempts - 1) {
        await sleep(retryDelayMs(error));
        continue;
      }
      throw lastTransientError;
    }
  }
  if (lastAssociationError) throw lastAssociationError;
  if (lastTransientError) throw lastTransientError;
  throw new Error(`Required pull-request checks did not pass: ${lastMissing.join(', ')}`);
}

async function main() {
  const repo = process.env.GITHUB_REPOSITORY?.trim();
  const requestedSha = (
    process.env.RELEASE_SOURCE_SHA?.trim()
    || process.env.GITHUB_SHA?.trim()
  );
  await verifyGithubReleaseSource({ repo, requestedSha,
    allowAncestor: process.argv.includes('--allow-reviewed-ancestor') });
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('verify-github-release-source.mjs')) {
  main().catch((error) => {
    console.error(`verify-github-release-source: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
