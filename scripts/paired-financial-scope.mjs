import { execFileSync } from 'node:child_process';
import { planFinancialScope } from './lib/paired-financial-plan.mjs';

const [flag, number, mode] = process.argv.slice(2);
if (mode !== undefined && mode !== '--candidate-plan') throw new Error('Unknown scope operation');
if (flag !== '--pr' || !/^[1-9]\d*$/.test(number ?? '')) throw new Error('Expected --pr NUMBER');
const repo = process.env.GITHUB_REPOSITORY || 'yanniedog/AR-app';
function read(path, paginate = false) {
  const args = ['api', ...(paginate ? ['--paginate', '--slurp'] : []), 'repos/' + repo + '/' + path];
  return JSON.parse(execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }));
}
console.log(JSON.stringify(planFinancialScope(repo, number, mode === '--candidate-plan', read)));
