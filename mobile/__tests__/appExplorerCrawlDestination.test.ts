import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
const driver = pathToFileURL(path.join(dir, 'driver.mjs')).href;
const verdict = pathToFileURL(path.join(dir, 'session-verdict.mjs')).href;
const ux = pathToFileURL(path.join(dir, 'ux-review.mjs')).href;
const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48473018784-crawl-destination.json'), 'utf8'));

function replay(code: string) {
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture)], { encoding: 'utf8' }));
}

test('the actual /market crawl captured Saved, not the Market header or its contents', () => {
  const result = replay(`import { crawlRouteStep, crawlDestinationEvidence } from ${JSON.stringify(driver)};
const c=JSON.parse(process.argv[1]).captures;
const market=crawlRouteStep('/market');
console.log(JSON.stringify({
  wrong:crawlDestinationEvidence(market,c.saved.nodes),
  valid:crawlDestinationEvidence(market,c.market.nodes),
  saved:crawlDestinationEvidence(crawlRouteStep('/watchlist'),c.saved.nodes),
  rates:crawlDestinationEvidence(crawlRouteStep('/browse'),c.rates.nodes),
  aliases:['/search','/banks','/categories','/catalogue','/matches','/node'].map(r=>crawlDestinationEvidence(crawlRouteStep(r),c.rates.nodes)),
  overlap:crawlDestinationEvidence(market,[...c.market.nodes,...c.saved.nodes]),
  unknown:crawlRouteStep('/about')
}));`);
  expect(capture.marketHierarchySha).toBe(capture.watchlistHierarchySha);
  expect(result.wrong).toEqual({ expectedHeader: 'Market', observedHeaders: ['Saved'], verified: false });
  expect(result.valid.verified).toBe(true);
  expect(result.saved.verified).toBe(true);
  expect(result.rates.verified).toBe(true);
  expect(result.aliases.every((item: {verified: boolean}) => item.verified)).toBe(true);
  expect(result.overlap.verified).toBe(false);
  expect(result.unknown).not.toHaveProperty('expectedRouteHeader');
});

test('an unverified route remains a reported coverage failure, not a Market UX measurement', () => {
  const result = replay(`import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { crawlRouteStep, crawlDestinationEvidence } from ${JSON.stringify(driver)};
import { renderSessionCoverage } from ${JSON.stringify(verdict)};
import { reviewRun } from ${JSON.stringify(ux)};
const c=JSON.parse(process.argv[1]);
const step={...c.wrongStep,routeDestination:crawlDestinationEvidence(crawlRouteStep('/market'),c.captures.saved.nodes)};
const report={steps:[step]};
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'crawl-destination-'));
try {
  fs.mkdirSync(path.join(dir,'ui'));
  fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(report));
  fs.writeFileSync(path.join(dir,'ui',step.slug+'.nodes.json'),JSON.stringify(c.captures.saved));
  const review=await reviewRun(dir);
  console.log(JSON.stringify({summary:renderSessionCoverage(report),review}));
} finally {fs.rmSync(dir,{recursive:true,force:true});}`);
  expect(result.summary.join('\n')).toContain('expected Market; observed Saved (audit coverage gap)');
  expect(result.review.screens).toBe(0);
  expect(result.review.perScreen).toEqual([]);
  expect(result.review.unverifiedRouteCaptures).toEqual([{ route: '/market', expectedHeader: 'Market', observedHeaders: ['Saved'], verified: false }]);
  expect(result.review.summaryLines.join('\n')).toContain('UX coverage incomplete: 1 unverified crawl destination');
});

test('destination evidence must agree on both sides of the screenshot and within the settle budget', () => {
  const result = replay(`import { crawlRouteStep, crawlCaptureEvidence } from ${JSON.stringify(driver)};
const c=JSON.parse(process.argv[1]).captures;
const route=crawlRouteStep('market');
console.log(JSON.stringify({
  route,
  canonical:crawlRouteStep('/market'),
  valid:crawlCaptureEvidence(route,c.market.nodes,c.market.nodes,false),
  changed:crawlCaptureEvidence(route,c.market.nodes,c.saved.nodes,false),
  late:crawlCaptureEvidence(route,c.market.nodes,c.market.nodes,true),
  absent:crawlCaptureEvidence(route,c.market.nodes,[],false)
}));`);
  expect(result.route).toEqual(result.canonical);
  expect(result.valid.verified).toBe(true);
  expect(result.changed).toMatchObject({ observedAfterHeaders: ['Saved'], verified: false });
  expect(result.late).toMatchObject({ settleTimedOut: true, verified: false, destinationVerifiedAfterSettleTimeout: true });
  expect(result.absent).toMatchObject({ observedAfterHeaders: [], verified: false });
});

test('the settled Banks legacy route actually lands on Rates in app-v1.0.522', () => {
  const proof = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48313859997-banks-destination.json'), 'utf8'));
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `
import { crawlRouteStep, crawlDestinationEvidence } from ${JSON.stringify(driver)};
const proof=JSON.parse(process.argv[1]);
console.log(JSON.stringify(crawlDestinationEvidence(crawlRouteStep(proof.step.route),proof.nodes)));
`, JSON.stringify(proof)], { encoding: 'utf8' }));
  expect(proof.step.settleTimedOut).toBe(false);
  expect(result).toEqual({ expectedHeader: 'Rates', observedHeaders: ['Rates'], verified: true });
});
