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
const testFiles = ['__tests__/balanceScopeEvidence.test.ts', '__tests__/rateReceiptMemo.test.tsx',
  'tools/app-explorer/shots.json'];
export const balanceFiles = [...Object.keys(touched), ...testFiles].map(path => 'mobile/' + path)
  .concat(Object.values(historyFiles));

function behaviorHunks(file) {
  const predicate = touched[file.filename.slice('mobile/'.length)];
  if (!predicate) return true;
  const hunks = file.patch.split(/^@@[^\n]*$/m).slice(1);
  return hunks.length > 0 && hunks.every(hunk => {
    const changes = hunk.split('\n').filter(line => line.startsWith('+') || line.startsWith('-'));
    return changes.some(line => predicate.test(line));
  });
}

export function balanceScopeVerified(files, id, read) {
  if (!files.some(f => f.filename === balanceSource)) return false;
  if (files.some(f => Object.values(historyFiles).includes(f.filename)) && !unchangedHistory(files, id, read)) return false;
  return files.every(f => behaviorHunks(f));
}
