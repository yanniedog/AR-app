import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const read = relative => readFileSync(new URL(relative, import.meta.url), 'utf8');
const workspace = read('../src/components/rates/RatesWorkspace.tsx');
const sheet = read('../src/components/FilterSheet.tsx');
const diagnostic = read('../src/lib/performanceAuditWorkDiagnostic.ts');
const fixture = read('./fixtures/audit-filter-open-v600-real.json');
const normalize = value => value.replace(/\s+/g, '');
const actual = JSON.parse(fixture);
const fields = ['filterSheetOpen', 'filterSheetPending', 'filterSheetError', 'filterFacetPending',
  'filterCriteriaPending', 'filterCataloguePending'];
const variableInitializer = (source, name) => {
  const file = ts.createSourceFile('source.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const matches = [];
  const visit = node => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.name.text === name) matches.push(node);
    ts.forEachChild(node, visit);
  };
  visit(file);
  assert.equal(matches.length, 1, `unique declaration ${name}`);
  assert.ok(matches[0].initializer, `initializer for ${name}`);
  return matches[0].initializer;
};
const variable = (source, name) => normalize(variableInitializer(source, name).getText());
const findObject = (source, property, value) => {
  const file = ts.createSourceFile('source.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const matches = [];
  const visit = node => {
    if (ts.isObjectLiteralExpression(node) && node.properties.some(p => ts.isPropertyAssignment(p) &&
      p.name.getText(file) === property && ts.isStringLiteral(p.initializer) && p.initializer.text === value)) matches.push(node);
    ts.forEachChild(node, visit);
  };
  visit(file);
  assert.equal(matches.length, 1, `unique ${property} ${value}`);
  return new Map(matches[0].properties.filter(ts.isPropertyAssignment).map(p => [p.name.getText(file), normalize(p.initializer.getText(file))]));
};

test('filter sheet and required audit use one pending/error/ready derivation, with failure precedence', () => {
  assert.equal(variable(workspace, 'filterFacetPending'), '!filterOptions.ready&&!filterOptions.error');
  assert.equal(variable(workspace, 'filterCriteriaPending'), "productCriteria.status==='loading'||productCriteria.status==='idle'");
  const criteriaError = variableInitializer(workspace, 'filterCriteriaError');
  assert.ok(ts.isConditionalExpression(criteriaError));
  assert.equal(normalize(criteriaError.condition.getText()), "productCriteria.status==='failed'");
  assert.ok(ts.isCallExpression(criteriaError.whenTrue));
  assert.equal(criteriaError.whenTrue.expression.getText(), 'uiJoin');
  assert.ok(criteriaError.whenTrue.arguments.every(ts.isStringLiteral));
  assert.deepEqual(criteriaError.whenTrue.arguments.map(arg => arg.text), ['Source', ' · ', 'Unavailable']);
  assert.equal(criteriaError.whenFalse.kind, ts.SyntaxKind.NullKeyword);
  assert.equal(variable(workspace, 'filterSheetPending'), 'draftingUnlisted?cataloguePending:filterFacetPending||filterCriteriaPending');
  assert.equal(variable(workspace, 'filterSheetError'), "draftingUnlisted?catalogueUnavailable?uiLabel('Catalogueunavailable'):null:filterCriteriaError??filterOptions.error");
  assert.equal(variable(workspace, 'filterSheetReady'), '!filterSheetPending&&!filterSheetError');
  const probe = findObject(workspace, 'id', 'search.filters');
  assert.equal(probe.get('status'), "!filterOpen?'ready':filterSheetError?'error':filterSheetReady?'ready':'pending'");
  assert.equal(probe.get('error'), 'filterOpen?filterSheetError:null');
  assert.equal(probe.get('expectedCount'), 'filterOpen?1:0');
  assert.equal(probe.get('actualCount'), 'filterOpen&&filterSheetReady?1:0');
  assert.match(workspace, /optionsPending=\{filterSheetPending\}/);
  assert.match(workspace, /optionsError=\{filterSheetError\}/);
  // Actual UI still independently shows pending and error/retry; no masking.
  assert.match(sheet, /\{optionsPending\s*\?/);
  assert.match(sheet, /\{optionsError\s*\?/);
  assert.match(sheet, /onPress=\{onRetryOptions\}/);
});

test('filter diagnostics are machine-only booleans scoped to the open sheet and active dependency', () => {
  const file = ts.createSourceFile('RatesWorkspace.tsx', workspace, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const surfaces = [];
  const propertiesNamed = (object, name) => object.properties.filter(p =>
    p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === name);
  const uniqueAssignment = (object, name) => {
    const matches = propertiesNamed(object, name);
    assert.equal(matches.length, 1, `unique property ${name}`);
    assert.ok(ts.isPropertyAssignment(matches[0]), `explicit assignment ${name}`);
    return matches[0];
  };
  const visit = node => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) &&
        node.expression.text === 'usePerformanceAuditSurface' && node.arguments.length === 2 &&
        ts.isObjectLiteralExpression(node.arguments[0])) {
      const object = node.arguments[0];
      const ids = propertiesNamed(object, 'id');
      if (ids.some(p => ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer) &&
          p.initializer.text === 'rates.results')) {
        assert.equal(node.arguments[1].getText(file), 'isFocused', 'actual rates audit surface focus gate');
        surfaces.push(object);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  assert.equal(surfaces.length, 1, 'unique rates.results audit surface call');
  const surface = surfaces[0];
  assert.equal(uniqueAssignment(surface, 'id').initializer.text, 'rates.results');
  const workProperty = uniqueAssignment(surface, 'work');
  const work = workProperty.initializer;
  assert.ok(ts.isObjectLiteralExpression(work), 'actual audited work object');
  assert.ok(!surface.properties.slice(surface.properties.indexOf(workProperty) + 1).some(ts.isSpreadAssignment),
    'no later surface spread can overwrite audited work');
  const expected = {
    filterSheetOpen: 'filterOpen',
    filterSheetPending: 'filterOpen&&filterSheetPending',
    filterSheetError: 'filterOpen&&!!filterSheetError',
    filterFacetPending: 'filterOpen&&!draftingUnlisted&&filterFacetPending',
    filterCriteriaPending: 'filterOpen&&!draftingUnlisted&&filterCriteriaPending',
    filterCataloguePending: 'filterOpen&&draftingUnlisted&&cataloguePending',
  };
  for (const [name, initializer] of Object.entries(expected)) {
    const property = uniqueAssignment(work, name);
    assert.equal(normalize(property.initializer.getText(file)), initializer, name);
    assert.ok(!work.properties.slice(work.properties.indexOf(property) + 1).some(ts.isSpreadAssignment),
      `no later work spread can overwrite ${name}`);
  }
  const allowlist = variable(diagnostic, 'AUDIT_WORK_BOOLEAN_FIELDS');
  for (const field of fields) {
    assert.ok(allowlist.includes(`'${field}'`), field);
    assert.ok(normalize(diagnostic).includes(`${field}?:boolean`), field);
  }
  assert.match(diagnostic, /for \(const field of AUDIT_WORK_BOOLEAN_FIELDS\) if \(typeof source\[field\] === 'boolean'\) result\[field\] = source\[field\]/);
});

test('real .600 Savings failures retain the exact existing work contract and are not a mortgage/ready success', () => {
  assert.equal(createHash('sha256').update(fixture.replace(/\r\n/g, '\n')).digest('hex'), '7f9de160036a823aa876ff2ea800fc476bbd132e954b119c6bbb0d0e29aa76de');
  assert.equal(actual.provenance.run, 51787584721);
  assert.equal(actual.rows.length, 4);
  const compiled = ts.transpileModule(diagnostic, { compilerOptions: { module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022 }, reportDiagnostics: true });
  assert.equal(compiled.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error).length, 0);
  const exports = {};
  runInNewContext(compiled.outputText, { exports });
  for (const row of actual.rows) {
    assert.equal(row.status, 'fail');
    assert.equal(row.work.depositSection, 'Savings');
    assert.equal(row.probe.id, 'search.filters');
    assert.equal(row.probe.status, 'ready');
    assert.equal(row.probe.required, true);
    assert.deepEqual(JSON.parse(JSON.stringify(exports.publicAuditWorkDiagnostic(row.work))), row.work);
    // These historical captures predate the six fields. Do not infer a sidecar/facet outcome.
    for (const field of fields) assert.equal(Object.hasOwn(row.work, field), false);
  }
});
