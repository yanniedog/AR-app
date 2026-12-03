"""Follow the visible offer to Saved, then scroll to an observed historical chart."""
import json
from pathlib import Path
import re
import sys
from urllib.parse import quote, unquote

from paired_financial_android import bounds
from paired_financial_online import OnlineCandidate


def verify(sources, apk, output):
    candidate = OnlineCandidate(sources, apk, output)
    native = candidate.native
    core = candidate.frozen(candidate.edition['coreSha256'])
    native.open_initial('/browse')

    def control(frame, label, cls, selected=None):
        return next((n for n in frame.nodes if n.get('content-desc') == label
                     and n.get('class') == 'android.' + cls and n.get('clickable') == 'true'
                     and (selected is None or n.get('selected') == selected)), None)

    def first_card(frame):
        return next((n for n in frame.nodes if n.get('class') == 'android.widget.Button'
                     and ', Tier #' in n.get('content-desc', '') and n.get('clickable') == 'true'), None)

    rates = native.wait('mortgages', lambda f: first_card(f) is not None, timeout=150)
    card = first_card(rates)
    _, top, right, bottom = bounds(card)
    adjacent = [n for n in rates.nodes if n.get('resource-id', '').startswith('rate-save:')
                and n.get('selected') == 'false' and bounds(n)[0] >= right
                and top < (bounds(n)[1] + bounds(n)[3]) / 2 < bottom]
    if len(adjacent) != 1:
        raise ValueError('Tapped rate card needs exactly one adjacent tier identity')
    identity = adjacent[0].get('resource-id')
    encoded, index = identity.removeprefix('rate-save:').rsplit(':', 1)
    rows = [r for r in core['sections']['Mortgage']['rates'] if r['product_key'] == unquote(encoded)
            and r['rate_index'] == int(index)]
    if len(rows) != 1:
        raise ValueError('Visible mortgage tier does not match the frozen edition')
    native.tap(card)
    offer = native.wait('offer', lambda f: control(f, 'Save', 'widget.Button') is not None)
    native.tap(control(offer, 'Save', 'widget.Button'))
    saved = native.wait('saved-offer', lambda f: control(f, 'Saved', 'widget.Button', 'true') is not None
                        and control(f, 'Saved', 'view.View', 'false') is not None)
    native.tap(control(saved, 'Saved', 'view.View', 'false'))

    def has_saved_tier(frame):
        container = frame.find(rid='saved-product-rows')
        match = frame.find(rid=identity, selected='true')
        if container is None or match is None or control(frame, 'Saved', 'view.View', 'true') is None:
            return False
        x, y, r, b = bounds(match)
        l, t, right, bottom = bounds(container)
        return l <= x < r <= right and t <= y < b <= bottom

    native.wait('saved-tier', has_saved_tier)
    candidate.bind_cache(())
    # The screenshot contract's published Mortgage product has a retained series.
    key = 'Bank of Queensland Limited|59906e88-5c03-ee11-8f6e-00224814d330|RESIDENTIAL_MORTGAGES|Clear Path Variable Home Loan'
    if not any(r['product_key'] == key for r in core['sections']['Mortgage']['rates']):
        raise ValueError('Published mortgage history product is missing')
    native.open('/product/' + quote(key, safe=''))
    native.wait('history-offer', lambda f: any('Calculate' in (n.get('content-desc'), n.get('text')) for n in f.nodes))
    waited_for_history = False
    for _ in range(55):
        frame = native.snapshot('history-scroll')
        visible = {n.get('text') for n in frame.nodes}
        if not waited_for_history and {'Published product history', 'Loading'} <= visible:
            frame = native.wait('history-preparing', lambda f: 'Loading' not in {n.get('text') for n in f.nodes},
                                timeout=120)
            waited_for_history = True
        range_button = next((n for n in frame.nodes if '30 days' in (n.get('content-desc'), n.get('text'))
                             and n.get('clickable') == 'true'), None)
        if range_button is not None:
            native.tap(range_button)
            break
        native.scroll(frame)
    else:
        raise ValueError('Scrolling through product details did not reveal the history controls')
    def chart(frame):
        return next((n.get('content-desc') for n in frame.nodes
                     if re.search(r'30 days · [1-9][0-9,]* Observed', n.get('content-desc', ''))), None)
    frame = native.snapshot('selected-history-range')
    if not chart(frame):
        # The range selector can sit at the bottom of the visible scroll area.
        native.scroll(frame)
        frame = native.wait('chart', chart)
    candidate.bind_cache(())
    receipt = candidate.receipt(dict(savedTier=identity, historyProduct=key, chart=chart(frame)))
    (output / 'saved-navigation.json').write_text(json.dumps(receipt, indent=2), encoding='utf8')


if __name__ == '__main__':
    verify(*(Path(arg) for arg in sys.argv[1:]))
