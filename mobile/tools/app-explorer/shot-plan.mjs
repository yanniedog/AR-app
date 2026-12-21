// The intentional first-save prompt is itself one real Save. Reuse it as
// member 1 of the pair, rather than leave three rates in a fresh fixture.
export function savedPairSeeds(manifest, shot) {
  const earlierAlert = manifest.slice(0, manifest.indexOf(shot))
    .some(s => s.name === 'save-alert' && s.tapContains === 'Save,');
  return [1, 2].map(number => number === 1 && earlierAlert
    ? { number, tap: 'save-alert-tap-contains', dismissal: 'save-alert-dismiss-alert', prompt: 'save-alert' }
    : { number, tap: `${shot.name}-seed-${number}`, dismissal: `${shot.name}-seed-${number}-dismiss-alert` });
}

// Build the targeted screenshot steps in manifest order.
export function buildShotScript(manifest) {
  const script = [{ launch: true, name: 'cold start' }];
  for (const s of manifest) {
    if (s.seedSavedPair) {
      script.push({ open: '/browse', name: `${s.name}-seed-open` });
      for (const seed of savedPairSeeds(manifest, s)) {
        if (seed.prompt) continue; // That exact Save was already attempted.
        script.push({ tap: { contains: 'Save,', clickable: true, enabled: true, selected: false, minHeightPx: 95 }, scroll: true, saveFixture: true, name: seed.tap });
        // A missed first-save capture can leave its async prompt pending.
        script.push({ dismissSaveAlert: true, optional: true, name: seed.dismissal });
      }
    }
    script.push({ open: s.open, name: `${s.name}-open` });
    for (const [i, tap] of (s.taps || []).entries()) {
      script.push({ tap: { label: tap }, scroll: true, name: `${s.name}-tap-${i + 1}` });
    }
    if (s.tapContains) script.push({ tap: { contains: s.tapContains, clickable: true, enabled: true, ...(s.name === 'save-alert' ? { selected: false, minHeightPx: 95 } : {}) }, scroll: true, ...(s.name === 'save-alert' ? { saveFixture: true } : {}), name: `${s.name}-tap-contains` });
    if (s.tapId) script.push({ tap: { id: s.tapId, clickable: true }, scroll: true, name: `${s.name}-tap-id` });
    if (s.scroll) script.push({ scroll: 'down', times: s.scroll, name: s.visibleAction || s.visibleText || s.visibleContains ? `${s.name}-scroll` : s.name });
    if (s.visibleAction) script.push({ waitFor: { label: s.visibleAction, clickable: true, enabled: true }, timeout: 8000, name: s.name });
    else if (s.visibleText) script.push({ waitFor: { label: s.visibleText }, timeout: 8000, name: s.name });
    else if (s.visibleContains) script.push({ waitFor: { contains: s.visibleContains }, timeout: 8000, name: s.name });
    else if (!s.scroll) script.push({ wait: 600, name: s.name });
    // A freshly released APK will often have no newer offer. Supplement the
    // original screenshot only when native controls for a real offer exist.
    if (s.updateChangelog) {
      const control = 'update-changelog-' + s.updateChangelog;
      script.push({ tap: { id: control, clickable: true, enabled: true },
        scroll: s.updateChangelog === 'settings', optional: true, name: s.name + '-changelog-list' });
      script.push({ tap: { id: 'update-changelog-target', clickable: true, enabled: true },
        optional: true, name: s.name + '-changelog-target' });
      // Restore the compact presentation before other screenshot journeys.
      script.push({ tap: { id: control, clickable: true, enabled: true, label: 'Changelog' },
        optional: true, name: s.name + '-changelog-close' });
    }
    // Capture the native dialog before dismissing it, never enable notifications.
    if (s.name === 'save-alert') script.push({ dismissSaveAlert: true, name: 'save-alert-dismiss-alert' });
  }
  return script;
}
