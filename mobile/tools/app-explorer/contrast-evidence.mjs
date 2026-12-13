// Contrast needs corroborating native geometry and pixels. A matching title,
// or even matching hierarchies alone, is not proof of screenshot-time layout.
import { decodePng } from './ux-checks.mjs';

const PKG = 'com.eyex.australianrates';

function visibleBounds(n, [width, height]) {
  if (!Array.isArray(n.bounds) || n.bounds.length !== 4 ||
      !n.bounds.every(Number.isInteger)) return false;
  const [left, top, right, bottom] = n.bounds;
  return right > left && bottom > top && right > 0 && bottom > 0 &&
    left < width && top < height;
}

function visibleLabels(nodes, size) {
  return nodes.filter(n => n.pkg === PKG && visibleBounds(n, size) &&
    (n.text || n.desc || n.cls === 'EditText'));
}

function visibleGeometry(labels) {
  if (!labels.some(n => n.cls !== 'EditText' && (n.text || n.desc))) return null;
  // Editable content is never used as an alignment fingerprint or exported.
  return labels.map(n => JSON.stringify([
    n.cls, n.id, n.cls === 'EditText' ? '' : n.text, n.cls === 'EditText' ? '' : n.desc,
    n.bounds, n.enabled, n.selected, n.checked, n.clickable,
  ])).sort();
}

function overlaps(a, b) {
  return Math.min(a[2], b[2]) > Math.max(a[0], b[0]) &&
    Math.min(a[3], b[3]) > Math.max(a[1], b[1]);
}

// A visible foreign window may obscure app text even when app geometry has
// not changed. Bounds alone cannot establish its opacity, so withhold scoring.
function foreignOverlap(nodes, labels, size) {
  return nodes.some(n => n.pkg && n.pkg !== PKG && visibleBounds(n, size) &&
    labels.some(label => overlaps(n.bounds, label.bounds)));
}

export function contrastHierarchyEvidence(before, after, size) {
  const beforeLabels = visibleLabels(before, size);
  const afterLabels = visibleLabels(after, size);
  const prior = visibleGeometry(beforeLabels);
  const next = visibleGeometry(afterLabels);
  if (!prior || !next || foreignOverlap(before, beforeLabels, size) ||
      foreignOverlap(after, afterLabels, size)) return 'unavailable';
  return prior.length === next.length && prior.every((entry, i) => entry === next[i])
    ? 'stable' : 'changed';
}

// Require independent pixels after the second hierarchy dump, matching the
// retained screenshot over the app label regions. This catches transient
// layout changes missed by matching hierarchy observations, without treating
// unrelated status-bar/animation pixels as app text. It is corroboration,
// not an atomic UI/screenshot guarantee.
export function contrastCaptureEvidence(before, after, size, firstPng, secondPng) {
  const geometry = contrastHierarchyEvidence(before, after, size);
  if (geometry !== 'stable') return geometry;
  if (!Buffer.isBuffer(firstPng) || !Buffer.isBuffer(secondPng)) return 'unavailable';
  const first = decodePng(firstPng);
  const second = firstPng.equals(secondPng) ? first : decodePng(secondPng);
  const [width, height] = size;
  if (!first || !second || first.width !== width || second.width !== width ||
      first.height !== height || second.height !== height) return 'unavailable';
  for (const { bounds: [l, t, r, b] } of visibleLabels(before, size)) {
    for (let y = Math.max(0, t); y < Math.min(height, b); y++) {
      const start = (y * width + Math.max(0, l)) * 4;
      const end = (y * width + Math.min(width, r)) * 4;
      if (!first.data.subarray(start, end).equals(second.data.subarray(start, end))) return 'changed';
    }
  }
  return 'stable';
}
