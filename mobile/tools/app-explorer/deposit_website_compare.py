"""Reconcile the actual default and manually broadened Android view on one release and edition."""
import argparse
import hashlib
import json
from pathlib import Path


def read(path):
    return json.loads(path.read_bytes())


def native_population(directory, summary, unpriced):
    if unpriced:
        return summary['observed']
    observations = read(directory / 'observed.json')
    population = {(row['productKey'], row['rateIndex']): row['text'] for row in observations}
    if len(population) != len(observations):
        raise ValueError('Duplicate native tier identity')
    return population


def reconcile(root, out):
    receipts = {}
    edition = None
    for file in root.rglob('website-source-population.json'):
        directory = file.parent
        summary = read(directory / 'summary.json')
        if summary.get('query'):
            continue
        source = read(file)
        unpriced = 'observedTiers' not in summary
        mode = summary['websiteMode']
        identity = (unpriced, mode)
        if mode not in ('on', 'off') or identity in receipts or summary['status'] != 'matched':
            raise ValueError('Invalid or repeated native website census')
        observed = native_population(directory, summary, unpriced)
        keys = set(observed) if unpriced else {key for key, tier in observed}
        targets, excluded = set(source['included']), set(source['excluded'])
        if targets & excluded or keys != (targets if mode == 'on' else targets | excluded):
            raise ValueError('Native product population differs from website sources')
        binding = [summary['sourceSha'], summary['apkSha256'], source['manifestSha256'],
                   source['coreSha256'], source['detailsSha256'], source['registeredHostsSha256'], source['catalogueAssets']]
        if edition is not None and edition != binding:
            raise ValueError('Website comparison inputs differ between Android installations')
        edition = binding
        if not unpriced and mode == 'on':
            action, key, url = read(directory / 'website-action.json')
            if action != 'product-website' or source['included'].get(key) != url:
                raise ValueError('Native clickable lender website differs from source')
        receipts[identity] = (source, observed, hashlib.sha256(file.read_bytes()).hexdigest())
    result = {}
    for unpriced, name in [(False, 'priced'), (True, 'unpriced')]:
        full_source, full, source_sha = receipts[unpriced, 'off']
        selected_source, selected, _ = receipts[unpriced, 'on']
        if full_source != selected_source:
            raise ValueError('Default and broadened sources differ')
        eligible = full_source['included']
        exact = {key: text for key, text in full.items() if (key if unpriced else key[0]) in eligible}
        if selected != exact:
            raise ValueError('Native identity or displayed text changed between preference settings')
        result[name] = dict(full=len(full), defaultOn=len(selected), filteredOut=len(full)-len(selected), sourceSha256=source_sha)
    out.write_text(json.dumps(dict(inputs=edition, populations=result), indent=2), encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('root', type=Path)
    parser.add_argument('out', type=Path)
    args = parser.parse_args()
    reconcile(args.root, args.out)
