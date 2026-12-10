// Prepare a previous-version cache with actual adjacent editions. The shipping
// APK obtains the next edition from its own configured production endpoint.
'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { gunzipSync } = require('node:zlib');
const { fetchBytes } = require('./audit-public-payload.cjs');
const { parseDatesIndex } = require('../src/data/datesIndex.ts');
const { assertRevisionManifest } = require('../src/data/payloadRevision.ts');
const { payloadBundleIdentity } = require('../src/data/payloadBundleIdentity.ts');

const repo = 'yanniedog/AR-local';
const indexUrl = `https://github.com/${repo}/releases/download/app-payload-latest/dates-index.json`;
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

async function manifestFor(index, date) {
  const head = index.revision_heads?.[date];
  if (!head) throw new Error(`Missing immutable head for ${date}`);
  const bytes = await fetchBytes(head.manifest_url, 4 * 1024 * 1024);
  if (sha(bytes) !== head.manifest_sha256) throw new Error('Immutable manifest SHA mismatch');
  const manifest = JSON.parse(bytes);
  assertRevisionManifest(manifest, head, date, repo);
  if (payloadBundleIdentity(manifest) !== head.bundle_sha256) throw new Error('Incorrect bundle identity');
  return manifest;
}

async function expanded(file) {
  const gzip = await fetchBytes(file.url, file.bytes);
  if (gzip.length !== file.bytes || sha(gzip) !== file.sha256) throw new Error('Fixture asset mismatch');
  return gunzipSync(gzip, { maxOutputLength: 192 * 1024 * 1024 });
}

async function prepare(output, pinnedIndex) {
  const indexBytes = pinnedIndex ? await fs.readFile(pinnedIndex) : await fetchBytes(indexUrl, 4 * 1024 * 1024);
  const index = parseDatesIndex(JSON.parse(indexBytes), repo);
  const dates = index?.dates;
  if (!dates || dates.length < 2) throw new Error('Two published dates required');
  const today = dates.at(-1), yesterday = dates.at(-2);
  if (Date.parse(today) - Date.parse(yesterday) !== 86400000) throw new Error('Latest published editions are not consecutive days');
  const prior = await manifestFor(index, yesterday);
  const current = await manifestFor(index, today);
  const priorDates = dates.slice(0, -1);
  const meta = { manifest: prior, source: 'remote', savedAt: prior.generated_at,
    coreSha: prior.files.core.sha256, detailsSha: prior.files.details.sha256,
    historyDatesIndex: { ...index, dates: priorDates, count: priorDates.length, latest_date: yesterday,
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
    yesterday, previousCoreSha: meta.coreSha, today, coreSha: current.files.core.sha256,
    detailsSha: current.files.details.sha256, detailsBytes: current.files.details.bytes,
    generation: current.payload_revision.generation_id,
  }));
}
prepare(process.argv[2], process.argv[3]).catch(error => { console.error(error.message); process.exitCode = 1; });
