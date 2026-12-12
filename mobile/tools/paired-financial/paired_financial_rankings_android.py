"""Read the exact candidate's online ranking and compare with the frozen source edition."""
import json
from pathlib import Path
import sys
from urllib.parse import quote

from paired_financial_android import bounds
from paired_financial_online import OnlineCandidate
from paired_financial_rankings import expected_rows


def verify(sources, apk, output):
    candidate = OnlineCandidate(sources, apk, output)
    native = candidate.native
    core = candidate.frozen(candidate.edition['coreSha256'])
    history = candidate.frozen(candidate.assets['bank_history']['sha256'])
    calendar = candidate.frozen(candidate.assets['rba_calendar']['sha256'])
    if core['run_date'] != history['run_date']:
        raise ValueError('Core and bank history have different dates')
    native.open_initial('/bank-behaviour?section=Mortgage')

    def labels(frame):
        return [node.get('text') or node.get('content-desc') for node in frame.nodes]

    def facts_below(frame, identity, facts):
        values = labels(frame)
        if identity not in values:
            return False
        # A list card shows its '#rank of total' beside the bank name; skip it.
        following = [v for v in values[values.index(identity) + 1:] if v and v != identity and not v.startswith('#')]
        return following[:len(facts)] == facts

    def tap(value):
        def button(frame):
            return next((n for n in frame.nodes if n.get('clickable') == 'true'
                         and value in (n.get('text'), n.get('content-desc'))), None)
        frame = native.wait('control', lambda f: button(f) is not None)
        if button(frame).get('selected') != 'true':
            native.tap(button(frame))
        native.wait('selected', lambda f: button(f) is not None and button(f).get('selected') == 'true')

    def expected(row):
        days, percent = row['days'], row['percent']
        amount = ('No material change' if percent == 0 else 'Opposite direction' if percent < 0 else
                  'Full' if percent == 100 else 'Near full' if abs(percent - 100) <= 4 else
                  'Partial' if percent < 100 else 'Above full')
        if days is None:
            speed = 'No sustained move' if row['responses'] == 0 else 'Mixed'
        else:
            speed = 'Same day' if days == 0 else f'{days:g} day' + ('' if days == 1 else 's')
        prefix = 'Passed on so far' if row['partialWindow'] else 'Passed on'
        return ['Time to move', speed, prefix, f'{percent}% · {amount}',
                'Decisions followed', f"{row['responses']} of {row['decisions']}"]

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
        titles = {r['bank']: r for r in rows}
        if not measured:
            def untimed(frame):
                return next((r for title, r in titles.items() if facts_below(frame, title, expected(r))), None)
            frame = native.wait('untimed', untimed)
            checked.append(dict(direction=direction, coverage='no typical delay', **untimed(frame)))
            continue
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
        candidate.bind_cache(('bank_history', 'rba_calendar'))
        key = next(r['product_key'] for r in core['sections']['Mortgage']['rates'] if r['provider'] == row['bank'])
        native.open('/product/' + quote(key, safe=''))
        native.wait('product', lambda f: 'Calculate' in labels(f), timeout=120)
        for _ in range(60):
            frame = native.snapshot('detail')
            if facts_below(frame, f"#{row['rank']} of {len(measured)}", expected(row)):
                break
            native.scroll(frame)
        else:
            raise ValueError('Product details did not show the observed bank response')
        checked[-1]['product'] = key
    candidate.bind_cache(('bank_history', 'rba_calendar'))
    if not any(r.get('product') for r in checked):
        raise ValueError('No measured bank response could be verified')
    receipt = candidate.receipt(checked)
    (output / 'rankings.json').write_text(json.dumps(receipt, indent=2), encoding='utf8')


if __name__ == '__main__':
    verify(*(Path(arg) for arg in sys.argv[1:]))
