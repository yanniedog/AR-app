"""Build the trusted three-section financial session from existing protected journey steps."""
import json
import sys
from pathlib import Path

scripts = Path(__file__).resolve().parents[1] / 'app-explorer' / 'scripts'
session = {s['name']: s for s in json.loads((scripts / 'session.json').read_bytes())}
names = ['open app', 'scroll rates 1', 'scroll rates 2', 'scroll rates back', 'open product', 'back to rates',
         'switch to savings and see a priced account', 'switch to term deposits and see a priced offer', 'switch to home loans']
steps = [dict(session[name]) for name in names]
# These checkpoints specifically measure visible Mortgage rows. Two full flings
# can reach the footer or an adjacent panel on a normal phone without a rate card.
for step in steps:
    if step['name'] in ('scroll rates 1', 'scroll rates 2', 'scroll rates back'):
        step.update(scrollFraction=0.27 if step['scroll']=='down' else 0.54,
                    then={'contains': ', Comparison rate ', 'clickable': True}, thenTimeoutMs=15000)
# Make the first checkpoint wait for a priced row on a fresh, empty install.
steps[0] = {**steps[0], 'then': {'clickable': True, 'contains': ', Comparison rate '}, 'thenTimeoutMs': 120000}
journeys = json.loads((scripts / 'journeys.json').read_bytes())
steps.extend(s for s in journeys if s.get('journey') in ('Product categories', 'Search and clear'))
Path(sys.argv[1]).write_text(json.dumps(steps), encoding='utf-8')
