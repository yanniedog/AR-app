import os
import runpy
import tempfile
import subprocess
import json
import unittest
from pathlib import Path
from unittest.mock import patch

from paired_financial_candidate import REPO


class ReferenceSelectionTests(unittest.TestCase):
    def test_latest_jobs_must_prove_complete_and_exact_attempt(self):
        base, head = '1'*40, '2'*40
        def reference(number):
            return dict(display_title=f'paired-financial pr-{number} {base} {head}', status='completed', head_sha=base,
                        head_repository={'full_name': REPO}, path='.github/workflows/paired-financial-evidence.yml',
                        id=number, run_attempt=2)
        for wrong in (None, 'run_id', 'run_attempt', 'head_sha', 'total_count', 'current_attempt'):
            def lookup(url):
                if url.startswith('actions/workflows/'):
                    return {'workflow_runs':[reference(661),reference(668)]}
                rid = int(url.split('/')[2])
                if '/attempts/' in url:
                    raise subprocess.CalledProcessError(1, ['gh','api'])
                if '/jobs?' in url:
                    jobs=[dict(name=name, conclusion='success', run_id=rid, run_attempt=2, head_sha=base)
                          for name in ('build','inputs',f'android (base, {base})',f'android (candidate, {head})')]
                    if wrong in jobs[0]:
                        jobs[0][wrong] = -1
                    return dict(jobs=jobs,total_count=len(jobs)+(wrong=='total_count'))
                if '/artifacts?' in url:
                    return {'artifacts':[dict(name='paired-'+prefix+'-2',expired=False,
                                              workflow_run={'id':rid},digest='sha256:test')
                                         for prefix in ('inputs','apk-base','apk-candidate')]}
                current = reference(rid)
                if wrong == 'current_attempt':
                    current['run_attempt'] += 1
                return current
            with self.subTest(wrong=wrong), tempfile.TemporaryDirectory() as tmp:
                output=Path(tmp)/'output'
                with patch('paired_financial_candidate.api',side_effect=lookup), patch.dict(os.environ,GITHUB_OUTPUT=str(output)):
                    script=str(Path(__file__).with_name('paired_financial_reference.py'))
                    if wrong:
                        with self.assertRaisesRegex(ValueError, 'Unbound latest jobs'):
                            runpy.run_path(script)
                        self.assertFalse(output.exists())
                    else:
                        runpy.run_path(script)
                        pairs = json.loads(output.read_text().split('=', 1)[1])
                        self.assertEqual([p['run'] for p in pairs], [661, 668])

    def test_expired_bases_use_only_successful_retained_protected_evidence(self):
        # GitHub Actions run, job and artifact projections captured on 15 Dec 2026.
        fixture = Path(__file__).with_name('testdata') / 'expired-reference-actions-20261215.json'
        entries = {row['run']['id']: row for row in json.loads(fixture.read_text())}
        script = str(Path(__file__).with_name('paired_financial_reference.py'))
        for missing in (None, 'paired-inputs-1', 'paired-apk-candidate-1', 'successful-comparison'):
            def lookup(url):
                if url.startswith('actions/workflows/'):
                    # The two older genuine runs have skipped comparison jobs.
                    omitted = {47225460002, 47484064836} if missing == 'successful-comparison' else set()
                    return {'workflow_runs': [row['run'] for rid, row in entries.items() if rid not in omitted]}
                rid = int(url.split('/')[2])
                if '/attempts/' in url:
                    return {'jobs': entries[rid]['jobs']}
                artifacts = entries[rid]['artifacts']
                if rid == 47225460002:
                    artifacts = [asset for asset in artifacts if asset['name'] != missing]
                return {'artifacts': artifacts}

            with self.subTest(missing=missing), tempfile.TemporaryDirectory() as tmp:
                output = Path(tmp) / 'output'
                with patch('paired_financial_candidate.api', side_effect=lookup), patch.dict(
                        os.environ, GITHUB_OUTPUT=str(output)):
                    if missing:
                        with self.assertRaisesRegex(ValueError, 'Missing protected Android reference for 661'):
                            runpy.run_path(script)
                        self.assertFalse(output.exists())
                        continue
                    runpy.run_path(script)
                lines = dict(line.split('=', 1) for line in output.read_text().splitlines())
                pairs = json.loads(lines['pairs'])
                self.assertEqual(pairs, json.loads(lines['rebuilds']))
                self.assertEqual([p['run'] for p in pairs], [47225460002, 47484064836])
                self.assertTrue(all(p['rebuildBase'] for p in pairs))
                self.assertTrue(all(set(p['archives']) == {'paired-inputs-1', 'paired-apk-candidate-1'} for p in pairs))

    def test_an_unrelated_or_missing_feature_reference_cannot_certify_both(self):
        base, head = '1' * 40, '2' * 40

        def run(number):
            return dict(display_title=f'paired-financial pr-{number} {base} {head}', status='completed', head_sha=base,
                        head_repository={'full_name': REPO}, path='.github/workflows/paired-financial-evidence.yml',
                        id=number, run_attempt=1)

        def lookup(url):
            if url.startswith('actions/workflows/'):
                return {'workflow_runs': [run(665), run(668)]}
            if '/attempts/' in url:
                return {'jobs': [dict(name=name, conclusion='success') for name in
                                 ('inputs', 'build', f'android (base, {base})', f'android (candidate, {head})')]}
            return {'artifacts': [dict(name='paired-' + prefix + '-1', expired=False,
                                       workflow_run={'id': 668}, digest='sha256:test')
                                  for prefix in ('inputs', 'apk-base', 'apk-candidate')]}
        with tempfile.TemporaryDirectory() as tmp, patch('paired_financial_candidate.api', side_effect=lookup), patch.dict(
                os.environ, GITHUB_OUTPUT=str(Path(tmp) / 'output')):
            with self.assertRaisesRegex(ValueError, 'Missing protected Android reference for 661'):
                runpy.run_path(str(Path(__file__).with_name('paired_financial_reference.py')))
            self.assertFalse((Path(tmp) / 'output').exists())
