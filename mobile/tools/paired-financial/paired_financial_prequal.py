"""Exercise a proposed Android driver before it can participate in a protected comparison."""
import importlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load, write

REPO = 'yanniedog/AR-app'
HERE = Path(__file__).resolve().parent
PREFIX = 'mobile/tools/paired-financial/'
CASES = {
    661: ('rates-filter-paging', 'paired_financial_paging'),
    665: ('savings-ime-reset', 'paired_financial_ime'),
    668: ('restricted-savings-profile', 'paired_financial_behavior'),
    721: ('tcu-balance-scope', 'paired_financial_behavior'),
}


def github(path, paginate=False):
    command = ['gh', 'api', *(['--paginate', '--slurp'] if paginate else []), 'repos/' + REPO + '/' + path]
    return json.loads(subprocess.check_output(command, timeout=120))


def choose(files):
    shared = {'.github/workflows/financial-driver-prequalification.yml', *(PREFIX + n for n in (
        'paired_financial_android.py', 'paired_financial_measure.py', 'paired_financial_public_seed.py',
        'paired_financial_prequal.py', 'paired_financial_capture.sh'))}
    if shared.intersection(files):
        return list(CASES)
    return [pr for pr, (_, module) in CASES.items() if PREFIX + module + '.py' in files or
            (pr == 721 and any(f.startswith((PREFIX+'tcu-fixtures/',PREFIX+'paired_financial_tcu_')) for f in files))]


def plan(directory):
    pr = int(os.environ['POLICY_PR'])
    info = github('pulls/' + str(pr))
    files = [f['filename'] for page in github(f'pulls/{pr}/files?per_page=100', True) for f in page]
    if len(files) != info['changed_files']:
        raise ValueError('Incomplete policy diff')
    matrix = []
    for number in choose(files):
        candidate = github(f'pulls/{number}')
        if candidate['head']['repo']['full_name'] != REPO or candidate['base']['ref'] != 'main':
            raise ValueError('Untrusted driver reference')
        if candidate['state'] == 'open':
            sha = candidate['head']['sha']
        elif candidate['merged']:
            sha = os.environ['BASE_SHA']
        else:
            raise ValueError('Driver reference closed without merging')
        if not re.fullmatch(r'[a-f0-9]{40}', sha):
            raise ValueError('Wrong driver reference SHA')
        matrix.append(dict(pr=number, sha=sha, behavior=CASES[number][0]))
    write(directory / 'plan.json', {'include':matrix})


def native(directory):
    behavior = os.environ['BEHAVIOR']
    source = os.environ['SOURCE_SHA']
    module = next(module for case, module in CASES.values() if case == behavior)
    policy = os.environ['DRIVER_SHA']
    if not any(c['sha'] == source and c['behavior'] == behavior for c in load(directory/'plan.json')['include']):
        raise ValueError('Unexpected native matrix input')
    out = directory / 'native'
    out.mkdir(parents=True, exist_ok=True)
    apk = Path('binary/app-release.apk').resolve()
    sources = directory/'sources'
    edition = load(sources/'edition.json')
    day = re.fullmatch(r'app-payload-(\d{4}-\d{2}-\d{2})-r\d{6}', edition['tag'])[1]
    archive = SourceArchive(sources,False)
    core, verified = edition_inputs(archive,day)
    if verified != edition:
        raise ValueError('Frozen reference edition differs')
    run = lambda *args: subprocess.check_output(args, timeout=120)
    run('adb','root')
    run('adb','wait-for-device')
    run('adb','shell','wm','size','720x1600')
    run('adb','shell','wm','density','320')
    run('adb','install','-r','-g',str(apk))
    installed=run('adb','shell','pm','path','com.eyex.australianrates').decode().strip().removeprefix('package:')
    sha=digest(run('adb','exec-out','cat',installed))
    if sha != digest(apk.read_bytes()):
        raise ValueError('Installed reference APK changed')
    identity=dict(featureSha=source, driverSha=policy, apkSha256=sha, edition=edition, behavior=behavior)
    write(out/'reference.json', identity)
    evidence = out/'public'
    evidence.mkdir()
    seed = [sys.executable, str(HERE/'paired_financial_public_seed.py')]
    subprocess.run([*seed,'seed',str(sources),str(out/'seed')],check=True,timeout=500)
    observed=importlib.import_module(module).run(behavior,evidence,core)
    if not observed or not any(evidence.rglob('*.xml')) or not any(evidence.rglob('*.png')):
        raise ValueError('Missing actual Android behavior evidence')
    subprocess.run([*seed,'verify',str(sources),str(out/'seed')],check=True,timeout=500)
    if behavior == 'tcu-balance-scope':
        supplemental=out/'fixtures'
        subprocess.run([sys.executable,str(HERE/'paired_financial_tcu_fixture.py'),str(sources),str(apk),str(supplemental)],check=True,timeout=2400)
        proof=load(supplemental/'fixture-proof.json')
        if proof['sourceSha'] != source or proof['apkSha256'] != sha or sorted(
                case['case'] for case in proof['cases'] if case.get('observations')) != ['corrected','legacy']:
            raise ValueError('Missing mandatory legacy/corrected TCU native cases')
    write(out/'observed.json',observed)
    files={p.relative_to(out).as_posix():digest(p.read_bytes()) for p in sorted(out.rglob('*')) if p.is_file()}
    write(out/'prequalification.json',dict(**identity, result='passed', evidenceSha256=digest(canonical(files))))


if __name__ == '__main__':
    operation, path=sys.argv[1:]
    if operation == 'plan':
        plan(Path(path))
    elif operation == 'native':
        native(Path(path))
    else:
        raise ValueError('Unknown operation')
