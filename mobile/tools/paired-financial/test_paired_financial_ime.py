import unittest
from xml.etree import ElementTree as ET

from paired_financial_android import Frame, keyboard
from paired_financial_ime import visible_quotes


class SavingsEvidenceTests(unittest.TestCase):
    def test_ime_geometry_requires_one_consistent_observation(self):
        hidden = "InsetsSource id=3 type=ime frame=[0,0][0,0] visible=false"
        active = "InsetsSource id=3 type=ime frame=[0,800][720,1600] visible=true"
        self.assertEqual(keyboard(hidden)[:2], (False, None))
        self.assertEqual(keyboard(active)[:2], (True, 800))
        for measurement in ("", hidden + "\n" + active, active.replace("[720,1600]", "[720,800]")):
            with self.subTest(measurement=measurement), self.assertRaises(ValueError):
                keyboard(measurement)

    def test_visible_identity_and_percentage_must_match_the_frozen_tier(self):
        node = ET.Element("node", {"resource-id": "rate-save:Bank%7CAccount:2",
                                   "content-desc": "Save, Account, Bank, Rate 2.23%"})
        frame = Frame(node, [node], 720, 1600, False, None, None, None)
        rows = {("Bank|Account", 2): {"product_name": "Account", "rate": "0.02225"}}
        self.assertEqual(visible_quotes(frame, rows)[("Bank|Account", 2)]["percent"], "2.23")
        with self.assertRaises(ValueError):
            visible_quotes(frame, {})
        node.set("content-desc", "Save, Account, Bank, Rate 2.22%")
        with self.assertRaises(ValueError):
            visible_quotes(frame, rows)

    def test_clipped_rate_card_attributes_without_rate_save(self):
        card = ET.Element("node", {
            "resource-id": "rate-card-Savings",
            "content-desc": "Affinity Savers, Geelong Bank, Rate 4.85%, Ongoing · $2k–$100k, Tier #2",
        })
        frame = Frame(card, [card], 720, 1600, False, None, None, None)
        rows = {
            ("Geelong|Affinity", 1): {"product_name": "Affinity Savers", "rate": "0.01"},
            ("Geelong|Affinity", 2): {"product_name": "Affinity Savers", "rate": "0.0485"},
            ("Other|Account", 1): {"product_name": "Other", "rate": "0.01"},
        }
        self.assertEqual(visible_quotes(frame, rows)[("Geelong|Affinity", 2)]["percent"], "4.85")
        card.set("content-desc", "Affinity Savers, Geelong Bank, Rate 4.84%, Ongoing")
        with self.assertRaises(ValueError):
            visible_quotes(frame, rows)


if __name__ == "__main__":
    unittest.main()
