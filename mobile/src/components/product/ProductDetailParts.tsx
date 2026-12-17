import { lvrRangeForRow } from '../../data/lvrRange';
import { LvrBand } from '../viz/RateGraphics';
import { hasBalanceScope } from '../../data/balanceScopeEvidence';
import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import type Ionicons from '../icons/AppIcon';
import { ProductPageLink, useProductFactLink } from './ProductPageLink';
import { DetailLoadingLines } from '../feedback';
import { AppText, Button, Disclosure, Row } from '../ui';
import { formatBalanceRange, formatTerm, humanizeEnum } from '../../data/format';
import { accessNotice } from '../../data/accessNotice';
import { accessExcludesFromStandard, assessAccess } from '../../data/access';
import { isNonStandard } from '../../data/format';
import { useStore } from '../../data/store';
import { balanceScopeFacts, uiAccessBadge, uiConditionFact, uiListedLvrRange, uiLoanPurpose, uiRateStructure, uiRepayment, type FinancialFactRow } from '../../lib/financialUiCopy';
import { scopedRateConditions } from '../../data/rateConditions';
import { scopedFinancialConditionFacts } from '../../data/scopedFinancialConditionFacts';
import { condenseRateFacts, dedupeDetailItems, dedupeFacts, groupUnlinkedGenericFacts, isAnnualFee, isUpfrontFee, mergeApplicantPresentation, standardizedFeeCap, standardizedFeeDiscounts, uiDetailItem, uiFeeCap, uiFeeDiscount, uiLegacyDetailFacts, uiNormalizedProductFact, uiProductFactValue, uiStandardizedProductFact, type ProductPresentationFact } from '../../lib/productUiFacts';
import { curatedFeatureIdentityKey, featureEvidenceScope, normalizedProductFacts } from '../../data/productFacts';
import { getStandardizedDetail, isValidStandardizedFact } from '../../data/standardizedProductDetail';
import { uiCount, uiJoin, uiLabel, type UiCopy, type UiLabel, type UiText } from '../../lib/uiCopy';
import type { DetailItem, NormalizedProductFact, ProductDetail as ProductDetailData, RateRow, SectionKey, StandardizedProductFact } from '../../types';
import { FinancialFactRows } from './FinancialFactRows';
export { SelectedRateConditions } from './RateConditionsDisclosure';

function PublishedFacts({ facts, fees }: { facts: readonly ProductPresentationFact[]; fees?: DetailItem[] }) {
  return <View style={{ gap: 10 }}>{facts.map((fact, index) => {
    const standardizedFact = fact.standardizedFact;
    const fee = fees?.[index];
    const cap = standardizedFact ? standardizedFeeCap(standardizedFact) : (fee ? uiFeeCap(fee) : null);
    const value = uiProductFactValue(fact);
    const tier = fact.scope.length
      ? uiJoin('Tier', ': ', ...fact.scope.flatMap((scope, i) => i ? [uiLabel(' · '), scope] : [scope]))
      : null;
    const discounts = standardizedFact
      ? standardizedFeeDiscounts(standardizedFact)
      : (fee?.discounts?.map(uiFeeDiscount) ?? []);
    const label = uiJoin(fact.label, ', ', value,
      tier ? uiJoin(', ', tier) : null,
      cap ? uiJoin(', ', cap) : null,
      ...discounts.map(discount => uiJoin(', ', discount)));
    return <ProductPageLink key={`${fact.reference}:${index}`} label={label} fact={standardizedFact ?? fact.sourceFact}>
      <View style={{ flex: 1, gap: 4 }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <AppText variant="small" weight="600" style={{ flex: 1 }}>{fact.label}</AppText>
          <AppText variant="small" color="textMuted" style={{ flex: 1, textAlign: 'right' }}>{value}</AppText>
        </Row>
        {tier ? <AppText variant="tiny" color="textMuted">{tier}</AppText> : null}
        {cap ? <AppText variant="tiny">{cap}</AppText> : null}
        {discounts.map((discount, d) => <AppText key={d} variant="tiny">{discount}</AppText>)}
      </View>
    </ProductPageLink>;
  })}</View>;
}
const ATTRIBUTE_KINDS = new Set<NormalizedProductFact['kind']>(['fee', 'feature', 'eligibility', 'constraint']);

function presentationFactKey(fact: ProductPresentationFact): string {
  return JSON.stringify([fact.label, uiProductFactValue(fact), fact.scope]);
}

/** Attribute groups own fee/feature/eligibility/constraint rows; open by default for glanceable published facts. */
export function DetailGroup({
  title,
  items: published,
  normalizedFacts,
  standardizedFacts,
  loading,
  defaultOpen = true,
  showMissing = false,
}: {
  title: 'Fees' | 'Eligibility' | 'Features' | 'Constraints';
  icon: keyof typeof Ionicons.glyphMap;
  items?: DetailItem[];
  normalizedFacts?: readonly NormalizedProductFact[];
  standardizedFacts?: readonly StandardizedProductFact[];
  loading: boolean;
  defaultOpen?: boolean;
  showMissing?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [page, setPage] = useState(0);
  const factLink = useProductFactLink();
  const rows = useMemo(() => {
    if (standardizedFacts !== undefined || title !== 'Fees') return undefined;
    if (!published?.length) return undefined;
    return condenseRateFacts(dedupeDetailItems(published).map((item, index) => ({ item, fact: uiDetailItem(item, index, title), label: uiDetailItem(item, index, title).label })),
      row => row.fact.value, (high, value) => ({ ...high, label: high.fact.label, fact: { ...high.fact, value, sourceFact: undefined } }),
      row => JSON.stringify([row.fact.scope, row.fact.conditionsUnverified]), row => !uiFeeCap(row.item) && !row.item.discounts?.length);
  }, [published, standardizedFacts, title]);
  const fees = useMemo(() => standardizedFacts !== undefined ? undefined : rows?.map(row => row.item), [rows, standardizedFacts]);
  const facts = useMemo(() => {
    if (standardizedFacts !== undefined) return standardizedFacts.map(uiStandardizedProductFact);
    if (rows) return rows.map(row => row.fact);
    const fromNormalized = dedupeFacts(normalizedFacts ?? []).map(uiNormalizedProductFact);
    if (title === 'Fees') {
      // Prefer rich legacy fee rows (caps/discounts). Normalized fees fill the gap when CDR fees are absent.
      return fromNormalized;
    }
    const leftoverLegacy = uiLegacyDetailFacts(published, title);
    const seen = new Set(fromNormalized.map(presentationFactKey));
    const extras = leftoverLegacy.filter(fact => !seen.has(presentationFactKey(fact)));
    return mergeApplicantPresentation(groupUnlinkedGenericFacts(
      [...fromNormalized, ...extras],
      fact => Boolean(factLink(fact)),
    ));
  }, [rows, published, standardizedFacts, normalizedFacts, title, factLink]);
  if (!facts.length && !loading) return showMissing
    ? <AppText variant="small" color="textMuted">{uiJoin(title, ' · ', 'Unknown')}</AppText> : null;
  const at = Math.min(page, Math.max(0, Math.ceil(facts.length / 24) - 1));
  const visibleFacts = facts.slice(at * 24, (at + 1) * 24);
  const visibleFees = fees?.slice(at * 24, (at + 1) * 24);
  const heading = facts.length ? uiJoin(title, ' · ', uiCount(facts.length)) : title;
  return <Disclosure title={heading} open={open} onToggle={() => setOpen(v => !v)}>
    {loading && !published && !normalizedFacts?.length && !standardizedFacts ? <DetailLoadingLines /> : <View style={{ gap: 12 }}>
      <PublishedFacts facts={visibleFacts} fees={visibleFees} />
      {facts.length > 24 ? <Row style={{ gap: 8 }}>
        <Button title="Previous page" disabled={at === 0} variant="secondary" onPress={() => setPage(at - 1)} />
        <Button title="Next page" disabled={(at + 1) * 24 >= facts.length} variant="secondary" onPress={() => setPage(at + 1)} />
      </Row> : null}
    </View>}
  </Disclosure>;
}

const PRODUCT_FACT_GROUPS: readonly [NormalizedProductFact['kind'], UiLabel][] = [['rate', 'Rates'], ['tier', 'Tiers'],
  ['condition', 'Conditions'], ['bundle', 'Bundles'], ['attribute', 'Attributes']];
const DISCLOSURE_KINDS = new Set<StandardizedProductFact['kind']>(['fee', 'feature', 'eligibility', 'constraint']);

export function ProductFacts({ productDetails: detail, defaultOpen = true }: { productDetails: ProductDetailData | null; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen), [page, setPage] = useState(0);
  const factLink = useProductFactLink();
  // Fees/Features/Eligibility/Constraints render in DetailGroup. Keep only the
  // residual kinds here so the sheet is dense and non-duplicative.
  const ordered = useMemo(() => {
    const standardized = getStandardizedDetail(detail);
    if (standardized) {
      const remaining = standardized.facts.filter(
        (fact) => isValidStandardizedFact(fact) && !DISCLOSURE_KINDS.has(fact.kind),
      );
      return PRODUCT_FACT_GROUPS.flatMap(([kind]) =>
        remaining
          .filter((fact) => fact.kind === kind)
          .map((fact) => ({ kind, fact: uiStandardizedProductFact(fact) })),
      );
    }
    const raw = dedupeFacts(normalizedProductFacts(detail)).filter(fact => !ATTRIBUTE_KINDS.has(fact.kind));
    return PRODUCT_FACT_GROUPS.flatMap(([kind]) => groupUnlinkedGenericFacts(
      raw.filter(fact => fact.kind === kind).map(uiNormalizedProductFact),
      fact => Boolean(factLink(fact)),
    ).map(fact => ({ kind, fact })));
  }, [detail, factLink]);
  if (!ordered.length) return null;
  const at = Math.min(page, Math.max(0, Math.ceil(ordered.length / 24) - 1));
  const selected = ordered.slice(at * 24, (at + 1) * 24);
  const heading = uiJoin('Product facts', ' · ', uiCount(ordered.length));
  return <Disclosure title={heading} open={open} onToggle={() => setOpen(v => !v)}><View style={{ gap: 12 }}>
    {PRODUCT_FACT_GROUPS.map(([kind, title]) => {
      const facts = selected.filter(row => row.kind === kind).map(row => row.fact);
      return facts.length ? <View key={kind} style={{ gap: 8 }}><AppText variant="small" weight="600">{uiLabel(title)}</AppText>
        <PublishedFacts facts={facts} /></View> : null;
    })}
    {ordered.length > 24 ? <><AppText variant="tiny">{uiJoin('Product facts', ' · ', uiCount(ordered.length), ' · ', 'Page', ' ', uiCount(at + 1))}</AppText>
      <Row style={{ gap: 8 }}><Button title="Previous page" disabled={at === 0} variant="secondary" onPress={() => setPage(at - 1)} />
        <Button title="Next page" disabled={(at + 1) * 24 >= ordered.length} variant="secondary" onPress={() => setPage(at + 1)} /></Row></> : null}
  </View></Disclosure>;
}
export function AccessNotice({ name, productDetails: detail, loading, provider }: { name: string; productDetails: ProductDetailData | null; loading: boolean; provider?: string | null }) {
  const access = accessNotice(name, detail, provider); if (loading && !detail || !access.restricted && !access.verify) return null;
  const badge = uiAccessBadge(access);
  return <ProductPageLink label={badge}><AppText variant="small" color="warning">{badge}</AppText></ProductPageLink>;
}
export function SectionTitle({ text }: { text: UiCopy; icon?: keyof typeof Ionicons.glyphMap }) { return <AppText variant="small" weight="700">{text}</AppText>; }
function headlineFees(facts: readonly ProductPresentationFact[]): UiText {
  if (!facts.length) return uiLabel('Unknown');
  // Share a qualifier only when the full rendering of every fee agrees.
  // Conditional, conflicting and missing evidence keep their individual labels.
  const values = facts.map(uiProductFactValue);
  const qualifier = uiJoin(' · ', 'Conditions', ': ', 'Unverified');
  const shared = facts.length > 1 && facts.every((fact, i) =>
    fact.conditionsUnverified && values[i] === uiJoin(fact.value, qualifier));
  const amounts = shared ? facts.map(fact => fact.value) : values;
  return uiJoin(...amounts.flatMap((value, index) => index ? [uiLabel(' · '), value] : [value]), shared ? qualifier : null);
}
function feeValues(items: readonly DetailItem[]): UiText {
  return headlineFees(items.map((item, index) => uiDetailItem(item, index, 'Fees')));
}
function isOffset(key: string | undefined): boolean {
  return (key ?? '').trim().toUpperCase() === 'OFFSET';
}
function offsetValue(detail: ProductDetailData | null, row?: RateRow): UiText {
  const standardized = getStandardizedDetail(detail);
  const scope = featureEvidenceScope(row?.product_key ?? '', row, 'Mortgage');
  if (standardized) {
    const values = standardized.facts
      .filter((fact) =>
        isValidStandardizedFact(fact)
        && fact.kind === 'feature'
        && (fact.sourceType?.trim().toUpperCase() === 'OFFSET' || fact.canonicalKey.toUpperCase().endsWith('.OFFSET'))
        && (!fact.scope?.appliesTo?.length || fact.scope.appliesTo.every(v => scope.includes(v.toUpperCase()))))
      .map((fact) => uiProductFactValue(uiStandardizedProductFact(fact)));
    const distinct = [...new Set(values.map(value => value === 'Included' ? uiLabel('Yes') : value))];
    if (distinct.length > 1) return uiLabel('Conflicting');
    return distinct[0] ?? uiLabel('Unknown');
  }
  const normalized = normalizedProductFacts(detail).filter(fact => curatedFeatureIdentityKey(fact) === 'OFFSET');
  const values = normalized.length
    ? normalized.filter(fact => !fact.appliesTo?.length
      || fact.appliesTo.every(value => scope.includes(value.toUpperCase())))
      .map(fact => uiProductFactValue(uiNormalizedProductFact(fact)))
    : (detail?.features ?? []).filter(item => isOffset(item.label ?? item.name))
      .map((item, index) => uiProductFactValue(uiDetailItem(item, index, 'Features')));
  const distinct = [...new Set(values.map(value => value === 'Included' ? uiLabel('Yes') : value))];
  if (distinct.length > 1) return uiLabel('Conflicting');
  return distinct[0] ?? uiLabel('Unknown');
}
/** Headline cost facts from the published fee and feature lists. An absent fee is Unknown, never zero. */
export function mortgageHeadlineFacts(detail: ProductDetailData | null, row?: RateRow): FinancialFactRow[] {
  const standardized = getStandardizedDetail(detail);
  if (standardized) {
    const feeFacts = standardized.facts.filter((fact) => isValidStandardizedFact(fact) && fact.kind === 'fee');
    const formatStandardizedFees = (items: readonly StandardizedProductFact[]) => headlineFees(items.map(uiStandardizedProductFact));
    return [
      { label: 'Annual fee', value: formatStandardizedFees(feeFacts.filter((fact) => fact.fee?.isAnnual)) },
      { label: 'Upfront fee', value: formatStandardizedFees(feeFacts.filter((fact) => fact.fee?.isUpfront)) },
      { label: 'Offset account', value: offsetValue(detail, row) },
    ];
  }
  const fees = dedupeDetailItems(detail?.fees);
  const annual = fees.filter(isAnnualFee), upfront = fees.filter(isUpfrontFee);
  return [{ label: 'Annual fee', value: feeValues(annual) }, { label: 'Upfront fee', value: feeValues(upfront) },
    { label: 'Offset account', value: offsetValue(detail, row) }];
}
export function ProductSpecs({ row, section, productDetails }: { row: RateRow; section: SectionKey; productDetails: ProductDetailData | null }) {
  const [open, setOpen] = useState(true);
  const core = useStore(s => s.core), details = useStore(s => s.details), manifest = useStore(s => s.manifest), coreIntegrity = useStore(s => s.coreIntegrity);
  const conditions = useMemo(() => scopedFinancialConditionFacts(scopedRateConditions(row, section, { core, details, manifest, coreIntegrity })), [row, section, core, details, manifest, coreIntegrity]);
  const sourceLvr = conditions.facts.filter(fact => fact.kind === 'published-lvr-range');
  const access = productDetails ? assessAccess(row.product_name, productDetails, row.provider) : null;
  const availability = access && accessExcludesFromStandard(access) ? uiJoin('Restricted', ' · ', uiAccessBadge(access))
    : isNonStandard(row) ? uiJoin('Listed rate', ' · ', 'Unverified')
      : access ? uiLabel('Eligibility unverified') : uiLabel('Unverified');
  const standardized = getStandardizedDetail(productDetails);
  // Legacy arrays and normalized facts can publish the same criterion; the larger list is the published count.
  const criteria = standardized
    ? standardized.facts.filter(fact => isValidStandardizedFact(fact) && (fact.kind === 'eligibility' || fact.kind === 'constraint')).length
    : Math.max(dedupeDetailItems([...(productDetails?.eligibility ?? []), ...(productDetails?.constraints ?? [])]).length,
      normalizedProductFacts(productDetails).filter(fact => fact.kind === 'eligibility' || fact.kind === 'constraint').length);
  const eligibility = productDetails ? criteria ? uiJoin('Published', ' · ', uiCount(criteria)) : uiLabel('Not published') : uiLabel('Unverified');
  const structure = uiRateStructure(row), rateType = humanizeEnum(row.rate_type);
  const variable = (row.rate_type ?? '').toUpperCase() === 'VARIABLE';
  // Use the same scope as the published text. Multiple alternatives, an
  // unspecified upper bound or an invalid tier have no single drawable band.
  const only = sourceLvr.length === 1 ? sourceLvr[0] : null;
  const label = only ? uiConditionFact(only).value : uiListedLvrRange(row);
  const band = section !== 'Mortgage' || label === 'Unverified' ? null
    : !sourceLvr.length ? lvrRangeForRow(row)
    : only && only.upper.state === 'known' ? {
      lo: only.lower.state === 'known' ? only.lower.value : 0,
      inclusive: only.lower.state === 'known' && only.lower.inclusive,
      hi: only.upper.value, hiInclusive: only.upper.inclusive,
    } : null;
  const drawBand = band && band.lo >= 0 && band.hi <= 100 && band.lo < band.hi;
  return <Disclosure title="Rate details" open={open} onToggle={() => setOpen(v => !v)}>
    {drawBand && band ? <ProductPageLink label={uiJoin('Listed LVR', ' · ', label)}>
      <LvrBand range={band} label={label} />
    </ProductPageLink> : null}
    <FinancialFactRows linkToProduct rows={[{ label: 'Rate type', value: rateType }, { label: 'Term', value: formatTerm(row) || uiLabel(variable ? 'Not applicable' : 'Unknown') },
      ...(section === 'Mortgage' ? [...(structure === rateType ? [] : [{ label: 'Rate structure' as const, value: structure }]), { label: 'Repayment' as const, value: uiRepayment(row) },
        { label: 'Loan purpose' as const, value: uiLoanPurpose(row) }, ...(drawBand ? [] : sourceLvr.length ? sourceLvr.map(uiConditionFact) : [{ label: 'Listed LVR' as const, value: uiListedLvrRange(row) }]),
        ...(productDetails ? mortgageHeadlineFacts(productDetails, row) : [])]
        : [...(!hasBalanceScope(row) ? [{ label: 'Balance' as const, value: formatBalanceRange(row.balance_min, row.balance_max) || uiLabel('Unknown') }] : balanceScopeFacts(row)), { label: 'Interest paid' as const, value: humanizeEnum(row.interest_payment) || uiLabel('Unknown') }]),
      { label: 'Availability', value: availability }, { label: 'Eligibility', value: eligibility }]} />
  </Disclosure>;
}
