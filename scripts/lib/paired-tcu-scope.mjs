import { unchangedHistory, historyFiles } from './paired-history-identity.mjs';

export const balanceSource = 'mobile/src/data/balanceScopeEvidence.ts';
const touched = {
  'app/compare.tsx': /balanceScopeFacts|hasBalanceScope/,
  'app/product/[key].tsx': /targetConstraintBlocksCalculation|hasBalanceScope|sourcedBalanceMatch|rowsForProductKey|publishedBalanceRow/,
  'app/rate-receipt.tsx': /hasBalanceScope|requestedRateIndex|publishedScopeReceipt|balanceScopeRecorded/,
  'src/components/ProductCard.tsx': /hasBalanceScope|uiBalanceTier/,
  'src/components/calculation/ProjectionWorkspace.tsx': /targetConstraintBlocksCalculation/,
  'src/components/calculation/RateCheckWorkspace.tsx': /sourcedBalanceMatch|targetConstraintBlocksCalculation/,
  'src/components/product/FinancialFactRows.tsx': /textAlign: 'right'.*row\.value/,
  'src/components/product/ProductDetailParts.tsx': /balanceScopeFacts|hasBalanceScope/,
  'src/components/product/RateConditionsDisclosure.tsx': /balanceScopeRecorded|balanceScopeFacts/,
  'src/components/product/compactProductRow.ts': /verifiedBalanceScope|uiBalanceTier/,
  'src/components/scenario/PublicPricingCoverage.tsx': /sourceRows/,
  'src/components/scenario/PublicRateEvidence.tsx': /rowsForProductKey|useStore\(state => state.core\)/,
  'src/data/publicProductEligibility.ts': /sourceRows/,
  'src/data/publicRateIntegration.ts': /sourcedBalanceMatch|hasBalanceScope|sourceRows|eligibleOfferRows|publishedRowsForBalance|resolvedPublicRankingRows\(rows, catalogue, scenarioFor\)/,
  'src/data/rateReceipt.ts': /[Bb]alance/,
  'src/data/savedRates.ts': /publishedRowsForBalance/,
  'src/data/selectedRateChange.ts': /verifiedBalanceScope/,
  'src/data/selectors.ts': /verifiedBalanceScope|productFactCriterionState|featureEvidenceScope/,
  'src/hooks/useResolvedPublicRankingRows.ts': /publishedRowsForBalance/,
  'src/lib/calculationTarget.ts': /targetConstraintBlocksCalculation/,
  'src/lib/financialUiCopy.ts': /[Bb]alance|import .*uiMoney/,
  'src/lib/productSaveIdentity.ts': /hasBalanceScope/,
  'src/lib/searchReportTables.ts': /balanceScopeFacts|hasBalanceScope/,
  'src/lib/selectedTargetConstraints.ts': /[Bb]alance|targetConstraintBlocksCalculation/,
  'src/lib/uiCopy.ts': /Balance|balance/,
};
// Existing statements that the verified TCU paths replace or continue. Require
// a financial anchor in each hunk and check both sides, including deleted code.
const companions = {
  'app/compare.tsx': /formatBalanceRange/,
  'app/product/[key].tsx': /bindCurrentPublicRow|requestedProgramme|scenarioFor|displayedAdvertisedRate|firstOffer|mergedProductRates|boundRow|openRateReceipt|targetConstraintContradicted|publicRate(?:Text|OriginLabel)|^const row = useMemo|^\}\) \?\? null$/,
  'app/rate-receipt.tsx': /Conditions recorded|suitabilityRevision|selectedRow|publicResolution|rowsForProductKey/,
  'src/components/ProductCard.tsx': /formatBalanceRange|sourceBalance/,
  'src/components/calculation/ProjectionWorkspace.tsx': /targetConstraintContradicted/,
  'src/components/calculation/RateCheckWorkspace.tsx': /targetConstraintContradicted/,
  'src/components/product/ProductDetailParts.tsx': /formatBalanceRange|FinancialFactRow/,
  'src/components/product/RateConditionsDisclosure.tsx': /FinancialFactRows|RateConditionsDisclosure|hasBalanceScope|uiConditionFact/,
  'src/components/product/compactProductRow.ts': /hasBalanceScope/,
  'src/components/scenario/PublicPricingCoverage.tsx': /eligibleProductKeys/,
  'src/components/scenario/PublicRateEvidence.tsx': /resolveProductPublicRate/,
  'src/data/publicProductEligibility.ts': /eligiblePublicProductKeys|isPublicProductEligible|SectionKey|mandatoryEligibleRows/,
  'src/data/publicRateIntegration.ts': /includeExistingLegacy|asOf|scenarioFor|sourceBindings|rows\.filter|publicCatalogueOfferRows|boundPublicProgramme|core\.sections\.Savings|scoped|programmeBalanceMatches|^if \(!rows\) return true;$|catalogue\.status|scenario\.balance|bound\.size|dedupeRecommendationRows|eligible|offers\.filter|^return rows;$|unresolvedPublicRate|priced: rows\.length/,
  'src/data/rateReceipt.ts': /cohortRates|conditionFacts/,
  'src/data/savedRates.ts': /rowsForProductKey|bindCurrentPublicRow/,
  'src/data/selectors.ts': /BALANCE|balanceCriterion|rowFactCriteriaState|const criterion of criteria|state === 'no-match'|state === 'unknown'|^let unknown = false;$|productFactCriteriaState|^return unknown \? 'unknown' : 'match';$/,
  'src/hooks/useResolvedPublicRankingRows.ts': /candidatePreparationMs|request\.sourceRows|publicCataloguePricingKey/,
  'src/lib/calculationTarget.ts': /targetConstraintContradicted/,
  'src/lib/financialUiCopy.ts': /uiLabel|uiJoin|sourceEndpoint|scope === undefined|^return \[$/,
  'src/lib/searchReportTables.ts': /numerical\.forEach|record\(rates, prefix/,
  'src/lib/selectedTargetConstraints.ts': /evidenceMatch/,
};

// Executable calls are scoped as well as the surrounding facts. A new side
// effect on a line that also mentions an approved balance helper is separate.
const calls = {
  'app/compare.tsx': 'balanceScopeFacts filter find formatBalanceRange hasBalanceScope map some uiBalanceTier uiLabel',
  'app/product/[key].tsx': 'bindCurrentPublicRow filter find firstOffer formatRate hasBalanceScope openRateReceipt publicRateOriginLabel publicRateText rowsForProductKey scenarioFor sourcedBalanceMatch targetConstraintBlocksCalculation targetConstraintContradicted uiLabel useMemo',
  'app/rate-receipt.tsx': 'find findEligibleByKey hasBalanceScope rowsForProductKey useMemo',
  'src/components/ProductCard.tsx': 'formatBalanceRange hasBalanceScope map push uiBalanceTier',
  'src/components/calculation/ProjectionWorkspace.tsx': 'selectedTargetConstraint targetConstraintBlocksCalculation targetConstraintContradicted',
  'src/components/calculation/RateCheckWorkspace.tsx': 'sourcedBalanceMatch targetConstraintBlocksCalculation targetConstraintContradicted uiLabel uiTargetConstraint',
  'src/components/product/FinancialFactRows.tsx': '',
  'src/components/product/ProductDetailParts.tsx': 'balanceScopeFacts formatBalanceRange hasBalanceScope humanizeEnum uiLabel',
  'src/components/product/RateConditionsDisclosure.tsx': 'RateConditionsDisclosure balanceScopeFacts filter hasBalanceScope map',
  'src/components/product/compactProductRow.ts': 'hasBalanceScope uiBalanceTier verifiedBalanceScope',
  'src/components/scenario/PublicPricingCoverage.tsx': 'eligiblePublicProductKeys publicRateScenario useStore',
  'src/components/scenario/PublicRateEvidence.tsx': 'resolveProductPublicRate rowsForProductKey useStore',
  'src/data/publicProductEligibility.ts': 'Set eligiblePublicProductKeys isPublicProductEligible mandatoryEligibleRows map publicCatalogueOfferRows publicProductOfferRows some',
  'src/data/publicRateIntegration.ts': 'Date Set boundPublicProgramme dedupeRecommendationRows eligibleOfferRows filter get getProduct has hasBalanceScope map programmeBalanceMatches publicCatalogueOfferRows publicOfferDedupKey publishedRowsForBalance push resolvedPublicRankingRows scenarioFor set some sourcedBalanceMatch toISOString unresolvedPublicRate',
  'src/data/rateReceipt.ts': 'addFact balanceScopeFacts balanceScopeForRow cohortOrder cohortRates filter forEach formatBalanceRange hasBalanceScope push scenarioForSection sort sourcedBalanceMatch uiConditionTag verifiedBalanceScope',
  'src/data/savedRates.ts': 'publishedRowsForBalance rowsForProductKey',
  'src/data/selectedRateChange.ts': 'hasBalanceScope verifiedBalanceScope',
  'src/data/selectors.ts': 'featureEvidenceScope hasBalanceScope productFactCriteriaState productFactCriterionState rowFactCriteriaState some test verifiedBalanceScope',
  'src/hooks/useResolvedPublicRankingRows.ts': 'measure publishedRowsForBalance',
  'src/lib/calculationTarget.ts': 'targetConstraintBlocksCalculation targetConstraintContradicted',
  'src/lib/financialUiCopy.ts': 'balanceScopeFacts balanceScopeForRow hasBalanceScope range sourceEndpoint test uiDecimal uiJoin uiLabel verifiedBalanceScope',
  'src/lib/productSaveIdentity.ts': 'hasBalanceScope uiBalanceTier',
  'src/lib/searchReportTables.ts': 'balanceScopeFacts decimal forEach hasBalanceScope record',
  'src/lib/selectedTargetConstraints.ts': 'hasBalanceScope result sourcedBalanceMatch targetConstraintBlocksCalculation targetConstraintContradicted verifiedBalanceScope',
  'src/lib/uiCopy.ts': '',
};

function knownCalls(path, line) {
  // Ignore quoted field labels/dependencies and the literal eligibility-key
  // pattern whose parentheses are grouping, then inspect actual call names.
  const code = line.replace(/'[^'\n]*'|"[^"\n]*"/g, '')
    .replace('/(?:^|[.:/])(?:MIN|MAX)_(?:BALANCE|AMOUNT)$/i', '');
  const allowed = new Set(['if', 'for', 'return', 'async', ...(calls[path] ?? '').split(' ')]);
  return [...code.matchAll(/\b([a-zA-Z_$][\w$]*)\s*(?:\?\.)?\s*\(/g)].every(match => allowed.has(match[1]));
}

const testFiles = ['__tests__/balanceScopeEvidence.test.ts', '__tests__/rateReceiptMemo.test.tsx',
  'tools/app-explorer/shots.json'];
export const balanceFiles = [...Object.keys(touched), ...testFiles].map(path => 'mobile/' + path)
  .concat(Object.values(historyFiles));

function behaviorHunks(file) {
  const path = file.filename.slice('mobile/'.length);
  const predicate = touched[path];
  if (!predicate) return true;
  const hunks = file.patch.split(/^@@[^\n]*$/m).slice(1);
  return hunks.length > 0 && hunks.every(hunk => {
    const changes = hunk.split('\n').filter(line => line.startsWith('+') || line.startsWith('-'))
      .map(line => line.slice(1).trim().replace(/\s+\/\/.*$/, ''))
      .filter(line => line && !line.startsWith('//') && !/^\/\*.*\*\/$/.test(line));
    return changes.some(line => predicate.test(line)) && changes.every(line =>
      knownCalls(path, line) && (!/[\w$]/.test(line) || predicate.test(line) || companions[path]?.test(line)));
  });
}

export function balanceScopeVerified(files, id, read) {
  if (!files.some(f => f.filename === balanceSource)) return false;
  if (files.some(f => Object.values(historyFiles).includes(f.filename)) && !unchangedHistory(files, id, read)) return false;
  return files.every(f => behaviorHunks(f));
}
