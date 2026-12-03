import { execFileSync } from 'node:child_process';
import { pairedScope } from './lib/paired-financial-scope.mjs';

const [flag, number] = process.argv.slice(2);
if (flag !== '--pr' || !/^[1-9]\d*$/.test(number ?? '')) throw new Error('Expected --pr NUMBER');
const repo = process.env.GITHUB_REPOSITORY || 'yanniedog/AR-app';
function read(path, paginate = false) {
  const args = ['api', ...(paginate ? ['--paginate', '--slurp'] : []), 'repos/' + repo + '/' + path];
  return JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }));
}
const pr = read('pulls/' + number);
const files = read('pulls/' + number + '/files?per_page=100', true).flat();
if (pr.state !== 'open' || pr.base.ref !== 'main' || pr.head.repo?.full_name !== repo ||
    pr.changed_files !== files.length) throw new Error('Incomplete PR comparison');
const ancestry = read('compare/' + pr.base.sha + '...' + pr.head.sha + '?per_page=1');
if (ancestry.base_commit?.sha !== pr.base.sha || ancestry.merge_base_commit?.sha !== pr.base.sha ||
    ancestry.status !== 'ahead' || ancestry.behind_by !== 0) throw new Error('Update candidate to the exact protected base first');
const scope = pairedScope(files, {baseSha: pr.base.sha, sha: pr.head.sha}, read);
if (!scope) throw new Error('No complete reviewed behavior contract for this change');
console.log(JSON.stringify({ ...scope, baseSha: pr.base.sha, headSha: pr.head.sha }));
