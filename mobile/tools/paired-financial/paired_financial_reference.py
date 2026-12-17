"""Select protected paired evidence and identify any expired base APKs to rebuild."""
import json
import os
import re
import subprocess

from paired_financial_candidate import api, REPO

# One-shot reference selection must not re-hit the same Actions endpoints while
# scanning retained pairs; polling importers keep calling api() uncached.
_READS = {}


def read(path):
    if path not in _READS:
        _READS[path] = api(path)
    return _READS[path]


def attempt_jobs(run):
    rid, attempt = run['id'], run['run_attempt']
    try:
        return read(f'actions/runs/{rid}/attempts/{attempt}/jobs?per_page=100')['jobs']
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired):
        # The latest listing can include work from another attempt. Every
        # returned job and the current run must independently bind to this attempt.
        listing = read(f'actions/runs/{rid}/jobs?filter=latest&per_page=100')
        jobs = listing['jobs']
        current = read(f'actions/runs/{rid}')
        if (listing['total_count'] != len(jobs) or not jobs or
                current['id'] != rid or current['run_attempt'] != attempt or
                current['head_sha'] != run['head_sha'] or current['status'] != 'completed' or
                any((job['run_id'], job['run_attempt'], job['head_sha']) !=
                    (rid, attempt, run['head_sha']) for job in jobs)):
            raise ValueError('Unbound latest jobs for financial reference attempt')
        return jobs

workflow = 'paired-financial-evidence.yml'
runs = read('actions/workflows/' + workflow + '/runs?event=workflow_dispatch&branch=main&per_page=60')
# Prefer complete original pairs. A successful historical base can be rebuilt
# from its protected commit when only the base binary has expired.
pairs = {}
rebuildable = {}
for run in runs['workflow_runs']:
    match = re.fullmatch(r'paired-financial pr-(661|668) ([a-f0-9]{40}) ([a-f0-9]{40})', run['display_title'])
    if (not match or run['status'] != 'completed' or run['head_sha'] != match[2]
            or run['head_repository']['full_name'] != REPO or run['path'] != '.github/workflows/' + workflow):
        continue
    pr = match[1]
    if pr in pairs:
        continue
    run_id, attempt = run['id'], run['run_attempt']
    jobs = attempt_jobs(run)
    passed = {job['name'] for job in jobs if job['conclusion'] == 'success'}
    if not all(name in passed for name in ('inputs','build',f'android (base, {match[2]})',f'android (candidate, {match[3]})')):
        continue
    base_name = f'paired-apk-base-{attempt}'
    retained = {f'paired-inputs-{attempt}', f'paired-apk-candidate-{attempt}'}
    assets = read(f'actions/runs/{run_id}/artifacts?per_page=100')['artifacts']
    selected = [a for a in assets if a['name'] in retained | {base_name}
                and not a['expired'] and a['workflow_run']['id'] == run_id]
    names = [a['name'] for a in selected]
    if not retained <= set(names) or len(names) != len(set(names)):
        continue
    rebuild = base_name not in names
    if rebuild and ('financial-evidence-comparison' not in passed
                    or run.get('event') != 'workflow_dispatch' or run.get('head_branch') != 'main'):
        continue
    reference = dict(run=run_id, attempt=attempt, pr=pr, base=match[2], candidate=match[3],
                     rebuildBase=rebuild, archives={a['name']: a['digest'] for a in selected})
    if rebuild:
        rebuildable.setdefault(pr, reference)
    else:
        pairs[pr] = reference
    if {'661', '668'} <= pairs.keys():
        break

selected = {**rebuildable, **pairs}
if selected.keys() != {'661', '668'}:
    raise ValueError('Missing protected Android reference for ' + ', '.join(sorted({'661', '668'} - selected.keys())))
references = [selected[pr] for pr in sorted(selected)]
for reference in references:
    print(json.dumps(reference))
with open(os.environ['GITHUB_OUTPUT'], 'a') as stream:
    print('pairs=' + json.dumps(references, separators=(',', ':')), file=stream)
    rebuilds = [p for p in references if p['rebuildBase']]
    if rebuilds:
        print('rebuilds=' + json.dumps(rebuilds, separators=(',', ':')), file=stream)
