import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

it('treats captured RBA Schedule unavailable as a status fact, not a page-level error', () => {
  const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48273734337-rba-schedule.json'), 'utf8'));
  const url = pathToFileURL(path.join(dir, 'driver.mjs')).href;
  const code = `import { errorStateOf } from ${JSON.stringify(url)};
const nodes = JSON.parse(process.argv[1]);
const changed = (predicate, change) => nodes.map(node => predicate(node) ? {...node, ...change(node)} : node);
const decision = node => node.text === 'Next RBA decision';
const header = node => node.text === 'RBA' && node.cls === 'View' && !node.clickable;
const asx = node => node.desc === 'View ASX market expectations';
// #721: exact Schedule unavailable is always a structured status fact.
console.log(JSON.stringify([errorStateOf(nodes),
  errorStateOf(nodes.filter(node => !decision(node))),
  errorStateOf(nodes.filter(node => !asx(node) || !node.clickable)),
  errorStateOf(changed(header, () => ({clickable: true}))),
  errorStateOf(changed(asx, () => ({enabled: false}))),
  errorStateOf(changed(node => node.text === 'Schedule unavailable', () => ({text: 'Unavailable'})))]));`;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' }));
  expect(result).toEqual([null, null, null, null, null, { text: 'Unavailable', action: false }]);
});

it('keeps soft deep-link starts and detects nested product screens that swallow browse opens', () => {
  const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
  const url = pathToFileURL(path.join(dir, 'driver.mjs')).href;
  const nested = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48273734337-nested-product-after-browse-open.json'), 'utf8'));
  const rates = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48273734337-rates-list.json'), 'utf8'));
  const code = `import { deepLinkAmStart, deepLinkSwallowedByDetail } from ${JSON.stringify(url)};
const nested = JSON.parse(process.argv[1]);
const rates = JSON.parse(process.argv[2]);
console.log(JSON.stringify({
  command: deepLinkAmStart('arrates://browse?section=Mortgage'),
  nested: deepLinkSwallowedByDetail(nested),
  rates: deepLinkSwallowedByDetail(rates),
}));`;
  const result = JSON.parse(execFileSync(process.execPath, [
    '--input-type=module', '-e', code, JSON.stringify(nested.nodes), JSON.stringify(rates.nodes),
  ], { encoding: 'utf8' }));
  expect(result.command).toContain("'arrates://browse?section=Mortgage'");
  expect(result.command).toContain("'com.eyex.australianrates'");
  expect(result.command).not.toContain('--activity-clear-task');
  expect(result.command).not.toContain('--activity-new-task');
  expect(result.nested).toBe(true);
  expect(result.rates).toBe(false);
});
