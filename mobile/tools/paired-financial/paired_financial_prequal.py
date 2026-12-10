"""Exercise a proposed Android driver before it can participate in a protected comparison."""
import importlib
import base64
import io
from zipfile import ZipFile
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from paired_financial_candidate import api, extract
from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load, write

REPO = 'yanniedog/AR-app'
HERE = Path(__file__).resolve().parent
PREFIX = 'mobile/tools/paired-financial/'
CASES = {
    661: ('rates-filter-paging', 'paired_financial_paging'),
    665: ('savings-ime-reset', 'paired_financial_ime'),
    668: ('restricted-savings-profile', 'paired_financial_behavior'),
    721: ('tcu-balance-scope', 'paired_financial_behavior'),
    730: ('rate-card-legend', 'paired_financial_rate_legend'),
}


def github(path, paginate=False):
    command = ['gh', 'api', *(['--paginate', '--slurp'] if paginate else []), 'repos/' + REPO + '/' + path]
    return json.loads(subprocess.check_output(command, timeout=120))


def choose(files):
    shared = {'.github/workflows/financial-driver-prequalification.yml',
              'scripts/lib/paired-financial-plan.mjs',
              'scripts/lib/paired-financial-scope.mjs',
              'scripts/lib/financial-prequalification.mjs',
              'scripts/lib/paired-savings-candidate.mjs',
              *(PREFIX + n for n in (
                  'paired_financial_android.py', 'paired_financial_measure.py', 'paired_financial_public_seed.py',
                  'paired_financial_prequal.py', 'paired_financial_capture.sh'))}
    if shared.intersection(files):
        return list(CASES)
    selected = [pr for pr, (_, module) in CASES.items() if PREFIX + module + '.py' in files or
                (pr == 721 and any(f == 'scripts/lib/paired-tcu-scope.mjs' or
                                   f.startswith((PREFIX + 'tcu-fixtures/', PREFIX + 'paired_financial_tcu_'))
                                   for f in files))]
    # Unclassified paired-financial tooling can change evidence helpers without
    # matching a case module. Require the full reference matrix instead of an
    # empty plan that the protected receipt would treat as success.
    tooling = [f for f in files if f.startswith(PREFIX)
               and Path(f).name != 'README.md'
               and not Path(f).name.startswith('test_')]
    if tooling and not selected:
        return list(CASES)
    return selected


WORKFLOW = '.github/workflows/financial-driver-prequalification.yml'
BUILD_STEP = 'Build exact live-data reference APK'


def recipe(content):
    # APK contents depend on the runner image, exact checkout, SDK, npm flags,
    # Expo prebuild and Gradle commands. A recipe change deliberately invalidates
    # prior binaries even if a reference PR's source commit is unchanged.
    job = content.split('\n  build:\n',1)[1].split('\n  native:\n',1)[0]
    runner = re.search(r'^    runs-on: (.+)$',job,re.M)[1]
    start = job.index('      - uses: actions/checkout@',job.index('    steps:'))
    end = job.index('      - uses: actions/upload-artifact@',job.index('      - name: '+BUILD_STEP))
    fresh = job[start:end].split("      - uses: actions/checkout@",2)
    original = '      - uses: actions/checkout@' + fresh[1]
    instructions = [line for line in original.splitlines() if line.strip() != "if: matrix.cacheId == 0"]
    return digest(canonical([runner,instructions]))


def cached_builds(matrix, pr):
    fresh = [{**item, 'cacheId': 0} for item in matrix]
    if not fresh:
        return fresh
    discovered = [item.copy() for item in fresh]
    try:
        find_cached_builds(discovered, pr)
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as exc:
        print(f'Reference cache lookup unavailable ({exc}). Building the exact selected commits.', file=sys.stderr)
        return fresh
    return discovered


def find_cached_builds(matrix, pr):
    desired = recipe((HERE.parents[2]/WORKFLOW).read_text())
    owner = int(os.environ.get('GITHUB_RUN_ID','0'))
    listing = github('actions/workflows/financial-driver-prequalification.yml/runs?event=pull_request&per_page=30')
    for run in listing['workflow_runs']:
        rid, attempt = run['id'], run['run_attempt']
        if rid == owner or run['event'] != 'pull_request' or run['path'] != WORKFLOW or run['head_repository']['full_name'] != REPO:
            continue
        if not any(p['number'] == pr for p in run['pull_requests']):
            continue
        previous = github('contents/' + WORKFLOW + '?ref=' + run['head_sha'])
        if recipe(base64.b64decode(previous['content']).decode()) != desired:
            continue
        jobs = github(f'actions/runs/{rid}/attempts/{attempt}/jobs?per_page=100')['jobs']
        candidates = github(f'actions/runs/{rid}/artifacts?per_page=100')['artifacts']
        live = {a['name']:a for a in candidates if not a['expired'] and a['workflow_run']['id'] == rid
                and a['workflow_run']['head_sha'] == run['head_sha']}
        selected = live.get(f'driver-prequalification-inputs-{attempt}')
        if not selected or not 0 < selected['size_in_bytes'] <= 128*1024*1024:
            continue
        data = api(f"actions/artifacts/{selected['id']}/zip",True)
        if 'sha256:' + digest(data) != selected['digest'] or len(data) != selected['size_in_bytes']:
            raise ValueError('Prior reference plan archive differs')
        with ZipFile(io.BytesIO(data)) as archive:
            plan_info = archive.getinfo('plan.json')
            if plan_info.file_size > 65536:
                raise ValueError('Invalid prior reference plan')
            prior = json.loads(archive.read(plan_info))['include']
        for item in matrix:
            number, sha = item['pr'], item['sha']
            if item['cacheId'] or not any(p['pr']==number and p['sha']==sha for p in prior):
                continue
            passed = [j for j in jobs if j['name'] == f'Build driver reference {number}' and j['conclusion']=='success'
                      and any(step['name']==BUILD_STEP and step['conclusion']=='success' for step in j['steps'])]
            asset = live.get(f'driver-reference-apk-{number}-{sha}-{attempt}')
            if len(passed)==1 and asset:
                item.update(cacheId=asset['id'],cacheDigest=asset['digest'],cacheRun=rid,cacheAttempt=attempt,
                            cachePolicy=run['head_sha'],cacheRecipe=desired)
        if all(item['cacheId'] for item in matrix):
            return


def reuse(directory):
    artifact_id = int(os.environ['CACHE_ID'])
    rid = int(os.environ['CACHE_RUN'])
    attempt = int(os.environ['CACHE_ATTEMPT'])
    ref = os.environ['CACHE_POLICY']
    number = int(os.environ['FEATURE_PR'])
    sha = os.environ['SOURCE_SHA']
    asset = api('actions/artifacts/'+str(artifact_id))
    if (asset['name'] != f'driver-reference-apk-{number}-{sha}-{attempt}' or asset['workflow_run']['id'] != rid
            or asset['workflow_run']['head_sha'] != ref or asset['digest'] != os.environ['CACHE_DIGEST']):
        raise ValueError('Cached APK source metadata differs')
    directory.mkdir(parents=True,exist_ok=True)
    extract(asset,'app-release.apk',directory/'app-release.apk')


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
    write(directory / 'plan.json', {'include':cached_builds(matrix, pr)})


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
        # Run the supplemental edition on the same physical Pixel 6 geometry
        # as the protected fixture job. Public-edition coverage above uses the
        # smaller paired-session viewport.
        run('adb','shell','wm','size','reset')
        run('adb','shell','wm','density','reset')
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
    elif operation == 'reuse':
        reuse(Path(path))
    elif operation == 'native':
        native(Path(path))
    else:
        raise ValueError('Unknown operation')
