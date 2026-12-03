"""Recognise a compact native rate-movement claim without changing its financial basis."""
import re

# Older APKs used 'Rate' for the selected metric. The explicit advertised label
# refers to the selected tier's advertised field, independently of any adjacent rate.
CHANGE = re.compile(r', (Best advertised|Advertised rate|Rate) ([↑↓]) (\d+(?:,\d{3})*(?:\.\d+)?) bps · ([^,]+)')


def verify_advertised_metric(row):
    claim = CHANGE.search(row.get('label', ''))
    if claim and claim[1] == 'Advertised rate' and (
            row.get('field') != 'rate' or row.get('movement', {}).get('basis') != 'selected_tier'):
        raise ValueError('Explicit advertised movement lacks its selected advertised rate')
