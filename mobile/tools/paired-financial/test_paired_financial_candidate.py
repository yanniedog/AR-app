"""Protected import rejects missing workflow provenance and candidate-controlled filenames."""
import hashlib
import io
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile
import paired_financial_candidate as candidate


class PrBuildImport(unittest.TestCase):
    def test_source_must_identify_this_pr_event_workflow_and_both_exact_commits(self):
        run = dict(event='pull_request', head_sha='h', path='.github/workflows/paired-financial-candidate.yml',
                   head_repository={'full_name': candidate.REPO}, repository={'full_name': candidate.REPO},
                   pull_requests=[dict(number=661, base={'sha': 'b'}, head={'sha': 'h'})])
        self.assertTrue(candidate.source_run(run, 661, 'b', 'h'))
        for key, value in [('event','workflow_dispatch'), ('head_sha','other'), ('pull_requests',[]),
                           ('head_repository',{'full_name':'other/repo'}), ('path','user-workflow.yml')]:
            self.assertFalse(candidate.source_run({**run, key:value}, 661, 'b', 'h'))
        self.assertFalse(candidate.source_run(run, 661, 'changed-base', 'h'))

    def test_artifact_digest_and_only_exact_members_are_trusted(self):
        def archive(names):
            data = io.BytesIO()
            with ZipFile(data, 'w') as z:
                for name in names:
                    z.writestr(name, b'raw')
            return data.getvalue()
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'saved'
            for names in (['app-release.apk'], ['../app-release.apk'], ['app-release.apk','malformed']):
                data = archive(names)
                meta = dict(id=10, size_in_bytes=len(data), digest='sha256:' + hashlib.sha256(data).hexdigest(), expired=False)
                with patch.object(candidate,'api',return_value=data):
                    if names == ['app-release.apk']:
                        candidate.extract(meta, 'app-release.apk', path)
                        self.assertEqual(path.read_bytes(), b'raw')
                        with self.assertRaisesRegex(ValueError,'digest'):
                            candidate.extract({**meta,'digest':'sha256:'+'0'*64}, 'app-release.apk', path)
                    else:
                        with self.assertRaisesRegex(ValueError,'members'):
                            candidate.extract(meta, 'app-release.apk', path)
