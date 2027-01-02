#!/usr/bin/env node
// Drives an installed AR-app build on an adb-connected Android device or emulator.
// Modes: crawl (every public route plus the primary tabs) and script (JSON steps).
// Output: <out>/report.json, <out>/report.md, <out>/screens/*.png, <out>/ui/*.json,
// <out>/logcat.txt. No dependencies beyond Node and adb.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { computeVerdict, renderOutcome, renderSessionCoverage } from './session-verdict.mjs';
import { auditCompletion, auditCoverageLine, auditOutcomeLine, decodeAuditExport, sourceDuplicateCount, MAX_ENVELOPE_BYTES } from './audit-export.mjs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { boundSavedSavingsEdition, readSavedSavingsOracle, savedSavingsStep, savingsRenderedSelector } from './saved-savings-oracle.mjs';
import { contrastHierarchyEvidence, contrastCaptureEvidence } from './contrast-evidence.mjs';
import { observeSaveAlert, saveAlertEvidence, shotSaveIdentity, systemDialogPresent } from './shot-evidence.mjs';

/** The finished report also displays ratios, such as rendered route coverage. */
export function auditScreenState(labels) {
  const counter = labels.map(label =>
    label.match(/^Checks ([\d,]+ \/ [\d,]+)$/)?.[1] ?? label.match(/^([\d,]+ \/ [\d,]+) Checks$/)?.[1]).find(Boolean);
  const results = !counter && labels.includes('App health audit') &&
    labels.some(label => ['Audit details', 'Route coverage', 'Executed'].includes(label));
  return { counter, results };
}

function auditLabels(nodes) {
  return nodes.filter(node => node.pkg === PKG).flatMap(node => [node.text.trim(), node.desc.trim()]);
}

const PKG = 'com.eyex.australianrates';
const SCHEME = 'arrates';

// The About disclosure also contains an App health audit row. Only the
// actual audit route has the native title above its scrolling content.
// Android can expose that heading as a View when the update banner is present.
function auditReportViewport(nodes, [width, height]) {
  const appNodes = nodes.filter(n => n.pkg === PKG && n.enabled);
  const viewports = appNodes.filter(n => n.cls === 'ScrollView' && n.scrollable)
    .map(n => {
      const [x1, y1, x2, y2] = n.bounds;
      return [Math.max(0, x1), Math.max(0, y1), Math.min(width, x2), Math.min(height, y2)];
    })
    .filter(([x1, y1, x2, y2]) => x2 - x1 >= 48 && y2 - y1 >= 96
      && appNodes.some(n => (n.cls === 'TextView' || n.cls === 'View') && !n.clickable && n.text === 'App health audit'
        && n.bounds[0] >= x1 && n.bounds[2] <= x2 && n.bounds[1] >= 0
        && n.bounds[3] > n.bounds[1] && n.bounds[3] <= y1))
    .sort((a, b) => (b[2] - b[0]) * (b[3] - b[1]) - (a[2] - a[0]) * (a[3] - a[1]));
  return viewports[0] ?? null;
}

function auditReportVisibleLabels(nodes, viewport) {
  if (!viewport) return [];
  const [left, top, right, bottom] = viewport;
  return auditLabels(nodes.filter(n => {
    const [x1, y1, x2, y2] = n.bounds;
    return x1 >= left && x2 <= right && y1 >= top && y2 <= bottom && x2 > x1 && y2 > y1;
  }));
}

export function auditReportScreenState(nodes, size) {
  const viewport = auditReportViewport(nodes, size);
  const visible = auditReportVisibleLabels(nodes, viewport);
  const labels = auditLabels(nodes);
  const home = visible.includes('App health audit') && visible.includes('Last audit');
  const sampled = auditScreenState(labels);
  const running = nodes.some(n => n.pkg === PKG && /^audit-start-(live|local)$/.test(n.id) && !n.enabled)
    || labels.some(t => /^(Loading|Running)/.test(t.trim()))
    || Boolean(sampled.counter && labels.includes('Pause') && labels.includes('Cancel'));
  // A completed idle report can retain a counter label. A running overlay
  // without a report viewport still supplies genuine progress.
  const counter = !viewport || running ? sampled.counter : undefined;
  const results = !counter && (sampled.results || (viewport && !running
    && visible.some(label => ['Audit details', 'Route coverage', 'Executed', 'Audit history'].includes(label))));
  return { viewport, home, running, counter, results: Boolean(results) };
}

// Late post-run collection is evidence, not a second audit or another search.
const isAuditShareLink = value => {
  if (typeof value !== 'string' || value.length >= 300 ||
      !/^https:\/\/paste\.(?:rs|c-net\.org)\/[A-Za-z0-9._~-]+$/.test(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.href === value && parsed.pathname.length > 1 &&
      !['/.', '/..'].includes(parsed.pathname);
  } catch { return false; }
};

function exactUniqueValue(labels, key) {
  const hits = labels.flatMap((label, i) => label === key ? [i] : []);
  return hits.length === 1 ? labels[hits[0] + 1] ?? null : null;
}

// The late path is limited to an observed empty audit history before the tap.
// A partial viewport or an existing historical report cannot establish ownership.
export function retainedAuditEmptyStart(nodes, size, priorUrls) {
  const state = auditReportScreenState(nodes, size);
  if (!state.home || state.running || !state.viewport || systemDialogPresent(nodes) || priorUrls.size !== 0) return false;
  const labels = auditReportVisibleLabels(nodes, state.viewport).filter(Boolean);
  return exactUniqueValue(labels, 'Last audit') === 'No audit history' && labels.includes('Live audit');
}

export function retainedAuditProgress(nodes, size, elapsedMs) {
  const state = auditReportScreenState(nodes, size);
  if (!state.running || !state.counter || systemDialogPresent(nodes) || !Number.isSafeInteger(elapsedMs) || elapsedMs < 0) return null;
  const labels = auditLabels(nodes).filter(Boolean);
  if (!labels.includes('Pause') || !labels.includes('Cancel') ||
      !labels.includes(`Checks ${state.counter}`) || !labels.includes(`${state.counter} Checks`)) return null;
  const match = /^(\d[\d,]*) \/ (\d[\d,]*)$/.exec(state.counter);
  if (!match) return null;
  const done = Number(match[1].replaceAll(',', '')), total = Number(match[2].replaceAll(',', ''));
  return Number.isSafeInteger(done) && Number.isSafeInteger(total) && done > 0 && done < total
    ? { done, total, elapsedMs } : null;
}

export function retainedAuditCapture(nodes, size, priorUrls) {
  const state = auditReportScreenState(nodes, size);
  if (!state.viewport || state.running || systemDialogPresent(nodes)) return null;
  const labels = auditReportVisibleLabels(nodes, state.viewport).filter(Boolean);
  const finishedAt = exactUniqueValue(labels, 'Finished');
  const version = exactUniqueValue(labels, 'Version');
  const build = exactUniqueValue(labels, 'Build');
  const identity = labels.includes('Failed') && exactUniqueValue(labels, 'Report') === 'Partial' &&
    typeof finishedAt === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(finishedAt) &&
    Number.isFinite(Date.parse(finishedAt)) && new Date(Date.parse(finishedAt)).toISOString() === finishedAt &&
    typeof version === 'string' && /^\d+\.\d+\.\d+$/.test(version) &&
    typeof build === 'string' && /^\d+$/.test(build) ? { finishedAt, version, build } : null;
  const links = [...new Set(labels.filter(isAuditShareLink))];
  const hosted = state.results && labels.includes('Executed') && labels.includes('Verified upload') &&
    labels.includes('Uploaded') && labels.includes('Copy paste.rs link') && labels.includes('Copy paste.c-net.org link') &&
    !labels.some(label => /^(Preparing|Uploading|Verifying|Upload uncertain|Upload failed)$/.test(label)) &&
    links.length === 2 && links.every(link => !priorUrls.has(link)) &&
    links.filter(link => link.startsWith('https://paste.rs/')).length === 1 &&
    links.filter(link => link.startsWith('https://paste.c-net.org/')).length === 1 ? links : null;
  return identity || hosted ? { identity, links: hosted } : null;
}

export function retainedAuditSelection(captures, installed, startedAfter, finishedBefore, emptyStart, progress) {
  // The original audit clock is on the device (seconds); the running overlay
  // bounds its first observed positive progress. An older session cannot pass.
  if (!emptyStart || !progress?.first || !progress?.advanced || progress.first.elapsedMs > 30000 ||
      progress.first.elapsedMs >= progress.advanced.elapsedMs || progress.first.total !== progress.advanced.total ||
      progress.first.done >= progress.advanced.done) return null;
  const identities = captures.flatMap(c => c?.identity ? [c.identity] : []);
  const links = captures.flatMap(c => c?.links ? [c.links] : []);
  if (!identities.length || !links.length ||
      captures.findIndex(c => c?.identity) >= captures.findIndex(c => c?.links)) return null;
  if (new Set(identities.map(x => JSON.stringify(x))).size !== 1 ||
      new Set(links.map(x => JSON.stringify([...x].sort()))).size !== 1) return null;
  const identity = identities[0], pair = links[0], end = Date.parse(identity.finishedAt);
  if (identity.version !== installed.versionName || identity.build !== String(installed.versionCode) ||
      !Number.isFinite(startedAfter) || !Number.isFinite(finishedBefore) || end < startedAfter || end > finishedBefore) return null;
  return { identity, links: pair, url: pair.find(link => link.startsWith('https://paste.rs/')),
    startedBy: startedAfter + progress.first.elapsedMs + 1000 };
}

/** Restrict report gestures to the scrollable app viewport, not the navigation bars. */
export function auditReportSwipeCoordinates(nodes, size, direction) {
  if (!['up', 'down'].includes(direction)) return null;
  const viewport = auditReportViewport(nodes, size);
  if (!viewport) return null;
  const [left, top, right, bottom] = viewport;
  const x = Math.round((left + right) / 2);
  const upper = Math.round(top + (bottom - top) * 0.15);
  const lower = Math.round(bottom - (bottom - top) * 0.15);
  return direction === 'up' ? [x, upper, x, lower] : [x, lower, x, upper];
}

// Routes reachable by deep link without parameters (see app/+native-intent.tsx).
export const CRAWL_ROUTES = [
  '/browse', '/watchlist', '/market', '/tools', '/trends', '/search', '/banks', '/bank-behaviour', '/bank-rates',
  '/categories', '/catalogue', '/compare', '/matches', '/calculator', '/projections', '/profile',
  '/research', '/rba', '/rba-response', '/settings', '/about', '/terms', '/privacy', '/third-party-notices',
  '/node', '/passthrough', '/calculation-receipt', '/rate-receipt',
];

// The current primary tab headers are distinct from the persistent bottom
// navigation labels. An adjacent tab's hierarchy is not evidence of landing.
const PRIMARY_HEADERS = ['Rates', 'Saved', 'Market'];
const CRAWL_TAB_DESTINATIONS = {
  '/browse': 'Rates', '/watchlist': 'Saved', '/market': 'Market',
  '/search': 'Rates', '/banks': 'Rates', '/categories': 'Rates',
  '/catalogue': 'Rates', '/matches': 'Rates', '/node': 'Rates',
};
const tabHeader = text => ({ text, cls: 'View', clickable: false, enabled: true });

export function crawlRouteStep(route) {
  route = route.startsWith('/') ? route : '/' + route;
  const header = Object.hasOwn(CRAWL_TAB_DESTINATIONS, route) ? CRAWL_TAB_DESTINATIONS[route] : null;
  return header ? { open: route, name: route, expectedRouteHeader: header,
    then: tabHeader(header), gone: PRIMARY_HEADERS.filter(text => text !== header).map(tabHeader) }
    : { open: route, name: route };
}

export function crawlDestinationEvidence(step, nodes) {
  if (!step.expectedRouteHeader) return null;
  const observedHeaders = PRIMARY_HEADERS.filter(text => findNode(nodes.filter(n => n.pkg === PKG), tabHeader(text)));
  return { expectedHeader: step.expectedRouteHeader, observedHeaders,
    verified: observedHeaders.length === 1 && observedHeaders[0] === step.expectedRouteHeader };
}

export function crawlCaptureEvidence(step, beforeNodes, afterNodes, settleTimedOut) {
  const before = crawlDestinationEvidence(step, beforeNodes);
  if (!before) return null;
  const after = crawlDestinationEvidence(step, afterNodes);
  const lateDestination = settleTimedOut && before.verified && after.verified
    && [beforeNodes, afterNodes].every(nodes => !looksLoading(nodes) && !systemDialogPresent(nodes));
  return { ...before, observedAfterHeaders: after.observedHeaders, settleTimedOut: Boolean(settleTimedOut),
    verified: before.verified && after.verified && !settleTimedOut,
    destinationVerifiedAfterSettleTimeout: lateDestination || undefined };
}

function parseArgs(argv) {
  const args = { mode: 'crawl', out: 'explorer-out', settleTimeoutMs: 20000, coldTimeoutMs: 240000 };
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    const next = () => argv[++i];
    if (key === '--mode') args.mode = next();
    else if (key === '--script') args.script = next();
    else if (key === '--script-json') args.scriptJson = next();
    else if (key === '--out') args.out = next();
    else if (key === '--baseline') args.baseline = next();
    else if (key === '--routes') args.routes = next().split(',').map(s => s.trim()).filter(Boolean);
    else if (key === '--fresh') args.fresh = true;
    else if (key === '--session-baseline') args.sessionBaseline = next();
    else if (key === '--no-session') args.noSession = true;
    else if (key === '--session-script') args.sessionScript = next();
    else if (key === '--audit') args.audit = next();
    else if (key === '--audit-timeout-min') args.auditTimeoutMin = Number(next());
    else throw new Error(`Unknown argument ${key}`);
  }
  return args;
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const MAX_HOSTED_DEBUG_LOG_BYTES = 32 * 1024 * 1024;
const SHARE_POINTER_LIMIT = 300;

function createSharePointerReader() {
  const decoder = new TextDecoder();
  let pointer = '';
  let trailingWhitespace = false;
  const append = text => {
    const token = pointer ? text.trimEnd() : text.trim();
    if ((trailingWhitespace && token) || /\s/.test(token) || pointer.length + token.length >= SHARE_POINTER_LIMIT) {
      pointer = null;
      return;
    }
    pointer += token;
    if (pointer && /\s$/.test(text)) trailingWhitespace = true;
  };
  return {
    write(chunk) {
      if (pointer !== null) append(decoder.decode(chunk, { stream: true }));
    },
    finish() {
      if (pointer !== null) append(decoder.decode());
      return pointer ?? '';
    },
  };
}

/** Follow the share pointer and read the host. Debug checks count bytes without retaining the body. */
export async function fetchUploadedLog(url, { debugLog = false, retainedLinks = null, deadline = Infinity } = {}) {
  const maxBytes = debugLog ? MAX_HOSTED_DEBUG_LOG_BYTES : MAX_ENVELOPE_BYTES;
  let current = url;
  const visited = new Set();
  for (let i = 0; i < 3; i += 1) {
    if (retainedLinks) {
      if (!isAuditShareLink(current) || !retainedLinks.includes(current) || visited.has(current))
        throw new Error('Unobserved or repeated retained audit share link');
      visited.add(current);
    }
    const remaining = Math.min(60000, deadline - Date.now());
    if (remaining <= 0) throw new Error('Hosted log collection deadline elapsed');
    const res = await fetch(current, { signal: AbortSignal.timeout(remaining),
      ...(retainedLinks ? { redirect: 'error' } : {}) });
    if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
    const chunks = [];
    const pointerReader = debugLog ? createSharePointerReader() : null;
    let bytes = 0;
    for await (const chunk of res.body ?? []) {
      bytes += chunk.byteLength;
      if (bytes > maxBytes) throw new Error('Hosted log exceeds the download byte limit');
      if (pointerReader) pointerReader.write(chunk);
      else chunks.push(chunk);
    }
    const body = debugLog ? null : Buffer.concat(chunks, bytes).toString('utf8');
    const pointer = pointerReader?.finish() ?? body?.trim() ?? '';
    if (pointer.length < SHARE_POINTER_LIMIT && /^https:\/\/paste\.(?:rs|c-net\.org)\/[A-Za-z0-9._~-]+$/.test(pointer)) {
      current = pointer;
      continue;
    }
    if (!bytes) throw new Error('Hosted log is empty');
    return { body, bytes, status: res.status, contentUrl: current };
  }
  throw new Error('too many share-link hops');
}

function adb(args, { allowFail = false, timeout = 60000, encoding = 'utf8' } = {}) {
  const res = spawnSync('adb', args, { encoding, timeout, maxBuffer: 64 * 1024 * 1024 });
  if (res.status !== 0 && !allowFail) {
    throw new Error(`adb ${args.join(' ')} failed: ${res.stderr || res.stdout || res.error}`);
  }
  return res.stdout;
}
const sh = (cmd, opts) => adb(['shell', cmd], opts);
export const shellQuote = value => `'${String(value).replaceAll("'", "'\\''")}'`;
/** Soft VIEW start — clear-task wiped mid-session journeys that still needed store state. */
export const deepLinkAmStart = (uri, pkg = PKG) =>
  `am start -W -a android.intent.action.VIEW -d ${shellQuote(uri)} ${shellQuote(pkg)}`;

// ---------- UI hierarchy ----------

const ATTR = /([a-z-]+)="([^"]*)"/g;
function decode(value) {
  return value.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&#10;/g, '\n').replace(/&amp;/g, '&');
}

export function parseHierarchy(xml) {
  const nodes = [];
  for (const match of xml.matchAll(/<node\b([^>]*?)\/?>/g)) {
    const attrs = {};
    for (const [, k, v] of match[1].matchAll(ATTR)) attrs[k] = decode(v);
    const b = /\[(\d+),(\d+)\]\[(\d+),(\d+)\]/.exec(attrs.bounds || '');
    if (!b) continue;
    const [x1, y1, x2, y2] = b.slice(1).map(Number);
    nodes.push({
      text: attrs.text || '',
      desc: attrs['content-desc'] || '',
      id: (attrs['resource-id'] || '').replace(/^.*:id\//, ''),
      cls: (attrs.class || '').split('.').pop(),
      clickable: attrs.clickable === 'true',
      scrollable: attrs.scrollable === 'true',
      checked: attrs.checked === 'true',
      selected: attrs.selected === 'true',
      enabled: attrs.enabled !== 'false',
      pkg: attrs.package || '',
      bounds: [x1, y1, x2, y2],
    });
  }
  return nodes;
}

async function dumpUi(deadline = Infinity) {
  for (let attempt = 0; attempt < 4 && Date.now() < deadline; attempt += 1) {
    const timeout = Math.min(30000, Math.max(1, deadline - Date.now()));
    const out = sh('uiautomator dump --compressed /sdcard/ui.xml 2>&1', { allowFail: true, timeout }) || '';
    const remaining = deadline - Date.now();
    if (remaining <= 0) break;
    if (/dumped to/i.test(out)) {
      const xml = sh('cat /sdcard/ui.xml', { allowFail: true, timeout: Math.min(60000, remaining) }) || '';
      if (xml.includes('<hierarchy')) return { xml, nodes: parseHierarchy(xml) };
    }
    const retryDelay = Math.min(400, deadline - Date.now());
    if (retryDelay > 0) await sleep(retryDelay);
  }
  return { xml: '', nodes: [] };
}

function fingerprint(nodes) {
  return createHash('sha1')
    .update(nodes.map(n => `${n.text}|${n.desc}|${n.id}|${n.cls}|${n.clickable}|${n.scrollable}|${n.selected}|${n.checked}|${n.enabled}|${n.pkg}|${n.bounds.join(',')}`).join('\n'))
    .digest('hex');
}

const LOADING = /^(loading|preparing|downloading|verifying|checking)\b|…$/i;
export function looksLoading(nodes) {
  return nodes.some(n => n.cls === 'ProgressBar' || LOADING.test(n.text) || LOADING.test(n.desc)
    || (n.pkg === PKG && (n.text === 'Filter · Loading' || n.desc === 'Filter · Loading')));
}

/** Only retain non-sensitive proof flags; never persist chooser recipient nodes or screenshots. */
export function nativeShareChooserEvidence(nodes, kind = 'bank-response') {
  const chooser = nodes.filter(node => node.pkg === 'com.android.intentresolver' || node.pkg === 'android');
  const headline = chooser.find(node => node.id === 'headline' && node.text === 'Sharing text');
  if (!headline) return null;
  const preview = chooser.find(node => node.pkg === headline.pkg && node.id === 'content_preview_text');
  const text = preview?.text || '';
  const source = / · Source: \d{1,2} [A-Za-z]{3} \d{4}/.exec(text);
  const rest = source ? text.slice(source.index + source[0].length).trim() : '';
  const header = kind === 'market-changes'
    ? text.startsWith('Changes ·') && text.includes(' · Banks · ')
    : /^(?:Leaderboard · )?RBA · /.test(text) && / · Tracked (?:to|from) /.test(text);
  const rowsValid = kind === 'market-changes' || !rest || (rest.includes('First move: ') && rest.includes('After: ') && rest.includes('Source: '));
  return { package: headline.pkg, headline: headline.text, receiptVerified: Boolean(header && source && rowsValid) };
}

function nativeShareForeground(nodes) {
  if (nodes.some(node => node.pkg === 'com.android.intentresolver')) return true;
  const focus = sh('dumpsys window windows', { allowFail: true, timeout: 3000 }) || '';
  return /mCurrentFocus[^\n]*(?:com\.android\.intentresolver|android[^\n]*ChooserActivity)/.test(focus);
}

const systemDialogs = [];
/** Dismiss system "isn't responding" dialogs; an ANR in this app is recorded as a finding. */
function dismissSystemDialog(nodes) {
  const updateFailed = nodes.find(n => n.text === 'Update failed' && n.id === 'alert_title');
  if (updateFailed) {
    const ok = findNode(nodes, { id: 'button1' }) || findNode(nodes, 'OK');
    systemDialogs.push({ at: new Date().toISOString(), text: updateFailed.text, ours: true });
    if (ok) sh(`input tap ${centre(ok).join(' ')}`);
    return true;
  }
  const anr = nodes.find(n => /isn.t responding/i.test(n.text));
  if (!anr) return false;
  const ours = /australian ?rates|ar app/i.test(anr.text);
  const button = findNode(nodes, ours ? 'Wait' : 'Close app') || findNode(nodes, 'Wait');
  systemDialogs.push({ at: new Date().toISOString(), text: anr.text, ours });
  if (button) sh(`input tap ${centre(button).join(' ')}`);
  return true;
}

/** Body of the screen: below the header and above the tab bar, own package only. */
function bodyOf(nodes) {
  const own = nodes.filter(n => !n.pkg || n.pkg === PKG);
  const height = Math.max(0, ...own.map(n => n.bounds[3]));
  return own.filter(n => {
    const y = (n.bounds[1] + n.bounds[3]) / 2;
    return y > height * 0.12 && y < height * 0.88 && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1];
  });
}
const bodyLabelled = nodes => bodyOf(nodes).filter(n => n.text || n.desc).length;
/** Real content, not chrome: several labelled items, or many nodes when it is mostly graphic. */
const contentful = nodes => { const body = bodyOf(nodes); return !errorStateOf(nodes) && (body.filter(n => n.text || n.desc).length >= 6 || body.length >= 14); };
const isBlank = nodes => nodes.length > 0 && bodyLabelled(nodes) < 2 && bodyOf(nodes).length < 5;
// A modal can leave only its empty containers in several consecutive dumps.
// Continue within the original deadline. A blank final sample still fails.
export const canSettleHierarchy = nodes => nodes.length > 0 && !isBlank(nodes);
/** A healthy body that exposes no accessibility scroll action cannot react to a swipe. */
export const nonScrollableContent = nodes => contentful(nodes) && !bodyOf(nodes).some(n => n.scrollable);

const ERROR_TEXT = /\b(failed|couldn.t|could not|unable to|something went wrong|unavailable|no results|nothing (saved|here|to show)|no saved|no data|error)\b/i;
const ERROR_ACTION = /retry|try again|refresh|reload|clear|reset|edit|change|add /i;
// These are incomplete-data facts, not unavailable screens. Only admit a
// working Market calendar with visible, enabled week controls and an earlier
// observed week. Never use clipped/zero-size rows as containment evidence.
function marketCoverageFacts(nodes, body = bodyOf(nodes)) {
  const facts = new Map();
  const own = n => n.pkg === PKG;
  const positive = n => n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1];
  const encloses = (outer, inner) => positive(outer) && positive(inner) &&
    outer.bounds[0] <= inner.bounds[0] && outer.bounds[1] <= inner.bounds[1] &&
    outer.bounds[2] >= inner.bounds[2] && outer.bounds[3] >= inner.bounds[3];
  const market = nodes.some(n => own(n) && n.text === 'Market' && n.cls === 'View' && !n.clickable && positive(n));
  if (!market) return facts;
  const calendar = nodes.find(n => own(n) && n.id === 'market-calendar' &&
    n.cls === 'ViewGroup' && !n.clickable && positive(n));
  if (!calendar) return facts;
  const calendarNodes = nodes.filter(n => own(n) && n !== calendar && encloses(calendar, n));
  const enabledButton = n => own(n) && n.cls === 'Button' && n.clickable && n.enabled && positive(n);
  const weeks = calendarNodes.filter(n => enabledButton(n) && /^movement-week-\d+$/.test(n.id));
  const selectedWeeks = weeks.filter(n => n.selected);
  const weekIndex = n => Number(n.id.slice('movement-week-'.length));
  if (selectedWeeks.length !== 1 || !selectedWeeks[0].desc.endsWith(' · Distinct banks · Unavailable') ||
      !weeks.some(n => !n.selected && weekIndex(n) < weekIndex(selectedWeeks[0]) &&
        / · Distinct banks · \d+(?: · Partial)?$/.test(n.desc))) return facts;
  const nav = body.some(n => enabledButton(n) && n.desc === 'Bank response') &&
    body.some(n => enabledButton(n) && n.desc === 'Bank rates');
  const share = body.some(n => enabledButton(n) && n.id === 'market-changes-share');
  const labels = new Set(['Distinct banks · Unavailable', 'Banks with 2+ move days · Unavailable']);
  for (const n of body) {
    if (!own(n) || n.cls !== 'TextView' || n.clickable) continue;
    if (nav && share && n.id === 'market-pulse' && n.text === 'Last 7 days · Unavailable · Partial') {
      facts.set(n, n.text);
      continue;
    }
    if (!encloses(calendar, n)) continue;
    if (n.text === 'Unavailable') {
      const row = calendarNodes.find(r => r.cls === 'ViewGroup' && !r.clickable &&
        labels.has(r.desc) && encloses(r, n));
      if (row) facts.set(n, row.desc);
    } else if (/^\d{1,2} [A-Za-z]{3} \d{4} · Unavailable$/.test(n.text) &&
        calendarNodes.some(day => enabledButton(day) && day.selected && day.desc === n.text &&
          !/^movement-week-\d+$/.test(day.id))) {
      facts.set(n, n.text);
    }
  }
  return facts;
}
export const marketCoverageWarningsOf = nodes => [...new Set(marketCoverageFacts(nodes).values())];

/** A visible error or empty state, and whether the screen offers a way to act on it. */
export function errorStateOf(nodes) {
  const body = bodyOf(nodes);
  // Market can render an unavailable calendar fact alongside working
  // navigation and live bank movements. An exact adjacent label in the same
  // column identifies a contextual fact rather than a page-level dead end.
  const market = nodes.some(n => n.pkg === PKG && n.text === 'Market' && n.cls === 'View' && !n.clickable);
  const marketNavigation = body.some(n => n.clickable && n.enabled && n.desc === 'Bank response') &&
    body.some(n => n.clickable && n.enabled && n.desc === 'Bank rates');
  const sameColumnFact = (n, labelRe) => body.some(label => labelRe.test(label.text) &&
    label.bounds[0] === n.bounds[0] && label.bounds[2] === n.bounds[2] &&
    label.bounds[3] <= n.bounds[1] && n.bounds[1] - label.bounds[3] <= 24);
  const contextualCalendar = n => market && marketNavigation && n.text.trim() === 'Unavailable' &&
    sameColumnFact(n, /^(?:Next decision|Awaiting decision)$/);
  // Bank response can show a truthful, per-bank unknown baseline on an otherwise
  // functioning fact sheet. Require the exact unscored row and navigation context;
  // unrelated unavailable text or a missing whole-screen baseline still fails.
  const bankResponse = nodes.some(n => n.pkg === PKG && n.text === 'Bank response' && n.cls === 'View' && !n.clickable);
  const bankResponseNavigation = body.some(n => n.pkg === PKG && n.cls === 'Button' && n.clickable && n.enabled && n.desc === 'Share') &&
    body.some(n => n.pkg === PKG && n.cls === 'Button' && n.clickable && n.enabled && n.desc === 'Bank rates');
  const contextualBankBaseline = n => bankResponse && bankResponseNavigation && n.pkg === PKG &&
    n.cls === 'TextView' && !n.clickable && n.text === 'Baseline unavailable' &&
    body.some(row => row.pkg === PKG && row.cls === 'Button' && row.clickable && row.enabled &&
      row.desc.endsWith(' · Response index Unscored · First move · Baseline unavailable · After · Timing unknown · Expand') &&
      row.bounds[0] <= n.bounds[0] && row.bounds[1] <= n.bounds[1] &&
      row.bounds[2] >= n.bounds[2] && row.bounds[3] >= n.bounds[3]);
  // RBA shows the same unknown schedule as an exact status fact (#721).
  const coverageFacts = marketCoverageFacts(nodes, body);
  const hit = body.find(n => n.text && n.text.length < 120 && !contextualCalendar(n) && !contextualBankBaseline(n)
    && !coverageFacts.has(n)
    && !/^Schedule unavailable$/i.test(n.text.trim())
    && !/^No saved (?:rates|tiers)(?: yet)?$/i.test(n.text.trim()) && ERROR_TEXT.test(n.text));
  if (!hit) return null;
  const action = body.some(n => n.clickable && ERROR_ACTION.test(`${n.text} ${n.desc}`));
  return { text: hit.text.slice(0, 80), action };
}

/** Count labelled items that stayed on screen but moved vertically between two dumps. */
function shiftedBetween(prevNodes, nodes) {
  const prevY = new Map();
  const dup = new Set();
  for (const n of bodyOf(prevNodes)) {
    const k = n.text || n.desc;
    if (!k) continue;
    if (prevY.has(k)) dup.add(k); else prevY.set(k, n.bounds[1]);
  }
  let moved = 0;
  const seen = new Set();
  for (const n of bodyOf(nodes)) {
    const k = n.text || n.desc;
    if (!k || dup.has(k) || seen.has(k)) continue;
    seen.add(k);
    if (prevY.has(k) && Math.abs(prevY.get(k) - n.bounds[1]) >= 24) moved += 1;
  }
  return moved;
}

/**
 * Wait for the screen to stop changing. Besides the settle time it samples what a person would
 * notice: time to first reaction to the input, time to first real content, the longest spinner,
 * layout jumps after content showed, and whether the screen ended blank or in an error state.
 * Samples are one UI dump apart (dumpMs). Scroll steps skip the layout jump count.
 * Explicit back actions finish when a usable hierarchy confirms the requested
 * destination without a loading indicator. Other actions wait for stability.
 */
function mergeLoadingEvidence(target, source) {
  if (Number.isFinite(source?.maxLoadingMs) && source.maxLoadingMs > (target.maxLoadingMs || 0)) {
    target.maxLoadingMs = source.maxLoadingMs;
    if (source.loadingObservedLowerBoundMs == null) delete target.loadingObservedLowerBoundMs;
    else target.loadingObservedLowerBoundMs = source.loadingObservedLowerBoundMs;
  }
  if (Number.isFinite(source?.loadingUnverifiedMs) && source.loadingUnverifiedMs > (target.loadingUnverifiedMs || 0)) {
    target.loadingUnverifiedMs = source.loadingUnverifiedMs;
  }
}

export function createLoadingSamples() {
  const best = { maxLoadingMs: 0, loadingObservedLowerBoundMs: 0, loadingUnverifiedMs: 0 };
  let first = null;
  let span = 0;
  let uncertain = null;
  function observe(end) {
    mergeLoadingEvidence(best, { maxLoadingMs: end - first, loadingObservedLowerBoundMs: span });
  }
  return {
    sample(kind, start, end) {
      if (kind === 'loading') {
        first ??= end;
        // Acquisition time cannot establish when the hierarchy was observed.
        span = Math.max(span, start - first);
        observe(end);
        return;
      }
      if (kind === 'clear') {
        if (first != null) observe(end);
        if (uncertain != null) best.loadingUnverifiedMs = Math.max(best.loadingUnverifiedMs, end - uncertain);
        uncertain = null;
      } else {
        // Failed captures and system dialogs interrupt the verified sequence.
        uncertain ??= first;
      }
      first = null;
      span = 0;
    },
    metrics(now) {
      return { ...best, loadingUnverifiedMs: uncertain == null ? best.loadingUnverifiedMs
        : Math.max(best.loadingUnverifiedMs, now - uncertain) };
    },
  };
}

async function settle(timeoutMs, since = Date.now(), before = null, { scrolling = false, until } = {}) {
  const start = since;
  const deadline = start + timeoutMs;
  let prev = null;
  let last = { xml: '', nodes: [] };
  let stableSince = null;
  let firstSeen = start;
  let responseMs = null;
  let responseLowerBoundMs = 0;
  let firstContentMs = null;
  const loadingSamples = createLoadingSamples();
  let shifts = 0;
  let dumps = 0;
  let dumpTotal = 0;
  let failedDumps = 0;
  let latestDumpUsable = false;
  let finalBackSample = false;
  const metrics = () => {
    return {
      responseMs,
      responseLowerBoundMs,
      firstContentMs,
      ...loadingSamples.metrics(Date.now()),
      shifts,
      blank: latestDumpUsable && isBlank(last.nodes),
      errorState: latestDumpUsable ? errorStateOf(last.nodes) : null,
      waitedMs: Date.now() - start,
      dumpMs: dumps ? Math.round(dumpTotal / dumps) : 0,
      failedDumps,
      latestDumpUsable,
    };
  };
  while (Date.now() < deadline || (until && !finalBackSample)) {
    const dumpStarted = Date.now();
    // A dump started near the deadline may spend its entire budget in adb.
    // Allow one bounded observation to verify an explicit back destination.
    const late = dumpStarted >= deadline;
    if (late) finalBackSample = true;
    const sample = await dumpUi(until ? (late ? dumpStarted + 5000 : deadline) : undefined);
    const dumpFinished = Date.now();
    dumps += 1;
    dumpTotal += dumpFinished - dumpStarted;
    latestDumpUsable = Boolean(sample.xml && sample.nodes.length);
    if (!latestDumpUsable) {
      failedDumps += 1;
      loadingSamples.sample('failed', dumpStarted, dumpFinished);
      prev = null;
      stableSince = null;
      if (!late) await sleep(150);
      continue;
    }
    const prevNodes = last.nodes;
    last = sample;
    if (dismissSystemDialog(last.nodes)) {
      loadingSamples.sample('dialog', dumpStarted, dumpFinished);
      prev = null;
      await sleep(800);
      continue;
    }
    const fp = fingerprint(last.nodes);
    const loading = looksLoading(last.nodes);
    const changed = before == null || fp !== before;
    // A hierarchy reflects an unknown instant inside its acquisition interval. Only
    // an unchanged hierarchy can prove the screen had not yet reacted.
    if (responseMs == null && last.nodes.length) {
      if (changed) responseMs = Date.now() - start;
      else responseLowerBoundMs = Math.max(0, dumpStarted - start);
    }
    if (changed && firstContentMs == null && contentful(last.nodes)) firstContentMs = Date.now() - start;
    else if (!scrolling && firstContentMs != null && prevNodes.length && fp !== prev && shiftedBetween(prevNodes, last.nodes) > 0) shifts += 1;
    loadingSamples.sample(loading ? 'loading' : 'clear', dumpStarted, dumpFinished);
    if (fp !== prev) firstSeen = dumpStarted;
    if (until && !loading && until(last.nodes)) {
      responseMs ??= Date.now() - start;
      return { ...last, settleMs: Math.max(0, firstSeen - start), timedOut: false, ...metrics() };
    }
    if (fp === prev && !loading && canSettleHierarchy(last.nodes)) {
      stableSince ??= Date.now();
      if (!until && Date.now() - stableSince >= 600) {
        return { ...last, settleMs: Math.max(0, firstSeen - start), timedOut: false, ...metrics() };
      }
    } else {
      stableSince = null;
    }
    prev = fp;
    await sleep(150);
  }
  return { ...last, settleMs: Date.now() - start, timedOut: true, ...metrics() };
}

// ---------- selectors ----------

function matches(node, sel) {
  const norm = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
  if (sel.id && node.id !== sel.id) return false;
  if (sel.pkg && node.pkg !== sel.pkg) return false;
  if (sel.cls && node.cls !== sel.cls) return false;
  // The adjacent Save also announces the rate. Only the actual enabled
  // quote can take the user to terms, and a clipped sliver is not tappable.
  if (sel.termDepositQuote && (node.id !== 'rate-card-TD' || node.cls !== 'Button' ||
      !node.clickable || !node.enabled || node.bounds[3] - node.bounds[1] < 95 ||
      !/, (?:Rate|Public payable rate|Calculated payable rate|Last verified pricing) \d+(?:\.\d+)?%/.test(node.desc || ''))) return false;
  // Both mortgage rates must be numeric.
  if (sel.mortgageQuote && (node.cls !== 'Button' || !node.clickable || !node.enabled ||
      node.bounds[3] - node.bounds[1] < 48 ||
      !/, Comparison rate \d+(?:\.\d+)?%/.test(node.desc || '') ||
      !/, Advertised rate \d+(?:\.\d+)?%/.test(node.desc || '') || /^Save,/i.test(node.desc || ''))) return false;
  for (const property of ['clickable', 'selected', 'checked', 'enabled']) {
    if (sel[property] !== undefined && node[property] !== sel[property]) return false;
  }
  if (sel.text && norm(node.text) !== norm(sel.text)) return false;
  if (sel.desc && norm(node.desc) !== norm(sel.desc)) return false;
  const contains = value => norm(node.text).includes(norm(value)) || norm(node.desc).includes(norm(value));
  if (sel.contains && !contains(sel.contains)) return false;
  if (sel.containsAny && !sel.containsAny.some(contains)) return false;
  if (sel.label) {
    const want = norm(sel.label);
    if (norm(node.text) !== want && norm(node.desc) !== want) return false;
  }
  return true;
}

function uiConditions(nodes, required, forbidden) {
  const app = nodes.filter(node => node.pkg === PKG);
  const missing = required.filter(sel => !findNode(app, sel));
  const present = forbidden.filter(sel => findNode(app, sel));
  return { available: app.length > 0, matched: app.length > 0 && !missing.length && !present.length, missing, present };
}

export function backDestination(step, before) {
  const required = [step.then ?? []].flat();
  const forbidden = [step.gone ?? []].flat();
  if (!required.length && !forbidden.length) return undefined;
  const source = uiConditions(before, required, forbidden);
  const beforeFp = fingerprint(before || []);
  return nodes => {
    const next = uiConditions(nodes, required, forbidden);
    if (!source.available || !next.available || !next.matched) return false;
    // Destination was not already true before the gesture (typical Back / Rates).
    if (!source.matched) return true;
    // Persistent chrome can already match a short then (tab label "Saved") before
    // the tap. A changed hierarchy that still matches is the real landing.
    return fingerprint(nodes) !== beforeFp;
  };
}

function noteLateDestination(rec, nodes, destination) {
  if (rec.settleTimedOut && rec.alive && !rec.anr && !rec.error
      && destination?.(nodes) && !looksLoading(nodes) && !systemDialogPresent(nodes)) {
    rec.destinationVerifiedAfterSettleTimeout = true;
  }
}

function normalizeSelector(sel) {
  return typeof sel === 'string' ? { label: sel } : sel;
}

export function findNode(nodes, rawSel) {
  const sel = normalizeSelector(rawSel);
  let hits = nodes.filter(n => matches(n, sel) && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1] &&
    (sel.minHeightPx === undefined || n.bounds[3] - n.bounds[1] >= sel.minHeightPx));
  if (sel.termDepositQuote) {
    // Android clamps partially hidden buttons to their scroll container.
    // A TD button has insets, so either shared vertical edge is suspect.
    const lists = nodes.filter(n => n.pkg === PKG && n.scrollable && n.cls === 'ScrollView');
    hits = hits.filter(({ bounds: [l, t, r, b] }) => lists.some(({ bounds }) =>
      l >= bounds[0] && t > bounds[1] && r <= bounds[2] && b < bounds[3]));
  }
  // FlashList can leave recycled rate rows with a few-pixel clip. Prefer a
  // real touch target so taps and UI assertions do not stick on a sliver.
  const rateNeedle = [sel.contains, ...(sel.containsAny || [])].filter(Boolean).join(' ');
  if (/comparison rate|advertised rate|tier #/i.test(rateNeedle)) {
    const sized = hits.filter(n => (n.bounds[3] - n.bounds[1]) >= 48 && !/^save,/i.test((n.desc || '').trim()));
    if (sized.length) hits = sized;
  }
  // Profile/filter checkboxes expose the label on both a clickable CheckBox
  // (content-desc + checked) and a non-clickable TextView. Prefer the control
  // that actually toggles and carries the checked state.
  if (sel.checked !== undefined) {
    const controls = hits.filter(n => n.clickable);
    if (controls.length) hits = controls;
  }
  return hits[sel.index ?? 0] ?? null;
}

function validPassiveAnchorSelector(sel) {
  return sel && typeof sel === 'object' && !Array.isArray(sel) &&
    Object.keys(sel).sort().join(',') === 'clickable,cls,desc,enabled,minHeightPx,pkg' &&
    sel.pkg === PKG && sel.cls === 'Button' && sel.clickable === true && sel.enabled === true &&
    typeof sel.desc === 'string' && sel.desc.trim().length > 0 &&
    Number.isSafeInteger(sel.minHeightPx) && sel.minHeightPx > 0;
}
function validPassiveTarget(sel) {
  return sel && typeof sel === 'object' && !Array.isArray(sel) && Object.keys(sel).join(',') === 'label' &&
    typeof sel.label === 'string' && sel.label.trim().length > 0;
}
// Android clamps partially visible native controls to viewport edges. A
// positive size or minimum height is insufficient evidence of a full anchor.
// The same strict interior proof is used during search, fallback, final
// capture, and the separately guarded nudge. Ordinary selectors are unchanged.
export function passiveFullAnchorEvidence(nodes, size, anchor) {
  if (!Array.isArray(nodes) || !Array.isArray(size) || size.length !== 2 ||
      size.some(n => !Number.isSafeInteger(n) || n <= 0) || systemDialogPresent(nodes) ||
      !validPassiveAnchorSelector(anchor)) {
    return { anchor: null, reason: 'unusable hierarchy or system dialog' };
  }
  const app = nodes.filter(n => n.pkg === PKG);
  const anchors = app.filter(n => findNode([n], anchor));
  if (anchors.length !== 1) return { anchor: null, reason: 'anchor absent or ambiguous' };
  const bounds = anchors[0].bounds;
  const [width, height] = size;
  const valid = b => Array.isArray(b) && b.length === 4 && b.every(Number.isSafeInteger) &&
    b[0] >= 0 && b[1] >= 0 && b[2] <= width && b[3] <= height && b[2] > b[0] && b[3] > b[1];
  if (!valid(bounds)) return { anchor: null, reason: 'anchor bounds invalid' };
  // Establish a unique enclosing viewport first; a clipped edge in any
  // containing viewport cannot be rescued by picking another enclosing node.
  const containers = app.filter(n => n.enabled && n.scrollable && n.cls === 'ScrollView' &&
    valid(n.bounds) && bounds[0] >= n.bounds[0] && bounds[1] >= n.bounds[1] &&
    bounds[2] <= n.bounds[2] && bounds[3] <= n.bounds[3]);
  if (containers.length !== 1) return { anchor: null, reason: 'anchor viewport absent or ambiguous' };
  const viewport = containers[0].bounds;
  if (!(bounds[0] > viewport[0] && bounds[1] > viewport[1] &&
        bounds[2] < viewport[2] && bounds[3] < viewport[3])) {
    return { anchor: null, reason: 'anchor clipped at viewport edge', bounds, viewport };
  }
  return { anchor: anchors[0], bounds, viewport };
}

// The exact native 720 x 1600 capture showed 14px clipped and a separate
// genuine full heading was 48px. No inferred scaling across other sizes.
export function passiveMeasuredClippedHeading(bounds, size) {
  return Array.isArray(size) && size.length === 2 && size[0] === 720 && size[1] === 1600 &&
    Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isSafeInteger) &&
    bounds[3] > bounds[1] && bounds[3] - bounds[1] <= 14;
}

// The exact TD detail scope is an 80px two-line label in a genuine full capture.
// A later native capture clipped it to 40px at the bottom edge and hid both
// required chart facts; only that source-bound selector gets this tolerance.
function passiveMeasuredClippedTdScope(bounds, size, target, app, viewport, anchorBounds, anchor, stopAt, hit) {
  return target.label === 'Term deposits · Advertised rates · All published rates · Eligibility unverified · New accounts / Rollovers' &&
    Array.isArray(size) && size.length === 2 && size[0] === 720 && size[1] === 1600 &&
    Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isSafeInteger) &&
    bounds[3] > bounds[1] && (bounds[3] - bounds[1] <= 40 ||
      // Actual 406edc5d and 8e71c38 steps 35/36 clipped this same scope
      // to 44px and 46px; actual 92df222e step 36 shows its full 80px extent.
      // Only this exact native route/viewport/heading context admits a
      // positive partial label below its measured full extent, never a full one.
      (bounds[3] - bounds[1] < 80 && bounds[3] === viewport[3] &&
        anchor.desc === 'Show Recorded criteria' && anchor.minHeightPx === 48 &&
        stopAt.label === 'Published product history' && hit.cls === 'TextView' && !hit.desc &&
        app.filter(n => n.text === 'ANZ' && n.cls === 'View' && !n.clickable).length === 1 &&
        !app.some(n => ['RBA rises', 'Insufficient history', 'RBA cuts', 'Published product history'].includes(n.text) ||
          ['RBA rises', 'Insufficient history', 'RBA cuts', 'Published product history'].includes(n.desc)) &&
        app.filter(n => n.enabled && !n.clickable && n.cls === 'View' && n.text === 'Bank behaviour' &&
          Array.isArray(n.bounds) && n.bounds.length === 4 && n.bounds.every(Number.isSafeInteger) &&
          n.bounds[0] === bounds[0] && n.bounds[2] === bounds[2] &&
          n.bounds[1] > anchorBounds[3] && n.bounds[3] < bounds[1] &&
          n.bounds[3] - n.bounds[1] === 48).length === 1));
}

// A genuine ANZ TD capture exhausted the normal search immediately before the
// Negotiation summary, with the exact preceding Fees document and control visible.
// Allow one observation-only gesture from that measured location, never a broad retry.
export function passiveTdNegotiationTailDecision(nodes, size, sel) {
  if (!Array.isArray(nodes) || !Array.isArray(size) || size[0] !== 720 || size[1] !== 1600 ||
      systemDialogPresent(nodes) || !validPassiveAnchorSelector(sel) || sel.desc !== 'Negotiation summary' || sel.minHeightPx !== 48) return false;
  const app = nodes.filter(n => n.pkg === PKG);
  const later = ['Show Recorded criteria', 'Recorded criteria', 'Bank behaviour', 'Published product history', 'Maturity return', 'Show Maturity return'];
  if (app.filter(n => n.text === 'ANZ' && n.cls === 'View' && !n.clickable).length !== 1 ||
      app.some(n => later.includes(n.text) || later.includes(n.desc))) return false;
  const targets = app.filter(n => n.desc === sel.desc || n.text === sel.desc);
  const valid = b => Array.isArray(b) && b.length === 4 && b.every(Number.isSafeInteger) && b[0] < b[2] && b[1] < b[3];
  const containers = app.filter(n => n.enabled && n.scrollable && n.cls === 'ScrollView' && valid(n.bounds));
  if (containers.length !== 1) return false;
  const v = containers[0].bounds;
  if (!(v[0] < 360 && 360 < v[2] && v[1] < 640 && 1120 < v[3])) return false;
  const full = n => n.enabled && valid(n.bounds) && v[0] < n.bounds[0] && v[1] < n.bounds[1] && n.bounds[2] < v[2] && n.bounds[3] < v[3];
  const fees = app.filter(n => full(n) && n.cls === 'TextView' && n.text === 'Fees');
  const documents = app.filter(n => full(n) && n.cls === 'TextView' && n.text === 'saving-transaction-products-tcs.pdf');
  if (fees.length !== 1 || documents.length !== 1) return false;
  const f = fees[0].bounds, d = documents[0].bounds;
  if (f[0] !== d[0] || f[2] !== d[2] || f[3] > d[1] || d[1] - f[3] > 24) return false;
  const checks = app.filter(n => full(n) && n.cls === 'Button' && n.clickable && n.desc === 'Show checks' &&
    n.bounds[0] >= d[0] && n.bounds[2] <= d[2] && n.bounds[1] > d[3] && n.bounds[1] - d[3] <= 100 &&
    (targets.length !== 0 || v[3] - n.bounds[3] <= 48));
  if (!targets.length) return checks.length === 1;
  // The genuine ANZ step 34 capture exposed only 23px of this Button at
  // the bottom edge; a separate full capture measured 99px. Only the
  // already-required 48px admission threshold distinguishes this clipped
  // target. Keep all full-anchor assertions after the one observation swipe.
  if (targets.length !== 1 || checks.length !== 1 ||
      v[0] !== 0 || v[1] !== 395 || v[2] !== 720 || v[3] !== 1392) return false;
  const hit = targets[0], b = hit.bounds;
  return hit.text === '' && hit.desc === sel.desc && hit.cls === 'Button' && hit.enabled &&
    hit.clickable && !hit.scrollable && valid(b) &&
    b[0] === 32 && b[2] === 688 && b[0] === d[0] && b[2] === d[2] &&
    b[1] > checks[0].bounds[3] && b[3] === v[3] &&
    b[3] - b[1] < sel.minHeightPx;
}

// A bounded semantic observation before the pinned TD chart: the actual
// source-ordered controls establish the next section even when the anchor is
// not within the generic bottom tenth. The ordinary viewport/gesture checks
// and all destination assertions remain mandatory.
function passiveTdChartSequence(nodes, size, anchor, target, stopAt, viewport, bounds) {
  if (size[0] !== 720 || size[1] !== 1600 || anchor.desc !== 'Show Recorded criteria' ||
      anchor.minHeightPx !== 48 || stopAt.label !== 'Published product history' ||
      target.label !== 'Term deposits · Advertised rates · All published rates · Eligibility unverified · New accounts / Rollovers' ||
      bounds[1] <= (viewport[1] + viewport[3]) / 2) return false;
  const app = nodes.filter(n => n.pkg === PKG);
  const later = ['RBA rises', 'RBA cuts', 'Insufficient history', 'Published product history', target.label];
  if (app.filter(n => n.text === 'ANZ' && n.cls === 'View' && !n.clickable).length !== 1 ||
      app.some(n => later.includes(n.text) || later.includes(n.desc))) return false;
  // Retained native ANZ capture: the chart heading alone was clipped to one
  // pixel at the bottom edge; its scope and all subsequent markers were absent.
  // Preserve the absent-heading path, or allow only this measured clipped heading.
  const headings = app.filter(n => n.text === 'Bank behaviour' || n.desc === 'Bank behaviour');
  if (headings.length) {
    const heading = headings[0], b = heading.bounds;
    if (headings.length !== 1 || heading.text !== 'Bank behaviour' || heading.desc !== '' ||
        heading.cls !== 'View' || !heading.enabled || heading.clickable || heading.scrollable || !passiveMeasuredClippedHeading(b, size) ||
        bounds[0] !== 32 || bounds[2] !== 688 || b[0] !== bounds[0] || b[2] !== bounds[2] ||
        b[1] <= bounds[3] || b[3] !== 1392 || b[3] !== viewport[3]) return false;
    const containing = app.filter(n => n.enabled && n.scrollable && n.cls === 'ScrollView' &&
      Array.isArray(n.bounds) && n.bounds.length === 4 && n.bounds.every(Number.isSafeInteger) &&
      b[0] >= n.bounds[0] && b[1] >= n.bounds[1] && b[2] <= n.bounds[2] && b[3] <= n.bounds[3]);
    if (containing.length !== 1 || containing[0].bounds !== viewport) return false;
  }
  const prior = ['Negotiation summary', 'Show Maturity return'].map(desc => passiveFullAnchorEvidence(nodes, size,
    { desc, cls: 'Button', clickable: true, enabled: true, minHeightPx: 48, pkg: PKG }));
  return prior.every(q => q.anchor && q.viewport === viewport) &&
    prior[0].bounds[3] < prior[1].bounds[1] && prior[1].bounds[3] < bounds[1];
}

// A passive nudge is a local, single-gesture observation aid, not a search.
export function passiveAnchorNudgeDecision(nodes, size, { anchor, target, stopAt, continueClippedTarget = false }) {
  if (!Array.isArray(nodes) || !Array.isArray(size) || size.length !== 2 ||
      size.some(n => !Number.isSafeInteger(n) || n <= 0) || systemDialogPresent(nodes)) {
    return { swipe: false, reason: 'unusable hierarchy or system dialog' };
  }
  const app = nodes.filter(n => n.pkg === PKG);
  const targetHits = app.filter(n => findNode([n], target));
  // Preserve the old visible-target stop unless this exact observation opts in.
  if (targetHits.length && (!continueClippedTarget || targetHits.length !== 1)) {
    return { swipe: false, reason: 'target already visible' };
  }
  if (findNode(app, stopAt)) return { swipe: false, reason: 'later marker already visible' };
  const full = passiveFullAnchorEvidence(nodes, size, anchor);
  if (!full.anchor) {
    const { anchor: rejected, ...reason } = full;
    return { swipe: false, ...reason };
  }
  const { bounds, viewport } = full;
  const [width, height] = size;
  const bottomGap = viewport[3] - bounds[3];
  let clippedTargetBounds;
  if (targetHits.length) {
    const hit = targetHits[0];
    const b = hit.bounds;
    // The retained heading was only a 14px bottom-edge sliver. Require a
    // single enabled noninteractive heading, below the fully visible anchor,
    // in the same unique viewport, with the lower edge exactly clipped.
    if (!Array.isArray(b) || b.length !== 4 || !b.every(Number.isSafeInteger)) {
      return { swipe: false, reason: 'target already visible' };
    }
    const containing = app.filter(n => n.enabled && n.scrollable && n.cls === 'ScrollView' &&
      Array.isArray(n.bounds) && n.bounds.length === 4 && n.bounds.every(Number.isSafeInteger) &&
      b[0] >= n.bounds[0] && b[1] >= n.bounds[1] && b[2] <= n.bounds[2] && b[3] <= n.bounds[3]);
    if (!hit.enabled || hit.clickable || !['View', 'TextView'].includes(hit.cls) ||
        b[0] <= viewport[0] || b[2] >= viewport[2] || b[1] <= bounds[3] ||
        b[3] !== viewport[3] || (!passiveMeasuredClippedHeading(b, size) && !passiveMeasuredClippedTdScope(b, size, target, app, viewport, bounds, anchor, stopAt, hit)) ||
        containing.length !== 1 || containing[0].bounds !== viewport) {
      return { swipe: false, reason: 'target already visible' };
    }
    clippedTargetBounds = b;
  }
  // Only the final tenth of the containing viewport qualifies. Bound the
  // actual existing 0.3 swipe coordinates to that same visible ScrollView.
  let tdSequence = false;
  if (!clippedTargetBounds && bottomGap > (viewport[3] - viewport[1]) * 0.1) {
    tdSequence = !targetHits.length && passiveTdChartSequence(nodes, size, anchor, target, stopAt, viewport, bounds);
    if (!tdSequence) return { swipe: false, reason: 'anchor not near viewport bottom', bounds, viewport, bottomGap };
  }
  const x = Math.round(width / 2);
  const mid = Math.round(height * 0.55);
  const span = Math.round(height * 0.3 / 2);
  if (x <= viewport[0] || x >= viewport[2] || mid - span <= viewport[1] || mid + span >= viewport[3]) {
    return { swipe: false, reason: 'gesture outside anchor viewport', bounds, viewport, bottomGap };
  }
  if (clippedTargetBounds) {
    return { swipe: true, reason: 'exact bottom-clipped target below full anchor, later marker absent', bounds, viewport, bottomGap, clippedTargetBounds };
  }
  return { swipe: true, reason: tdSequence ? 'exact ordered TD section controls, target and later markers absent' : 'exact near-bottom anchor, target and later marker absent', bounds, viewport, bottomGap };
}

/** Nested product/detail still showing after a browse/tab VIEW — the intent was ignored. */
export function deepLinkSwallowedByDetail(nodes) {
  return Boolean(findNode(nodes, 'Navigate up') && findNode(nodes, 'Calculate') &&
    !findNode(nodes, { contains: 'Temporary filters' }));
}

const centre = n => [Math.round((n.bounds[0] + n.bounds[2]) / 2), Math.round((n.bounds[1] + n.bounds[3]) / 2)];

/** Visible, de-duplicated screen summary an agent can read without the PNG. */
export function summarize(nodes) {
  const items = [];
  const seen = new Set();
  for (const n of nodes) {
    if (n.pkg && n.pkg !== PKG && !/permissioncontroller|android$/.test(n.pkg)) continue;
    const label = n.text || n.desc;
    if (!label && !n.clickable && !n.scrollable) continue;
    const key = `${label}|${n.bounds.join(',')}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const flags = [n.clickable && 'tap', n.scrollable && 'scroll', n.checked && 'on', n.selected && 'sel', !n.enabled && 'off']
      .filter(Boolean).join(',');
    items.push({ label: label.slice(0, 120), id: n.id || undefined, flags: flags || undefined, at: centre(n) });
  }
  return items;
}

/** Raw nodes for the UX review. Editable fields are blanked: the results branch is public. */
function rawNodes(nodes, size) {
  return { size, nodes: nodes.map(n => (n.cls === 'EditText' ? { ...n, text: '', desc: '', redacted: true } : n)) };
}

// ---------- device state ----------

function screenSize() {
  const out = sh('wm size');
  const m = /Override size: (\d+)x(\d+)/.exec(out) || /Physical size: (\d+)x(\d+)/.exec(out);
  return m ? [Number(m[1]), Number(m[2])] : [720, 1600];
}

function visibleKeyboardBounds([width, height]) {
  // UiAutomator may return only the app window even when the screenshot shows the IME.
  let displays;
  try {
    displays = sh('dumpsys -t 2 window displays', { timeout: 2500 });
  } catch {
    return undefined;
  }
  const lines = displays.split('\n').filter(line => /\bInsetsSource id=\S+ type=ime /.test(line));
  if (!lines.length) return undefined;
  const visible = lines.find(line => /\bvisible=true\b/.test(line));
  if (!visible) return lines.every(line => /\bvisible=false\b/.test(line)) ? null : undefined;
  const frame = /\bvisibleFrame=(\[.*?\]\[.*?\])/.exec(visible)?.[1]
    ?? /\bframe=(\[.*?\]\[.*?\])/.exec(visible)?.[1];
  const match = /^\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]$/.exec(frame || '');
  if (!match) return undefined;
  const [left, top, right, bottom] = match.slice(1).map(Number);
  const bounds = [Math.max(0, left), Math.max(0, top), Math.min(width, right), Math.min(height, bottom)];
  return bounds[2] > bounds[0] && bounds[3] > bounds[1] ? bounds : undefined;
}

function appPid() {
  return (sh(`pidof ${PKG}`, { allowFail: true }) || '').trim();
}

export function reconcileCheckboxRetry(first, retry) {
  if (retry.alive && !retry.error) {
    first.recoveredAssertion = first.error;
    delete first.error;
  }
}

/** Clear a checkbox assertion when a late hierarchy update already shows checked. */
export function recoverLateCheckboxAssertion(rec, reason = 'late-checked') {
  if (!rec?.error) return false;
  rec.recoveredAssertion = rec.error;
  rec.lateCheckbox = reason;
  delete rec.error;
  return true;
}

export function processSurvivedBoundaryProbe(beforePid, afterPid) {
  return Boolean(beforePid && afterPid && beforePid === afterPid);
}

export function boundaryProbeTimeoutMs(settleTimeoutMs) {
  return Math.max(20000, Number(settleTimeoutMs) || 0);
}

export function combineBoundaryProbeResults(...probes) {
  const final = { ...(probes.at(-1) || {}) };
  for (const probe of probes) {
    if (probe?.blank) final.blank = true;
    if (probe?.timedOut) final.timedOut = true;
    mergeLoadingEvidence(final, probe);
    if (probe?.errorState && !final.errorState) final.errorState = probe.errorState;
  }
  return final;
}

export function applyBoundaryProbeEvidence(record, probe, beforePid, afterPid) {
  record.alive = processSurvivedBoundaryProbe(beforePid, afterPid);
  if (probe?.blank) record.blank = true;
  if (probe?.timedOut) record.settleTimedOut = true;
  mergeLoadingEvidence(record, probe);
  if (probe?.errorState) record.errorState = probe.errorState;
  return record;
}

function frameStats() {
  const out = sh(`dumpsys gfxinfo ${PKG}`, { allowFail: true }) || '';
  const num = re => Number((re.exec(out) || [])[1] || 0);
  return {
    frames: num(/Total frames rendered: (\d+)/),
    janky: num(/Janky frames: (\d+)/),
    p50: num(/50th percentile: (\d+)ms/),
    p90: num(/90th percentile: (\d+)ms/),
    p99: num(/99th percentile: (\d+)ms/),
  };
}

function memoryKb() {
  const out = sh(`dumpsys meminfo ${PKG} | grep -E "TOTAL PSS|TOTAL:"`, { allowFail: true }) || '';
  const m = /TOTAL(?: PSS)?:\s+(\d+)/.exec(out);
  return m ? Number(m[1]) : null;
}

function stepSlug(n, name) {
  const index = String(n).padStart(3, '0');
  return `${index}-${String(name).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 50).toLowerCase()}`;
}

// Recovery has no screenshot. Sample the edition markers without clearing
// logcat, so the next full capture still sees any errors during cleanup.
function recoveryEditionLog(readLogcat) {
  const tagged = readLogcat(['logcat', '-d', '-v', 'time', 'ReactNativeJS:V', '*:S'], { timeout: 3000 });
  return tagged.split('\n').filter(line => line.includes('payload-run-date:')).join('\n');
}

function drainLogcat() {
  const pid = appPid().split(/\s+/)[0];
  const tagged = adb(['logcat', '-d', '-v', 'time', 'ReactNativeJS:V', 'ReactNative:W', 'AndroidRuntime:E', '*:S'], { allowFail: true }) || '';
  const own = pid ? adb(['logcat', '-d', '-v', 'time', `--pid=${pid}`, '*:W'], { allowFail: true }) || '' : '';
  adb(['logcat', '-c'], { allowFail: true });
  const lines = new Set();
  for (const line of `${tagged}\n${own}`.split('\n')) {
    if (line && !line.startsWith('---------')) lines.add(line);
  }
  return [...lines].sort().join('\n');
}

/** The app's one-line launch timeline (bootTrace.ts): ms since JS start per stage. */
export function bootMarksOf(text) {
  const m = /\[AR warn\] boot: launch ms ([^\n]*)/.exec(text);
  if (!m) return null;
  const out = {};
  for (const pair of m[1].trim().split(/\s+/)) {
    const [k, v] = pair.split('=');
    if (k && /^[a-z][a-z-]{1,23}$/.test(k) && Number.isFinite(Number(v))) out[k] = Number(v);
  }
  return Object.keys(out).length ? out : null;
}

function classifyLog(text) {
  const lines = text.split('\n').filter(Boolean);
  return {
    errors: lines.filter(l => /\s(E|F)\/|FATAL EXCEPTION|ReactNativeJS.*(Error|Exception)/.test(l)).slice(0, 80),
    warnings: lines.filter(l => /\bW\//.test(l)).length,
  };
}

// ---------- runner ----------

export class Explorer {
  constructor(args) {
    this.args = args;
    this.out = path.resolve(args.out);
    fs.mkdirSync(path.join(this.out, 'screens'), { recursive: true });
    fs.mkdirSync(path.join(this.out, 'ui'), { recursive: true });
    this.steps = [];
    this.logAll = '';
    this.size = screenSize();
    this.current = { nodes: [] };
  }

  captureScreen(slug) {
    const before = visibleKeyboardBounds(this.size);
    const png = adb(['exec-out', 'screencap', '-p'], { encoding: 'buffer', allowFail: true });
    const after = visibleKeyboardBounds(this.size);
    const file = path.join(this.out, 'screens', `${slug}.png`);
    if (png?.length) fs.writeFileSync(file, png);
    else fs.rmSync(file, { force: true });
    if (before === undefined || after === undefined) return { keyboardMeasurement: 'unavailable' };
    if (JSON.stringify(before) !== JSON.stringify(after)) return { keyboardMeasurement: 'unstable' };
    return { keyboardBounds: after, keyboardMeasurement: 'measured' };
  }

  async contrastAlignment(slug, nodes, observedAfter = null) {
    // This is evidence only, not a second settle. Do not replace the
    // hierarchy that supplied the original semantic assertions.
    const started = Date.now();
    const after = observedAfter ?? await dumpUi(Date.now() + 5000).catch(() => ({ nodes: [] }));
    let contrastHierarchy = contrastHierarchyEvidence(nodes, after.nodes, this.size);
    if (contrastHierarchy === 'stable') {
      // A second screenshot after the second dump corroborates the retained
      // capture. Do not store this extra screenshot or score it separately.
      try {
        const first = fs.readFileSync(path.join(this.out, 'screens', `${slug}.png`));
        const second = adb(['exec-out', 'screencap', '-p'], { encoding: 'buffer', timeout: 5000 });
        contrastHierarchy = contrastCaptureEvidence(nodes, after.nodes, this.size, first, second);
      } catch {
        contrastHierarchy = 'unavailable';
      }
    }
    return { contrastHierarchy, contrastProbeMs: Date.now() - started };
  }

  async record(name, extra = {}, settleTimeout = this.args.settleTimeoutMs, since = Date.now(), until, { passive = false } = {}) {
    const slug = stepSlug(this.steps.length + 1, name);
    const anrBefore = systemDialogs.filter(d => d.ours).length;
    const before = !passive && this.current.nodes.length ? fingerprint(this.current.nodes) : null;
    // Bind relative-date assertions to the emulator's own day on both sides of
    // every capture, including the non-session screenshots audit.
    const captureDay = sh('date +%F', { allowFail: true })?.trim();
    const settled = await settle(settleTimeout, since, before, { scrolling: Boolean(this.scrollStep), until });
    const appAnr = systemDialogs.filter(d => d.ours).length > anrBefore;
    this.current = settled.latestDumpUsable ? settled : { nodes: [] };
    const keyboard = this.captureScreen(slug);
    // Bracket the screenshot with independent destination observations. The
    // second dump is evidence only, never a second settle budget.
    const routeAfter = extra.expectedRouteHeader
      ? await dumpUi(Date.now() + 5000).catch(() => ({ nodes: [] })) : null;
    const destination = routeAfter
      ? crawlCaptureEvidence(extra, this.current.nodes, routeAfter.nodes, settled.timedOut) : null;
    const screen = summarize(this.current.nodes);
    fs.writeFileSync(path.join(this.out, 'ui', `${slug}.json`), JSON.stringify(screen, null, 1));
    fs.writeFileSync(path.join(this.out, 'ui', `${slug}.nodes.json`), JSON.stringify(rawNodes(this.current.nodes, this.size)));
    const log = drainLogcat();
    this.logAll += `\n===== ${slug} =====\n${log}`;
    const pid = appPid();
    if (this.candidatePricingRoute && name === 'Rates' && settled.timedOut && pid) {
      // Exact existing PID observation, private to this Explorer; never in scored report.
      this.candidateRatesTimeoutPid = this.candidateRatesTimeoutPid === undefined && /^\d+$/.test(pid) ? pid : null;
    }
    const frames = frameStats();
    // Reuse the existing crawl bracket; for other captures collect alignment
    // after the frame sample so this extra observation cannot inflate it.
    const contrast = await this.contrastAlignment(slug, this.current.nodes, routeAfter);
    sh(`dumpsys gfxinfo ${PKG} reset`, { allowFail: true });
    const coverageWarnings = this.sessionFlag && settled.latestDumpUsable
      ? marketCoverageWarningsOf(settled.nodes) : [];
    const step = {
      n: this.steps.length + 1,
      name,
      slug,
      settleMs: settled.settleMs,
      ...keyboard,
      ...contrast,
      settleTimedOut: settled.timedOut,
      responseMs: settled.responseMs ?? undefined,
      responseLowerBoundMs: settled.responseLowerBoundMs ?? undefined,
      firstContentMs: settled.firstContentMs ?? undefined,
      maxLoadingMs: settled.maxLoadingMs || undefined,
      loadingObservedLowerBoundMs: settled.loadingObservedLowerBoundMs,
      loadingUnverifiedMs: settled.loadingUnverifiedMs || undefined,
      blank: settled.blank || undefined,
      waitedMs: settled.waitedMs,
      shifts: settled.shifts || undefined,
      errorState: this.sessionFlag && settled.errorState ? settled.errorState : undefined,
      // Retain incomplete-data facts separately from fatal screen errors.
      marketCoverageWarnings: coverageWarnings.length ? coverageWarnings : undefined,
      deviceDay: captureDay && captureDay === sh('date +%F', { allowFail: true })?.trim() ? captureDay : undefined,
      dumpMs: settled.dumpMs,
      failedUiDumps: settled.failedDumps || undefined,
      session: this.sessionFlag || undefined,
      alive: Boolean(pid),
      anr: appAnr || undefined,
      boot: bootMarksOf(log) || undefined,
      frames,
      memKb: memoryKb(),
      log: classifyLog(log),
      visible: screen.slice(0, 40).map(i => i.label).filter(Boolean),
      ...extra,
    };
    const appNodes = settled.nodes.filter(node => node.pkg === PKG);
    const hero = appNodes.find(node => node.id === 'selected-offer-rate' || node.id?.startsWith('["rate-evidence",'));
    for (const node of appNodes) {
      const label = node.text || node.desc || '';
      if (/Best advertised [↑↓]/i.test(label) ||
          (hero && /[↑↓].*bps.*→/.test(label) && !label.endsWith('→ ' + hero.text))) {
        step.error ??= 'Rate change does not match the selected offer: ' + label;
      }
    }
    if (destination) {
      step.routeDestination = { ...destination, verified: destination.verified && step.alive };
      if (destination.destinationVerifiedAfterSettleTimeout && step.alive && !step.anr && !step.error) {
        step.destinationVerifiedAfterSettleTimeout = true;
      }
      if (!step.routeDestination.verified) {
        step.error ??= step.destinationVerifiedAfterSettleTimeout
          ? 'Crawl settle budget exceeded: ' + destination.expectedHeader + ' tab confirmed'
          : 'Crawl destination not verified: ' + destination.expectedHeader;
      }
      this.current = routeAfter;
    }
    this.steps.push(step);
    const flag = step.alive ? '' : ' CRASHED';
    console.log(`[${slug}] settle ${step.settleMs}ms${settled.timedOut ? ' (timeout)' : ''} jank ${frames.janky}/${frames.frames}${flag}`);
    if (!step.alive) await this.relaunch();
    return step;
  }

  async relaunch() {
    sh(`monkey -p ${PKG} -c android.intent.category.LAUNCHER 1`, { allowFail: true });
    await sleep(3000);
  }

  async launch(name = 'launch', { warm = false } = {}) {
    if (warm) sh('input keyevent 3', { allowFail: true });
    else sh(`am force-stop ${PKG}`, { allowFail: true });
    // Fail the launch if its log boundary cannot be established. The
    // driver records that failure without a slug, invalidating the report.
    adb(['logcat', '-c']);
    const t0 = Date.now();
    const component = (sh(`cmd package resolve-activity --brief ${PKG} | tail -n 1`, { allowFail: true }) || '').trim();
    const out = sh(`am start -W -n ${component.includes('/') ? component : `${PKG}/.MainActivity`}`, { allowFail: true }) || '';
    const total = Number((/TotalTime: (\d+)/.exec(out) || [])[1] || 0);
    const step = await this.record(name, { activityStartMs: total, launchKind: warm ? 'warm' : 'cold' }, this.args.coldTimeoutMs, t0);
    await this.recoverData();
    return step;
  }

  /** If the app lands on its data-unavailable screen, record it, retry once and wait for data. */
  async recoverData() {
    const retry = findNode(this.current.nodes, 'Try again');
    if (!retry || !findNode(this.current.nodes, { contains: 'Data unavailable' })) return;
    this.dataUnavailable = (this.dataUnavailable || 0) + 1;
    const [x, y] = centre(retry);
    sh(`input tap ${x} ${y}`);
    const t0 = Date.now();
    let recovered = false;
    while (Date.now() - t0 < this.args.coldTimeoutMs) {
      const nodes = (await dumpUi()).nodes;
      if (!findNode(nodes, { contains: 'Data unavailable' }) && !looksLoading(nodes) && nodes.length) { recovered = true; break; }
      await sleep(1000);
    }
    await this.record('retry after data unavailable', { recovered, waitedMs: Date.now() - t0, error: recovered ? undefined : 'data still unavailable after retry' }, this.args.coldTimeoutMs);
  }

  async open(route, name, step = {}) {
    const uri = `${SCHEME}://${route.replace(/^\//, '')}`;
    const intentStarted = Date.now();
    sh(deepLinkAmStart(uri), { allowFail: true });
    // Nested product screens can ignore VIEW while MainActivity stays top.
    // One force-stop + re-open recovers without clear-task on every open.
    await sleep(400);
    let nodes = (await dumpUi()).nodes;
    this.current = { nodes };
    if (deepLinkSwallowedByDetail(nodes)) {
      sh(`am force-stop ${PKG}`, { allowFail: true });
      await sleep(400);
      sh(deepLinkAmStart(uri), { allowFail: true });
    }
    // Start settle after intent/recovery so soft-retry dumps do not consume the
    // quiet budget that destination `then`/`gone` still need under slow UI dumps.
    const t0 = Date.now();
    const required = [step.then ?? []].flat(), forbidden = [step.gone ?? []].flat();
    // ActivityManager completing does not establish that Expo Router landed.
    // A same-destination intent may legitimately keep the same hierarchy.
    const until = required.length || forbidden.length
      ? nodes => uiConditions(nodes, required, forbidden).matched : undefined;
    return this.record(name || `open ${route}`, { route, intentMs: t0 - intentStarted, expectedRouteHeader: step.expectedRouteHeader },
      Number.isFinite(step.settleTimeoutMs) ? step.settleTimeoutMs : undefined, t0, until);
  }

  async find(sel, timeoutMs = 8000, match) {
    const start = Date.now();
    const initialNodes = this.current.nodes;
    let nodes = initialNodes;
    while (true) {
      const hit = match ? match(nodes) : findNode(nodes, sel);
      if (hit) return hit;
      if (Date.now() - start > timeoutMs) return null;
      await sleep(300);
      nodes = (await dumpUi()).nodes;
      this.current = { nodes };
    }
  }

  async scrollUntil(sel, maxSwipes = 8, fraction = 0.55, match) {
    for (let i = 0; i <= maxSwipes; i += 1) {
      const nodes = (await dumpUi()).nodes;
      this.current = { nodes };
      const hit = match ? match(nodes) : findNode(nodes, sel);
      if (hit) return hit;
      this.swipe('down', fraction);
      await sleep(500);
    }
    return null;
  }

  swipe(direction, fraction = 0.55) {
    const [w, h] = this.size;
    const x = Math.round(w / 2);
    const span = Math.round(h * fraction / 2);
    const mid = Math.round(h * 0.55);
    const [y1, y2] = direction === 'up' ? [mid - span, mid + span] : [mid + span, mid - span];
    if (direction === 'left' || direction === 'right') {
      const y = Math.round(h / 2);
      const [a, b] = direction === 'left' ? [w * 0.85, w * 0.15] : [w * 0.15, w * 0.85];
      sh(`input swipe ${Math.round(a)} ${y} ${Math.round(b)} ${y} 250`);
      return;
    }
    sh(`input swipe ${x} ${y1} ${x} ${y2} 300`);
  }

  swipeAuditReport(nodes, direction, deadline = Infinity) {
    const coordinates = auditReportSwipeCoordinates(nodes, this.size, direction);
    const remaining = deadline - Date.now();
    if (!coordinates || remaining < 300) return false;
    try {
      sh(`input swipe ${coordinates.join(' ')} 300`, { timeout: Math.min(10000, remaining) });
      return true;
    } catch {
      return false;
    }
  }

  /** Prove an unchanged scroll was a boundary, then restore the captured position. */
  async verifyScrollEnd(direction) {
    try {
      if (nonScrollableContent(this.current.nodes)) return true;
      const boundary = fingerprint(this.current.nodes);
      const reverse = direction === 'down' ? 'up' : direction === 'up' ? 'down'
        : direction === 'left' ? 'right' : 'left';
      const probeTimeoutMs = boundaryProbeTimeoutMs(this.args.settleTimeoutMs);
      const probeStart = Date.now();
      this.swipe(reverse);
      const probe = await settle(probeTimeoutMs, probeStart, boundary, { scrolling: true });
      if (!Number.isFinite(probe.responseMs)) {
        this.current = probe;
        return false;
      }
      const restoreStart = Date.now();
      this.swipe(direction);
      const restore = await settle(probeTimeoutMs, restoreStart, fingerprint(probe.nodes), { scrolling: true });
      this.current = combineBoundaryProbeResults(probe, restore);
      return fingerprint(restore.nodes) === boundary;
    } finally {
      // Boundary probes are diagnostic gestures, not part of the following scripted action.
      sh(`dumpsys gfxinfo ${PKG} reset`, { allowFail: true });
    }
  }

  /** One immediate capture with no settle wait, for screens that never stop changing. */
  async snapshot(name, extra = {}, hierarchyDeadline = Infinity) {
    const slug = stepSlug(this.steps.length + 1, name);
    const { nodes } = await dumpUi(hierarchyDeadline);
    dismissSystemDialog(nodes);
    const keyboard = this.captureScreen(slug);
    const screen = summarize(nodes);
    fs.writeFileSync(path.join(this.out, 'ui', `${slug}.json`), JSON.stringify(screen, null, 1));
    fs.writeFileSync(path.join(this.out, 'ui', `${slug}.nodes.json`), JSON.stringify(rawNodes(nodes, this.size)));
    const log = drainLogcat();
    this.logAll += `\n===== ${slug} =====\n${log}`;
    const step = { n: this.steps.length + 1, name, slug, settleMs: 0, ...keyboard, alive: Boolean(appPid()), frames: frameStats(), memKb: memoryKb(), log: classifyLog(log), visible: screen.slice(0, 40).map(i => i.label).filter(Boolean), ...extra };
    // Audit progress screenshots are deliberately not scored by UX review.
    if (!/^audit (\d|finished|result)/.test(name)) Object.assign(step, await this.contrastAlignment(slug, nodes));
    sh(`dumpsys gfxinfo ${PKG} reset`, { allowFail: true });
    this.steps.push(step);
    console.log(`[${slug}] snapshot${step.alive ? '' : ' CRASHED'}`);
    return { step, nodes };
  }

  /** Open the in-app audit exactly as a person would and start it. */
  async openAudit() {
    await this.open('/about', 'about');
    let row = await this.scrollUntil('App health audit', 6);
    if (!row) {
      const diag = await this.scrollUntil('Diagnostics', 6);
      if (diag) { sh(`input tap ${centre(diag).join(' ')}`); await sleep(800); }
      row = await this.scrollUntil('App health audit', 6);
    }
    if (!row) return this.record('audit entry', { error: 'App health audit row not found' });
    const t0 = Date.now();
    sh(`input tap ${centre(row).join(' ')}`);
    return this.record('audit screen', {}, 60000, t0);
  }

  /** Cancel a running audit so its overlay releases the UI; force-stop and relaunch if it will not end. */
  async cancelAudit() {
    const cancel = await this.find('Cancel', 3000);
    if (cancel) sh(`input tap ${centre(cancel).join(' ')}`);
    const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      await sleep(2000);
      const { nodes } = await dumpUi();
      if (nodes.length && !auditScreenState(auditLabels(nodes)).counter) return;
    }
    sh(`am force-stop ${PKG}`, { allowFail: true });
    await this.relaunch();
    await sleep(10000);
  }

  /** About > Debug log > Upload and copy link, then check the hosted text. */
  async uploadDebugLog() {
    if (!appPid()) { await this.relaunch(); await sleep(10000); }
    await this.open('/about', 'about for debug log');
    let row = await this.scrollUntil('Debug log', 6);
    if (!row) {
      const diag = await this.scrollUntil('Diagnostics', 6);
      if (diag) { sh(`input tap ${centre(diag).join(' ')}`); await sleep(800); }
      row = await this.scrollUntil('Debug log', 6);
    }
    if (!row) return { error: 'Debug log row not found' };
    sh(`input tap ${centre(row).join(' ')}`);
    await this.record('debug log screen', {}, 60000);
    const urlsIn = nodes => nodes.map(n => `${n.text} ${n.desc}`).join('\n').match(/https:\/\/paste\.(?:rs|c-net\.org)\/[A-Za-z0-9._~-]+/g) || [];
    const priorUrls = new Set(urlsIn(this.current.nodes));
    const upload = await this.scrollUntil('Upload and copy link', 8);
    if (!upload) return { error: 'Upload and copy link not found' };
    for (const u of urlsIn((await dumpUi()).nodes)) priorUrls.add(u);
    sh(`input tap ${centre(upload).join(' ')}`);
    await sleep(1500);
    const dialog = (await dumpUi()).nodes;
    const confirm = findNode(dialog, { id: 'button1' }) || findNode(dialog, 'Upload') || findNode(dialog, 'Continue') || findNode(dialog, 'OK');
    if (confirm) sh(`input tap ${centre(confirm).join(' ')}`);
    const t0 = Date.now();
    let url = null;
    while (!url && Date.now() - t0 < 5 * 60000) {
      await sleep(3000);
      const nodes = (await dumpUi()).nodes;
      const busy = nodes.some(n => /^(Preparing|Uploading|Verifying)/.test(n.text.trim()));
      const fresh = urlsIn(nodes).find(u => !priorUrls.has(u));
      if (fresh && !busy) url = fresh;
    }
    await this.snapshot('debug log uploaded', { debugLogUrl: url, error: url ? undefined : 'debug log upload URL not shown' });
    const result = { url, uploadMs: Date.now() - t0 };
    if (url) {
      try {
        const { bytes, status, contentUrl } = await fetchUploadedLog(url, { debugLog: true });
        result.status = status;
        result.contentUrl = contentUrl;
        result.bytes = bytes;
      } catch (error) {
        if (Number.isInteger(error?.status)) result.status = error.status;
        result.error = String(error.message || error);
      }
    }
    return result;
  }

  /** Run the full audit (live or local), follow it to the end and collect the uploaded log. */
  async runAudit(kind = 'live', timeoutMin = 90) {
    sh('svc power stayon true', { allowFail: true });
    sh('settings put system screen_off_timeout 2147483647', { allowFail: true });
    const entry = await this.openAudit();
    if (entry.error) return;
    const upload = findNode(this.current.nodes, 'Public upload');
    if (upload && !upload.checked) {
      const sw = this.current.nodes.find(n => /Switch/.test(n.cls) && Math.abs(centre(n)[1] - centre(upload)[1]) < 60);
      if (sw && !sw.checked) { sh(`input tap ${centre(sw).join(' ')}`); await sleep(500); }
    }
    const startSel = kind === 'local' ? [{ id: 'audit-start-local' }, 'Local audit'] : [{ id: 'audit-start-live' }, 'Live audit'];
    let start = null;
    for (const sel of startSel) start = start || await this.find(sel, 3000);
    if (!start) return this.record('audit start', { error: `${kind} audit button not found` });
    const priorUrls = new Set(this.current.nodes.map(n => `${n.text} ${n.desc}`).join('\n').match(/https:\/\/paste\.(?:rs|c-net\.org)\/[A-Za-z0-9._~-]+/g) || []);
    const emptyStart = kind === 'live' && retainedAuditEmptyStart(this.current.nodes, this.size, priorUrls);
    const installedBeforeAudit = appVersion();
    const lateProgress = { first: null, advanced: null };
    const deviceSeconds = Number(sh('date +%s', { allowFail: true })?.trim());
    const t0 = Date.now();
    const startedAfter = Number.isSafeInteger(deviceSeconds) && deviceSeconds > 0
      ? deviceSeconds * 1000 : Math.floor(t0 / 1000) * 1000;
    sh(`input tap ${centre(start).join(' ')}`);
    console.log(`Audit (${kind}) started`);
    const deadline = t0 + timeoutMin * 60000;
    let lastShot = 0;
    let url = null;
    let outcome = null;
    let scan = null;
    let lastCounter = null;
    let lastProgressAt = Date.now();
    const stallMs = 12 * 60000;
    while (Date.now() < deadline) {
      await sleep(Math.min(5000, Math.max(0, deadline - Date.now())));
      const { nodes } = await dumpUi(deadline);
      if (Date.now() >= deadline) break;
      if (dismissSystemDialog(nodes)) continue;
      if (!appPid()) {
        outcome = 'app crashed';
        await this.snapshot('audit crashed', { error: 'app process died during audit', auditElapsedMs: Date.now() - t0 });
        await this.relaunch();
        await this.record('relaunch after audit crash', {}, 60000);
        await this.openAudit();
        break;
      }
      const texts = auditLabels(nodes);
      const found = (texts.join('\n').match(/https:\/\/paste\.(?:rs|c-net\.org)\/[A-Za-z0-9._~-]+/g) || []).find(u => !priorUrls.has(u));
      if (found) url = found;
      if (texts.some(t => /Audit runner failed/.test(t))) outcome = 'runner failed';
      if (texts.some(t => /Audit cancelled/.test(t))) outcome = 'cancelled';
      const uploading = texts.some(t => /^(Preparing|Uploading|Verifying)$/.test(t));
      const uploadOutcome = texts.includes('Upload uncertain') ? 'result upload uncertain'
        : texts.includes('Upload failed') ? 'result upload failed' : null;
      const { viewport, home, running, counter, results } = auditReportScreenState(nodes, this.size);
      if (emptyStart && !lateProgress.advanced) {
        const progress = retainedAuditProgress(nodes, this.size, Date.now() - t0);
        if (progress && !lateProgress.first) lateProgress.first = progress;
        else if (progress && progress.total === lateProgress.first?.total && progress.done > lateProgress.first.done)
          lateProgress.advanced = progress;
      }
      if (counter) {
        if (counter !== lastCounter || scan) lastProgressAt = Date.now();
        lastCounter = counter;
        scan = null;
      } else if (uploading) {
        lastProgressAt = Date.now();
      }
      if (!scan && (results || (home && !running && Date.now() - t0 > 30000))) {
        // The first post-run sample can be the idle controls or a report
        // halfway down the page; in the latter case search upwards first.
        scan = { direction: home ? 'down' : 'up', swipes: 0, changed: false, previousCapture: null, missingSince: null };
        lastProgressAt = Date.now();
      }
      if (Date.now() - lastShot > 60000) {
        lastShot = Date.now();
        await this.snapshot(`audit ${Math.round((Date.now() - t0) / 60000)} min`, { auditElapsedMs: Date.now() - t0 }, deadline);
      }
      if (url && !uploading) break;
      if (outcome) break;
      if (scan) {
        if (!uploading && uploadOutcome) {
          outcome = uploadOutcome;
          break;
        }
        if (Date.now() - lastProgressAt > stallMs) {
          outcome = 'result report scan incomplete';
          break;
        }
        if (uploading) continue;
        if (viewport && scan.previousCapture !== null) {
          scan.changed ||= fingerprint(nodes) !== scan.previousCapture;
          scan.previousCapture = null;
        }
        if (home && scan.direction === 'up') {
          scan = { direction: 'down', swipes: 0, changed: false, previousCapture: null, missingSince: null };
        }
        if (scan.swipes >= 14) {
          outcome = scan.direction === 'down' && scan.changed ? 'result export not found' : 'result report scan incomplete';
          break;
        }
        if (this.swipeAuditReport(nodes, scan.direction, deadline)) {
          scan.previousCapture = fingerprint(nodes);
          scan.swipes += 1;
          scan.missingSince = null;
        } else {
          scan.missingSince ??= Date.now();
          if (Date.now() - scan.missingSince > 60000) {
            outcome = 'result report viewport unavailable';
            break;
          }
        }
        continue;
      }
      if (Date.now() - lastProgressAt > stallMs) {
        outcome = `stalled at ${lastCounter ?? 'start'}`;
        await this.snapshot('audit stalled', { error: outcome, auditElapsedMs: Date.now() - t0 });
        await this.cancelAudit();
        break;
      }
    }
    const elapsedMs = Date.now() - t0;
    if (!url && !outcome && scan) outcome = 'result report scan incomplete';
    const collectionDeadline = Date.now() + 120000;
    const final = await this.snapshot('audit finished', { auditElapsedMs: elapsedMs, auditUrl: url, auditOutcome: outcome, error: url ? undefined : `no uploaded log URL (${outcome || 'timeout or upload failure'})` }, collectionDeadline);
    // Capture the result screen top to bottom. Both the reset and capture
    // hierarchy reads share a finite post-audit collection budget.
    const lateCaptures = [];
    const mayRecoverLate = kind === 'live' && emptyStart && !!lateProgress.first && !!lateProgress.advanced &&
      lateProgress.first.elapsedMs <= 30000 && Number.isSafeInteger(deviceSeconds) && deviceSeconds > 0 &&
      !url && outcome === 'result export not found';
    const retainLate = capture => {
      if (mayRecoverLate && capture.step.alive && !capture.step.keyboardBounds) {
        const evidence = retainedAuditCapture(capture.nodes, this.size, priorUrls);
        if (evidence) lateCaptures.push(evidence);
      }
    };
    retainLate(final);
    let reportNodes = final.nodes;
    for (let i = 0; i < 14 && Date.now() < collectionDeadline && !auditReportScreenState(reportNodes, this.size).home; i += 1) {
      if (!this.swipeAuditReport(reportNodes, 'up', collectionDeadline)) break;
      await sleep(400);
      reportNodes = (await dumpUi(collectionDeadline)).nodes;
    }
    for (let i = 0; i < 12 && Date.now() < collectionDeadline && auditReportViewport(reportNodes, this.size); i += 1) {
      const capture = await this.snapshot(`audit result ${i + 1}`, {}, collectionDeadline);
      retainLate(capture);
      if (!this.swipeAuditReport(capture.nodes, 'down', collectionDeadline)) break;
      await sleep(400);
      reportNodes = capture.nodes;
    }
    const audit = { kind, url, outcome, elapsedMs, visibleOutcome: final.step.visible.slice(0, 20) };
    const late = mayRecoverLate && retainedAuditSelection(lateCaptures, installedBeforeAudit,
      startedAfter, startedAfter + elapsedMs + 120000, emptyStart, lateProgress);
    if (late) {
      // Use only the already-observed pair, once, within the original fetch allowance.
      // No retry, speculative host, extra gesture or extra audit.
      audit.lateExportRecovery = { status: 'candidate', originalOutcome: outcome,
        originalError: final.step.error, identity: late.identity, progress: lateProgress };
    }
    if (url || late) {
      try {
        const lateDeadline = late ? Date.now() + 60000 : Infinity;
        const { body, status, contentUrl } = late
          ? await fetchUploadedLog(late.url, { retainedLinks: late.links, deadline: lateDeadline })
          : await fetchUploadedLog(url);
        audit.logStatus = status;
        const exported = decodeAuditExport(body);
        const exportStarted = Date.parse(exported.completion?.startedAt);
        // A finished report can be the first hierarchy sampled after tapping
        // Start. Its export still has to belong to the audit just started.
        if (!late && (exportStarted < startedAfter || (!lastCounter && !Number.isFinite(exportStarted)))) {
          audit.url = null;
          audit.outcome = 'result export freshness unverified';
          final.step.auditUrl = null;
          final.step.auditOutcome = audit.outcome;
          final.step.error = audit.outcome;
          throw new Error(audit.outcome);
        }
        if (late) {
          const remaining = lateDeadline - Date.now();
          if (remaining <= 0) throw new Error('Retained audit identity deadline elapsed');
          const installedNow = appVersion(remaining);
          if (Date.now() >= lateDeadline) throw new Error('Retained audit identity deadline elapsed');
          const completion = auditCompletion(exported);
          if (!Number.isFinite(exportStarted) || exportStarted < startedAfter || exportStarted > late.startedBy ||
              exported.completion?.finishedAt !== late.identity.finishedAt || exportStarted > Date.parse(late.identity.finishedAt) ||
              exported.app?.version !== late.identity.version || String(exported.app?.build) !== late.identity.build ||
              installedNow.versionName !== installedBeforeAudit.versionName || installedNow.versionCode !== installedBeforeAudit.versionCode ||
              completion?.outcome !== 'failed' ||
              ![completion.collectionComplete, completion.coverageComplete, completion.detailsComplete].some(value => value === false))
            throw new Error('Retained audit export identity unverified');
        }
        audit.logContentUrl = contentUrl;
        fs.writeFileSync(path.join(this.out, 'audit-log.txt'), body);
        audit.logBytes = Buffer.byteLength(body);
        audit.sourceDuplicateItemsRemoved = sourceDuplicateCount(exported);
        const completion = auditCompletion(exported);
        if (completion) audit.completion = completion;
        else audit.logError = 'Audit export did not include a recognised completion outcome';
        if (late) {
          audit.url = late.url;
          audit.outcome = 'verified late export: failed partial audit';
          audit.lateExportRecovery.status = 'verified';
          final.step.auditUrl = late.url;
          final.step.auditOutcome = audit.outcome;
          // session-verdict scores step.error, not audit.completion. The export
          // is recovered, but the actual failed audit must remain a failure.
          final.step.error = audit.outcome;
        }
      } catch (error) {
        audit.logError = String(error.message || error);
        if (late) audit.lateExportRecovery.status = 'unverified';
      }
    }
    try {
      audit.debugLog = await this.uploadDebugLog();
    } catch (error) {
      audit.debugLog = { error: String(error.message || error) };
    }
    this.audit = audit;
    fs.writeFileSync(path.join(this.out, 'audit.json'), JSON.stringify(audit, null, 2));
    console.log(`Audit ${kind}: ${audit.url ? `log ${audit.logBytes ?? '?'} bytes from ${audit.url}` : 'no log URL'} after ${Math.round(elapsedMs / 1000)} s`);
  }

  async recoverJourney(step, device = {
    read: dumpUi,
    readLogcat: adb,
    tap: (node, timeout) => sh(`input tap ${centre(node).join(' ')}`, { timeout }),
  }) {
    const started = Date.now();
    const deadline = started + 10000;
    const required = [step.then ?? []].flat();
    const forbidden = [step.gone ?? []].flat();
    const restored = () => Date.now() < deadline && !systemDialogPresent(this.current.nodes)
      && uiConditions(this.current.nodes, required, forbidden).matched;

    this.current = await device.read(deadline);
    const node = findNode(this.current.nodes, step.tap);
    let tapped = false;
    if (!restored() && node && !systemDialogPresent(this.current.nodes) && Date.now() < deadline) {
      try {
        await device.tap(node, Math.max(1, deadline - Date.now()));
        tapped = true;
        do {
          this.current = await device.read(deadline);
          if (restored()) break;
          const delay = Math.min(150, deadline - Date.now());
          if (delay > 0) await sleep(delay);
        } while (Date.now() < deadline);
      } catch {
        // Keep an unverified recovery visible to the next journey.
      }
    }
    const recovered = restored();
    const observed = this.current.nodes.some(node => node.pkg === PKG);
    const record = {
      n: this.steps.length + 1, name: step.name, session: this.sessionFlag || undefined,
      settleMs: Date.now() - started, alive: observed ? true : undefined,
      visible: summarize(this.current.nodes.filter(node => node.pkg === PKG)).slice(0, 40).map(item => item.label).filter(Boolean),
      ...(tapped ? { tapped: node.desc || node.text } : {}),
      ...(recovered ? (tapped ? {} : { skipped: 'Rates already restored' }) : { error: 'Rates not verified after filter cleanup' }),
    };
    // Even an already-closed sheet is a session step. An unreadable log
    // must leave it unbound. Only a successful read can supply a chunk.
    if (!this.captureBlocked) {
      try {
        // A successful read with no transitions is evidence of continuity.
        // displayed_edition still requires a digest on each cold launch.
        const log = recoveryEditionLog(device.readLogcat);
        if (typeof log === 'string') {
          record.slug = stepSlug(record.n, record.name);
          this.logAll += `\n===== ${record.slug} =====\n${log}`;
        }
      } catch {
        record.editionLogUnavailable = true;
      }
    }
    this.steps.push(record);
    return record;
  }

  async run(step, recoveryDevice) {
    this.sessionFlag = Boolean(step.session);
    this.scrollStep = Boolean(step.session && step.scroll && !step.tap && !step.longPress);
    if (step.scrollUntilVisible !== undefined || step.nudgeDownFromVisible !== undefined) {
      // These new observation-only actions never enter the tap or generic
      // fixed-scroll route. They use the exact old adaptive search ceiling
      // and, separately, at most one geometry-guarded 0.3 downward gesture.
      const label = step.name || "Passive anchored scroll";
      const search = step.scrollUntilVisible !== undefined;
      const allowed = search
        ? ['name', 'journey', 'scrollUntilVisible', 'scrollFraction']
        : ['name', 'journey', 'nudgeDownFromVisible', 'scrollFraction', 'then', 'thenTimeoutMs'];
      // The exact candidate continuity metadata belongs to executeScript,
      // not the passive gesture. Keep every existing action/selector restriction.
      if (this.candidatePricingRoute && step.journey === 'Bank behaviour graph' &&
          step.routeChain === 'candidate-walkthrough-continuous-route') allowed.push('routeChain');
      if (step.scrollFraction !== 0.3 || Object.keys(step).some(k => !allowed.includes(k))) {
        return this.record(label, { error: 'Invalid passive anchored scroll action' });
      }
      if (search) {
        const sel = step.scrollUntilVisible;
        if (!validPassiveAnchorSelector(sel)) {
          return this.record(label, { error: 'Invalid passive scroll selector' });
        }
        const match = nodes => passiveFullAnchorEvidence(nodes, this.size, sel).anchor;
        let hit = await this.scrollUntil(sel, 8, step.scrollFraction, match) || await this.find(sel, 8000, match);
        const tailNudge = !hit && passiveTdNegotiationTailDecision(this.current.nodes, this.size, sel);
        if (tailNudge) {
          this.swipe('down', step.scrollFraction);
          await sleep(500);
          this.current = await dumpUi();
          hit = await this.find(sel, 8000, match);
        }
        if (!hit) return this.record(label, { error: 'not found: ' + JSON.stringify(sel), tailNudge });
        const rec = await this.record(label, { tailNudge }, undefined, Date.now(), undefined, { passive: true });
        await this.postconditions({ ...step, then: sel }, rec);
        // Do not certify a full anchor if the retained capture has since
        // become clipped, even when the original selector still matches.
        if (!rec.error && !match(this.current.nodes)) rec.error = 'Passive scroll anchor not fully visible in retained capture';
        return rec;
      }
      const guard = step.nudgeDownFromVisible;
      if (!guard || typeof guard !== 'object' || !['anchor,stopAt,target', 'anchor,continueClippedTarget,stopAt,target'].includes(Object.keys(guard).sort().join(',')) ||
          (Object.hasOwn(guard, 'continueClippedTarget') && guard.continueClippedTarget !== true) ||
          !validPassiveAnchorSelector(guard.anchor) || !validPassiveTarget(guard.target) || !validPassiveTarget(guard.stopAt) ||
          !Array.isArray(step.then) || JSON.stringify(step.then[0]) !== JSON.stringify(guard.target) ||
          step.thenTimeoutMs !== 10000) {
        return this.record(label, { error: 'Invalid passive nudge guard' });
      }
      const fresh = await dumpUi();
      this.current = fresh;
      const decision = passiveAnchorNudgeDecision(fresh.nodes, this.size, guard);
      const t0 = Date.now();
      if (decision.swipe) {
        this.swipe('down', step.scrollFraction);
        await sleep(500);
      }
      const rec = await this.record(label, { passiveAnchorNudge: decision }, undefined, t0, undefined, { passive: !decision.swipe });
      await this.postconditions(step, rec);
      return rec;
    }
    if (step.think) await sleep(step.think);
    if (step.animations !== undefined) {
      for (const key of ['window_animation_scale', 'transition_animation_scale', 'animator_duration_scale']) sh(`settings put global ${key} ${step.animations}`, { allowFail: true });
      return null;
    }
    if (step.audit) return this.runAudit(step.audit === true ? 'live' : step.audit, step.timeoutMin ?? 90);
    const label = step.name || Object.entries(step).map(([k, v]) => `${k} ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(' ');
    if (step.afterFailedJourney) return this.recoverJourney(step, recoveryDevice);
    if (step.launch !== undefined || step.open) {
      const rec = step.open ? await this.open(step.open, label, step) : await this.launch(label, { warm: step.launch === 'warm' });
      // Crawl destinations are verified inside record, against the captured
      // evidence. Do not replace a failed capture with a later observation.
      if (!step.expectedRouteHeader) await this.postconditions(step, rec);
      return rec;
    }
    if (step.dismissSaveAlert === true) {
      // The alert is gated by asynchronous storage, so a single usable
      // hierarchy does not prove that an optional prompt is absent. Allow
      // five seconds for it to appear, plus time for the final hierarchy.
      const evidence = await observeSaveAlert(async deadline => (await dumpUi(deadline)).nodes, this.size);
      if (evidence.systemDialog) return this.record(label, { error: 'system dialog obscures first-save prompt' });
      if (!evidence.available) return this.record(label, { error: 'UI unavailable while checking first-save prompt' });
      if (!evidence.title) {
        if (step.optional && !evidence.nativeDialog) {
          const rec = await this.record(label, { skipped: 'first-save prompt absent after grace period' }, undefined, Date.now(), undefined, { passive: true });
          const final = saveAlertEvidence(this.current.nodes, this.size);
          if (!final.available || final.nativeDialog) {
            delete rec.skipped;
            rec.error ??= 'first-save prompt absence not verified in final capture';
          }
          return rec;
        }
        return this.record(label, { error: 'expected first-save prompt not found' });
      }
      if (!evidence.notNow) return this.record(label, { error: 'first-save Not now action unavailable' });
      const t0 = Date.now();
      sh(`input tap ${centre(evidence.notNow).join(' ')}`);
      const cleared = nodes => {
        const next = saveAlertEvidence(nodes, this.size);
        return next.available && !next.nativeDialog;
      };
      const rec = await this.record(label, {}, undefined, t0, cleared);
      if (!cleared(this.current.nodes)) rec.error ??= 'first-save prompt dismissal not verified';
      return rec;
    }
    if (step.tap || step.longPress) {
      const sel = step.tap || step.longPress;
      const node = (step.scroll ? await this.scrollUntil(sel, 8, step.scrollFraction) : null) || await this.find(sel, step.timeout ?? 8000);
      // An optional step covers UI that only some products render, such as legacy disclosure groups.
      if (!node) return this.record(label, step.optional ? { skipped: `absent: ${JSON.stringify(sel)}` } : { error: `not found: ${JSON.stringify(sel)}` });
      const savedOfferId = step.saveFixture ? shotSaveIdentity(node, this.current.nodes, this.size) : null;
      if (step.saveFixture && (!savedOfferId || saveAlertEvidence(this.current.nodes, this.size).nativeDialog)) {
        return this.record(label, { error: 'exact unsaved rate control not verified' });
      }
      const [x, y] = centre(node);
      const t0 = Date.now();
      // When the step names a destination, settle on that landing — not on a
      // quiet hierarchy. Market→Rates can keep reshuffling rows for tens of
      // seconds after Temporary filters is already on screen.
      const until = backDestination(step, this.current.nodes);
      const settleTimeout = Number.isFinite(step.settleTimeoutMs) ? step.settleTimeoutMs : undefined;
      if (step.nativeShare) this.captureBlocked = true;
      if (step.longPress) sh(`input swipe ${x} ${y} ${x} ${y} 900`);
      else sh(`input tap ${x} ${y}`);
      if (step.nativeShare) {
        let evidence = null, nodes = [], responseMs;
        const deadline = Date.now() + 15000;
        try {
          while (Date.now() < deadline && !evidence) {
            await sleep(300);
            nodes = (await dumpUi(deadline)).nodes;
            evidence = nativeShareChooserEvidence(nodes, step.nativeShare.kind);
          }
          if (evidence) responseMs = Date.now() - t0;
        } finally {
          // No screenshot or raw chooser capture, including on failure.
          if (evidence || nativeShareForeground(nodes)) sh('input keyevent KEYCODE_BACK', { allowFail: true, timeout: 3000 });
        }
        const required = [step.then ?? []].flat();
        const forbidden = [step.gone ?? []].flat();
        let fresh = await dumpUi(Date.now() + 5000);
        let restored = uiConditions(fresh.nodes, required, forbidden).matched && !nativeShareForeground(fresh.nodes);
        let error = !evidence ? 'Native share chooser not verified' : !evidence.receiptVerified ? 'Native share receipt facts not verified' : undefined;
        if (!restored) {
          error ??= 'Native share did not return to its original screen';
          const uri = `${SCHEME}://${step.nativeShare.restoreRoute.replace(/^\//, '')}`;
          sh(`am start -W -a android.intent.action.VIEW -d ${shellQuote(uri)} ${shellQuote(PKG)}`, { allowFail: true, timeout: 5000 });
          fresh = await dumpUi(Date.now() + 5000);
          restored = uiConditions(fresh.nodes, required, forbidden).matched && !nativeShareForeground(fresh.nodes);
        }
        this.current = fresh;
        if (!restored) {
          // Preserve the failure but do not capture an unverified foreground
          // screen that might contain personal share suggestions.
          const rec = { n: this.steps.length + 1, name: label, session: this.sessionFlag || undefined,
            alive: Boolean(appPid()), nativeShareEvidence: evidence, responseMs, captureWithheld: true,
            error: 'Native share return screen not verified' };
          this.steps.push(rec);
          return rec;
        }
        this.captureBlocked = false;
        return this.record(label, { nativeShareEvidence: evidence, responseMs, error }, undefined, Date.now(), undefined, { passive: true });
      }
      let rec = await this.record(label, { tapped: node.text || node.desc || node.id, at: [x, y], ...(savedOfferId ? { savedOfferId } : {}) }, settleTimeout, t0, until);
      if (step.session && !step.then && !step.gone && rec.responseMs == null && rec.alive) {
        // A person whose tap did nothing taps again; record that as friction.
        const t1 = Date.now();
        sh(`input tap ${x} ${y}`);
        rec = await this.record(`${label} again`, { tapped: rec.tapped, retapped: true, at: [x, y] }, undefined, t1);
        if (rec.responseMs == null && !step.optional) {
          // Optional disclosures (Show Fees / Product facts / …) may already be
          // open or inert on some products; keep unresponsive friction, not a
          // hard session fail that blocks the candidate walkthrough.
          rec.error = `no reaction to tap on ${JSON.stringify(sel)}`;
        }
      }
      await this.postconditions(step, rec, t0, t0, until);
      // A fresh observation of the original unchecked control makes one retry
      // possible without blindly toggling a selection that already succeeded.
      const checkboxRetry = step.session && step.tap?.checked === false && step.then?.checked === true &&
          step.tap.label && step.tap.label === step.then.label;
      // Save→Saved is a label change on the same control; a missed emulator tap
      // leaves the original Save button selected=false for a single retap.
      const thenSel = step.then == null ? null : [step.then].flat()[0];
      const saveRetry = step.tap?.label === 'Save' && thenSel?.label === 'Saved' && thenSel?.selected === true;
      // Show saved matches sits flush above the tab bar; a dead tap leaves the
      // same clickable label on screen so one retap matches what a person does.
      const stickyTapRetry = step.session && Boolean(step.tap?.label || step.tap?.id || step.tap?.contains)
          && (step.then != null || step.gone != null);
      if ((checkboxRetry || saveRetry || stickyTapRetry) && rec.error?.startsWith('UI assertion failed:')) {
        let fresh = await dumpUi(Date.now() + 5000);
        // Emulator dumps can flake empty right when the assertion deadline hits.
        if (!fresh.nodes.length) {
          await sleep(400);
          fresh = await dumpUi(Date.now() + 5000);
        }
        this.current = fresh;
        const appNodes = fresh.nodes.filter(n => n.pkg === PKG && n.enabled);
        // A late checked update can land after the assertion deadline; accept it
        // instead of failing the journey and blocking Done / Clear all.
        if (checkboxRetry && thenSel && findNode(appNodes, thenSel)) {
          recoverLateCheckboxAssertion(rec);
          const screen = summarize(fresh.nodes);
          fs.writeFileSync(path.join(this.out, 'ui', `${rec.slug}.json`), JSON.stringify(screen, null, 1));
          fs.writeFileSync(path.join(this.out, 'ui', `${rec.slug}.nodes.json`), JSON.stringify(rawNodes(fresh.nodes, this.size)));
          rec.visible = screen.slice(0, 40).map(item => item.label).filter(Boolean);
          delete rec.keyboardBounds;
          Object.assign(rec, this.captureScreen(rec.slug));
          Object.assign(rec, await this.contrastAlignment(rec.slug, fresh.nodes));
          return rec;
        }
        const clickable = appNodes.filter(n => n.clickable);
        const original = findNode(clickable, step.tap)
          // Dead taps on dense Saved rows can leave the control unmatched after a
          // partial dump; fall back to the same screen coordinates the first tap used.
          || (step.tap?.contains ? findNode(clickable, {
            contains: step.tap.contains, clickable: true, minHeightPx: step.tap.minHeightPx ?? 96,
          }) : null);
        const next = original ? centre(original) : (Array.isArray(rec.at) ? rec.at : null);
        if (next) {
          const t1 = Date.now();
          const retryDestination = backDestination(step, fresh.nodes);
          sh(`input tap ${next.join(' ')}`);
          const retry = await this.record(`${label} again`, { tapped: rec.tapped, retapped: true, at: next }, undefined, t1);
          await this.postconditions(step, retry, t0, t1, retryDestination);
          reconcileCheckboxRetry(rec, retry);
          return retry;
        }
      }
      return rec;
    }
    if (step.tapXY) {
      sh(`input tap ${step.tapXY[0]} ${step.tapXY[1]}`);
      return this.record(label);
    }
    if (step.type !== undefined) {
      // Diagnostic only: preserve the exact input, dismiss, settle and existing
      // frame/verdict code. No ADB calls between phases; the native trace runs
      // alongside the established full candidate session.
      const observeSearch = process.env.GITHUB_ACTIONS === 'true' &&
        this.args.mode === 'session' && this.args.fresh &&
        path.basename(this.out) === 'candidate-session' &&
        step.name === 'narrow saved accounts to an empty search';
      const searchTrace = { status: 'not-started', marks: [] };
      const markSearch = name => {
        if (observeSearch) searchTrace.marks.push({ name, hostMonotonicMs: performance.now(), hostEpochMs: Date.now() });
      };
      let tracingSearch = false;
      let attemptedSearchTraceStart = false;
      if (observeSearch) {
        try {
          const categories = sh('atrace --list_categories', { timeout: 5000 });
          searchTrace.categories = categories;
          if (!['gfx', 'view', 'input', 'sched'].every(category =>
            categories.split('\n').some(line => line.trim().startsWith(category + ' ')))) {
            searchTrace.status = 'native-categories-unavailable';
          } else {
            markSearch('device-clock-before-start');
            searchTrace.uptimeBefore = sh('cat /proc/uptime', { timeout: 5000 }).trim();
            markSearch('device-clock-after-start-sample');
            attemptedSearchTraceStart = true;
            sh(`atrace --async_start -b 4096 -a ${PKG} gfx view input sched`, { timeout: 10000 });
            tracingSearch = true;
            searchTrace.status = 'running';
          }
        } catch {
          searchTrace.status = 'native-start-unavailable';
          if (attemptedSearchTraceStart) {
            try {
              sh('atrace --async_stop', { timeout: 5000 });
              attemptedSearchTraceStart = false;
              searchTrace.startClosure = 'stop-acknowledged';
            } catch { searchTrace.startClosure = 'uncertain'; }
          }
        }
      }
      markSearch('before-focus');
      try {
      if (step.into) {
        const node = await this.find(step.into);
        if (!node) return this.record(label, { error: `not found: ${JSON.stringify(step.into)}` });
        const [x, y] = centre(node);
        sh(`input tap ${x} ${y}`);
        await sleep(300);
      }
      markSearch('after-focus');
      if (step.clear) sh('input keycombination 113 29 && input keyevent 67', { allowFail: true });
      markSearch('after-clear');
      const quoted = `'${String(step.type).replace(/ /g, '%s').replace(/'/g, `'\\''`)}'`;
      sh(`input text ${quoted}`);
      markSearch('after-type');
      if (step.submit) sh('input keyevent 66');
      if (step.dismissKeyboard) {
        const deadline = Date.now() + 5000;
        let sentBack = false;
        let bounds = visibleKeyboardBounds(this.size);
        while (bounds !== null && Date.now() < deadline) {
          if (bounds && !sentBack) {
            sh('input keyevent KEYCODE_BACK');
            sentBack = true;
          }
          await sleep(150);
          bounds = visibleKeyboardBounds(this.size);
        }
        if (bounds !== null) return this.record(label, { error: 'Could not verify keyboard dismissal' });
      }
      markSearch('after-keyboard-dismissal');
      // Start settle after typing and IME dismissal so keyboard work does not
      // consume the quiet budget. Destination `then`/`gone` finish settle the
      // same way taps do, even when the list keeps reshuffling under a slow dump.
      const t0 = Date.now();
      const until = backDestination(step, this.current.nodes);
      const settleTimeout = Number.isFinite(step.settleTimeoutMs) ? step.settleTimeoutMs : undefined;
      const rec = await this.record(label, {}, settleTimeout, t0, until);
      markSearch('destination-recorded');
      await this.postconditions(step, rec);
      return rec;
      } finally {
        if (observeSearch) {
          // Never substitute diagnostic evidence for the original gate. The
          // report has the untouched aggregate app frame counters.
          try {
            if (tracingSearch) {
              markSearch('before-native-stop');
              const trace = sh('atrace --async_stop', { timeout: 15000 });
              tracingSearch = false;
              attemptedSearchTraceStart = false;
              markSearch('device-clock-before-end-sample');
              searchTrace.uptimeAfter = sh('cat /proc/uptime', { timeout: 5000 }).trim();
              markSearch('device-clock-after-end-sample');
              if (Buffer.byteLength(trace) > 16 * 1024 * 1024 || !trace.includes('TRACE:')) {
                searchTrace.status = 'native-trace-missing-or-oversized';
              } else {
                const target = path.join(this.out, 'search-native-trace.txt');
                fs.writeFileSync(target, trace);
                searchTrace.traceBytes = Buffer.byteLength(trace);
                searchTrace.traceSha256 = createHash('sha256').update(trace).digest('hex');
                searchTrace.status = 'native-trace-observed';
              }
            }
          } catch {
            searchTrace.status = 'native-stop-or-output-unavailable';
          } finally {
            if (attemptedSearchTraceStart) {
              try {
                sh('atrace --async_stop', { timeout: 5000 });
                searchTrace.finalClosure = 'stop-acknowledged';
              } catch { searchTrace.finalClosure = 'uncertain'; /* isolated hosted emulator */ }
            }
            try {
              fs.writeFileSync(path.join(this.out, 'search-phase-timing.json'), JSON.stringify(searchTrace, null, 2) + '\n');
            } catch { console.warn('Savings search phase diagnostic unavailable'); }
          }
        }
      }
    }
    if (step.scroll) {
      // The graph deliberately prioritises the direction with actual evidence.
      // Bind the opposite direction to a real visible heading from the previous
      // native capture, not a fixed cuts/rises ordering or an anonymous scroll.
      let comparisonStep = step;
      if (step.bankBehaviourSecondPanel === true) {
        const first = ['hike', 'cut'].map(direction => ({
          direction, node: findNode(this.current.nodes.filter(n => n.pkg === PKG),
            { id: 'bank-behaviour-panel-heading:' + direction, minHeightPx: 36 })
        })).filter(entry => entry.node).sort((a, b) => a.node.bounds[1] - b.node.bounds[1])[0];
        if (!first) return this.record(label, { error: 'First Bank behaviour direction not verified' });
        const target = first.direction === 'hike' ? 'cut' : 'hike';
        comparisonStep = { ...step, then: [
          { id: 'bank-behaviour-panel-heading:' + target, label: target === 'hike' ? 'RBA rises' : 'RBA cuts', minHeightPx: 36 },
          { id: 'bank-behaviour-panel-evidence:' + target, containsAny: ['Observed moves', 'Coverage', 'Insufficient history'] }
        ] };
      }
      const t0 = Date.now();
      for (let i = 0; i < (step.times ?? 1); i += 1) {
        this.swipe(step.scroll, step.scrollFraction);
        await sleep(350);
      }
      const rec = await this.record(label, {}, undefined, t0);
      if (step.session && rec.responseMs == null && rec.alive) {
        const boundaryPidBefore = appPid();
        const boundaryAnrBefore = systemDialogs.filter((dialog) => dialog.ours).length;
        rec.scrollEndVerified = await this.verifyScrollEnd(step.scroll);
        applyBoundaryProbeEvidence(rec, this.current, boundaryPidBefore, appPid());
        if (systemDialogs.filter((dialog) => dialog.ours).length > boundaryAnrBefore) {
          rec.anr = true;
        }
      }
      await this.postconditions(comparisonStep, rec);
      return rec;
    }
    if (step.back !== undefined) {
      const until = backDestination(step, this.current.nodes);
      const t0 = Date.now();
      const settleTimeout = Number.isFinite(step.settleTimeoutMs) ? step.settleTimeoutMs : undefined;
      for (let i = 0; i < (step.times ?? 1); i += 1) sh('input keyevent 4');
      const rec = await this.record(label, { expectKeyboardHidden: step.expectKeyboardHidden === true || undefined }, settleTimeout, t0, until);
      const destinationObserved = until?.(this.current.nodes);
      noteLateDestination(rec, this.current.nodes, until);
      if (rec.alive && until && !destinationObserved) {
        rec.error = this.current.xml ? 'Back destination was not observed' : 'UI hierarchy unavailable while verifying back destination';
      }
      if (step.session && !destinationObserved && rec.responseMs == null && rec.alive && this.current.xml) rec.deadEnd = true;
      return rec;
    }
    if (step.key) {
      sh(`input keyevent ${step.key}`);
      return this.record(label);
    }
    if (step.wait) {
      await sleep(step.wait);
      return this.record(label, {}, undefined, Date.now(), undefined, { passive: true });
    }
    if (step.waitFor) {
      const t0 = Date.now();
      const node = await this.find(step.waitFor, step.timeout ?? 60000);
      return this.record(label, { waitedMs: Date.now() - t0, error: node ? undefined : `timeout waiting for ${JSON.stringify(step.waitFor)}` });
    }
    if (step.expect) {
      const node = findNode((await dumpUi()).nodes, step.expect);
      return this.record(label, { error: node ? undefined : `expected ${JSON.stringify(step.expect)}` });
    }
    if (step.rotate) {
      sh('settings put system accelerometer_rotation 0');
      sh(`settings put system user_rotation ${step.rotate === 'landscape' ? 1 : 0}`);
      await sleep(800);
      this.size = screenSize();
      return this.record(label);
    }
    if (step.shot) {
      const rec = await this.record(step.shot, {}, undefined, Date.now(), undefined, { passive: true });
      await this.postconditions(step, rec);
      return rec;
    }
    throw new Error(`Unknown step ${JSON.stringify(step)}`);
  }

  /** Observe all conditions in the same hierarchy, including recovery from asynchronous updates. */
  async postconditions(step, rec, since, captureSince = since, destination) {
    if ((!step.then && !step.gone) || rec.error || !rec.alive) return;
    const required = [step.then ?? []].flat();
    const forbidden = [step.gone ?? []].flat();
    // The capture probe already completed. Keep its measured duration
    // separate from the configured semantic assertion observation budget.
    const deadline = Date.now() + (step.thenTimeoutMs ?? 8000);
    const initialNodes = this.current.nodes;
    let nodes = initialNodes;
    let lastAvailable;
    let verifiedAfterInitialCapture = false;
    while (true) {
      const { available, matched, missing, present } = uiConditions(nodes, required, forbidden);
      if (available) {
        lastAvailable = { missing, present };
        if (nodes !== initialNodes) verifiedAfterInitialCapture = true;
      }
      if (matched) {
        noteLateDestination(rec, nodes, destination);
        if (step.measureFirstRateQuote && Number.isFinite(since)) {
          // The retained capture's clock is relative to its own tap.
          // A retap must include the entire interval since the first tap.
          const observed = nodes === initialNodes
            ? rec.waitedMs + (captureSince - since) : Date.now() - since;
          if (Number.isFinite(observed) && observed >= 0) rec.firstRateQuoteMs = observed;
        }
        // Retain the exact hierarchy that satisfied a delayed assertion.
        if (nodes !== initialNodes) {
          if (rec.deviceDay !== sh('date +%F', { allowFail: true })?.trim()) delete rec.deviceDay;
          delete rec.keyboardBounds;
          Object.assign(rec, this.captureScreen(rec.slug));
          Object.assign(rec, await this.contrastAlignment(rec.slug, nodes));
          const screen = summarize(nodes);
          fs.writeFileSync(path.join(this.out, 'ui', `${rec.slug}.json`), JSON.stringify(screen, null, 1));
          fs.writeFileSync(path.join(this.out, 'ui', `${rec.slug}.nodes.json`), JSON.stringify(rawNodes(nodes, this.size)));
          rec.visible = screen.slice(0, 40).map(item => item.label).filter(Boolean);
        }
        return;
      }
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        const details = lastAvailable
          && `missing ${JSON.stringify(lastAvailable.missing)}, still visible ${JSON.stringify(lastAvailable.present)}`;
        rec.error = available || verifiedAfterInitialCapture
          ? `UI assertion failed: ${details}`
          : `UI assertion failed: app hierarchy unavailable${details ? `; initial capture: ${details}` : ''}`;
        return;
      }
      await sleep(Math.min(300, remaining));
      if (Date.now() >= deadline) continue;
      nodes = (await dumpUi(deadline)).nodes;
      this.current = { nodes };
    }
  }

  finish(meta) {
    fs.writeFileSync(path.join(this.out, 'logcat.txt'), this.logAll);
    const baseline = loadBaseline(this.args.baseline);
    const report = { schemaVersion: 1, ...meta, audit: this.audit, systemDialogs, finishedAt: new Date().toISOString(), steps: this.steps };
    // The app logs the run date it is showing; it must match the newest published payload.
    const shownDates = [...this.logAll.matchAll(/payload-run-date: shown=(\d{4}-\d{2}-\d{2})/g)].map(m => m[1]);
    report.freshness = { shown: shownDates.at(-1) ?? null, latest: meta.network?.latestRunDate || null };
    if (this.steps.some(st => st.session)) {
      // Only an earlier real-use session is a fair baseline for the session verdict.
      const sessionBase = loadBaseline(this.args.sessionBaseline)?.raw;
      report.session = computeVerdict(report, sessionBase);
    }
    fs.writeFileSync(path.join(this.out, 'report.json'), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(this.out, 'report.md'), renderMarkdown(report, baseline));
    return report;
  }
}

function loadBaseline(file) {
  if (!file || !fs.existsSync(file)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    return { version: data.app?.versionName, byName: new Map(data.steps.map(s => [s.name, s])), raw: data };
  } catch {
    return null;
  }
}

export function renderMarkdown(report, baseline) {
  const debugLog = report.audit?.debugLog;
  const debugLogSummary = debugLog?.url && debugLog.bytes
    ? `${debugLog.bytes} bytes read from host ${debugLog.contentUrl ?? debugLog.url}`
    : debugLog?.url ? `fetch failed (${debugLog.error ?? debugLog.status}) ${debugLog.url}`
    : debugLog?.error ?? 'none';
  const crashed = report.steps.filter(s => s.alive === false);
  const failed = report.steps.filter(s => s.error);
  const slow = report.steps.filter(s => s.settleTimedOut);
  const withErrors = report.steps.filter(s => s.log?.errors?.length);
  const unavailable = report.steps.filter(s => s.visible?.some(v => /Data unavailable/.test(v)));
  const lines = [
    `# App explorer: ${report.app?.versionName ?? '?'} (${report.app?.versionCode ?? '?'})`,
    '',
    ...(report.session ? renderOutcome(report.session) : []),
    ...renderSessionCoverage(report),
    unavailable.length ? `**Data unavailable on ${unavailable.length} of ${report.steps.length} steps**` : '',
    report.network ? `Runner payload check: manifest HTTP ${report.network.manifestStatus}, ${report.network.manifestBytes} bytes, latest published run date ${report.network.latestRunDate ?? '?'}` : '',
    '',
    `Mode ${report.mode} | ${report.steps.length} steps | crashes ${crashed.length} | step failures ${failed.length} | settle timeouts ${slow.length} | steps with JS/native errors ${withErrors.length}`,
    baseline ? `Baseline ${baseline.version}` : '',
    report.audit ? `**${auditOutcomeLine(report.audit)} | audit log ${report.audit.url ? (report.audit.logError ? `unverified (${report.audit.logError}) ${report.audit.url}` : `${report.audit.logBytes ?? '?'} bytes (audit-log.txt) ${report.audit.logContentUrl || report.audit.url}`) : 'not uploaded'} | debug log ${debugLogSummary}**` : '',
    '',
    ...(report.audit?.completion ? [auditCoverageLine(report.audit.completion), ''] : []),
    '| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |',
    '|---|---|---:|---:|---:|---:|---:|---|',
  ];
  for (const s of report.steps) {
    const base = baseline?.byName.get(s.name);
    const delta = Number.isFinite(base?.settleMs) && Number.isFinite(s.settleMs) ? s.settleMs - base.settleMs : null;
    const notes = [
      s.alive === false && 'CRASH',
      s.anr && 'ANR',
      s.settleTimedOut && 'no settle',
      s.failedUiDumps && `${s.failedUiDumps} UI dump failures`,
      s.error,
      s.captureWithheld && 'capture withheld: return screen unverified',
      s.log?.errors?.length && `${s.log.errors.length} errors`,
      s.activityStartMs && `start ${s.activityStartMs}ms`,
      s.boot && `boot ${Object.entries(s.boot).map(([k, v]) => `${k} ${v}`).join(', ')}`,
    ].filter(Boolean).join('; ');
    lines.push(`| ${s.n} | ${s.name} | ${s.settleMs ?? ''} | ${delta == null ? '' : (delta > 0 ? '+' : '') + delta} | ${s.frames?.frames ? `${s.frames.janky}/${s.frames.frames}` : ''} | ${s.frames?.frames ? s.frames.p90 : ''} | ${s.memKb ? Math.round(s.memKb / 1024) : ''} | ${notes} |`);
  }
  const fatal = report.steps.flatMap(st => (st.log?.errors ?? []).filter(l => /FATAL EXCEPTION|Caused by|IllegalStateException|Error:/.test(l)).map(l => `${st.n} ${l.replace(/^\S+ \S+ /, '')}`));
  if (fatal.length) lines.push('', '## Fatal lines', '```', ...[...new Set(fatal)].slice(0, 15), '```');
  if (withErrors.length) {
    lines.push('', '## Errors');
    for (const s of withErrors) lines.push('', `### ${s.n} ${s.name}`, '```', ...s.log.errors.slice(0, 8), '```');
  }
  return lines.filter((l, i, all) => !(l === '' && all[i - 1] === '')).join('\n') + '\n';
}

function appVersion(timeout = 60000) {
  const out = sh(`dumpsys package ${PKG} | grep -E "versionName|versionCode"`, { allowFail: true, timeout }) || '';
  return {
    versionName: (/versionName=(\S+)/.exec(out) || [])[1],
    versionCode: Number((/versionCode=(\d+)/.exec(out) || [])[1] || 0),
  };
}

/** The real-use session: one launch, then taps and scrolls at human pace with real animations. */
function sessionScript(args) {
  const file = args.sessionScript || path.join(path.dirname(fileURLToPath(import.meta.url)), 'scripts', 'session.json');
  const steps = JSON.parse(fs.readFileSync(file, 'utf8'));
  const journeys = args.sessionScript ? [] : JSON.parse(fs.readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), 'scripts', 'journeys.json'), 'utf8'));
  return [{ animations: 1 }, ...[...steps, ...journeys.filter(step => args.fresh || !step.freshOnly)].map(st => ({ ...st, session: true })), { animations: 0 }];
}

// Never execute another step after a native chooser return is unverified.
// Count the unexecuted journeys without creating capture records for them.
// Retain late publication markers within the actual last native capture's log chunk.
// Strict targeted read, without clearing unrelated diagnostic logs.
function retainSavingsMarkers(ex, record) {
  const last = [...ex.logAll.matchAll(/^===== ([^\n]+) =====$/gm)].at(-1);
  if (!record?.slug || ex.steps.at(-1) !== record || last?.[1] !== record.slug) {
    throw new Error('Saved Savings publication marker capture is not the last retained hierarchy');
  }
  const markers = recoveryEditionLog(adb);
  if (typeof markers !== 'string') throw new Error('Saved Savings late publication markers unavailable');
  if (markers) ex.logAll += '\n' + markers + '\n';
  return { observedAt: new Date().toISOString(), markerCount: markers ? markers.split('\n').length : 0 };
}

function savingsRenderProof(nodes, evidence, size) {
  const selector = savingsRenderedSelector(evidence);
  const matching = nodes.filter(node => node.pkg === PKG && node.enabled && node.id === selector.id);
  const node = matching.length === 1 ? findNode(matching, selector) : null;
  if (!node || !Array.isArray(size) || size.length !== 2 || !size.every(n => Number.isFinite(n) && n > 0) ||
      node.bounds[0] < 0 || node.bounds[1] < 0 || node.bounds[2] > size[0] || node.bounds[3] > size[1]) {
    throw new Error('Saved Savings retained summary has no exact live publication identity and source count');
  }
  return { id: selector.id, label: selector.label };
}

export async function executeScript(ex, script, isAlive = () => Boolean(appPid())) {
  const blockedJourneys = new Set();
  // An explicitly declared continuous route chain spans evidence cohorts.
  const blockedRouteChains = new Set();
  const journeyCoverage = {};
  let driverErrors = 0;
  let abort = null;
  let savingsOracle = null;
  let savingsReconcile = null;
  for (const originalStep of script) {
    let step = originalStep;
    const coverage = step.journey
      ? (journeyCoverage[step.journey] ??= { passed: 0, failed: 0, blocked: 0 }) : null;
    if (abort) {
      abort.skippedSteps += 1;
      if (coverage) coverage.blocked += 1;
      continue;
    }
    // Cleanup is independent of the failed journey's coverage. Its failure
    // cannot erase the original timeout or mark any skipped checks as passed.
    if (step.afterFailedJourney && !blockedJourneys.has(step.afterFailedJourney)) continue;
    if (coverage && (blockedJourneys.has(step.journey) ||
        (step.routeChain && blockedRouteChains.has(step.routeChain)))) {
      coverage.blocked += 1;
      continue;
    }
    let result;
    let savingsBefore = null;
    try {
      if (step.savedSavingsOracle !== undefined) {
        if (step.journey !== 'Saved Savings matches' || !coverage) throw new Error('Saved Savings oracle outside its journey');
        if (step.savedSavingsOracle === 'reconcile') {
          if (savingsOracle) throw new Error('Duplicate saved Savings oracle reconciliation');
          retainSavingsMarkers(ex, ex.steps.at(-1));
          const edition = boundSavedSavingsEdition(ex.logAll, ex.steps);
          savingsOracle = readSavedSavingsOracle(edition);
          // The previous profile surface has no summary marker. The target capture must supply it.
        } else {
          if (!savingsOracle) throw new Error('Saved Savings source oracle is missing');
          const fresh = await dumpUi(Date.now() + 5000);
          savingsBefore = savingsRenderProof(fresh.nodes, savingsOracle, ex.size);
          ex.current = fresh;
        }
        const beforeMarkers = retainSavingsMarkers(ex, ex.steps.at(-1));
        if (!savingsOracle || !boundSavedSavingsEdition(ex.logAll, ex.steps, savingsOracle.edition)) {
          throw new Error('Saved Savings oracle has no matching native core edition');
        }
        const adapted = savedSavingsStep(step, savingsOracle);
        if (adapted === null) {
          // The positive-only drill is not a passed native check on a verified empty set.
          coverage.notApplicable = (coverage.notApplicable ?? 0) + 1;
          savingsOracle.notApplicable = [{ name: step.name, before: savingsBefore, markers: beforeMarkers }];
          continue;
        }
        step = adapted;
        savingsBefore = { summary: savingsBefore, markers: beforeMarkers,
          scope: step.savedSavingsOracle === 'reconcile' ? 'core_preflight_only' : 'live_summary' };
      }
      result = await ex.run(step);
      if (step.savedSavingsOracle === 'reconcile') savingsReconcile = result;
      if (step.savedSavingsOracle !== undefined && result?.alive && result.slug) {
        // postconditions can replace the initial hierarchy after record drained logcat.
        // Read the exact retained hierarchy and any later native core markers, not stale this.current.
        try {
          const markers = retainSavingsMarkers(ex, result);
          if (!boundSavedSavingsEdition(ex.logAll, ex.steps, savingsOracle.edition)) throw new Error('Saved Savings retained core edition mismatch');
          result.savedSavingsIdentity = { phase: step.savedSavingsOracle, before: savingsBefore, markers };
          if (step.savedSavingsOracle === 'open') {
            result.savedSavingsIdentity.scope = 'navigation_only_destination_unbound';
          } else if (!result.error && !result.settleTimedOut && !result.anr && !result.deadEnd) {
            const retained = JSON.parse(fs.readFileSync(path.join(ex.out, 'ui', `${result.slug}.nodes.json`), 'utf8'));
            result.savedSavingsIdentity.after = savingsRenderProof(retained.nodes, savingsOracle, retained.size);
            result.savedSavingsIdentity.scope = 'retained_live_summary';
          }
        } catch (error) {
          result.error = result.error || String(error.message || error);
          savingsOracle.captureIdentityError = String(error.message || error);
          driverErrors += 1;
        }
      }
    } catch (error) {
      driverErrors += 1;
      result = {
        n: ex.steps.length + 1, name: step.name || JSON.stringify(step),
        error: ex.captureBlocked ? 'Native share return screen not verified' : String(error.message || error),
        alive: isAlive(),
        ...(ex.captureBlocked ? { captureWithheld: true } : { settleMs: 0, frames: {}, log: { errors: [], warnings: 0 }, visible: [] }),
        session: step.session || undefined,
      };
      ex.steps.push(result);
    }
    if (ex.captureBlocked || result?.captureWithheld) {
      abort = { step: result?.name ?? step.name, reason: 'Native share return screen not verified', skippedSteps: 0 };
    }
    if (coverage) {
      if (result?.error || !result?.alive || result?.anr || result?.deadEnd || result?.settleTimedOut) {
        coverage.failed += 1;
        blockedJourneys.add(step.journey);
        if (step.routeChain) blockedRouteChains.add(step.routeChain);
      } else coverage.passed += 1;
    }
  }
  if (savingsOracle) {
    // Later identity scope is core continuity only; cleanup has cleared the saved summary.
    let finalMarkers = null;
    try { finalMarkers = retainSavingsMarkers(ex, ex.steps.at(-1)); }
    catch (error) { savingsOracle.captureIdentityError = String(error.message || error); }
    if (!finalMarkers || savingsOracle.captureIdentityError ||
        !boundSavedSavingsEdition(ex.logAll, ex.steps, savingsOracle.edition)) {
      savingsOracle.state = 'capture_identity_unverified';
      driverErrors += 1;
      const coverage = journeyCoverage['Saved Savings matches'];
      if (coverage.notApplicable) {
        coverage.blocked += coverage.notApplicable;
        delete coverage.notApplicable;
        savingsOracle.notApplicableInvalidated = savingsOracle.notApplicable;
        delete savingsOracle.notApplicable;
      }
      if (savingsReconcile && !savingsReconcile.error && savingsReconcile.alive &&
          !savingsReconcile.anr && !savingsReconcile.deadEnd && !savingsReconcile.settleTimedOut) {
        savingsReconcile.error = 'Saved Savings source receipt invalidated by later native edition evidence';
        coverage.passed -= 1;
        coverage.failed += 1;
      }
    } else {
      const boundSummaryPhases = ex.steps.filter(item => item.savedSavingsIdentity?.scope === 'retained_live_summary' &&
        item.savedSavingsIdentity.after && !item.error && item.alive && !item.settleTimedOut && !item.anr && !item.deadEnd)
        .map(item => item.savedSavingsIdentity.phase);
      const exactThree = boundSummaryPhases.length === 3 &&
        ['reconcile', 'search', 'reset'].every(phase => boundSummaryPhases.includes(phase));
      savingsOracle.state = exactThree ? 'three_live_summary_captures_bound' : 'summary_capture_incomplete';
      savingsOracle.finalCoreMarkers = finalMarkers;
      if (!exactThree) driverErrors += 1;
    }
  }
  return { journeyCoverage, driverErrors, abort, ...(savingsOracle ? { savedSavingsOracle: savingsOracle } : {}) };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  adb(['wait-for-device'], { timeout: 180000 });
  for (const key of ['window_animation_scale', 'transition_animation_scale', 'animator_duration_scale']) {
    sh(`settings put global ${key} 0`, { allowFail: true });
  }
  sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`, { allowFail: true });
  if (args.fresh) sh(`pm clear ${PKG}`, { allowFail: true });
  sh('input keyevent 3', { allowFail: true });
  for (let i = 0; i < 10; i += 1) {
    if (!dismissSystemDialog((await dumpUi()).nodes)) break;
    await sleep(1500);
  }
  const ex = new Explorer(args);
  let network;
  try { network = JSON.parse(fs.readFileSync('payload-check.json', 'utf8')); } catch { network = undefined; }
  const meta = { network, mode: args.mode, app: appVersion(), device: { size: ex.size, sdk: sh('getprop ro.build.version.sdk').trim() }, startedAt: new Date().toISOString() };
  let script = [];
  if (args.mode === 'script') {
    const raw = args.scriptJson ?? fs.readFileSync(args.script, 'utf8');
    script = JSON.parse(raw);
    if (!Array.isArray(script)) throw new Error('Script must be a JSON array of steps');
    if (!script.some(s => s.launch !== undefined)) script.unshift({ launch: true, name: 'cold start' });
  } else if (args.mode === 'session') {
    script = sessionScript(args);
  } else if (args.mode === 'audit') {
    script = [...(args.noSession ? [] : sessionScript(args)), { launch: true, name: 'cold start' }, { audit: args.audit || 'live', timeoutMin: args.auditTimeoutMin || 90 }];
  } else if (args.mode === 'full') {
    script = [...(args.noSession ? [] : sessionScript(args)), { launch: true, name: 'cold start' }, ...(args.routes || CRAWL_ROUTES).map(crawlRouteStep),
      { launch: 'warm', name: 'warm resume' }, { launch: true, name: 'cold relaunch' },
      { audit: args.audit || 'live', timeoutMin: args.auditTimeoutMin || 90 }];
  } else {
    script = [{ launch: true, name: 'cold start' }, ...(args.routes || CRAWL_ROUTES).map(crawlRouteStep)];
    script.push({ launch: 'warm', name: 'warm resume' }, { launch: true, name: 'cold relaunch' });
  }
  ex.candidatePricingRoute = Boolean(args.mode === 'script' && args.scriptJson && script.length === 37 &&
    script.every(step => step.routeChain === 'candidate-walkthrough-continuous-route'));
  const { journeyCoverage, driverErrors, abort, savedSavingsOracle } = await executeScript(ex, script);
  const report = ex.finish({ ...meta, journeyCoverage, driverErrors, abort: abort ?? undefined, ...(savedSavingsOracle ? { savedSavingsOracle } : {}) });
  const bad = report.steps.filter(s => s.alive === false).length;
  if (driverErrors || abort) process.exitCode = 1;
  console.log(`Done: ${report.steps.length} steps, ${bad} crashes. Report at ${path.join(ex.out, 'report.md')}`);
  if (report.steps.some(step => step.routeDestination && !step.routeDestination.verified)) process.exitCode = 1;
  // Separate late diagnostics from the already saved verdict, steps and timings.
  // This exact candidate route chain previously reached rates-ready only after
  // the Rates timeout, during a now-blocked wrong-route assertion.
  if (ex.candidatePricingRoute &&
      report.steps.some(step => step.name === 'Rates' && step.settleTimedOut === true && step.alive === true)) {
    try {
      const started = performance.now();
      const pidRead = () => {
        const result = spawnSync('adb', ['shell', 'pidof', PKG], { encoding: 'utf8', timeout: 3000, maxBuffer: 4096 });
        const pid = (result.stdout || '').trim();
        return result.status === 0 && /^\d+$/.test(pid) ? pid : null;
      };
      const timeoutPid = ex.candidateRatesTimeoutPid ?? null;
      const before = timeoutPid !== null ? pidRead() : null;
      let status = timeoutPid === null ? 'timeout-pid-not-observed' : 'pid-changed-or-not-observed';
      let lines = [];
      if (timeoutPid !== null && before === timeoutPid) {
        await sleep(10000);
        const observed = spawnSync('adb', ['logcat', '-d', '-v', 'time', `--pid=${before}`, 'ReactNativeJS:V', '*:S'],
          { encoding: 'utf8', timeout: 3000, maxBuffer: 1024 * 1024 });
        const after = pidRead();
        if (after !== timeoutPid) status = 'pid-changed-or-not-observed';
        else if (observed.status !== 0 || observed.error) status = 'logcat-not-observed';
        else {
          // Accept only the exact device envelope for the observed timeout PID
          // and the complete static diagnostic grammars. Never retain arbitrary log text.
          const envelope = /^(\d{2}-\d{2} \d{2}:\d{2}:\d{2}\.\d{3}) ([IW])\/ReactNativeJS\(\s*(\d+)\): (.*)$/;
          const n = '(?:0|[1-9][0-9]{0,11})';
          const header = new RegExp('^\\[AR pricing-work-v1\\] terminal=rates-ready requests=' + n +
            ' omitted=' + n + ' rows=(?:[0-9]|[1-4][0-9]|5[0-6]) ready-request=(?:[1-4]|unobserved)$');
          const outcome = /^\[AR pricing-work-v1\] terminal=rates-ready request=[1-4] outcome=(?:pending|installed|error|cancelled|superseded|not-installed)$/;
          const phase = new RegExp('^\\[AR pricing-work-v1\\] terminal=rates-ready request=[1-4] phase=(?:initial|candidate|resolution|scope|scope-entry|tier-head|tier-tail|lead-filter|full-filter|source-rows|source-scopes|prepared-facts|lead-match|full-match)' +
            ['runs', 'elapsed-ms', 'wait-ms', 'max-wait-ms', 'residual-ms', 'yields', 'native', 'fallback', 'timer', 'custom', 'unobserved', 'returned', 'null', 'threw'].map(key => ' ' + key + '=' + n).join('') + '$');
          const bootKeys = new Set(('js-start layout-mounted cache-read hydrated splash-hide manifest resolved core-fetched core-saved market-core details-start details-fetched suitability-built details-saved post-refresh-wait refresh-done rows-prepared search-index-idle detail-filters-idle leading-requested leading-scoped leading-page pricing-ready rates-ready pricing-wait-suitability catalogue-index catalogue-discovery browse-ready core-ready load-failed details-cache-read last-intent last-query last-catalogue last-gate last-index last-pricing last-rows pricing-starts pricing-restarts pricing-cand-ms pricing-resolve-ms pricing-yields pricing-tier-scan pricing-tier-scan-reused pricing-scope-ms leading-gated leading-short leading-short-rows leading-scope-rows leading-visible-rows leading-nonstd-rows filter-runs filter-rows filter-yields filter-cancels filter-ms sort-runs sort-rows sort-yields sort-cancels sort-ms').split(' '));
          const boot = message => {
            const prefix = '[AR warn] boot: launch ms ';
            if (!message.startsWith(prefix)) return false;
            const pairs = message.slice(prefix.length).split(' ');
            const keys = new Set();
            for (const pair of pairs) {
              const m = /^([a-z-]+)=(0|[1-9][0-9]{0,11})$/.exec(pair);
              if (!m || !bootKeys.has(m[1]) || keys.has(m[1])) return false;
              keys.add(m[1]);
            }
            return keys.has('js-start') && keys.has('rates-ready');
          };
          let refused = 0;
          for (const line of (observed.stdout || '').split(/\r?\n/)) {
            const match = envelope.exec(line);
            if (!match || match[3] !== timeoutPid) continue;
            const message = match[4];
            if (!message.startsWith('[AR pricing-work-v1]') && !message.startsWith('[AR warn] boot: launch ms ')) continue;
            if ((match[2] === 'I' && (header.test(message) || outcome.test(message) || phase.test(message))) ||
                (match[2] === 'W' && boot(message))) lines.push(line);
            else refused++;
          }
          if (refused || lines.length > 62) { lines = []; status = 'marker-grammar-not-observed'; }
          else status = lines.length ? 'markers-observed-not-scored' : 'no-markers-observed';
        }
      }
      // Same archive, separate unscored raw evidence file; no changes to the
      // original logcat.txt or reports, no clearing the device's log buffer.
      const header = JSON.stringify({ diagnostic: 'post-verdict-pricing-v1', status,
        timeoutPid, pid: before, elapsedMs: Math.round(performance.now() - started), markerLines: lines.length });
      fs.writeFileSync(path.join(ex.out, 'post-verdict-pricing-logcat.txt'), [header, ...lines].join('\n') + '\n', { flag: 'wx' });
    } catch { /* Missing post-verdict evidence is not success and cannot change the scored outcome. */ }
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(error => {
    console.error(error);
    process.exit(1);
  });
}
