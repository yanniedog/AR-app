"""Read the exact candidate's online ranking and compare with the frozen source edition."""
import gzip
import hashlib
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import quote

from paired_financial_android import Native, PACKAGE, adb, bounds, shell
from paired_financial_rankings import expected_rows


def sha(data):
    return hashlib.sha256(data).hexdigest()


def verify(sources, apk, output):
    edition = json.loads((sources / 'edition.json').read_bytes())
    assets = json.loads((sources / 'assets.json').read_bytes())['files']

    def frozen(digest):
        blob = (sources / 'bodies' / digest).read_bytes()
        if sha(blob) != digest:
            raise ValueError('Frozen input digest differs')
        return json.loads(gzip.decompress(blob))

    core = frozen(edition['coreSha256'])
    history = frozen(assets['bank_history']['sha256'])
    calendar = frozen(assets['rba_calendar']['sha256'])
    if core['run_date'] != history['run_date']:
        raise ValueError('Core and bank history have different dates')
    if not re.fullmatch(r'emulator-\d+', adb('get-serialno').decode().strip()):
        raise ValueError('Disposable emulator required')
    adb('root')
    adb('wait-for-device')
    if b'Success' not in adb('install', '-r', '-g', str(apk), timeout=180):
        raise ValueError('Installation failed')
    installed = shell('pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    apk_sha = sha(apk.read_bytes())
    if not installed.endswith('/base.apk') or sha(adb('exec-out', 'cat', installed, timeout=120)) != apk_sha:
        raise ValueError('Installed candidate differs')
    if b'Success' not in shell('pm', 'clear', PACKAGE):
        raise ValueError('Cannot start a clean candidate')
    native = Native(output)
    native.open_initial('/bank-behaviour?section=Mortgage')

    def read_cache():
        meta = json.loads(adb('exec-out', 'cat', '/data/user/0/' + PACKAGE + '/files/payload/core-meta.json'))
        manifest = meta['manifest']
        if (meta['coreSha'] != edition['coreSha256'] or manifest['tag'] != edition['tag']
                or any(manifest['files'][k]['sha256'] != assets[k]['sha256'] for k in ('bank_history', 'rba_calendar'))):
            raise ValueError('The online app opened a different edition from the paired financial run')

    def labels(frame):
        return [node.get('text') or node.get('content-desc') for node in frame.nodes]

    def facts_below(frame, identity, facts):
        values = labels(frame)
        if identity not in values:
            return False
        following = [v for v in values[values.index(identity) + 1:] if v and v != identity]
        return len(following) >= 2 and set(following[:2]) == facts

    def tap(value):
        frame = native.wait('control', lambda f: value in labels(f))
        native.tap(next(n for n in frame.nodes if value in (n.get('text'), n.get('content-desc'))))

    def expected(row):
        days, percent = row['days'], row['percent']
        amount = ('No material change' if percent == 0 else 'Opposite direction' if percent < 0 else
                  'Full' if percent == 100 else 'Near full' if abs(percent - 100) <= 4 else
                  'Partial' if percent < 100 else 'Above full')
        speed = 'Announcement day' if days == 0 else f'{days:g} day' + ('' if days == 1 else 's')
        prefix = 'Pass-through so far' if row['partialWindow'] else 'Pass-through'
        return {speed, f'{prefix} · {amount} · {percent}%'}

    checked = []
    for direction, control in [('hike', 'RBA rises'), ('cut', 'RBA cuts')]:
        native.open('/bank-behaviour?section=Mortgage')
        tap(control)
        rows = expected_rows(history, calendar, direction)
        if not rows:
            announcement = False
            for _ in range(45):
                frame = native.snapshot('coverage')
                if {'ANZ · Variable home loans', 'Full · 25 bp · 10 days'} <= set(labels(frame)):
                    announcement = True
                if 'Advertised rates · Insufficient history' in labels(frame):
                    break
                native.scroll(frame)
            else:
                raise ValueError('Missing native coverage status for ' + direction)
            if direction == 'cut' and not announcement:
                raise ValueError('The historical announced cut needs separate lender evidence')
            checked.append(dict(direction=direction, coverage='insufficient', announcement=announcement))
            continue
        measured = [row for row in rows if row['days'] is not None]
        titles = {
            (f"{r['rank']} · {r['bank']}" if 'rank' in r else r['bank']): r for r in rows
        }
        for order, extreme in [('Fastest first', min), ('Slowest first', max)]:
            tap(order)
            days = extreme(row['days'] for row in measured)
            def match(frame):
                visible = [(bounds(n)[1], n.get('text')) for n in frame.nodes if n.get('text') in titles]
                if visible:
                    _, title = min(visible)
                    first = titles[title]
                    if first['days'] == days and facts_below(frame, title, expected(first)):
                        return first

            frame = native.wait('ranked', match, timeout=180)
            row = match(frame)
            checked.append(dict(direction=direction, order=order, **row))
        read_cache()
        key = next(r['product_key'] for r in core['sections']['Mortgage']['rates'] if r['provider'] == row['bank'])
        native.open('/product/' + quote(key, safe=''))
        native.wait('product', lambda f: 'Calculate' in labels(f), timeout=120)
        for _ in range(60):
            frame = native.snapshot('detail')
            if facts_below(frame, f"Timing rank · {row['rank']}", expected(row)):
                break
            native.scroll(frame)
        else:
            raise ValueError('Product details did not show the observed bank response')
        checked[-1]['product'] = key
    read_cache()
    if not any(r.get('product') for r in checked):
        raise ValueError('No measured bank response could be verified')
    receipt = dict(sourceSha=os.environ['SOURCE_SHA'], apkSha256=apk_sha, edition=edition, checks=checked)
    (output / 'rankings.json').write_text(json.dumps(receipt, indent=2), encoding='utf8')


if __name__ == '__main__':
    verify(*(Path(arg) for arg in sys.argv[1:]))
