import { hasBalanceScope } from '../../data/balanceScopeEvidence';
import React, { useMemo } from 'react';
import { View } from 'react-native';
import { AppText } from '../ui';
import { useStore } from '../../data/store';
import { scopedRateConditions, type ScopedRateConditions } from '../../data/rateConditions';
import type { RateRow, SectionKey } from '../../types';
import { scopedFinancialConditionFacts } from '../../data/scopedFinancialConditionFacts';
import { balanceScopeFacts, uiConditionFact } from '../../lib/financialUiCopy';
import { uiLabel } from '../../lib/uiCopy';
import { FinancialFactRows } from './FinancialFactRows';

export function RateConditionsDisclosure({ model, row, balanceScopeRecorded = false }: { model: ScopedRateConditions; row?: RateRow; balanceScopeRecorded?: boolean }) {
  const facts = scopedFinancialConditionFacts(model);
  const sourceBalanceRecorded = balanceScopeRecorded || (row !== undefined && hasBalanceScope(row));
  return <View style={{ gap: 6 }}>
    <AppText variant="small" weight="600">{uiLabel("Conditions")}</AppText>
    <FinancialFactRows linkToProduct rows={[...(row ? balanceScopeFacts(row) : []), ...facts.facts.filter(f => !sourceBalanceRecorded || f.kind !== 'published-balance-range').map(uiConditionFact),
      ...(facts.unresolved.length || facts.state === 'unverified' ? [{ label: 'Conditions' as const, value: uiLabel('Unverified') }] : []),
      { label: 'Eligibility', value: uiLabel('Unassessed') }]} />
  </View>;
}
export function SelectedRateConditions({ row, section }: { row: RateRow; section: SectionKey }) {
  const core = useStore(s => s.core), details = useStore(s => s.details), manifest = useStore(s => s.manifest), coreIntegrity = useStore(s => s.coreIntegrity);
  const model = useMemo(() => scopedRateConditions(row, section, { core, details, manifest, coreIntegrity }), [row, section, core, details, manifest, coreIntegrity]);
  return <RateConditionsDisclosure model={model} row={row} />;
}
