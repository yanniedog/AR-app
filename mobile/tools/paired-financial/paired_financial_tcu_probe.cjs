/* Run only in the unprivileged candidate worker. The independently stored expected JSON
 * and the protected receiver decide which observations match. This process emits data. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const Module = require('node:module');
const [mobile, output] = process.argv.slice(2);
if (!path.isAbsolute(mobile) || !output) throw new Error('Expected candidate mobile path and output file');
// Metro defines __DEV__ for app sources; Node createRequire does not.
if (typeof globalThis.__DEV__ === 'undefined') globalThis.__DEV__ = false;
const local = Module.createRequire(path.join(mobile, 'package.json'));
const ts = local('typescript');
const appRoot = mobile.endsWith(path.sep) ? mobile : mobile + path.sep;
const appTypeScript = file => file.startsWith(appRoot) &&
  !file.slice(appRoot.length).split(path.sep).includes('node_modules');
// Only transpile the candidate app tree. expo-modules-core publishes .ts entry
// points that must not run through this Node host.
require.extensions['.ts'] = (module, file) => {
  if (!appTypeScript(file)) {
    throw Object.assign(new Error(`Refusing vendor TypeScript under Node: ${file}`), { code: 'MODULE_NOT_FOUND' });
  }
  module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText, file);
};
// Metro normally resolves these bank logos and Expo provides the native cryptographic primitive.
require.extensions['.png'] = module => { module.exports = 0; };
const secureStore = new Map();
const noopSubscription = { remove() {} };
const ExpoNative = {
  EventEmitter: class EventEmitter {
    addListener() { return noopSubscription; }
    removeListener() {}
    removeAllListeners() {}
    emit() {}
  },
  NativeModule: class NativeModule {},
  SharedObject: class SharedObject {},
  SharedRef: class SharedRef {},
  requireNativeModule: () => ({}),
  requireOptionalNativeModule: () => null,
};
const expoStub = new Proxy({ __esModule: true, default: {} }, {
  get(target, prop) {
    if (prop in target) return target[prop];
    if (prop === 'then') return undefined;
    if (typeof prop === 'string' && /^[A-Z]/.test(prop)) return class {};
    return () => null;
  },
});
const originalLoad = Module._load;
Module._load = function(request, parent, main) {
  if (request === 'expo-crypto') return {
    CryptoDigestAlgorithm: { SHA256: 'SHA-256' },
    digestStringAsync: async (algorithm, text) => crypto.createHash(algorithm.replace('-', '').toLowerCase()).update(text).digest('hex'),
  };
  // expo-secure-store ships ESM with extensionless relative imports; Node's
  // createRequire path cannot load ExpoSecureStore.js. Keep an in-memory stand-in
  // so reference sources that transitively import SecureStore still probe.
  if (request === 'expo-secure-store') return {
    AFTER_FIRST_UNLOCK: 'afterFirstUnlock',
    WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'whenUnlockedThisDeviceOnly',
    getItemAsync: async key => secureStore.get(key) ?? null,
    setItemAsync: async (key, value) => { secureStore.set(key, value); },
    deleteItemAsync: async key => { secureStore.delete(key); },
  };
  if (request === 'expo-modules-core' || request.startsWith('expo-modules-core/')) return ExpoNative;
  // Other Expo packages publish TypeScript/native entry points that this Node
  // probe must not execute while rendering candidate screens.
  if (request === 'expo' || request.startsWith('expo/') ||
      /^expo-[a-z0-9-]+(\/|$)/.test(request) || /^@expo\//.test(request)) {
    return expoStub;
  }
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
require('./paired_financial_tcu_probe_clock.cjs').installFixtureClock(AS_OF);
const legacy = { provider: 'Traditional Credit Union', product_key: KEY, product_id: 'TCU004',
  product_name: 'S4 Family/Clan/Group Account', rate_type: 'VARIABLE', rate_index: 2, rate: '0.0225',
  balance_min: '1000', balance_max: '0', ribbon_deposit_kind: 'base', account_class: 'standard' };
const cdr = { minimum: '1000', maximum: '0', minimumKind: 'inclusive', maximumKind: 'unknown',
  sourceSha256: '48ccf128791c5ce4b4db27d89e5f34f9bd9efc84a42db4553765d9e3aaea8f44',
  sourcePointer: '/data/depositRates/1/tiers/0', observedOn: DAY };
const retail = { minimum: '10000', maximum: null, minimumKind: 'inclusive', maximumKind: 'open', precision: 'cent',
  url: 'https://tcu.com.au/wp-content/uploads/2025/10/Savings-and-Investment-accounts-IFC-v26-011125.pdf', sha256: '9b8019b09b8ef50ea46a4057b28b0430dfc73346b38053e4546eaff4197dd5e2', page: 2, observedOn: DAY };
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
async function offlineHook() {
  const { useResolvedPublicRankingRows } = source('hooks/useResolvedPublicRankingRows');
  const React = local('react'), renderer = local('react-test-renderer');
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const stages = {};
  let mounted, current;
  function Scope({ rows, balance }) {
    const value = useResolvedPublicRankingRows({sourceRows:rows, section:'Savings', catalogue:unavailable,
      sectionScenario:balance, rowScenario:()=>balance, revision:1, focused:true, resolutionContextKey:JSON.stringify(balance)});
    current = { ready:value.ready, candidates:ids(value.candidates), rows:ids(value.resolution.rows) };
    return null;
  }
  const restrictedRows=[disputed,unaffected], agreeingRows=[converged,unaffected];
  for (const [label,rows,input] of [['catalogue',restrictedRows,{}],['restricted',restrictedRows,amount],
    ['cleared',restrictedRows,{}],['corrected',agreeingRows,amount]]) {
    await renderer.act(async () => {
      const element=React.createElement(Scope,{rows,balance:input});
      if (mounted) mounted.update(element); else mounted=renderer.create(element);
    });
    stages[label]=current;
  }
  await renderer.act(async()=>mounted.unmount());
  return stages;
}
function searchFacts(row) {
  const { searchReportTables }=source('lib/searchReportTables');
  const sheet=searchReportTables({ publicationDate:DAY, publicationRevision:1, generatedAt:AS_OF, australianDate:DAY,
    products:[{rank:1,productKey:KEY}],rows:[row],coverage:[],mandatoryRequirements:source('data/profile').EMPTY_PROFILE,
    request:{ query:'',sort:'bank',section:'Savings',path:[],filters:selectors.EMPTY_FILTERS } })
    .find(sheet=>sheet.name==='Rates and Tiers');
  return sheet.rows.filter(cells=>['Listed balance','CDR balance','Bank brochure balance','Balance scope','Minimum balance','Maximum balance'].includes(cells[3]))
    .map(cells=>({label:cells[3],state:cells[4],value:cells[5]}));
}
function discovery(row) {
  const { eligiblePublicProductKeys,isPublicProductEligible }=source('data/publicProductEligibility');
  const { installMandatoryEligibility }=source('data/eligibilityGate');
  const { EMPTY_PROFILE }=source('data/profile');
  const result={},v=view(2);
  try {
    for (const [label,active,loading] of [['fullCatalogue',false,false],['requirements',true,false],['pending',true,true]]) {
      installMandatoryEligibility({active,loading,rows:new WeakSet([row]),productKeys:new Set([KEY]),profile:EMPTY_PROFILE});
      result[label]={ keys:[...eligiblePublicProductKeys(v,'Savings',amount,[row])].map(k=>known.get(k)),
        direct:isPublicProductEligible(v,v.products[0],amount,[row]) };
    }
  } finally { installMandatoryEligibility({active:false,rows:new WeakSet(),productKeys:new Set()}); }
  return result;
}
function additionalPresentation(row) {
  const { compactProductFacet }=source('components/product/compactProductRow');
  const { productSaveIdentity }=source('lib/productSaveIdentity');
  const facet=compactProductFacet(row,'Savings',{facts:[]});
  const alternate={...row,product_key:'Same-named peer',product_id:'peer',rate_index:1,
    balance_scope_evidence:undefined,balance_min:'1000000',balance_max:'2000000'};
  const identity=productSaveIdentity(row,'Savings','advertised',{core:core([row,alternate])});
  return { facet, identity };
}
async function alertSnapshots(row) {
  const history=source('data/selectedRateChange');
  const { bindVerifiedDetails }=source('data/detailsIdentity');
  // Deliberately synthetic rate-condition wording. Only the disputed balance is varied.
  const hash=value=>crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
  const ptr='/data/depositRates/1/additionalInfo', raw=hash('controlled historic wording');
  const record={schemaVersion:1,sourceSha256:raw,entries:[{id:hash([raw,ptr]),rateFamily:'deposit',rateIndex:2,
    rateSourcePointer:'/data/depositRates/1',sourcePointer:ptr,text:'Synthetic eligibility fixture'}]};
  const payload=core([row]), details={run_date:DAY,products:{[KEY]:{rateConditions:record}}};
  const coreSha=hash(payload), detailsSha=hash(details), sourceId='revision:1:'+coreSha+':'+detailsSha;
  const context={core:payload,coreIntegrity:{core:payload,coreSha256:coreSha,runDate:DAY},
    manifest:{run_date:DAY,files:{core:{sha256:coreSha},details:{sha256:detailsSha}}},
    details:bindVerifiedDetails(details,detailsSha)};
  const sync=history.buildSelectedRateEdition(context,sourceId);
  const asyncResult=await history.buildSelectedRateEditionCooperatively(context,sourceId,{shouldContinue:()=>true,yieldControl:async()=>{}});
  const observations=edition=>Object.entries(edition.offers).map(([id,observation])=>({productKey:JSON.parse(id)[1],advertisedRate:observation.rate}));
  return {sync:observations(sync),cooperative:observations(asyncResult)};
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
    presentation:additionalPresentation(row), searchFacts:searchFacts(row), discovery:discovery(row), scopeFacts:balanceScopeFacts(row), criteria:ids(selectors.filterRows([row],filters,details,null,'Savings')),
    selectedConstraint:constraints.selectedTargetConstraint(row,'Savings',scenario).status, calculationStatus:estimate.status,
    calculationDifferenceCents:estimate.difference == null ? null : Math.round(estimate.difference*100),
    receiptFacts:receipt.tier.filter(f=>['CDR balance','Listed balance','Bank brochure balance','Balance scope'].includes(f.label)),
    advertised:receipt.advertisedRate, illustrationAnnualCents:brief.illustration == null ? null : Math.round(brief.illustration.annualDifference*100),
    comparableIds:cohort.comparables.map(c=>[known.get(c.productKey),c.rateIndex]),
  };
}
(async()=>{
  const data = { endpointCases:tierCases(), offlineHook:await offlineHook(), ranking:{}, application:{} };
  for(const [kind,row] of Object.entries({legacy,disputed,converged})) {
    data.ranking[kind]=await ranking(row);
    data.application[kind]=application(row);
    data.application[kind].alertSnapshots=await alertSnapshots(row);
  }
  data.rendered=await require("./paired_financial_tcu_render.cjs")({mobile,local,source,core,view,unavailable,scenario,rows:{legacy,disputed,converged},control:unaffected,key:KEY,day:DAY});
  fs.writeFileSync(output,JSON.stringify(data,null,2)+'\n',{flag:'wx'});
})().catch(err=>{console.error(err);process.exitCode=1;});
