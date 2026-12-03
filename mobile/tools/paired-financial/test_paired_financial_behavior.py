"""Negative controls for independent native price and source-evidence measurements."""

import json
from pathlib import Path
import tempfile
from unittest.mock import patch

from decimal import Decimal
import unittest
from types import SimpleNamespace
from xml.etree.ElementTree import Element

from paired_financial_behavior import occurrence, separate_option_bounds, verified_facts, visible_rate_percent


class NativeBalanceSourceChecks(unittest.TestCase):
    def test_option_positions_follow_catalogue_order_and_reject_overlap(self):
        self.assertTrue(separate_option_bounds([(0, 10, 100, 20), (0, 30, 100, 40), (0, 20, 100, 30)]))
        self.assertFalse(separate_option_bounds([(0, 10, 100, 25), (0, 30, 100, 40), (0, 20, 100, 30)]))
        self.assertFalse(separate_option_bounds([(0, 10, 100, 10)]))

    def backing_frame(self, evidence):
        nodes = []
        for label, value, y in evidence:
            nodes.append(Element("node", text=label, bounds=f"[10,{y}][99,{y+32}]"))
            nodes.append(Element("node", text=value, bounds=f"[110,{y}][335,{y+32}]"))
        return SimpleNamespace(nodes=nodes)

    def test_mismatched_labels_are_detected(self):
        expected = {"CDR balance": "≥$1000", "Bank brochure balance": "≥$10000"}
        frame = self.backing_frame(
            [("CDR balance", "≥$10000", 100), ("Bank brochure balance", "≥$1000", 145)]
        )
        self.assertFalse(verified_facts(frame, expected))

    def test_incomplete_or_duplicate_facts_do_not_pass(self):
        row = ("Bank brochure balance", "Unverified", 120)
        expected = {row[0]: row[1]}
        self.assertFalse(verified_facts(self.backing_frame([]), expected))
        self.assertFalse(verified_facts(self.backing_frame([row, row]), expected))
        self.assertEqual(verified_facts(self.backing_frame([row]), expected)[row[0]]["value"], row[1])

    def test_visible_advertised_digits_remain_exact(self):
        self.assertEqual(Decimal(visible_rate_percent([Element("node", {"resource-id": "compact-primary-rate", "text": "0.0100%"})])), Decimal("0.01"))
        self.assertNotEqual(Decimal(visible_rate_percent([Element("node", {"resource-id": "compact-primary-rate", "text": "0.001%"})])), Decimal("0.01"))
        for rows in ([], [Element("node", {"resource-id": "compact-primary-rate", "text": "0.01%"}), Element("node", {"resource-id": "compact-primary-rate", "text": "0.1%"})]):
            with self.assertRaises(ValueError):
                visible_rate_percent(rows)

    def test_tcu_requires_disconnected_android_before_and_after_the_scenario(self):
        from paired_financial_tcu_fixture import verify_offline
        state = {"airplaneMode": "1", "activeDefaultNetworks": ["none"]}
        with tempfile.TemporaryDirectory() as tmp:
            receipt = Path(tmp) / "network.json"
            for routes6, accepted in [("", True), ("default via fe80::1 dev eth0", False)]:
                sample = dict(state=state, routes="", routes6=routes6, dummyLinks="")
                with patch("paired_financial_tcu_fixture.network_sample", return_value=sample), patch(
                        "paired_financial_tcu_fixture.protect_app_network") as firewall:
                    if accepted:
                        verify_offline(receipt, "10123")
                        firewall.assert_called_once_with("10123")
                    else:
                        with self.assertRaises(ValueError):
                            verify_offline(receipt, "10123")
                    self.assertEqual(json.loads(receipt.read_bytes()), sample)

    def test_financial_tier_identity_is_unique(self):
        row = {"product_key": "account", "rate_index": 2}
        for source in ([row, row], [dict(row, rate_index=1)], []):
            with self.subTest(source=source), self.assertRaises(ValueError):
                occurrence({"sections": {"Savings": {"rates": source}}}, "account", 2)


if __name__ == "__main__":
    unittest.main()
