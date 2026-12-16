import { useProductCriteria } from '../../hooks/useProductCriteria';
import { useStore } from '../../data/store';
import { publishedAttributeGroups } from '../../data/publishedAttributeGroups';
import { ProductDocuments } from './ProductDocuments';
import { ProductPageLinks } from './ProductPageLink';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import type { ProductDetail } from '../../types';
import { AppText, Card, Disclosure } from '../ui';
import { DetailGroup, ProductFacts } from './ProductDetailParts';
import { ProductTermsDisclosure } from './ProductTermsDisclosure';
import { ProductEvidenceDisclosure } from './ProductEvidenceDisclosure';
import { uiCount, uiJoin, uiLabel, uiProductName, uiProviderName, type UiText } from '../../lib/uiCopy';

export function publishedItemCount(items: unknown[] | undefined): UiText {
  return items?.length ? uiCount(items.length) : uiLabel('Unknown');
}

/** All reported items remain reachable; a count never implies complete terms. */
export function ComparisonDisclosures({
  name, provider, productKey, productDetails, loading,
}: {
  name: string;
  provider: string;
  productKey: string;
  productDetails?: ProductDetail;
  loading: boolean;
}) {
  const manifest = useStore(state => state.manifest);
  const details = useStore(state => state.details);
  const productCriteria = useProductCriteria(manifest, details?.products, true, [productKey]);
  const descriptiveDetail = productCriteria.lookup?.[productKey] ?? productDetails;
  const attributeFacts = useMemo(
    () => publishedAttributeGroups(productDetails, descriptiveDetail),
    [descriptiveDetail, productDetails],
  );
  return (
    <ProductPageLinks overview={productDetails?.links?.overview} productDetails={descriptiveDetail}><Card variant="outlined" style={{ gap: 12 }}>
      <View>
        <AppText variant="body" weight="700">{uiProductName({ product_name: name })}</AppText>
        <AppText variant="small" color="textMuted">{uiProviderName({ provider })}</AppText>
      </View>
      <AppText variant="small" color="textMuted">{uiJoin('Coverage', ' · ', 'Unverified', ' · ', 'Eligibility unverified')}</AppText>
      <DetailGroup showMissing defaultOpen={false} key={`${productKey}:fees`} title="Fees" icon="cash-outline" items={attributeFacts.fees.items} normalizedFacts={attributeFacts.fees.normalizedFacts} standardizedFacts={attributeFacts.fees.standardizedFacts} loading={loading} />
      <DetailGroup showMissing defaultOpen={false} key={`${productKey}:eligibility`} title="Eligibility" icon="person-outline" items={attributeFacts.eligibility.items} normalizedFacts={attributeFacts.eligibility.normalizedFacts} standardizedFacts={attributeFacts.eligibility.standardizedFacts} loading={loading} />
      <DetailGroup showMissing defaultOpen={false} key={`${productKey}:features`} title="Features" icon="information-circle-outline" items={attributeFacts.features.items} normalizedFacts={attributeFacts.features.normalizedFacts} standardizedFacts={attributeFacts.features.standardizedFacts} loading={loading} />
      <DetailGroup showMissing defaultOpen={false} key={`${productKey}:constraints`} title="Constraints" icon="information-circle-outline" items={attributeFacts.constraints.items} normalizedFacts={attributeFacts.constraints.normalizedFacts} standardizedFacts={attributeFacts.constraints.standardizedFacts} loading={loading} />
      {!loading && !productDetails ? <AppText variant="small">{uiLabel("Product details unavailable")}</AppText> : null}
      <ProductFacts defaultOpen={false} key={`${productKey}:facts`} productDetails={descriptiveDetail ?? null} />
      <ProductDocuments key={`${productKey}:documents`} productDetails={descriptiveDetail} />
      <ProductTermsDisclosure productKey={productKey} />
      <ProductEvidenceDisclosure productKey={productKey} />
    </Card></ProductPageLinks>
  );
}

/** Engine support does not establish approved product contracts or customer scenarios. */
export function PersonalCostComparisonDisclosure() {
  const [open, setOpen] = useState(false);
  return <Disclosure title="Total-cost difference" open={open} onToggle={() => setOpen(value => !value)}>
    <AppText variant="small">{uiLabel("Unavailable")}</AppText>
    <AppText variant="small" color="textMuted">{uiJoin('Fees unverified', ' · ', 'Eligibility unverified')}</AppText>
  </Disclosure>;
}
