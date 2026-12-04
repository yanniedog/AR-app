import React from 'react';
import { useStore } from '../data/store';
import { SECTION_ORDER } from '../constants';
import { useRatesSession, updateRatesSection } from '../data/ratesSession';
import { CompactToggle } from './controls';

export function LenderWebsiteToggle({ checked }: { checked: boolean }) {
  const hydrated = useStore(state => state.hydrated);
  if (!hydrated) return null;
  const setWebsitePreference = (enabled: boolean) => {
    useStore.getState().setPref('lenderWebsiteOnly', enabled);
    // A saved search owns its original scope until the user explicitly changes it.
    for (const section of SECTION_ORDER) {
      const { lenderWebsiteOnly: scoped, ...filters } = useRatesSession.getState().sections[section].filters;
      if (scoped !== undefined) updateRatesSection(section, { filters }, true);
    }
  };
  return <CompactToggle testID="lender-website-available" label="Lender website available" value={checked}
    onChange={setWebsitePreference} />;
}
