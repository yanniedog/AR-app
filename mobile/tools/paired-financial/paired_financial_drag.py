"""Deliver an explicitly requested paired-session drag to the measured native Rates list."""
import hashlib
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

from paired_financial_viewport import PACKAGE, read, write

# The transport runs only for these real input operations in the protected session.
DRAGS = {'scroll rates 1': ('down', 1, 192), 'scroll rates 2': ('down', 1, 192),
         'scroll rates back': ('up', 2, 192), 'verify term deposit rates': ('down', 1, 232)}


def descriptor(script, previous, captures):
    index = int(previous.name.split('-', 1)[0])
    if index < 1 or index >= len(script) or len(captures) != index:
        return None
    step = script[index]
    name = step.get('name', '').removeprefix('gesture: ')
    if name not in DRAGS or step['name'] != 'gesture: ' + name:
        return None
    direction, count, pixels = DRAGS[name]
    if (step.get('boundedFinancialDrag') is not True or step.get('scroll') != direction
            or step.get('times', 1) != count or step.get('scrollFraction') != pixels / 1600 or step.get('tap')):
        raise ValueError('Unexpected paired gesture instruction')
    return step


def drag_data(snapshot, direction, pixels=192):
    size = snapshot['size']
    if size != [720, 1600]:
        raise ValueError('Unexpected paired emulator dimensions')
    bodies = [n['bounds'] for n in snapshot['nodes'] if n['pkg'] == PACKAGE and n['scrollable']
              and n['cls'] == 'ScrollView' and 0 <= n['bounds'][1] < n['bounds'][3] <= size[1]
              and n['bounds'][3] - n['bounds'][1] > 120]
    if len(bodies) != 1:
        raise ValueError('Need a single measured native scroll body')
    left, top, right, bottom = bodies[0]
    x = (left + right) // 2
    span = min(pixels, bottom - top - 48)
    movement = span if direction == 'up' else -span
    first = (top + bottom - movement) // 2
    last = first + movement
    # Closely spaced MOVE samples across Android's initial touch slop make the first
    # live frame reproducible even when the compositor coalesces adjacent events.
    steps = (span + 15) // 16
    points = [first + movement * part // steps for part in range(1, steps + 1)]
    events = [f'input motionevent DOWN {x} {first}', *[f'input motionevent MOVE {x} {y}' for y in points],
              'sleep 0.18', f'input motionevent MOVE {x} {last}', 'sleep 0.12', f'input motionevent UP {x} {last}']
    return dict(body=bodies[0], x=x, first=first, last=last, events=events)


def requested(direction, pixels=192):
    # Original platform swipe from the protected engine on the fixed 720x1600 screen.
    delta = pixels // 2 if direction == 'up' else -(pixels // 2)
    y1, y2 = 880 - delta, 880 + delta
    return f'input swipe 360 {y1} 360 {y2} 300'


def transfer(directory, real, args):
    captures = sorted((directory / 'ui').glob('*.nodes.json'))
    previous = captures[-1] if captures else None
    step = descriptor(read(directory / 'session-script.json'), previous, captures) if previous else None
    action = step['name'].removeprefix('gesture: ') if step else None
    if not step or args != ['shell', requested(step['scroll'], DRAGS[action][2])]:
        # Boundary probes, all unrelated input and ordinary ADB traffic retain their original semantics.
        os.execv(real, [real, *args])
    ledger = directory / 'financial-drags.json'
    entries = read(ledger) if ledger.exists() else []
    done = sum(e['checkpoint'] == step['name'] for e in entries)
    if done >= DRAGS[action][1]:
        raise ValueError('Unexpected extra financial drag before capture')
    data = drag_data(read(previous), step['scroll'], DRAGS[action][2])
    entry = dict(checkpoint=step['name'], previous=previous.name,
                 hierarchySha256=hashlib.sha256(previous.read_bytes()).hexdigest(), requested=args,
                 delivered=data, startedAtMs=time.time_ns() // 1_000_000)
    entries.append(entry)
    write(ledger, entries)
    result = subprocess.run([real, 'shell', ' && '.join(data['events'])], timeout=30)
    entry.update(returncode=result.returncode, finishedAtMs=time.time_ns() // 1_000_000)
    write(ledger, entries)
    result.check_returncode()


def verify_drags(directory):
    script = read(directory / 'session-script.json')
    report = read(directory / 'report.json')
    inputs = read(directory / 'financial-drags.json')
    expected = []
    for index, item in enumerate(script):
        name = item['name'].removeprefix('gesture: ')
        if name not in DRAGS or item['name'] != 'gesture: ' + name:
            continue
        direction, count, pixels = DRAGS[name]
        previous_name = report['steps'][index-1]['slug'] + '.nodes.json'
        if not re.fullmatch(r'\d+-[a-z0-9-]+\.nodes\.json', previous_name) or index <= 0:
            raise ValueError('Missing preceding native capture')
        previous = directory / 'ui' / previous_name
        data = drag_data(read(previous), direction, pixels)
        expected.extend([(item['name'], previous_name, hashlib.sha256(previous.read_bytes()).hexdigest(),
                          ['shell', requested(direction, pixels)], data)] * count)
    actual = [(entry['checkpoint'], entry['previous'], entry['hierarchySha256'], entry['requested'],
               entry['delivered']) for entry in inputs if entry.get('returncode') == 0
              and entry.get('finishedAtMs', 0) >= entry.get('startedAtMs', 1) > 0]
    if len(expected) != sum(count for _, count, _ in DRAGS.values()) or len(inputs) != len(expected) or actual != expected:
        raise ValueError('Missing, extra, or misdirected paired native gesture')


if __name__ == '__main__':
    transfer(Path(os.environ['PAIRED_NATIVE_DIR']), os.environ['PAIRED_PLATFORM_ADB'], sys.argv[1:])
