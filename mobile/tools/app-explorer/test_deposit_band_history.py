"""Match the actual six-product producer replay to the auditor's tier keys."""
import base64
from collections import Counter
import gzip
import hashlib
import json
from pathlib import Path
import unittest

from rate_tier_identity import tier_identity


def tier_key(row):
    return json.dumps(tier_identity(row), sort_keys=True, separators=(",", ":"))


class SourcePositions(unittest.TestCase):
    def test_original_ordinals_keep_all_published_bands_distinct(self):
        path = Path(__file__).resolve().parents[2] / "__tests__/fixtures/public_rates/sydney-bands-20261218.json"
        receipt = json.loads(path.read_bytes())

        def decode(asset):
            raw = base64.b64decode(asset["gzip_base64"], validate=True)
            self.assertEqual(hashlib.sha256(raw).hexdigest(), asset["sha256"])
            return json.loads(gzip.decompress(raw))

        core, envelope = decode(receipt["core"]), decode(receipt["history"])
        self.assertEqual(envelope["core_sha256"], receipt["core"]["sha256"])
        self.assertEqual(envelope["run_date"], core["run_date"])
        compressed = base64.b64decode(envelope["catalogue"]["gzip_base64"], validate=True)
        raw = gzip.decompress(compressed)
        self.assertEqual(hashlib.sha256(raw).hexdigest(), envelope["catalogue"]["sha256"])
        history = json.loads(raw)
        for section, total, extra in (("TD", 64, 17), ("Savings", 12, 10)):
            rows = core["sections"][section]["rates"]
            self.assertEqual(sum("source_rate_index" in row for row in rows), extra)
            current = Counter(map(tier_key, rows))
            self.assertEqual(len(current), total)
            self.assertEqual(current, Counter(tier_key(tier["row"]) for tier in history["sections"][section]))
