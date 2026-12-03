import { matchesReviewedChanges } from './paired-tcu-scope.mjs';

// Reviewed presentation changes, including the exact test and screenshot edits.
// A changed source line or any added path requires independent review.
const changes = {
  "mobile/__tests__/compactProductRow.test.tsx": "8756af404953dcacbfc84a0565f8da7514b28e9c945eb31bf3849decdde6a2f8",
  "mobile/__tests__/homeLoansUx.test.tsx": "f861213b2a9c9a38b407c5a7ef3a1e89915b402bfd3514ef76d4c99bf62e830e",
  "mobile/__tests__/mortgageComparisonClearScope.test.tsx": "7896e992547c63b2db4cb74e572f9651212442a860640f965a46c0614a8c731c",
  "mobile/__tests__/mortgageComparisonFundsControls.test.tsx": "c32c7c1eca888fabaac4c7f2fe31bd6a5c3cbad26d6b47b21ac23d62bea89f24",
  "mobile/__tests__/ratesWorkspacePaging.test.tsx": "82437cfde836d626502bdfe9d9f90ba8370f77a8449aa971e3363006c7437d15",
  "mobile/__tests__/searchSuitabilityRecovery.test.tsx": "6d6fba4df782280cf211c385d3fd05665d7816a7b57d30a73834fcd722c48ef7",
  "mobile/__tests__/theme.test.ts": "f28049bd083660d1c7738619c11977d4bc61e0fed5bc467be181b5e9816395ed",
  "mobile/app/profile.tsx": "3992efb283a6bd501135cb7761577f7e9b17f72ecf14fad64528c1599d5806bb",
  "mobile/src/components/MortgageComparisonControls.tsx": "82b7167357fb6302f115eaa2102fb4798b182c18c969691266cb150510f62db6",
  "mobile/src/components/ProductCard.tsx": "b2822276538bce7b6c211a0b555560036af3cef7ad01426ae5e119615267265d",
  "mobile/src/components/rates/RatesIconKey.tsx": "229e133e5ec0314e321f7933bd573d188035e38999f9ed9a359a08f928d2e759",
  "mobile/src/components/rates/RatesWorkspace.tsx": "b516f2fc296474da1b15d5a5b4052204e6f9502f4da4208d66c1742741748b06",
  "mobile/src/lib/financialUiCopy.ts": "5f0ccd61b22192750c655200f098193e0ff7a094fa0398694cadda71d7763fae",
  "mobile/src/theme/colors.ts": "599b31ce56cbad93ed84f1e0bb6c02fdea452687aed655103f972e213188b7ef",
  "mobile/src/theme/m3Palette.ts": "312b04e29ebc3fb05752cfded989f0534c824e849b31dbebd772ecae037e0ee1",
  "mobile/tools/app-explorer/shots.json": "6c01577d17a1cd756575741c4bf8d1aab3de2a8505d0add5157d443f558e7f13"
};
export const rateLegendFiles = Object.keys(changes);
export function rateLegendScopeVerified(files) {
  return files.length === rateLegendFiles.length && matchesReviewedChanges(files, changes);
}
