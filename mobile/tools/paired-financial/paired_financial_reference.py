"""Select a completed protected pair with both exact APKs for PR-scoped driver qualification."""
import json
import os
import re

from paired_financial_candidate import api, REPO

workflow = 'paired-financial-evidence.yml'
runs = api('actions/workflows/' + workflow + '/runs?event=workflow_dispatch&branch=main&per_page=60')
# Retain the newest eligible reference, and exercise each currently available
# reference whose natural Mortgage scroll produced different exposed edge tiers.
pairs = []
seen = set()
for run in runs['workflow_runs']:
    match = re.fullmatch(r'paired-financial pr-(661|665|668) ([a-f0-9]{40}) ([a-f0-9]{40})', run['display_title'])
    if (not match or run['status'] != 'completed' or run['head_sha'] != match[2]
            or run['head_repository']['full_name'] != REPO or run['path'] != '.github/workflows/' + workflow):
        continue
    pr = match[1]
    if pr in seen or (pairs and pr not in ('661', '668')):
        continue
    run_id, attempt = run['id'], run['run_attempt']
    jobs = api(f'actions/runs/{run_id}/attempts/{attempt}/jobs?per_page=100')['jobs']
    passed = {job['name'] for job in jobs if job['conclusion'] == 'success'}
    if not all(name in passed for name in ('inputs','build',f'android (base, {match[2]})',f'android (candidate, {match[3]})')):
        continue
    names = [f'paired-{prefix}-{attempt}' for prefix in ('inputs','apk-base','apk-candidate')]
    assets = api(f'actions/runs/{run_id}/artifacts?per_page=100')['artifacts']
    selected = [a for a in assets if a['name'] in names and not a['expired'] and a['workflow_run']['id'] == run_id]
    if sorted(a['name'] for a in selected) != sorted(names):
        continue
    outputs = dict(run=run_id,attempt=attempt,pr=match[1],base=match[2],candidate=match[3])
    pairs.append(outputs)
    seen.add(pr)
    print(json.dumps(dict(**outputs, archives={a['name']: a['digest'] for a in selected})))
    if {'661', '668'} <= seen:
        break
if not pairs:
    raise ValueError('No retained protected Android pair for the approved feature references')
with open(os.environ['GITHUB_OUTPUT'], 'a') as stream:
    print('pairs=' + json.dumps(pairs, separators=(',', ':')), file=stream)
