/** Parse both Git trees as TypeScript data. The protected worker never imports the candidate app. */
'use strict';
const ts = require('typescript');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');

const root = 'mobile/';
const paths = {
  route: 'app/catalogue.tsx',
  hero: 'app/product/[key].tsx',
  crumbBar: 'src/components/AppBreadcrumbBar.tsx',
  workspace: 'src/components/rates/RatesWorkspace.tsx',
  core: 'src/data/depositCatalogue.ts',
  details: 'src/data/detailsCatalogue.ts',
  crumbs: 'src/lib/breadcrumbs.ts',
  copy: 'src/lib/uiCopy.ts',
};
// The Android census exercises the reviewed Savings changes. Enroll those source
// hunks only, even if a different implementation has the same AST projection.
const reviewedPatches = {
  [paths.route]: '6500f8a8a748e158e013012dd28376007611fe2d39878e5c71aa6532f36ed81d',
  [paths.hero]: '41c93458d390fb1fa45cbeeaa18c1e919b8b94d3dae0155920016878822963a1',
  [paths.crumbBar]: 'c46ba54c8888002514bc7de11f032ed99b2ef426d9a3d79bcfd9b8ae1d191759',
  // #766 Moved-since chips changed RatesWorkspace context around the Savings catalogue entry.
  [paths.workspace]: '0bdd2c8bf716921a647ddb51e6c908e668264593013eeea6fc59d6f21b0c2735',
  [paths.core]: '920fd3e0ed4eb3c6941aa875c1676e242fad16c4d03408b45e1b70a4677c4298',
  [paths.details]: '139e48ac74355dae2a174f7aca28061b68294da312c8e5ffeb4a2dd0ae57b3ab',
  [paths.crumbs]: '1799b5b0afca6516540b8920430f915afdd1fc8bc59040d7962c1ff5811939ea',
  [paths.copy]: '065a4616d30016776a4979160480c93a5d95f88960ebca7321273ed8b190d42e',
};
const labels = new Set([
  'All published products',
  'All published rates',
  'Matches saved requirements',
  'Outside saved requirements',
  'Saved match unverified',
  'Balance unverified',
]);
const compact = (node) => node.getText().replace(/\s+/g, ' ').trim();
const squash = (value) => value.replace(/\s+/g, ' ').trim();
/** Collapse whitespace and drop spaces around member-access punctuation so
 * `Object.entries(x)\n  .filter` matches the enrolled `Object.entries(x).filter`.
 * Optional chaining is normalized before bare dots so ternaries stay intact. */
const normalizeCall = (value) =>
  squash(value)
    .replace(/\s*\?\.\s*/g, '?.')
    .replace(/\s*\.\s*/g, '.')
    .replace(/\s*\[\s*/g, '[')
    .replace(/\s*\]\s*/g, ']');
const DETAILS_ONLY_CANONICAL = [
  `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload) {
  const rated = new Set(SECTION_KEYS.flatMap(section => core.sections[section].rates.map(row => row.product_key)));
  return Object.entries(details.products).filter(([key]) => !rated.has(key) && mandatoryProductAllowed(key)).map(([key, detail]) => {
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    return { key, description, ...detailsDisplayIdentity(detail) };
  }).sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`,
  `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload, section?: 'Savings') {
  const rated = new Set(SECTION_KEYS.flatMap(sectionKey => core.sections[sectionKey].rates.map(row => row.product_key)));
  const entries = [];
  for (const [key, detail] of Object.entries(details.products)) {
    if (rated.has(key) || !mandatoryProductAllowed(key)) continue;
    const identity = detailsDisplayIdentity(detail);
    if (section && identity.productCategory !== 'TRANS_AND_SAVINGS_ACCOUNTS') continue;
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    entries.push({ key, description, ...identity });
  }
  return entries.sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`,
].map(normalizeCall);
const SEARCH_CONTROL = '<SearchBar value={uiRatesQuery(task)} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" />';
const CATALOGUE_SEARCH_ROW = squash(
  `<Row> <View style={{ flex: 1 }}> ${SEARCH_CONTROL} </View>
    {depositProductCount !== null ? <Button variant="secondary" testID="open-deposit-catalogue"
    style={{ maxWidth: '48%', paddingHorizontal: 8, paddingVertical: 0 }}
    title={uiJoin('All published products', ' · ', uiCount(depositProductCount))}
    onPress={() => router.push({ pathname: '/catalogue', params: { section, view: 'published' } })} /> : null} </Row>`,
);
const UNLISTED_ATTRIBUTES = [
  "testID={section === 'Savings' ? 'product-unlisted:' + encodeURIComponent(item.key) : undefined}",
  `testID={section === 'Savings' && availability === 'unlisted' && catalogueDetails && manifest
    ? JSON.stringify(['unlisted-catalogue', manifest.tag, manifest.files.core.sha256, manifest.files.details.sha256, section, pagination.page])
    : undefined}`,
  'key={section === \'Savings\' && availability === \'unlisted\' ? `unlisted-${section}-${pagination.page}-${pageSize}` : undefined}',
].map(squash);
const caller = (node) => {
  for (let p = node.parent; p; p = p.parent) if (ts.isFunctionDeclaration(p)) return p.name?.text;
};
function requireFact(condition, message) {
  if (!condition) throw Error(message);
}
function visibleCalls(node, allowed, { constructors = [], assignment } = {}) {
  const allowedCalls = new Set(allowed.map(normalizeCall));
  const allowedConstructors = new Set(constructors.map(normalizeCall));
  const scan = (child) => {
    if (ts.isCallExpression(child))
      requireFact(
        allowedCalls.has(normalizeCall(child.expression.getText())),
        'Unexpected call inside Savings change: ' + child.expression.getText(),
      );
    if (ts.isNewExpression(child))
      requireFact(
        allowedConstructors.has(normalizeCall(child.expression.getText())),
        'Unexpected constructor inside Savings change',
      );
    if (
      ts.isBinaryExpression(child) &&
      child.operatorToken.kind >= ts.SyntaxKind.FirstAssignment &&
      child.operatorToken.kind <= ts.SyntaxKind.LastAssignment
    )
      requireFact(
        child.operatorToken.kind === ts.SyntaxKind.EqualsToken && child.left.getText() === assignment,
        'Unexpected state mutation in Savings grading region',
      );
    if (
      ts.isDeleteExpression(child) ||
      ((ts.isPrefixUnaryExpression(child) || ts.isPostfixUnaryExpression(child)) &&
        [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(child.operator))
    )
      throw Error('Unexpected state mutation in Savings grading region');
    ts.forEachChild(child, scan);
  };
  scan(node);
}
function route(file) {
  const entry = file.statements.find(
    (s) => ts.isFunctionDeclaration(s) && ['Catalogue', 'LegacyEntry'].includes(s.name?.text),
  );
  requireFact(
    entry?.body && !entry.parameters.length && entry.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword),
    'Missing catalogue route',
  );
  const statements = entry.body.statements;
  const result = statements.at(-1);
  requireFact(ts.isReturnStatement(result), 'Missing catalogue route return');
  if (ts.isConditionalExpression(result.expression)) {
    const branch = result.expression;
    requireFact(
      statements.length === 2 &&
        compact(statements[0]) === 'const { section, view, productKey } = useLocalSearchParams();' &&
        compact(branch.condition) === "(view === 'published' || view === 'tiers') && section === 'Savings'" &&
        ts.isJsxSelfClosingElement(branch.whenTrue) &&
        branch.whenTrue.tagName.getText() === 'PublishedDeposits',
      'Expected Savings-only catalogue entry and legacy return',
    );
    for (const s of file.statements) {
      if (ts.isImportDeclaration(s)) {
        requireFact(
          s.importClause &&
            [
              'react',
              'react-native',
              'expo-router',
              '../src/components/LegacyRatesRoute',
              '../src/components/Screen',
              '../src/components/ui',
              '../src/components/controls',
              '../src/data/store',
              '../src/data/depositCatalogue',
              '../src/data/format',
              '../src/lib/uiCopy',
              '../src/lib/rateQualifier',
              '../src/lib/nav',
              '../src/components/product/RateConditionsDisclosure',
              '../src/components/RatesPagination',
              '../src/data/ratesPagination',
              '../src/data/eligibilityGate',
              '../src/hooks/useSuitabilityRevision',
              '../src/types',
            ].includes(s.moduleSpecifier.text),
          'Unexpected catalogue import',
        );
        continue;
      }
      if (
        ts.isFunctionDeclaration(s) &&
        ['Catalogue', 'PublishedTier', 'PublishedDeposits'].includes(s.name?.text)
      )
        continue;
      requireFact(
        ts.isVariableStatement(s) && compact(s) === 'const noRows: RateRow[] = [];',
        'Unexpected catalogue module statement',
      );
    }
    return compact(branch.whenFalse);
  }
  requireFact(statements.length === 1, 'Unknown legacy catalogue route');
  return compact(result.expression);
}
function project(filePath, file, expectedCatalogueRows) {
  let catalogueRows = 0;
  function visit(node) {
    if (ts.isJsxText(node) && !node.getText().trim()) return null;
    const fn = caller(node);
    const text = () => compact(node);
    const named = node.name?.getText();
    if (
      (filePath === paths.copy || filePath === paths.hero) &&
      ts.isImportSpecifier(node) &&
      named === 'uiPublishedDepositRate'
    )
      return null;
    if (filePath === paths.copy) {
      if (ts.isImportDeclaration(node) && node.moduleSpecifier.text === '../data/publicRateDecimal') {
        requireFact(
          /^import \{ (?:decimalText|publicDecimal|PUBLIC_ONE|PUBLIC_ZERO)(?:, (?:decimalText|publicDecimal|PUBLIC_ONE|PUBLIC_ZERO))* \} from/.test(
            text(),
          ),
          'Unexpected decimal import',
        );
        return null;
      }
      if (
        ts.isStringLiteral(node) &&
        labels.has(node.text) &&
        ts.isArrayLiteralExpression(node.parent) &&
        [node.parent.parent, node.parent.parent.parent].some((p) => p?.name?.getText() === 'UI_LABELS')
      )
        return null;
      if (ts.isFunctionDeclaration(node) && named === 'uiPublishedDepositRate') {
        visibleCalls(node, [
          'publicDecimal',
          'String',
          'String(row.rate).trim',
          'value.compare',
          'uiLabel',
          'value.mul',
          '/^\\d+(?:\\.\\d+)?%$/.test',
          'publicDecimal(formatted.slice(0, -1)).compare',
          'formatted.slice',
          'known',
          'decimalText',
        ]);
        return null;
      }
    }
    if (filePath === paths.hero && fn === 'ProductDetail') {
      if (
        ts.isVariableStatement(node) &&
        node.declarationList.declarations.length === 1 &&
        ['heroRate', 'formattedHero'].includes(node.declarationList.declarations[0].name.getText())
      ) {
        visibleCalls(node, ['publicRateText', 'formatRate', 'uiPublishedDepositRate']);
        const name = node.declarationList.declarations[0].name.getText();
        const expected =
          name === 'formattedHero'
            ? 'const formattedHero = publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary);'
            : "const heroRate = exactRateRequested && section === 'Savings' && row.rate !== '' && (!publicResolution || publicResolution.status === 'exact') ? uiPublishedDepositRate(row, formattedHero) : formattedHero;";
        requireFact(text() === expected, 'Shared hero fallback or Savings-only selected-row binding changed');
        return null;
      }
      if (
        ts.isJsxExpression(node) &&
        [
          '{heroRate}',
          '{publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary)}',
        ].includes(text()) &&
        ts.isJsxElement(node.parent) &&
        node.parent.openingElement.attributes.properties.some(
          (p) => p.getText() === 'testID={selectedOfferRateId}',
        )
      )
        return 'selected-hero';
    }
    if (filePath === paths.workspace && fn === 'RatesWorkspace') {
      if (
        ts.isVariableStatement(node) &&
        node.declarationList.declarations.length === 1 &&
        node.declarationList.declarations[0].name.getText() === 'depositProductCount'
      ) {
        requireFact(
          text() ===
            "const depositProductCount = useMemo(() => section === 'Savings' && core ? new Set(sourceRates.map(row => row.product_key)).size : null, [section, core, sourceRates]);",
          'Product count leaked to another section',
        );
        visibleCalls(node, ['useMemo', 'sourceRates.map'], { constructors: ['Set'] });
        return null;
      }
      if (
        ts.isCallExpression(node) &&
        node.expression.getText() === 'detailsOnlyCatalogue' &&
        (node.arguments.length === 2 ||
          (node.arguments.length === 3 &&
            node.arguments[2].getText() === "section === 'Savings' ? section : undefined"))
      )
        return ['details-only-call', ...node.arguments.slice(0, 2).map(visit)];
      if (
        ts.isIdentifier(node) &&
        node.text === 'section' &&
        ts.isArrayLiteralExpression(node.parent) &&
        node.parent.elements.map((x) => x.getText()).join(',') ===
          'catalogueDetails,core,section,suitabilityRevision,task.intentError,unlistedNeeded'
      )
        return null;
      if (ts.isJsxSelfClosingElement(node) && text() === SEARCH_CONTROL) return SEARCH_CONTROL;
      if (ts.isJsxElement(node) && node.openingElement.tagName.getText() === 'Row' && text() === CATALOGUE_SEARCH_ROW) {
        catalogueRows++;
        return SEARCH_CONTROL;
      }
      if (ts.isJsxAttribute(node) && ['testID', 'key'].includes(named) && text().includes("section === 'Savings'")) {
        requireFact(UNLISTED_ATTRIBUTES.includes(squash(text())), 'Savings-only catalogue attribute changed');
        visibleCalls(node, ['encodeURIComponent', 'JSON.stringify']);
        return null;
      }
    }
    if (filePath === paths.crumbBar && fn === 'AppBreadcrumbBar') {
      if (ts.isPropertySignature(node) && named === 'view' && text() === 'view?: string | string[];')
        return null;
      if (
        ts.isPropertyAssignment(node) &&
        named === 'catalogueView' &&
        text() === 'catalogueView: scalarRouteParam(params.view)'
      )
        return null;
    }
    if (filePath === paths.crumbs && fn === 'buildBreadcrumbs') {
      if (ts.isPropertySignature(node) && text() === 'catalogueView?: string;')
        return null;
      if (ts.isBindingElement(node) && text() === 'catalogueView')
        return null;
      if (
        ts.isIfStatement(node) &&
        compact(node.expression) ===
          "route === '/catalogue' && section === 'Savings' && (catalogueView === 'published' || catalogueView === 'tiers')"
      ) {
        visibleCalls(node.thenStatement, ['uiLabel'], { assignment: 'trail' });
        return node.elseStatement ? visit(node.elseStatement) : null;
      }
    }
    if (filePath === paths.details && ts.isFunctionDeclaration(node) && named === 'detailsOnlyCatalogue') {
      visibleCalls(
        node,
        [
          'Object.values',
          'Object.entries',
          'SECTION_KEYS.flatMap',
          'core.sections[section].rates.map',
          'core.sections[sectionKey].rates.map',
          'rated.has',
          'mandatoryProductAllowed',
          'detailsDisplayIdentity',
          'getStandardizedDetail',
          'entries.push',
          'entries.sort',
          '(a.name ?? a.key).localeCompare',
          'Object.entries(details.products).filter',
          'Object.entries(details.products).filter(([key]) => !rated.has(key) && mandatoryProductAllowed(key)).map',
          `Object.entries(details.products).filter(([key]) => !rated.has(key) && mandatoryProductAllowed(key)).map(([key, detail]) => {
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    return { key, description, ...detailsDisplayIdentity(detail) };
  }).sort`,
        ],
        { constructors: ['Set'] },
      );
      // Whole-function identity: only the shipped default and the Savings-scoped
      // form are accepted. Any other body (including a narrowed default path)
      // projects to its own text so validate() refuses the change.
      return DETAILS_ONLY_CANONICAL.includes(normalizeCall(text()))
        ? 'details-only-census'
        : ['details-only-unrecognised', text()];
    }
    const children = [];
    ts.forEachChild(node, (n) => {
      const child = visit(n);
      if (child !== null) children.push(child);
    });
    if (children.length) {
      // forEachChild deliberately omits punctuation. Include immediate syntax
      // tokens to distinguish negation, postfix operators and const/let/var.
      const tokens = node
        .getChildren(file)
        .filter((c) => c.kind >= ts.SyntaxKind.FirstToken && c.kind <= ts.SyntaxKind.LastToken)
        .map((c) => [c.kind, c.getText(file)]);
      return [node.kind, tokens, ...children];
    }
    return [node.kind, node.getText(file)];
  }
  const result = visit(file);
  if (filePath === paths.workspace && expectedCatalogueRows !== undefined)
    requireFact(catalogueRows === expectedCatalogueRows, 'Unexpected number of reviewed Savings search rows');
  return result;
}
function parse(path, text) {
  const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
  requireFact(!file.parseDiagnostics.length, 'Invalid TypeScript source: ' + path);
  return file;
}
function validate(path, before, after) {
  if (path === paths.core) {
    requireFact(!before, 'Unexpected existing deposit grouping module');
    const file = parse(path, after);
    for (const n of file.statements) {
      if (
        ts.isImportDeclaration(n) &&
        ['@noble/hashes/sha256', '@noble/hashes/utils', '../types'].includes(n.moduleSpecifier.text)
      )
        continue;
      requireFact(
        ts.isFunctionDeclaration(n) && ['depositProducts', 'depositMembershipDigest'].includes(n.name?.text),
        'Unsupported top-level deposit grouping statement',
      );
    }
    return;
  }
  const base = parse(path, before),
    candidate = parse(path, after);
  const fingerprint = (file, catalogueRows) => (path === paths.route ? route(file) : JSON.stringify(project(path, file, catalogueRows)));
  requireFact(
    fingerprint(base, 0) === fingerprint(candidate, 1),
    'Shared application behavior changed outside Savings at ' + path,
  );
}
if (require.main === module) {
  const [base, head] = process.argv.slice(2);
  requireFact(
    [base, head].every((sha) => /^[a-f0-9]{40}$/.test(sha)),
    'Expected complete Git commits',
  );
  const blob = (sha, path) =>
    execFileSync('git', ['cat-file', 'blob', sha + ':' + root + path], {
      encoding: 'utf8',
      maxBuffer: 4 * 1024 * 1024,
    });
  for (const path of Object.values(paths)) {
    const diff = execFileSync('git', ['--literal-pathspecs', 'diff', '--no-color', '--no-ext-diff', '--no-textconv',
      '--no-renames', '--no-indent-heuristic', '--diff-algorithm=myers', '--unified=3', base, head,
      '--', root + path], { encoding: 'utf8' });
    const content = diff.replace(/\n$/, '').split('\n').filter((line) => !line.startsWith('diff --git ') && !line.startsWith('index '))
      .map((line) => line.startsWith('@@ ') ? '@@' : line).join('\n');
    requireFact(createHash('sha256').update(content).digest('hex') === reviewedPatches[path],
      'Unreviewed Savings source change in ' + path);
    const before = path === paths.core ? '' : blob(base, path);
    validate(path, before, blob(head, path));
  }
  console.log('Verified shared Savings source boundaries');
}
module.exports = { validate, paths, project, parse };
