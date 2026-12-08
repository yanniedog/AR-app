import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

it('distinguishes the captured Market calendar fact from a page-level error', () => {
  const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47981318010-market-calendar.json'), 'utf8'));
  const url = pathToFileURL(path.join(dir, 'driver.mjs')).href;
  const code = `import { errorStateOf } from ${JSON.stringify(url)};
const nodes = JSON.parse(process.argv[1]);
// Boundary variants change only classifier metadata on the recorded hierarchy,
// using the alternate label declared by the actual Market component.
const changed = (predicate, change) => nodes.map(node => predicate(node) ? {...node, ...change(node)} : node);
const decision = node => node.text === 'Next decision';
const header = node => node.text === 'Market' && node.cls === 'View' && !node.clickable;
console.log(JSON.stringify([errorStateOf(nodes),
  errorStateOf(nodes.filter(node => !decision(node))),
  errorStateOf(nodes.filter(node => node.desc !== 'Bank response')),
  errorStateOf(changed(decision, () => ({text: 'Awaiting decision'}))),
  errorStateOf(changed(header, () => ({clickable: true}))),
  errorStateOf(changed(node => node.desc === 'Bank response', () => ({enabled: false}))),
  errorStateOf(changed(node => node.desc === 'Bank rates', () => ({enabled: false}))),
  errorStateOf(changed(decision, node => ({bounds: [node.bounds[0], node.bounds[1]-30, node.bounds[2], node.bounds[3]-30]}))),
  errorStateOf(changed(decision, node => ({bounds: [node.bounds[0]-1, node.bounds[1], node.bounds[2], node.bounds[3]]})))]));`;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' }));
  const unavailable = { text: 'Unavailable', action: false };
  expect(result).toEqual([null, unavailable, unavailable, null, unavailable, unavailable, unavailable, unavailable, unavailable]);
});
