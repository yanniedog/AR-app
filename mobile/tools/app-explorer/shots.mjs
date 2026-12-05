// Targeted screenshot pass. Reads shots.json (max 20 entries, edited by each PR for the
// next run), captures each screen with the explorer driver, then builds thumbnails,
// two contact sheets and a flag list so a reviewer reads only what is flagged.
// Usage: node shots.mjs <out dir> [--analyze-only]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { appNodes, bottomBarTop, keyboardTop } from './ux-checks.mjs';
import { isShotRoute } from './shot-route.cjs';

const out = process.argv[2] || 'explorer-out/shots';
const here = path.dirname(new URL(import.meta.url).pathname);
const manifest = JSON.parse(fs.readFileSync(path.join(here, 'shots.json'), 'utf8')).slice(0, 20);
// Manifest values reach adb and the issue body, so only plain, bounded values are accepted.
const validLabel = label => typeof label === 'string' && /^[a-z0-9 &-]{1,60}$/i.test(label);
const validVisibleNeedle = needle => typeof needle === 'string' && /^[a-z0-9 .%→↑↓&+-]{1,60}$/i.test(needle);
for (const s of manifest) {
  if (!/^[a-z0-9-]{1,40}$/.test(s.name)) throw new Error(`bad shot name: ${s.name}`);
  if (!isShotRoute(s.open)) throw new Error(`bad shot route: ${s.open}`);
  if (s.scroll !== undefined && !(Number.isInteger(s.scroll) && s.scroll >= 0 && s.scroll <= 10)) throw new Error(`bad shot scroll: ${s.scroll}`);
  if (s.taps !== undefined && (!Array.isArray(s.taps) || s.taps.length > 3 || !s.taps.every(validLabel))) throw new Error(`bad shot taps: ${s.name}`);
  if (s.tapContains !== undefined && (typeof s.tapContains !== 'string' || !/^[a-z0-9 ,._-]{1,40}$/i.test(s.tapContains))) throw new Error(`bad shot tapContains: ${s.name}`);
  if (s.tapId !== undefined && (s.taps !== undefined || typeof s.tapId !== 'string' || !/^[a-z0-9:_-]{1,80}$/i.test(s.tapId))) throw new Error(`bad shot control ID: ${s.name}`);
  if (s.tapContains !== undefined && (s.taps !== undefined || s.tapId !== undefined)) throw new Error(`shot cannot mix tap selectors: ${s.name}`);
  if (s.visibleAction !== undefined && !validLabel(s.visibleAction)) throw new Error(`bad shot action: ${s.name}`);
  if (s.visibleText !== undefined && !validLabel(s.visibleText)) throw new Error(`bad shot text: ${s.name}`);
  if (s.visibleContains !== undefined && !validVisibleNeedle(s.visibleContains)) throw new Error(`bad shot text fragment: ${s.name}`);
  if ([s.visibleAction, s.visibleText, s.visibleContains].filter(value => value !== undefined).length > 1) {
    throw new Error(`shot cannot require multiple visibility selectors: ${s.name}`);
  }
  if (s.seedSavedPair !== undefined && s.seedSavedPair !== true) throw new Error(`bad saved fixture: ${s.name}`);
}
const PKG = 'com.eyex.australianrates';
const DIAGNOSTIC_FIELD = 'Device / network / rate / product / receipt / error';
const MIN_ACTION_HEIGHT_PX = 95; // 48 dp at the audit's 320 dpi, allowing one rounding pixel.
const FLAG_TEXT = /unavailable|went wrong|something|error|failed|retry|no data|crash/i;

if (!process.argv.includes('--analyze-only')) {
  const script = [{ launch: true, name: 'cold start' }];
  for (const s of manifest) {
    if (s.seedSavedPair) {
      script.push({ open: '/browse', name: `${s.name}-seed-open` });
      for (let i = 0; i < 2; i += 1) {
        script.push({ tap: { contains: 'Save,', clickable: true, enabled: true }, scroll: true, name: `${s.name}-seed-${i + 1}` });
      }
    }
    script.push({ open: s.open, name: `${s.name}-open` });
    for (const [i, tap] of (s.taps || []).entries()) {
      script.push({ tap: { label: tap }, scroll: true, name: `${s.name}-tap-${i + 1}` });
    }
    if (s.tapContains) script.push({ tap: { contains: s.tapContains, clickable: true, enabled: true }, scroll: true, name: `${s.name}-tap-contains` });
    if (s.tapId) script.push({ tap: { id: s.tapId, clickable: true }, scroll: true, name: `${s.name}-tap-id` });
    if (s.scroll) script.push({ scroll: 'down', times: s.scroll, name: s.visibleAction || s.visibleText || s.visibleContains ? `${s.name}-scroll` : s.name });
    if (s.visibleAction) script.push({ waitFor: { label: s.visibleAction, clickable: true, enabled: true }, timeout: 8000, name: s.name });
    else if (s.visibleText) script.push({ waitFor: { label: s.visibleText }, timeout: 8000, name: s.name });
    else if (s.visibleContains) script.push({ waitFor: { contains: s.visibleContains }, timeout: 8000, name: s.name });
    else if (!s.scroll) script.push({ wait: 600, name: s.name });
  }
  fs.mkdirSync(out, { recursive: true });
  const scriptPath = path.join(out, 'shots-script.json');
  fs.writeFileSync(scriptPath, JSON.stringify(script));
  fs.rmSync(path.join(out, 'report.json'), { force: true });
  const capture = spawnSync('node', [path.join(here, 'driver.mjs'), '--mode', 'script', '--script', scriptPath, '--out', out, ...(process.env.FRESH === 'false' ? [] : ['--fresh'])], { stdio: 'inherit' });
  if (capture.status !== 0 || !fs.existsSync(path.join(out, 'report.json'))) {
    throw new Error('Screenshot driver did not complete a fresh capture');
  }
}

const report = (() => { try { return JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8')); } catch { return { steps: [] }; } })();
const hasBin = name => { try { execFileSync('which', [name]); return true; } catch { return false; } };
const IM7 = !hasBin('convert') && hasBin('magick');
const im = (cmd, args) => {
  const [bin, pre] = IM7 ? ['magick', [cmd === 'convert' ? [] : [cmd]].flat()] : [cmd, []];
  try { return execFileSync(bin, [...pre, ...args], { encoding: 'utf8' }).trim(); } catch { return ''; }
};
const results = [];
fs.mkdirSync(path.join(out, 'thumbs'), { recursive: true });
for (const s of manifest) {
  const step = report.steps.find(st => st.name === s.name);
  const nav = report.steps.find(st => st.name === `${s.name}-open`);
  const r = { name: s.name, why: s.why, flags: [] };
  // Failures while opening the route count against the shot even if a later step looks healthy.
  if (nav) {
    if (!nav.alive) r.flags.push('app died opening route');
    if (nav.error) r.flags.push(`open error: ${nav.error.slice(0, 80)}`);
    if (nav.settleTimedOut) r.flags.push('open never settled');
    if (nav.anr) r.flags.push('ANR opening route');
    if (nav.log?.errors?.length) r.flags.push(`${nav.log.errors.length} log errors opening`);
  }
  if (s.seedSavedPair) {
    for (let i = 0; i < 2; i += 1) {
      const seed = report.steps.find(st => st.name === `${s.name}-seed-${i + 1}`);
      if (!seed || !seed.alive || seed.error) r.flags.push(`could not seed saved rate ${i + 1}`);
    }
  }
  for (const [i, tap] of (s.taps || []).entries()) {
    const navigation = report.steps.find(st => st.name === `${s.name}-tap-${i + 1}`);
    if (!navigation || !navigation.alive || navigation.error) r.flags.push(`could not tap ${tap}`);
  }
  if (s.tapContains) {
    const navigation = report.steps.find(st => st.name === `${s.name}-tap-contains`);
    if (!navigation || !navigation.alive || navigation.error) r.flags.push(`could not tap contains ${s.tapContains}`);
  }
  if (s.tapId) {
    const navigation = report.steps.find(st => st.name === `${s.name}-tap-id`);
    if (!navigation || !navigation.alive || navigation.error) r.flags.push(`could not tap ${s.tapId}`);
  }
  if (!step) r.flags.push('not captured');
  else {
    if (!step.alive) r.flags.push('app dead');
    if (step.error) r.flags.push(`step error: ${step.error.slice(0, 80)}`);
    if (step.settleTimedOut) r.flags.push('never settled');
    if (step.anr) r.flags.push('ANR');
    if (step.log?.errors?.length) r.flags.push(`${step.log.errors.length} log errors`);
    const bad = (step.visible || []).find(v => v !== DIAGNOSTIC_FIELD && FLAG_TEXT.test(v));
    if (bad) r.flags.push(`text: ${bad.slice(0, 50)}`);
    if (!(step.visible || []).length) r.flags.push('no visible text');
    if (s.visibleAction) {
      try {
        const { nodes, size } = JSON.parse(fs.readFileSync(path.join(out, 'ui', `${step.slug}.nodes.json`), 'utf8'));
        const app = appNodes(nodes, PKG);
        const bottomEdge = Math.min(size[1], bottomBarTop(app, size), keyboardTop(nodes, size));
        const reachable = app.some(({ text, desc, clickable, enabled, bounds: [left, top, right, bottom] }) =>
          (text === s.visibleAction || desc === s.visibleAction) && clickable && enabled
          && left >= 0 && right <= size[0] && top >= 0 && bottom <= bottomEdge && bottom - top >= MIN_ACTION_HEIGHT_PX);
        if (!reachable) r.flags.push(`action unavailable: ${s.visibleAction}`);
      } catch {
        r.flags.push('could not verify action from UI capture');
      }
    }
    const png = path.join(out, 'screens', `${step.slug}.png`);
    if (!fs.existsSync(png)) r.flags.push('no screenshot file');
    if (fs.existsSync(png)) {
      const sd = parseFloat(im('convert', [png, '-colorspace', 'Gray', '-format', '%[fx:standard_deviation]', 'info:']));
      if (!Number.isNaN(sd) && sd < 0.03) r.flags.push(`near blank (sd ${sd.toFixed(3)})`);
      const thumb = path.join(out, 'thumbs', `${s.name}.jpg`);
      im('convert', [png, '-resize', '240x', '-quality', '55', thumb]);
      if (fs.existsSync(thumb)) r.thumb = true;
      else { r.flags.push('thumbnail failed'); r.keepPng = true; }
    }
  }
  results.push(r);
}
const sheets = [];
for (const [i, chunk] of [results.slice(0, 10), results.slice(10, 20)].entries()) {
  const files = chunk.filter(r => r.thumb).flatMap(r => ['-label', `${r.name}${r.flags.length ? ' !' : ''}`, path.join(out, 'thumbs', `${r.name}.jpg`)]);
  if (files.length) im('montage', [...files, '-tile', '5x2', '-geometry', '240x+4+4', '-pointsize', '14', '-quality', '60', path.join(out, `contact-${i + 1}.jpg`)]);
  if (fs.existsSync(path.join(out, `contact-${i + 1}.jpg`))) sheets.push(i + 1);
  else if (files.length) for (const r of chunk.filter(x => x.thumb)) r.flags.push('contact sheet failed');
}
// Full-size PNGs stay out of the results branch; thumbnails and sheets are enough.
if (results.every(r => r.thumb || !r.keepPng)) fs.rmSync(path.join(out, 'screens'), { recursive: true, force: true });
fs.writeFileSync(path.join(out, 'shots-result.json'), JSON.stringify({ count: results.filter(r => r.thumb).length, flagged: results.filter(r => r.flags.length).length, sheets, results }, null, 1));
console.log(`shots: ${results.filter(r => r.thumb).length} captured, ${results.filter(r => r.flags.length).length} flagged`);
