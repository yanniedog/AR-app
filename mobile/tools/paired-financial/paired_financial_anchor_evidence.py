"""Recompute native anchor and original gesture evidence from the retained financial session."""
import hashlib
import re
import struct
from collections import defaultdict
from xml.etree import ElementTree

from paired_financial_viewport import CHECKPOINTS, PACKAGE, observe, read

TARGETS = {
    'scroll rates 1': ('open app', 3, 215),
    'scroll rates 2': ('scroll rates 1', 4, 71),
    'scroll rates back': ('open app', 3, None),
    'verify term deposit rates': ('open term deposits', 3, 71),
}


def require(condition, message):
    if not condition:
        raise ValueError('Financial anchor: ' + message)


def side_file(directory, relative):
    path = (directory / relative).resolve()
    require(path.is_relative_to(directory.resolve()) and path.is_file(), 'missing or unbound file')
    return path.read_bytes()


def read_image(data):
    require(data[:8] == b'\x89PNG\r\n\x1a\n' and len(data) > 32
            and data[12:16] == b'IHDR' and struct.unpack('>II', data[16:24]) == (720,1600)
            and data[-8:-4] == b'IEND', 'missing or wrong-size phone screenshot')


def xml_capture(raw):
    nodes = []
    for el in ElementTree.fromstring(raw).iter('node'):
        bounds = re.fullmatch(r'\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]', el.get('bounds',''))
        require(bounds is not None, 'invalid Android bounds')
        nodes.append(dict(pkg=el.get('package'), cls=el.get('class','').split('.')[-1],
                          id=el.get('resource-id','').split(':id/')[-1], desc=el.get('content-desc',''),
                          scrollable=el.get('scrollable') == 'true', clickable=el.get('clickable') == 'true',
                          enabled=el.get('enabled') == 'true', bounds=list(map(int,bounds.groups()))))
    return dict(size=[720,1600], nodes=nodes)


def fully_visible_anchors(capture, screen):
    result = []
    left, top, right, bottom = screen['body']
    for key, claim in screen['cards']:
        if not key.startswith('rate-save:'):
            continue
        def full(node, minimum):
            l,t,r,b = node['bounds']
            return node['pkg'] == PACKAGE and node['enabled'] and node['clickable'] and left <= l < r <= right and top < t < b < bottom and b-t >= minimum
        prices = [n for n in capture['nodes'] if n['desc'] == claim and full(n,110)]
        saves = [n for n in capture['nodes'] if n['id'] == key and full(n,90)]
        if len(prices) == len(saves) == 1:
            result.append((key, saves[0]['bounds'][1]))
    require(len({key for key, _ in result}) == len(result), 'duplicate native reference identity')
    return sorted(result, key=lambda entry: entry[1])


def material(directory, step):
    slug = step['slug']
    require(re.fullmatch(r'\d+-[a-z0-9-]+',slug), 'invalid step path')
    read_image(side_file(directory,'screens/' + slug + '.png'))
    capture = read(directory / 'ui' / (slug + '.nodes.json'))
    return capture, observe(capture, step)


def verify_role(directory):
    report = read(directory / 'report.json')
    steps = {s['name']:s for s in report['steps']}
    receipts = read(directory / 'financial-anchors.json')
    require([r['checkpoint'] for r in receipts] == list(TARGETS), 'missing or reordered anchor')
    result, originals = {}, []
    for receipt in receipts:
        name = receipt['checkpoint']
        reference, ordinal, offset = TARGETS[name]
        ref = steps[reference]
        gesture = steps['gesture: ' + name]
        canonical = steps[name]
        require(receipt['referenceSlug'] == ref['slug'] and receipt['gestureSlug'] == gesture['slug'],
                'unbound session step at ' + name)
        ref_capture, ref_screen = material(directory, ref)
        _, original = material(directory, gesture)
        final_capture, final_screen = material(directory, canonical)
        reference_cards = fully_visible_anchors(ref_capture, ref_screen)
        require(len(reference_cards) >= ordinal and ref_screen['keyboard'] is None, 'missing full reference tier at ' + name)
        key, reference_top = reference_cards[ordinal - 1]
        body = ref_screen['body']
        target = reference_top if offset is None else body[1] + offset
        require(original['body'] == final_screen['body'] == receipt['body'] == body
                and original['keyboard'] is None and final_screen['keyboard'] is None, 'body or keyboard changed')
        require((receipt['anchorId'],receipt['referenceTop'],receipt['targetTop'],receipt['tolerancePx']) ==
                (key,reference_top,target,8), 'wrong reference identity or target')
        final_top = dict(fully_visible_anchors(final_capture,final_screen)).get(key)
        require(final_top is not None and abs(final_top-target) <= 8, 'final session capture missed target')
        times = []
        samples = receipt['observations']
        corrections = receipt['corrections']
        require(len(samples) == len(corrections) + 1, 'missing native correction sample')
        for sample in samples:
            xml = side_file(directory,sample['xml'])
            image = side_file(directory,sample['png'])
            require(hashlib.sha256(xml).hexdigest() == sample['xmlSha256'] and
                    hashlib.sha256(image).hexdigest() == sample['pngSha256'], 'changed native alignment capture')
            read_image(image)
            capture = xml_capture(xml)
            screen = observe(capture,dict(name=name,keyboardMeasurement='measured',keyboardBounds=None))
            measured = dict(fully_visible_anchors(capture,screen)).get(key)
            require(sample['body'] == body == screen['body'] and sample['keyboardVisible'] is False
                    and measured == sample['top'], 'alignment geometry differs from actual Android tree')
            require(PACKAGE + '/' in sample['focusedWindow'] and sample['imeSource'], 'missing foreground or IME evidence')
            times.append(sample['atMs'])
        require(times and all(a<=b for a,b in zip(times,times[1:]))
                and receipt['observations'][-1]['top'] is not None
                and abs(receipt['observations'][-1]['top']-target) <= 8, 'missing terminal alignment sample')
        for index, move in enumerate(corrections):
            require(move['returncode']==0 and move['pixels']>0 and move['direction'] in ('up','down')
                    and move['fromTop'] == samples[index]['top'] and move['events']
                    and times[index] <= move['startedAtMs'] <= move['finishedAtMs'] <= times[index+1],
                    'unsuccessful or unbound correction')
            down = re.fullmatch(r'input motionevent DOWN (\d+) (\d+)',move['events'][0])
            up = re.fullmatch(r'input motionevent UP (\d+) (\d+)',move['events'][-1])
            require(down and up and down[1] == up[1] and abs(int(down[2])-int(up[2])) == move['pixels']
                    and (int(up[2])>int(down[2])) == (move['direction']=='up'), 'correction gesture contradicts receipt')
            if move['fromTop'] is not None:
                require(move['direction'] == ('up' if move['fromTop']<target else 'down'), 'correction moved away from target')
        result[name] = dict(anchorId=key, targetTop=target, finalTop=final_top,
                            initialTop=samples[0]['top'], correctionCount=len(corrections))
        originals.extend(original['cards'])
    canonical_cards = set()
    for name in CHECKPOINTS:
        _, screen = material(directory,steps[name])
        canonical_cards.update((key,claim) for key,claim in screen['cards'] if key.startswith('rate-save:'))
    return result, originals, canonical_cards


def verify_anchors(root):
    roles = {role:verify_role(root / role) for role in ('base','candidate')}
    shared = roles['base'][2] & roles['candidate'][2]
    by_claim = defaultdict(set)
    for key,claim in shared:
        by_claim[claim].add(key)
    for role,(anchors,originals,_) in roles.items():
        for key,claim in originals:
            require(len(by_claim[claim]) == 1 and (not key.startswith('rate-save:') or key in by_claim[claim]),
                    'original visible claim lacks a unique bank-measured canonical identity on both builds: ' + claim)
        for name,entry in anchors.items():
            other = roles['candidate' if role=='base' else 'base'][0][name]
            require(entry['anchorId'] == other['anchorId'] and entry['targetTop'] == other['targetTop'],
                    'two builds used different semantic targets')
    return {role:{'anchors':data[0],'originalCards':data[1]} for role,data in roles.items()}
