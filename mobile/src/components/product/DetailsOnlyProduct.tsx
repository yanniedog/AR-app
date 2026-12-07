import { ProductBankBehaviour } from '../passthrough/BankBehaviour';
import { useProductCriteria } from '../../hooks/useProductCriteria';
import { ProductDocuments } from './ProductDocuments';
import { ProductPageLinks, ProductWebLink } from './ProductPageLink';
import type { RateScenario } from '../../data/publicRateModel';
import { usePublicRateCatalogue } from '../../data/publicRateCatalogue';
import { DiscoveryRateStatus, PublicRateEvidence } from '../scenario/PublicRateEvidence';
import { ActivityPeriodCalculation } from './ActivityPeriodCalculation';
import { MortgagePeriodCalculation } from './MortgagePeriodCalculation';
import { SavingsPeriodCalculation } from './SavingsPeriodCalculation';
import { detailsDisplayIdentity } from '../../data/detailsCatalogue';
import { humanizeEnum } from '../../data/format';
import { publishedAttributeGroups } from '../../data/publishedAttributeGroups';
import { EligibilityAssessment } from './EligibilityAssessment';
import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { useDetailsCatalogue } from '../../hooks/useDetailsCatalogue';
import { ScreenScrollView } from '../Screen';
import { AppText, Button } from '../ui';
import { DetailGroup, ProductFacts } from './ProductDetailParts';
import { ProductProviderLink } from './ProductProviderLink';
import { ProductTermsDisclosure } from './ProductTermsDisclosure';
import { ProductEvidenceDisclosure } from './ProductEvidenceDisclosure';
import { uiLabel, uiJoin, uiProductName, uiPublicProductName } from '../../lib/uiCopy';
export function DetailsOnlyProduct({ productKey, programmeId, rateScenario }: { productKey: string; programmeId?: string; rateScenario?: RateScenario }) {
  const { details, manifest, loading, retry } = useDetailsCatalogue();
  const detail = details && Object.hasOwn(details.products, productKey) ? details.products[productKey] : null;
  const productCriteria = useProductCriteria(manifest, details?.products, true, [productKey]);
  const descriptiveDetail = productCriteria.lookup?.[productKey] ?? detail;
  const identity = detailsDisplayIdentity(detail);
  const catalogue = usePublicRateCatalogue(manifest);
  const product = catalogue.getProduct(productKey);
  const provider = identity.provider || product?.providerName;
  const category = identity.productCategory;
  const section = product?.section ?? (category === 'RESIDENTIAL_MORTGAGES' ? 'Mortgage'
    : category === 'TERM_DEPOSITS' ? 'TD' : category === 'TRANS_AND_SAVINGS_ACCOUNTS' ? 'Savings' : null);
  const hasProgrammes = (product?.programmeIds.length ?? 0) > 0;
  const attributeFacts = useMemo(
    () => publishedAttributeGroups(detail, descriptiveDetail),
    [detail, descriptiveDetail],
  );
  return <ProductPageLinks overview={detail?.links?.overview} productDetails={descriptiveDetail} fallbackUrl={product?.sourceEvidence?.url}><ScreenScrollView><Stack.Screen options={{ title: 'Product details' }} /><View style={{ gap: 12 }}>
    <AppText weight="700">{product ? uiPublicProductName(product) : identity.name ? uiProductName({ product_name: identity.name }) : uiLabel('Product')}
    </AppText>
    {provider ? <ProductProviderLink provider={provider} /> : null}
    <ProductWebLink />
    {identity.productCategory ? <AppText variant="small">{humanizeEnum(identity.productCategory)}</AppText> : null}
    {hasProgrammes && <PublicRateEvidence productKey={productKey} programmeId={programmeId} scenario={rateScenario} />}
    {!hasProgrammes && product?.status === 'legacy' && (
      <AppText variant="small" color="textMuted">{uiJoin('New applications', ': ', 'Unavailable')}</AppText>
    )}
    {!hasProgrammes && product?.freshness && <DiscoveryRateStatus freshness={product.freshness} />}
    {detail ? <>
      <AppText variant="small">{uiLabel('No listed rate')}</AppText>
      <DetailGroup key={`${productKey}:fees`} loading={false} icon="cash-outline" title="Fees" items={attributeFacts.fees.items} normalizedFacts={attributeFacts.fees.normalizedFacts} standardizedFacts={attributeFacts.fees.standardizedFacts} />
      <DetailGroup key={`${productKey}:features`} loading={false} icon="checkmark-circle-outline" title="Features" items={attributeFacts.features.items} normalizedFacts={attributeFacts.features.normalizedFacts} standardizedFacts={attributeFacts.features.standardizedFacts} />
      <DetailGroup key={`${productKey}:eligibility`} loading={false} icon="person-outline" title="Eligibility" items={attributeFacts.eligibility.items} normalizedFacts={attributeFacts.eligibility.normalizedFacts} standardizedFacts={attributeFacts.eligibility.standardizedFacts} />
      <DetailGroup key={`${productKey}:constraints`} loading={false} icon="lock-closed-outline" title="Constraints" items={attributeFacts.constraints.items} normalizedFacts={attributeFacts.constraints.normalizedFacts} standardizedFacts={attributeFacts.constraints.standardizedFacts} />
      <ProductFacts key={`${productKey}:facts`} productDetails={descriptiveDetail} />
      <ProductDocuments key={`${productKey}:documents`} productDetails={descriptiveDetail} />
      <EligibilityAssessment productKey={productKey} />
      {identity.productCategory === 'TRANS_AND_SAVINGS_ACCOUNTS' && <><SavingsPeriodCalculation productKey={productKey} /><ActivityPeriodCalculation productKey={productKey} /></>}
      {identity.productCategory === 'RESIDENTIAL_MORTGAGES' && <MortgagePeriodCalculation productKey={productKey} />}<ProductTermsDisclosure productKey={productKey} />
    </> : loading ? <AppText variant="small">{uiLabel("Loading product details")}</AppText> : <>
      <AppText variant="small">{uiLabel(details ? 'Unavailable' : 'Unverified')}</AppText>
      <Button title="Retry" variant="secondary" onPress={retry} />
    </>}
    {provider && section ? <ProductBankBehaviour product={identity.name ?? product?.name} provider={provider} section={section} /> : null}
    <ProductEvidenceDisclosure productKey={productKey} />
  </View></ScreenScrollView></ProductPageLinks>;
}
