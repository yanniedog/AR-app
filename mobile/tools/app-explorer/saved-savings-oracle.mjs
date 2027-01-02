import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const JOURNEY = 'Saved Savings matches';
const PHASES = {
  reconcile: 'reconcile saved savings matches',
  search: 'narrow saved accounts to an empty search',
  reset: 'reset empty savings view',
  open: 'open a priced matching account',
};

// Same all-capture identity rule as rate_evidence.py displayed_edition.
// Every cold launch must establish the same digest; no date-only, cleared or mixed marker.
export function boundSavedSavingsEdition(log, steps, expected) {
  if (typeof log !== 'string' || !Array.isArray(steps) || !steps.length) return null;
  const chunks = new Map([...log.matchAll(/^===== ([^\n]+) =====\n([\s\S]*?)(?=^===== |$(?![\s\S]))/gm)]
    .map(match => [match[1], match[2]]));
  let active = false, launches = 0, edition = null;
  for (const step of steps) {
    const body = chunks.get(step.slug);
    if (body === undefined) return null;
    if (step.activityStartMs != null && (step.launchKind ?? (step.name === 'warm resume' ? 'warm' : 'cold')) === 'cold') {
      active = false;
      launches += 1;
    }
    for (const match of body.matchAll(/payload-run-date: (shown=\d{4}-\d{2}-\d{2}(?: core=(?:[0-9a-f]{64}|unknown))?|cleared)\b/g)) {
      const exact = /^shown=(\d{4}-\d{2}-\d{2}) core=([0-9a-f]{64})$/.exec(match[1]);
      if (!exact) return null;
      const next = { day: exact[1], coreSha256: exact[2] };
      if (edition && (edition.day !== next.day || edition.coreSha256 !== next.coreSha256)) return null;
      edition = next;
      active = true;
    }
    if (!active) return null;
  }
  if (!launches || !edition || (expected && (edition.day !== expected.day || edition.coreSha256 !== expected.coreSha256))) return null;
  return edition;
}

export function readSavedSavingsOracle(edition) {
  if (!edition) throw new Error('Saved Savings requires a bound native core digest');
  const result = spawnSync(process.execPath, [fileURLToPath(import.meta.url), edition.day, edition.coreSha256],
    { encoding: 'utf8', timeout: 145000, maxBuffer: 1024 * 1024 });
  if (result.error || result.status !== 0) {
    throw new Error('Saved Savings source oracle unavailable: ' + String(result.error?.message || result.stderr || result.status).slice(0, 320));
  }
  const evidence = JSON.parse(result.stdout);
  if (evidence.edition?.day !== edition.day || evidence.edition?.coreSha256 !== edition.coreSha256 ||
      !/^[0-9a-f]{64}$/.test(evidence.detailsSha256) || !/^app-payload-\d{4}-\d{2}-\d{2}-r\d{6}$/.test(evidence.tag) ||
      !['products','banks','rates'].every(key => Number.isSafeInteger(evidence.counts?.[key]) && evidence.counts[key] >= 0) ||
      evidence.branch !== (evidence.counts.rates === 0 ? 'verified_zero' : 'positive_original_assertions') ||
      !evidence.tag.startsWith('app-payload-' + edition.day + '-r') ||
      (evidence.counts.rates === 0 ? evidence.counts.products !== 0 || evidence.counts.banks !== 0 :
        evidence.counts.products < 1 || evidence.counts.banks < 1 || evidence.counts.products > evidence.counts.rates ||
        evidence.counts.banks > evidence.counts.products)) {
    throw new Error('Saved Savings source oracle receipt invalid');
  }
  return evidence;
}

export function savingsRenderedSelector(evidence) {
  const { products, banks, rates } = evidence.counts;
  const n = value => new Intl.NumberFormat('en-AU').format(value);
  return {
    id: `saved-savings-evidence:${evidence.edition.day}:${evidence.tag}:${evidence.edition.coreSha256}:${evidence.detailsSha256}`,
    label: `After saved requirements: ${n(products)} products · ${n(banks)} banks · ${n(rates)} rates`,
  };
}

export function savedSavingsStep(step, evidence) {
  const phase = step.savedSavingsOracle;
  if (step.journey !== JOURNEY || PHASES[phase] !== step.name) throw new Error('Invalid saved Savings oracle phase');
  const { rates } = evidence.counts;
  const summary = savingsRenderedSelector(evidence);
  // Do not replace any current positive assertion with a less restrictive one.
  // Product destination retains navigation-only coverage, not a summary identity claim.
  if (rates > 0) return phase === 'open' ? step : { ...step, then: [...step.then, summary] };
  if (phase === 'open') return null;
  if (phase === 'search') return { ...step, then: [...step.then, summary], gone: [{ id: 'rate-card-Savings' }, { contains: 'Outside standard view' }] };
  const then = [{ label: 'Savings', selected: true }, { label: 'Saved requirements · 5' }, summary,
    { label: 'Visible rates: 0' }, { label: 'Edit saved requirements' }, { label: 'Clear Savings requirements' }];
  return { ...step, then, gone: [...(step.gone == null ? [] : [step.gone].flat()),
    { id: 'rate-card-Savings' }, { contains: 'Outside standard view' }] };
}

async function main() {
  const [day, coreSha256] = process.argv.slice(2);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^[0-9a-f]{64}$/.test(coreSha256)) throw new Error('Invalid native edition');
  // Register only in this dedicated child process. No npm packages or app environment are loaded.
  const { registerHooks, stripTypeScriptTypes } = await import('node:module');
  if (typeof registerHooks !== 'function' || typeof stripTypeScriptTypes !== 'function') throw new Error('Node24 TypeScript support unavailable');
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../src');
  const allowed = new Set([
    'data/profile.ts', 'data/mortgageFacets.ts', 'data/featuresCore.ts', 'data/lvrRange.ts',
    'data/productFactsCore.ts', 'data/standardizedProductDetail.ts', 'lib/productTermsEngine/decimal.ts',
  ].map(p => pathToFileURL(resolve(root, p)).href));
  const entry = pathToFileURL(resolve(root, 'data/profile.ts')).href;
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (allowed.has(specifier)) return { url: specifier, shortCircuit: true };
      if (allowed.has(context.parentURL)) {
        if (!specifier.startsWith('./') && !specifier.startsWith('../')) throw new Error('Unexpected oracle source import');
        const url = new URL(specifier + '.ts', context.parentURL).href;
        if (!allowed.has(url)) throw new Error('Unexpected oracle source dependency');
        return { url, shortCircuit: true };
      }
      return nextResolve(specifier, context);
    },
    load(url, context, nextLoad) {
      if (!allowed.has(url)) return nextLoad(url, context);
      const source = stripTypeScriptTypes(readFileSync(fileURLToPath(url), 'utf8'), { mode: 'transform' });
      return { format: 'module', source, shortCircuit: true };
    },
  });
  let profile;
  try { profile = await import(entry); }
  finally { hooks.deregister(); }
  const proc = spawnSync('python3', ['-B', fileURLToPath(new URL('./saved-savings-edition.py', import.meta.url)), day, coreSha256],
    { encoding: 'utf8', timeout: 130000, maxBuffer: 64 * 1024 * 1024 });
  if (proc.error || proc.status !== 0) throw new Error('Authenticated Savings source unavailable: ' + String(proc.error?.message || proc.stderr || proc.status).slice(0, 320));
  const evidence = JSON.parse(proc.stdout);
  if (evidence.day !== day || evidence.core?.sha256 !== coreSha256 ||
      evidence.core?.tag !== evidence.details?.tag || !/^[0-9a-f]{64}$/.test(evidence.details?.sha256)) throw new Error('Savings source identity mismatch');
  const filters = { ...profile.EMPTY_PROFILE, depositKinds: ['base'],
    accountFeatures: ['CARD_ACCESS', 'NPP_PAYID', 'UNLIMITED_TXNS', 'BILL_PAYMENT'] };
  const matched = profile.profileFilterRows(evidence.rows, filters, 'Savings', evidence.products);
  const counts = { products: new Set(matched.map(row => row.product_key)).size,
    banks: new Set(matched.map(row => row.provider)).size, rates: matched.length };
  process.stdout.write(JSON.stringify({ state: 'source_verified', edition: { day, coreSha256 }, tag: evidence.core.tag,
    detailsSha256: evidence.details.sha256, counts, branch: counts.rates === 0 ? 'verified_zero' : 'positive_original_assertions' }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
