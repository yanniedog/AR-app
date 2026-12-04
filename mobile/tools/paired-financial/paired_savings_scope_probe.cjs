const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const [mobile, output] = process.argv.slice(2);
if (!path.isAbsolute(mobile) || !output) throw Error('Expected candidate mobile path and output file');
const local = Module.createRequire(path.join(mobile, 'package.json'));
const ts = local('typescript');
const React = local('react');
const renderer = local('react-test-renderer');
global.IS_REACT_ACT_ENVIRONMENT = true;
const route = path.join(mobile, 'app', 'catalogue.tsx');
const compile = (m, file) => {
  // Export the actual module-local row for isolated rendering without changing its body.
  const extra = file === route ? '\nexport { PublishedTier as ObservedTier };' : '';
  const source = fs.readFileSync(file, 'utf8') + extra;
  m._compile(
    ts.transpileModule(source, {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    }).outputText,
    file,
  );
};
require.extensions['.tsx'] = require.extensions['.ts'] = compile;
require.extensions['.png'] = (m) => {
  m.exports = 0;
};
const navigated = [];
const hosts = {
  'react-native': { View: 'View' },
  'expo-router': {},
  '../src/components/ui': { AppText: 'Label', Button: 'Button' },
  '../src/components/product/RateConditionsDisclosure': { SelectedRateConditions: 'Conditions' },
  '../src/lib/nav': { openProduct: (key, tier) => navigated.push([key, tier]) },
};
const used = new Set([
  'react',
  'react/jsx-runtime',
  '../src/data/eligibilityGate',
  '../src/data/format',
  '../src/lib/uiCopy',
  '../src/lib/rateQualifier',
]);
const load = Module._load;
Module._load = function (request, parent, main) {
  if (parent?.filename === route) {
    if (Object.hasOwn(hosts, request)) return hosts[request];
    if (!used.has(request)) return {};
  }
  if (request === 'expo-crypto') return { CryptoDigestAlgorithm: { SHA256: 'SHA-256' } };
  return load.call(this, request, parent, main);
};
const row = {
  product_key: 'Fixture Bank|savings|fixture',
  product_id: 'fixture',
  product_name: 'Fixture savings',
  provider: 'Fixture Bank',
  category: 'TRANS_AND_SAVINGS_ACCOUNTS',
  ribbon_deposit_kind: 'base',
  rate_index: 7,
  rate: '0.02225',
};
const { installMandatoryEligibility } = local('./src/data/eligibilityGate.ts');
const { detailsOnlyCatalogue } = local('./src/data/detailsCatalogue.ts');
const { ObservedTier } = local('./app/catalogue.tsx');
const details = {
  products: Object.fromEntries(
    [
      ['TD', 'TERM_DEPOSITS'],
      ['savings', 'TRANS_AND_SAVINGS_ACCOUNTS'],
      ['unknown', null],
      [row.product_key, 'TRANS_AND_SAVINGS_ACCOUNTS'],
    ].map(([key, category]) => [
      key,
      { displayIdentity: category ? { name: key, productCategory: category } : {} },
    ]),
  ),
};
const core = { sections: { Savings: { rates: [row] }, Mortgage: { rates: [] }, TD: { rates: [] } } };
async function observe(name, active, loading, matched, item = row) {
  const keys = matched ? ['savings', row.product_key] : [];
  installMandatoryEligibility({
    active,
    loading,
    rows: new Set(matched ? [item] : []),
    productKeys: new Set(keys),
  });
  let mounted;
  await renderer.act(async () => {
    mounted = renderer.create(React.createElement(ObservedTier, { item, section: 'Savings' }));
  });
  try {
    const labels = mounted.root.findAllByType('Label').map((n) => n.children.join(''));
    const buttons = mounted.root.findAllByType('Button').map((n) => {
      n.props.onPress();
      return [n.props.title, n.props.testID];
    });
    const conditions = mounted.root
      .findAllByType('Conditions')
      .map((n) => [n.props.row.product_key, n.props.row.rate_index ?? null, n.props.section]);
    return {
      name,
      labels: labels.filter((text) => text.includes('requirements') || text.includes('match unverified')),
      buttons,
      navigated: navigated.splice(0),
      conditions,
      allUnpriced: detailsOnlyCatalogue(core, details).map((r) => r.key),
      savingsUnpriced: detailsOnlyCatalogue(core, details, 'Savings').map((r) => r.key),
    };
  } finally {
    await renderer.act(async () => mounted.unmount());
  }
}
(async () => {
  const cases = [];
  for (const args of [
    ['unrestricted', false, false, false],
    ['matched', true, false, true],
    ['outside', true, false, false],
    ['unverified', true, true, false],
    ['missing-tier', true, false, true, { ...row, rate_index: undefined }],
  ])
    cases.push(await observe(...args));
  fs.writeFileSync(output, JSON.stringify(cases));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
