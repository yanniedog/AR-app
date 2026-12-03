"""Import one exact-head PR build as data into an independent protected run."""
import hashlib
import io
import json
import os
import re
import stat
import subprocess
import sys
import time
from pathlib import Path
from zipfile import ZipFile

WORKFLOW = 'paired-financial-candidate.yml'
REPO = 'yanniedog/AR-app'


def api(path, binary=False):
    data = subprocess.check_output(['gh', 'api', f'repos/{REPO}/{path}'], timeout=180)
    return data if binary else json.loads(data)


def source_run(run, pr, base, head):
    return (run.get('head_sha') == head and run.get('event') == 'pull_request'
            and run.get('path') == '.github/workflows/' + WORKFLOW
            and run.get('head_repository', {}).get('full_name') == REPO
            and run.get('repository', {}).get('full_name') == REPO
            and any(link['number'] == pr and link['base']['sha'] == base and link['head']['sha'] == head
                    for link in run.get('pull_requests', [])))


def extract(artifact, member, destination):
    if artifact['expired'] or not 0 < artifact['size_in_bytes'] <= 128 * 1024 * 1024:
        raise ValueError('Invalid candidate artifact size or expiry')
    data = api(f"actions/artifacts/{artifact['id']}/zip", True)
    actual = 'sha256:' + hashlib.sha256(data).hexdigest()
    if actual != artifact['digest'] or len(data) != artifact['size_in_bytes']:
        raise ValueError('PR workflow artifact differs from its GitHub digest')
    with ZipFile(io.BytesIO(data)) as archive:
        if archive.namelist() != [member]:
            raise ValueError('Unexpected candidate artifact members')
        info = archive.getinfo(member)
        limit = 128 * 1024 * 1024 if member.endswith('.apk') else 1024 * 1024
        if stat.S_ISLNK(info.external_attr >> 16) or not 0 < info.file_size <= limit:
            raise ValueError('Unsafe candidate artifact member')
        destination.write_bytes(archive.read(info))


def main(output, scope):
    head, base, pr = scope['headSha'], scope['baseSha'], int(os.environ['PR_NUMBER'])
    if not all(re.fullmatch('[0-9a-f]{40}', x) for x in (head, base)):
        raise ValueError('Invalid source identity')
    deadline = time.monotonic() + 3600
    while time.monotonic() < deadline:
        runs = api(f'actions/workflows/{WORKFLOW}/runs?event=pull_request&head_sha={head}&per_page=100')
        if runs['total_count'] > 100:
            raise ValueError('Incomplete candidate run history')
        candidates = [r for r in runs['workflow_runs'] if source_run(r, pr, base, head)]
        if candidates:
            run = max(candidates, key=lambda r: (r['run_number'], r['run_attempt']))
            if run['status'] == 'completed':
                if run['conclusion'] != 'success':
                    raise ValueError('Exact candidate PR build did not succeed')
                break
        time.sleep(20)
    else:
        raise ValueError('No completed PR build for this exact base/head')
    rid, attempt = run['id'], run['run_attempt']
    jobs = api(f'actions/runs/{rid}/attempts/{attempt}/jobs?per_page=100')
    if jobs['total_count'] != len(jobs['jobs']):
        raise ValueError('Incomplete candidate jobs')
    selected = [j for j in jobs['jobs'] if j['name'] == 'paired-financial-candidate-build']
    if len(selected) != 1 or selected[0]['conclusion'] != 'success':
        raise ValueError('Required candidate build missing')
    listing = api(f'actions/runs/{rid}/artifacts?per_page=100')
    if listing['total_count'] != len(listing['artifacts']):
        raise ValueError('Incomplete candidate artifacts')
    needed = {'apk': 'app-release.apk'}
    for kind, behavior in [('website', 'lender-website-availability'), ('savings', 'savings-publication-catalogue'), ('bank', 'bank-rate-comparator'), ('tcu', 'tcu-balance-scope')]:
        if behavior in scope['behaviors']:
            needed[kind] = kind + '-actual.json'
    output.mkdir(parents=True, exist_ok=True)
    provenance = {}
    for key, member in needed.items():
        found = [a for a in listing['artifacts'] if a['name'] == f'paired-{key}-candidate-{attempt}']
        if len(found) != 1 or found[0]['workflow_run']['id'] != rid or found[0]['workflow_run']['head_sha'] != head:
            raise ValueError('Missing or ambiguous candidate artifact: ' + key)
        artifact = found[0]
        extract(artifact, member, output / member)
        provenance[key] = dict(artifactId=artifact['id'], artifactDigest=artifact['digest'])
    return dict(runId=rid, runAttempt=attempt, **provenance['apk'], artifacts=provenance)


if __name__ == '__main__':
    evidence = Path(sys.argv[1])
    identity = main(Path(sys.argv[2]), json.loads((evidence / 'scope.json').read_bytes()))
    (evidence / 'candidate-build.json').write_text(json.dumps(identity, sort_keys=True), encoding='utf-8')
