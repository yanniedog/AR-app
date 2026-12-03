"""Compare actual phone geometry and all visible rate-card identities at each priced checkpoint."""
import json
import re
import subprocess
import sys
from pathlib import Path


PACKAGE = 'com.eyex.australianrates'
# The trusted session also visits quote/detail screens without a list of priced rows.
CHECKPOINTS = (
    'open app', 'scroll rates 1', 'scroll rates 2', 'scroll rates back',
    'switch to savings and see a priced account', 'switch to term deposits and see a priced offer',
    'switch to home loans', 'open term deposits', 'verify term deposit rates', 'restore home loans',
    'open savings search', 'verify Macquarie result', 'clear query and restore results',
)


def write(path, value):
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')


def read(path):
    return json.loads(path.read_bytes())


def get_device(directory, phase):
    commands = {
        'size': ['wm', 'size'], 'density': ['wm', 'density'],
        'system': ['getprop', 'ro.build.fingerprint'], 'fonts': ['settings', 'get', 'system', 'font_scale'],
        'navigation': ['cmd', 'overlay', 'list', 'android'],
        'displays': ['dumpsys', 'window', 'displays'],
    }
    raw = {key: subprocess.run(['adb', 'shell', *command], check=True, capture_output=True,
                               text=True, timeout=30).stdout.strip() for key, command in commands.items()}
    write(directory / ('system-viewport-' + phase + '.json'), raw)


def profile(raw):
    def effective(key):
        matches = re.findall(r'(?:Physical|Override) ' + key + r': (\S+)', raw[key])
        return matches[-1] if matches else None
    if effective('size') != '720x1600' or effective('density') != '320' or raw['fonts'] != '1.0' or not raw['system']:
        raise ValueError('Unexpected Android display size, density, font scale or image')
    system_bars = {}
    for kind in ('statusBars', 'navigationBars'):
        # AOSP 34/35 InsetsSource dumps may prefix frames with mFrame or frame.
        frames = sorted(set(re.findall(r'\btype=' + kind + r'\s+frame=(\[-?\d+,-?\d+\]\[-?\d+,-?\d+\])', raw['displays'])))
        if not frames:
            raise ValueError('Missing Android inset for ' + kind)
        system_bars[kind] = frames
    overlays = sorted(line.strip() for line in raw['navigation'].splitlines() if line.strip().startswith('[x]'))
    if not any('navbar.gestural' in line for line in overlays):
        raise ValueError('Gesture navigation overlay unavailable')
    return dict(size=raw['size'], density=raw['density'], image=raw['system'], fonts=raw['fonts'],
                overlays=overlays, systemBars=system_bars)


def observe(capture, step):
    size, nodes = capture['size'], capture['nodes']
    if size != [720, 1600] or step.get('keyboardMeasurement') != 'measured':
        raise ValueError('Missing measured viewport for ' + step['name'])
    keyboard = step.get('keyboardBounds')
    bodies = [node['bounds'] for node in nodes if node['pkg'] == PACKAGE and node['cls'] == 'ScrollView'
              and node['scrollable'] and node['bounds'][3] - node['bounds'][1] > 120]
    if len(bodies) != 1:
        raise ValueError('No unique native financial list for ' + step['name'])
    body = bodies[0]
    anchors = []
    for index, node in enumerate(nodes):
        # Compact Mortgage exposes a labelled price button and a separate keyed Save action.
        card = node['id'].startswith('rate-card-') or (node['clickable'] and ', Tier #' in node['desc']
                and ', Comparison rate ' in node['desc'])
        if node['pkg'] != PACKAGE or not node['enabled'] or not card:
            continue
        x, y, right, bottom = node['bounds']
        if not (body[0] <= x < right <= body[2] and body[1] <= y < bottom <= body[3]):
            continue
        if keyboard and x < keyboard[2] and right > keyboard[0] and bottom > keyboard[1] and y < keyboard[3]:
            continue
        if not node['desc'] or not node['clickable']:
            raise ValueError('Unidentified financial card at ' + step['name'])
        # A priced button can remain visible while its narrower Save sibling is
        # clipped by the list edge. Identify it in the same compact row using its
        # complete native price label and tier. Visibility belongs to the price.
        tier = re.search(r', Tier #(\d+)(?:,|$)', node['desc'])
        keyed = []
        for sibling in nodes[index + 1:]:
            if sibling['id'] == 'compact-product-row' or sibling['id'].startswith('rate-card-'):
                break
            if sibling['pkg'] == PACKAGE and sibling['id'].startswith('rate-save:'):
                price_label = re.match(r'^(.+?, (?:Comparison rate|Advertised rate|Rate|Public payable rate|'
                                       r'Calculated payable rate|Last verified pricing) [0-9,.]+%)', node['desc'])
                identity = re.sub(r'^(?:Save|Remove), ', '', sibling['desc'])
                if not (tier and price_label and (identity == price_label[1] or identity.startswith(price_label[1] + ','))
                        and sibling['id'].endswith(':' + tier[1])):
                    raise ValueError('Contradictory native tier identity at ' + step['name'])
                keyed.append(sibling['id'])
                break
        # The virtualized Android tree sometimes ends at the price itself. Preserve
        # that complete visible label and tier; the frozen-edition judge still requires
        # a unique product/tier match for every displayed price on both phones.
        anchors.append((y, x, keyed[0] if keyed else node['id'], node['desc']))
    if not anchors:
        raise ValueError('No unobscured financial card at ' + step['name'])
    return dict(body=body, keyboard=keyboard, cards=[[rid, desc] for _, _, rid, desc in sorted(anchors)])


def screen_observations(directory):
    report = read(directory / 'report.json')
    result = {}
    for step in report['steps']:
        name = step['name']
        if name not in CHECKPOINTS:
            continue
        if name in result or not re.fullmatch(r'\d+-[a-z0-9-]+', step['slug']):
            raise ValueError('Duplicate or invalid measured checkpoint ' + name)
        result[name] = observe(read(directory / 'ui' / (step['slug'] + '.nodes.json')), step)
    if set(result) != set(CHECKPOINTS):
        raise ValueError('Required financial screen missing')
    return result


def compare_viewports(root):
    from paired_financial_drag import verify_drags
    from paired_financial_anchor_evidence import verify_anchors
    comparisons = {}
    for role in ('base', 'candidate'):
        directory = root / role
        verify_drags(directory)
        measurements = {phase: profile(read(directory / ('system-viewport-' + phase + '.json')))
                        for phase in ('before', 'after')}
        measurements['screens'] = screen_observations(directory)
        comparisons[role] = measurements
    write(root / 'viewport-comparison.json', comparisons)
    for phase in ('before', 'after'):
        if comparisons['base'][phase] != comparisons['candidate'][phase]:
            raise ValueError('Different native Android display configurations ' + phase + ' session')
    comparisons['nativeAnchors'] = verify_anchors(root)
    write(root / 'viewport-comparison.json', comparisons)
    differences = [name for name in CHECKPOINTS if comparisons['base']['screens'][name] != comparisons['candidate']['screens'][name]]
    if differences:
        raise ValueError('Native financial viewport or visible ordered cards differ at ' + ', '.join(differences))


if __name__ == '__main__':
    get_device(Path(sys.argv[1]), sys.argv[2])
