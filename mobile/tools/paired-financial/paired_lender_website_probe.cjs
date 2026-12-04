/** Candidate-side observation only. Protected measurement compares the typed output. */
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const [root, output, inputPath] = process.argv.slice(2);
if (!path.isAbsolute(root) || !output) throw new Error('Expected absolute candidate mobile path and output filename');
const local = Module.createRequire(path.join(root, 'package.json'));
const ts = local('typescript');
require.extensions['.ts'] = (m, file) => {
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true},
  }).outputText;
  m._compile(code, file);
};
require.extensions['.png'] = m => { m.exports = 0; };
const original = Module._load;
Module._load = function(name, owner, main) {
  if (name === 'react-native') return {Platform: {OS: 'android', select: x => x.android ?? x.default}};
  if (name.startsWith('expo-') || name === 'expo' || name.startsWith('@react-native-async-storage/')) return {};
  return original.call(this, name, owner, main);
};
const load = name => local('./src/' + name + '.ts');
const {productWebsiteTarget, lenderPageLookup} = load('lib/productPageUrl');
const {rowsForSearchSubscription, makeSearchSubscription} = load('data/subscriptions');
const {captureFilteredSearchSnapshot} = load('data/filteredSearchSnapshot');
const {resolveRatesIntent} = load('lib/ratesIntent');
const {DEFAULT_PREFS} = load('data/storeTypes');
const {EMPTY_FILTERS} = load('data/selectors');
const {EMPTY_PROFILE} = load('data/profile');
const {selectMandatoryEligibility} = load('data/mandatoryEligibility');
const {installMandatoryEligibility} = load('data/eligibilityGate');

const bank = 'https://www.westpac.com.au/';
const support = 'https://www.apra.gov.au/financial-claims-scheme';
const products = {
  homepage: {links: {overview: bank}},
  supporting: {links: {overview: bank, terms: bank + 'accounts/conditions'}},
  fallback: {links: {overview: support}},
  supplementary: {links: {overview: support}},
  feed: {links: {overview: bank + 'cdr/products'}},
  private: {links: {overview: bank + '?token=private'}},
  document: {links: {fees: bank + 'products/terms.pdf'}},
  missing: {},
};
const source = key => key === 'fallback' ? bank + 'rates' : null;
const allowed = lenderPageLookup(products, source);
const targets = Object.fromEntries(Object.entries(products).map(([key, d]) =>
  [key, {included: allowed(key), destination: productWebsiteTarget(d.links, source(key))}]));
const day = '2026-12-03';
const sections = Object.fromEntries(['Mortgage','Savings','TD'].map(section =>
  [section,{rates:Object.keys(products).map((key, index) => ({
    product_key:key,product_name:key,provider:'Bank',rate_index:index + 1,rate:'0.055',
    account_class:'standard', loan_purpose:'OWNER_OCCUPIED', ribbon_repayment_type:'PRINCIPAL_AND_INTEREST',
  }))}]));
const core = {run_date:day,sections};
const details = {schema_version:1,run_date:day,products};
const manifest = {run_date:day,files:{core:{sha256:'a'.repeat(64)},details:{sha256:'b'.repeat(64)}}};
installMandatoryEligibility(selectMandatoryEligibility(core,EMPTY_PROFILE,products));
const observations = [];
for (const section of Object.keys(sections)) {
  for (const mode of ['legacy','off','on']) {
    const filters = {...EMPTY_FILTERS,includeNonStandard:true};
    if (mode !== 'legacy') filters.lenderWebsiteOnly = mode === 'on';
    const request = {section,path:[],hierarchyScoped:false,query:'',filters,sort:'rate',mortgageMetric:'headline',depositMetric:'base',deepSearch:false};
    const alert = makeSearchSubscription(request);
    const keys = rows => rows.map(row => row.product_key).sort();
    observations.push({section,mode,
      alert: keys(rowsForSearchSubscription(core,alert,products,null,source)),
      reopened: resolveRatesIntent({sub:alert.id},section,[alert]).patch.filters.lenderWebsiteOnly,
      exported:keys(captureFilteredSearchSnapshot({core,manifest,details,profile:EMPTY_PROFILE,request,sourceUrl:source}).rows),
    });
  }
}
const inputs = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const included = lenderPageLookup(inputs.products, key => inputs.public[key]);
const crypto = require('node:crypto');
function describe(rows) {
  return {rates:rows.length, products:new Set(rows.map(([key]) => key)).size,
    sha256:crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex')};
}
const population = {edition:inputs.edition,sections:Object.fromEntries(
  Object.entries(inputs.sections).map(([section, all]) => [
    section,{on:describe(all.filter(([key]) => included(key))),off:describe(all)}
  ]))};
fs.writeFileSync(output,JSON.stringify({defaultOn:DEFAULT_PREFS.lenderWebsiteOnly,targets,observations,population},null,2));
