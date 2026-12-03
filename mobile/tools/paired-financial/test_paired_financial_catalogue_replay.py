"""A selected quote requires one visible source tier, its own action and its exact native receipt."""

import json

from PIL import Image

import unittest

from pathlib import Path

from tempfile import TemporaryDirectory

from xml.etree import ElementTree as ET


from paired_financial_catalogue_replay import PACKAGE, selected_quote


def node(parent, rid="", text="", label="", bounds="[20,200][400,300]", **attributes):

    return ET.SubElement(
        parent,
        "node",
        {
            "package": PACKAGE,
            "class": "android.widget.TextView",
            "resource-id": rid,
            "text": text,
            "content-desc": label,
            "bounds": bounds,
            **attributes,
        },
    )


class NativeSelectedTier(unittest.TestCase):

    def test_rejects_rounded_price_sibling_identity_clipped_title_and_wrong_touch(self):

        edition = {"tag": "edition-1", "coreSha256": "c" * 64}

        row = {
            "product_key": "bank|A",
            "rate_index": 7,
            "rate": 0.02225,
            "product_name": "Foreign Currency",
            "provider": "Bank",
        }

        core = {"sections": {"Savings": {"rates": [row]}}}

        key = ["published-deposit-tier", "bank|A", 7]

        rid = json.dumps(key, separators=(",", ":"))

        receipt = ["rate-evidence", "edition-1", "c" * 64, "Savings", "bank|A", 7]

        for scenario in ["pass", "rounded", "sibling", "clipped", "wrong target"]:

            with self.subTest(scenario), TemporaryDirectory() as tmp:

                root = Path(tmp)

                before, after = ET.Element("hierarchy"), ET.Element("hierarchy")

                group = node(before)

                title = node(
                    group, rid, "Foreign Currency · Bank · Advertised rate · 2.225%"
                )

                if scenario == "clipped":

                    title.set("bounds", "[20,-10][400,300]")

                node(
                    group,
                    label="Product details",
                    clickable="true",
                    enabled="true",
                    bounds="[20,360][400,470]",
                )

                selected_id = receipt[:-1] + [8] if scenario == "sibling" else receipt

                quote = node(after, json.dumps(selected_id, separators=(",", ":")))

                node(
                    quote,
                    "selected-offer-rate",
                    "2.23%" if scenario == "rounded" else "2.2250%",
                )

                for stem, tree in [("before", before), ("after", after)]:

                    (root / ("selected-tier-" + stem + ".xml")).write_bytes(
                        ET.tostring(tree)
                    )

                    Image.new("RGB", (720, 1600), "white").save(
                        root / ("selected-tier-" + stem + ".png")
                    )
                (root / "selected-tier.json").write_text(
                    json.dumps(dict(product="bank|A", tier=7))
                )

                (root / "selected-tier-touch.json").write_text(
                    json.dumps(
                        {
                            "tierId": rid,
                            "buttonBounds": [
                                20,
                                360,
                                400,
                                471 if scenario == "wrong target" else 470,
                            ],
                        }
                    )
                )

                if scenario == "pass":

                    self.assertEqual(
                        selected_quote(root, core, edition, "Savings")["selectedText"],
                        "2.2250%",
                    )

                else:

                    with self.assertRaises(ValueError):

                        selected_quote(root, core, edition, "Savings")
