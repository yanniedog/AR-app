"""Re-read the four website-filter censuses directly from protected Android hierarchies."""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

from paired_financial_catalogue_replay import (PACKAGE, census_rows, census_unpriced, checked_zip,
                                              native_id, rectangle, selected_quote)
from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load
from paired_financial_website_sources import apply_population, from_frozen, target_population

ROLES = tuple(prefix + '-website-' + mode for prefix in ('Savings', 'Savings-unpriced') for mode in ('on', 'off'))


def native_switch(raw, checked, *, require_priced=False):
    nodes = list(ET.fromstring(raw).iter('node'))
    if require_priced and not any(n.get('package') == PACKAGE and native_id(n).startswith('rate-card-') for n in nodes):
        raise ValueError('A priced Rates surface has not loaded')
    switches = [n for n in nodes if n.get('package') == PACKAGE
                and native_id(n) == 'lender-website-available']
    if len(switches) != 1:
        raise ValueError('Missing unique native lender website switch')
    n = switches[0]
    left, top, right, bottom = rectangle(n)
    if (any(n.get(key) != 'true' for key in ['checkable', 'clickable', 'enabled'])
            or n.get('checked') != str(checked).lower() or n.get('visible-to-user') == 'false'
            or not (0 <= left < right and 0 < top < bottom)):
        raise ValueError('Wrong actual native website switch state or geometry')


def action(root, selected, targets):
    wanted = ['product-website', selected['product'], targets[selected['product']]]
    raw = (root / 'website-link.xml').read_bytes()
    actions = [n for n in ET.fromstring(raw).iter('node') if n.get('package') == PACKAGE
               and native_id(n).startswith('["product-website",') and n.get('visible-to-user') != 'false']
    if len(actions) != 1 or json.loads(native_id(actions[0])) != wanted or load(root / 'website-link.json') != wanted:
        raise ValueError('Wrong native lender website destination on the selected product')
    n = actions[0]
    x, y, r, b = rectangle(n)
    if n.get('enabled') != 'true' or n.get('clickable') != 'true' or not (0 <= x < r <= 720 and 0 < y < b < 1510):
        raise ValueError('Selected lender website action cannot be activated on the handset')
    if not (root / 'website-link.png').read_bytes().startswith(b'\x89PNG\r\n\x1a\n') or not re.search(rb'\bvisible=false\b', (root / 'website-link-ime.txt').read_bytes()):
        raise ValueError('Missing actual lender website handset observations')
    return wanted


def reconcile(sources, directories, apk_sha, source_sha):
    if set(directories) != set(ROLES):
        raise ValueError('All four source-bound native filter observations are required')
    archive = SourceArchive(sources, False)
    edition = load(sources / 'edition.json')
    day = edition['tag'][12:22]
    core, confirmed = edition_inputs(archive, day)
    if confirmed != edition:
        raise ValueError('Website comparison edition mismatch')
    details, sources_by_key, public_files = from_frozen(archive, edition)
    result = {}
    for role in ROLES:
        directory = Path(directories[role])
        root = directory / 'census'
        expected_cache = {name: digest(data) for name, data in public_files.items()}
        for phase in ('seed', 'verify'):
            if load(directory / 'seed' / ('public-website-cache-' + phase + '.json')) != expected_cache:
                raise ValueError('Public product website source cache was lost')
        unpriced, checked = '-unpriced-' in role, role.endswith('-on')
        population = target_population(core, details, sources_by_key, unpriced)
        if population != load(root / 'website-population.json'):
            raise ValueError('Native source ledger and protected lender eligibility differ')
        targets = population['included']
        observed_core, observed_details = apply_population(core, details, targets, unpriced) if checked else (core, details)
        native_switch((root / 'website-default-on.xml').read_bytes(), True, require_priced=True)
        if not checked:
            native_switch((root / 'website-switched-off.xml').read_bytes(), False, require_priced=True)
            native_switch((root / 'website-off-after-relaunch.xml').read_bytes(), False, require_priced=True)
            processes = load(root / 'website-relaunch.json')
            pids = [processes[key] for key in ('beforePid', 'afterPid')]
            if any(type(pid) is not int or pid <= 0 for pid in pids) or pids[0] == pids[1]:
                raise ValueError('Missing evidence of a new application process after the opt-out')
        if unpriced:
            observation = census_unpriced(root, observed_core, observed_details, edition, apk_sha, source_sha)
            with checked_zip(root / 'native-pages.zip') as pages:
                for name in pages.namelist():
                    if name.startswith('products-') and name.endswith('.xml'):
                        native_switch(pages.read(name), checked)
        else:
            observation = census_rows(root, observed_core, edition, 'Savings', apk_sha, source_sha)
            native_switch((root / 'website-catalogue.xml').read_bytes(), checked)
            with checked_zip(root / 'native-hierarchies.zip') as pages:
                for name in pages.namelist():
                    if name.startswith('viewport-') and name.endswith('.xml'):
                        native_switch(pages.read(name), checked)
            selected = selected_quote(root, observed_core, edition, 'Savings')
            observation['selectedQuote'] = selected
            if checked:
                observation['lenderWebsiteAction'] = action(root, selected, targets)
        result[role] = dict(observation=observation, sourcesSha256=digest(canonical(population)),
                            eligibleProducts=len(targets), excludedProducts=len(population['excluded']))
    return dict(edition=edition, apkSha256=apk_sha, sourceSha=source_sha, roles=result)

if __name__ == '__main__':
    import argparse
    from paired_financial_measure import write
    parser = argparse.ArgumentParser()
    parser.add_argument('sources', type=Path)
    parser.add_argument('artifacts', type=Path)
    parser.add_argument('apk_sha256')
    parser.add_argument('source_sha')
    parser.add_argument('out', type=Path)
    arguments = parser.parse_args()
    if not re.fullmatch(r'[0-9a-f]{64}', arguments.apk_sha256) or not re.fullmatch(r'[0-9a-f]{40}', arguments.source_sha):
        raise ValueError('Invalid authenticated candidate source or APK identity')
    dirs = {role: arguments.artifacts / role for role in ROLES}
    write(arguments.out, reconcile(arguments.sources, dirs, arguments.apk_sha256, arguments.source_sha))
