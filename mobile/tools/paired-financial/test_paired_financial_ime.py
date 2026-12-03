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
                                   "content-desc": "Save, Account, Bank, Rate 2.225%"})
        frame = Frame(node, [node], 720, 1600, False, None, None, None)
        rows = {("Bank|Account", 2): {"product_name": "Account", "rate": "0.02225"}}
        self.assertEqual(visible_quotes(frame, rows)[("Bank|Account", 2)]["percent"], "2.225")
        with self.assertRaises(ValueError):
            visible_quotes(frame, {})
        node.set("content-desc", "Save, Account, Bank, Rate 2.23%")
        with self.assertRaises(ValueError):
            visible_quotes(frame, rows)


if __name__ == "__main__":
    unittest.main()
