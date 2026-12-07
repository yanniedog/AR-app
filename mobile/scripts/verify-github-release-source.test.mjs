#!/usr/bin/env node
import assert from 'node:assert/strict';
import test from 'node:test';

import {
  GithubHttpError,
  isTransientGithubError,
  latestCheckRunsByName,
  retryDelayMs,
  validateReleaseSourceSnapshot,
  verifyGithubReleaseSource,
} from './verify-github-release-source.mjs';

const sha = 'a'.repeat(40);
const headSha = 'b'.repeat(40);
const pull = {
  number: 42,
  merged_at: '2026-09-03T00:00:00Z',
  merge_commit_sha: sha,
  base: { ref: 'main' },
  head: { sha: headSha },
};

test('accepts reviewed main from a merged PR with both required PR gates', () => {
  const result = validateReleaseSourceSnapshot({
    mainSha: sha,
    requestedSha: sha,
    pulls: [pull],
    checkRuns: [
      { name: 'mobile-ci', status: 'completed', conclusion: 'success' },
      { name: 'bot-feedback-gate', status: 'completed', conclusion: 'success' },
    ],
  });
  assert.equal(result.pull.number, 42);
  assert.deepEqual(result.missingChecks, []);
});

test('rejects a selected branch and reports incomplete PR gates', () => {
  assert.throws(() => validateReleaseSourceSnapshot({
    mainSha: sha,
    requestedSha: 'c'.repeat(40),
    pulls: [pull],
    checkRuns: [],
  }), /not a reviewed commit in main/i);
  const result = validateReleaseSourceSnapshot({
    mainSha: sha,
    requestedSha: sha,
    pulls: [pull],
    checkRuns: [{ name: 'mobile-ci', status: 'completed', conclusion: 'success' }],
  });
  assert.deepEqual(result.missingChecks, ['bot-feedback-gate']);
});

test('retries transient commit-to-PR association lag before reading checks', async () => {
  let pullReads = 0;
  let sleeps = 0;
  const result = await verifyGithubReleaseSource({
    repo: 'owner/repo',
    requestedSha: sha,
    attempts: 2,
    sleep: async () => { sleeps += 1; },
    readJson: async (_repo, path) => {
      if (path === '/git/ref/heads/main') return { object: { sha } };
      if (path === `/commits/${sha}/pulls`) {
        pullReads += 1;
        return pullReads === 1 ? [] : [pull];
      }
      if (path === `/commits/${headSha}/check-runs?per_page=100&filter=all`) {
        return {
          check_runs: [
            { name: 'mobile-ci', status: 'completed', conclusion: 'success' },
            { name: 'bot-feedback-gate', status: 'completed', conclusion: 'success' },
          ],
        };
      }
      throw new Error(`Unexpected path: ${path}`);
    },
  });

  assert.equal(result.pull.number, 42);
  assert.equal(pullReads, 2);
  assert.equal(sleeps, 1);
});

test('uses only the latest run for each required check name', () => {
  const runs = [
    {
      id: 10,
      name: 'mobile-ci',
      status: 'completed',
      conclusion: 'success',
      started_at: '2026-09-03T00:00:00Z',
    },
    {
      id: 11,
      name: 'mobile-ci',
      status: 'in_progress',
      conclusion: null,
      started_at: '2026-09-03T00:01:00Z',
    },
    {
      id: 12,
      name: 'bot-feedback-gate',
      status: 'completed',
      conclusion: 'success',
      started_at: '2026-09-03T00:01:00Z',
    },
  ];
  expectLatest(runs, 'mobile-ci', 11);
  const result = validateReleaseSourceSnapshot({
    mainSha: sha,
    requestedSha: sha,
    pulls: [pull],
    checkRuns: runs,
  });
  assert.deepEqual(result.missingChecks, ['mobile-ci']);
});

function expectLatest(runs, name, id) {
  assert.equal(latestCheckRunsByName(runs).get(name)?.id, id);
}

test('post-merge skipped feedback jobs preserve the last actual check verdict', () => {
  const prior = { name: 'bot-feedback-gate', status: 'completed', started_at: '2026-09-02T23:59:00Z' };
  const skipped = { ...prior, started_at: '2026-09-03T00:05:00Z', conclusion: 'skipped' };
  const ci = { name: 'mobile-ci', status: 'completed', conclusion: 'success' };
  const missing = (...checks) => validateReleaseSourceSnapshot({
    mainSha: sha, requestedSha: sha, pulls: [pull], checkRuns: [ci, ...checks],
  }).missingChecks;
  assert.deepEqual(missing({ ...prior, conclusion: 'success' }, skipped), []);
  assert.deepEqual(missing({ ...prior, conclusion: 'success' },
    { ...skipped, started_at: null, created_at: skipped.started_at }), []);
  assert.deepEqual(missing({ ...prior, conclusion: 'failure' }, skipped), ['bot-feedback-gate']);
  assert.deepEqual(missing(skipped), ['bot-feedback-gate']);
  assert.deepEqual(missing({ ...prior, conclusion: 'success' }, { ...skipped, conclusion: 'failure' }), ['bot-feedback-gate']);
  assert.deepEqual(missing({ ...prior, conclusion: 'success' }, { ...skipped, started_at: pull.merged_at }), ['bot-feedback-gate']);
});

test('rejects a source removed from main before reading PR checks', async () => {
  let reads = 0;
  await assert.rejects(
    () => verifyGithubReleaseSource({
      repo: 'owner/repo',
      requestedSha: sha,
      attempts: 3,
      allowAncestor: true,
      sleep: async () => {},
      readJson: async (_repo, path) => {
        reads += 1;
        if (path === '/git/ref/heads/main') return { object: { sha: 'c'.repeat(40) } };
        return { status: 'diverged', merge_base_commit: { sha: 'd'.repeat(40) } };
      },
    }),
    /not a reviewed commit in main/i,
  );
  assert.equal(reads, 2);
});

test('later main merges do not discard a reviewed build', async () => {
  const mainSha = 'c'.repeat(40);
  const result = await verifyGithubReleaseSource({ repo: 'owner/repo', requestedSha: sha, attempts: 1, allowAncestor: true,
    readJson: async (_repo, path) => {
      if (path === '/git/ref/heads/main') return { object: { sha: mainSha } };
      if (path === `/compare/${sha}...${mainSha}`) return { status: 'ahead', merge_base_commit: { sha } };
      if (path === `/commits/${sha}/pulls`) return [pull];
      if (path.includes('/check-runs?')) return { check_runs: [
        { name: 'mobile-ci', status: 'completed', conclusion: 'success' },
        { name: 'bot-feedback-gate', status: 'completed', conclusion: 'success' },
      ] };
      throw new Error(`Unexpected path ${path}`);
    } });
  assert.equal(result.pull.number, 42);
});

test('EAS and other callers retain strict current-main verification by default', async () => {
  await assert.rejects(verifyGithubReleaseSource({ repo: 'owner/repo', requestedSha: sha, attempts: 1,
    readJson: async (_repo, path) => {
      assert.equal(path, '/git/ref/heads/main');
      return { object: { sha: 'c'.repeat(40) } };
    } }), /not the current main/);
});

test('classifies rate-limit 403/429 and 5xx as transient; permanent 403 is not', () => {
  assert.equal(isTransientGithubError(new GithubHttpError('HTTP 429', { status: 429, rateLimited: true })), true);
  assert.equal(isTransientGithubError(new GithubHttpError('HTTP 403 (rate limited)', {
    status: 403, rateLimited: true, retryAfterMs: 45_000,
  })), true);
  assert.equal(isTransientGithubError(new GithubHttpError('HTTP 403', { status: 403, rateLimited: false })), false);
  assert.equal(isTransientGithubError(new GithubHttpError('HTTP 503', { status: 503 })), true);
  assert.equal(isTransientGithubError(new Error('fetch failed')), true);
  assert.equal(isTransientGithubError(new Error('not a reviewed commit in main')), false);
  assert.equal(retryDelayMs(new GithubHttpError('HTTP 429', { status: 429, retryAfterMs: 45_000 })), 45_000);
  assert.equal(retryDelayMs(new GithubHttpError('HTTP 429', { status: 429, retryAfterMs: 5_000 })), 20_000);
});

test('retries rate-limited 403 while reading main and honors Retry-After delay', async () => {
  let refReads = 0;
  const sleeps = [];
  const result = await verifyGithubReleaseSource({
    repo: 'owner/repo',
    requestedSha: sha,
    attempts: 3,
    sleep: async (ms) => { sleeps.push(ms); },
    readJson: async (_repo, path) => {
      if (path === '/git/ref/heads/main') {
        refReads += 1;
        if (refReads < 3) {
          throw new GithubHttpError('GitHub /git/ref/heads/main returned HTTP 403 (rate limited)', {
            status: 403,
            rateLimited: true,
            retryAfterMs: 45_000,
          });
        }
        return { object: { sha } };
      }
      if (path === `/commits/${sha}/pulls`) return [pull];
      if (path === `/commits/${headSha}/check-runs?per_page=100&filter=all`) {
        return {
          check_runs: [
            { name: 'mobile-ci', status: 'completed', conclusion: 'success' },
            { name: 'bot-feedback-gate', status: 'completed', conclusion: 'success' },
          ],
        };
      }
      throw new Error(`Unexpected path: ${path}`);
    },
  });

  assert.equal(result.pull.number, 42);
  assert.equal(refReads, 3);
  assert.deepEqual(sleeps, [45_000, 45_000]);
});

test('permanent permission 403 fails immediately without burning the retry window', async () => {
  let refReads = 0;
  await assert.rejects(
    () => verifyGithubReleaseSource({
      repo: 'owner/repo',
      requestedSha: sha,
      attempts: 5,
      sleep: async () => { throw new Error('should not sleep'); },
      readJson: async (_repo, path) => {
        assert.equal(path, '/git/ref/heads/main');
        refReads += 1;
        throw new GithubHttpError('GitHub /git/ref/heads/main returned HTTP 403', {
          status: 403,
          rateLimited: false,
        });
      },
    }),
    /HTTP 403/,
  );
  assert.equal(refReads, 1);
});
