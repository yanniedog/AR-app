// Actual public versioned APK pair observation. Tag refs, not target_commitish,
// establish source identity; a pair is an observation, not a quality receipt.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const SHA = /^[0-9a-f]{40}$/;
const VERSIONED = /^app-(?:arm-)?v\d+\.\d+\.\d+$/;
const command = (bin, args) => execFileSync(bin, args, { encoding: 'utf8', timeout: 120_000, maxBuffer: 64 * 1024 * 1024 }).trim();
export function observedPublishedSources(repo) {
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) throw new Error('Invalid release repository');
  const raw = command('gh', ['api', '--paginate', `repos/${repo}/releases?per_page=100`, '--jq',
    '.[] | select(.draft|not) | select(.published_at != null) | {tag_name, assets: [.assets[] | {name,size,digest}]}']);
  const rows = raw.split('\n').filter(Boolean).map(line => JSON.parse(line)).filter(row => VERSIONED.test(row.tag_name));
  const releases = new Map(rows.map(row => [row.tag_name,row]));
  if (releases.size !== rows.length) throw new Error('Ambiguous actual versioned releases');
  const refs = new Map();
  for (const line of command('git', ['ls-remote', '--tags', `https://github.com/${repo}.git`, 'refs/tags/app-*']).split('\n').filter(Boolean)) {
    const [sha,ref] = line.split('\t');
    if (!SHA.test(sha) || !/^refs\/tags\/app-/.test(ref)) throw new Error('Invalid actual release tag listing');
    if (refs.has(ref)) throw new Error('Ambiguous actual release tag listing');
    refs.set(ref,sha);
  }
  const tagSource = tag => refs.get(`refs/tags/${tag}^{}`) || refs.get(`refs/tags/${tag}`);
  const valid = row => {
    const assets = row.assets.filter(a => a.name === 'app-preview.apk');
    return assets.length === 1 && Number.isSafeInteger(assets[0].size) && assets[0].size > 0 && /^sha256:[0-9a-f]{64}$/.test(assets[0].digest || '');
  };
  const sources = new Set();
  for (const [tag, row] of releases) {
    if (!/^app-v/.test(tag)) continue;
    const armTag = tag.replace('app-v','app-arm-v');
    const arm = releases.get(armTag);
    const sha = tagSource(tag);
    if (arm && SHA.test(sha || '') && sha === tagSource(armTag) && valid(row) && valid(arm)) sources.add(sha);
  }
  return sources;
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const sha = process.argv[2];
  if (!SHA.test(sha || '') || !process.env.GITHUB_REPOSITORY) throw new Error('Missing exact release source');
  console.log(observedPublishedSources(process.env.GITHUB_REPOSITORY).has(sha) ? 'true' : 'false');
}
