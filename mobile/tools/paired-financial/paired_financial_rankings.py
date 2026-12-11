"""Calculate expected Mortgage timing and pass-through from frozen published bank observations."""
from collections import defaultdict
from datetime import date, timedelta
from math import floor, isfinite
from statistics import median


def expected_rows(history, calendar, direction):
    events = history.get('events')
    if history.get('eventLedgerComplete', True) is not True or not isinstance(events, list):
        raise ValueError('The matched-product event ledger is incomplete')
    for event in events:
        date.fromisoformat(event['date'])
        if (not event['provider'] or event['section'] not in ('Mortgage', 'Savings', 'TD')
                or not isfinite(event['avg_bps']) or not 0 < event['moved'] <= event['total']
                or any(type(event[key]) is not int for key in ('moved', 'total'))):
            raise ValueError('Invalid matched-product event')
    indices = {day: i for i, day in enumerate(history['run_dates'])}
    if len(indices) != len(history['run_dates']):
        raise ValueError('Duplicate observation date')
    decisions = {row['date']: row for row in calendar['decisions']}
    unknown = {row['date'] for row in calendar['schedule']} - decisions.keys()
    closed, ongoing = [], []
    for start, row in sorted(decisions.items()):
        if row['outcome'] != direction or not row['delta_bps'] or start not in indices:
            continue
        day = date.fromisoformat(start)
        dates = [(day + timedelta(days=n)).isoformat() for n in range(-1, 28)]
        dates = [value for value in dates if value <= history['run_date']]
        if len(dates) < 3 or any(value not in indices for value in dates):
            continue
        if any(start <= d <= dates[-1] for d in unknown) or any(
                start < d <= dates[-1] and r['delta_bps'] for d, r in decisions.items()):
            continue
        (closed if len(dates) == 29 else ongoing).append((dates, abs(row['delta_bps'])))

    movements = defaultdict(list)
    for event in history['events']:
        if event['section'] == 'Mortgage':
            movements[event['provider'], event['date']].append(event)
    results = []
    sign = 1 if direction == 'hike' else -1
    for bank, sections in history['banks'].items():
        series = sections.get('Mortgage')
        if not series:
            continue
        delays, amounts = [], []
        for dates, change in closed or ongoing[-1:]:
            if any(not series['count'][indices[d]] or series['median'][indices[d]] is None for d in dates):
                continue
            daily = [movements[bank, d] for d in dates[1:]]
            if any(len(rows) > 1 for rows in daily):
                continue
            net, levels = 0, []
            for rows in daily:
                for event in rows:
                    net += sign * event['avg_bps'] * event['moved'] / event['total']
                levels.append(net)
            if not isfinite(net):
                continue
            delays.append(next((i for i, (a, b) in enumerate(zip(levels, levels[1:])) if min(a, b) >= 5), 28))
            amounts.append(net * 100 / change)
        if not delays:
            continue
        typical = median(delays) if sum(d < 28 for d in delays) > len(delays) / 2 else None
        results.append(dict(bank=bank, days=typical, responses=sum(d < 28 for d in delays), decisions=len(delays),
                            percent=floor(median(amounts) + 0.5), partialWindow=not closed))
    for row in results:
        if row['days'] is not None:
            row['rank'] = 1 + sum(other['days'] is not None and other['days'] < row['days'] for other in results)
    return results
