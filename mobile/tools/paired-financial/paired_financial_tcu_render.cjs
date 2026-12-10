/* Render actual candidate components on a controlled React host. Inputs are injected at
 * the navigation and store boundary. Financial selectors, eligibility and formatting
 * remain the candidate's, and output is compared by the protected receiver. */
const path = require('node:path');
const Module = require('node:module');

module.exports = async function renderCases({mobile,local,source,core,view,unavailable,scenario,rows,control,key,day}) {
  const React=local('react'), renderer=local('react-test-renderer'), ts=local('typescript');
  const appRoot=mobile.endsWith(path.sep)?mobile:mobile+path.sep;
  require.extensions['.tsx']=(m,file)=>{
    if (!file.startsWith(appRoot) || file.slice(appRoot.length).split(path.sep).includes('node_modules')) {
      throw Object.assign(new Error(`Refusing vendor TSX under Node: ${file}`), { code: 'MODULE_NOT_FOUND' });
    }
    m._compile(ts.transpileModule(require('node:fs').readFileSync(file,'utf8'),{
      compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
    }).outputText,file);
  };
  const realLoad=Module._load, realDate=Date, instant=Date.parse(day+'T00:00:00Z');
  class FixtureDate extends realDate {
    constructor(...args){super(...(args.length?args:[instant]));}
    static now(){return instant;}
  }
  const nothing=()=>undefined, theme={colors:{},ledger:{},radius:{},spacing:n=>n*4};
  const state={prefs:{profileFilters:source('data/profile').EMPTY_PROFILE,mortgageRateMetric:'headline',depositRankMetric:'max'},
    isRateSaved:()=>false,toggleSavedRate:nothing,ensureDetails:async()=>{},manifest:null,details:{products:{}},coreIntegrity:null};
  let catalogue,selectedScenario,routeParams;
  const navigated=[], copied=[], shared=[];
  const hosts=names=>Object.fromEntries(names.split(' ').map(n=>[n,n]));
  const models={
    'src/theme/ThemeProvider':{useTheme:()=>theme},
    'src/data/store':{useStore:select=>select(state)},
    'src/data/publicRateCatalogue':{usePublicRateCatalogue:()=>catalogue},
    'src/hooks/useUserRateScenario':{useUserRateScenario:()=>({scenario:selectedScenario,storageStatus:'ready'})},
    'src/hooks/useSuitabilityRevision':{useSuitabilityRevision:()=>0},
    'src/hooks/usePerformanceAuditReadiness':{usePerformanceAuditSurface:nothing},
    'src/hooks/useAuditExternalLinks':{useAuditExternalLinks:nothing},
    'src/components/ExternalLinkConfirmation':{useTrustedExternalUrl:()=>({requestExternalUrl:nothing})},
    'src/components/product/ProductDetailParts':hosts('SectionTitle'),
    'src/hooks/useLogoReadiness':{useLogoReadiness:()=>({ready:true})},
    'src/lib/nav':{openProduct:k=>navigated.push(k),openBank:nothing},
    'src/components/ui':{...hosts('AppText Button Card Badge Disclosure Divider Row'),androidRipple:nothing},
    'src/components/WordBubble':{useWordBubble:()=>({anchorRef:{current:null},show:nothing,dismiss:nothing,overlay:null})},
    'src/components/icons/AppIcon':{__esModule:true,default:'Icon'},
    'src/components/product/ProductRateChangeLine':{ProductRateChangeLine:'ProductRateChangeLine',useProductRateChangeSummary:()=>null,productRateChangeText:()=>null},
    'src/components/product/ComparisonDisclosures':{...hosts('ComparisonDisclosures PersonalCostComparisonDisclosure'),publishedItemCount:()=>"0"},
    'src/components/feedback':hosts('EmptyState ScreenSkeleton'),
    'src/components/scenario/PublicCostComparison':hosts('PublicCostComparison'),
    'src/components/product/RateConditionsDisclosure':hosts('SelectedRateConditions RateConditionsDisclosure'),
  };
  for (const name of ['Screen','BankAvatar','PressFeedback','IconAction','RateFreshnessSymbol']) models['src/components/'+name]=hosts(name);
  models['src/components/Screen'].ScreenScrollView='ScreenScrollView';
  for (const name of ['CanonicalTermsComparison','ProductEvidenceCriteriaComparison','ComparableProductFacts','FixedDepositComparison','MortgageComparison','PortfolioComparison']) models['src/components/product/'+name]=hosts(name);
  const native={...hosts('View ScrollView Pressable Text'),Share:{share:async payload=>shared.push(payload)},useWindowDimensions:()=>({width:360,height:800,fontScale:1}),StyleSheet:{create:x=>x,hairlineWidth:1},Platform:{OS:'android'}};
  Module._load=function(request,parent,main){
    if(request==='react-native') return native;
    if(request==='expo-clipboard') return {setStringAsync:async text=>copied.push(text)};
    if(request==='@react-navigation/native') return {useIsFocused:()=>true};
    if(request==='expo-constants') return {expoConfig:{extra:{}}};
    if(request==='expo-router') return {Stack:{Screen:'StackScreen'},router:{back:nothing,push:nothing},useLocalSearchParams:()=>routeParams};
    if(request.startsWith('.') && parent?.filename){
      const resolved=path.relative(mobile,path.resolve(path.dirname(parent.filename),request)).split(path.sep).join('/');
      if(models[resolved])return models[resolved];
    }
    return realLoad.call(this,request,parent,main);
  };
  let mounted;
  async function capture(component,props,read){
    await renderer.act(async()=>{mounted=renderer.create(React.createElement(component,props));});
    try{return read(mounted.root);}
    finally{await renderer.act(async()=>mounted.unmount()); mounted=null;}
  }
  try {
    global.Date=FixtureDate;
    const {PublicProductDiscovery}=local('./src/components/scenario/PublicPricingCoverage.tsx');
    const {PublicRateEvidence}=local('./src/components/scenario/PublicRateEvidence.tsx');
    const {ProductCard}=local('./src/components/ProductCard.tsx');
    const Compare=local('./app/compare.tsx').default;
    const Receipt=local('./app/rate-receipt.tsx').default;
    const {installMandatoryEligibility}=source('data/eligibilityGate');
    const freshScenario=source('data/userRateScenarioModel').normalizeUserRateScenario(undefined);
    const result={};
    for (const [caseName,row] of Object.entries(rows)){
      const resultCase={};
      state.core=core([row,control]); catalogue={...view(2),coverage:[],evidence:[],loadProduct:async()=>{},loadAll:async()=>{}};
      selectedScenario=scenario; navigated.length=0;
      installMandatoryEligibility({active:true,rows:new WeakSet([row]),productKeys:new Set([key]),profile:state.prefs.profileFilters});
      resultCase.discovery=await capture(PublicProductDiscovery,{section:'Savings',rateScenario:{balance:'15000'}},root=>{
        const buttons=root.findAllByType('Button');
        buttons.forEach(b=>b.props.onPress());
        return {titles:buttons.map(b=>b.props.title),opened:[...navigated]};
      });
      resultCase.pricing=await capture(PublicRateEvidence,{productKey:key,programmeId:'s4-variable',scenario:{balance:'15000'}},
        root=>root.findAllByType('Disclosure').map(d=>d.props.title));
      installMandatoryEligibility({active:false,rows:new WeakSet(),productKeys:new Set()});
      catalogue=unavailable; selectedScenario=freshScenario; routeParams={keys:JSON.stringify(['2#'+key,'1#'+control.product_key])};
      resultCase.card=await capture(ProductCard,{row,section:'Savings',onPress:nothing},root=>
        root.findAllByType('PressFeedback').filter(e=>e.props.testID==='rate-card-Savings').map(e=>e.props.accessibilityLabel));
      resultCase.compare=await capture(Compare,{},root=>{
        const labels=['Balance','CDR balance','Listed balance','Bank brochure balance','Balance scope'];
        return root.findAllByType('AppText').filter(n=>labels.includes(n.props.children)).map(n=>[n.props.children,
          n.parent.findAllByType('AppText').map(cell=>cell.props.children).filter(x=>typeof x==='string'&&!labels.includes(x))]);
      });
      selectedScenario=scenario;
      routeParams={key,ri:String(row.rate_index)};
      copied.length=0; shared.length=0;
      resultCase.summaryActions=await capture(Receipt,{},root=>{
        for(const title of ['Copy','Share']){
          const actions=root.findAllByType('Button').filter(button=>button.props.title===title);
          if(actions.length!==1 || actions[0].props.disabled) throw new Error('Unavailable receipt action: '+title);
          actions[0].props.onPress();
        }
        return {copied:[...copied],shared:[...shared]};
      });
      result[caseName]=resultCase;
    }
    return result;
  } finally {Module._load=realLoad;global.Date=realDate;}
};
