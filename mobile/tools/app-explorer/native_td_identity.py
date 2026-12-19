"""Bind a native term-deposit card to one published offer without using price."""
import re
from urllib.parse import quote


def whole_months(row):
    """Use only unambiguous calendar terms with a corroborating month count."""
    term = re.fullmatch(r'P([1-9][0-9]{0,3})([MY])', str(row.get('term')))
    if not term:
        return None
    months = int(term[1]) * (12 if term[2] == 'Y' else 1)
    return months if str(row.get('term_months')) == str(months) else None


def distinct_term_card(node, control, band, candidates, row, spoken):
    """Short Save labels need independent, non-price evidence from the same card."""
    containers = [n for n in band if n.get('id') == 'compact-product-row']
    if len(containers) != 1:
        return False
    left, top, right, bottom = containers[0]['bounds']
    for item in (node, control):
        x, y, end_x, end_y = item['bounds']
        if not (left <= x < end_x <= right and top <= y < end_y <= bottom):
            return False

    months = whole_months(row)
    terms = [whole_months(peer) for peer in candidates]
    if months is None or None in terms or terms.count(months) != 1:
        return False
    if sum(peer.get('product_id') == row['product_id'] for peer in candidates) != 1:
        return False
    if any(row.get(field) not in (None, '') for field in ('balance_min', 'balance_max')):
        return False
    term = f'{months} mo' if months % 12 else ('1 yr' if months == 12 else f'{months // 12} yrs')
    payment = row.get('interest_payment')
    if payment not in ('monthly', 'quarterly', 'annually'):
        return False
    # The native control omits technical identifiers when its label is already
    # distinct. Never accept a truncated or contrary explicit product ID here.
    prefix = re.escape(f"{row['product_name']}, {row['provider']}, Rate ") + r'[0-9]+(?:\.[0-9]+)?%'
    # ProductCard can append its unresolved-condition warning to the same
    # offer. Keep that warning in the captured label. No other text, bands
    # or additional terms may intervene before the exact tier.
    caption = (re.escape(f", {term} · {payment.capitalize()}")
               + r'(?: · Conditions: Unverified)?' + re.escape(f", Tier #{row['rate_index']}"))
    return bool(re.fullmatch(prefix, spoken) and re.match(prefix + caption + r'(?:,|$)', node['desc']))


def exact_save_target(node, nodes, candidates):
    """Resolve a collision only from one fully aligned native product action.

    Require the full product key and index in the control ID plus either
    its spoken product ID or a uniquely identifying term on the same row.
    Never use the published price to identify an offer.
    """
    if node.get('id') != 'rate-card-TD' or len(candidates) < 2:
        return candidates
    left, top, right, bottom = node['bounds']
    if right <= left or bottom <= top or min(left, top) < 0:
        return candidates
    # Only one card in the band. A cropped or transitioning row may be
    # missing controls, or have several. None of those is a unique binding.
    band = [n for n in nodes if n['bounds'][1] < bottom and n['bounds'][3] > top]
    if sum(n.get('id') == 'rate-card-TD' for n in band) != 1:
        return candidates
    controls = [n for n in band if str(n.get('id', '')).startswith('rate-save:')]
    if len(controls) != 1:
        return candidates
    control = controls[0]
    x, y, x2, y2 = control['bounds']
    if (not control['clickable'] or not (right <= x < x2 and top <= y < y2 <= bottom)
            or abs((top + bottom) - (y + y2)) > 2):
        return candidates
    action, _, spoken = control['desc'].partition(', ')
    if action not in ('Save', 'Remove'):
        return candidates
    matches = []
    for row in candidates:
        key, product, tier = row.get('product_key'), row.get('product_id'), row.get('rate_index')
        if not isinstance(key, str) or not key or type(tier) is not int or tier <= 0:
            return candidates
        if not isinstance(product, str) or not product.strip():
            return candidates
        encoded = quote(key, safe="~()*!.'-_")
        if control['id'] != f'rate-save:{encoded}:{tier}':
            continue
        name = f"{row['product_name']}, {row['provider']}, "
        if (spoken.startswith(name) and node['desc'].startswith(name) and
                spoken.endswith(f', Rate index {tier}, Product ID {product}')):
            matches.append(row)
        elif distinct_term_card(node, control, band, candidates, row, spoken):
            matches.append(row)
    if len(matches) != 1:
        return candidates
    if sum(row['product_key'] == matches[0]['product_key'] for row in candidates) != 1:
        return candidates
    return matches
