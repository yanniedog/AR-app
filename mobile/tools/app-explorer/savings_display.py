"""Scroll the installed app and reconcile visible Savings tier text to an immutable core."""
import argparse
import hashlib
import json
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from rate_sources import DELIVERY, edition, fetch

PACKAGE = 'com.eyex.australianrates'


def adb(*args):
    return subprocess.check_output(['adb', *args], timeout=45)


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


def display_value(rate):
    if rate is None or rate == '':
        return 'Unknown'
    number = Decimal(str(rate))
    if number < 0 or not number.is_finite():
        return 'Unknown'
    percent = number if number > 1 else number * 100
    if not percent:
        return '0%'
    precision = Decimal(1).scaleb(percent.adjusted() - 2)
    return format(percent.quantize(precision, rounding=ROUND_HALF_UP), 'f') + '%'


def verify(args):
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    core, source = edition(index, args.day or index['latest_date'])
    rows = core['sections']['Savings']['rates']
    expected = {(row['product_key'], row.get('rate_index')): row for row in rows}
    if len(expected) != len(rows) or not rows:
        raise ValueError('The edition has missing or ambiguous Savings tier identities')
    installed = adb('shell', 'pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    digest = hashlib.sha256(adb('exec-out', 'cat', installed)).hexdigest()
    if digest != hashlib.sha256(args.apk.read_bytes()).hexdigest():
        raise ValueError('The installed APK differs from the supplied APK')
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    receipt = {'edition': source, 'apkSha256': digest, 'sourceSha': args.source_sha,
               'expectedProducts': len({key for key, _ in expected}), 'expectedTiers': len(rows)}
    seen, errors = {}, {}
    try:
        with ZipFile(out / 'native-hierarchies.zip', 'w', ZIP_DEFLATED) as archive:
            adb('shell', 'am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
            tap_when('savings', lambda n: n['content-desc'] == 'Savings' or n['text'] == 'Savings', archive)
            tap_when('all-products', lambda n: resource(n) == 'open-deposit-catalogue', archive)
            tap_when('all-rates', lambda n: resource(n) == 'open-published-deposit-tiers', archive)
            previous, same = None, 0
            for page in range(1, 2 * len(expected) + 1):
                xml, nodes = hierarchy()
                archive.writestr(f'viewport-{page:04}.xml', xml)
                lists = [n for n in nodes if resource(n) == 'published-deposit-tiers-' + source['sha256']]
                if len(lists) != 1:
                    raise ValueError('Visible Savings list is missing or bound to a different core')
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
                    if row:
                        want = ' · '.join([row['product_name'], row['provider'], 'Advertised rate', display_value(row.get('rate'))])
                    if not row or node['class'] != 'android.widget.TextView' or text.casefold() != want.casefold():
                        errors[tier] = {'key': tier, 'viewport': page, 'displayed': text, 'expected': want if row else None}
                    seen.setdefault(tier, {'productKey': key, 'rateIndex': index, 'text': text, 'viewport': page, 'bounds': [x, y, r, b]})
                if not current:
                    raise ValueError('Viewport contained no complete native Savings rate text')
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
                raise ValueError('Did not reach the end of the Savings list')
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
    verify(parser.parse_args())
