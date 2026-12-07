"""A selected quote requires one visible source tier, its own action and its exact native receipt."""

import json
import struct
import zlib
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET
from zipfile import ZipFile
from paired_financial_catalogue_replay import (
    PACKAGE,
    census_rows,
    census_precision,
    precision_identities,
    census_unpriced,
    selected_quote,
)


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
    def test_selected_denominator_includes_every_precise_occurrence_and_rejects_omissions(self):
        rates = [dict(product_key="A", rate_index=i, rate=r) for i, r in enumerate(
            ("0.02225", "2.225", None, "0.0001", "NaN"))]
        core = {"sections": {"Savings": {"rates": rates}}}
        self.assertEqual(precision_identities(core), {("A", 0), ("A", 1)})
        with TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "summary.json").write_text(json.dumps(dict(status="matched", edition={},
                    apkSha256="apk", sourceSha="src")))
            with self.assertRaisesRegex(ValueError, "Missing selected-price"):
                census_precision(root, core, {}, "apk", "src")
            with self.assertRaisesRegex(ValueError, "another source"):
                census_precision(root, core, {}, "other-apk", "src")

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
        for scenario in ["pass", "rounded", "sibling", "clipped", "wrong target", "preceding button"]:
            with self.subTest(scenario), TemporaryDirectory() as tmp:
                root = Path(tmp)
                before, after = ET.Element("hierarchy"), ET.Element("hierarchy")
                group = node(before, "published-deposit-tiers-Savings-" + edition["coreSha256"] + "-1-1", bounds="[10,50][710,1400]")
                title = node(
                    group, rid, "Foreign Currency · Bank · Advertised rate · 2.225%"
                )
                if scenario == "clipped":
                    title.set("bounds", "[20,-10][400,300]")
                node(
                    group,
                    rid=json.dumps(["published-deposit-details", "bank|A", 6 if scenario == "preceding button" else 7], separators=(",", ":")),
                    label="Product details",
                    clickable="true",
                    enabled="true",
                    bounds="[20,80][400,150]" if scenario == "preceding button" else "[20,360][400,470]",
                )
                selected_id = receipt[:-1] + [8] if scenario == "sibling" else receipt
                quote = node(after, json.dumps(selected_id, separators=(",", ":")))
                node(
                    quote,
                    "selected-offer-rate",
                    "2.23%" if scenario == "rounded" else "2.2250%",
                )
                for stem, tree in [("before", before), ("action", before), ("after", after)]:
                    (root / ("selected-tier-" + stem + ".xml")).write_bytes(
                        ET.tostring(tree)
                    )

                    def chunk(kind, data):
                        return (
                            struct.pack(">I", len(data))
                            + kind
                            + data
                            + struct.pack(">I", zlib.crc32(kind + data))
                        )

                    header = struct.pack(">IIBBBBB", 720, 1600, 8, 2, 0, 0, 0)
                    (root / ("selected-tier-" + stem + ".png")).write_bytes(
                        b"\x89PNG\r\n\x1a\n"
                        + chunk(b"IHDR", header)
                        + chunk(b"IDAT", zlib.compress(bytes((1 + 720 * 3) * 1600)))
                        + chunk(b"IEND", b"")
                    )
                (root / "selected-tier.json").write_text(
                    json.dumps(dict(product="bank|A", tier=7))
                )
                (root / "selected-tier-touch.json").write_text(
                    json.dumps(
                        {
                            "tierId": rid,
                            "buttonBounds": [20, 80, 400, 150] if scenario == "preceding button" else [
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


class NativePageArchives(unittest.TestCase):
    def test_priced_pages_require_complete_unique_contiguous_membership(self):
        edition = {"coreSha256": "c"}
        keys = ["A", "B"]
        core = {
            "sections": {
                "Savings": {
                    "rates": [
                        {
                            "product_key": k,
                            "product_name": k,
                            "provider": "NATIONAL AUSTRALIA BANK",
                            "rate_index": 1,
                            "rate": "0.02225",
                        }
                        for k in keys
                    ]
                }
            }
        }
        for defect in (
            "none",
            "missing",
            "repeat",
            "footer",
            "absent IME",
            "traversal name",
            "missing page",
        ):
            with self.subTest(defect), TemporaryDirectory() as tmp:
                out = Path(tmp)
                (out / "summary.json").write_text(
                    json.dumps(
                        dict(
                            section="Savings",
                            edition={"sha256": "c"},
                            apkSha256="apk",
                            sourceSha="source",
                            status="matched",
                            viewports=2,
                        )
                    )
                )
                with ZipFile(out / "native-hierarchies.zip", "w") as z:
                    for i, k in enumerate(keys, 1):
                        tree = ET.Element("hierarchy")
                        body = node(
                            tree,
                            "published-deposit-tiers-Savings-c-" + str(i) + "-2",
                            bounds="[0,50][720,1200]",
                        )
                        if not (defect == "missing" and i == 2):
                            seen = "A" if defect == "repeat" else k
                            node(
                                body,
                                json.dumps(
                                    ["published-deposit-tier", seen, 1],
                                    separators=(",", ":"),
                                ),
                                seen
                                + " · National Australia Bank · Advertised rate · 2.225%",
                            )
                        first = 1 if defect == "footer" and i == 2 else i
                        node(body, text=f"{first}–{i} / 2 rates")
                        if defect == "missing page" and i == 2:
                            continue
                        z.writestr(f"viewport-{i:04}.xml", ET.tostring(tree))
                        if not (defect == "absent IME" and i == 2):
                            z.writestr(
                                f"ime-{i:04}.txt",
                                "type=ime frame=[0,0][0,0] visible=false",
                            )
                    if defect == "traversal name":
                        z.writestr("../fake.xml", "<hierarchy/>")
                if defect == "none":
                    result = census_rows(out, core, edition, "Savings", "apk", "source")
                    self.assertEqual(
                        (result["products"], result["tiers"], result["pages"]),
                        (2, 2, 2),
                    )
                else:
                    with self.assertRaises((ValueError, KeyError)):
                        census_rows(out, core, edition, "Savings", "apk", "source")

    def test_unpriced_pages_exclude_cross_category_products_and_require_every_key(self):
        core = {"sections": {"Savings": {"rates": []}}}
        details = {
            "products": {
                k: {
                    "displayIdentity": {
                        "productCategory": category,
                        "provider": "NATIONAL AUSTRALIA BANK",
                        "name": k,
                    }
                }
                for k, category in [
                    ("A", "TRANS_AND_SAVINGS_ACCOUNTS"),
                    ("B", "TRANS_AND_SAVINGS_ACCOUNTS"),
                    ("Mortgage", "RESIDENTIAL_MORTGAGES"),
                ]
            }
        }
        edition = {"coreSha256": "core", "detailsSha256": "details"}
        for defect in (
            "none",
            "other category",
            "duplicate",
            "wrong footer",
            "missing terminal",
            "missing IME",
        ):
            with self.subTest(defect), TemporaryDirectory() as tmp:
                out = Path(tmp)
                (out / "summary.json").write_text(
                    json.dumps(
                        dict(
                            status="matched",
                            sourceSha="source",
                            apkSha256="apk",
                            **edition,
                        )
                    )
                )
                (out / "handset.png").write_bytes(bytes.fromhex("89504e470d0a1a0a"))
                with ZipFile(out / "native-pages.zip", "w") as z:
                    for i, expected in enumerate(("A", "B"), 1):
                        tree = ET.Element("hierarchy")
                        k = expected
                        if i == 2 and defect == "other category":
                            k = "Mortgage"
                        if i == 2 and defect == "duplicate":
                            k = "A"
                        node(
                            tree,
                            "product-unlisted:" + k,
                            label=k + ", National Australia Bank",
                            clickable="true",
                        )
                        node(
                            tree,
                            text=f"{i}–{i} / "
                            + ("3" if defect == "wrong footer" else "2")
                            + " products",
                        )
                        node(
                            tree,
                            label="Next page",
                            enabled=(
                                "false"
                                if i == 2 and defect != "missing terminal"
                                else "true"
                            ),
                        )
                        z.writestr(f"products-{i}.xml", ET.tostring(tree))
                        for suffix in ("-ime.txt", "-ime-after.txt"):
                            if defect != "missing IME" or suffix == "-ime.txt":
                                z.writestr(
                                    f"products-{i}" + suffix,
                                    "type=ime frame=[0,0][0,0] visible=false",
                                )
                if defect == "none":
                    result = census_unpriced(
                        out, core, details, edition, "apk", "source"
                    )
                    self.assertEqual((result["products"], result["pages"]), (2, 2))
                else:
                    with self.assertRaises((ValueError, KeyError)):
                        census_unpriced(out, core, details, edition, "apk", "source")

class PagerControlGeometry(unittest.TestCase):
    def test_partially_observed_footer_preserves_full_page_requirement(self):
        from paired_financial_catalogue_native import required_page_tiers
        footer = (821, 840, 1996)
        seen = set(range(1, 821))
        bottom = set(range(829, 841))
        self.assertEqual(required_page_tiers(footer, 820, 1996, bottom, seen), 20)
        for invalid in (bottom | {820}, set(range(821, 842))):
            with self.assertRaises(ValueError):
                required_page_tiers(footer, 820, 1996, invalid, seen)
        with self.assertRaises(ValueError):
            required_page_tiers((820, 839, 1996), 820, 1996, bottom, seen)

    def test_partial_next_uses_fully_visible_numbered_target(self):
        from paired_financial_catalogue_native import page_control
        root = ET.Element("node", bounds="[24,626][1056,4590]")
        next_button = node(root, label="Next page", bounds="[675,4535][755,4590]",
                           clickable="true", enabled="true")
        direct = node(root, label="Page 4", bounds="[571,4450][643,4522]",
                      clickable="true", enabled="true")
        self.assertIs(page_control(root, 4), direct)
        next_button.set("bounds", "[675,4500][755,4572]")
        self.assertIs(page_control(root, 4), next_button)
        root.remove(next_button)
        root.remove(direct)
        self.assertIsNone(page_control(root, 4))
