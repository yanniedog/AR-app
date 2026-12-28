"""Require actual current-head native receipts; no mock device/log/clock."""
import argparse
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import re
from decimal import Decimal

HERE=Path(__file__).resolve().parent

def load(path):
    path=Path(path)
    if not path.is_file() or path.stat().st_size>8*1024*1024: raise ValueError("Missing/beyond bounded native receipt: "+str(path))
    return json.loads(path.read_bytes())

def digest(path):
    result=hashlib.sha256()
    with Path(path).open('rb') as handle:
        for chunk in iter(lambda: handle.read(1024*1024), b''): result.update(chunk)
    return result.hexdigest()

def check_historic_activity():
    spec=importlib.util.spec_from_file_location('actual_upgrade',HERE/'android-payload-upgrade.py')
    upgrade=importlib.util.module_from_spec(spec);spec.loader.exec_module(upgrade)
    for name,sha,wait in [('48205105013-activity-start.txt','87e4805af7328a5c4403cbf80ffef11cbd1195c302ca03aa774e7bb61d69520f',10667),('48273734345-activity-start.txt','07099a234f2c3c4cd19074c3c120aa8742a024d604f6eb4f031fd215e633aaf6',10892)]:
        path=HERE/'testdata'/name
        assert digest(path)==sha
        actual=upgrade.activity_launch_observation(path.read_text(encoding='utf8'))
        assert actual=={'status':'timeout','activity':'com.eyex.australianrates/.MainActivity','activity_wait_ms':wait}
    return 2

def check_reports(expected,receipt,meta,source,journey,anz,savings):
    assert re.fullmatch('[0-9a-f]{40}',source) and meta['sourceSha']==source
    assert meta['purpose']=='android-emulator-validation' and meta['packageName']=='com.eyex.australianrates' and meta['abis']==['x86_64'] and meta['buildVariant']=='release' and meta['productionSigningIdentityVerified'] is False
    assert receipt['passed'] is True and not receipt.get('failure_reason')
    for key in ('previousDate','elapsedDays','previousCoreSha','today','coreSha','detailsSha','detailsBytes','generation'):
        assert receipt[key]==expected[key],f'Actual upgrade mismatch: {key}'
    assert receipt['heap_limit']=='128m' and receipt['installed_details_bytes']==expected['detailsBytes']
    for stage in ('refresh','offline'):
        obs=receipt[stage];launch=obs['launch'];assert obs['foreground_verified'] is True
        assert re.fullmatch('[1-9][0-9]*',str(obs['pid'])) and launch['activity']=='com.eyex.australianrates/.MainActivity' and launch['status'] in ('ok','timeout')
        wait=launch['activity_wait_ms']; assert wait is None or type(wait) is int and wait>=0
        assert obs['sampled_peak_pss_kib']>0 and obs['sampled_peak_disk_kib']>0
    assert Decimal(receipt['offline']['launch']['started_after_epoch_seconds'])>Decimal(receipt['refresh']['launch']['started_after_epoch_seconds'])
    for report in (journey,anz,savings):
        assert report['app']['versionName']==meta['versionName'] and report['app']['versionCode']==meta['versionCode']
        assert report['freshness']['shown']==expected['today'] and report['driverErrors']==0
        assert all(step['alive'] is True and not step.get('error') for step in report['steps'])
    assert journey['journeyCoverage']['Candidate walkthrough']=={'passed':11,'failed':0,'blocked':0}
    assert savings['journeyCoverage']['Saved Savings matches']=={'passed':4,'failed':0,'blocked':0}
    assert len(anz['steps'])==6 and {'offer','terms-upper','terms-middle','terms-lower'}.issubset({step['name'] for step in anz['steps']})
    return {'source':source,'previous':expected['previousDate'],'current':expected['today'],'journey_passed':11,'savings_passed':4,'anz_steps':6,'upgrade_passed':True,'heap_limit':'128m','actual_historical_timeout_receipts':check_historic_activity(),'unobserved_legacy_crash_and_transport_variants':'not assessed'}

def main():
    p=argparse.ArgumentParser()
    for name in ('expected','upgrade','apk-meta','apk','source','journey-dir','anz','savings','cadence'):
        p.add_argument('--'+name,required=True)
    a=p.parse_args();meta=load(a.apk_meta)
    assert meta['runId']==os.environ['GITHUB_RUN_ID'] and meta['runAttempt']==os.environ['GITHUB_RUN_ATTEMPT']
    apk=Path(a.apk);assert apk.stat().st_size==meta['apkBytes'] and digest(apk)==meta['apkSha256']
    attempts=sorted(Path(a.journey_dir).glob('attempt-*/report.json'),key=lambda x:int(x.parent.name.split('-')[1]));assert 1<=len(attempts)<=2
    assert len({p.parent.name.split('-')[1] for p in attempts})==len(attempts)
    report=check_reports(load(a.expected),load(a.upgrade),meta,a.source,load(attempts[-1]),load(a.anz),load(a.savings))
    cadence=load(a.cadence);assert cadence['source']==a.source and cadence['publication']==report['current'] and cadence['contradictory_bcu_badge_absent'] is True and cadence['actual_maturity_bcu_badge_retained'] is True and cadence['paused_reporting_visible'] is True
    report['genuine_cadence_native_controls']=2
    report['paused_reporting_visible']=True
    print(json.dumps(report))

if __name__=='__main__': main()
