import type { ProductDetail } from '../types';
import { assessAccess, nameRestrictionCategories, type AccessAssessment } from './access';
import { getStandardizedDetail } from './standardizedProductDetail';

/** Display only. A product signal is not proof of an eligibility restriction
 * and must not change the catalogue filter or the customer's qualification. */
export function accessNotice(name: string, detail: ProductDetail | null | undefined,
  provider?: string | null): Omit<AccessAssessment, 'summary'> {
  const { categories, restricted, verify, badge } = assessAccess(name, detail, provider);
  const access = { categories, restricted, verify, badge };
  const standard = getStandardizedDetail(detail);
  if (!standard) return access;
  const groups = new Set(categories);
  const originalSize = groups.size;
  if (standard.facts.some(fact =>
    fact.kind === 'eligibility' && fact.canonicalKey === 'eligibility.other' &&
    fact.evidenceState === 'conditional' && typeof fact.value === 'string' &&
    /^(?:club(?: or community association)?|(?:community )?association|members? only)$/i.test(fact.value.trim()))) groups.add('membership');
  if (nameRestrictionCategories(name).includes('youth') &&
      standard.facts.some(fact => fact.kind === 'eligibility' && fact.canonicalKey === 'eligibility.min_age' &&
        fact.evidenceState === 'observed' && (fact.unit === 'year' || fact.unit === 'years') && typeof fact.value === 'string' &&
        /^\d{1,2}$/.test(fact.value))) groups.add('youth');
  return groups.size > originalSize
    ? { restricted, categories: [...groups], verify: true, badge: 'Check eligibility' } : access;
}
