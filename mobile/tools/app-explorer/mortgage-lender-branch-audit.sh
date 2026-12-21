#!/usr/bin/env bash
set -euo pipefail
tool=mobile/tools/app-explorer
run_one() {
  local name=$1 apk=$2
  adb uninstall com.eyex.australianrates >/dev/null 2>&1 || true
  adb install "$apk"
  node "$tool/driver.mjs" --mode script --script "$tool/scripts/mortgage-lender-branch-audit.json" --fresh --out "$RUNNER_TEMP/$name"
}
run_one baseline "$RUNNER_TEMP/baseline.apk"
run_one candidate mobile/android/app/build/outputs/apk/release/app-release.apk
node --input-type=module - "$RUNNER_TEMP" >>"$GITHUB_STEP_SUMMARY" <<'JS'
import fs from 'node:fs';
const results=['baseline','candidate'].map(label=>{
 const r=JSON.parse(fs.readFileSync(process.argv[2]+'/'+label+'/report.json','utf8'));
 const step=r.steps.filter(s=>/open mortgage filter draft$|open lenders to its first usable search$/.test(s.name));
 const day=r.steps.flatMap(s=>s.visible??[]).find(x=>typeof x==='string'&&x.includes('Observed:'));
 if(r.driverErrors || step.length!==2 || step.some(s=>!s.alive||s.error||s.firstContentMs==null)) throw new Error(label+' did not yield both native observations');
 return {label,day,step};
});
console.log('Capture upper bounds, not exact tap-to-ready latency. One run per build.');
for(const r of results) for(const s of r.step) console.log('- '+r.label+' '+s.name+': first capture '+s.firstContentMs+' ms; native stage '+(s.mortgageFilterNativeStage??'n/a'));
if(!results[0].day||results[0].day!==results[1].day) throw new Error('Equivalent live data date not proved');
JS