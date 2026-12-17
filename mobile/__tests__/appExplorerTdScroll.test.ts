import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

test('TD verification and the next tap require the same visible priced offer after scrolling', () => {
  const dir = path.resolve(__dirname, '../tools/app-explorer');
  const driver = pathToFileURL(path.join(dir, 'driver.mjs')).href;
  const replay = `import { findNode } from ${JSON.stringify(driver)};
    import fs from 'node:fs';
    const read = name => JSON.parse(fs.readFileSync(name, 'utf8'));
    const journey = read('scripts/journeys.json');
    const verify = journey.find(s => s.name === 'verify term deposit rates').then.at(-1);
    const tap = journey.find(s => s.name === 'inspect term deposit quote').tap;
    const blank = read('testdata/48959380715-td-scroll.json');
    const priced = read('testdata/48929839008-td-scroll.json');
    const clipped = priced.filter(n => n.id !== 'rate-card-TD' || n.bounds[3] - n.bounds[1] < 95);
    console.log(JSON.stringify([verify, tap].map(sel =>
      [blank, clipped, priced.filter(n => !n.scrollable), priced].map(nodes => findNode(nodes, sel)?.desc ?? null))));`;
  const results = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', replay],
    { cwd: dir, encoding: 'utf8' }));
  expect(results[0]).toEqual([null, null, null, expect.stringContaining('Southern Cross Credit Union, Rate 5.70%')]);
  expect(results[1]).toEqual(results[0]);
});
