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
console.log(JSON.stringify([errorStateOf(nodes),
  errorStateOf(nodes.filter(node => node.text !== 'Next decision')),
  errorStateOf(nodes.filter(node => node.desc !== 'Bank response'))]));`;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' }));
  expect(result).toEqual([null, { text: 'Unavailable', action: false }, { text: 'Unavailable', action: false }]);
});
