import type { NormalizedProductFact, ProductDetail, ProductSourceDocument, StandardizedProductFact } from '../types';
import { trustedExternalUrl } from '../lib/trustedExternalUrl';
import { StandardUrl } from '../lib/standardUrl';
import type { ProductTerms } from './productTerms';
import { getProductDisclosure } from './productDisclosure';
import { isValidStandardizedDocument, isValidStandardizedFact } from './standardizedProductDetail';

export interface ProductDocumentAction {
  document: ProductSourceDocument;
  url: string | null;
  page?: number;
  specificity: NonNullable<ProductSourceDocument['specificity']> | 'unknown';
  relevance: NonNullable<ProductSourceDocument['relevance']>;
}
const SPECIFICITY = ['exact-product', 'product-variant', 'product-family', 'provider-general', 'background'];
const RELEVANCE = ['verified', 'conditional', 'supplementary', 'candidate', 'superseded'];
function declaredPage(url: string | undefined): number | undefined {
  try {
    const match = url && /^#page=([1-9]\d{0,2})$/.exec(new StandardUrl(url).hash);
    return match && Number(match[1]) <= 512 ? Number(match[1]) : undefined;
  } catch { return undefined; }
}

/** Specificity and applicability are different claims. A CDR pointer alone is
 * only a candidate, and a provider homepage never verifies a product fact. */
export function productDocumentActions(detail: ProductDetail | null | undefined): ProductDocumentAction[] {
  const standardized = getProductDisclosure(detail);
  if (standardized) {
    const actions: ProductDocumentAction[] = [];
    for (const doc of standardized.documents) {
      if (!isValidStandardizedDocument(doc)) continue;
      const target = doc.verification === 'captured' && /^[a-f0-9]{64}$/.test(doc.contentSha256 ?? '') && typeof doc.finalUrl === 'string'
        ? doc.finalUrl
        : doc.url;
      const admitted = trustedExternalUrl({ url: target, purpose: 'lender_source', label: 'Source' });
      const page = (Number.isSafeInteger(doc.page) && doc.page! > 0 && doc.page! <= 512 ? doc.page : undefined) ?? declaredPage(target);
      const citations = doc.citations ?? (doc.page !== undefined ? [{ sourcePath: doc.id, relation: doc.relation ?? 'supporting', page: doc.page }] : undefined);
      const specificity = doc.specificity === 'unknown' ? undefined : doc.specificity;
      const sourceDoc: ProductSourceDocument = {
        url: doc.url,
        sourceUrl: doc.url,
        sourcePath: doc.id,
        relation: doc.relation ?? 'supporting',
        label: doc.label,
        documentType: doc.documentType,
        ...(specificity ? { specificity } : {}),
        relevance: doc.relevance,
        verification: doc.verification,
        checkedAt: doc.checkedAt,
        capturedAt: doc.capturedAt,
        effectiveFrom: doc.effectiveFrom,
        effectiveTo: doc.effectiveTo,
        finalUrl: doc.finalUrl,
        contentSha256: doc.contentSha256,
        mediaType: doc.mediaType,
        ...(citations ? { citations } : {}),
      };
      actions.push({
        document: sourceDoc,
        url: admitted.ok ? admitted.url : null,
        page,
        specificity: doc.specificity,
        relevance: doc.relevance,
      });
    }
    return actions.sort((a, b) => ['exact-product', 'product-variant', 'product-family', 'provider-general', 'unknown', 'background'].indexOf(a.specificity)
      - ['exact-product', 'product-variant', 'product-family', 'provider-general', 'unknown', 'background'].indexOf(b.specificity));
  }
  const seen = new Set<string>();
  return (Array.isArray(detail?.sourceDocuments) ? detail.sourceDocuments : []).flatMap(raw => {
    if (!raw || typeof raw.url !== 'string' || typeof raw.sourcePath !== 'string'
      || typeof raw.relation !== 'string') return [];
    const document: ProductSourceDocument = { ...raw,
      sourceUrl: typeof raw.sourceUrl === 'string' ? raw.sourceUrl : undefined,
      documentType: typeof raw.documentType === 'string' ? raw.documentType : undefined,
      checkedAt: typeof raw.checkedAt === 'string' ? raw.checkedAt : undefined,
      capturedAt: typeof raw.capturedAt === 'string' ? raw.capturedAt : undefined,
      effectiveFrom: typeof raw.effectiveFrom === 'string' ? raw.effectiveFrom : undefined,
      effectiveTo: typeof raw.effectiveTo === 'string' ? raw.effectiveTo : undefined,
      finalUrl: typeof raw.finalUrl === 'string' ? raw.finalUrl : undefined,
      verification: ['declared-reference', 'discovery-candidate', 'pending', 'failed', 'deferred', 'captured'].includes(raw.verification ?? '') ? raw.verification : undefined,
      citations: (Array.isArray(raw.citations) ? raw.citations : []).filter(citation => citation && typeof citation === 'object'
        && (citation.page === undefined || Number.isSafeInteger(citation.page) && citation.page > 0 && citation.page <= 512)
        && (citation.section === undefined || typeof citation.section === 'string' && citation.section.length <= 240)
        && (citation.sourceUrl === undefined || typeof citation.sourceUrl === 'string' && citation.sourceUrl.length <= 8192)
        && (citation.sourcePath === undefined || typeof citation.sourcePath === 'string' && citation.sourcePath.length <= 8192)),
    };
    const target = document.verification === 'captured' && /^[a-f0-9]{64}$/.test(document.contentSha256 ?? '') && typeof document.finalUrl === 'string'
      ? document.finalUrl : document.sourceUrl || document.url;
    const admitted = trustedExternalUrl({ url: target, purpose: 'lender_source', label: 'Source' });
    let root = false;
    try { root = /^\/(?:index\.(?:html?|php)\/?|home\/?|(?:en|en-au)\/?)?$/i.test(new StandardUrl(target).pathname); } catch { /* Unavailable target. */ }
    const specificity: ProductDocumentAction['specificity'] = root ? 'background' : SPECIFICITY.includes(document.specificity ?? '') ? document.specificity! : 'unknown';
    const relevance = specificity === 'background' ? 'supplementary'
      : RELEVANCE.includes(document.relevance ?? '') ? document.relevance! : 'candidate';
    const page = document.citations?.find(citation => Number.isSafeInteger(citation.page)
      && citation.page! > 0 && citation.page! <= 512)?.page ?? declaredPage(target);
    const id = JSON.stringify([admitted.ok ? admitted.url : target, document.sourcePath, page]);
    if (seen.has(id)) return [];
    seen.add(id);
    return [{ document, url: admitted.ok ? admitted.url : null, page, specificity, relevance }];
  }).sort((a, b) => ['exact-product', 'product-variant', 'product-family', 'provider-general', 'unknown', 'background'].indexOf(a.specificity)
    - ['exact-product', 'product-variant', 'product-family', 'provider-general', 'unknown', 'background'].indexOf(b.specificity));
}

/** Published terms carry acquisition bytes and exact clause locators, but do
 * not classify document exclusivity or prove the latest URL recheck time. */
export function termsSourceDocuments(terms: ProductTerms): ProductSourceDocument[] {
  return terms.documents.map(document => ({ url: document.source_url, sourcePath: document.document_version_id,
    relation: 'supporting', relevance: 'candidate', verification: 'captured', capturedAt: document.observed_at,
    contentSha256: document.content_sha256, documentVersionId: document.document_version_id, mediaType: document.media_type,
    effectiveFrom: document.effective_from ?? undefined, effectiveTo: document.effective_to ?? undefined,
    citations: terms.clauses.filter(clause => clause.document_version_id === document.document_version_id)
      .map(clause => ({ page: clause.locator.page, section: clause.locator.section })),
  }));
}

const FACT_ROW_PATH = /^(\/(?:fees|features|eligibility|constraints|depositRates|lendingRates)\/\d+)(?:\/tiers\/\d+)?(?=\/|$)/;

function matchingFactPaths(pointer: string): Set<string> {
  const paths = new Set([pointer]);
  const row = FACT_ROW_PATH.exec(pointer);
  if (row) paths.add(row[1]).add(row[0]);
  return paths;
}

function indexFactDocumentActions(detail: ProductDetail | null | undefined) {
  const indexed = new Map<string, ProductDocumentAction[]>();
  for (const action of productDocumentActions(detail)) {
    if (action.specificity === 'background' || action.relevance === 'superseded') continue;
    const matches = new Map<string, ProductDocumentAction>();
    for (const citation of action.document.citations ?? []) {
      if (!citation.sourcePath) continue;
      const admitted = citation.sourceUrl && trustedExternalUrl({ url: citation.sourceUrl, purpose: 'lender_source', label: 'Source' });
      const citedAction = { ...action, page: citation.page ?? declaredPage(citation.sourceUrl),
        url: admitted && admitted.ok ? admitted.url : action.url };
      // The first matching citation in the source wins for each fact path.
      for (const path of matchingFactPaths(citation.sourcePath)) {
        if (!matches.has(path)) matches.set(path, citedAction);
      }
    }
    for (const path of matchingFactPaths(action.document.sourcePath)) {
      if (!matches.has(path)) matches.set(path, action);
    }
    for (const [path, match] of matches) {
      const actions = indexed.get(path);
      if (actions) actions.push(match);
      else indexed.set(path, [match]);
    }
  }
  return indexed;
}

export type FactWithDocumentLinks = NormalizedProductFact | StandardizedProductFact;

/** Share admitted document actions and path matches across facts in one product. */
export function prepareFactDocumentActions(detail: ProductDetail | null | undefined) {
  const standardized = getProductDisclosure(detail);
  if (standardized) {
    let byDocId: Map<string, ProductDocumentAction> | undefined;
    let factDocIdsByFactId: Map<string, readonly string[]> | undefined;
    return (fact: FactWithDocumentLinks): readonly ProductDocumentAction[] => {
      if (!byDocId) {
        byDocId = new Map();
        for (const action of productDocumentActions(detail)) {
          if (action.specificity === 'background' || action.relevance === 'superseded') continue;
          byDocId.set(action.document.sourcePath, action);
        }
        factDocIdsByFactId = new Map();
        for (const item of standardized.facts) {
          if (isValidStandardizedFact(item) && item.documentIds?.length) {
            factDocIdsByFactId.set(item.id, item.documentIds);
          }
        }
      }
      const docIds = 'documentIds' in fact && Array.isArray(fact.documentIds)
        ? fact.documentIds
        : factDocIdsByFactId?.get(fact.id);
      if (!docIds?.length) return [];
      const matches: ProductDocumentAction[] = [];
      for (const docId of docIds) {
        const action = byDocId.get(docId);
        if (action) matches.push(action);
      }
      return matches;
    };
  }
  let indexed: ReturnType<typeof indexFactDocumentActions> | undefined;
  return (fact: FactWithDocumentLinks): readonly ProductDocumentAction[] => {
    if (!('sourcePathBasis' in fact) || fact.sourcePathBasis !== 'raw-cdr' || !fact.sourcePath) return [];
    indexed ??= indexFactDocumentActions(detail);
    return indexed.get(fact.sourcePath) ?? [];
  };
}

export function factDocumentActions(detail: ProductDetail | null | undefined, fact: FactWithDocumentLinks): readonly ProductDocumentAction[] {
  return prepareFactDocumentActions(detail)(fact);
}
