"""Dormant read-only native app observation; no fake server or cache seeding.

Use only a disposable genuine userdebug emulator with exact installed APK.
Ordinary application actions and authorized original public data acquisition are
external; this observer never calls an API, changes app/device state or runs CI.
"""
from pathlib import Path
import argparse, hashlib, json, os, re, subprocess, sys, datetime, selectors, signal, shutil, shlex, time
PACKAGE = 'com.eyex.australianrates'
CACHE = '/data/user/0/'+PACKAGE+'/files/payload'
REPO = 'yanniedog/AR-local'
SHA = re.compile(r'[a-f0-9]{64}')
def need(x,msg):
    if not x: raise ValueError(msg)
def digest(x): return hashlib.sha256(x).hexdigest()
# Fixed executable families; no caller-supplied executable or host shell.
# Bound both pipes during the actual read, not only after allocation.
def sdk_adb():
    # The existing official SDK setup provides the platform-tools binary.
    root=Path(os.environ['ANDROID_HOME']).resolve(strict=True)
    adb=(root/'platform-tools'/'adb').resolve(strict=True)
    need(adb.parent==root/'platform-tools' and adb.name=='adb' and adb.is_file()
         and os.access(adb,os.X_OK) and adb==Path(shutil.which('adb')).resolve(strict=True),'official SDK ADB identity')
    return adb

def bounded_run(kind, args, *, timeout, max_stdout, max_stderr=4096):
    need(kind in ('adb','git','node','python') and 0 < max_stdout <= 128*1024*1024
         and 0 < max_stderr <= 128*1024 and 0 < timeout <= 240, 'command bound')
    argv = [str(sdk_adb()) if kind == 'adb' else sys.executable if kind == 'python' else kind, *[str(x) for x in args]]
    need(kind != 'adb' or (len(argv) >= 4 and argv[1] == '-s' and re.fullmatch(r'emulator-[0-9]+', argv[2])), 'ADB command scope')
    p = subprocess.Popen(argv, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                         shell=False, start_new_session=True, bufsize=0)
    deadline = time.monotonic()+timeout
    out, err = bytearray(), bytearray()
    try:
        with selectors.DefaultSelector() as sel:
            sel.register(p.stdout, selectors.EVENT_READ, (out,max_stdout))
            sel.register(p.stderr, selectors.EVENT_READ, (err,max_stderr))
            while sel.get_map():
                remaining=deadline-time.monotonic()
                if remaining<=0:raise subprocess.TimeoutExpired(argv,timeout)
                for key,_ in sel.select(remaining):
                    buf,cap=key.data
                    chunk=os.read(key.fd,min(65536,cap-len(buf)+1))
                    if not chunk:sel.unregister(key.fileobj);continue
                    buf.extend(chunk);need(len(buf)<=cap,'command output exceeds bound')
        remaining=deadline-time.monotonic()
        if remaining<=0:raise subprocess.TimeoutExpired(argv,timeout)
        return bytes(out),bytes(err),p.wait(timeout=remaining)
    except BaseException:
        # The child is started in its own session and not reaped before this cleanup.
        try:os.killpg(p.pid,signal.SIGKILL)
        except ProcessLookupError:pass
        p.wait(timeout=5)
        raise
    finally:
        p.stdout.close();p.stderr.close()
def raw(path,limit):
    p=Path(path); need(p.is_file() and not p.is_symlink() and p.stat().st_size<=limit,'input size/custody')
    return p.read_bytes()
def sha(v): need(isinstance(v,str) and SHA.fullmatch(v),'SHA shape'); return v
def args():
    p=argparse.ArgumentParser();p.add_argument('--adb',required=True,type=Path)
    p.add_argument('--serial',required=True);p.add_argument('--apk-sha256',required=True)
    p.add_argument('--apk-source-commit',required=True)
    p.add_argument('--phase',choices=('cold','old','new','restart'),required=True)
    p.add_argument('--manifest',type=Path);p.add_argument('--index',type=Path)
    p.add_argument('--core',type=Path);p.add_argument('--details',type=Path)
    p.add_argument('--manifest-sha256');p.add_argument('--index-sha256')
    p.add_argument('--previous-receipt',type=Path);p.add_argument('--previous-sha256')
    p.add_argument('--receipt',required=True,type=Path);return p.parse_args()
def main(a, *, emit=True):
    need(re.fullmatch(r'emulator-[0-9]+',a.serial) and a.adb.is_file() and a.adb.is_absolute() and a.adb.name=='adb'
         and a.adb.resolve(strict=True)==sdk_adb(),'literal emulator/adb scope')
    need(re.fullmatch(r'[a-f0-9]{40}',a.apk_source_commit),'APK source commit required')
    need(not a.receipt.exists(),'receipt must be fresh'); sha(a.apk_sha256)
    # Direct invocation retains the previous observer-wide 180s bound.
    deadline=time.monotonic()+180
    def adb_read(args,limit):
        remaining=deadline-time.monotonic()
        need(remaining>0,'observer deadline')
        return bounded_run('adb',args,timeout=min(20,remaining),max_stdout=limit)
    # Read-only calls; no adb root, no shell redirection, no emulator/AVD creation.
    def shell(*cmd,limit=128*1024,allow=False):
        need(cmd and cmd[0] in ('stat','sha256sum','getprop','id','pm','pidof','ls','test','dumpsys','du'),'read-only shell scope')
        out,err,rc=adb_read(('-s',a.serial,'shell',shlex.join(cmd)),limit)
        need(allow or rc==0,'ADB read failed')
        return out.decode('utf-8','strict').strip(),rc
    def read_file(p,cap):
        size,_=shell('stat','-c','%s',p);need(size.isdigit() and 0<int(size)<=cap,'device file size')
        out,err,rc=adb_read(('-s',a.serial,'exec-out','cat',p),int(size))
        need(rc==0 and not err and len(out)==int(size) and shell('stat','-c','%s',p)[0]==size,'device bounded file read')
        return out
    def file_hash(p):
        s,_=shell('sha256sum',p); x=s.split()[0]; return sha(x)
    need(shell('getprop','ro.kernel.qemu')[0]=='1' and shell('id','-u')[0]=='0','disposable already-rooted emulator required')
    need(shell('getprop','sys.boot_completed')[0]=='1','boot incomplete')
    apk,_=shell('pm','path',PACKAGE);need(apk.count('\n')==0 and apk.startswith('package:') and re.fullmatch(r'/[A-Za-z0-9_./=+~-]+\.apk',apk[8:]),'single exact APK required')
    need(file_hash(apk[8:])==a.apk_sha256,'APK bytes differ')
    pid,_=shell('pidof','-s',PACKAGE,allow=True)
    result={'status':'HOLD_NOT_FULL_NATIVE_GATE','phase':a.phase,'utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'apk_sha256':a.apk_sha256,'apk_source_commit':a.apk_source_commit,'serial':a.serial,'pid':pid or None}
    previous=None
    if a.phase!='cold':
        need(all((a.previous_receipt,a.previous_sha256,a.manifest,a.index,a.core,a.details,a.manifest_sha256,a.index_sha256)),'exact actual originals and preceding receipt required')
        pr=raw(a.previous_receipt,128*1024);need(digest(pr)==sha(a.previous_sha256),'prior receipt pin')
        previous=json.loads(pr);need(previous['status']=='OBSERVED_NATIVE_PHASE_ONLY' and previous['apk_sha256']==a.apk_sha256 and previous['apk_source_commit']==a.apk_source_commit and previous['serial']==a.serial,'prior phase binding')
        need(previous['phase']=={'old':'cold','new':'old','restart':'new'}[a.phase],'phase order')
    if a.phase=='cold':
        files,exitcode=shell('ls','-A',CACHE,allow=True)
        need(not files and not pid,'cold state contains existing files or running app')
        # Absence needs an independent actual path test, not a failing listing.
        parent,_=shell('stat','-c','%F','/data/user/0/'+PACKAGE)
        need(parent=='directory','app data parent unavailable')
        if exitcode!=0:
            need(shell('test','!','-e',CACHE,allow=True)[1]==0 and shell('test','!','-L',CACHE,allow=True)[1]==0,'cache absence not established')
        else:
            need(shell('stat','-c','%F',CACHE)[0]=='directory','cache path is not directory')
        result['cache_listing_exit']=exitcode;result['cache_listing_empty']=True
    else:
        m=raw(a.manifest,65536);i=raw(a.index,4*1024*1024)
        need(digest(m)==sha(a.manifest_sha256) and digest(i)==sha(a.index_sha256),'original manifest/index hash')
        manifest=json.loads(m);index=json.loads(i);date=manifest['run_date'];revision=manifest['payload_revision'];n=revision['revision']
        need(manifest['repo']==REPO and re.fullmatch(r'\d{4}-\d{2}-\d{2}',date) and type(n) is int and n>0,'manifest identity')
        tag=f'app-payload-{date}-r{n:06d}';url=f'https://github.com/{REPO}/releases/download/{tag}/manifest.json';head=index['revision_heads'][date]
        need(manifest['tag']==tag and head['manifest_url']==url and head['manifest_sha256']==digest(m) and head['revision']==n and head['generation_id']==revision['generation_id'] and head['bundle_sha256']==revision['bundle_sha256'],'exact original selected head mismatch')
        for key,path in (('core',a.core),('details',a.details)):
            descriptor=manifest['files'][key]; f=raw(path,64*1024*1024)
            need(len(f)==descriptor['bytes'] and digest(f)==sha(descriptor['sha256']),'original published asset mismatch')
        md=read_file(CACHE+'/core-meta.json',512*1024);meta=json.loads(md)
        need(meta['manifest']==manifest and meta['source']=='remote' and meta['coreSha']==manifest['files']['core']['sha256'] and meta['detailsSha']==manifest['files']['details']['sha256'],'native installed metadata mismatch')
        need(meta['historyDatesIndex']['revision_heads'][date]==head,'native selected head unavailable/mismatched')
        ds=sha(meta['detailsSha']);compact=CACHE+'/details.json.'+ds+'.gz'
        need(file_hash(compact)==ds,'installed verified gzip mismatch');size,_=shell('stat','-c','%s',compact)
        need(int(size)==manifest['files']['details']['bytes'],'installed details size mismatch')
        # Observe actual native foreground/liveness, not log marker alone.
        active,_=shell('dumpsys','activity','activities',limit=512*1024)
        need(pid.isdecimal() and re.search(r'(?m)^\s*(?:topResumedActivity|mResumedActivity)\s*[:=].*?'+re.escape(PACKAGE)+r'/\.MainActivity(?:\s|})',active),'native app not foreground')
        need(shell('pidof','-s',PACKAGE)[0]==pid and read_file(CACHE+'/core-meta.json',512*1024)==md,'unstable native snapshot')
        sizes,_=shell('du','-sk',CACHE)
        need(sizes.split()[0].isdigit(),'native disk size unavailable')
        result.update(date=date,revision=n,head=head,manifest_sha256=digest(m),index_sha256=digest(i),core_sha=meta['coreSha'],details_sha=ds,details_bytes=int(size),native_meta_sha256=digest(md),payload_disk_kib=int(sizes.split()[0]),previous_receipt_sha256=a.previous_sha256)
        if a.phase=='new':
            need(previous['date']==date and previous['revision']<n,'not a genuine same-day revision advance')
        if a.phase=='restart':
            need(previous['date']==date and previous['revision']==n and previous['head']==head,'restart selected state changed')
            need(previous['pid']!=pid,'new native PID not observed')
    result['status']='OBSERVED_NATIVE_PHASE_ONLY'
    result['limitations']='No full mandatory suite, no actual cross-body rejection, no accounting gate or source authenticity beyond supplied exact provenance; no network/device writes by observer.'
    need(time.monotonic()<deadline,'observer deadline')
    with a.receipt.open('x',encoding='utf-8') as f:json.dump(result,f,indent=2)
    if emit:print(json.dumps(result,separators=(',',':')))
if __name__=='__main__':
    try:main(args())
    except (ValueError,KeyError,OSError,subprocess.SubprocessError,TypeError) as e:
        print('HOLD native observation: '+type(e).__name__,file=sys.stderr);raise SystemExit(2)