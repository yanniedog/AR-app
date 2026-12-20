"""Exact original terms and one-payment equivalence for released deposit audits."""
import importlib
import json
from collections import Counter
from decimal import Decimal
from pathlib import Path
import unittest
from unittest.mock import patch
from subprocess import CompletedProcess

from deposit_offer_evidence import bindings, decode
from cdr_rate_terms import payment_identity, payment_state

inventory = importlib.import_module("deposit-inventory")
offers = importlib.import_module("deposit-offers")


class MacquarieDisclosureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # The four financial tables from offers.SITE on 20 December 2026.
        # Retain the product ids, headings and table cells, omitting other page content.
        # SHA-256 441bdc5014864e85a1c9d50604eb69e5bf9433ceb8b70f468ab32743e0a21969
        cls.source = (Path(__file__).parent / "testdata/macquarie-td-tables-20261220.html").read_bytes()

    def test_digital_and_standard_payment_headings(self):
        prices = offers.bank_table(self.source)
        digital, standard = "TD001MBLTDA002", "TD001MBLTDA001"
        self.assertEqual(Counter(key[:2] for key in prices), {
            (digital, "under"): 4, (digital, "over"): 4,
            (standard, "under"): 33, (standard, "over"): 33,
        })
        self.assertEqual(prices[digital, "under", 3, "at_maturity"], Decimal("0.0545"))
        self.assertEqual(prices[digital, "over", 3, "at_maturity"], Decimal("0.052"))
        self.assertEqual(prices[standard, "under", 36, "monthly"], Decimal("0.0198"))

    def test_reject_ambiguous_payment_headings_before_reading_prices(self):
        only = "Interest paid at maturity\xa0(only)".encode()
        # Leave prices untouched. The extra column also makes the first row
        # incomplete, so the exception must specifically identify the header.
        mixed = self.source.replace(only, only + b"</th><th>Interest paid monthly", 1)
        with self.assertRaisesRegex(ValueError, "unrecognised bank payment columns"):
            offers.bank_table(mixed)
        duplicate = self.source.replace(b"Interest paid monthly", b"Interest paid quarterly", 1)
        with self.assertRaisesRegex(ValueError, "duplicate bank payment columns"):
            offers.bank_table(duplicate)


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

    def test_html_response_keeps_digest_and_cannot_confirm_price(self):
        catalogue = importlib.import_module("deposit-catalogue")
        fixture = Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json"
        row = json.loads(fixture.read_bytes())["products"][0]["rows"][0]
        core = {"run_date": "2026-12-02", "sections": {"Savings": {"rates": [row]}, "TD": {"rates": []}}}
        with patch.object(catalogue, "product_url", return_value="https://example.org"):
            report = catalogue.report(core, [], lambda url: b"\xef\xbb\xbf<!DOCTYPE html>")
        observed, = report["observations"]
        self.assertIn("HTML", observed["error"])
        self.assertEqual((report["status"], observed["rate"]), ("INCOMPLETE", "unverified"))
        self.assertIsNotNone(observed["matchedDisplayedOffer"]["bankResponseSha256"])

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

    def test_same_maturity_cannot_select_a_conflicting_monthly_sibling(self):
        # Alex.Bank Term Deposit - Direct, Dec 17. The second quote explicitly
        # contradicts its own application type and cannot stand for the first.
        catalogue = importlib.import_module("deposit-catalogue")
        term = dict(depositRateType="FIXED", additionalValue="P1Y")
        yearly = dict(term, applicationType="PERIODIC", applicationFrequency="P1Y", rate="0.05")
        conflict = dict(term, applicationType="MATURITY", applicationFrequency="P1M", rate="0.049")
        row = dict(rate_type="FIXED", term="P1Y", interest_payment="at_maturity")
        key = catalogue.displayed_offer_key
        expected = key(row, "TD", source=False)
        self.assertIsNotNone(expected)
        self.assertEqual(key(yearly, "TD", source=True), expected)
        self.assertEqual(key(dict(row, interest_payment="annually"), "TD", source=False), expected)
        self.assertIsNone(key(conflict, "TD", source=True))
        self.assertNotEqual(key(dict(yearly, applicationFrequency="P6M"), "TD", source=True), expected)

    def test_bonus_conditions_and_source_occurrence_are_not_interchangeable(self):
        catalogue = importlib.import_module("deposit-catalogue")
        key = catalogue.displayed_offer_key
        row = dict(product_id="p", rate_type="BONUS", term="5 purchases", rate_index=3, rate="0.0575")
        src = dict(depositRateType="BONUS", additionalValue="5  purchases", rate="0.005")
        offer = key(row, "Savings", source=False)
        self.assertEqual(key(src, "Savings", source=True), offer)
        self.assertNotEqual(key(dict(src, additionalValue="Lock Saver"), "Savings", source=True), offer)
        product = {"productId": "p"}
        for index in (3, True, 2.0):
            result = catalogue.matched_displayed_offer(dict(row, rate_index=index), product, "Savings",
                                                       {offer: [(2, src)]}, {"revision": "same"})
            self.assertEqual(result["state"], "unverified")
        for index in (True, 1.0):
            result = catalogue.compare(dict(row, rate_index=index), dict(product, depositRates=[src]), "Savings",
                                       {"reportedUpdateTime": "same", "revision": "same"})
            self.assertEqual(result["identity"], "occurrence unavailable")

    def test_currency_proof_and_unparseable_bounds(self):
        catalogue = importlib.import_module("deposit-catalogue")
        row = dict(product_id="p", rate_type="VARIABLE", rate="0.05", currency="AUD",
                   rate_index=1, last_updated="t", balance_min="0")
        tier = dict(unitOfMeasure="DOLLAR", minimumValue="0")
        source = dict(depositRateType="VARIABLE", rate="0.05", tiers=[tier])
        product = dict(productId="p", lastUpdated="t", depositRates=[source])
        for level in (product, source, tier):
            with self.subTest(level=list(level)):
                level["currency"] = "USD"
                result = catalogue.compare(row, product, "Savings")
                self.assertEqual((result["currency"], result["rate"]), ("differs", "unverified"))
                level["currency"] = "AUD"
                self.assertEqual(catalogue.compare(row, product, "Savings")["currency"], "matches")
                del level["currency"]
        self.assertEqual(catalogue.compare(row, product, "Savings")["currency"], "unverified")
        for invalid in ("NaN", {}, True, "not an amount"):
            tier["minimumValue"] = invalid
            with self.assertRaises(ValueError):
                catalogue.deposit_rates(product)

    def test_transient_retry_is_bounded_across_version_negotiation(self):
        catalogue = importlib.import_module("deposit-catalogue")
        def result(code, body=b""):
            return CompletedProcess([], 0, stdout=body+b"\n"+str(code).encode())
        source = (Path(__file__).parent / "testdata/cdr-product-term-excerpts-20261202.json").read_bytes()
        with patch("time.sleep"), patch("subprocess.run", side_effect=[result(502, b"failure"), result(200, source)]):
            self.assertEqual(catalogue.live_bytes("https://prd.tcu.com.au"), source)
        with patch("time.sleep"), patch("subprocess.run", return_value=CompletedProcess(
                [], 6, stdout=b"\n000")) as fetch:
            with self.assertRaisesRegex(RuntimeError, "CDR DNS failure"):
                catalogue.live_bytes("https://prd.tcu.com.au")
            self.assertEqual(fetch.call_count, 2)
        for codes in ([502, 406, 502], [404], [429]):
            with patch("time.sleep"), patch("subprocess.run", side_effect=[result(c) for c in codes]) as fetch:
                with self.assertRaises(RuntimeError):
                    catalogue.live_bytes("https://prd.tcu.com.au")
                self.assertEqual(fetch.call_count, len(codes))


class DepositBindingTests(unittest.TestCase):
    def setUp(self):
        directory = Path(__file__).parents[2] / "__tests__/fixtures/rateConditions"
        prefix = "macquarie-digital-2026-09-15"
        self.wire = (directory / (prefix + ".json")).read_bytes()
        self.product = json.loads(self.wire)["data"]
        self.explicit, self.packed, self.conditions = (
            json.loads((directory / f"{prefix}.{name}.json").read_bytes())
            for name in ("offers", "packed", "rate-conditions"))
        first = self.product["depositRates"][0]
        self.row = dict(product_key=self.product["productId"], product_id=self.product["productId"],
                        product_name=self.product["name"], provider=self.product["brand"],
                        last_updated=self.product["lastUpdated"], rate_index=1,
                        rate=first["rate"], term=first["additionalValue"],
                        interest_payment="at_maturity", rate_type=first["depositRateType"])

    def report(self, evidence, *, wire=None, copies=1):
        catalogue = importlib.import_module("deposit-catalogue")
        detail = {"offerEvidence": evidence, "rateConditions": self.conditions}
        core = {"run_date": "2026-09-15", "sections": {
            "Savings": {"rates": []}, "TD": {"rates": [self.row] * copies}}}
        with patch.object(catalogue, "product_url", return_value="https://example.org"):
            return catalogue.report(core, [], lambda url: wire or self.wire, {self.row["product_key"]: detail})

    def test_additive_qualifiers_bind_both_formats_and_their_tiers(self):
        digest = self.packed["sourceSha256"]
        rates = self.product["depositRates"]
        for evidence in (self.explicit, self.packed):
            _, quotes = decode(evidence)
            terms = {"schemaVersion": 1, "sourceSha256": digest, "slots": list(range(len(quotes))),
                     "values": [[{}, [{} for _ in row["tiers"]]] for _, row in quotes]}
            for target, rate in zip(terms["values"], rates):
                for projection, item in zip([target[0], *target[1]], [rate, *rate.get("tiers", [])]):
                    if "applicabilityConditions" in item:
                        projection["applicabilityConditions"] = item["applicabilityConditions"]
            detail = dict(offerEvidence=evidence, offerTerms=terms)
            self.assertEqual(bindings(detail, None, self.product, digest)[1][1]["state"], "matches")
            terms["values"][0][1][0]["paymentFrequency"] = "P1Y"
            self.assertEqual(bindings(detail, None, self.product, digest)[1][1]["state"], "differs")
            for mutation in (dict(sourceSha256="0" * 64), dict(slots=[0]), dict(values=[]), dict(schemaVersion=True)):
                changed = dict(detail, offerTerms=dict(terms, **mutation))
                self.assertEqual(bindings(changed, None, self.product, digest), (None, {}))
        for orphan in (dict(offerTerms=terms), dict(offerEvidenceStatus="retained_source_unavailable")):
            self.assertEqual(bindings(orphan, digest, self.product, digest), (None, {}))

    def test_explicit_and_dense_receipts_bind_the_actual_response(self):
        self.assertEqual(decode(self.explicit), decode(self.packed))
        explicit = self.report(self.explicit)
        self.assertEqual(explicit, self.report(self.packed))
        row, = explicit["observations"]
        self.assertEqual((row["binding"], row["rate"]), ("matches", "matches"))
        self.assertEqual(row["sourceBinding"]["rateSourcePointer"], "/data/depositRates/0")
        self.assertEqual(row["sourceBinding"]["tierCount"], 1)
        self.assertEqual(row["matchedDisplayedOffer"]["revision"], "same")

    def test_reordered_or_invalid_data_cannot_use_the_legacy_digest(self):
        entries = self.packed["entries"]
        band = entries[0][3][0]
        for target, key, value in (
            (self.packed, "schemaVersion", True), (self.packed, "count", len(entries) - 1),
            (self.packed, "sourceSha256", "0"*64), (self.packed, "path", "/data/lendingRates"),
            (entries[0], 0, False), (entries[0], 2, True), (band, 0, 1), (band, 1, 32),
            (entries[0][1], 0, 512), (entries, 0, entries[1]),
            (self.explicit["entries"][0], "tiers", None),
            (self.explicit["entries"][0], "rateIndex", True),
            (self.explicit["entries"][0]["tiers"][0], "tierSourcePointer", "/data/depositRates/1/tiers/0"),
        ):
            with self.subTest(key=key, value=value):
                envelope = self.explicit if key in ("tiers", "rateIndex", "tierSourcePointer") else self.packed
                old, target[key] = target[key], value
                try:
                    observed, = self.report(envelope)["observations"]
                    self.assertEqual(observed["binding"], "unverified")
                    self.assertEqual(observed["rate"], "unverified")
                    self.assertEqual(observed["matchedDisplayedOffer"]["revision"], "unverified")
                finally:
                    target[key] = old

    def test_inconsistent_sibling_disclosure_blocks_the_whole_mapping(self):
        self.packed["entries"][-1][3][0][2] = self.packed["entries"][0][3][0][2]
        report = self.report(self.packed)
        self.assertEqual(report["status"], "FAIL")
        row, = report["observations"]
        self.assertEqual(row["binding"], "differs")
        self.assertEqual(row["matchedDisplayedOffer"]["state"], "unverified")

    def test_agreeing_metadata_cannot_hide_an_altered_rate(self):
        self.packed["entries"][0][1][1] = self.packed["entries"][-1][1][1]
        report = self.report(self.packed)
        self.assertEqual(report["differences"], 1)
        self.assertEqual(report["unverifiedRateRows"], 1)

    def test_original_index_is_not_the_filtered_ordinal(self):
        root = "/data/depositRates"
        self.explicit["invalidRatePointers"] = [root + "/0"]
        for i, entry in enumerate(self.explicit["entries"], 1):
            entry["rateSourcePointer"] = f"{root}/{i}"
            entry["tiers"][0]["tierSourcePointer"] = f"{root}/{i}/tiers/0"
        self.assertEqual(decode(self.explicit)[1][0][0], root + "/1")
        self.assertEqual(self.report(self.explicit)["differences"], 1)

    def test_reused_ordinal_never_confirms_duplicate_rows(self):
        report = self.report(self.packed, copies=2)
        self.assertEqual(report["unconfirmedSourceRevisionRows"], 2)
        self.assertEqual(report["unverifiedRateRows"], 2)

    def test_changed_order_reports_both_new_position_and_conflicting_terms(self):
        self.product["depositRates"].reverse()
        wire = json.dumps({"data": self.product}).encode()
        report = self.report(self.packed, wire=wire)
        row, = report["observations"]
        self.assertEqual(report["differences"], 1)
        self.assertEqual(row["binding"], "unverified")
        self.assertEqual(row["matchedDisplayedOffer"]["revision"], "different")
        self.assertIn("term", row["positionDifferences"])
        self.assertEqual(row["sourceBinding"]["projectedIndex"], len(self.product["depositRates"]))

    def test_same_numeric_amount_preserves_significant_digits_and_missing_fields(self):
        first = self.packed["entries"][0][3][0]
        first[2] += ".00"
        self.assertEqual(self.report(self.packed)["observations"][0]["binding"], "matches")
        for changed in (first[2] + "000000000001", "", None):
            first[2] = changed
            self.assertEqual(self.report(self.packed)["observations"][0]["binding"], "differs")
