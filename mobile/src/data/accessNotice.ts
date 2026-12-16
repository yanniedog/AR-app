import type { ProductDetail } from '../types';
import { assessAccess, nameRestrictionCategories, type AccessAssessment } from './access';
import { getStandardizedDetail } from './standardizedProductDetail';

/** Display only. A product signal is not proof of an eligibility restriction
 * and must not change the catalogue filter or the customer's qualification. */
export function accessNotice(name: string, detail: ProductDetail | null | undefined,
  provider?: string | null): AccessAssessment {
  const access = assessAccess(name, detail, provider);
  const standard = getStandardizedDetail(detail);
  if (!standard || access.categories.length || standard.access.structuredConfirmed) return access;
  const categories: AccessAssessment['categories'] = [];
  if (standard.access.verify && standard.facts.some(fact =>
    fact.kind === 'eligibility' && fact.canonicalKey === 'eligibility.other' &&
    fact.evidenceState === 'conditional' && typeof fact.value === 'string' &&
    /^(?:club(?: or community association)?|(?:community )?association|members? only)$/i.test(fact.value.trim()))) categories.push('membership');
  if (nameRestrictionCategories(name).includes('youth') &&
      standard.facts.some(fact => fact.kind === 'eligibility' && fact.canonicalKey === 'eligibility.min_age' &&
        fact.evidenceState === 'observed' && fact.unit === 'years' && typeof fact.value === 'string' &&
        /^\d{1,2}$/.test(fact.value))) categories.push('youth');
  return categories.length ? { ...access, categories, verify: true, badge: 'Check eligibility' } : access;
}
