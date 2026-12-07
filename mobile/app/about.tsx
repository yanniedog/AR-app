import { useAuditStaticRoute } from '../src/hooks/useAuditStaticRoute';
import * as Application from 'expo-application';
import { router } from 'expo-router';
import React, { useState } from 'react';

import { ScreenScrollView } from '../src/components/Screen';
import { ShareQrModal } from '../src/components/ShareQrModal';
import {
  DisclosureGroup,
  InfoRow,
  NavRow,
  Section,
  SettingsGap,
} from '../src/components/settings/settingsUi';
import { APP_OPERATOR, uiAppOperatorLegalName, uiIdentifier, uiJoin, uiLabel } from '../src/lib/uiCopy';
import { markAuditEntryScreenOpenPressed } from '../src/lib/auditEntryTrace';
import { PUBLISHER_IDENTITY } from '../src/lib/privacyPolicy';

export default function AboutScreen() {
  const [shareOpen, setShareOpen] = useState(false);
  const measureAuditContent = useAuditStaticRoute({ action: 'about.open', surface: 'about.overview', route: '/about' });
  const appVersion = Application.nativeApplicationVersion?.trim();
  const buildVersion = Application.nativeBuildVersion?.trim();
  const versionValue = appVersion && buildVersion
    ? uiJoin(uiIdentifier(appVersion), ' ', '(', uiIdentifier(buildVersion), ')')
    : appVersion
      ? uiIdentifier(appVersion)
      : buildVersion
        ? uiIdentifier(buildVersion)
        : uiLabel('Unavailable');

  return (
    <ScreenScrollView onContentSizeChange={measureAuditContent} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      <Section title="Australian Rates">
        <InfoRow
          label="Name"
          value={uiIdentifier(PUBLISHER_IDENTITY.operatingAs)}
        />
        <SettingsGap size={4} />
        <InfoRow
          label="Legal"
          value={uiIdentifier(PUBLISHER_IDENTITY.legalName)}
        />
        <SettingsGap size={4} />
        <InfoRow
          label="Version"
          value={versionValue}
        />
        <SettingsGap size={4} />
        <InfoRow label="Operator" value={uiAppOperatorLegalName(APP_OPERATOR)} />
        <SettingsGap size={4} />
        <NavRow icon="share-social-outline" label="Share app" onPress={() => setShareOpen(true)} />
      </Section>

      <Section title="Legal">
        <NavRow
          icon="document-text-outline"
          label="Terms"
          onPress={() => router.push('/terms')}
        />
        <SettingsGap size={4} />
        <NavRow
          icon="code-slash-outline"
          label="Open-source notices"
          onPress={() => router.push('/third-party-notices')}
        />
      </Section>

      <Section title="Support">
        <DisclosureGroup title="Diagnostics" defaultOpen={false}>
          <SettingsGap size={6} />
          <NavRow
            icon="speedometer-outline"
            label="App health audit"
            onPress={() => {
              markAuditEntryScreenOpenPressed();
              router.push('/performance-audit');
            }}
          />
          <SettingsGap size={4} />
          <NavRow
            icon="document-text-outline"
            label="Debug log"
            onPress={() => router.push('/debug-log')}
          />
        </DisclosureGroup>
      </Section>
      <ShareQrModal visible={shareOpen} onClose={() => setShareOpen(false)} />
    </ScreenScrollView>
  );
}
