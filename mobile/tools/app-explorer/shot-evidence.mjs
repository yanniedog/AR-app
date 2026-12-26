// Verify the actual foreground hierarchy, not merely a successful deep link
// or a wait that matched before the final screenshot.
import { appNodes, bottomBarTop, keyboardTop } from './ux-checks.mjs';

const PKG = 'com.eyex.australianrates';
const MIN_TARGET_PX = 95; // 48 dp at the audit's 320 dpi, allowing one rounding pixel.
const norm = value => (value || '').toLowerCase().replace(/\s+/g, ' ').trim();
const matchesLabel = (node, label) => [node.text, node.desc].some(value => norm(value) === norm(label));
const boundsInside = (node, [width, height], minWidth = 1, minHeight = 1) => {
  const [left, top, right, bottom] = node.bounds;
  return left >= 0 && right <= width && top >= 0 && bottom <= height
    && right - left >= minWidth && bottom - top >= minHeight;
};

// Android status/navigation bars and the IME are not modal windows. Detect
// external permission/chooser/install windows and dialog-specific system nodes
// even when the app's hierarchy remains visible underneath.
export function systemDialogPresent(nodes) {
  return appNodes(nodes).some(n => {
    if (n.pkg === PKG) return false;
    if (/(?:^|\.)(?:permissioncontroller|intentresolver|packageinstaller)$/.test(n.pkg || '')) return true;
    return (n.pkg === 'android' || n.pkg === 'com.android.systemui')
      && (/dialog|alert_?title|^button[123]$|buttonPanel|^permission_/i.test(n.id || '')
        || /Dialog$/.test(n.cls || '') || (n.id === 'headline' && n.text === 'Sharing text'));
  });
}

// Match the exact native Save marker, rather than the product label (which
// can be shared by several rate tiers). The audit must never tap a system
// control or an already-saved rate to seed the fixture.
export function shotSaveIdentity(node, nodes, size) {
  const viewport = [size[0], Math.min(size[1], bottomBarTop(appNodes(nodes, PKG), size), keyboardTop(nodes, size))];
  return node?.pkg === PKG && node.clickable && node.enabled && !node.selected
    && /^rate-save:.+:\d+$/.test(node.id || '') && /^Save,/i.test(node.desc || node.text || '')
    && boundsInside(node, viewport, MIN_TARGET_PX, MIN_TARGET_PX)
    ? node.id : null;
}

// The native Alert title is not a clickable control. Only the exact negative
// button within this app's first-save dialog may be tapped by the shot driver.
export function saveAlertEvidence(nodes, size) {
  const app = appNodes(nodes, PKG);
  const systemDialog = systemDialogPresent(nodes);
  const nativeTitles = app.filter(n => n.id === 'alert_title');
  const title = !systemDialog && nativeTitles.length === 1 && matchesLabel(nativeTitles[0], 'Enable alerts')
    ? nativeTitles[0] : null;
  const button = (id, label) => {
    if (!title) return null;
    const hits = app.filter(n => n.id === id && n.cls === 'Button' && n.clickable && n.enabled
      && matchesLabel(n, label) && boundsInside(n, size));
    return hits.length === 1 ? hits[0] : null;
  };
  return { available: app.length > 0, nativeDialog: systemDialog || nativeTitles.length > 0, systemDialog, title,
    notNow: button('button2', 'Not now'), alertsOn: button('button1', 'Alerts on') };
}

// A settled Save may still be waiting for the app's asynchronous storage
// check. Do not declare absence based on one hierarchy. Bound the wait and
// accept absence only from a usable hierarchy at or after the grace period.
export async function observeSaveAlert(readNodes, size, { graceMs = 5000, timeoutMs = 8000, intervalMs = 300 } = {}) {
  const graceEnd = Date.now() + graceMs;
  const deadline = graceEnd + timeoutMs;
  let evidence;
  do {
    evidence = saveAlertEvidence(await readNodes(deadline), size);
    if (evidence.nativeDialog || (evidence.available && Date.now() >= graceEnd)) return evidence;
    if (Date.now() < deadline) await new Promise(resolve => setTimeout(resolve, Math.min(intervalMs, deadline - Date.now())));
  } while (Date.now() < deadline);
  return evidence;
}

export function shotCaptureFlags(shot, { nodes, size }) {
  const app = appNodes(nodes, PKG);
  if (systemDialogPresent(nodes)) return ['unexpected system dialog obscures screenshot'];
  if (!app.length || !Array.isArray(size) || size.length !== 2 || !size.every(n => Number.isFinite(n) && n > 0)) {
    return ['could not verify screenshot from UI capture'];
  }
  const alert = saveAlertEvidence(nodes, size);
  if (shot.name === 'save-alert') {
    if (!alert.title || !boundsInside(alert.title, size)) return ['first-save dialog not captured'];
    return [['Not now', alert.notNow], ['Alerts on', alert.alertsOn]]
      .filter(([, button]) => !button || !boundsInside(button, size, MIN_TARGET_PX, MIN_TARGET_PX))
      .map(([label]) => `dialog action unavailable or below 48 dp: ${label}`);
  }
  if (alert.nativeDialog) return ['unexpected native dialog obscures screenshot'];
  const viewport = [size[0], Math.min(size[1], bottomBarTop(app, size), keyboardTop(nodes, size))];
  if (shot.visibleAction && !app.some(n => matchesLabel(n, shot.visibleAction) && n.clickable && n.enabled
    && boundsInside(n, viewport, 1, MIN_TARGET_PX))) return [`action unavailable: ${shot.visibleAction}`];
  if (shot.visibleText && !app.some(n => matchesLabel(n, shot.visibleText) && boundsInside(n, viewport))) {
    return [`text not visible: ${shot.visibleText}`];
  }
  if (shot.visibleContains && !app.some(n => [n.text, n.desc].some(value => norm(value).includes(norm(shot.visibleContains)))
    && boundsInside(n, viewport))) return [`text fragment not visible: ${shot.visibleContains}`];
  if (shot.name === 'projections') {
    // The upper capture already contains a repayment label clipped at the tab
    // bar. Require the adjacent redacted currency editor, not that label alone.
    const label = app.find(n => matchesLabel(n, 'Regular repayment') && boundsInside(n, viewport));
    const editor = label && app.find(n => n.cls === 'EditText' && n.enabled
      && n.bounds[0] >= label.bounds[0] && n.bounds[2] <= label.bounds[2]
      && n.bounds[1] >= label.bounds[3] && n.bounds[1] - label.bounds[3] <= 32
      && boundsInside(n, viewport, MIN_TARGET_PX, MIN_TARGET_PX));
    if (!editor) return ['regular repayment editor not fully visible'];
  }
  return [];
}

// The dedicated archive shot uses its real route-open capture as the index
// proof before entering the detail. Keep the existing 20 primary shot slots.
export function archiveIndexCaptureFlags(capture, png) {
  if (!capture || !Array.isArray(capture.nodes) || !Array.isArray(capture.size) ||
      capture.size.length !== 2 || capture.size[0] !== 720 || capture.size[1] !== 1600) {
    return ['archive index hierarchy profile mismatch'];
  }
  if (!Buffer.isBuffer(png) || png.length < 33 || png.readUInt32BE(0) !== 0x89504e47 ||
      png.readUInt32BE(4) !== 0x0d0a1a0a || png.toString('ascii', 12, 16) !== 'IHDR' ||
      png.readUInt32BE(16) !== 720 || png.readUInt32BE(20) !== 1600) {
    return ['archive index PNG profile mismatch'];
  }
  const checks = [
    {visibleText:'Archived CDR observations'},
    {visibleText:'Historical source only'},
    {visibleText:'HSBC Bonus Savings Account - AUD'},
    {visibleText:'Observed days: 25 / 89'},
    {visibleAction:'Archived observations'},
  ];
  const flags = checks.flatMap(check => shotCaptureFlags({name:'archived-hsbc-evidence-top-index', ...check}, capture));
  const app = appNodes(capture.nodes, PKG);
  const viewport = [capture.size[0], Math.min(capture.size[1], bottomBarTop(app, capture.size), keyboardTop(capture.nodes, capture.size))];
  const controls = app.filter(node => node.id === 'archived-cdr-open-detail');
  if (controls.length !== 1 || !matchesLabel(controls[0], 'Archived observations') || !controls[0].clickable ||
      !controls[0].enabled || !boundsInside(controls[0], viewport, 1, MIN_TARGET_PX)) flags.push('archive detail control not fully visible');
  return [...new Set(flags)];
}
