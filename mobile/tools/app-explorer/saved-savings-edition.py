"""Read only the authenticated public edition required by the native Savings audit."""
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from rate_sources import DELIVERY, edition, fetch


PINNED_INDEX = 'mobile/test-support/selected-rate/28-dates-index.json'
PINNED_INDEX_SHA = '1ba08ad444946b2118a9b599460911e236c8fb92e09ef3e57a723e8ca161b418'
PINNED_CORE = '5b24f9c481f09bfe59071d96edcc2065f6686c967e99a27aca7bd9b544e1018e'
PINNED_DETAILS = '315fb5fe98b78ed18a429a59e0d98baa83a706bc618d1abe118945c0a729326e'


def selected_index(day, digest):
    mode = os.environ.get('SAVED_SAVINGS_INDEX_MODE')
    if mode is None:
        # Ordinary live sessions use the current selected public heads only.
        return json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json')), False
    if (mode != 'stock-candidate-selected-rate-v1' or os.environ.get('GITHUB_ACTIONS') != 'true'
            or os.environ.get('GITHUB_REPOSITORY') != 'yanniedog/AR-app'
            or os.environ.get('GITHUB_JOB') != 'native-release'):
        raise ValueError('Unsupported pinned Savings candidate context')
    source = os.environ.get('EXPECTED_SOURCE_SHA', '')
    run_id = os.environ.get('GITHUB_RUN_ID', '')
    run_attempt = os.environ.get('GITHUB_RUN_ATTEMPT', '')
    if not re.fullmatch(r'[0-9a-f]{40}', source) or not all(
            re.fullmatch(r'[1-9]\d*', v) for v in (run_id, run_attempt)):
        raise ValueError('Missing exact stock candidate identity')
    repo = Path(__file__).resolve().parents[3]
    git = ['git', '--no-replace-objects', '-C', str(repo)]
    if subprocess.check_output([*git, 'rev-parse', 'HEAD'], timeout=10).decode().strip() != source:
        raise ValueError('Checked-out source differs from stock candidate')
    artifact = repo / 'mobile/android-emulator-artifact'
    metadata = json.loads((artifact / 'metadata.json').read_bytes())
    apk = artifact / 'validation.apk'
    if (metadata.get('purpose') != 'android-emulator-validation' or
            metadata.get('sourceSha') != source or metadata.get('runId') != run_id or
            metadata.get('runAttempt') != run_attempt or metadata.get('abis') != ['x86_64'] or
            metadata.get('packageName') != 'com.eyex.australianrates' or
            metadata.get('apkBytes') != apk.stat().st_size or
            hashlib.sha256(apk.read_bytes()).hexdigest() != metadata.get('apkSha256')):
        raise ValueError('Stock candidate APK identity differs')
    raw = subprocess.check_output([*git, 'show', source + ':' + PINNED_INDEX], timeout=10)
    if len(raw) != 1114 or hashlib.sha256(raw).hexdigest() != PINNED_INDEX_SHA:
        raise ValueError('Immutable selected-rate index differs')
    index = json.loads(raw)
    if day != index['latest_date'] or day != '2026-11-28' or digest != PINNED_CORE:
        raise ValueError('Native edition differs from stock selected-rate publication')
    return index, True


def main():
    if len(sys.argv) != 3:
        raise ValueError('Expected native observation date and core SHA')
    day, digest = sys.argv[1:]
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', day) or not re.fullmatch(r'[0-9a-f]{64}', digest):
        raise ValueError('Invalid native edition')
    index, pinned = selected_index(day, digest)
    core, source = edition(index, day)
    if source['sha256'] != digest:
        raise ValueError('Native core is not the selected authenticated public edition')
    details, detail_source = edition(index, day, 'details')
    if pinned and detail_source['sha256'] != PINNED_DETAILS:
        raise ValueError('Stock candidate details identity differs')
    if (core.get('schema_version') != 1 or details.get('schema_version') != 1 or
            source['tag'] != detail_source['tag'] or core.get('run_date') != day or
            details.get('run_date') != day):
        raise ValueError('Core/details edition mismatch')
    rows = core['sections']['Savings']['rates']
    products = details['products']
    if not isinstance(rows, list) or not rows or not isinstance(products, dict):
        raise ValueError('Savings evidence unavailable')
    keys = set()
    for row in rows:
        if not isinstance(row, dict) or not isinstance(row.get('product_key'), str) or not row['product_key']:
            raise ValueError('Malformed Savings row')
        if not isinstance(row.get('provider'), str) or not row['provider']:
            raise ValueError('Missing Savings provider identity')
        key = row['product_key']
        if not isinstance(products.get(key), dict) or not products[key]:
            raise ValueError('Savings detail coverage incomplete')
        keys.add(key)
    print(json.dumps({'day': day, 'core': source, 'details': detail_source,
                      'rows': rows, 'products': {key: products[key] for key in sorted(keys)}},
                     ensure_ascii=True, separators=(',', ':')))


if __name__ == '__main__':
    main()
