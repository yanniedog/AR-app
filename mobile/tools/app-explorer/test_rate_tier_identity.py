import importlib
import unittest

audit = importlib.import_module("rate-change-audit")


class TierIdentityTests(unittest.TestCase):
    def setUp(self):
        self.descriptor = dict(product_key="p", interest_payment="P1M", term_months=12,
                               balance_min=500, balance_max=1000, currency="GBP", lvr_tier="lvr_60-70%", rate_type="FIXED")
        self.observed = dict(self.descriptor, rate="0.04", rate_index=2, last_updated="today",
                             has_lender_website=True, broadly_available=True, rate_structure="FIXED",
                             lvr_min=60, lvr_max=70, lvr_min_inclusive=False, lvr_max_inclusive=True,
                             balance_scope_evidence={"cdr": {"minimum": "500", "maximum": "1000",
                                                             "minimumKind": "inclusive", "maximumKind": "inclusive"}})
        self.core = {"run_date": "2026-12-16", "sections": {"TD": {"rates": [self.observed]}}}
        self.tier = {"row": self.descriptor, "spans": [[0, 1, [3], 0], [1, 1, [4], 0]]}
        self.archive = {"run_dates": ["2026-12-15", "2026-12-16"], "sections": {"TD": [self.tier]}}

    def movement(self):
        return audit.archive_moves(self.core, self.archive)[("TD", "p", 2)]

    def test_enriched_rows_match_exact_catalogue_descriptors(self):
        self.assertEqual(self.movement(), ("2026-12-15", 3, "2026-12-16", 4))
        for field in [*self.descriptor, "future_financial_dimension"]:
            changed = {**self.observed, field: "changed"}
            self.assertNotEqual(audit.signature(changed), audit.signature(self.descriptor))

    def test_ambiguous_and_interrupted_series_never_prove_changes(self):
        self.archive["sections"]["TD"].append(self.tier)
        self.assertIsNone(self.movement())
        self.archive["sections"]["TD"].pop()
        self.tier["spans"][0][2].append(3)
        self.assertIsNone(self.movement())
        self.archive["run_dates"][0] = "2026-12-14"
        with self.assertRaisesRegex(ValueError, "calendar"):
            self.movement()

    def test_observed_financial_conflicts_remain_part_of_identity(self):
        for field, value in [("lvr_max", 72), ("lvr_min_inclusive", True), ("lvr_max_inclusive", False),
                             ("rate_structure", "variable"), ("balance_scope_evidence", {"cdr": {"minimum": "0"}})]:
            with self.subTest(field=field):
                self.assertNotEqual(audit.signature({**self.observed, field: value}), audit.signature(self.descriptor))

    def test_missing_and_explicit_lvr_bounds_are_distinct(self):
        self.assertNotEqual(audit.signature({"lvr_min": 70}), audit.signature({"lvr_min": 80}))

    def test_duplicate_current_tiers_and_recycled_indices_are_ambiguous(self):
        rates = self.core["sections"]["TD"]["rates"]
        rates.append({**self.observed, "rate_index": 3})
        self.assertEqual(list(audit.archive_moves(self.core, self.archive).values()), [None, None])
        rates[1] = {**self.observed, "currency": "AUD"}
        self.assertIsNone(self.movement())

    def test_invalid_spans_cannot_create_movements(self):
        for span in ([0, 1, [4], 0], [1, 0, [4], 0], [1, 1, [True], 0], [1, 2, [4], 0]):
            with self.subTest(span=span), self.assertRaisesRegex(ValueError, "historical rate"):
                self.tier["spans"][1] = span
                self.movement()
