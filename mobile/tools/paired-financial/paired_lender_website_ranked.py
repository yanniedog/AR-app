"""Collect normal ranked-list Android evidence for a lender website filter.

The protected runner supplies the authenticated core and its independently
derived per-product lender destinations. Candidate code has no access to the
measurements. Leave full-catalogue mode selected for the common bank session.
"""
import hashlib
import json
import re
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from pathlib import Path
from urllib.parse import unquote
from struct import unpack
from xml.etree import ElementTree as ET

from paired_financial_android import Frame, Native, PACKAGE, bounds, keyboard


def switch(frame, enabled):
    matches = [n for n in frame.nodes if n.get('resource-id') == 'lender-website-available'
               and n.get('class') == 'android.widget.Switch'
               and n.get('content-desc') == 'Lender website available'
               and n.get('checkable') == 'true' and n.get('clickable') == 'true'
               and n.get('checked') == str(enabled).lower()]
    return matches[0] if len(matches) == 1 and not frame.ime_visible else None


def quotes(frame, rows):
    observations = {}
    for node in frame.nodes:
        identity = re.fullmatch(r'rate-save:(.+):(\d+)', node.get('resource-id',''))
        if not identity:
            continue
        key = (unquote(identity[1]),int(identity[2]))
        data = rows.get(key)
        label = node.get('content-desc','')
        price = re.search(r'(?:^|, )(?P<basis>Comparison rate|Advertised rate|Rate) (?P<percent>\d+(?:\.\d+)?)%(?:,|$)',label)
        if data is None or data['product_name'].casefold() not in label.casefold() or not price:
            raise ValueError('Unmatched ranked Android offer identity or price')
        raw = data.get('comparison_rate' if price['basis'] == 'Comparison rate' else 'rate')
        try:
            amount = Decimal(str(raw))
            if not amount.is_finite() or amount < 0:
                raise ValueError('Ranked offer has an invalid source percentage')
            percent = amount * 100 if amount <= 1 else amount
            rounded = percent.quantize(Decimal(1).scaleb(percent.adjusted() - 2),rounding=ROUND_HALF_UP)
            if Decimal(price['percent']) != rounded:
                raise ValueError('Ranked percentage differs from the frozen source and the displayed basis')
        except InvalidOperation as exc:
            raise ValueError('Missing numeric source for ranked offer') from exc
        if key in observations:
            raise ValueError('Duplicate visible ranked offer identity')
        observations[key] = label
    return observations


def sample(native, section, enabled, rows, linked):
    expected = None
    def settled(frame):
        nonlocal expected
        if switch(frame, enabled) is None or any(n.get('text') == 'Updating' for n in frame.nodes):
            expected = None
            return False
        try:
            seen = quotes(frame, rows)
        except ValueError:
            # The prior section can still be visible while the new intent commits.
            expected = None
            return False
        if not seen or (enabled and any(key not in linked for key, _ in seen)):
            expected = None
            return False
        stable = seen == expected
        expected = seen
        return stable
    frame = native.wait(f'{section}-{int(enabled)}-ranked', settled, timeout=120)
    return frame, [{'key':key, 'tier':tier, 'display':value} for (key,tier),value in expected.items()]


def measure(directory, core, destinations):
    directory = Path(directory)
    native = Native(directory)
    recorded = {}
    # The represented rate IDs and prices must be stable over two captures;
    # three real sections' toggles share the same persisted preference.
    for index,section in enumerate(('Mortgage','Savings','TD')):
        rows = {(row['product_key'],row['rate_index']):row for row in core['sections'][section]['rates']}
        route = '/browse?section=' + section
        (native.open_initial if index == 0 else native.open)(route)
        first, included = sample(native,section,True,rows,destinations)
        native.tap(switch(first,True))
        broad, unrestricted = sample(native,section,False,rows,destinations)
        native.tap(switch(broad,False))
        restored, again = sample(native,section,True,rows,destinations)
        if again != included:
            raise ValueError('Restoring the website filter changed the original priced ranked rows')
        recorded[section] = {'on':included,'off':unrestricted,'restored':again,
                             'screens':[first.xml_path.name,broad.xml_path.name,restored.xml_path.name]}
    if not any(row['key'] not in destinations for value in recorded.values() for row in value['off']):
        raise ValueError('No real unlinked ranked offer was observed in full catalogue mode')
    native.tap(switch(restored,True))
    native.open('/browse?section=Mortgage')
    mortgage = {(r['product_key'],r['rate_index']):r for r in core['sections']['Mortgage']['rates']}
    frame,full = sample(native,'Mortgage',False,mortgage,destinations)
    if full != recorded['Mortgage']['off']:
        raise ValueError('Full catalogue scope did not persist across a section switch')
    recorded['commonSession'] = {'fullMortgage':full,'screen':frame.xml_path.name}
    (directory/'observations.json').write_text(json.dumps(recorded,indent=2),encoding='utf-8')
    return recorded

def read_frame(directory, filename):
    if not re.fullmatch(r'[0-9]{4,}-[a-zA-Z0-9-]+[.]xml', filename):
        raise ValueError('Invalid ranked Android evidence filename')
    xml_path = directory / filename
    png_path = xml_path.with_suffix('.png')
    xml, png = xml_path.read_bytes(), png_path.read_bytes()
    receipt = json.loads(xml_path.with_suffix('.json').read_text(encoding='utf-8'))
    if (hashlib.sha256(xml).hexdigest() != receipt['xmlSha256']
            or hashlib.sha256(png).hexdigest() != receipt['pngSha256']
            or not png.startswith(bytes.fromhex('89504e470d0a1a0a0000000d49484452'))
            or not png.endswith(bytes.fromhex('0000000049454e44ae426082'))):
        raise ValueError('Ranked Android screenshot or hierarchy differs from recorded bytes')
    width, height = unpack('>II', png[16:24])
    ime_visible, ime_top, _ = keyboard(receipt['imeInset'])
    if (receipt['size'] != [width,height] or min(width,height) <= 0 or ime_visible
            or PACKAGE + '/' not in receipt['focusedWindow']):
        raise ValueError('Ranked Android result was obscured or has incorrect screen geometry')
    root = ET.fromstring(xml)
    nodes = []
    for node in root.iter('node'):
        if node.get('package') != PACKAGE or node.get('visible-to-user') == 'false':
            continue
        left,top,right,bottom = bounds(node)
        if 0 <= left < right <= width and 0 <= top < bottom <= height:
            nodes.append(node)
    return Frame(root,nodes,width,height,ime_visible,ime_top,xml_path,png_path)


def replay_ranked(directory, core, destinations):
    recorded = json.loads((directory/'observations.json').read_text(encoding='utf-8'))
    sections = ('Mortgage','Savings','TD')
    if set(recorded) != {*sections,'commonSession'}:
        raise ValueError('Incomplete ranked website observations')
    used = set()
    def observe(section, filename, enabled):
        if filename in used:
            raise ValueError('Repeated ranked Android capture')
        used.add(filename)
        frame = read_frame(directory,filename)
        if switch(frame,enabled) is None or any(n.get('text') == 'Updating' for n in frame.nodes):
            raise ValueError('Ranked screen did not show a settled website preference')
        rows = {(r['product_key'],r['rate_index']):r for r in core['sections'][section]['rates']}
        result = quotes(frame,rows)
        if not result or (enabled and any(key not in destinations for key,_ in result)):
            raise ValueError('Ranked membership or source coverage differs')
        return [{'key':key,'tier':tier,'display':label} for (key,tier),label in result.items()]

    for section in sections:
        record = recorded[section]
        if len(record['screens']) != 3:
            raise ValueError('Missing ranked Android screen')
        for name, filename in zip(('on','off','restored'),record['screens']):
            if record[name] != observe(section,filename,name != 'off'):
                raise ValueError('Recorded observations differ from retained ranked Android hierarchy')
        if record['on'] != record['restored']:
            raise ValueError('Ranked results changed after restoring preference')
        full = {(r['key'],r['tier']):r['display'] for r in record['off']}
        for row in record['on']:
            identity = (row['key'],row['tier'])
            if identity in full and full[identity] != row['display']:
                raise ValueError('Displayed ranked financial facts changed between scopes')
    if not any(row['key'] not in destinations for section in sections for row in recorded[section]['off']):
        raise ValueError('Missing real unlinked ranked product')
    common = recorded['commonSession']
    if common['fullMortgage'] != observe('Mortgage',common['screen'],False) or common['fullMortgage'] != recorded['Mortgage']['off']:
        raise ValueError('Different protected common financial session scope')
    return recorded


def frozen_core(sources):
    from paired_financial_measure import SourceArchive, edition_inputs, load
    edition = load(sources / 'edition.json')
    tag = re.fullmatch(r'app-payload-(\d{4}-\d{2}-\d{2})-r\d{6}',edition['tag'])
    if not tag:
        raise ValueError('Invalid frozen website edition')
    core, measured = edition_inputs(SourceArchive(sources,False),tag[1])
    if measured != edition:
        raise ValueError('Different frozen website edition')
    return core


if __name__ == '__main__':
    from paired_financial_website_sources import qualified_destinations
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('sources',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--replay',action='store_true')
    args = parser.parse_args()
    core = frozen_core(args.sources)
    destinations = qualified_destinations(args.sources)
    if not args.replay:
        measure(args.output,core,destinations)
    replay_ranked(args.output,core,destinations)
