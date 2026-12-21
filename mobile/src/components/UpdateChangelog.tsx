import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { useAuditExternalLinks } from '../hooks/useAuditExternalLinks';
import type { VersionChangelogSummary } from '../lib/changelog';
import { uiIdentifier, uiJoin, uiLabel, uiReleaseChange } from '../lib/uiCopy';
import { versionGt } from '../lib/versionCompare';
import { useTheme } from '../theme/ThemeProvider';
import Ionicons from './icons/AppIcon';
import { useTrustedExternalUrl } from './ExternalLinkConfirmation';
import { AppText } from './ui';

export function UpdateChangelogToggle({ expanded, onPress, surface, compact = false }: {
  expanded: boolean;
  onPress: () => void;
  surface: 'banner' | 'settings';
  compact?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Changelog"
      testID={`update-changelog-${surface}`}
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={{ minWidth: 48, minHeight: 48, paddingHorizontal: 6, flexShrink: 0,
        flexDirection: 'row', gap: 4, alignItems: 'center', justifyContent: 'center' }}
    >
      <Ionicons name={expanded ? 'chevron-up' : compact ? 'document-text-outline' : 'chevron-down'}
        size={17} color={theme.colors.textMuted} />
      {!compact ? <AppText variant="tiny" color="textMuted">{uiLabel('Changelog')}</AppText> : null}
    </Pressable>
  );
}

/** Keep links inventoried even while the optional release notes are closed. */
export function useUpdateChangelogLinks(entries: readonly VersionChangelogSummary[], targetVersion?: string) {
  useAuditExternalLinks(targetVersion ? entries
    .filter(entry => !versionGt(entry.version, targetVersion) && typeof entry.releaseUrl === 'string' && entry.releaseUrl)
    .map(entry => ({
      url: entry.releaseUrl, purpose: 'app_release' as const, label: 'Australian Rates ' + entry.version + ' changelog',
    })) : []);
}

export function UpdateChangelogPanel({ entries, targetVersion }: {
  entries: readonly VersionChangelogSummary[];
  targetVersion: string;
}) {
  const theme = useTheme();
  const { requestExternalUrl } = useTrustedExternalUrl();
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);
  // Trust only listed releases no newer than the offered target; a version gap
  // can be an unpublished build, so never infer an entry from its version number.
  const versions = new Map(entries
    .filter(entry => !versionGt(entry.version, targetVersion))
    .map(entry => [entry.version, entry]));
  if (!versions.has(targetVersion)) versions.set(targetVersion, { version: targetVersion, summaryBullets: [], releaseUrl: '' });
  const ordered = [...versions.keys()].sort((a, b) => versionGt(a, b) ? -1 : versionGt(b, a) ? 1 : 0);
  return (
    <ScrollView nestedScrollEnabled style={{ maxHeight: 180, alignSelf: 'stretch' }}>
      {ordered.map(version => {
        const expanded = expandedVersion === version;
        const entry = versions.get(version);
        const bullets = Array.from({ length: 5 }, (_, index) => uiReleaseChange(entry, index))
          .filter(note => note != null);
        const label = uiJoin(version === targetVersion ? 'Target version' : 'Version', ' ', uiIdentifier(version));
        return (
          <View key={version} style={{ borderTopWidth: 1, borderTopColor: theme.colors.border }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={label}
              testID={version === targetVersion ? "update-changelog-target" : undefined}
              accessibilityState={{ expanded }}
              onPress={() => setExpandedVersion(expanded ? null : version)}
              style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}
            >
              <AppText variant="tiny" weight="700" style={{ flexShrink: 1 }}>{label}</AppText>
              <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color={theme.colors.textMuted} />
            </Pressable>
            {expanded ? (
              <View style={{ paddingBottom: 8, gap: 4 }}>
                {bullets.length ? bullets.map((note, index) => (
                  <AppText key={index} variant="small">{uiJoin(uiLabel('•'), ' ', note)}</AppText>
                )) : <AppText variant="small" color="textMuted">{uiLabel('Release notes unavailable')}</AppText>}
                {entry?.releaseUrl ? (
                  <Pressable
                    accessibilityRole="link"
                    accessibilityLabel={uiJoin('Full changelog', ' ', uiIdentifier(version))}
                    onPress={() => requestExternalUrl({
                      url: entry.releaseUrl, purpose: 'app_release', label: 'Australian Rates ' + version + ' changelog',
                    })}
                    style={{ minHeight: 48, justifyContent: 'center' }}
                  >
                    <AppText variant="tiny" color="primary">{uiLabel('Full changelog')}</AppText>
                  </Pressable>
                ) : null}
              </View>
            ) : null}
          </View>
        );
      })}
    </ScrollView>
  );
}
