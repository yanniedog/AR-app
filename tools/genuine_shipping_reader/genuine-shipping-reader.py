"""One actual disposable Android selection transition. No cache seeding.
The current real published head must advance naturally during one bounded run.
Only the compact public receipt is eligible for artifact upload.
"""
import argparse,hashlib,importlib.util,json,os,re,shlex,shutil,subprocess,sys,time
import xml.etree.ElementTree as ET
from pathlib import Path
from datetime import date

PACKAGE="com.eyex.australianrates"
CACHE="/data/user/0/"+PACKAGE+"/files/payload"
REPO="yanniedog/AR-local"
PHASES=("cold","old","new","restart")
HEX=re.compile("[0-9a-f]{64}")
def need(ok,msg):
    if not ok:raise ValueError(msg)
def digest(b):return hashlib.sha256(b).hexdigest()
def ref(p):
    p=p.resolve(strict=True);need(p.is_file() and not p.is_symlink() and 0<p.stat().st_size<=256*1024*1024,"bounded genuine file absent")
    with p.open("rb") as f:h=hashlib.file_digest(f,"sha256").hexdigest()
    return {"path":str(p),"sha256":h}
def checked(r):
    p=Path(r["path"]);need(ref(p)==r,"raw evidence identity differs");return p
def write(p,b):
    with p.open("xb") as f:f.write(b)
def run(args,timeout=60):
    p=subprocess.run([str(x) for x in args],stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=timeout)
    need(p.returncode==0,"actual command failed: "+Path(str(args[0])).name)
    return p.stdout
def module(path,name):
    spec=importlib.util.spec_from_file_location(name,path);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
def main(a):
    s=a.state.resolve(strict=True);ship=a.shipping.resolve(strict=True);control=a.control.resolve(strict=True)
    need(not (s/"reader-receipt.json").exists(),"fresh receipt required")
    e=os.environ
    need(e["GITHUB_ACTIONS"]=="true" and e["GITHUB_REPOSITORY"]=="yanniedog/AR-app" and e["GITHUB_REPOSITORY_ID"]=="1298725796"
        and e["GITHUB_REF"]=="refs/heads/main" and e["GITHUB_EVENT_NAME"]=="workflow_dispatch" and e["GITHUB_JOB"]=="native"
        and e["GITHUB_WORKFLOW_REF"]=="yanniedog/AR-app/.github/workflows/genuine-shipping-reader.yml@refs/heads/main"
        and e["GITHUB_WORKFLOW_SHA"]==e["GITHUB_SHA"],"actual protected workflow context differs")
    app=e["RELEASE_SHA"];need(re.fullmatch("[0-9a-f]{40}",app),"shipping commit required")
    need(run(["git","-C",ship,"rev-parse","HEAD"]).decode().strip()==app
         and not run(["git","-C",ship,"status","--porcelain=v1","--untracked-files=normal"]),"shipping source differs")
    producer=s/"genuine_app.py";replay=s/"observe-app-revision.cjs";observer=control/"tools/genuine_shipping_reader/observe-shipping-reader.py"
    need(ref(producer)["sha256"]=="65077d6d778e4d63b88cd10f7597f8301993b8c41f4d0f58dd82caae8c851212"
         and ref(replay)["sha256"]=="fca5e075bd1da84fe3928613470abbe5516e54d3e5deaacbc56baa401a32b9ae"
         and ref(observer)["sha256"]=="18f8cdec86021e35a80be0fa2feb41252f4c900becdc8eaecdf10e03cac5f3d4","reviewed genuine source differs")
    g=module(producer,"genuine_raw")
    sys.path.insert(0,str(control/"mobile/tools/app-explorer"));from rate_sources import DELIVERY,fetch,verified
    native=module(control/"mobile/scripts/android-payload-upgrade.py","native_upgrade")
    serial=os.environ.get("ANDROID_SERIAL","emulator-5554");need(re.fullmatch("emulator-[0-9]+",serial),"explicit disposable emulator")
    adb=Path(shutil.which("adb")).resolve(strict=True)
    def command(*args,timeout=30):return run([adb,"-s",serial,*args],timeout)
    def shell(*args):return command("shell",shlex.join(args)).decode("utf-8","strict").strip()
    def pid():return shell("pidof","-s",PACKAGE)
    def device_bytes(path,cap):
        n=int(shell("stat","-c","%s",path));need(0<n<=cap,"native file size outside bound")
        b=command("exec-out","cat",path,timeout=60);need(len(b)==n and int(shell("stat","-c","%s",path))==n,"native file size changed")
        return b
    def index_bytes():
        b=fetch(DELIVERY+"app-payload-latest/dates-index.json");need(0<len(b)<=4*1024*1024,"public index bound")
        x=json.loads(b);d=x["latest_date"];need(date.fromisoformat(d).isoformat()==d and x["revision_protocol"]==1,"actual selected date/protocol differs")
        return b,x,d,x["revision_heads"][d]
    def capture(key,b,x,d,h):
        p=s/key;p.mkdir(mode=0o700)
        tag=f"app-payload-{d}-r{h['revision']:06d}"
        prefix=f"https://github.com/{REPO}/releases/download/{tag}/"
        need(h["manifest_url"]==prefix+"manifest.json" and HEX.fullmatch(h["manifest_sha256"]),"actual selected manifest identity differs")
        m=verified(fetch(DELIVERY+tag+"/manifest.json"),h["manifest_sha256"]);need(0<len(m)<=65536,"manifest bound")
        manifest=json.loads(m);need(g.revision_identity(manifest,x,digest(m))==h,"actual selected public head differs")
        write(p/"index.json",b);write(p/"manifest.json",m)
        for k in ("core","details"):
            f=manifest["files"][k]
            raw=verified(fetch(DELIVERY+tag+"/"+f["name"]),f["sha256"])
            need(len(raw)==f["bytes"],"actual published asset bytes differ")
            write(p/(k+".gz"),raw)
        return p,manifest
    def read_meta():
        return json.loads(device_bytes(CACHE+"/core-meta.json",512*1024))
    def ready(m,seconds):
        deadline=time.monotonic()+seconds
        while time.monotonic()<deadline:
            try:
                x=read_meta()
                if x["manifest"]==m and x["source"]=="remote" and x["coreSha"]==m["files"]["core"]["sha256"] and x["detailsSha"]==m["files"]["details"]["sha256"]:
                    f=CACHE+"/details.json."+x["detailsSha"]+".gz"
                    if int(shell("stat","-c","%s",f))==m["files"]["details"]["bytes"]:return
            except (ValueError,OSError,KeyError,subprocess.SubprocessError):pass
            time.sleep(2)
        raise ValueError("actual selected native cache not ready")
    def observe(key,p=None,m=None,prior=None):
        target=s/(key+"-phase.json")
        args=[sys.executable,"-B",observer,"--adb",adb,"--serial",serial,"--apk-sha256",apk["sha256"],"--apk-source-commit",app,"--phase",key,"--receipt",target]
        if prior is not None:
            args += ["--manifest",p/"manifest.json","--index",p/"index.json","--core",p/"core.gz","--details",p/"details.gz",
            "--manifest-sha256",ref(p/"manifest.json")["sha256"],"--index-sha256",ref(p/"index.json")["sha256"],
            "--previous-receipt",prior["receipt"]["path"],"--previous-sha256",prior["receipt"]["sha256"]]
        run(args,timeout=180)
        item={"receipt":ref(target)}
        if p:
            for k,file in (("manifest","manifest.json"),("index","index.json"),("core","core.gz"),("details","details.gz")):item[k]=ref(p/file)
            snapshot=s/(key+"-cache");snapshot.mkdir(mode=0o700)
            for k,path,cap in (("native_meta",CACHE+"/core-meta.json",512*1024),("native_core_bundle",CACHE+"/core-bundle.json",64*1024*1024),
                ("native_details",CACHE+"/details.json."+m["files"]["details"]["sha256"]+".gz",64*1024*1024)):
                dest=snapshot/(k+".bin");write(dest,device_bytes(path,cap));item[k]=ref(dest)
            need(read_meta()["manifest"]==m,"native selection changed during retained readback")
        return item
    def refresh_visible(old_pid):
        # Actual installed Settings screen and ordinary enabled Refresh now UI.
        shell("am","start","-W","-a","android.intent.action.VIEW","-d","arrates://settings",PACKAGE)
        need(pid()==old_pid,"native process changed before refresh")
        display=shell("wm","size")
        dims=re.findall(r"(?:Physical|Override) size: ([0-9]+)x([0-9]+)",display);need(dims,"actual display bounds absent")
        w,h=map(int,dims[-1]);need(300<=w<=4096 and 600<=h<=4096,"actual display outside UI bounds")
        for _ in range(9):
            shell("uiautomator","dump","--compressed","/sdcard/reader-ui.xml")
            raw=device_bytes("/sdcard/reader-ui.xml",2*1024*1024);tree=ET.fromstring(raw)
            parent={c:p for p in tree.iter() for c in p}
            hits=[n for n in tree.iter("node") if n.get("package")==PACKAGE and "Refresh now" in (n.get("text"),n.get("content-desc"))]
            need(len(hits)<=1,"ambiguous actual refresh control")
            if hits:
                n=hits[0]
                while n is not None and n.get("clickable")!="true":n=parent.get(n)
                need(n is not None and n.get("enabled")=="true" and n.get("package")==PACKAGE,"refresh control not enabled")
                box=[int(v) for v in re.findall("[0-9]+",n["bounds"])]
                need(len(box)==4 and 0<box[0]<box[2]<w and 0<box[1]<box[3]<h,"refresh control clipped")
                shell("input","tap",str((box[0]+box[2])//2),str((box[1]+box[3])//2));return
            if _<8:shell("input","swipe",str(w//2),str(h*3//4),str(w//2),str(h//4),"450");time.sleep(1)
        raise ValueError("actual Refresh now not found")
    apk=ref(s/"candidate/app.apk");provenance=ref(s/"candidate/public-release.json")
    need(apk["sha256"]==e["APK_DIGEST"] and json.loads(checked(provenance).read_bytes())["sourceSha"]==app,"verified public APK differs")
    print("phase: actual original selected edition",flush=True)
    old_index,x,d,h=index_bytes()
    need(e["EDITION_TAG"]==f"app-payload-{d}-r{h['revision']:06d}" and e["MANIFEST_DIGEST"]==h["manifest_sha256"],"admitted current selected edition changed")
    old,mold=capture("old",old_index,x,d,h)
    dev=native.Device(serial);dev.become_root()
    need(shell("getprop","ro.kernel.qemu")=="1" and shell("id","-u")=="0","genuine disposable emulator required")
    command("install","-g",apk["path"],timeout=180)
    print("phase: genuine signed APK cold native state",flush=True)
    phases={"cold":observe("cold")}
    dev.start();ready(mold,600);phases["old"]=observe("old",old,mold,phases["cold"])
    print("phase: genuine old selected state observed; bounded natural advance wait",flush=True)
    old_pid=json.loads(checked(phases["old"]["receipt"]).read_bytes())["pid"]
    deadline=time.monotonic()+1200
    while True:
        need(time.monotonic()<deadline,"no natural same-day selected advance in one bounded window")
        b,x2,d2,h2=index_bytes();need(d2==d,"same-day selection window ended")
        if h2["revision"]>h["revision"]:break
        need(h2==h and pid()==old_pid,"selected head or actual native process changed")
        time.sleep(min(60,max(0,deadline-time.monotonic())))
    need(time.monotonic()<deadline,"natural advance wait expired")
    print("phase: natural same-day advance observed",flush=True)
    new,mnew=capture("new",b,x2,d2,h2);need(pid()==old_pid,"actual continuous native process changed")
    try:already=read_meta()["manifest"]==mnew
    except (ValueError,OSError,KeyError,subprocess.SubprocessError):already=False
    if not already:refresh_visible(old_pid)
    ready(mnew,600);phases["new"]=observe("new",new,mnew,phases["old"])
    print("phase: genuine new state observed; offline process restart",flush=True)
    dev.network(False);dev.stop();dev.start();ready(mnew,300)
    phases["restart"]=observe("restart",new,mnew,phases["new"])
    stdout=run(["node",replay,ship,app,old/"manifest.json",old/"index.json",new/"manifest.json",new/"index.json"],timeout=60)
    write(s/"actual-reader-stdout.json",stdout)
    binding={"observer":ref(observer),"apk_provenance":provenance,"apk":apk,"phases":phases,
        "production_reader":{"runner":ref(replay),"revision_source":ref(ship/"mobile/src/data/payloadRevision.ts"),"stdout":ref(s/"actual-reader-stdout.json")}}
    print("phase: original native and refusal predicates",flush=True)
    result=g.validate_native_phase_chain(binding,app_commit=app,checked=checked)
    g.validate_reader_refusals(binding,app_commit=app,checked=checked)
    def projection(p):
        v=json.loads(checked(phases[p]["receipt"]).read_bytes());h=v["head"]
        return {"date":v["date"],"revision":v["revision"],"manifest_sha256":v["manifest_sha256"],"index_sha256":v["index_sha256"],
        "core_sha256":v["core_sha"],"details_sha256":v["details_sha"],"details_bytes":v["details_bytes"],
        "generation_id":h["generation_id"],"bundle_sha256":h["bundle_sha256"],"manifest_url":h["manifest_url"]}
    result={"schema":"ar-app-verified-github-reader-v1","result":"PASS_GENUINE_NATIVE_AND_REFUSALS","repository":"yanniedog/AR-app",
        "run_id":int(e["GITHUB_RUN_ID"]),"attempt":int(e["GITHUB_RUN_ATTEMPT"]),"head":e["GITHUB_SHA"],"job_key":e["GITHUB_JOB"],
        "app_commit":app,"apk_sha256":result["apk_sha256"],"observer_sha256":binding["observer"]["sha256"],
        "runner_sha256":ref(replay)["sha256"],"revision_source_sha256":binding["production_reader"]["revision_source"]["sha256"],
        "reader_stdout_sha256":binding["production_reader"]["stdout"]["sha256"],"phase_receipts":{p:phases[p]["receipt"]["sha256"] for p in PHASES},
        "observations":{p:projection(p) for p in PHASES if p!="cold"},"native_result":result["result"],
        "refusals":json.loads(stdout)["actual_refusals"]}
    out=(json.dumps(result,sort_keys=True,separators=(",",":"),allow_nan=False)+chr(10)).encode()
    need(len(out)<=65536,"public receipt exceeds cap");write(s/"reader-receipt.json",out)
    print("actual genuine native and refusal checks PASS; public receipt SHA256 "+digest(out),flush=True)
if __name__=="__main__":
    p=argparse.ArgumentParser()
    for k in ("state","shipping","control"):p.add_argument("--"+k,type=Path,required=True)
    try:main(p.parse_args())
    except (ValueError,KeyError,OSError,subprocess.SubprocessError,TypeError) as exc:
        print("HOLD genuine shipping reader: "+type(exc).__name__,file=sys.stderr);raise SystemExit(2)
