import { createHash } from 'node:crypto';
import { unchangedHistory, historyFiles } from './paired-history-identity.mjs';

export const balanceSource = 'mobile/src/data/balanceScopeEvidence.ts';

// SHA-256 of each independently qualified native/probe change, including both
// sides and surrounding context. Ignore absolute line offsets after a base sync.
// Changes to these behaviors require new independent qualification.
const reviewedBalanceChanges = Object.freeze({
  "mobile/__tests__/balanceScopeEvidence.test.ts": "277c1d8967b2d5b15eb1d55195398c185f5db545c233ea4896455a7b7ac7a038",
  "mobile/__tests__/rateReceiptMemo.test.tsx": "9124608e8498b9f512353f434b12b36bf9e0e6249e28c3b5af232cd6db2c1e0d",
  "mobile/app/compare.tsx": "d9863345f2c4088e17d188f66cd2b01810fe2f5447819d34d25b41b9ab8578e4",
  "mobile/app/product/[key].tsx": "e9be52c4d064aed6c7d07eece200db1b7a3b117a039924c3d8b054e67f1b5ece",
  "mobile/app/rate-receipt.tsx": "db0393d37d5297fe03eb3addbed776360de650ee0f0f458654d29a9f5383fb1a",
  "mobile/src/components/ProductCard.tsx": "fc3d08e4b9ef8cba8ae9f64e6e90d85e8ccd590028357dfedb46f24cced1d74f",
  "mobile/src/components/calculation/ProjectionWorkspace.tsx": "db4e56fa97b75a3695472d9820bb1b437a7a8d22953a2a2c297c611d208e3ab6",
  "mobile/src/components/calculation/RateCheckWorkspace.tsx": "d18c98aa26b9b2b6c0de0eace4cdc31932e11faf85b41623d54045e3238af0dd",
  "mobile/src/components/product/FinancialFactRows.tsx": "f1adec5f4299076944a37a0796c45350150d53081600ea39f5d2f4f006518659",
  "mobile/src/components/product/ProductDetailParts.tsx": "8540d52d07a34beb0dd144f8e29e2739e8030cde95a7f7cb1ed9403f011a7b0a",
  "mobile/src/components/product/RateConditionsDisclosure.tsx": "282f4ca78e5579bdd8debb78e3fc102d1cb1808518ff7dd4d89630840aecab6d",
  "mobile/src/components/product/compactProductRow.ts": "f9736c1da435abdbe752f5a538233a932721cb5d538328aac5f1c0bec901720b",
  "mobile/src/components/scenario/PublicPricingCoverage.tsx": "cdf3b02b2b737aa98b14df8bcf24b263590ecf281c3d6bbdb03a883557d55772",
  "mobile/src/components/scenario/PublicRateEvidence.tsx": "d7a02ce52611e94c8ea293a46ae691fef62428ba0ff67eab5f13ccc90301ef04",
  "mobile/src/data/balanceScopeEvidence.ts": "be4992ebb283cc4b53a860ece3eabd090634d9dd69c4098e3d9b5ad1a78b31c1",
  "mobile/src/data/publicProductEligibility.ts": "b59e05d7ee8a1a65a0ae5d63fd608b32c8558c1f58d608ed3c9af39ff11ec014",
  "mobile/src/data/publicRateIntegration.ts": "81edfbd113454ce8d2f113267e5cbc47c6a6a75af77ab8999872a63380cb551d",
  "mobile/src/data/rateReceipt.ts": "9dd65df6de4bf9369c58e2a90ee03b957fd93a0ab98fad7cd69004dd46a00783",
  "mobile/src/data/savedRates.ts": "8aafb2fbe6139d8fed3ad18c13d2063443dd3d176c80931a07e4acc9b5e769c3",
  "mobile/src/data/selectedRateChange.ts": "a5fc8aab01df58ea8e22a4de0cb51ea2479f0f026a9245ebf4e24a4fa5ed2ff8",
  "mobile/src/data/selectors.ts": "3199cff66e5f601994c4212bd184f9113bd765623b879c18ed20bfd2a0106efe",
  "mobile/src/hooks/useResolvedPublicRankingRows.ts": "7c28eb95ff733ae77f15395aab05f841450a3faf843c79e963d50300ba52e869",
  "mobile/src/lib/calculationTarget.ts": "77357985a9ede9ce5f998e02a9348c2c9da17c8f7dd78b016c7f7d92eea03793",
  "mobile/src/lib/financialUiCopy.ts": "ca1e8545fb44cd5adc5bb2d8058a016e71a7ff21c8500992f5998cbec5723f5b",
  "mobile/src/lib/productSaveIdentity.ts": "2599018998906ba24e3a61b657371e5b3996fa748b61c5e51f887dd70394e98a",
  "mobile/src/lib/searchReportTables.ts": "623d72a08bef98104d8044d9f008466a439910a9cabaa9b03a41a5c5d814b414",
  "mobile/src/lib/selectedTargetConstraints.ts": "52670e04acd9087dc8668d5715300965eaa725fae688638eb42a7279c6977158",
  "mobile/src/lib/uiCopy.ts": "dfe2d72a4a6219822d1627ff1c657734e00b8b83046012f3ea8a946229e9c862",
  "mobile/tools/app-explorer/shots.json": "a3aaa256364d8000c661d207c76c802a90f449da2b0a31e07d430732c2ccea6a"
});
export const balanceFiles = [...Object.keys(reviewedBalanceChanges), ...Object.values(historyFiles)];

export function matchesReviewedChanges(files, expected) {
  const byPath = new Map(files.map(file => [file.filename, file]));
  return Object.keys(expected).every(path => {
    const file = byPath.get(path);
    if (typeof file?.patch !== 'string') return false;
    const patch = file.patch.replace(/^@@ -\d+(?:,\d+)? \+\d+(?:,\d+)? @@/gm, '@@');
    return createHash('sha256').update(file.status + '\n' + patch).digest('hex') === expected[path];
  });
}

export function balanceScopeVerified(files, id, read) {
  return matchesReviewedChanges(files, reviewedBalanceChanges) && unchangedHistory(files, id, read);
}
