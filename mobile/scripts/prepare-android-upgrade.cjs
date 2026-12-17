// Prepare a previous-version cache with actual adjacent editions. The shipping
// APK obtains the next edition from its own configured production endpoint.
'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { gunzipSync } = require('node:zlib');
const timers = require('node:timers/promises');
const { fetchBytes } = require('./audit-public-payload.cjs');
const { parseDatesIndex } = require('../src/data/datesIndex.ts');
const { assertRevisionManifest } = require('../src/data/payloadRevision.ts');
const { payloadBundleIdentity } = require('../src/data/payloadBundleIdentity.ts');

const repo = 'yanniedog/AR-local';
const indexUrl = `https://github.com/${repo}/releases/download/app-payload-latest/dates-index.json`;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

function retryDelay(error, attempt) {
  if (error.code !== 'acquisition_unavailable') return null;
  if (error.status !== undefined) {
    if (![408, 429, 500, 502, 503, 504, 520, 521, 522, 523, 524].includes(error.status)) return null;
  } else {
    const code = error.cause?.cause?.code ?? error.cause?.code;
    if (!['ECONNRESET', 'ECONNREFUSED', 'ENETUNREACH', 'EHOSTUNREACH', 'EAI_AGAIN', 'ETIMEDOUT',
      'UND_ERR_SOCKET', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT'].includes(code)) {
      return null;
    }
  }
  const backoff = 500 * 2 ** attempt;
  if (error.retryAfter == null) return backoff;
  const value = error.retryAfter.trim();
  const wait = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  // An invalid date carries no usable delay. A numeric overflow is a
  // valid delay beyond our budget and must never fall back to a short wait.
  return Number.isNaN(wait) ? backoff : Math.max(backoff, wait);
}

// Retry only the pinned release request, never reselect the pair or retry
// validation. All attempts, redirects and delays share one per-file budget.
async function immutableBytes(url, limit) {
  const deadline = performance.now() + 60_000;
  let failure;
  for (let attempt = 0; attempt < 3; attempt++) {
    const remaining = Math.floor(deadline - performance.now());
    if (remaining < 1) break;
    try {
      return await fetchBytes(url, limit, repo, [], remaining);
    } catch (error) {
      failure = error;
      const wait = retryDelay(error, attempt);
      if (attempt === 2 || wait === null || performance.now() + wait >= deadline) break;
      console.warn(`Upgrade request delayed (${error.status ?? 'transport'}). Retrying the same revision.`);
      await timers.setTimeout(wait);
    }
  }
  throw failure ?? new Error('Upgrade request deadline exceeded');
}

async function manifestFor(index, date) {
  const head = index.revision_heads?.[date];
  if (!head) throw new Error(`Missing immutable head for ${date}`);
  const bytes = await immutableBytes(head.manifest_url, 4 * 1024 * 1024);
  if (sha(bytes) !== head.manifest_sha256) throw new Error('Immutable manifest SHA mismatch');
  const manifest = JSON.parse(bytes);
  assertRevisionManifest(manifest, head, date, repo);
  if (payloadBundleIdentity(manifest) !== head.bundle_sha256) throw new Error('Incorrect bundle identity');
  return manifest;
}

async function expanded(file) {
  const gzip = await immutableBytes(file.url, file.bytes);
  if (gzip.length !== file.bytes || sha(gzip) !== file.sha256) throw new Error('Fixture asset mismatch');
  return gunzipSync(gzip, { maxOutputLength: 192 * 1024 * 1024 });
}

function upgradeEditions(raw, { pinned }) {
  const index = parseDatesIndex(raw, repo);
  const dates = index?.dates;
  if (!dates || dates.length < 2) throw new Error('Two published dates required');
  const today = dates.at(-1), previousDate = dates.at(-2);
  // Do not let the app parser's sorting or normalization hide a broken index,
  // or fall back past a listed date with a missing or invalid revision.
  if (raw.count !== dates.length || raw.latest_date !== today || raw.dates.length !== dates.length ||
      raw.dates.some((date, i) => date !== dates[i]) || !index.revision_heads?.[previousDate] ||
      !index.revision_heads[today]) throw new Error('Inconsistent published upgrade index');
  const elapsedDays = (Date.parse(today) - Date.parse(previousDate)) / 86400000;
  // The candidate fixture always exercises a one-day upgrade. Signed builds
  // must exercise the newest real publication even when a day was missed.
  if (pinned && elapsedDays !== 1) throw new Error('Pinned upgrade requires consecutive days');
  return { index, previousDate, today, elapsedDays };
}

async function prepare(output, pinnedIndex) {
  const indexBytes = pinnedIndex ? await fs.readFile(pinnedIndex) : await fetchBytes(indexUrl, 4 * 1024 * 1024);
  const { index, previousDate, today, elapsedDays } = upgradeEditions(JSON.parse(indexBytes), { pinned: !!pinnedIndex });
  if (elapsedDays > 1) {
    console.warn('::warning::Publication gap from ' + previousDate + ' to ' + today +
      '. Testing the adjacent published editions ' + elapsedDays + ' days apart.');
  }
  const prior = await manifestFor(index, previousDate);
  const current = await manifestFor(index, today);
  if (process.env.GITHUB_STEP_SUMMARY) {
    const interval = elapsedDays === 1 ? 'Consecutive days' : 'Publication gap of ' + (elapsedDays - 1) +
      (elapsedDays === 2 ? ' day' : ' days');
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY,
      '### Android upgrade editions\n\n' + previousDate + ' → ' + today + ' · ' + interval + '\n\n');
  }
  const priorDates = index.dates.slice(0, -1);
  const meta = { manifest: prior, source: 'remote', savedAt: prior.generated_at,
    coreSha: prior.files.core.sha256, detailsSha: prior.files.details.sha256,
    historyDatesIndex: { ...index, dates: priorDates, count: priorDates.length, latest_date: previousDate,
      revision_heads: Object.fromEntries(Object.entries(index.revision_heads).filter(([day]) => day < today)) } };
  const dir = path.join(output, 'payload');
  await fs.mkdir(dir, { recursive: true });
  const bundle = path.join(dir, 'core-bundle.json');
  await fs.writeFile(bundle, `{"meta":${JSON.stringify(meta)},"core":`);
  await fs.appendFile(bundle, await expanded(prior.files.core));
  await fs.appendFile(bundle, '}');
  await fs.writeFile(path.join(dir, 'core-meta.json'), JSON.stringify(meta));
  const detailsFile = path.join(dir, `details.json.${meta.detailsSha}`);
  const details = await expanded(prior.files.details);
  await fs.writeFile(detailsFile, details);
  await fs.writeFile(detailsFile + '.verified', JSON.stringify({
    schemaVersion: 1, assetSha256: meta.detailsSha, contentSha256: sha(details),
  }));
  await fs.writeFile(path.join(output, 'expected.json'), JSON.stringify({
    previousDate, elapsedDays, previousCoreSha: meta.coreSha, today, coreSha: current.files.core.sha256,
    detailsSha: current.files.details.sha256, detailsBytes: current.files.details.bytes,
    generation: current.payload_revision.generation_id,
  }));
}
module.exports = { upgradeEditions, expanded };
if (require.main === module) {
  prepare(process.argv[2], process.argv[3]).catch(error => { console.error(error.message); process.exitCode = 1; });
}
