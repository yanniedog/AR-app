import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
const driver = pathToFileURL(path.join(dir, 'driver.mjs')).href;
const captures = ['finished', '16-min', '14-min'].map(label =>
  JSON.parse(fs.readFileSync(path.join(dir, 'testdata', `49198932444-audit-${label}.nodes.json`), 'utf8')));

function gestures(capture: unknown) {
  const code = `import { auditReportSwipeCoordinates } from ${JSON.stringify(driver)};
const { nodes, size } = JSON.parse(process.argv[1]);
console.log(JSON.stringify(['up', 'down'].map(direction => auditReportSwipeCoordinates(nodes, size, direction))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture)], { encoding: 'utf8' }));
}

it.each(captures.slice(0, 2))('starts and ends both gestures inside the captured audit ScrollView', capture => {
  const viewport = capture.nodes.find((n: {cls: string; scrollable: boolean}) => n.cls === 'ScrollView' && n.scrollable);
  expect(viewport.bounds).toEqual([0, 197, 720, 1392]);
  expect(gestures(capture)).toEqual([[360, 376, 360, 1213], [360, 1213, 360, 376]]);
  // The previous 70% down gesture started in bottom navigation at y=1440,
  // and the 90% up gesture started above the content at y=160.
  expect(capture.size[1] * (0.55 + 0.7 / 2)).toBeGreaterThan(viewport.bounds[3]);
  expect(capture.size[1] * (0.55 - 0.9 / 2)).toBeLessThan(viewport.bounds[1]);
});

it('does not swipe the original running-audit overlay with no scrollable viewport', () => {
  expect(captures[2].nodes.some((n: {scrollable: boolean}) => n.scrollable)).toBe(false);
  expect(gestures(captures[2])).toEqual([null, null]);
});

it('does not scroll a different real route even when it has a valid app ScrollView', () => {
  const rates = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48273734337-rates-list.json'), 'utf8'));
  expect(rates.nodes.some((n: {cls: string; scrollable: boolean}) => n.cls === 'ScrollView' && n.scrollable)).toBe(true);
  expect(gestures(rates)).toEqual([null, null]);
});

function reportScreenState(capture: unknown) {
  const code = `import { auditReportScreenState } from ${JSON.stringify(driver)};
const { nodes, size } = JSON.parse(process.argv[1]);
console.log(JSON.stringify(auditReportScreenState(nodes, size)));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture)], { encoding: 'utf8' }));
}

const latestCapture = (slug: string) => JSON.parse(fs.readFileSync(path.join(dir, 'testdata', `49222117879-${slug}.nodes.json`), 'utf8'));

it('recognises the captured native audit header and actual visible controls, not an arbitrary About scroll view', () => {
  const about = latestCapture('131-about');
  const home = latestCapture('132-audit-screen');
  expect(gestures(about)).toEqual([null, null]);
  expect(reportScreenState(about)).toMatchObject({ viewport: null, home: false, results: false });
  expect(reportScreenState(home)).toMatchObject({ viewport: [0, 197, 720, 1392], home: true, running: false });
});

it('finds the finished audit controls below the update banner in run 50556612025', () => {
  const finished = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50556612025-audit-after-completion.nodes.json'), 'utf8'));
  const about = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50556612025-about-update-banner.nodes.json'), 'utf8'));

  expect(reportScreenState(finished)).toMatchObject({ viewport: [0, 395, 720, 1392], home: true, running: false });
  expect(reportScreenState(finished).counter).toBeUndefined();
  expect(gestures(finished)).toEqual([[360, 545, 360, 1242], [360, 1242, 360, 545]]);
  expect(reportScreenState(about)).toMatchObject({ viewport: null, home: false, results: false });
  expect(gestures(about)).toEqual([null, null]);
});

it('recognises the real URL and metric-history viewport while still requiring a reset to the controls', () => {
  const middle = latestCapture('148-audit-finished');
  expect(reportScreenState(middle)).toMatchObject({ viewport: [0, 197, 720, 1392], home: false, running: false, results: true });
  expect(gestures(middle)).toEqual([[360, 376, 360, 1213], [360, 1213, 360, 376]]);
});

it('retains genuine running progress from the final captured overlay', () => {
  const overlay = latestCapture('147-audit-18-min');
  expect(reportScreenState(overlay)).toMatchObject({ viewport: null, home: false, running: true, counter: '2,841 / 2,842', results: false });
  expect(gestures(overlay)).toEqual([null, null]);
});
