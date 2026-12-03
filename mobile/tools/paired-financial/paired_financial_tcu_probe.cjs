/* Run only in the unprivileged candidate worker. The independently stored expected JSON
 * and the protected receiver decide which observations match. This process emits data. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Module = require('node:module');
const [mobile, output] = process.argv.slice(2);
if (!path.isAbsolute(mobile) || !output) throw new Error('Expected candidate mobile path and output file');
const local = Module.createRequire(path.join(mobile, 'package.json'));
const ts = local('typescript');
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText, file);
// Metro normally resolves these bank logos and Expo provides the native cryptographic primitive.
require.extensions['.png'] = module => { module.exports = 0; };
const originalLoad = Module._load;
Module._load = function(request, parent, main) {
  if (request === 'expo-crypto') return {
    CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
    digestStringAsync: async (algorithm, text) => crypto.createHash(algorithm.replace('-', '').toLowerCase()).update(text).digest('hex'),
  };
  return originalLoad.call(this, request, parent, main);
};
const source = name => local('./src/' + name + '.ts');
const pricing = source('data/publicRateIntegration');
const savings = source('data/balanceScopeEvidence');
const saved = source('data/savedRates');
const selection = source('lib/calculationTarget');
const constraints = source('lib/selectedTargetConstraints');
const selectors = source('data/selectors');
const receipts = source('data/rateReceipt');
const { balanceScopeFacts } = source('lib/financialUiCopy');
const { normalizeUserRateScenario } = source('data/userRateScenarioModel');
const KEY = 'Traditional Credit Union|TCU004|TRANS_AND_SAVINGS_ACCOUNTS|S4 Family/Clan/Group Account';
const DAY = '2026-12-03', AS_OF = DAY + 'T00:00:00Z';
const legacy = { provider: 'Traditional Credit Union', product_key: KEY, product_id: 'TCU004',
  product_name: 'S4 Family/Clan/Group Account', rate_type: 'VARIABLE', rate_index: 2, rate: '0.0225',
  balance_min: '1000', balance_max: '0', ribbon_deposit_kind: 'base', account_class: 'standard' };
const cdr = { minimum: '1000', maximum: '0', minimumKind: 'inclusive', maximumKind: 'unknown',
  sourceSha256: '48ccf128791c5ce4b4db27d89e5f34f9bd9efc84a42db4553765d9e3aaea8f44',
  sourcePointer: '/data/depositRates/1/tiers/0', observedOn: DAY };
const retail = { minimum: '10000', maximum: null, minimumKind: 'inclusive', maximumKind: 'open', precision: 'cent',
  url: 'https://tcu.com.au/interest-fees-and-charges/', sha256: 'b'.repeat(64), page: 2, observedOn: DAY };
const conflicting = { schemaVersion: 1, status: 'conflict', minimumStatus: 'conflict', maximumStatus: 'unverified', cdr, retail };
const disputed = { ...legacy, balance_scope_evidence: conflicting };
// The following are controls, not assertions that the bank has amended its disclosure.
const agreed = { schemaVersion: 1, status: 'verified', minimumStatus: 'verified', maximumStatus: 'verified',
  cdr: { ...cdr, minimum: '10000', maximum: null, maximumKind: 'open', sourceSha256: 'c'.repeat(64) }, retail };
const converged = { ...legacy, balance_min: '10000', balance_max: undefined, balance_scope_evidence: agreed };
const unaffected = { ...legacy, product_key: 'Independent control account', product_id: 'other', rate_index: 1,
  balance_min: '1', balance_max: '50000', rate: '0.03' };
const known = new Map([[KEY,'S4'], [unaffected.product_key,'control']]);
const ids = rows => rows.map(r => [known.get(r.product_key) ?? r.product_key, r.rate_index ?? null]);
const scenario = normalizeUserRateScenario({ savings: { balance: '15000', currentRate: '1' } });
const unavailable = { status: 'unavailable', products: [], references: [], allLoaded: false, getProduct: () => undefined, getProgrammes: () => [] };
function core(rows) {
  const section = rates => ({ rates, ribbon: { counts: { rates: rates.length, products: rates.length, providers: 1 }, range: {}, providers: [] } });
  return { schema_version: 1, run_date: DAY, sections: { Savings: section(rows), TD: section([]), Mortgage: section([]) }, brands: {}, rba: [] };
}
function view(index) {
  const p = { productId: 's4', productKey: KEY, providerId: 'tcu', providerName: legacy.provider, name: legacy.product_name,
    section: 'Savings', status: 'current', aliases: [], programmeIds: ['s4-variable'], referenceIds: [], reasonCodes: [] };
  const programme = { schemaVersion: 1, programmeId: 's4-variable', productId: 's4', section: 'Savings', offerId: 's4-offer',
    conditions: [], components: [{ componentId: 'interest', role: 'payable', value: '0.0225', unit: 'fraction_per_annum',
      scopeId: 's4-offer', conditions: [], evidenceIds: ['independent'], source: { rawType: 'VARIABLE', rawValue: '0.0225', pointer: '/depositRates/1' } }],
    formula: { op: 'component', componentId: 'interest' }, evidenceIds:['independent'], reasonCodes:[],
    freshness: { state:'current', checkedAt:AS_OF, lastSuccessAt:AS_OF, reasonCodes:[] },
    sourceBindings: index == null ? [] : [{rateIndex:index,pointer:'/depositRates/1'}] };
  return { status: 'ready', allLoaded: true, products:[p], references: [], getProduct: key => key === KEY ? p : undefined,
    getProgrammes: id => id === 's4' ? [programme] : [] };
}
function tierCases() {
  const bounded = { ...agreed, cdr:{...agreed.cdr,minimum:'0',maximum:'1000',maximumKind:'exclusive'},
    retail:{...retail, minimum:'0', maximum:'999.99', maximumKind:'inclusive'} };
  const cases = {
    preField: legacy, conflict: disputed, agreed: converged, other: unaffected,
    otherOccurrence:{...legacy,rate_index:3}, changedPrice:{...legacy,rate:'0.025'},
    explicitZero:{...converged,balance_max:'0'}, missingDigest:{...converged,balance_scope_evidence:{...agreed,cdr:{...agreed.cdr,sourceSha256:null}}},
    missingRetail:{...converged,balance_scope_evidence:{...agreed,retail:undefined}},
    cents:{balance_scope_evidence:bounded}, wholeDollar:{balance_scope_evidence:{...bounded,retail:{...bounded.retail,maximum:'999',precision:'whole_dollar'}}},
  };
  return Object.fromEntries(Object.entries(cases).map(([name,row]) => [name,
    ['999.99','1000','9999.99','10000','15000'].map(n=>savings.sourcedBalanceMatch(row,n) ?? null)]));
}
const amount = {balance:'15000'};
function savedIds(rows) {
  const refs=rows.map(row => saved.makeSavedRateRef(row,'rate'));
  return ids(saved.resolveSavedRates(core(rows),refs,unavailable,()=>amount).map(s => s.row));
}
async function ranking(row) {
  const rows = [row,unaffected], report = {};
  for (const [name, args] of Object.entries({ unfiltered:{}, applied:amount })) {
    report[name] = ids(pricing.publicRecommendationRows(rows,unavailable,'Savings',args));
    report[name+'Async'] = ids(await pricing.publicRecommendationRowsCooperatively(rows,unavailable,'Savings',args,{ yieldControl: async () => {} }));
  }
  report.ranked = ids(pricing.resolvedPublicRankingRows(rows,unavailable,()=>amount).rows);
  report.comparison = ids(pricing.publicComparisonCore(core(rows),unavailable,()=>amount).sections.Savings.rates);
  report.saved = savedIds(rows);
  for (const [name,index] of [['bound',2],['unbound',null]]) {
    const v=view(index);
    report[name+'Synthetic'] = pricing.publicProductOfferRows(v.products[0],v,amount,()=>AS_OF,[row]).map(x=>x.public_offer_id);
    report[name+'Resolution'] = pricing.resolveProductPublicRate(v.products[0],v,amount,undefined,AS_OF,[row]).status;
  }
  return report;
}
function application(row) {
  const details = { [KEY]: { facts:[{ id:'observed-min',kind:'constraint',canonicalKey:'constraint.min_balance',criteriaVersion:1,
    valueType:'decimal', evidenceState:'observed', sourcePath:'/constraints/0', sourcePathBasis:'raw-cdr',value:'1000',unit:'AUD'}] } };
  const filters={...selectors.EMPTY_FILTERS, factCriteria:[{ canonicalKey:'constraint.min_balance',operator:'exists'}]};
  const estimate=selection.selectedDepositCalculation(row,'Savings',scenario);
  const receipt=receipts.buildRateReceipt({row,section:'Savings',evidenceDate:DAY});
  const brief=receipts.buildNegotiationBrief({receipt,scenario,sectionRows:[row,unaffected]});
  const comparisonReceipt=receipts.buildRateReceipt({row:unaffected,section:'Savings',evidenceDate:DAY});
  const cohort=receipts.buildNegotiationBrief({receipt:comparisonReceipt,scenario,sectionRows:[row,unaffected]});
  return {
    scopeFacts:balanceScopeFacts(row), criteria:ids(selectors.filterRows([row],filters,details,null,'Savings')),
    selectedConstraint:constraints.selectedTargetConstraint(row,'Savings',scenario).status, calculationStatus:estimate.status,
    calculationDifferenceCents:estimate.difference == null ? null : Math.round(estimate.difference*100),
    receiptFacts:receipt.tier.filter(f=>['CDR balance','Listed balance','Bank brochure balance','Balance scope'].includes(f.label)),
    advertised:receipt.advertisedRate, illustrationAnnualCents:brief.illustration == null ? null : Math.round(brief.illustration.annualDifference*100),
    comparableIds:cohort.comparables.map(c=>[known.get(c.productKey),c.rateIndex]),
  };
}
(async()=>{
  const data = { endpointCases:tierCases(), ranking:{}, application:{} };
  for(const [kind,row] of Object.entries({legacy,disputed,converged})) {
    data.ranking[kind]=await ranking(row);
    data.application[kind]=application(row);
  }
  fs.writeFileSync(output,JSON.stringify(data,null,2)+'\n',{flag:'wx'});
})().catch(err=>{console.error(err);process.exitCode=1;});
