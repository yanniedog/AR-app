"""Exercise archive boundaries with actual checked-in CDR excerpts."""
import hashlib
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from deposit_response_archive import ResponseArchive


class ResponseArchiveTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path = Path(temp.name) / "captures"
        self.body = (Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json").read_bytes()

    def test_repeated_body_has_one_exact_copy_and_a_new_session_cannot_reuse_it(self):
        archive = ResponseArchive(self.path)
        digest = hashlib.sha256(self.body).hexdigest()
        with ThreadPoolExecutor(max_workers=4) as pool:
            self.assertEqual(list(pool.map(archive.retain, [self.body] * 12)), [digest] * 12)
        report = {"observations": [{"responseSha256": digest}], "status": "INCOMPLETE"}
        archive.bind(report, digest, digest)
        self.assertEqual(report["retainedResponses"]["lengths"], {digest: len(self.body)})
        self.assertIsNone(report["retainedResponses"]["error"])
        self.assertEqual((self.path / digest).read_bytes(), self.body)
        self.assertEqual(report["status"], "INCOMPLETE")
        with self.assertRaises(FileExistsError):
            ResponseArchive(self.path)

    def test_over_budget_does_not_lose_the_original_verdict_or_claim_complete_evidence(self):
        archive = ResponseArchive(self.path)
        archive.MAX_BYTES = len(self.body) - 1
        digest = archive.retain(self.body)
        self.assertEqual(digest, hashlib.sha256(self.body).hexdigest())
        self.assertEqual(list(self.path.iterdir()), [])
        for status, expected in (("CHECKED", "INCOMPLETE"), ("INCOMPLETE", "INCOMPLETE"), ("FAIL", "FAIL")):
            report = {"status": status, "observations": [{"responseSha256": digest}]}
            archive.bind(report, digest, digest)
            self.assertEqual(report["status"], expected)
            self.assertIn("size limit", report["retainedResponses"]["error"])

    def test_preexisting_body_is_neither_overwritten_nor_attested(self):
        archive = ResponseArchive(self.path)
        digest = hashlib.sha256(self.body).hexdigest()
        existing = self.path / digest
        existing.write_bytes(self.body[:1])
        archive.retain(self.body)
        report = {"status": "CHECKED", "observations": []}
        archive.bind(report, digest, digest)
        self.assertEqual(existing.read_bytes(), self.body[:1])
        self.assertEqual(report["status"], "INCOMPLETE")
        self.assertNotIn(digest, report["retainedResponses"]["lengths"])
