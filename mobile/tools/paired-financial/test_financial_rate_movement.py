"""Keep the published Strong Start Saver movement bound to its native tier and date."""

from copy import deepcopy
import unittest
from unittest.mock import patch

import paired_financial_measure as judge
from rate_movement_claims import CHANGE

KEY = "Bank First|f1d7c8a4-9e63-4b2f-8a71-c5e904d2b6ef|TRANS_AND_SAVINGS_ACCOUNTS|Strong Start Saver"
LABEL = "Strong Start Saver, Bank First, Rate 5.90%, Ongoing · $0–$50k, Tier #1, Advertised rate ↑ 25 bps · 25 Nov 2026, Freshness · Unknown"
CORE = {
    "run_date": "2026-12-04",
    "sections": {section: {"rates": []} for section in judge.rate_evidence.SECTIONS},
    "exact_rate_moves": {
        "Savings": {KEY: {"1": ["2026-11-24", 0.0565, "2026-11-25", 0.059]}}
    },
}
CORE["sections"]["Savings"]["rates"].append(
    dict(
        product_key=KEY,
        product_name="Strong Start Saver",
        provider="Bank First",
        rate_index=1,
        rate="0.059",
    )
)


def checkpoint(label):
    nodes = [
        dict(
            pkg="com.eyex.australianrates",
            enabled=True,
            clickable=True,
            selected=selected,
            bounds=[0, y, 500, y + 40],
            desc=desc,
        )
        for y, desc, selected in [(30, "Savings", True), (80, label, False)]
    ]
    labels, _ = judge.rate_evidence.catalog(CORE)
    with patch.object(judge.rate_evidence, "CHANGE", CHANGE):
        return judge.rate_evidence.checkpoint(
            {"size": [720, 1600], "nodes": nodes},
            {"name": "open savings search", "slug": "open-savings-search"},
            "Savings",
            "Savings",
            labels,
        )


class FinancialMovementTest(unittest.TestCase):
    def test_selected_advertised_change_matches_current_and_both_dated_source_observations(
        self,
    ):
        check = checkpoint(LABEL)
        self.assertEqual(check["errors"], [])
        row = check["rows"][0]
        self.assertEqual(
            (row["product"], row["tier"], row["field"], row["displayedPercent"]),
            (KEY, 1, "rate", "5.90"),
        )
        self.assertEqual(
            row["movement"],
            dict(basis="selected_tier", bps=25, dateLabel="25 Nov 2026"),
        )
        _, products = judge.rate_evidence.catalog(CORE)

        def edition(index, day):
            core = deepcopy(CORE)
            core["sections"]["Savings"]["rates"][0]["rate"] = (
                "0.0565" if day == "2026-11-24" else "0.059"
            )
            return core, {"tag": "published-" + day}

        with patch.object(judge.rate_evidence, "edition", edition):
            moves = judge.rate_evidence.movement_receipts(
                [check], {"dates": {"2026-11-24": {}, "2026-11-25": {}}}, {}, products
            )
        self.assertEqual(len(moves), 1)
        self.assertEqual(
            (
                moves[0]["state"],
                moves[0]["metric"],
                moves[0]["tier"],
                moves[0]["day"],
                moves[0]["observedBps"],
            ),
            ("selected_tier_core_delta_matches", "rate", 1, "2026-11-25", 25),
        )
        receipt = {"checkpoints": [check], "movements": moves}
        self.assertEqual(
            judge.movement_denominator(receipt, CORE, "unused")["rows"][0][-1],
            {"bps": 25, "day": "2026-11-25"},
        )
        for changed in ("Rate", "Best advertised"):
            self.assertEqual(
                checkpoint(LABEL.replace("Advertised rate", changed))["rows"][0][
                    "movement"
                ]["basis"],
                "selected_tier" if changed == "Rate" else "product_best",
            )
        for repl in [
            ("↑ 25", "↓ 25"),
            ("↑ 25", "↑ 24"),
            ("Advertised rate ↑", "Best advertised ↑"),
        ]:
            with self.assertRaises(ValueError):
                judge.movement_denominator(
                    {
                        "checkpoints": [checkpoint(LABEL.replace(*repl))],
                        "movements": moves,
                    },
                    CORE,
                    "unused",
                )
        for changes in (
            {"day": "2026-11-24"},
            {"tier": 2},
            {"metric": "comparison_rate"},
        ):
            with self.assertRaises(ValueError):
                judge.movement_denominator(
                    {"checkpoints": [check], "movements": [{**moves[0], **changes}]},
                    CORE,
                    "unused",
                )
        wrong_field = deepcopy(receipt)
        wrong_field["checkpoints"][0]["rows"][0]["field"] = "comparison_rate"
        with self.assertRaisesRegex(ValueError, "advertised movement"):
            judge.movement_denominator(wrong_field, CORE, "unused")
