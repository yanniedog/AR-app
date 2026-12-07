import React, { createContext, useContext, useMemo } from 'react';
import { Pressable } from 'react-native';
import { useAuditExternalLinks } from '../../hooks/useAuditExternalLinks';
import { PRODUCT_WEB_KINDS, productPageUrl as pageUrl } from '../../lib/productPageUrl';
import type { UiChild, UiCopy } from '../../lib/uiCopy';
import { useTrustedExternalUrl } from '../ExternalLinkConfirmation';
import AppIcon from '../icons/AppIcon';
import { TOUCH_TARGET_MIN } from '../TouchTarget';
import { AppText, Button, Row } from '../ui';
import type { ProductDetail } from '../../types';
import { prepareFactDocumentActions, type FactWithDocumentLinks, type ProductDocumentAction } from '../../data/productDocuments';
import { getStandardizedDetail } from '../../data/standardizedProductDetail';
import { uiJoin, type UiLabel } from '../../lib/uiCopy';

const ProductPageContext = createContext<(fact: FactWithDocumentLinks) => ProductDocumentAction | undefined>(() => undefined);
type ProductWebTarget = { url: string; kind: 'provider' | 'source' };
const ProductWebContext = createContext<ProductWebTarget | null>(null);

/** The lender's own web page for the product: the product overview when it is a
 * real page, otherwise any other approved lender link, otherwise the overview
 * even when it is a landing page. Documents, feeds and API hosts never qualify. */
export function productWebUrl(links: ProductDetail['links'] | undefined, preferred: string | null): string | null {
  if (preferred) return preferred;
  const candidates = PRODUCT_WEB_KINDS.flatMap(kind => links?.[kind] ? [links[kind] as string] : []);
  for (const allowLanding of [false, true]) for (const url of candidates) {
    const page = pageUrl(url, allowLanding);
    if (page) return page;
  }
  return null;
}

/** A product with no lender links (public-only) falls back to the page its rate was read from, shown as a source. */
export function productSourceUrl(url: string | null | undefined): string | null {
  return url ? pageUrl(url, false) ?? pageUrl(url, true) : null;
}

export function ProductPageLinks({ overview, productDetails, fallbackUrl, children }: { overview?: string; productDetails?: ProductDetail | null; fallbackUrl?: string | null; children: UiChild }) {
  // A published overview can still be a bank landing page, document, feed or API.
  const link = useMemo(() => overview ? pageUrl(overview, false) : null, [overview]);
  const target = useMemo<ProductWebTarget | null>(() => {
    const standardized = getStandardizedDetail(productDetails);
    if (standardized) {
      const precomputed = standardized.links.productPageUrl
        ? pageUrl(standardized.links.productPageUrl, true)
        : null;
      const provider = productWebUrl(standardized.links, precomputed ?? link);
      if (provider) return { url: provider, kind: 'provider' };
      const source = productSourceUrl(fallbackUrl);
      return source ? { url: source, kind: 'source' } : null;
    }
    const provider = productWebUrl(productDetails?.links ?? (overview ? { overview } : undefined), link);
    if (provider) return { url: provider, kind: 'provider' };
    const source = productSourceUrl(fallbackUrl);
    return source ? { url: source, kind: 'source' } : null;
  }, [productDetails, overview, link, fallbackUrl]);
  const factLink = useMemo(() => {
    const documentActions = prepareFactDocumentActions(productDetails);
    return (fact: FactWithDocumentLinks) => documentActions(fact).find(action => action.url);
  }, [productDetails]);
  useAuditExternalLinks(target ? [{ url: target.url, purpose: 'lender_source', label: 'Product' }] : []);
  return <ProductPageContext.Provider value={factLink}><ProductWebContext.Provider value={target}>{children}</ProductWebContext.Provider></ProductPageContext.Provider>;
}

/** Opens the lender's product page, or the page its rate was read from. Hidden only when neither is usable. */
export function ProductWebLink() {
  const target = useContext(ProductWebContext);
  const { requestExternalUrl } = useTrustedExternalUrl();
  if (!target) return null;
  return <Row style={{ marginBottom: 12 }}><Button title={target.kind === 'provider' ? 'Provider website' : 'Source page'} variant="secondary" icon="open-outline"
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

export function ProductPageLink({ label, fact, children }: { label: UiCopy; fact?: FactWithDocumentLinks; children: UiChild }) {
  const factLink = useProductFactLink();
  const action = fact && factLink(fact);
  return action?.url ? <LinkedFact url={action.url} action={action} label={label}>{children}</LinkedFact> : <>{children}</>;
}
