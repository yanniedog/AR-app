import React from 'react';
import { useLocalSearchParams, router, type Href } from 'expo-router';
import { ScreenScrollView } from '../../src/components/Screen';
import { AppText, Button } from '../../src/components/ui';
import { ArchivedCdrDetail } from '../../src/components/archive/ArchivedCdrDetail';
import { archivedBrowseProduct } from '../../src/data/archive/archivedCdrProductHistory';
import { uiLabel } from '../../src/lib/uiCopy';

export default function ArchiveDetail() {
  const {key}=useLocalSearchParams<{key?: string|string[]}>();
  const entry=archivedBrowseProduct(key);
  return <ScreenScrollView showDataHealthBanner={false}>
    {entry?<ArchivedCdrDetail entry={entry}/>:<>
      <AppText variant="h1">{uiLabel('Archive unavailable')}</AppText>
      <Button title="Archived observations" onPress={()=>router.replace('/archive' as Href)}/>
    </>}
  </ScreenScrollView>;
}
