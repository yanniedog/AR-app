"""Exact original terms and one-payment equivalence for released deposit audits."""
import importlib
import json
from pathlib import Path
import unittest
from unittest.mock import patch
from subprocess import CompletedProcess

from cdr_rate_terms import payment_identity, payment_state

inventory = importlib.import_module("deposit-inventory")


class DisclosureScopeTests(unittest.TestCase):
    def test_tcu_notice_without_brand_is_bound_to_the_retained_endpoint(self):
        fixture = Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json"
        case = next(c for c in json.loads(fixture.read_bytes())["products"] if c["bank"]["productId"] == "TCU0030")
        original = case["bank"]
        self.assertNotIn("brand", original)
        row = {"id": "TCU0030", "category": "TERM_DEPOSITS"}

        def state(product, source=case["url"]):
            return inventory.inspect_missing(row, source, lambda _: {"data": product})["state"]

        self.assertEqual(state(original), "no published figure")
        self.assertEqual(state(original, case["url"] + "/other"), "priced product absent")
        self.assertEqual(state(dict(original, brand="other")), "priced product absent")
        rate, = original["depositRates"]
        self.assertEqual(state(dict(original, depositRates=[rate, dict(rate, additionalInfo="")])),
                         "priced product absent")
        self.assertEqual(state(dict(original, depositRates=[None])), "unverified")

    def test_one_payment_has_one_identity_only_with_proven_term(self):
        fixed = dict(applicationType="MATURITY", additionalValue="P1Y")
        yearly = dict(fixed, applicationType="PERIODIC", applicationFrequency="P12M")
        self.assertEqual(payment_identity(fixed), payment_identity(yearly))
        self.assertEqual(payment_identity(fixed), payment_identity(dict(fixed, applicationFrequency="P1Y")))
        for period in ("P6M", "P2Y", "P365D", None):
            self.assertNotEqual(payment_identity(fixed), payment_identity(dict(yearly, applicationFrequency=period)))
        self.assertNotEqual(payment_identity(fixed), payment_identity(dict(yearly, additionalValue="P6M-P12M")))
        self.assertEqual(payment_state(dict(fixed, applicationFrequency="P6M"), "at_maturity", "P1Y"),
                         "source_payment_conflict")
        self.assertIsNone(payment_identity({"applicationType": []})[0])


    def test_transient_retry_is_bounded_across_version_negotiation(self):
        catalogue = importlib.import_module("deposit-catalogue")
        def result(code, body=b""):
            return CompletedProcess([], 0, stdout=body+b"\n"+str(code).encode())
        source = (Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json").read_bytes()
        with patch("time.sleep"), patch("subprocess.run", side_effect=[result(502, b"failure"), result(200, source)]):
            self.assertEqual(catalogue.live_bytes("https://prd.tcu.com.au"), source)
        for codes in ([502, 406, 502], [404], [429]):
            with patch("time.sleep"), patch("subprocess.run", side_effect=[result(c) for c in codes]) as fetch:
                with self.assertRaises(RuntimeError):
                    catalogue.live_bytes("https://prd.tcu.com.au")
                self.assertEqual(fetch.call_count, len(codes))
