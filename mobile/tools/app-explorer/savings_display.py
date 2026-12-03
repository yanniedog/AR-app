"""Scroll the installed app and reconcile visible Savings tier text to an immutable core."""
import argparse
import hashlib
import json
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from decimal import Decimal
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from rate_sources import DELIVERY, edition, fetch

PACKAGE = 'com.eyex.australianrates'


def adb(*args):
    return subprocess.check_output(['adb', *args], timeout=45)


def diagnostic(*args):
    try:
        return subprocess.run(['adb', *args], timeout=20, stdout=subprocess.PIPE,
                              stderr=subprocess.STDOUT, check=False).stdout
    except (OSError, subprocess.TimeoutExpired) as error:
        return str(error).encode()


def hierarchy():
    for attempt in range(4):
        # A failed dump must not replay the preceding viewport.
        adb('shell', 'rm', '-f', '/data/local/tmp/ar-savings.xml')
        result = adb('shell', 'uiautomator', 'dump', '--compressed', '/data/local/tmp/ar-savings.xml')
        if b'dumped to' in result.lower():
            xml = adb('exec-out', 'cat', '/data/local/tmp/ar-savings.xml')
            if b'</hierarchy>' in xml:
                root = ET.fromstring(xml)
                return xml, [node.attrib for node in root.iter('node') if node.get('package') == PACKAGE]
        time.sleep(0.5)
    raise RuntimeError('Android did not return a fresh complete hierarchy')


def resource(node):
    return node['resource-id'].removeprefix(PACKAGE + ':id/')


def rect(node):
    return tuple(map(int, re.findall(r'-?\d+', node['bounds'])))


def tap_when(label, matches, archive):
    deadline = time.monotonic() + 125
    while time.monotonic() < deadline:
        xml, nodes = hierarchy()
        target = next((node for node in nodes if node['enabled'] == 'true' and
                       node['clickable'] == 'true' and matches(node)), None)
        if target:
            archive.writestr(label + '.xml', xml)
            x, y, right, bottom = rect(target)
            adb('shell', 'input', 'tap', str((x + right) // 2), str((y + bottom) // 2))
            return
    raise RuntimeError('Could not tap ' + label)


def exact_percent(rate):
    if rate is None or rate == '':
        return None
    number = Decimal(str(rate))
    if not number.is_finite() or number < 0:
        return None
    return number if number > 1 else number * 100


def matches_text(text, row):
    label, separator, amount = text.rpartition(' · Advertised rate · ')
    if not separator or label.casefold() != (row['product_name'] + ' · ' + row['provider']).casefold():
        return False
    expected = exact_percent(row.get('rate'))
    if expected is None:
        return amount == 'Unknown'
    return bool(re.fullmatch(r'[0-9]+(?:\.[0-9]+)?%', amount)) and Decimal(amount[:-1]) == expected


def verify(args):
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    core, source = edition(index, args.day or index['latest_date'])
    term = args.query.casefold()
    rows = [row for row in core['sections'][args.section]['rates'] if
            term in row['provider'].casefold() or term in row['product_name'].casefold()]
    expected = {(row['product_key'], row.get('rate_index')): row for row in rows}
    if len(expected) != len(rows) or (not rows and not term):
        raise ValueError('The edition has missing or ambiguous deposit tier identities')
    installed = adb('shell', 'pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    digest = hashlib.sha256(adb('exec-out', 'cat', installed)).hexdigest()
    if digest != hashlib.sha256(args.apk.read_bytes()).hexdigest():
        raise ValueError('The installed APK differs from the supplied APK')
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    receipt = {'section': args.section, 'query': args.query, 'edition': source, 'apkSha256': digest, 'sourceSha': args.source_sha,
               'expectedProducts': len({key for key, _ in expected}), 'expectedTiers': len(rows)}
    seen, errors = {}, {}
    if not rows:
        receipt.update(status='no published tiers for this query', observedTiers=0, observedProducts=0)
        (out / 'summary.json').write_text(json.dumps(receipt, indent=2), encoding='utf-8')
        return
    try:
        with ZipFile(out / 'native-hierarchies.zip', 'w', ZIP_DEFLATED) as archive:
            adb('shell', 'am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
            tab = 'Savings' if args.section == 'Savings' else 'Term deposits'
            tap_when('section', lambda n: n['content-desc'] == tab or n['text'] == tab, archive)
            tap_when('all-products', lambda n: resource(n) == 'open-deposit-catalogue', archive)
            tap_when('all-rates', lambda n: resource(n) == 'open-published-deposit-tiers', archive)
            if args.query:
                if not re.fullmatch(r'[A-Za-z0-9 ]+', args.query):
                    raise ValueError('Android search input requires letters, digits and spaces')
                tap_when('search', lambda n: n['class'] == 'android.widget.EditText', archive)
                adb('shell', 'input', 'text', args.query.replace(' ', '%s'))
                adb('shell', 'input', 'keyevent', 'KEYCODE_ENTER')
            previous, same = None, 0
            # Allow two unchanged viewports after traversing even a one-tier result.
            for page in range(1, 2 * len(expected) + 3):
                xml, nodes = hierarchy()
                archive.writestr(f'viewport-{page:04}.xml', xml)
                if page == 1 or page % 20 == 0:
                    memory = diagnostic('shell', 'dumpsys', 'meminfo', PACKAGE)
                    archive.writestr(f'memory-{page:04}.txt', memory)
                lists = [n for n in nodes if resource(n) == f"published-deposit-tiers-{args.section}-{source['sha256']}"]
                if len(lists) != 1:
                    raise ValueError('Visible tier list is missing or bound to a different section or core')
                left, top, right, bottom = rect(lists[0])
                current = []
                for node in nodes:
                    if not resource(node).startswith('["published-deposit-tier",'):
                        continue
                    x, y, r, b = rect(node)
                    if not (left <= x < r <= right and top < y < b < bottom):
                        continue
                    _, key, index = json.loads(resource(node))
                    tier = key, index
                    current.append(tier)
                    # Read visible TextView characters, never a hidden accessibility label.
                    text = node['text']
                    row = expected.get(tier)
                    if not row or node['class'] != 'android.widget.TextView' or not matches_text(text, row):
                        errors[tier] = {'key': tier, 'viewport': page, 'displayed': text,
                                        'publishedRow': row}
                    seen.setdefault(tier, {'productKey': key, 'rateIndex': index, 'text': text, 'viewport': page, 'bounds': [x, y, r, b]})
                if not current:
                    raise ValueError('Viewport contained no complete native rate text')
                if page == 1:
                    (out / 'first.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                if page == 1 or page % 20 == 0:
                    print(f'Viewport {page}: {len(seen)} / {len(expected)} tier identities', flush=True)
                same = same + 1 if current == previous else 0
                if same >= 2:
                    (out / 'last.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                    receipt['viewports'] = page
                    break
                previous = current
                x, height = (left + right) // 2, bottom - top
                adb('shell', 'input', 'swipe', str(x), str(top + height * 4 // 5),
                    str(x), str(top + height // 4), '1000')
            else:
                raise ValueError('Did not reach the end of the tier list')
    except Exception as error:
        receipt['failure'] = str(error)
        (out / 'failure.png').write_bytes(diagnostic('exec-out', 'screencap', '-p'))
        (out / 'android-exit-info.txt').write_bytes(diagnostic('shell', 'dumpsys', 'activity', 'exit-info', PACKAGE))
        (out / 'android-crash.txt').write_bytes(diagnostic('logcat', '-b', 'crash', '-d', '-v', 'threadtime'))
        events = diagnostic('logcat', '-b', 'events', '-d', '-v', 'threadtime').splitlines()
        (out / 'android-events.txt').write_bytes(b'\n'.join(line for line in events if
            PACKAGE.encode() in line or b'am_low_memory' in line))
        raise
    finally:
        receipt.update(observedProducts=len({key for key, _ in seen}), observedTiers=len(seen),
                       missing=[list(k) for k in expected if k not in seen], differences=list(errors.values()))
        (out / 'observed.json').write_text(json.dumps(list(seen.values()), ensure_ascii=False, indent=2), encoding='utf-8')
        (out / 'summary.json').write_text(json.dumps(receipt, ensure_ascii=False, indent=2), encoding='utf-8')
    if receipt['missing'] or errors:
        raise ValueError(f"{len(receipt['missing'])} missing identities, {len(errors)} differing tier rows")
    print(f"Verified {receipt['observedProducts']} products and {len(seen)} visible tier texts.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apk', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--source-sha', required=True)
    parser.add_argument('--day')
    parser.add_argument('--section', choices=['Savings', 'TD'], default='Savings')
    parser.add_argument('--query', default='')
    verify(parser.parse_args())
