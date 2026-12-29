import React, { useState } from 'react';
import { View } from 'react-native';
import { useTrustedExternalUrl } from '../ExternalLinkConfirmation';
import { AppText, Badge, Button, Card } from '../ui';
import { uiDate, uiLabel, uiJoin, uiProviderName } from '../../lib/uiCopy';
import type { SectionKey } from '../../types';

// Historical statements about one decision. These do not enter the observed-rate
// ranking, since an announced effective date and a first observed move differ.
const decision = '2025-08-12';
const westpacSource = 'https://www.westpac.com.au/about-westpac/media/media-releases/2025/12-august2/';
const announcements = [
  { provider: 'ANZ', section: 'Mortgage', scope: 'Variable home loans', effective: '2025-08-22', source: 'https://www.anz.com.au/newsroom/media/2025/august/anz-announces-cut-to-variable-home-loan-rates/' },
  { provider: 'CommBank', section: 'Mortgage', scope: 'Variable home loans', effective: '2025-08-22', source: 'https://www.commbank.com.au/articles/newsroom/2025/08/CBA-cuts-home-loan-interest-rates-August-2025.html' },
  { provider: 'NATIONAL AUSTRALIA BANK', section: 'Mortgage', scope: 'Standard variable home loans', marketOnly: true, effective: '2025-08-25', source: 'https://www.nab.com.au/news/interest-rates/nab-cuts-home-loan-interest-rate' },
  { provider: 'Westpac', section: 'Mortgage', scope: 'Variable home loans', effective: '2025-08-26', source: westpacSource },
  { provider: 'Westpac', section: 'Savings', product: 'Westpac Life', scope: 'Westpac Life · Bonus rate included', effective: '2025-08-22', source: westpacSource },
  { provider: 'Westpac', section: 'Savings', product: 'Westpac eSaver', scope: 'Westpac eSaver · New online customers · Five-month introductory rate', effective: '2025-08-22', source: westpacSource },
] as const;

// RBA: https://www.rba.gov.au/media-releases/2025/mr-25-22.html
// All six published changes were -25 bp after the -25 bp decision.
export function BankCutAnnouncements({ section, provider, product, rateType, collapsedByDefault = false }: { section: SectionKey; provider?: string; product?: string; rateType?: string | null; collapsedByDefault?: boolean }) {
  const [expanded, setExpanded] = useState(!collapsedByDefault);
  const { requestExternalUrl } = useTrustedExternalUrl();
  if (provider && section === 'Mortgage' && !['VARIABLE', 'BUNDLE_DISCOUNT_VARIABLE'].includes(rateType?.toUpperCase() ?? '')) return null;
  const records = announcements.filter(a => a.section === section && (!provider || (a.provider === provider && !('marketOnly' in a) &&
    (!('product' in a) || a.product === product))));
  if (!records.length) return null;
  return <View style={{ gap: 8 }}>
    {collapsedByDefault ? <Button variant="secondary" title={uiJoin(expanded ? 'Hide' : 'Show', ' ', 'Lender announcements', ' · ', uiDate(decision))}
      accessibilityState={{ expanded }} onPress={() => setExpanded(value => !value)} /> : null}
    {expanded ? <Card variant="outlined" style={{ gap: 12 }}>
    <AppText variant="h3">{uiLabel('Lender announcements')}</AppText>
    <AppText variant="tiny" color="textMuted">{uiJoin('RBA cut', ' · ', uiDate(decision), ' · ', '25 bp')}</AppText>
    <Button title="RBA decision" variant="secondary" onPress={() => requestExternalUrl({
      url: 'https://www.rba.gov.au/media-releases/2025/mr-25-22.html', purpose: 'official_economic_source', label: 'Source',
    })} />
    {records.map(a => <View key={a.scope + a.provider} style={{ gap: 3 }}>
      <AppText weight="700">{uiJoin(uiProviderName(a), ' · ', a.scope)}</AppText>
      <Badge tone={section === 'Mortgage' ? 'success' : 'danger'} label={uiJoin('Full', ' · ', '25 bp', ' · ', Math.round((Date.parse(a.effective) - Date.parse(decision)) / 86400000), ' ', 'days')} />
      <AppText variant="tiny" color="textMuted">{uiJoin('Effective date', ' · ', uiDate(a.effective))}</AppText>
      <Button title="Lender announcement" variant="secondary" onPress={() => requestExternalUrl({url: a.source, purpose: 'lender_source', label: 'Source'})} />
    </View>)}
    </Card> : null}
  </View>;
}
