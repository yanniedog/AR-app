"""Read every visible unpriced Savings card and reconcile it to the same published details edition."""
import argparse
import gzip
import hashlib
import json
import os
import re
import time
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote
from zipfile import ZIP_DEFLATED, ZipFile

from rate_sources import DELIVERY, edition, fetch, verified
from deposit_website_evidence import website_population
from savings_display import establish_website_mode, website_control, PACKAGE, adb, hierarchy, keyboard_hidden, launcher_alert, rect, resource, tap


def published_keys(core, details):
    if core['run_date'] != details['run_date']:
        raise ValueError('Core and details use different dates')
    priced = {row['product_key'] for section in core['sections'].values() for row in section.get('rates', [])}
    return {key: item['displayIdentity'] for key, item in details['products'].items()
            if key not in priced and item.get('displayIdentity', {}).get('productCategory') == 'TRANS_AND_SAVINGS_ACCOUNTS'}


def label(node):
    return node.get('content-desc') or node.get('text') or ''


def wait_screen(out, name, predicate, timeout=120, recover_launch=False):
    first = True
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        xml, nodes = hierarchy()
        if first:
            (out / (name + '-initial.xml')).write_bytes(xml)
            first = False
        if recover_launch and not nodes:
            dismiss = launcher_alert(xml)
            if dismiss:
                (out / 'pixel-launcher-anr.xml').write_bytes(xml)
                (out / 'pixel-launcher-anr.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                tap(dismiss)
                adb('shell', 'am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
                recover_launch = False
                continue
        result = predicate(nodes)
        if result:
            (out / (name + '.xml')).write_bytes(xml)
            return result
        time.sleep(0.5)
    (out / (name + '-timeout.xml')).write_bytes(xml)
    (out / (name + '-timeout-source.json')).write_text(json.dumps(cache_source()), encoding='utf-8')
    raise ValueError('Missing native screen ' + name)


def control(out, name, text, selected=None, recover_launch=False):
    previous = None
    def settled(nodes):
        nonlocal previous
        if text == 'No listed rate' and any(label(n) == 'Filter \u00b7 Loading' for n in nodes):
            previous = None
            return None
        target = next((n for n in nodes if label(n) == text and n.get('clickable') == 'true'
                       and n.get('enabled') == 'true' and n.get('visible-to-user') != 'false'
                       and (selected is None or n.get('selected') == selected)), None)
        bounds = rect(target) if target is not None else None
        stable = bounds is not None and bounds == previous
        previous = bounds
        return target if stable else None
    return wait_screen(out, name, settled, recover_launch=recover_launch)



def check_rows(nodes, expected):
    rows = {}
    for n in nodes:
        rid = resource(n)
        if not rid.startswith('product-unlisted:') or n.get('clickable') != 'true' or n.get('visible-to-user') == 'false':
            continue
        key = unquote(rid.removeprefix('product-unlisted:'))
        if key not in expected or key in rows:
            raise ValueError('Unexpected or duplicate native unpriced product ' + key)
        display = expected[key]
        observed = label(n)
        if not all(display.get(field) and display[field].casefold() in observed.casefold() for field in ('name', 'provider')):
            raise ValueError('Native card has the wrong lender or product name: ' + key)
        rows[key] = observed
    return rows


def edition_view(xml, marker):
    containers = [n for n in ET.fromstring(xml).iter('node') if n.get('package') == PACKAGE
                  and resource(n.attrib) == marker and n.get('visible-to-user') != 'false']
    if len(containers) != 1:
        raise ValueError('Unpriced cards are not bound to the requested verified edition and page')
    return [n.attrib for n in containers[0].iter('node') if n.get('package') == PACKAGE]


def cache_source():
    # Only publication metadata is relevant to an unpriced filter result.
    try:
        meta = json.loads(adb('exec-out', 'cat', '/data/user/0/' + PACKAGE + '/files/payload/core-meta.json'))
        return {'coreSha': meta.get('coreSha'), 'detailsSha': meta.get('detailsSha')}
    except (OSError, subprocess.SubprocessError, ValueError) as error:
        return {'error': str(error)}


def observe_cache(out, core_sha, details_sha):
    # Rendering verified details can precede the asynchronous disk write. Preserve
    # all actual cache observations, including a delayed or conflicting digest.
    observations = []
    deadline = time.monotonic() + 65
    while True:
        observation = cache_source()
        observations.append(observation)
        (out / 'cache-observations.json').write_text(json.dumps(observations), encoding='utf-8')
        if (observation.get('coreSha'), observation.get('detailsSha')) == (core_sha, details_sha):
            return
        if time.monotonic() >= deadline:
            raise ValueError('Disk metadata did not confirm the verified edition rendered by the unpriced list')
        time.sleep(2)


def run(args):
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    day = index['latest_date']
    core, source = edition(index, day)
    manifest = json.loads(verified(fetch(DELIVERY + source['tag'] + '/manifest.json'), index['revision_heads'][day]['manifest_sha256']))
    asset = manifest['files']['details']
    if not re.fullmatch(r'[\w.-]+\.json\.gz', asset['name']) or asset['url'] != source['url'].rsplit('/', 1)[0] + '/' + asset['name']:
        raise ValueError('Invalid details asset identity')
    compressed = verified(fetch(DELIVERY + source['tag'] + '/' + asset['name']), asset['sha256'])
    if len(compressed) != asset['bytes']:
        raise ValueError('Details size differs')
    details = json.loads(gzip.decompress(compressed))
    expected = published_keys(core, details)
    mode = os.environ.get('DISPLAY_WEBSITE')
    if mode:
        if mode not in ('off', 'on'):
            raise ValueError('Invalid website filter mode')
        targets = website_population(index, day, source, expected, out, details)
        if mode == 'on':
            expected = {key: item for key, item in expected.items() if key in targets}
        establish_website_mode(mode, out)
    installed = adb('shell', 'pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    apk_sha = hashlib.sha256(args.apk.read_bytes()).hexdigest()
    if apk_sha != hashlib.sha256(adb('exec-out', 'cat', installed)).hexdigest():
        raise ValueError('The installed APK differs')
    if not mode:
        adb('shell', 'am', 'start', '-S', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
    tap(control(out, 'savings-tab', 'Savings', recover_launch=True))
    def showing_savings(nodes):
        if any(resource(n) == 'rate-card-Savings' for n in nodes):
            return True
        # The installation banner may move the tabs between hierarchy capture and tap.
        # Retry only when Android positively reports that another section is selected.
        other = any(n.get('selected') == 'true' and label(n) in ('Home loans', 'Term deposits') for n in nodes)
        savings = next((n for n in nodes if other and label(n) == 'Savings' and n.get('clickable') == 'true'
                       and n.get('enabled') == 'true' and n.get('selected') != 'true'), None)
        if savings is not None:
            tap(savings)
        return False
    wait_screen(out, 'priced-savings', showing_savings, 240)
    tap(control(out, 'filters', 'Temporary filters'))
    tap(control(out, 'unpriced-control', 'No listed rate'))
    total = len(expected)
    tap(control(out, 'verified-unpriced-count', f"Show {total:,} {'product' if total == 1 else 'products'}"))
    if total:
        wait_screen(out, 'unpriced-handset', lambda nodes: check_rows(nodes, expected))
    else:
        wait_screen(out, 'empty-unpriced', lambda nodes: any(label(n) in ('No products', 'No matches') for n in nodes)
                    and not check_rows(nodes, expected))
    (out / 'handset.png').write_bytes(adb('exec-out', 'screencap', '-p'))
    adb('shell', 'wm', 'size', '720x4800')
    def marker(page):
        return json.dumps(['unlisted-catalogue', source['tag'], source['sha256'], asset['sha256'], 'Savings', page], separators=(',', ':'))
    seen, pages = {}, []
    offset = 0
    with ZipFile(out / 'native-pages.zip', 'w', ZIP_DEFLATED) as archive:
        while offset < total:
            expected_marker = marker(len(pages) + 1)
            def next_page(nodes):
                if mode and not website_control(nodes, mode == 'on'):
                    return None
                if not any(resource(n) == expected_marker for n in nodes):
                    return None
                for n in nodes:
                    m = re.fullmatch(r'([\d,]+)–([\d,]+) / ([\d,]+) products?', label(n))
                    if m:
                        lo, hi, count = (int(v.replace(',', '')) for v in m.groups())
                        if lo == offset + 1 and count == total:
                            rows = check_rows(nodes, expected)
                            if len(rows) == hi - lo + 1:
                                return hi, rows, nodes
                return None
            tag = 'products-' + str(offset + 1)
            archive.writestr(tag + '-ime.txt', keyboard_hidden())
            hi, rows, nodes = wait_screen(out, tag, next_page)
            native_page = (out / (tag + '.xml')).read_bytes()
            if check_rows(edition_view(native_page, expected_marker), expected) != rows:
                raise ValueError('An unpriced card was outside the edition-bound list')
            if any(not (0 <= rect(n)[0] < rect(n)[2] <= 720 and 0 < rect(n)[1] < rect(n)[3] < 4800)
                   for n in nodes if resource(n).startswith('product-unlisted:')):
                raise ValueError('An unpriced card is clipped at the display edge')
            if set(rows).intersection(seen) or not offset < hi <= total:
                raise ValueError('Duplicate product or invalid page range')
            archive.writestr(tag + '-ime-after.txt', keyboard_hidden())
            archive.writestr(tag + '.xml', (out / (tag + '.xml')).read_bytes())
            seen.update(rows)
            pages.append(dict(first=offset + 1, last=hi, keys=list(rows)))
            offset = hi
            if hi < total:
                tap(next(n for n in nodes if label(n) == 'Next page' and n['enabled'] == 'true'))
            elif not any(label(n) == 'Next page' and n.get('enabled') == 'false' for n in nodes):
                raise ValueError('Last page has no disabled Next control')
    if not total:
        edition_view((out / 'empty-unpriced.xml').read_bytes(), marker(1))
    if set(seen) != set(expected):
        raise ValueError('Unpriced Savings product identities are missing')
    observe_cache(out, source['sha256'], asset['sha256'])
    result = dict(websiteMode=mode, status='matched', sourceSha=args.source_sha, apkSha256=apk_sha, tag=source['tag'],
                  coreSha256=source['sha256'], detailsSha256=asset['sha256'], expectedProducts=total,
                  observedProducts=len(seen), pages=pages, observed=seen, missing=[], extra=[])
    (out / 'summary.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--apk', type=Path, required=True)
    parser.add_argument('--source-sha', required=True)
    parser.add_argument('--out', type=Path, required=True)
    run(parser.parse_args())
