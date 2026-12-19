"""Two retained Stow It terms from 17 December 2026, in original response order.

CDR ed77c8e34574e395335e2cd22c5b6ac28f48cba084bece74fbbbe0197809f64c
Retail c4b43191cda89e09a3e728da2b3fb6ac3873bf183f6b2f62e0cbcab43be3cae1
Core b2cf08a2cb7f0b36753616ad503468e977692c46a77c18d64751e8f2d01c9500
"""
from datetime import date
from decimal import Decimal
import hashlib
import importlib
import json
import unittest

gold = importlib.import_module("deposit-goldfields")


class StowItAudit(unittest.TestCase):
    def setUp(self):
        stamp = "2026-11-09T03:01:05.0215Z"
        terms = (("P1M", "0.0505"), ("P9M", "0.0545"))
        self.feed = dict(productId="1006", name=gold.PRODUCT, lastUpdated=stamp, productCategory="TERM_DEPOSITS",
                         constraints=[dict(constraintType="OPENING_BALANCE", additionalValue="5000.00")],
                         depositRates=[dict(depositRateType="FIXED", applicationType="MATURITY", tiers=[],
                                            applicationFrequency=term, additionalValue=term, rate=value)
                                       for term, value in terms])
        self.rows = [dict(provider=gold.BANK, product_id="1006", product_name=gold.PRODUCT, category="TERM_DEPOSITS",
                          rate_type="FIXED", last_updated=stamp, term=term, rate_index=i, rate=value,
                          interest_payment="at_maturity") for i, (term, value) in enumerate(terms, 1)]
        self.core = dict(run_date="2026-12-17", sections={"TD": {"rates": self.rows}})
        self.table = {"P1M": Decimal("0.0505"), "P9M": Decimal("0.055")}

    def result(self):
        return gold.compare_terms(self.core, self.feed, date(2026, 12, 8), Decimal(5000), self.table)

    def test_disclosure_difference_does_not_implicate_matching_app_price(self):
        result = self.result()
        self.assertEqual(result["status"], "FAIL")
        self.assertEqual(result["appCdrDifferences"], 0)
        self.assertEqual(result["websiteCdrDifferences"], 1)
        self.assertEqual(result["appWebsiteDifferences"], 1)
        self.assertEqual(result["paymentFindings"], 0)
        self.assertEqual(result["observations"][1]["rateIndex"], 2)

    def test_app_matching_retail_does_not_clear_a_cdr_difference(self):
        self.rows[1]["rate"] = str(self.table["P9M"])
        result = self.result()
        self.assertEqual(result["status"], "FAIL")
        self.assertEqual(result["appCdrDifferences"], 1)
        self.assertEqual(result["appWebsiteDifferences"], 0)
        self.assertEqual(result["differences"], 1)

    def test_maturity_requires_consistent_timing_even_with_matching_prices(self):
        self.feed["depositRates"][1]["applicationFrequency"] = "P1M"
        self.table["P9M"] = Decimal(self.rows[1]["rate"])
        result = self.result()
        self.assertEqual(result["paymentFindings"], 1)
        self.assertEqual(result["observations"][1]["paymentState"], "source_payment_conflict")
        self.assertEqual(result["status"], "FAIL")

    def test_ambiguous_or_malformed_evidence_cannot_pass(self):
        for bad in (True, 2, None, "1"):
            with self.subTest(index=bad), self.assertRaises(ValueError):
                self.rows[0]["rate_index"] = bad
                self.result()
        self.rows[0]["rate_index"] = 1
        for bad in (None, "", {}, [None]):
            with self.subTest(tiers=bad), self.assertRaises(ValueError):
                self.feed["depositRates"][0]["tiers"] = bad
                self.result()

    def test_incomplete_retrieval_keeps_successful_source_hash(self):
        wire = json.dumps({"data": self.feed}).encode()
        manifest = {"files": {"core": {"sha256": "b2cf08a2cb7f0b36753616ad503468e977692c46a77c18d64751e8f2d01c9500"}}}

        def unavailable(url):
            raise TimeoutError("retail timeout")

        result = gold.audit(manifest, self.core, lambda url: wire, unavailable)
        self.assertEqual(result["status"], "INCOMPLETE")
        self.assertEqual(result["cdrSha256"], hashlib.sha256(wire).hexdigest())
        self.assertNotIn("websiteSha256", result)
