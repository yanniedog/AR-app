#!/usr/bin/env node
// Local client for .github/workflows/app-explorer.yml.
//   node scripts/app-explorer.mjs run [--tag latest] [--mode crawl|script|session] [--script steps.json]
//                                     [--routes /browse,/market] [--keep-data] [--no-wait]
//   node scripts/app-explorer.mjs run --audit [live|local]   full in-app audit; log saved as audit-log.txt
//   node scripts/app-explorer.mjs reports
//   node scripts/app-explorer.mjs fetch <latest|previous|runId>
//   node scripts/app-explorer.mjs watch [--after <runId>] [--timeout-min 115]
//        waits quietly for the next results branch (e.g. the automatic post-release run), then prints it
//   node scripts/app-explorer.mjs status      one line: newest results + runs in flight (for scheduled check-ins)
//   node scripts/app-explorer.mjs list
// Results land in .explorer/<runId>/ (report.md, report.json, screens/, ui/, logcat.txt).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postedRunId } from '../mobile/tools/app-explorer/hide-outdated.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = process.env.APP_EXPLORER_REPO || 'yanniedog/AR-app';
const WORKFLOW = 'app-explorer.yml';
const OUT = path.join(ROOT, '.explorer');

const sleep = ms => new Promise(r => setTimeout(r, ms));
const gh = (args, input) => execFileSync('gh', args, { encoding: 'utf8', input, maxBuffer: 32 * 1024 * 1024 });
const git = args => execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

function opts(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) o[key] = true;
      else { o[key] = next; i += 1; }
    } else o._.push(a);
  }
  return o;
}

function runs(limit = 10) {
  return JSON.parse(gh(['api', `repos/${REPO}/actions/workflows/${WORKFLOW}/runs?per_page=${limit}`])).workflow_runs;
}

async function dispatch(o) {
  const inputs = { tag: o.tag || 'latest', mode: o.mode || (o.audit ? 'audit' : o.script ? 'script' : 'crawl'), fresh: o['keep-data'] ? 'false' : 'true' };
  if (o.audit) inputs.audit = o.audit === true ? 'live' : o.audit;
  if (o.script) {
    const steps = JSON.parse(fs.readFileSync(o.script, 'utf8'));
    inputs.script = JSON.stringify(steps);
  }
  if (o.routes) inputs.routes = o.routes;
  inputs.nonce = `cli-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const body = JSON.stringify({ ref: o.ref || 'main', inputs });
  gh(['api', '-X', 'POST', `repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, '--input', '-'], body);
  for (let i = 0; i < 30; i += 1) {
    await sleep(3000);
    const fresh = runs(20).find(r => r.event === 'workflow_dispatch' && (r.display_title || r.name || '').includes(inputs.nonce));
    if (fresh) return fresh.id;
  }
  throw new Error('Dispatched, but the run did not appear within 90 s');
}

async function wait(runId, quiet) {
  const t0 = Date.now();
  let last = '';
  while (true) {
    const run = JSON.parse(gh(['api', `repos/${REPO}/actions/runs/${runId}`]));
    const state = `${run.status}${run.conclusion ? `/${run.conclusion}` : ''}`;
    if (state !== last && !quiet) {
      console.error(`[${Math.round((Date.now() - t0) / 1000)}s] run ${runId}: ${state}`);
      last = state;
    }
    if (run.status === 'completed') return run;
    await sleep(60000);
  }
}

function fetchResults(requested) {
  const { runId } = selectReport(reportWindow(), requested);
  const branch = `explorer/run-${runId}`;
  const dir = path.join(OUT, String(runId));
  git(['fetch', '--depth', '1', 'https://github.com/' + REPO, `refs/heads/${branch}`]);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const tar = execFileSync('git', ['-C', ROOT, 'archive', '--format=tar', 'FETCH_HEAD'], { maxBuffer: 512 * 1024 * 1024 });
  execFileSync('tar', ['-x', '-C', dir], { input: tar });
  return dir;
}

// Concurrent runs finish out of order. Only the posting order of the results
// issue can establish which runs may be read. Never list comment bodies.
function reportWindow() {
  const [owner, name] = REPO.split('/');
  const query = `query($owner:String!, $name:String!, $before:String) {
    repository(owner:$owner,name:$name) {
      issues(first:1,labels:["app-explorer"],states:OPEN,orderBy:{field:CREATED_AT,direction:DESC}) {
        nodes { comments(last:2,before:$before) { nodes { databaseId url author { login } }
          pageInfo { hasPreviousPage startCursor } } }
      }
    }
  }`;
  const selected = [];
  let before;
  do {
    const data = JSON.parse(gh(['api', 'graphql', '-f', 'query=' + query, '-f', 'owner=' + owner, '-f', 'name=' + name,
      ...(before ? ['-f', 'before=' + before] : [])]));
    const page = data.data.repository.issues.nodes[0]?.comments;
    if (!page) break;
    selected.push(...page.nodes.reverse().filter(comment => /^github-actions(?:\[bot\])?$/.test(comment.author?.login ?? '')).slice(0, 2 - selected.length));
    before = page.pageInfo.hasPreviousPage ? page.pageInfo.startCursor : undefined;
  } while (selected.length < 2 && before);
  return selected.map(comment => {
    const header = gh(['api', `repos/${REPO}/issues/comments/${comment.databaseId}`, '--jq', '.body | split("\\n") | .[:2] | join("\\n")']);
    const runId = postedRunId(header);
    if (!runId) throw new Error('Latest report metadata cannot establish a posted Explorer run');
    return { runId, url: comment.url };
  });
}

function selectReport(reports, requested) {
  const report = requested === 'latest' ? reports[0] : requested === 'previous' ? reports[1]
    : reports.find(item => item.runId === Number(requested));
  if (!report) throw new Error('Only the current and immediately preceding posted Explorer reports are available');
  return report;
}

function show(dir) {
  const md = path.join(dir, 'report.md');
  console.log(fs.existsSync(md) ? fs.readFileSync(md, 'utf8') : '(no report.md: run ended before the driver finished)');
  console.log(`Results: ${dir}`);
}

async function main() {
  const o = opts(process.argv.slice(2));
  const cmd = o._[0] || 'run';
  if (cmd === 'reports') {
    for (const [index, report] of reportWindow().entries()) console.log(`${index ? 'previous' : 'current'} ${report.runId} ${report.url}`);
    return;
  }
  if (cmd === 'list') {
    for (const r of runs(15)) console.log(`${r.id}  ${r.event.padEnd(17)} ${r.status}/${r.conclusion ?? ''}  ${r.created_at}`);
    return;
  }
  if (cmd === 'status') {
    // One cheap line for scheduled check-ins: newest results plus any run in flight.
    const active = runs(5).filter(r => r.status !== 'completed').map(r => `${r.id} ${r.status} since ${r.created_at}`);
    let line = 'no results yet';
    try {
      const dir = fetchResults('latest');
      const id = path.basename(dir);
      const r = JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8'));
      const a = r.audit;
      line = `results ${id}: app ${r.app?.versionName} | ${r.steps.length} steps | crashes ${r.steps.filter(s => !s.alive).length}`
        + (a ? ` | audit ${a.outcome ?? 'completed'} ${Math.round(a.elapsedMs / 60000)} min | audit log ${a.logBytes ?? 0} B | debug log ${a.debugLog?.bytes ?? 0} B` : '')
        + ` | ${dir}`;
    } catch (error) {
      line = `results unreadable: ${String(error.message).split('\n')[0]}`;
    }
    console.log(`${line} | in flight: ${active.length ? active.join('; ') : 'none'}`);
    return;
  }
  if (cmd === 'watch') {
    const after = o.after ? Number(o.after) : null;
    const initial = reportWindow();
    const initialPost = initial[0]?.url;
    if (after && initial[0]?.runId !== after && (initial[1]?.runId === after || initial[0]?.runId > after)) {
      show(fetchResults(initial[0].runId)); return;
    }
    const deadline = Date.now() + Number(o['timeout-min'] || 115) * 60000;
    while (Date.now() < deadline) {
      let newest;
      try { newest = reportWindow()[0]; } catch { /* Retry temporary metadata failures without opening artifacts. */ }
      if (newest && newest.url !== initialPost) { show(fetchResults(newest.runId)); return; }
      await sleep(60000);
    }
    console.error('No new Explorer report was posted during the wait');
    process.exitCode = 2;
    return;
  }
  if (cmd === 'fetch') {
    show(fetchResults(o._[1] ?? 'latest'));
    return;
  }
  if (cmd === 'run') {
    const id = await dispatch(o);
    console.error(`Run ${id}: https://github.com/${REPO}/actions/runs/${id}`);
    if (o['no-wait']) return;
    const run = await wait(id, o.quiet);
    try {
      show(fetchResults(id));
    } catch (error) {
      console.error(`No results branch for run ${id} (${run.conclusion}). ${error.message.split('\n')[0]}`);
      process.exitCode = 1;
    }
    return;
  }
  throw new Error(`Unknown command ${cmd}`);
}

main().catch(error => {
  console.error(error.message || error);
  process.exit(1);
});
