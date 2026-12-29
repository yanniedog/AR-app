"""Require actual current-head native receipts; no mock device/log/clock."""
import argparse
import gzip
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

MARKERLESS_PLAN_SHA='81b3e27dd01818d91019421bf3dadbf795b4c70b0b738b1c521e0d92b01c775f'
MARKERLESS_HISTORY_SHA='e28a95ba7c73fee18dc17726cc8fa12743cfe371770fa2813f3182111dbb40fc'
MARKERLESS_MANIFEST_SHA='c4683bed5e3a4f1c35db9daf3fa9059c1861235f83274930fad9001f30849541'
LEGACY_STEPS=('Market home','Rates','Offer','Save offer','Keep alerts off','Saved rates','Market',
    'Bank behaviour','Slowest banks','Bank cuts','Back to Market')
MARKERLESS_STEPS=('Market home','Rates','Offer','Save offer','Keep alerts off','Saved rates','Market',
    'Bank behaviour','Savings bank history','Term deposit bank history','Home loan bank history',
    'Bank cuts','Bank cuts settled history','Back to Market')
MARKERLESS_UNKNOWN_STEPS=('Bank behaviour','Savings bank history','Term deposit bank history',
    'Home loan bank history','Bank cuts settled history')


def reviewed_bank_history_plan():
    return digest(HERE/'candidate-journey.mjs')==MARKERLESS_PLAN_SHA


def check_walkthrough(journey,today,verdict=None):
    # Preserve the existing 11-step walkthrough, additionally checking its
    # recorded ordered identities. Only the exact reviewed bank-history plan
    # can select the separately qualified markerless negative path.
    names=LEGACY_STEPS
    if reviewed_bank_history_plan():
        root=HERE.parent/'test-support'/'selected-rate'
        fixture_path=root/'28.json';history_path=root/'28-bank-history.json.gz'
        fixture=load(fixture_path);asset=fixture['manifest']['files']['bank_history']
        assert 0<history_path.stat().st_size<=8*1024*1024
        actual_sha=digest(history_path)
        assert asset['sha256']==actual_sha and asset['bytes']==history_path.stat().st_size
        with gzip.open(history_path,'rb') as f:raw=f.read(8*1024*1024+1)
        assert 0<len(raw)<=8*1024*1024
        history=json.loads(raw)
        assert today==fixture['manifest']['run_date']==fixture['core']['run_date']==history['run_date']
        assert isinstance(history['events'],list)
        assert isinstance(verdict,dict) and verdict.get('status')=='passed'
        if history.get('eventLedgerComplete') is not True:
            assert today=='2026-11-28' and 'eventLedgerComplete' not in history
            assert digest(fixture_path)==MARKERLESS_MANIFEST_SHA and actual_sha==MARKERLESS_HISTORY_SHA
            names=MARKERLESS_STEPS
    assert journey['journeyCoverage']['Candidate walkthrough']=={'passed':len(names),'failed':0,'blocked':0}
    steps=journey['steps']
    assert tuple(step['name'] for step in steps)==names
    assert all(type(step['n']) is int and step['n']==i and step['alive'] is True and not step.get('error')
               for i,step in enumerate(steps,1))
    if names==MARKERLESS_STEPS:
        by_name={step['name']:step for step in steps}
        for name in MARKERLESS_UNKNOWN_STEPS:
            visible=by_name[name]['visible']
            assert 'Advertised rates · Insufficient history' in visible
            assert not any(label in visible for label in ('Fastest first','Slowest first','Time to move',
                            'Passed on','Passed on so far','Decisions followed'))
    return len(names)


def check_reports(expected,receipt,meta,source,journey,anz,savings,journey_verdict=None):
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
    journey_passed=check_walkthrough(journey,expected['today'],journey_verdict)
    assert savings['journeyCoverage']['Saved Savings matches']=={'passed':4,'failed':0,'blocked':0}
    assert len(anz['steps'])==6 and {'offer','terms-upper','terms-middle','terms-lower'}.issubset({step['name'] for step in anz['steps']})
    return {'source':source,'previous':expected['previousDate'],'current':expected['today'],'journey_passed':journey_passed,'savings_passed':4,'anz_steps':6,'upgrade_passed':True,'heap_limit':'128m','actual_historical_timeout_receipts':check_historic_activity(),'unobserved_legacy_crash_and_transport_variants':'not assessed'}

def main():
    p=argparse.ArgumentParser()
    for name in ('expected','upgrade','apk-meta','apk','source','journey-dir','anz','savings','cadence'):
        p.add_argument('--'+name,required=True)
    a=p.parse_args();meta=load(a.apk_meta)
    assert meta['runId']==os.environ['GITHUB_RUN_ID'] and meta['runAttempt']==os.environ['GITHUB_RUN_ATTEMPT']
    apk=Path(a.apk);assert apk.stat().st_size==meta['apkBytes'] and digest(apk)==meta['apkSha256']
    attempts=sorted(Path(a.journey_dir).glob('attempt-*/report.json'),key=lambda x:int(x.parent.name.split('-')[1]));assert 1<=len(attempts)<=2
    assert len({p.parent.name.split('-')[1] for p in attempts})==len(attempts)
    journey_verdict=load(attempts[-1].parent/'verdict.json') if reviewed_bank_history_plan() else None
    report=check_reports(load(a.expected),load(a.upgrade),meta,a.source,load(attempts[-1]),load(a.anz),load(a.savings),journey_verdict)
    cadence=load(a.cadence);assert cadence['source']==a.source and cadence['publication']==report['current'] and cadence['contradictory_bcu_badge_absent'] is True and cadence['actual_maturity_bcu_badge_retained'] is True and cadence['paused_reporting_visible'] is True
    report['genuine_cadence_native_controls']=2
    report['paused_reporting_visible']=True
    print(json.dumps(report))

if __name__=='__main__': main()
