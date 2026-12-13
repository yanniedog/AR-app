// Pixel contrast is only attributable to a hierarchy that remained stable
// across the screenshot. A matching screen title alone does not prove a
// matching text position (e.g. an Updating row disappears before capture).
const PKG = 'com.eyex.australianrates';

function visibleGeometry(nodes, [width, height]) {
  const labels = nodes.filter(n => {
    if (n.pkg !== PKG || !Array.isArray(n.bounds) || n.bounds.length !== 4 ||
        !n.bounds.every(Number.isFinite)) return false;
    const [left, top, right, bottom] = n.bounds;
    return right > left && bottom > top && right > 0 && bottom > 0 &&
      left < width && top < height && (n.text || n.desc || n.cls === 'EditText');
  });
  if (!labels.some(n => n.cls !== 'EditText' && (n.text || n.desc))) return null;
  // Editable content is never used as an alignment fingerprint or exported.
  return labels.map(n => JSON.stringify([
    n.cls, n.id, n.cls === 'EditText' ? '' : n.text, n.cls === 'EditText' ? '' : n.desc,
    n.bounds, n.enabled, n.selected, n.checked, n.clickable,
  ])).sort();
}

export function contrastHierarchyEvidence(before, after, size) {
  const prior = visibleGeometry(before, size);
  const next = visibleGeometry(after, size);
  if (!prior || !next) return 'unavailable';
  return prior.length === next.length && prior.every((entry, i) => entry === next[i])
    ? 'stable' : 'changed';
}
