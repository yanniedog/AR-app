"""Build the trusted three-section financial session from existing protected journey steps."""
import json
import sys
from pathlib import Path

scripts = Path(__file__).resolve().parents[1] / 'app-explorer' / 'scripts'
session = {s['name']: s for s in json.loads((scripts / 'session.json').read_bytes())}
# Keep the historical `open app` Rates checkpoint identity so frozen paired evidence
# still verifies. Cold-start may be Market; tap Rates before asserting priced rows.
names = ['open app', 'scroll rates 1', 'scroll rates 2', 'scroll rates back', 'open product', 'back to rates',
         'switch to savings and see a priced account', 'switch to term deposits and see a priced offer', 'switch to home loans']
steps = [dict(session[name]) for name in names]
# These checkpoints specifically measure visible Mortgage rows. Two full flings
# can reach the footer or an adjacent panel on a normal phone without a rate card.
for step in steps:
    if step['name'] in ('scroll rates 1', 'scroll rates 2', 'scroll rates back'):
        step.update(scrollFraction=0.12, times=2 if step['scroll']=='up' else 1,
                    then={'contains': ', Comparison rate ', 'clickable': True}, thenTimeoutMs=15000)
# Make the first checkpoint wait for a priced row on a fresh, empty install.
# Tap Rates so Market-home builds reach the list; Rates-home builds stay on Rates.
steps[0] = {
    **steps[0],
    'tap': 'Rates',
    'then': {'clickable': True, 'contains': ', Comparison rate '},
    'gone': {'label': 'Updating'},
    'thenTimeoutMs': 120000,
}
journeys = json.loads((scripts / 'journeys.json').read_bytes())
steps.extend(s for s in journeys if s.get('journey') in ('Product categories', 'Search and clear'))
# Both preceding legs already established Mortgage Rates. An assertion on the current
# screen sends no new navigation intent and does not claim to measure tap latency.
for step in steps:
    # scroll: true means scroll-into-view for a tap, not a measured Rates fling.
    if step.get('scroll') in ('up', 'down'):
        step['boundedFinancialDrag'] = True
        step['scrollFraction'] = 0.145 if step['name'] == 'verify term deposit rates' else 0.12
    if step['name'] in ('start category switch', 'start search from rates'):
        del step['open']
        step['shot'] = step['name']
# Preserve the ordinary physical scroll as its own measured user action. The next
# marker is a paired-harness operation. Its financial capture follows actual native
# alignment; the unmodified App Explorer's clock starts separately for each step.
journey = []
for step in steps:
    if step.get('boundedFinancialDrag'):
        checkpoint = step['name']
        journey.append({**step, 'name': 'gesture: ' + checkpoint})
        journey.append({'name': checkpoint, 'key': 'KEYCODE_UNKNOWN', 'pairedNativeAnchor': True})
    else:
        journey.append(step)
Path(sys.argv[1]).write_text(json.dumps(journey), encoding='utf-8')
