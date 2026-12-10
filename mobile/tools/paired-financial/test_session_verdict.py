"""Exercise gate attribution using independent native geometry for both roles."""
import json
from pathlib import Path
import subprocess
import tempfile
import unittest


class SessionComparison(unittest.TestCase):
    def test_passive_capture_and_common_friction_keep_active_regressions_and_motion_blocking(self):
        script = [dict(name='open app', launch='cold')]
        for name, direction in (('scroll rates 1','down'), ('scroll rates 2','down'),
                                ('scroll rates back','up'), ('verify term deposit rates','down')):
            script += [dict(name='gesture: ' + name, scroll=direction),
                       dict(name=name, pairedNativeAnchor=True, key='KEYCODE_UNKNOWN')]
        script += [dict(name='read result', shot='read result', then={'label': 'Matched'}),
                   dict(name='return to rates', back=True), dict(name='search Macquarie', type='Macquarie')]
        for case in ('pass', 'new delay', 'frozen', 'missing script', 'out-of-scope jank', 'affected jank', 'jank plus failure',
                     'no input', 'actual correction', 'missing geometry', 'original gesture delayed', 'wrong role'):
            with self.subTest(case=case), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                (root / 'scope.json').write_text(json.dumps(dict(behaviors=['restricted-savings-profile' if case in ('out-of-scope jank','jank plus failure') else 'savings-ime-reset'])))
                for_role = 'base' if case == 'wrong role' else 'candidate'
                anchor = dict(correctionCount=1 if case == 'actual correction' else 0,
                              initialTop=1174, targetTop=1174, finalTop=1174)
                if case != 'missing geometry':
                    (root / 'viewport-comparison.json').write_text(json.dumps(
                        dict(nativeAnchors={for_role:dict(anchors={'scroll rates back':anchor})})))
                for role in ('base', 'candidate'):
                    side = root / role
                    (side / 'ui').mkdir(parents=True)
                    measured = []
                    for i, step in enumerate(script):
                        data = dict(n=i+1, slug=str(i), name=step['name'], session=True, alive=True, settleMs=10)
                        if step['name'] == 'read result' and role == 'candidate' or (step['name'] == 'return to rates' and (case == 'pass' or (case == 'new delay' and role == 'candidate'))):
                            data['responseLowerBoundMs'] = 4500
                        # Real hang: settle timeout. A fast settle with a missed
                        # reaction sample is ignored by the paired verdict.
                        if case == 'new delay' and role == 'candidate' and step['name'] == 'return to rates':
                            data['settleTimedOut'] = True
                            data['settleMs'] = 20000
                        if role == 'candidate' and (
                            step['name'] == 'scroll rates back' and case in ('no input','actual correction','missing geometry','wrong role')
                            or step['name'] == 'gesture: scroll rates back' and case == 'original gesture delayed'):
                            data['responseLowerBoundMs'] = 4500
                        if step['name'] == 'search Macquarie' and 'jank' in case and role == 'candidate':
                            data['frames'] = dict(frames=70, janky=68)
                            if case == 'jank plus failure':
                                data['anr'] = True
                        measured.append(data)
                        top = [180,160,160,140,140,180,180,155,155,155,155,155][i]
                        if role == 'candidate' and case == 'frozen' and i == 3:
                            top = 160
                        pkg = 'com.eyex.australianrates'
                        nodes = [dict(pkg=pkg, bounds=[0,100,720,600], scrollable=True),
                                 dict(pkg=pkg, bounds=[10,top,700,top+20], clickable=True, desc='Bank, Tier #1')]
                        (side / 'ui' / f'{i}.nodes.json').write_text(json.dumps({'nodes':nodes}))
                    (side / 'session-script.json').write_text(json.dumps(script if case!='missing script' or role=='base' else script[1:]))
                    (side / 'report.json').write_text(json.dumps(dict(mode='session',driverErrors=0,steps=measured,
                                                                    session=dict(outcome='fail' if 'jank' in case and role=='candidate' else 'attention'))))
                command = Path(__file__).with_name('paired_financial_session_verdict.mjs')
                result = subprocess.run(['node', command, root], capture_output=True)
                self.assertEqual(result.returncode == 0, case in ('pass','out-of-scope jank','no input'))
                if case != 'missing script':
                    verdict = json.loads((root / 'session-comparison.json').read_bytes())
                    self.assertEqual(verdict['observationOnly'], ['read result'])
                    self.assertEqual(bool(verdict['blocked']), case not in ('pass','out-of-scope jank','no input'))
                    if case == 'out-of-scope jank':
                        self.assertEqual(verdict['diagnostics']['candidate']['original']['outcome'], 'fail')
                        self.assertEqual(verdict['unrelatedTiming'][0]['kind'], 'jank')
