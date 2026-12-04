"""Align a real Rates list to a visible product/tier only after the ordinary gesture was recorded."""
import hashlib
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from xml.etree import ElementTree as ET

from paired_financial_android import bounds, keyboard
from paired_financial_drag import drag_data
from paired_financial_viewport import PACKAGE, read, write


TARGETS = {
    'scroll rates 1': ('open app', 3, 215),
    # Continue below the prior measured rows so the next original gesture's
    # trailing card receives a canonical tier identity and bank measurement.
    'scroll rates 2': ('scroll rates 1', 4, 71),
    'scroll rates back': ('open app', 3, None),
    'verify term deposit rates': ('open term deposits', 3, 71),
}
TOLERANCE = 8
MAX_CORRECTIONS = 6


def list_body(nodes):
    choices = [n['bounds'] for n in nodes if n['pkg'] == PACKAGE and n['scrollable'] and n['cls'] == 'ScrollView'
               and n['bounds'][3] - n['bounds'][1] > 120]
    if len(choices) != 1:
        raise ValueError('Need one observable native Rates list')
    return choices[0]


def fully_inside(rect, body, height):
    left, top, right, bottom = rect
    return body[0] <= left < right <= body[2] and body[1] < top < bottom < body[3] and bottom - top >= height


def complete_rows(nodes, body):
    """Use actual native card and Save siblings, rejecting clipped or ambiguous targets."""
    items = []
    price = None
    for node in nodes:
        if node['pkg'] != PACKAGE:
            continue
        rid, label = node['id'], node['desc']
        if rid == 'compact-product-row':
            price = None
        if node['enabled'] and node['clickable'] and ', Tier #' in label and (rid.startswith('rate-card-') or ', Comparison rate ' in label):
            price = node
        if not node['enabled'] or not rid.startswith('rate-save:') or price is None:
            continue
        tier = re.search(r', Tier #(\d+)(?:,|$)', price['desc'])
        metric = re.match(r'^(.+?, (?:Comparison rate|Advertised rate|Rate|Public payable rate|'
                          r'Calculated payable rate|Last verified pricing) [0-9,.]+%)', price['desc'])
        saved = re.sub(r'^(?:Save|Remove), ', '', label)
        if (tier and rid.endswith(':' + tier[1]) and metric and
                (saved == metric[1] or saved.startswith(metric[1] + ',')) and
                fully_inside(node['bounds'], body, 90) and fully_inside(price['bounds'], body, 110)):
            items.append((node['bounds'][1], rid))
        price = None
    if len({rid for _, rid in items}) != len(items):
        raise ValueError('Duplicate native stable anchor')
    return sorted(items)


def normal_nodes(xml):
    result = []
    for node in ET.fromstring(xml).iter('node'):
        if node.get('package') != PACKAGE:
            continue
        result.append(dict(pkg=PACKAGE, id=(node.get('resource-id') or '').split(':id/')[-1],
                           cls=(node.get('class') or '').split('.')[-1], desc=node.get('content-desc') or '',
                           enabled=node.get('enabled') == 'true', clickable=node.get('clickable') == 'true',
                           scrollable=node.get('scrollable') == 'true',
                           bounds=list(bounds(node))))
    return result


def run_adb(real, *args):
    return subprocess.run([real, *args], check=True, capture_output=True, timeout=10).stdout


def observation(real, directory, folder, number, anchor):
    stem = folder / f'{number:02d}'
    xml_path, png_path = stem.with_suffix('.xml'), stem.with_suffix('.png')
    device_path = '/sdcard/paired_financial_anchor.xml'
    # Clearing only our test-owned device dump prevents a failed capture reusing an earlier tree.
    run_adb(real, 'shell', 'rm', '-f', device_path)
    message = run_adb(real, 'shell', 'uiautomator', 'dump', '--compressed', device_path)
    if b'dumped to' not in message.lower():
        raise ValueError('Android did not produce a fresh native hierarchy')
    xml = run_adb(real, 'exec-out', 'cat', device_path)
    png = run_adb(real, 'exec-out', 'screencap', '-p')
    if not png.startswith(b'\x89PNG\r\n\x1a\n'):
        raise ValueError('Missing native anchor screenshot')
    xml_path.write_bytes(xml)
    png_path.write_bytes(png)
    display = run_adb(real, 'shell', 'dumpsys', 'window', 'displays').decode(errors='replace')
    ime, _, source = keyboard(display)
    windows = run_adb(real, 'shell', 'dumpsys', 'window', 'windows').decode(errors='replace')
    focus = next((line.strip() for line in (windows + '\n' + display).splitlines() if 'mCurrentFocus=' in line), '')
    if ime or PACKAGE + '/' not in focus:
        raise ValueError('Native anchor requires foreground Rates and a hidden keyboard')
    nodes = normal_nodes(xml)
    body = list_body(nodes)
    complete = {rid: top for top, rid in complete_rows(nodes, body)}
    return dict(xml=xml_path.relative_to(directory).as_posix(), png=png_path.relative_to(directory).as_posix(),
                xmlSha256=hashlib.sha256(xml).hexdigest(), pngSha256=hashlib.sha256(png).hexdigest(), body=body,
                top=complete.get(anchor), keyboardVisible=ime, imeSource=source, focusedWindow=focus,
                atMs=time.time_ns() // 1_000_000), nodes


def correction_target(top, target, nodes, anchor, body, loss):
    if top is not None:
        distance = target - top
    else:
        # Accessibility may expose the clipped rectangle on the opposite side of
        # either list edge. Use the same tier's measured position for recovery.
        hits = [n['bounds'] for n in nodes if n['id'] == anchor and n['enabled']]
        if len(hits) != 1:
            raise ValueError('Cannot locate the selected native tier for correction')
        _, start, _, end = hits[0]
        # Its price can meet the clip edge even when the Save button is inside.
        # Use the same stable button only to drive correction. Acceptance still
        # requires its complete, interior, enabled price and Save siblings.
        measured = end - 96 if start <= body[1] else start
        distance = target - measured
    pixels = min(abs(distance) + loss, body[3] - body[1] - 48)
    return ('up' if distance > 0 else 'down'), max(20, pixels)


def calibration_events(nodes, direction, pixels):
    drag = drag_data(dict(size=[720, 1600], nodes=nodes), direction, pixels)
    x, first, last = drag['x'], drag['first'], drag['last']
    # Calibration is distinct from the timed user swipe. Feed slow, distinct
    # coordinates to the scroll view so velocity tracking also sees its stop.
    steps = (pixels + 7) // 8
    positions = [first + (last - first) * i // steps for i in range(1, steps + 1)]
    events = [f'input motionevent DOWN {x} {first}']
    for y in positions:
        events.extend(['sleep 0.06', f'input motionevent MOVE {x} {y}'])
    for y in [last - 1, last, last - 1, last]:
        events.extend(['sleep 0.10', f'input motionevent MOVE {x} {y}'])
    return [*events, 'sleep 0.12', f'input motionevent UP {x} {last}']


def align(directory, real):
    script = read(directory / 'session-script.json')
    captures = sorted((directory / 'ui').glob('*.nodes.json'))
    index = len(captures)
    if index < 1 or index >= len(script) or not script[index].get('pairedNativeAnchor'):
        raise ValueError('Unexpected paired native anchor request')
    checkpoint = script[index]['name']
    if checkpoint not in TARGETS or script[index-1]['name'] != 'gesture: ' + checkpoint:
        raise ValueError('Paired anchor must follow its recorded real gesture')
    reference, ordinal, offset = TARGETS[checkpoint]
    names = [step['name'] for step in script[:index]]
    if names.count(reference) != 1:
        raise ValueError('Missing unique reference exposure')
    ref_file = captures[names.index(reference)]
    reference_nodes = read(ref_file)['nodes']
    ref_body = list_body(reference_nodes)
    rows = complete_rows(reference_nodes, ref_body)
    if len(rows) < ordinal:
        raise ValueError(f'{reference} did not show {ordinal} complete priced tiers')
    reference_top, anchor = rows[ordinal - 1]
    previous = captures[-1]
    body = list_body(read(previous)['nodes'])
    target = body[1] + (reference_top - ref_body[1] if offset is None else offset)
    entry = dict(checkpoint=checkpoint, referenceSlug=ref_file.name.removesuffix('.nodes.json'),
                 gestureSlug=previous.name.removesuffix('.nodes.json'), anchorId=anchor, referenceTop=reference_top,
                 targetTop=target, body=body, observations=[], corrections=[], tolerancePx=TOLERANCE)
    ledger = directory / 'financial-anchors.json'
    entries = read(ledger) if ledger.exists() else []
    if any(item['checkpoint'] == checkpoint for item in entries):
        raise ValueError('Repeated paired native anchor')
    entries.append(entry)
    write(ledger, entries)
    folder = directory / 'anchors' / previous.name.removesuffix('.nodes.json')
    folder.mkdir(parents=True, exist_ok=False)
    loss = 16  # Android's touch slop is learnt from each measured subsequent displacement.
    for number in range(MAX_CORRECTIONS + 1):
        sample, nodes = observation(real, directory, folder, number, anchor)
        entry['observations'].append(sample)
        write(ledger, entries)
        if sample['body'] != body:
            raise ValueError('Viewport changed during native anchor alignment')
        top = sample['top']
        if top is not None and abs(top - target) <= TOLERANCE:
            return
        if number == MAX_CORRECTIONS:
            break
        previous_correction = entry['corrections'][-1] if entry['corrections'] else None
        if top is not None and previous_correction and previous_correction['fromTop'] is not None:
            moved = abs(previous_correction['fromTop'] - top)
            loss = max(0, min(36, previous_correction['pixels'] - moved))
        direction, pixels = correction_target(top, target, nodes, anchor, body, loss)
        events = calibration_events(nodes, direction, pixels)
        move = dict(fromTop=top, pixels=pixels, direction=direction, events=events,
                    startedAtMs=time.time_ns() // 1_000_000)
        entry['corrections'].append(move)
        write(ledger, entries)
        sent = subprocess.run([real, 'shell', ' && '.join(events)], timeout=30)
        move.update(finishedAtMs=time.time_ns() // 1_000_000, returncode=sent.returncode)
        write(ledger, entries)
        sent.check_returncode()
    raise ValueError('Native financial anchor did not converge at ' + checkpoint)


if __name__ == '__main__':
    align(Path(os.environ['PAIRED_NATIVE_DIR']), os.environ['PAIRED_PLATFORM_ADB'])
