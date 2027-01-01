// Targeted screenshot pass. Reads shots.json (max 23 entries, edited by each PR for the
// next run), captures each screen with the explorer driver, then builds thumbnails,
// bounded contact sheets and a flag list so a reviewer reads only what is flagged.
// Usage: node shots.mjs <out dir> [--analyze-only]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { shotCaptureFlags } from './shot-evidence.mjs';
import { buildShotScript, savedPairSeeds } from './shot-plan.mjs';
import { isShotRoute } from './shot-route.cjs';

const out = process.argv[2] || 'explorer-out/shots';
const here = path.dirname(new URL(import.meta.url).pathname);
const manifest = JSON.parse(fs.readFileSync(path.join(here, 'shots.json'), 'utf8')).slice(0, 23);
// Manifest values reach adb and the issue body, so only plain, bounded values are accepted.
const validLabel = label => typeof label === 'string' && /^[a-z0-9 &-]{1,60}$/i.test(label);
const validVisibleNeedle = needle => typeof needle === 'string' && /^[a-z0-9 .%→↑↓&+-]{1,60}$/i.test(needle);
for (const s of manifest) {
  if (!/^[a-z0-9-]{1,40}$/.test(s.name)) throw new Error(`bad shot name: ${s.name}`);
  if (s.updateChangelog !== undefined && !['banner', 'settings'].includes(s.updateChangelog)) throw new Error('bad changelog shot: ' + s.name);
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
const DIAGNOSTIC_FIELD = 'Device / network / rate / product / receipt / error';
const FLAG_TEXT = /unavailable|went wrong|something|error|failed|retry|no data|crash/i;

if (!process.argv.includes('--analyze-only')) {
  const script = buildShotScript(manifest);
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
    const ids = [];
    for (const source of savedPairSeeds(manifest, s)) {
      const seed = report.steps.find(st => st.name === source.tap);
      if (!seed || !seed.alive || seed.error || !seed.savedOfferId) r.flags.push(`could not verify exact saved rate ${source.number}`);
      else ids.push(seed.savedOfferId);
      const recovery = report.steps.find(st => st.name === source.dismissal);
      if (!recovery || !recovery.alive || recovery.error || recovery.settleTimedOut || recovery.anr) r.flags.push(`could not clear first-save prompt after seed ${source.number}`);
      if (source.prompt) {
        const prompt = manifest.find(shot => shot.name === source.prompt);
        const capture = report.steps.find(st => st.name === source.prompt);
        try {
          if (!capture?.alive || capture.error || capture.settleTimedOut || capture.anr
            || shotCaptureFlags(prompt, JSON.parse(fs.readFileSync(path.join(out, 'ui', `${capture.slug}.nodes.json`), 'utf8'))).length) {
            r.flags.push('first saved offer not verified by its prompt');
          }
        } catch {
          r.flags.push('first saved offer not verified by its prompt');
        }
      }
    }
    if (new Set(ids).size !== 2) r.flags.push('two distinct exact saved offers not verified');
    if (process.env.FRESH === 'false') r.flags.push('exact saved pair not verified with retained data');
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
  if (s.name === 'save-alert') {
    const dismissal = report.steps.find(st => st.name === 'save-alert-dismiss-alert');
    if (!dismissal || !dismissal.alive || dismissal.error || dismissal.settleTimedOut || dismissal.anr) r.flags.push('first-save prompt dismissal not verified');
  }
  if (s.updateChangelog) {
    const list = report.steps.find(st => st.name === s.name + '-changelog-list');
    const target = report.steps.find(st => st.name === s.name + '-changelog-target');
    if (list && !list.skipped && (!list.alive || list.error || list.settleTimedOut
      || !target || target.skipped || !target.alive || target.error || target.settleTimedOut)) {
      r.flags.push('offered update changelog did not open both disclosures');
    }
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
    try {
      const capture = JSON.parse(fs.readFileSync(path.join(out, 'ui', `${step.slug}.nodes.json`), 'utf8'));
      r.flags.push(...shotCaptureFlags(s, capture));
    } catch {
      r.flags.push('could not verify screenshot from UI capture');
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
// Keep the primary screenshots and add a separate, bounded sheet only
// for successful captures of a real offered update.
const changelogCaptures = [];
for (const shot of manifest.filter(shot => shot.updateChangelog)) {
  for (const [suffix, why] of [
    ['list', 'Update changelog open with version rows still closed'],
    ['target', 'Target version open with version-specific technical changes'],
  ]) {
    const name = shot.name + '-changelog-' + suffix;
    const step = report.steps.find(step => step.name === name);
    if (!step || step.skipped || !step.alive || step.error || step.settleTimedOut || step.anr) continue;
    const result = { name, why, flags: [] };
    const png = path.join(out, 'screens', step.slug + '.png');
    const thumb = path.join(out, 'thumbs', name + '.jpg');
    if (fs.existsSync(png)) im('convert', [png, '-resize', '240x', '-quality', '55', thumb]);
    if (fs.existsSync(thumb)) result.thumb = true;
    else { result.flags.push('changelog thumbnail missing'); result.keepPng = fs.existsSync(png); }
    changelogCaptures.push(result);
  }
}
const sheets = [];
for (const [i, chunk] of [results.slice(0, 10), results.slice(10, 20), changelogCaptures, results.slice(20, 23)].entries()) {
  const files = chunk.filter(r => r.thumb).flatMap(r => ['-label', `${r.name}${r.flags.length ? ' !' : ''}`, path.join(out, 'thumbs', `${r.name}.jpg`)]);
  if (files.length) im('montage', [...files, '-tile', '5x2', '-geometry', '240x+4+4', '-pointsize', '14', '-quality', '60', path.join(out, `contact-${i + 1}.jpg`)]);
  if (files.length && fs.existsSync(path.join(out, `contact-${i + 1}.jpg`))) sheets.push(i + 1);
  else if (files.length) for (const r of chunk.filter(x => x.thumb)) r.flags.push('contact sheet failed');
}
results.push(...changelogCaptures);
// Full-size PNGs stay out of the results branch; thumbnails and sheets are enough.
if (results.every(r => r.thumb || !r.keepPng)) fs.rmSync(path.join(out, 'screens'), { recursive: true, force: true });
fs.writeFileSync(path.join(out, 'shots-result.json'), JSON.stringify({ count: results.filter(r => r.thumb).length, flagged: results.filter(r => r.flags.length).length, sheets, results }, null, 1));
console.log(`shots: ${results.filter(r => r.thumb).length} captured, ${results.filter(r => r.flags.length).length} flagged`);
