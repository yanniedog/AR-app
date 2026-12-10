import { mandatoryProductAllowed } from './eligibilityGate';
import { SECTION_KEYS, type CorePayload, type DetailsPayload, type Manifest, type ProductDetail } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';
import { verifiedDetailsSha } from './detailsIdentity';
import { getStandardizedDetail } from './standardizedProductDetail';
export function verifiedCatalogueDetails(core: CorePayload | null, integrity: CoreIntegrityContext | null, manifest: Manifest | null, details: DetailsPayload | null): DetailsPayload | null {
  return core && integrity?.core === core && integrity.coreSha256 === manifest?.files.core.sha256 && integrity.runDate === core.run_date &&
    details && details.run_date === core.run_date && core.run_date === manifest?.run_date && verifiedDetailsSha(details) === manifest.files.details.sha256 ? details : null;
}
/** Display only; no family/rate/eligibility authority is derived from these strings. */
export function detailsDisplayIdentity(detail: ProductDetail | null): NonNullable<ProductDetail['displayIdentity']> {
  const value = detail?.displayIdentity;
  if (value && typeof value === 'object' && !Array.isArray(value) && !Object.keys(value).some(key => !['name', 'provider', 'productCategory'].includes(key))) {
    const valid = Object.entries(value).every(([key, text]) => typeof text === 'string' && text.trim() && [...text].length <= (key === 'productCategory' ? 80 : 256));
    if (valid) return value;
  }
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return {};
  const id = standardized.identity;
  const out: NonNullable<ProductDetail['displayIdentity']> = {};
  if (typeof id.name === 'string' && id.name.trim() && [...id.name].length <= 256) out.name = id.name;
  if (typeof id.provider === 'string' && id.provider.trim() && [...id.provider].length <= 256) out.provider = id.provider;
  if (typeof id.productCategory === 'string' && id.productCategory.trim() && [...id.productCategory].length <= 80) out.productCategory = id.productCategory;
  return out;
}
export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload, section?: 'Savings') {
  const rated = new Set(SECTION_KEYS.flatMap(sectionKey => core.sections[sectionKey].rates.map(row => row.product_key)));
  const entries = [];
  for (const [key, detail] of Object.entries(details.products)) {
    if (rated.has(key) || !mandatoryProductAllowed(key)) continue;
    const identity = detailsDisplayIdentity(detail);
    if (section && identity.productCategory !== 'TRANS_AND_SAVINGS_ACCOUNTS') continue;
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    entries.push({ key, description, ...identity });
  }
  return entries.sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}
