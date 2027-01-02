import React, { useMemo } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { verifiedCatalogueDetails } from '../data/detailsCatalogue';
import { profileSectionCount } from '../data/profile';
import { clearDepositRequirements, clearHomeLoanRequirements, profileRequirementImpact, type catalogueCounts } from '../data/profileRequirements';
import { useStore } from '../data/store';
import type { RateRow, SectionKey } from '../types';
import { uiCount, uiJoin, type UiLabel } from '../lib/uiCopy';
import { AppText, Button, Row } from './ui';

function countFacts(label: UiLabel, counts: ReturnType<typeof catalogueCounts> | null) {
  return counts ? uiJoin(label, ': ', uiCount(counts.products), ' ', 'products', ' · ',
    uiCount(counts.banks), ' ', 'banks', ' · ', uiCount(counts.rates), ' ', 'rates')
    : uiJoin(label, ': ', 'Pending');
}

/** Saved scope stays visible even when temporary filters return zero products. */
export const SavedRequirementsSummary = React.memo(function SavedRequirementsSummary({ section, onEdit, catalogueRows, visibleRates, onShowMatches, onResetView, factsOnly }: {
  visibleRates?: number; onShowMatches?: () => void; onResetView?: () => void;
  /** When Outside standard view cards follow, keep only the matching facts on-screen. */
  factsOnly?: boolean;
  section: SectionKey; onEdit?: () => void; catalogueRows?: readonly RateRow[] | null;
}) {
  const core = useStore(state => state.core);
  const profile = useStore(state => state.prefs.profileFilters);
  const details = useStore(state => state.details);
  const integrity = useStore(state => state.coreIntegrity);
  const manifest = useStore(state => state.manifest);
  const products = verifiedCatalogueDetails(core, integrity, manifest, details)?.products ?? null;
  const count = profileSectionCount(profile, section);
  const impact = useMemo(() => count > 0 ? profileRequirementImpact(core, profile, section, products, catalogueRows) : null, [count, core, profile, products, section, catalogueRows]);
  if (count === 0) return null;
  // Native audit identity belongs to the exact rendered count, not the persisted cache.
  // The existing verifiedCatalogueDetails gate has already checked both live digests.
  // Only public publication identities are exposed; never profile choices or inputs.
  const savingsEvidenceId = section === 'Savings' && impact?.matching && products && manifest && integrity
    ? `saved-savings-evidence:${manifest.run_date}:${manifest.tag}:${integrity.coreSha256}:${manifest.files.details.sha256}`
    : undefined;
  // Keep matching facts and Show saved matches under the heading so both stay
  // above the tab bar. Leave padding under the primary action — a flush hit
  // target against the tab bar drops emulator taps. Scope/Catalogue stay below.
  const showMatches = visibleRates === 0 && (impact?.matching?.rates ?? 0) > 0 && onShowMatches;
  return <View style={{ gap: factsOnly ? 4 : 6, paddingTop: factsOnly ? 4 : 8, paddingBottom: showMatches ? 20 : factsOnly ? 4 : 8 }} testID="saved-requirements-summary">
    <AppText variant="small" weight="700">{uiJoin('Saved requirements', ' · ', uiCount(count))}</AppText>
    {count > 0 ? <>
      <AppText testID={savingsEvidenceId} variant="tiny" color="textMuted">{countFacts('After saved requirements', impact?.matching ?? null)}</AppText>
      {visibleRates !== undefined ? <AppText variant="tiny" color="textMuted">{uiJoin('Visible rates', ': ', uiCount(visibleRates))}</AppText> : null}
    </> : null}
    {factsOnly ? null : <>
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        {showMatches
          ? <Button title="Show saved matches" android_ripple={null} onPress={onShowMatches} /> : null}
        {onResetView && visibleRates !== 0 ? <Button title="Reset Rates view" variant="ghost" android_ripple={null} onPress={onResetView} /> : null}
        <Button title="Edit saved requirements" variant="ghost" onPress={onEdit ?? (() => router.push('/profile'))} />
        <Button title={section === 'Mortgage' ? 'Clear Home loans requirements' : section === 'Savings' ? 'Clear Savings requirements' : 'Clear Term deposits requirements'}
          variant="ghost" onPress={() => {
            // Keep native ripple on press; defer the unmounting clear until after the press frame.
            requestAnimationFrame(() => {
              const state = useStore.getState();
              state.setPref('profileFilters', section === 'Mortgage' ? clearHomeLoanRequirements(state.prefs.profileFilters)
                : clearDepositRequirements(state.prefs.profileFilters, section));
            });
          }} />
      </Row>
      {count > 0 ? <>
        <AppText variant="tiny" color="textMuted">{uiJoin('Scope', ': ', 'All screens')}</AppText>
        <AppText variant="tiny" color="textMuted">{countFacts('Catalogue', impact?.catalogue ?? null)}</AppText>
      </> : null}
    </>}
  </View>;
});
