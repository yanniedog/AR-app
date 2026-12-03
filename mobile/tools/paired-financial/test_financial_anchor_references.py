import os
import runpy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from paired_financial_candidate import REPO


class ReferenceSelectionTests(unittest.TestCase):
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
