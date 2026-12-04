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
        left, top, right, bottom = bounds(node)
        # React Native exposes the Save button and ranked offer as siblings.
        # Match the visual primary price and clickable product by row geometry.
        cards = [card for card in frame.nodes if card.get('clickable') == 'true'
                 and card.get('content-desc','').casefold().startswith(data['product_name'].casefold() + ', ')
                 and bounds(card)[2] <= left and bounds(card)[1] < bottom and top < bounds(card)[3]]
        if len(cards) != 1:
            raise ValueError('Missing or ambiguous visible product control for the saved tier')
        card = cards[0]
        content = card.get('content-desc','')
        if (data['provider'].casefold() not in content.casefold()
                or price[0].strip(', ').casefold() not in content.casefold()):
            raise ValueError('Visible ranked card differs from its provider or selected tier price')
        x1,y1,x2,y2 = bounds(card)
        primary = [n.get('text') for n in frame.nodes if n.get('resource-id') == 'compact-primary-rate'
                   and n.get('class') == 'android.widget.TextView' and x1 <= bounds(n)[0] < bounds(n)[2] <= x2
                   and y1 <= bounds(n)[1] < bounds(n)[3] <= y2]
        if not primary:
            # A control can enter the clipped edge of a scroll container before
            # its native price TextView appears. It is not a measured quote yet.
            scrollers = [bounds(n) for n in frame.nodes if n.get('class') == 'android.widget.ScrollView'
                         and bounds(n)[0] <= left < right <= bounds(n)[2] and bounds(n)[1] <= top < bottom <= bounds(n)[3]]
            if any(y1 == area[1] or y2 == area[3] for area in scrollers):
                continue
        if primary != [price['percent'] + '%']:
            raise ValueError('Visual ranked percentage differs from the same-row saved quote')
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


def witness_provider(rows, destinations):
    providers = {}
    for row in rows.values():
        providers.setdefault(row["provider"], set()).add(row["product_key"])
    # Use a single, directly typeable bank name. Every published TD for this
    # provider must lack a qualifying destination in the same frozen edition.
    options = [name for name, keys in providers.items()
               if re.fullmatch(r"[A-Za-z]{3,}", name) and keys.isdisjoint(destinations)
               and not any(name.casefold() in (row["provider"] + " " + row["product_name"]).casefold()
                           for row in rows.values() if row["product_key"] in destinations)]
    if not options:
        raise ValueError("No independently identifiable unlinked TD lender for native search")
    return min(options, key=lambda name: (-len(providers[name]), name.casefold()))


def witness_state(frame, provider, rows, enabled):
    if (switch(frame, enabled) is None or frame.find(text=provider, cls="android.widget.EditText") is None
            or any(node.get("text") == "Updating" for node in frame.nodes)):
        return None
    displayed = quotes(frame, rows)
    if enabled:
        empty = frame.find(text="No matching products") is not None
        return [] if empty and not displayed else None
    if not displayed or any(rows[key]["provider"] != provider for key in displayed):
        return None
    return [{"key": key, "tier": tier, "display": display} for (key, tier), display in displayed.items()]


def witness_android(native, first, rows, destinations):
    provider = witness_provider(rows, destinations)
    native.tap(switch(first, True))
    broad = native.wait("TD-unlinked-search", lambda f: switch(f, False) is not None and
                        f.find(desc="Search rates or banks", cls="android.widget.EditText") is not None)
    native.tap(broad.find(desc="Search rates or banks", cls="android.widget.EditText"))
    native.wait("TD-unlinked-keyboard", lambda f: f.ime_visible)
    native.type_text(provider)
    native.wait("TD-unlinked-typed", lambda f: f.ime_visible and f.find(text=provider) is not None)
    native.key("KEYCODE_BACK")
    receipt = {"provider": provider, "screens": [], "states": []}
    for index, enabled in enumerate((False, True, False)):
        previous = None
        def stable(frame):
            nonlocal previous
            current = witness_state(frame, provider, rows, enabled)
            matched = current is not None and current == previous
            previous = current
            return matched
        frame = native.wait(f"TD-unlinked-state-{index}", stable, timeout=120)
        receipt["screens"].append(frame.xml_path.name)
        receipt["states"].append(previous)
        if index < 2:
            native.tap(switch(frame, enabled))
    if receipt["states"][0] != receipt["states"][2]:
        raise ValueError("Restoring full scope did not return the same unlinked TD quotes")
    clear = frame.find(desc="Clear search", clickable="true")
    if clear is None:
        raise ValueError("Missing native Clear search action")
    native.tap(clear)
    native.wait("TD-unlinked-cleared", lambda f: switch(f,False) is not None and
                f.find(text=provider,cls="android.widget.EditText") is None and bool(quotes(f,rows)))
    return receipt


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
    recorded['unlinkedSearch'] = witness_android(native, restored, rows, destinations)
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
    if set(recorded) != {*sections,'commonSession','unlinkedSearch'}:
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
    witness = recorded['unlinkedSearch']
    rows = {(r['product_key'],r['rate_index']):r for r in core['sections']['TD']['rates']}
    provider = witness_provider(rows,destinations)
    if witness['provider'] != provider or len(witness['screens']) != 3 or len(witness['states']) != 3:
        raise ValueError('Incomplete unlinked TD lender search evidence')
    for filename, reported, enabled in zip(witness['screens'],witness['states'],(False,True,False)):
        if filename in used:
            raise ValueError('Repeated unlinked TD capture')
        used.add(filename)
        expected = witness_state(read_frame(directory,filename),provider,rows,enabled)
        if expected is None or expected != reported:
            raise ValueError('Native search does not establish unlinked TD eligibility')
    if witness['states'][0] != witness['states'][2]:
        raise ValueError('Unlinked TD prices differ after restoring full scope')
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
