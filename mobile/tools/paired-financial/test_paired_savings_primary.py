import copy
from pathlib import Path
import tempfile
import unittest

from paired_savings_primary import original_deposit_rate, source_for_selected


class OriginalBankPrice(unittest.TestCase):
    def test_original_deposit_occurrence_must_exist_in_an_array_of_rate_objects(self):
        for product in ({}, {"depositRates": {}}, {"depositRates": [{}]}, {"depositRates": [{}, None]}):
            with self.subTest(product=product), self.assertRaisesRegex(ValueError, "deposit rate occurrence 2"):
                original_deposit_rate(product, 2)

    def test_precise_zar_tier_requires_original_bytes_pointer_bounds_and_condition(self):
        digest = "cc89ae1d3c14044ba21f25bb7a6b00163cca254616bc7710f11c43c25f39c8b0"
        row = dict(
            product_key="CommBank|retail",
            product_id="8bba7e425a5a4eeb8ecb7eec4daadf0c",
            category="TRANS_AND_SAVINGS_ACCOUNTS",
            rate_type="VARIABLE",
            rate_index=6,
            rate="0.02225",
            balance_min="250000",
            balance_max="499999.99",
        )
        entries = [
            dict(
                rateFamily="deposit",
                rateIndex=6,
                rateSourcePointer="/data/depositRates/5",
                sourcePointer="/data/depositRates/5/additionalInfo",
                text="Applicable to currency ZAR",
            )
        ]
        core = {"sections": {"Savings": {"rates": [row]}}}
        details = {
            "products": {row["product_key"]: {"rateConditions": {"sourceSha256": digest, "entries": entries}}}
        }
        selected = [dict(product=row["product_key"], tier=6, selectedText="2.225%")]
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            result = source_for_selected(root, core, details, selected)
            self.assertEqual(
                (result[0]["fraction"], result[0]["condition"]), ("0.02225", "Applicable to currency ZAR")
            )
            for stage in (
                "rounded",
                "substituted bank",
                "different bounds",
                "wrong pointer",
                "different currency",
            ):
                c, d, s = copy.deepcopy((core, details, selected))
                conditions = d["products"][row["product_key"]]["rateConditions"]
                if stage == "rounded":
                    s[0]["selectedText"] = "2.23%"
                elif stage == "substituted bank":
                    conditions["sourceSha256"] = "e" * 64
                elif stage == "different bounds":
                    c["sections"]["Savings"]["rates"][0]["balance_min"] = "300000"
                elif stage == "wrong pointer":
                    conditions["entries"][0]["rateSourcePointer"] = "/data/depositRates/6"
                else:
                    conditions["entries"][0]["text"] = "Applicable to currency AUD"
                with self.subTest(stage=stage), self.assertRaises(ValueError):
                    source_for_selected(root, c, d, s)
