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

// The native Alert title is not a clickable control. Only the exact negative
// button within this app's first-save dialog may be tapped by the shot driver.
export function saveAlertEvidence(nodes, size) {
  const app = appNodes(nodes, PKG);
  const nativeTitles = app.filter(n => n.id === 'alert_title');
  const title = nativeTitles.length === 1 && matchesLabel(nativeTitles[0], 'Enable alerts')
    ? nativeTitles[0] : null;
  const button = (id, label) => {
    if (!title) return null;
    const hits = app.filter(n => n.id === id && n.cls === 'Button' && n.clickable && n.enabled
      && matchesLabel(n, label) && boundsInside(n, size));
    return hits.length === 1 ? hits[0] : null;
  };
  return { available: app.length > 0, nativeDialog: nativeTitles.length > 0, title,
    notNow: button('button2', 'Not now'), alertsOn: button('button1', 'Alerts on') };
}

export function shotCaptureFlags(shot, { nodes, size }) {
  const app = appNodes(nodes, PKG);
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
