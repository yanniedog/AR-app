from copy import deepcopy
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
from rate_movement_observations import native_claims, released_witnesses

LABEL = "Strong Start Saver, Bank First, Rate 5.90%, Tier #1, Advertised rate ↑ 25 bps · 25 Nov 2026"
KEY = "Bank First|acct"
TIER = {"rate_index": 1, "rate_type": "VARIABLE"}


class ReleasedMovementWitnessTest(unittest.TestCase):
    def setUp(self):
        self.step = {"slug": "001-rates", "session": True, "name": "switch to savings", "deviceDay": "2026-12-04"}
        self.capture = {
            "size": [720, 1600],
            "nodes": [
                self.node("rate-card-Savings", LABEL, [140, 300, 550, 450]),
                self.node(
                    "rate-save:Bank%20First%7Cacct:1",
                    "Save, Strong Start Saver",
                    [560, 330, 680, 420],
                ),
            ],
        }
        self.evidence = {
            "checkpoints": [
                {
                    "section": "Savings",
                    "capture": "001-rates",
                    "rows": [
                        {
                            "product": KEY,
                            "tier": 1,
                            "label": LABEL,
                            "state": "matched",
                            "field": "rate",
                            "movement": {
                                "basis": "selected_tier",
                                "bps": 25,
                                "dateLabel": "25 Nov 2026",
                            },
                        }
                    ],
                }
            ],
            "movements": [
                {
                    "section": "Savings",
                    "product": KEY,
                    "tier": 1,
                    "bps": 25,
                    "observedBps": 25,
                    "basis": "selected_tier",
                    "metric": "rate",
                    "state": "selected_tier_core_delta_matches",
                    "previous": "2026-11-24",
                    "day": "2026-11-25",
                    "observations": [
                        self.observation("2026-11-24", "0.0565", 2),
                        self.observation("2026-11-25", "0.059", 1),
                    ],
                }
            ],
        }

    @staticmethod
    def node(id_, desc, box):
        return dict(
            id=id_,
            desc=desc,
            bounds=box,
            pkg="com.eyex.australianrates",
            enabled=True,
            clickable=True,
        )

    @staticmethod
    def observation(day, rate, tier):
        return {
            "day": day,
            "tag": "app-payload-" + day + "-r000001",
            "sha256": "a" * 64,
            "rate": rate,
            "tiers": [{**TIER, "rate_index": tier}],
        }

    def run_case(self, evidence=None):
        return released_witnesses(
            self.evidence if evidence is None else evidence,
            [self.step],
            lambda _: self.capture,
        )

    def test_compact_mortgage_row_uses_its_adjacent_native_tier_identity(self):
        card = self.capture["nodes"][0]
        card.update(id="", cls="Button", desc=LABEL.replace("Rate 5.90%", "Comparison rate 5.90%"))
        observed, = native_claims(self.capture, "Mortgage", self.step)
        self.assertEqual((observed[0], observed[1], observed[2]), (card["desc"], KEY, 1))
        self.capture["nodes"][1]["bounds"] = [10, 340, 80, 410]
        with self.assertRaisesRegex(ValueError, "adjacent"):
            native_claims(self.capture, "Mortgage", self.step)

    def test_unrelated_save_on_the_same_horizontal_row_is_not_a_tier_identity(self):
        for bounds in ([30, 330, 100, 420], [680, 330, 706, 420]):
            self.capture["nodes"][1]["bounds"] = bounds
            with self.assertRaisesRegex(ValueError, "adjacent"):
                self.run_case()

    def test_omitted_native_checkpoint_cannot_remove_an_observed_movement(self):
        steps = [self.step, dict(self.step, name="open savings search", slug="002-rates")]
        with self.assertRaisesRegex(ValueError, "destinations"):
            released_witnesses(self.evidence, steps, lambda _: self.capture)

    def test_native_and_dated_values_may_span_reordered_tier_indexes(self):
        self.assertEqual(self.run_case(), {"occurrences": 1, "historicalMovements": 1})

    def test_missing_extra_wrong_basis_or_wrong_historical_value_remains_blocking(self):
        for mutation in [
            lambda e: e["checkpoints"][0]["rows"].clear(),
            lambda e: e["movements"].clear(),
            lambda e: e["movements"].append(deepcopy(e["movements"][0])),
            lambda e: e["checkpoints"][0]["rows"][0].update(field="comparison_rate"),
            lambda e: e["movements"][0].update(day="2026-11-24"),
            lambda e: e["movements"][0]["observations"][0].update(rate="0.0575"),
            lambda e: e["movements"][0]["observations"][0]["tiers"][0].update(
                rate_type="FIXED"
            ),
        ]:
            evidence = deepcopy(self.evidence)
            mutation(evidence)
            with self.subTest(evidence=evidence), self.assertRaises(ValueError):
                self.run_case(evidence)

    def test_adjacent_save_tier_must_match_native_card(self):
        self.capture["nodes"][1]["id"] = "rate-save:Bank%20First%7Cacct:2"
        with self.assertRaises(ValueError):
            self.run_case()
