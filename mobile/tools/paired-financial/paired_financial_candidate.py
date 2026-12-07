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
# Bounded waits after installation rate-limit responses so native financial
# prequalification completes instead of skipping Android jobs.
API_RATE_LIMIT_BACKOFF_SECONDS = (5, 15, 45, 90)
API_RATE_LIMIT_BUDGET_SECONDS = 600


class GitHubApiError(subprocess.CalledProcessError):
    """Preserve gh stderr in the exception text for workflow logs."""

    def __str__(self):
        base = super().__str__()
        detail = (self.stderr or b'').decode('utf-8', 'replace').strip()
        return f'{base}: {detail}' if detail else base


def response_text(stdout=b'', stderr=b''):
    return b'\n'.join(part for part in (stderr, stdout) if part).decode('utf-8', 'replace')


def rate_limited_response(returncode, stdout=b'', stderr=b''):
    if returncode == 0:
        return False
    lowered = response_text(stdout, stderr).lower()
    # Permission/access HTTP 403s must fail immediately; only rate-limit text retries.
    return 'rate limit' in lowered or 'api rate limit exceeded' in lowered


def rate_limit_wait_seconds(text, attempt, remaining):
    remaining = max(1, int(remaining))
    retry_after = re.search(r'retry-after[:\s]+(\d+)', text, re.I)
    if retry_after:
        return min(int(retry_after.group(1)), remaining)
    reset = re.search(r'x-ratelimit-reset[:\s]+(\d+)', text, re.I)
    if reset:
        wait = int(reset.group(1)) - int(time.time())
        if wait > 0:
            return min(wait, remaining)
    ladder = API_RATE_LIMIT_BACKOFF_SECONDS
    return min(ladder[min(attempt, len(ladder) - 1)], remaining)


def api(path, binary=False):
    # Reject unexpected endpoint shapes before argv assembly. Executable and
    # subcommand stay fixed literals; shell=False keeps this off the shell path.
    if not isinstance(path, str) or not re.fullmatch(r'[A-Za-z0-9_./?=&\-%]+', path):
        raise ValueError('Refusing unexpected GitHub API path')
    endpoint = f'repos/{REPO}/{path}'
    deadline = time.monotonic() + API_RATE_LIMIT_BUDGET_SECONDS
    attempt = 0
    while True:
        proc = subprocess.run(
            ['gh', 'api', endpoint], capture_output=True, timeout=180, shell=False)
        if proc.returncode == 0:
            return proc.stdout if binary else json.loads(proc.stdout)
        cmd = ['gh', 'api', endpoint]
        if not rate_limited_response(proc.returncode, proc.stdout, proc.stderr):
            raise GitHubApiError(proc.returncode, cmd, output=proc.stdout, stderr=proc.stderr)
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            raise GitHubApiError(proc.returncode, cmd, output=proc.stdout, stderr=proc.stderr)
        wait = rate_limit_wait_seconds(
            response_text(proc.stdout, proc.stderr), attempt, remaining)
        time.sleep(wait)
        attempt += 1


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
