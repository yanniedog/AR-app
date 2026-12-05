"""Protected import rejects missing workflow provenance and candidate-controlled filenames."""
import hashlib
import io
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
from zipfile import ZipFile
import paired_financial_candidate as candidate


class GitHubApiBackoff(unittest.TestCase):
    def test_rate_limit_detection_covers_installation_403_text(self):
        message = b'gh: API rate limit exceeded for installation. (HTTP 403)\n'
        self.assertTrue(candidate.rate_limited_response(1, b'', message))
        self.assertFalse(candidate.rate_limited_response(1, b'', b'Not Found (HTTP 404)\n'))
        self.assertFalse(candidate.rate_limited_response(
            1, b'', b'Resource not accessible by integration (HTTP 403)\n'))
        self.assertFalse(candidate.rate_limited_response(0, b'{}', b''))

    def test_api_retries_rate_limits_with_bounded_backoff_then_succeeds(self):
        payloads = [
            subprocess.CompletedProcess(['gh', 'api'], 1, b'', b'API rate limit exceeded (HTTP 403)'),
            subprocess.CompletedProcess(['gh', 'api'], 0, json.dumps({'ok': True}).encode(), b''),
        ]
        sleeps = []
        with patch.object(candidate.subprocess, 'run', side_effect=payloads) as run, \
                patch.object(candidate.time, 'sleep', side_effect=sleeps.append):
            self.assertEqual(candidate.api('actions/runs/1'), {'ok': True})
        self.assertEqual(run.call_count, 2)
        self.assertEqual(sleeps, [candidate.API_RATE_LIMIT_BACKOFF_SECONDS[0]])

    def test_api_honors_retry_after_within_budget(self):
        payloads = [
            subprocess.CompletedProcess(
                ['gh', 'api'], 1, b'', b'API rate limit exceeded\nRetry-After: 12\n'),
            subprocess.CompletedProcess(['gh', 'api'], 0, json.dumps({'ok': True}).encode(), b''),
        ]
        sleeps = []
        with patch.object(candidate.subprocess, 'run', side_effect=payloads), \
                patch.object(candidate.time, 'sleep', side_effect=sleeps.append):
            self.assertEqual(candidate.api('actions/runs/1'), {'ok': True})
        self.assertEqual(sleeps, [12])

    def test_api_does_not_retry_permission_403(self):
        failure = subprocess.CompletedProcess(
            ['gh', 'api'], 1, b'', b'Resource not accessible by integration (HTTP 403)\n')
        with patch.object(candidate.subprocess, 'run', return_value=failure) as run, \
                patch.object(candidate.time, 'sleep') as sleep:
            with self.assertRaises(candidate.GitHubApiError) as raised:
                candidate.api('actions/runs/forbidden')
        self.assertEqual(run.call_count, 1)
        sleep.assert_not_called()
        self.assertIn('Resource not accessible by integration', str(raised.exception))

    def test_api_does_not_retry_non_rate_limit_failures(self):
        failure = subprocess.CompletedProcess(['gh', 'api'], 1, b'', b'Not Found (HTTP 404)\n')
        with patch.object(candidate.subprocess, 'run', return_value=failure) as run, \
                patch.object(candidate.time, 'sleep') as sleep:
            with self.assertRaises(subprocess.CalledProcessError):
                candidate.api('actions/runs/missing')
        self.assertEqual(run.call_count, 1)
        sleep.assert_not_called()

    def test_api_rejects_unexpected_endpoint_shapes(self):
        with patch.object(candidate.subprocess, 'run') as run:
            with self.assertRaisesRegex(ValueError, 'unexpected GitHub API path'):
                candidate.api('actions/runs/1; rm -rf /')
        run.assert_not_called()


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
