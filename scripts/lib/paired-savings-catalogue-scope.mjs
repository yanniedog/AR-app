/** Admit only the surfaces whose shared source and native catalogue are separately verified on protected main. */
const appSources = new Set([
  'mobile/app/catalogue.tsx',
  'mobile/app/product/[key].tsx',
  'mobile/src/components/AppBreadcrumbBar.tsx',
  'mobile/src/components/rates/RatesWorkspace.tsx',
  'mobile/src/data/depositCatalogue.ts',
  'mobile/src/data/detailsCatalogue.ts',
  'mobile/src/lib/breadcrumbs.ts',
  'mobile/src/lib/uiCopy.ts',
]);
const tests = new Set(
  [
    'breadcrumbs.test.ts',
    'productHistoryContext.test.tsx',
    'publishedDepositRoute.test.tsx',
    'searchSuitabilityRecovery.test.tsx',
  ].map((name) => 'mobile/__tests__/' + name),
);
const reporters = new Map([
  ['.github/workflows/public-savings-census.yml', 'a15a25cf3db379a50edb5e62f46e1c0969cb1ffc'],
  ['.github/workflows/savings-catalogue-candidate.yml', 'ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f'],
  ['mobile/tools/app-explorer/deposit-candidate-census.sh', '223dbdeacb99aa24bf0b88ba7609cc399deda617'],
  ['mobile/tools/app-explorer/deposit_public_release.py', '2c02f540ba7da423a0d676dd4149178be5b13c18'],
  ['mobile/tools/app-explorer/deposit_unpriced_display.py', '30bb389d9b331c8c18cd7a0d8c1f80c608c51060'],
  ['mobile/tools/app-explorer/savings_display.py', '4c330e7af032bb4e391e1aa4ef1b4ad53a9bd5f5'],
  ['mobile/tools/app-explorer/test_savings_display.py', 'e92d8aaf2c4148a0a680e98dfe4e9813044a5442'],
]);
function shotOnly(file) {
  const changes = file.patch.split('\n').filter((l) => l.startsWith('+') || l.startsWith('-'));
  if (file.filename.endsWith('/scripts/session.json')) {
    if (changes.length !== 2) return false;
    try {
      const [oldStep, newStep] = changes.map((line) => JSON.parse(line.slice(1).trim().replace(/,$/, '')));
      if (
        oldStep.name !== 'switch to savings and see a priced account' ||
        typeof newStep.shot !== 'string' ||
        !newStep.shot.trim()
      )
        return false;
      delete newStep.shot;
      return JSON.stringify(oldStep) === JSON.stringify(newStep);
    } catch {
      return false;
    }
  }
  const fields = (prefix) =>
    changes
      .filter((line) => line.startsWith(prefix))
      .map((line) => /^.\s*"([^"]+)":/.exec(line)?.[1])
      .sort()
      .join(',');
  return (
    file.filename.endsWith('/shots.json') &&
    file.patch.split(/^@@ /m).length === 2 &&
    fields('+') === 'name,open,why' &&
    fields('-') === 'name,open,why' &&
    changes.every((l) => /^[+-]\s*"(name|open|why)":/.test(l)) &&
    changes.some((l) => /^\+\s*"open": "\/catalogue\?view=tiers&section=Savings",?$/.test(l)) &&
    changes.some((l) => /^-\s*"open": "\/search\?section=Savings",?$/.test(l))
  );
}
export function savingsCataloguePath(path) {
  return appSources.has(path) || tests.has(path) || reporters.has(path) ||
    ['mobile/tools/app-explorer/shots.json', 'mobile/tools/app-explorer/scripts/session.json'].includes(path);
}

export function savingsCatalogueFiles(files) {
  if (
    !files.some((f) => f.filename === 'mobile/src/data/depositCatalogue.ts') ||
    !files.some((f) => f.filename === 'mobile/app/catalogue.tsx')
  )
    return false;
  return files.every(
    (f) =>
      appSources.has(f.filename) ||
      tests.has(f.filename) ||
      (reporters.has(f.filename) && f.sha === reporters.get(f.filename)) ||
      (['mobile/tools/app-explorer/shots.json', 'mobile/tools/app-explorer/scripts/session.json'].includes(
        f.filename,
      ) &&
        shotOnly(f)),
  );
}
