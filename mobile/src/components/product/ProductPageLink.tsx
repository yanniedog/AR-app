import React, { createContext, useContext, useMemo } from 'react';
import { Pressable } from 'react-native';
import { useAuditExternalLinks } from '../../hooks/useAuditExternalLinks';
import { productWebsiteTarget, type ProductWebTarget } from '../../lib/productPageUrl';
export { productSourceUrl, productWebUrl } from '../../lib/productPageUrl';
import type { UiChild, UiCopy } from '../../lib/uiCopy';
import { useTrustedExternalUrl } from '../ExternalLinkConfirmation';
import AppIcon from '../icons/AppIcon';
import { TOUCH_TARGET_MIN } from '../TouchTarget';
import { AppText, Button, Row } from '../ui';
import type { NormalizedProductFact, ProductDetail } from '../../types';
import { prepareFactDocumentActions, type ProductDocumentAction } from '../../data/productDocuments';
import { uiJoin, type UiLabel } from '../../lib/uiCopy';

const ProductPageContext = createContext<(fact: NormalizedProductFact) => ProductDocumentAction | undefined>(() => undefined);
const ProductWebContext = createContext<ProductWebTarget | null>(null);

export function ProductPageLinks({ overview, productDetails, fallbackUrl, children }: { overview?: string; productDetails?: ProductDetail | null; fallbackUrl?: string | null; children: UiChild }) {
  const target = useMemo(() => productWebsiteTarget(productDetails?.links ?? (overview ? { overview } : undefined), fallbackUrl, overview),
    [productDetails?.links, overview, fallbackUrl]);
  const factLink = useMemo(() => {
    const documentActions = prepareFactDocumentActions(productDetails);
    return (fact: NormalizedProductFact) => documentActions(fact).find(action => action.url);
  }, [productDetails]);
  useAuditExternalLinks(target ? [{ url: target.url, purpose: 'lender_source', label: 'Product' }] : []);
  return <ProductPageContext.Provider value={factLink}><ProductWebContext.Provider value={target}>{children}</ProductWebContext.Provider></ProductPageContext.Provider>;
}

/** Opens the lender's product page, or the page its rate was read from. Hidden only when neither is usable. */
export function ProductWebLink({ productKey }: { productKey: string }) {
  const target = useContext(ProductWebContext);
  const { requestExternalUrl } = useTrustedExternalUrl();
  if (!target) return null;
  return <Row style={{ marginBottom: 12 }}><Button testID={JSON.stringify(['product-website', productKey, target.url])} title={target.kind === 'provider' ? 'Provider website' : 'Source page'} variant="secondary" icon="open-outline"
    onPress={() => requestExternalUrl({ url: target.url, purpose: 'lender_source', label: 'Product' })} /></Row>;
}

function LinkedFact({ url, action, label, children }: { url: string; action: ProductDocumentAction; label: UiCopy; children: UiChild }) {
  const { requestExternalUrl } = useTrustedExternalUrl();
  const relevance: UiLabel = action.relevance === 'verified' ? 'Verified' : action.relevance === 'conditional' ? 'Conditional'
    : action.relevance === 'supplementary' ? 'Supplementary' : 'Unverified';
  return <Pressable accessibilityRole="link" accessibilityLabel={uiJoin(label, ' · ', 'Source', ' · ', relevance)}
    style={({ pressed }) => ({ opacity: pressed ? 0.65 : 1, minHeight: TOUCH_TARGET_MIN, minWidth: TOUCH_TARGET_MIN, justifyContent: 'center' })}
    onPress={() => requestExternalUrl({ url, purpose: 'lender_source', label: 'Source', page: action.page })}>
    <Row gap={8} style={{ alignItems: 'center' }}>
      <Row style={{ flex: 1 }}>{children}</Row>
      <AppText variant="tiny">{uiJoin('Source', ' · ', relevance)}</AppText>
      <AppIcon name="open-outline" size={14} />
    </Row>
  </Pressable>;
}

export function useProductFactLink() {
  return useContext(ProductPageContext);
}

export function ProductPageLink({ label, fact, children }: { label: UiCopy; fact?: NormalizedProductFact; children: UiChild }) {
  const factLink = useProductFactLink();
  const action = fact && factLink(fact);
  return action?.url ? <LinkedFact url={action.url} action={action} label={label}>{children}</LinkedFact> : <>{children}</>;
}
