"""Exact original terms and one-payment equivalence for released deposit audits."""
import hashlib
import importlib
import json
from pathlib import Path
import unittest
from unittest.mock import patch
from subprocess import CompletedProcess
from urllib.parse import quote

from deposit_offer_evidence import bindings, decode
from cdr_rate_terms import payment_identity, payment_state
from native_td_identity import exact_save_target
from rate_evidence import catalog, checkpoint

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

    def bank(self, detail, *, wire=None, copies=1, rows=None):
        from rate_evidence import bank_checks
        row = dict(self.row, category=self.product["productCategory"])
        catalog = {("TD", row["product_key"]): rows if rows is not None else [row] * copies}
        details = {"schema_version": 1, "products": {row["product_key"]: detail}}
        with (patch("rate_evidence.edition", return_value=(details, {"sha256": "c" * 64})),
              patch("rate_evidence.fetch", return_value=b'{"data":[]}'),
              patch("rate_evidence.financial_brands", return_value={}),
              patch("rate_sources.registered_product_index", return_value=("https://example.org", None)),
              patch("rate_sources.fetch", return_value=wire or self.wire)):
            receipt, = bank_checks(catalog, set(), "2026-09-15", {})
        return receipt

    def test_sample_uses_the_original_offer_without_any_condition_rows(self):
        for evidence in (self.explicit, self.packed):
            result = self.bank({"offerEvidence": evidence})
            self.assertEqual(result["sourceComparison"], "same_bytes")
            self.assertEqual(result["offerComparison"], "matches")
            self.assertEqual(result["tierObservations"][0]["rateSourcePointer"], "/data/depositRates/0")
            self.assertEqual(result["detailsSha256"], "c" * 64)

    def test_expanded_sibling_band_resolves_pointer_from_source_rate_index(self):
        base = dict(self.row, category=self.product["productCategory"])
        larger_index = len(self.product["depositRates"]) + 1
        for evidence in (self.explicit, self.packed):
            for published_index in (2, larger_index):
                with self.subTest(version=evidence["schemaVersion"], rate_index=published_index):
                    row = dict(base, rate_index=published_index, source_rate_index=1)
                    result = self.bank({"offerEvidence": evidence}, rows=[row])
                    self.assertEqual(result["state"], "read")
                    self.assertEqual(result["sourceComparison"], "same_bytes")
                    self.assertEqual(result["offerComparison"], "matches")
                    self.assertEqual(result["tierObservations"][0]["tier"], 1)
                    self.assertEqual(result["tierObservations"][0]["rateSourcePointer"], "/data/depositRates/0")
        siblings = [dict(base, rate_index=1, source_rate_index=1),
                    dict(base, rate_index=2, source_rate_index=1)]
        result = self.bank({"offerEvidence": self.explicit}, rows=siblings)
        self.assertEqual(result["state"], "read")
        self.assertEqual([obs["tier"] for obs in result["tierObservations"]], [1, 1])
        self.assertEqual([obs["rateSourcePointer"] for obs in result["tierObservations"]],
                         ["/data/depositRates/0", "/data/depositRates/0"])
        self.assertEqual(self.bank({"offerEvidence": self.explicit},
                                   rows=[siblings[0], dict(siblings[0])])["state"], "published_offer_invalid")
        for invalid in (None, 0, -1, True):
            self.assertEqual(self.bank({"offerEvidence": self.explicit},
                                       rows=[dict(base, rate_index=2, source_rate_index=invalid)])["state"],
                             "published_offer_invalid")
        # Scope binding pins to source_rate_index=1, not published rate_index=2.
        second = self.product["depositRates"][1]
        shifted = dict(base, rate_index=2, source_rate_index=1, rate=second["rate"],
                       term=second["additionalValue"])
        scoped = self.bank({"offerEvidence": self.explicit}, rows=[shifted])
        self.assertEqual(scoped["state"], "read")
        self.assertEqual(scoped["tierObservations"][0]["tier"], 1)
        self.assertEqual(scoped["tierObservations"][0]["rateSourcePointer"], "/data/depositRates/0")
        self.assertEqual(scoped["tierObservations"][0]["cdrState"], "unmatched_scope")

    def test_invalid_offer_or_duplicate_index_never_falls_back_to_matching_terms(self):
        unavailable = dict(offerEvidenceStatus="retained_source_unavailable", rateConditions=self.conditions)
        self.assertEqual(self.bank(unavailable)["state"], "published_offer_unavailable")
        for detail in ({"offerTerms": {}}, {"offerEvidence": {**self.packed, "count": 0}},
                       dict(unavailable, offerEvidence=self.explicit)):
            self.assertEqual(self.bank(dict(detail, rateConditions=self.conditions))["state"], "published_offer_invalid")
        self.assertEqual(self.bank({"offerEvidence": self.explicit}, copies=2)["state"], "published_offer_invalid")

    def test_independent_sample_retains_changed_source_and_rejects_wrong_sibling(self):
        changed = self.bank({"offerEvidence": self.packed}, wire=self.wire + b" ")
        self.assertEqual((changed["sourceComparison"], changed["offerComparison"]), ("different_bytes", "unverified"))
        self.assertNotEqual(changed["state"], "read")
        self.assertNotIn("rateSourcePointer", changed["tierObservations"][0])
        self.explicit["entries"][-1]["rate"] = "0"
        wrong = self.bank({"offerEvidence": self.explicit})
        self.assertEqual(wrong["state"], "published_offer_differs")
        self.assertNotIn("tierObservations", wrong)

    def test_reversed_bank_bounds_and_null_tiers_are_not_open_ended(self):
        # The 18 December RSL Money index has both omitted and literal zero ceilings.
        entries = self.product["depositRates"]
        tier = {"minimumValue": "1000.00", "unitOfMeasure": "DOLLAR", "rateApplicationMethod": "WHOLE_BALANCE"}
        entries[0]["tiers"] = [tier]
        entries[1]["tiers"] = [dict(tier, maximumValue="0.00")]
        entries[2]["tiers"] = None
        result = self.bank({"offerTerms": {}}, wire=json.dumps({"data": self.product}).encode())
        self.assertEqual(result["state"], "published_offer_invalid")
        self.assertEqual(result["bankBandErrors"], [
            {"pointer": "/data/depositRates/1/tiers/0", "reason": "maximum_below_minimum",
             "minimum": "1000.00", "maximum": "0.00"},
            {"pointer": "/data/depositRates/2/tiers", "reason": "invalid_tier_list"}])
        self.assertNotIn("counts", result)

    def test_bank_band_validation_handles_signed_bounds_and_rejects_non_finite_values(self):
        from rate_sources import _bank_band_errors
        def dollar(low, high):
            return {"tiers": [{"unitOfMeasure": "DOLLAR", "minimumValue": low, "maximumValue": high}]}

        entries = [
            dollar("-10", "-20"),
            dollar(-10, -20),
            dollar("10", "-5"),
            dollar("-20", "-10"),
            dollar(-20, -10),
            dollar(True, False),
            dollar("NaN", "-1"),
            dollar("Infinity", "-Infinity"),
            dollar(float("inf"), float("-inf")),
            dollar(float("nan"), 0),
        ]
        self.assertEqual(list(_bank_band_errors(entries)), [
            {"pointer": "/data/depositRates/0/tiers/0", "reason": "maximum_below_minimum",
             "minimum": "-10", "maximum": "-20"},
            {"pointer": "/data/depositRates/1/tiers/0", "reason": "maximum_below_minimum",
             "minimum": "-10", "maximum": "-20"},
            {"pointer": "/data/depositRates/2/tiers/0", "reason": "maximum_below_minimum",
             "minimum": "10", "maximum": "-5"},
        ])

    def test_a_true_null_tier_list_preserves_only_verified_sibling_pointers(self):
        rates = self.product["depositRates"]
        rates[1]["tiers"] = None
        wire = json.dumps({"data": self.product}).encode()
        digest = hashlib.sha256(wire).hexdigest()
        self.explicit["entries"][1]["tiers"] = None
        self.explicit["sourceSha256"] = digest
        terms = dict(schemaVersion=1, sourceSha256=digest, slots=list(range(len(rates))), values=[])
        def conditions(row):
            return {key: row[key] for key in ("applicabilityConditions",) if key in row}

        for rate in rates:
            rows = rate.get("tiers", [])
            terms["values"].append([conditions(rate), None if rows is None else [conditions(t) for t in rows]])
        detail = dict(offerEvidence=self.explicit, offerTerms=terms)
        self.assertEqual(bindings(detail, None, self.product, digest), (None, {}))
        result = self.bank(detail, wire=wire)
        self.assertEqual(result["state"], "published_offer_invalid")
        self.assertNotIn("counts", result)
        self.assertEqual(result["verifiedSiblingPointers"], ["/data/depositRates/0"])
        self.assertEqual((result["publishedSourceSha256"], result["sourceComparison"]), (digest, "same_bytes"))
        self.assertNotIn("verifiedSiblingPointers", self.bank(detail, wire=wire + b" "))
        self.assertNotIn("verifiedSiblingPointers", self.bank(detail, wire=wire, copies=2))
        self.row["rate_index"] = 2
        self.assertNotIn("verifiedSiblingPointers", self.bank(detail, wire=wire))
        self.row["source_rate_index"] = 1
        self.assertEqual(self.bank(detail, wire=wire)["verifiedSiblingPointers"], ["/data/depositRates/0"])
        self.assertEqual(
            self.bank(detail, wire=wire, rows=[
                dict(self.row, category=self.product["productCategory"], rate_index=2, source_rate_index=1),
                dict(self.row, category=self.product["productCategory"], rate_index=3, source_rate_index=1),
            ])["verifiedSiblingPointers"],
            ["/data/depositRates/0"],
        )
        del self.row["source_rate_index"]
        self.row["rate_index"] = 1
        terms["values"][1][1] = []
        self.assertNotIn("verifiedSiblingPointers", self.bank(detail, wire=wire))
        terms["values"][1][1] = None
        self.explicit["entries"][1]["rate"] = "0.99"
        self.assertNotIn("verifiedSiblingPointers", self.bank(detail, wire=wire))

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


class TermCardBindingTest(unittest.TestCase):
    """People First collision on 18 December, build 634, Rates step 51."""

    def setUp(self):
        # Core f09f152e. The quoted price is deliberately absent from the identity.
        provider = 'People First and Heritage Bank'
        name = 'Term Deposit, ' + provider

        def deposit(product, term, months, payment, rate):
            return dict(provider=provider, product_id=product, product_name='Term Deposit',
                        product_key=f'{provider}|{product}|TERM_DEPOSITS|Term Deposit', rate_index=11,
                        term=term, term_months=months, interest_payment=payment, rate=rate)

        self.annual = deposit('78e74a3d-0266-49ea-9aa7-cb406845da8d', 'P1Y', '12', 'monthly', '0.057')
        self.other = deposit('8f46d7ad-ed48-49a5-a13f-783d3f1102a5', 'P11M', '11', 'unknown', '0.045')
        self.other['balance_min'] = '1000'
        base = dict(pkg='com.eyex.australianrates', enabled=True, selected=False, clickable=True)
        self.tab = dict(base, selected=True, desc='Term deposits', bounds=[0, 200, 100, 250])
        self.container = dict(base, id='compact-product-row', clickable=False, desc='', bounds=[32, 934, 688, 1078])
        self.card = dict(base, id='rate-card-TD', bounds=[184, 942, 584, 1069],
                         desc=f'{name}, Rate 5.70%, 1 yr · Monthly, Tier #11, Advertised rate ↑ 62 bps · 10 Dec 2026, '
                              'Observed: 18 Dec 2026 · Partial, Freshness · Unknown')
        self.save = dict(base, id='rate-save:' + quote(self.annual['product_key'], safe='') + ':11',
                         desc=f'Save, {name}, Rate 5.70%', bounds=[592, 958, 688, 1054])

    def observe(self, *nodes, rows=None, bound=True):
        sections = {section: {'rates': []} for section in ('Savings', 'TD', 'Mortgage')}
        sections['TD']['rates'] = rows or [self.annual, self.other]
        index, _ = catalog({'sections': sections})
        return checkpoint(dict(nodes=[self.tab, *nodes], size=[720, 1600]),
                          dict(name='verify term deposit rates', slug='td'), 'TD', 'Term deposits',
                          index, bound)['rows'][0]

    def test_control_and_independently_unique_displayed_term_bind_the_same_offer(self):
        for action in ('Save', 'Remove'):
            save = dict(self.save, desc=self.save['desc'].replace('Save,', action + ','))
            row = self.observe(self.container, self.card, save)
            self.assertEqual(row['state'], 'matched')
            self.assertEqual((row['product'], row['tier']), (self.annual['product_key'], 11))
            self.assertEqual(row['movement']['bps'], 62)
        # Both native prices may be wrong. Identity must still expose the discrepancy.
        wrong = [dict(n, desc=n['desc'].replace('5.70%', '4.50%')) for n in (self.card, self.save)]
        self.assertEqual(self.observe(self.container, *wrong)['state'], 'rate_differs')

    def test_unverified_condition_caption_preserves_identity_and_uncertainty(self):
        # Build 635, Rates step 51. ProductCard adds the condition warning
        # when details are present. It does not change the term or rate.
        def with_note(note):
            label = self.card['desc'].replace(', Tier #', note + ', Tier #')
            return self.observe(self.container, dict(self.card, desc=label), self.save)

        warning = ' · Conditions: Unverified'
        row = with_note(warning)
        self.assertEqual(row['state'], 'matched')
        self.assertEqual((row['product'], row['tier']), (self.annual['product_key'], 11))
        self.assertIn(warning, row['label'])
        self.assertEqual(row['movement']['bps'], 62)
        for changed in (warning[:-1], warning + warning, ' · 11 mo', ' · Quarterly', ' · $1,000+'):
            self.assertEqual(with_note(changed)['state'], 'ambiguous_identity')

    def test_ambiguous_or_inconsistent_nonprice_evidence_stays_unresolved(self):
        nodes = self.container, self.card, self.save
        for other in [dict(self.other, term='P12M', term_months='12'), dict(self.other, term=None),
                      dict(self.other, term_months='12'), dict(self.other, product_id=self.annual['product_id']),
                      dict(self.annual)]:
            with self.subTest(other=other):
                self.assertEqual(self.observe(*nodes, rows=[self.annual, other])['state'], 'ambiguous_identity')
        self.assertEqual(self.observe(*nodes, bound=False)['state'], 'ambiguous_identity')
        for broken in [
            nodes[1:], (*nodes, self.container), (*nodes, self.save),
            (*nodes[:2], dict(self.save, enabled=False)),
            (self.container, dict(self.card, desc=self.card['desc'].replace('1 yr', '1 yr · $1k+')), self.save),
            (dict(self.container, bounds=[32, 934, 585, 1078]), *nodes[1:]),
            (self.container, dict(self.card, desc=self.card['desc'].replace('Monthly', 'Quarterly')), self.save),
            (self.container, dict(self.card, desc=self.card['desc'].replace('1 yr', '11 mo')), self.save),
            (*nodes[:2], dict(self.save, id='rate-save:' + quote(self.other['product_key'], safe='') + ':11')),
            (*nodes[:2], dict(self.save, desc=self.save['desc'] + ', Rate index 11, Product ID other')),
            (*nodes[:2], dict(self.save, bounds=[592, 942, 688, 1038])),
        ]:
            with self.subTest(broken=broken):
                self.assertEqual(self.observe(*broken)['state'], 'ambiguous_identity')

    def test_short_save_label_binds_the_native_movement_card(self):
        nodes = [self.container, self.card, self.save]
        bound = exact_save_target(self.card, nodes, [self.annual, self.other])
        self.assertEqual([row['product_key'] for row in bound], [self.annual['product_key']])
        self.assertEqual(exact_save_target(self.card, nodes[1:], [self.annual, self.other]),
                         [self.annual, self.other])
