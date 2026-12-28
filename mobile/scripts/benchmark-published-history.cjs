// Shared genuine benchmark entrypoint: one exact retained public publication,
// no fabricated data or default empty current core. Optional existing actual
// bytes allow a no-network replay of the same source.
'use strict';
const fs=require('node:fs');const path=require('node:path');const os=require('node:os');const {createHash}=require('node:crypto');const {execFileSync}=require('node:child_process');
const name='core-2026-12-28-fbb0d3b2451e.json.gz';const sha='fbb0d3b2451e11131d86763d0c1a9164d2f43bc997c72b8542e0b087f19adad0';const expectedBytes=804742;
const url='https://ar-app-data.jkokavec.workers.dev/v1/release/app-payload-2026-12-28-r000001/'+name;
function verify(file){const info=fs.statSync(file);if(!info.isFile()||info.size!==expectedBytes||createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==sha)throw Error('Exact actual published core size/hash mismatch');}
const args=process.argv.slice(2);if(args.length&&!(args.length===2&&args[0]==='--core'))throw Error('Expected --core <existing exact actual file> or no arguments');
let dir,file;
try {
  if(args.length)file=path.resolve(args[1]);
  else {
    dir=fs.mkdtempSync(path.join(os.tmpdir(),'ar-genuine-history-'));file=path.join(dir,name);
    const status=execFileSync('curl',['--fail','--silent','--show-error','--proto','=https','--connect-timeout','12','--max-time','60','--max-filesize',String(expectedBytes),'--write-out','%{http_code} %{num_redirects}','--output',file,'--',url],{encoding:'utf8',timeout:65000,maxBuffer:64*1024}).trim();
    if(status!=='200 0')throw Error('Actual public reader rejected or redirected');
  }
  verify(file);
  const script=path.join(__dirname,'benchmark-history-preparation.cjs');
  for(const mode of [[],['--portable']]){execFileSync(process.execPath,[script,'--core',file,'--core-sha',sha,...mode],{stdio:'inherit',timeout:125000});verify(file);}
} finally {
  if(dir){if(fs.existsSync(file))fs.unlinkSync(file);fs.rmdirSync(dir);}
}
