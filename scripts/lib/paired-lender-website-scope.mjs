import { matchesReviewedChanges } from './paired-tcu-scope.mjs';

// Full exercised edits to every production path, test, Android census and
// screenshot specification. Any other diff needs its own independent proof.
const changes = Object.freeze({
  "mobile/src/data/storeBootstrap.ts": "655399b766456cfe06282edb8ae709a0b471dda128fb69e4f4e0d3eda1ebf381",
  "mobile/__tests__/navigationPreferencesMigration.test.ts": "b104398ddd44d5f114c1d82376c497843796612f8bff20b9ea506c2745787438",
  ".github/workflows/public-savings-census.yml": "8e21358d6e97a16f6c5fdc4cb58df18a3b7176e39e0f1cfd288231f73d47c3db",
  ".github/workflows/savings-catalogue-candidate.yml": "0efd2dd2f4e23bb94c7b46b915e411facef11ed8722676bb3448b5f46f22929e",
  "mobile/__tests__/productRatesComparisonScope.test.tsx": "5d5f6053a001ef032bfd69a76210fe29723de7a5c6494ffd7ad05b3c68bb37c0",
  "mobile/__tests__/productWebUrl.test.ts": "eb1030e99843cc8641d36c60ccfee546024de760d2ded545f3f13a018fa81ab7",
  "mobile/__tests__/publishedDepositRoute.test.tsx": "09fa664bc00252c41e9f3eeab647e9d0ce71b5776ab1eba1be5c80d360048fc3",
  "mobile/__tests__/ratesWorkspacePaging.test.tsx": "a93ad50196613ff1d0afa1ef1469a9dddf6015030e7a4b867711c9c2cc14d4a3",
  "mobile/__tests__/searchBarSessionInput.test.tsx": "1101e0aa8c1338d066d036338f4f604175148a503a0ced06d1770c43da09ded4",
  "mobile/__tests__/searchReports.test.ts": "64049909ed73bc928a84c95b23348a59cbbd162b5e16dc06146c3dc8ba86984c",
  "mobile/__tests__/searchSuitabilityRecovery.test.tsx": "23231f0232ea6b1f74d2002140c2525d087f94a779d52d406a483b706794c251",
  "mobile/__tests__/subscriptions.test.ts": "202dd0317c1f35f4f9b54ee458e951375ed40fbb6adf177b42ac247e2883e195",
  "mobile/app/catalogue.tsx": "368f4556d2c5fd18424bf3786f69292b7cd00e0b595a972648fac6158d0a66e5",
  "mobile/app/product/[key].tsx": "c964431657b418a7829826857a65ce1aa9298a9241d8bcf8fb6a295ccb2a7c22",
  "mobile/src/components/LenderWebsiteToggle.tsx": "7c8c951993bb97f3da37805da71b2a78e92e75b43cee8bc051fb4753111041d5",
  "mobile/src/components/SearchReportExport.tsx": "c574cbfae1564c91d3b2042c244b28d972138e249b5a5b4df97e842985c75569",
  "mobile/src/components/controls.tsx": "635be54fc6487f5f363a6c2c314b43f9272c1db301fac55d64c80d3c99dc1609",
  "mobile/src/components/product/DetailsOnlyProduct.tsx": "31089ed6807a2f396c66422b1f4951c4c075399c368c65f8dde4ceedbb278dcf",
  "mobile/src/components/product/ProductPageLink.tsx": "2e5bec458bc1da1eba5157b0b7b6bf84ab85da3adaf02026a7ab2e41112a5fee",
  "mobile/src/components/rates/RatesWorkspace.tsx": "f801f57c06f0f40754560409bdb6847c86f345524bb44bc2b1617be8315214ca",
  "mobile/src/data/filteredSearchSnapshot.ts": "beeaffacbd78f7baa6fdb2b93e884b03f3248733df3f33f4aa1a7fe209a5ab06",
  "mobile/src/data/ratesSession.ts": "a02acf104507f3a38d2b9d93f1467d4ac73e8b3d7783ba519d5773f866796ba5",
  "mobile/src/data/resolvedRateNotifications.ts": "795ce7b5fbbc9f52c084399d406e83bffa000f6fc646af1327520d42a34b883d",
  "mobile/src/data/selectors.ts": "865140e8252471602f891717c88eb1b8f796934fc5121ac411e6c8bfb747c8ed",
  "mobile/src/data/store.ts": "1e964b7fffa700e3360f6d5c8c8064ea711eb872fb13ae0543f9985226ff9fb5",
  "mobile/src/data/storeTypes.ts": "15905a0be680c2fb2894ceac636ff55c4990a55dc0313f190efb8899ad4ce226",
  "mobile/src/data/subscriptions.ts": "caf5a7fa73bcc6ad94fa8ad667505c10fca3af4cca396683b0e8cb77dee6c91d",
  "mobile/src/lib/productPageUrl.ts": "600e1d1afcf80c2f0d439241c86572b3c0027871a11808d63e55e09113d4aba4",
  "mobile/src/lib/ratesIntent.ts": "639f7896a1c7bc0dee2ed1b6e77fd2cdcaaa661a72557ef37976e68ef6580d56",
  "mobile/src/lib/uiCopy.ts": "3affbaf16dcfd2bccf255707b0a0012ba12934a9b2be8d663e9d664d805ea1bf",
  "mobile/tools/app-explorer/deposit-candidate-census.sh": "512cc1d6b627fa782ac07252ffabe08704351877bf8374f63c2fd0fb90f87a62",
  "mobile/tools/app-explorer/deposit_public_release.py": "06df3290058e58605d8233dbf6cfcb6bcccbb02b474d290e6d2fc6375fe0e01a",
  "mobile/tools/app-explorer/deposit_unpriced_display.py": "c1ad42fcabdc9bacad9042279f34f3f64265117b1c23472ad51c985d7122e245",
  "mobile/tools/app-explorer/deposit_website_compare.py": "e955d18a7dbe7af6d1d5ee327a5d8a4fed7b5f3590659b411fccac102994c872",
  "mobile/tools/app-explorer/deposit_website_evidence.py": "39495b1818a027983e5cc3c285b309a0bc818634ccd8c042072dcda15a96a4f2",
  "mobile/tools/app-explorer/savings_display.py": "b69700d13929452b0c0a26443e83fa2cf33db7428138d03a5acaef651290d33d",
  "mobile/tools/app-explorer/shots.json": "995d1f6c2115829d453142ff309ac2dbf2cf26481fc6085583c3cbd216e016a2",
  "mobile/tools/app-explorer/test_deposit_website_evidence.py": "f8cd92d8aae11c860c4d9d73ee8487b6045f2b8792f680c7ff678ec0112b4254"
});
export const lenderWebsitePath = path => Object.hasOwn(changes,path);
export const lenderWebsiteScope = files =>
  files.length === Object.keys(changes).length && matchesReviewedChanges(files,changes);
