// Build the targeted screenshot steps in manifest order.
export function buildShotScript(manifest) {
  const script = [{ launch: true, name: 'cold start' }];
  for (const s of manifest) {
    if (s.seedSavedPair) {
      script.push({ open: '/browse', name: `${s.name}-seed-open` });
      for (let i = 0; i < 2; i += 1) {
        script.push({ tap: { contains: 'Save,', clickable: true, enabled: true }, scroll: true, name: `${s.name}-seed-${i + 1}` });
        // Recover if the first-save capture missed the one-shot prompt.
        script.push({ dismissSaveAlert: true, optional: true, name: `${s.name}-seed-${i + 1}-dismiss-alert` });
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
    // Capture the native dialog before dismissing it, never enable notifications.
    if (s.name === 'save-alert') script.push({ dismissSaveAlert: true, name: 'save-alert-dismiss-alert' });
  }
  return script;
}
