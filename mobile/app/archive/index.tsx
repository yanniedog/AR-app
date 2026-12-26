import React from 'react';
import { useAuditStaticRoute } from '../../src/hooks/useAuditStaticRoute';
import { router, type Href } from 'expo-router';
import { ScreenScrollView } from '../../src/components/Screen';
import { AppText, Button, Card } from '../../src/components/ui';
import { archivedBrowseProducts } from '../../src/data/archive/archivedCdrProductHistory';
import { uiCount, uiJoin, uiLabel, uiPublishedText } from '../../src/lib/uiCopy';

export default function ArchiveIndex() {
  const entries=archivedBrowseProducts();
  const measureAuditContent=useAuditStaticRoute({action:'archive.index.open',surface:'archive.index',route:'/archive',available:entries.length>0});
  return <ScreenScrollView showDataHealthBanner={false} testID="archived-cdr-index" onContentSizeChange={measureAuditContent}>
    <AppText variant="h1" weight="700">{uiLabel('Archived CDR observations')}</AppText>
    <AppText color="textMuted">{uiLabel('Historical source only')}</AppText>
    {!entries.length?<AppText>{uiLabel('Archive unavailable')}</AppText>:entries.map(entry=>
      <Card key={entry.archiveId} variant="outlined" style={{gap:8}}>
        <AppText weight="700">{uiPublishedText(entry.name)??uiLabel('Unknown')}</AppText>
        <AppText color="textMuted">{uiJoin('Observed days',': ',uiCount(entry.coverage.observedDays),' / ',uiCount(entry.coverage.totalDays))}</AppText>
        <Button title="Archived observations" testID="archived-cdr-open-detail" onPress={()=>router.push({pathname:'/archive/[key]',params:{key:entry.archiveId}} as unknown as Href)}/>
      </Card>)}
  </ScreenScrollView>;
}
