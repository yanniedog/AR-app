/** Reviewed feature contracts for comparisons measured by the protected main workflow. */
import { createHash } from 'node:crypto';
import { savingsCatalogueFiles, savingsCataloguePath } from './paired-savings-catalogue-scope.mjs';
import { balanceSource, balanceFiles, balanceScopeVerified, matchesReviewedChanges } from './paired-tcu-scope.mjs';
import { lenderWebsiteScope, lenderWebsitePath } from './paired-lender-website-scope.mjs';
import { rateLegendFiles, rateLegendScopeVerified } from './paired-rate-legend-scope.mjs';
import { historyFiles } from './paired-history-identity.mjs';

const rates = 'mobile/src/components/rates/RatesWorkspace.tsx';
const shots = 'mobile/tools/app-explorer/shots.json';
const copy = 'mobile/src/lib/uiCopy.ts';

const releasedMovementReader = {
  '.github/workflows/app-explorer.yml': '1d33117707762272ae872886181ee11debee9ae207c4a261fdd6c8a76e4d5884',
  '.github/workflows/native-financial-session.yml': 'dda7c5c7cb86d8040ea22e0b942d760c93dfa55228dee4b4af05125307ece90c',
  'mobile/tools/app-explorer/rate_evidence.py': '78137f8c66c8377206c57e9a22fe89e2fbf4c33fbb67b93dbe6fc323c108e35b',
  'mobile/tools/app-explorer/test_rate_evidence.py': '1bb73e358f8930b597479d7f4e65012b37e9a4bc270e14ffdb2cb8c07b6625b0',
};

const contracts = [
  {id: 'released-movement-reader', source: ['mobile/tools/app-explorer/rate_evidence.py'], shared: Object.keys(releasedMovementReader)},
  {id: 'rate-card-legend', source: ['mobile/src/theme/colors.ts'], shared: rateLegendFiles},
  {id: 'tcu-balance-scope', source: [balanceSource], shared: balanceFiles},
  {
    id: 'rates-filter-paging',
    source: ['mobile/src/components/FilterSheet.tsx'],
    shared: [rates, shots, 'mobile/__tests__/ratesWorkspacePaging.test.tsx'],
  },
  {
    id: 'restricted-savings-profile',
    source: [],
    // RatesWorkspace owns several different flows. A source hunk must touch the
    // actual recovery behavior; the presence of a similarly named test is insufficient.
    sourceHunk: [rates, /\b(?:excludedSavings|showSavedSavingsMatches)\b/],
    shared: [rates, copy, shots, 'mobile/__tests__/searchSuitabilityRecovery.test.tsx'],
  },
  {
    id: 'savings-ime-reset',
    source: ['mobile/src/components/selectors.tsx'],
    shared: [shots, '.github/workflows/app-ci.yml', 'mobile/__tests__/appExplorerSessionVerdict.test.ts',
      ...['driver.mjs', 'shots.mjs', 'scripts/journeys.json'].map(name => 'mobile/tools/app-explorer/' + name)],
  },
  // Changes to bank acquisition, comparison or census need a separately verified full
  // replay of the candidate methodology. Historical row controls alone cannot enroll them.

];

// These jobs are already applicable exact-head gates. Enrolling a PR must not
// grant a modified runner/permission/condition/command authority over its gate.
function supplementalWorkflow(file) {
  if (file.filename.startsWith('.github/workflows/') && Object.hasOwn(releasedMovementReader, file.filename) &&
      matchesReviewedChanges([file], {[file.filename]: releasedMovementReader[file.filename]})) return true;
  if (!file.filename.startsWith('.github/workflows/')) return true;
  if (file.status !== 'modified' || !file.patch || file.deletions !== 0) return false;
  const added = file.patch.split('\n').filter(line => line.startsWith('+')).map(line => line.slice(1));
  if (added.length !== file.additions || added.some(line => line.includes('${{') &&
      line.trim() !== 'name: savings-selector-${{ github.event.pull_request.head.sha || github.sha }}')) return false;
  if (file.filename.endsWith('/app-explorer.yml')) {
    const report = added.filter(line => !/^          # [^\n]*$/.test(line)).join('\n');
    return /^(?:          jq -[rc] '[^']+' explorer-out\/rate-evidence\.json(?:\n|$))+$/.test(report);
  }
  const valid = [
    /^            (?:jq '[^']+' mobile\/tools\/app-explorer\/scripts\/journeys\.json > \/tmp\/savings-selector\.json|jq -e '[^']+' explorer-out\/savings-selector\/report\.json|node mobile\/tools\/app-explorer\/driver\.mjs --mode script --script \/tmp\/savings-selector\.json --out explorer-out\/savings-selector --fresh|test -s explorer-out\/savings-selector\/screens\/[\w*-]+\.png)$/,
    /^      - name: Save candidate Savings selector evidence$/, /^        if: always\(\)$/,
    /^        uses: actions\/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9$/, /^        with:$/,
    /^          name: savings-selector-\$\{\{ github\.event\.pull_request\.head\.sha \|\| github\.sha \}\}$/,
    /^          path: \|$/, /^            explorer-out\/savings-selector\/[\w./*-]+$/,
    /^            mobile\/android-emulator-artifact\/(?:metadata\.json|apk\.sha256|source-sha|build-sha)$/,
    /^          retention-days: [1-7]$/, /^          if-no-files-found: (?:warn|error)$/, /^$/,
  ];
  return added.every(line => valid.some(regex => regex.test(line)));
}

// An unrelated hunk in the shared Rates workspace needs its own proof.
// Classify behavioral regions from the edited lines, never from test names.
function workspaceHunks(file, behaviors) {
  if (!file.patch) return false;
  const added = file.patch.split('\n').filter(line => line.startsWith('+')).length;
  const deleted = file.patch.split('\n').filter(line => line.startsWith('-')).length;
  if (added !== file.additions || deleted !== file.deletions) return false;
  const hunks = file.patch.split(/^@@[^\n]*$/m).slice(1);
  return hunks.length > 0 && hunks.every(hunk => {
    const changes = hunk.split('\n').filter(line => /^[+-]/.test(line)).join('\n');
    return (behaviors.includes('restricted-savings-profile') && /\b(?:excludedSavings|prepareExcludedSavings|excludedResults|showSavedSavingsMatches)\b/.test(changes)) ||
      (behaviors.includes('rates-filter-paging') && /\b(?:draftPricing|pricingMortgageFilters|debouncedQuery|showingLeadingPage|displayedProvisional|searchPending)\b/.test(changes));
  });
}

export function patchAvailable(file) {
  if (typeof file.patch !== 'string' || !file.patch.startsWith('@@ ')) return false;
  const lines = file.patch.split('\n');
  if (lines.filter(l => l.startsWith('+')).length !== file.additions ||
      lines.filter(l => l.startsWith('-')).length !== file.deletions) return false;
  return true;
}

function completePatch(file) {
  if (!patchAvailable(file)) return false;
  const lines = file.patch.split('\n');
  const changed = lines.filter(l => /^[+-]/.test(l)).map(l => l.slice(1).trim());
  if (!changed.length) return false;
  if (file.filename === 'mobile/src/components/FilterSheet.tsx')
    return lines.filter(l => l.startsWith('@@')).every(l => /function FilterSheetInner\(/.test(l)) &&
      changed.every(l => /^const draftCount = [\w?.:=& |]+;$/.test(l));
  if (file.filename === 'mobile/src/components/selectors.tsx')
    return lines.filter(l => l.startsWith('@@')).every(l => /function SelectRow\(/.test(l)) &&
      changed.every(l => l === 'fill');
  return true;
}

// This assertion is shared with the search-index suite. Only the reviewed
// typed/debounced transition is part of the paging feature's measured behavior.
function pagingSearchAssertion(file) {
  if (file.filename !== 'mobile/__tests__/searchSuitabilityRecovery.test.tsx' || file.status !== 'modified'
    || file.additions !== 3 || file.deletions !== 3) return false;
  const lines = file.patch.split('\n');
  const headers = lines.filter(line => line.startsWith('@@'));
  if (headers.length !== 1 || !headers[0].includes("test('only the committed nonempty query waits for and consumes")) return false;
  return lines.includes("     expect(tree.root.findByType('SearchBar' as any).props.value).toBe('indexed details');")
    && lines.includes("     expect(tree.root.findByType('SearchReportExport' as any).props.disabled).toBe(true);")
    && lines.filter(line => /^[+-]/.test(line)).join('\n') === [
      '-    expect(list.props.data.length).toBeGreaterThan(0);',
      "-    expect(dataProbe().status).toBe('ready');",
      '-    // The live input has changed, but exporting cannot use the previous committed query.',
      '+    expect(list.props.data).toHaveLength(0);',
      "+    expect(dataProbe().status).toBe('pending');",
      '+    // The typed query already owns the result surface. The old query cannot be shown or exported.',
    ].join('\n');
}

export function requiresScopePatch(path) {
  return lenderWebsitePath(path) || savingsCataloguePath(path) || path !== historyFiles.snapshot && contracts.some(contract =>
    contract.source.includes(path) || contract.shared.includes(path));
}

export function pairedScope(files, identity, read) {
  // This mixed change includes the candidate Android journey and the released
  // APK journey selection. Enroll only the complete reviewed diff and blobs.
  if (Array.isArray(files) && [11, 32, 37].includes(files.length) && files.every(f =>
    !f.previous_filename && patchAvailable(f) && ['added', 'modified'].includes(f.status))) {
    const records = files.map(f => [f.filename, f.status, f.sha, f.patch]).sort((a, b) => a[0] < b[0] ? -1 : 1);
    const scopeSha256 = createHash('sha256').update(JSON.stringify(records)).digest('hex');
    // Rankings before and after the reviewed Saved navigation change lands.
    if (scopeSha256 === 'e820d35a379095121b13078dc1063b15eaae6a331fd493b259007d6fac97062a' ||
        scopeSha256 === 'a5668cfeb8ca1d88b4c4d29c177febcf975f9ca067c1d929324f07cd22747531')
      return { behaviors: ['bank-behaviour-ranking'], scopeSha256 };
    // With both changes outstanding the same installed candidate must prove both.
    if (scopeSha256 === 'd22f6982b7c56132878e08f794719c724cec9c46250f707b7c4fb26b71259395')
      return { behaviors: ['bank-behaviour-ranking', 'saved-product-navigation'], scopeSha256 };
    if (scopeSha256 === '0277ebeb60e94fdabbb5a1f2d4636e0dcf17b41e3e179310516196b12f191da9')
      return { behaviors: ['saved-product-navigation'], scopeSha256 };
  }
  if (!Array.isArray(files) || files.length === 0 || files.some(file =>
    !['added', 'modified'].includes(file.status) || file.previous_filename || (file.filename !== historyFiles.snapshot && !completePatch(file)))) return null;
  if (lenderWebsiteScope(files)) return bindScope(files, ['lender-website-availability']);
  if (savingsCatalogueFiles(files)) return bindScope(files, ['savings-publication-catalogue']);
  if (files.some(f => !supplementalWorkflow(f))) return null;
  const selected = contracts.filter(contract => files.some(file =>
    contract.source.includes(file.filename) ||
    (contract.sourceHunk?.[0] === file.filename && file.patch?.split('\n')
      .some(line => /^[+-]/.test(line) && contract.sourceHunk[1].test(line)))));
  if (!selected.length || files.some(file => !selected.some(c =>
    c.source.includes(file.filename) || c.shared.includes(file.filename)
    || (c.id === 'rates-filter-paging' && pagingSearchAssertion(file))))) return null;
  const behaviors = selected.map(c => c.id).sort();
  if (behaviors.includes('released-movement-reader') && (behaviors.length !== 1 ||
      files.length !== Object.keys(releasedMovementReader).length || !matchesReviewedChanges(files, releasedMovementReader))) return null;
  if (behaviors.includes('tcu-balance-scope') && !balanceScopeVerified(files, identity, read)) return null;
  const legend = behaviors.includes('rate-card-legend');
  if (legend && (behaviors.length !== 1 || !rateLegendScopeVerified(files))) return null;
  const workspace = files.find(file => file.filename === rates);
  if (workspace && !legend && !workspaceHunks(workspace, behaviors)) return null;
  return bindScope(files, behaviors);
}

function bindScope(files, behaviors) {
  // Bind the full set of reviewed file blobs to both measurements.
  if (files.some(f => !/^[a-f0-9]{40}$/.test(f.sha)) ||
      new Set(files.map(f => f.filename)).size !== files.length) return null;
  const records = files.map(f => [f.filename, f.status, f.sha]).sort((a, b) => a[0] < b[0] ? -1 : 1);
  const scopeSha256 = createHash('sha256').update(JSON.stringify([behaviors, records])).digest('hex');
  return { behaviors, scopeSha256 };
}
