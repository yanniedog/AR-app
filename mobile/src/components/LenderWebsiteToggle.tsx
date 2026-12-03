import React from 'react';
import { useStore } from '../data/store';
import { CompactToggle } from './controls';

export function LenderWebsiteToggle() {
  const checked = useStore(state => state.prefs.lenderWebsiteOnly !== false);
  return <CompactToggle testID="lender-website-available" label="Lender website available" value={checked}
    onChange={value => useStore.getState().setPref('lenderWebsiteOnly', value)} />;
}
