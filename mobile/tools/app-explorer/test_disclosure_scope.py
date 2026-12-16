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
        for invalid in (None, {}, dict(rate, rate=""), dict(rate, rate="NaN"), dict(rate, rate=0),
                        dict(rate, depositRateType=[]), dict(rate, tiers=[None])):
            with self.subTest(invalid=invalid):
                self.assertEqual(state(dict(original, depositRates=[invalid])), "unverified")

    def test_malformed_tier_keeps_all_rows_and_does_not_abort_other_providers(self):
        catalogue = importlib.import_module("deposit-catalogue")
        fixture = Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json"
        cases = json.loads(fixture.read_bytes())["products"]
        core = {"run_date": "2026-12-02", "sections": {
            section: {"rates": [row for case in cases if case["section"] == section for row in case["rows"]]}
            for section in ("Savings", "TD")
        }}
        products = {case["bank"]["productId"]: case["bank"] for case in cases}
        products["TCU001"]["depositRates"][0]["tiers"].append(None)
        with patch.object(catalogue, "product_url", side_effect=lambda _r, _b, pid: "https://example.org/" + pid):
            report = catalogue.report(core, [], lambda url: {"data": products[url.rsplit("/", 1)[1]]})
        self.assertEqual(report["rows"], sum(len(c["rows"]) for c in cases))
        savings = [r for r in report["observations"] if r["section"] == "Savings"]
        self.assertTrue(savings)
        self.assertTrue(all(r["error"] == "invalid deposit tiers" and r["rate"] == "unverified" for r in savings))
        self.assertTrue(any(r["section"] == "TD" and not r["error"] for r in report["observations"]))

    def test_blank_upper_bound_matches_only_an_open_upper_bound(self):
        catalogue = importlib.import_module("deposit-catalogue")
        fixture = Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json"
        case = next(c for c in json.loads(fixture.read_bytes())["products"] if c["bank"]["productId"] == "TCU001")
        product, row = case["bank"], case["rows"][0]
        product["depositRates"][0]["tiers"][0].pop("maximumValue")
        self.assertEqual(catalogue.compare(dict(row, balance_max=""), product, "Savings")["balance"], "matches")
        self.assertEqual(catalogue.compare(row, product, "Savings")["balance"], "differs")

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

    def test_maturity_checks_unnamed_application_intervals(self):
        fixed = dict(applicationType="MATURITY", additionalValue="P121D")
        for period, expected in (("P119D", "source_payment_conflict"), ("P121D", "value_present"),
                                 ("P4M", "source_payment_unverified"), ("P0D", "source_payment_unverified"),
                                 ([], "source_payment_unverified"), (None, "source_payment_unverified")):
            with self.subTest(period=period):
                source = dict(fixed, applicationFrequency=period)
                self.assertEqual(payment_state(source, "at_maturity", "P121D"), expected)
                self.assertEqual(payment_identity(source) == payment_identity(fixed), expected == "value_present")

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
