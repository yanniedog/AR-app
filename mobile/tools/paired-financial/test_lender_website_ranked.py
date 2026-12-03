import base64
import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

from paired_financial_android import PACKAGE
from paired_lender_website_ranked import replay_ranked

PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9ZJOMAAAAASUVORK5CYII=")
SECTIONS = ("Mortgage", "Savings", "TD")


class RankedEvidence(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.core = {"sections": {}}
        self.destinations = set()
        self.observations = {}
        self.sequence = 0
        for section in SECTIONS:
            self.core["sections"][section] = {"rates": [
                {"product_key": section + suffix, "rate_index": 0, "product_name": "Account " + suffix, "provider": "UnlinkedBank" if suffix == "unlinked" else "LinkedBank", "rate":"0.025"}
                for suffix in ("linked", "unlinked")]}
            self.destinations.add(section + "linked")
            record = {"screens": []}
            for mode in ("on", "off", "restored"):
                filename, observations = self.capture(section, mode != "off")
                record["screens"].append(filename)
                record[mode] = observations
            self.observations[section] = record
        witness = {"provider": "UnlinkedBank", "screens": [], "states": []}
        for enabled in (False, True, False):
            filename, observed = self.capture("TD", enabled, search=True)
            witness["screens"].append(filename)
            witness["states"].append(observed)
        self.observations["unlinkedSearch"] = witness
        filename, rows = self.capture("Mortgage", False)
        self.observations["commonSession"] = {"screen": filename, "fullMortgage": rows}
        (self.root / "observations.json").write_text(json.dumps(self.observations))

    def capture(self, section, enabled, search=False):
        self.sequence += 1
        stem = self.root / f"{self.sequence:04d}-ranked"
        root = ET.Element("hierarchy")
        common = {"package": PACKAGE, "bounds": "[0,0][1,1]", "visible-to-user": "true"}
        ET.SubElement(root, "node", {**common, "resource-id": "lender-website-available",
            "class": "android.widget.Switch", "content-desc": "Lender website available",
            "checked": str(enabled).lower(), "checkable": "true", "clickable": "true"})
        rows = []
        items = self.core["sections"][section]["rates"][:1]
        if search:
            ET.SubElement(root, "node", {**common, "text": "UnlinkedBank", "class": "android.widget.EditText"})
            items = [] if enabled else self.core["sections"][section]["rates"][1:]
            if enabled:
                ET.SubElement(root, "node", {**common, "text": "No matching products"})
        for item in items:
            key = item["product_key"]
            display = item["product_name"] + ", Rate 2.50%"
            ET.SubElement(root, "node", {**common, "resource-id": "rate-save:" + key + ":0", "content-desc": display})
            rows.append({"key": key, "tier": 0, "display": display})
        xml = ET.tostring(root)
        stem.with_suffix(".xml").write_bytes(xml)
        stem.with_suffix(".png").write_bytes(PNG)
        stem.with_suffix(".json").write_text(json.dumps({
            "size": [1,1], "focusedWindow": PACKAGE + "/.MainActivity",
            "imeInset": "type=ime frame=[0,0][0,0] visible=false",
            "xmlSha256": hashlib.sha256(xml).hexdigest(), "pngSha256": hashlib.sha256(PNG).hexdigest()}))
        return stem.with_suffix(".xml").name, rows

    def test_replay_requires_every_native_scope_and_unchanged_financial_facts(self):
        self.assertEqual(self.observations,replay_ranked(self.root,self.core,self.destinations))
        self.observations["TD"]["off"][0]["display"] = "Rate 3.00%"
        (self.root / "observations.json").write_text(json.dumps(self.observations))
        with self.assertRaisesRegex(ValueError,"hierarchy"):
            replay_ranked(self.root,self.core,self.destinations)

    def test_rejects_changed_native_screenshot_and_unqualified_default(self):
        with self.assertRaisesRegex(ValueError,"membership"):
            replay_ranked(self.root,self.core,set())
        filename = self.observations["commonSession"]["screen"]
        (self.root / filename).with_suffix(".png").write_bytes(PNG[:-1])
        with self.assertRaisesRegex(ValueError,"screenshot"):
            replay_ranked(self.root,self.core,self.destinations)

    def test_rejects_claimed_empty_without_a_source_bound_unlinked_control(self):
        witness = self.observations["unlinkedSearch"]
        witness["screens"][0] = self.observations["TD"]["screens"][1]
        (self.root / "observations.json").write_text(json.dumps(self.observations))
        with self.assertRaisesRegex(ValueError,"Repeated unlinked"):
            replay_ranked(self.root,self.core,self.destinations)

    def test_ranked_screen_cannot_reuse_price_from_other_metric_or_edition(self):
        self.core["sections"]["Mortgage"]["rates"][0]["rate"] = "0.0285"
        with self.assertRaisesRegex(ValueError,"displayed basis"):
            replay_ranked(self.root,self.core,self.destinations)
