"""Exercise gate attribution using independent native geometry for both roles."""
import json
from pathlib import Path
import subprocess
import tempfile
import unittest


class SessionComparison(unittest.TestCase):
    def test_passive_capture_and_common_friction_keep_active_regressions_and_motion_blocking(self):
        script = [dict(name='open app', launch='cold')]
        script.extend(dict(name=name, scroll=direction) for name, direction in (
            ('scroll rates 1', 'down'), ('scroll rates 2', 'down'), ('scroll rates back', 'up')))
        script += [dict(name='read result', shot='read result', then={'label': 'Matched'}),
                   dict(name='return to rates', back=True)]
        for case in ('pass', 'new delay', 'frozen', 'missing script'):
            with self.subTest(case=case), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                for role in ('base', 'candidate'):
                    side = root / role
                    (side / 'ui').mkdir(parents=True)
                    measured = []
                    for i, step in enumerate(script):
                        data = dict(n=i+1, slug=str(i), name=step['name'], session=True, alive=True, settleMs=10)
                        if i == 4 and role == 'candidate' or (i == 5 and (case == 'pass' or (case == 'new delay' and role == 'candidate'))):
                            data['responseLowerBoundMs'] = 4500
                        measured.append(data)
                        top = [180, 160, 140, 180, 180, 180][i]
                        if role == 'candidate' and case == 'frozen' and i == 3:
                            top = 140
                        pkg = 'com.eyex.australianrates'
                        nodes = [dict(pkg=pkg, bounds=[0,100,720,600], scrollable=True),
                                 dict(pkg=pkg, bounds=[10,top,700,top+20], clickable=True, desc='Bank, Tier #1')]
                        (side / 'ui' / f'{i}.nodes.json').write_text(json.dumps({'nodes':nodes}))
                    (side / 'session-script.json').write_text(json.dumps(script if case!='missing script' or role=='base' else script[1:]))
                    (side / 'report.json').write_text(json.dumps(dict(mode='session',driverErrors=0,steps=measured,
                                                                    session=dict(outcome='attention'))))
                command = Path(__file__).with_name('paired_financial_session_verdict.mjs')
                result = subprocess.run(['node', command, root], capture_output=True)
                self.assertEqual(result.returncode == 0, case == 'pass')
                if case != 'missing script':
                    verdict = json.loads((root / 'session-comparison.json').read_bytes())
                    self.assertEqual(verdict['observationOnly'], ['read result'])
                    self.assertEqual(bool(verdict['blocked']), case != 'pass')
