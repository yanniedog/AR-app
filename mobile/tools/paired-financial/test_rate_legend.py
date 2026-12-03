"""The 320-dpi native warning triangle and adjacent Unknown circle have different profiles."""

import unittest
from paired_financial_rate_legend import WARNING, financial_claims, warning_triangle


class Symbol:
    def __init__(self, widths, ink):
        self.ink = ink
        self.pixels = set()
        for y, width in enumerate(widths):
            left = 16 - width // 2
            for x in range(left, left + width):
                if y in (0, len(widths) - 1) or x - left < 3 or left + width - x <= 3:
                    self.pixels.add((x, y))

    def load(self):
        return self

    def __getitem__(self, xy):
        return self.ink if xy in self.pixels else (0, 0, 0)


class WarningTriangleTest(unittest.TestCase):
    def test_triangle_and_unknown_circle_are_distinct_in_each_theme(self):
        for mode, ink in WARNING.items():
            with self.subTest(mode=mode):
                triangle = Symbol([4 + i for i in range(21)], ink)
                circle = Symbol(
                    [
                        6,
                        12,
                        16,
                        18,
                        20,
                        22,
                        22,
                        24,
                        24,
                        24,
                        24,
                        24,
                        24,
                        24,
                        24,
                        22,
                        22,
                        20,
                        18,
                        16,
                        12,
                        6,
                    ],
                    ink,
                )
                self.assertTrue(warning_triangle(triangle, (0, 0, 32, 30), ink))
                self.assertFalse(warning_triangle(circle, (0, 0, 32, 30), ink))


class PublishedClaimsTest(unittest.TestCase):
    source = {
        "product_name": "A",
        "provider": "Bank",
        "product_key": "key",
        "rate_index": 1,
        "rate": "0.015",
        "ongoing_rate": "0.022",
        "comparison_rate": "0.071",
    }

    def test_resolved_scalar_from_range_and_historical_prices_keep_their_native_claim(
        self,
    ):
        for label, value in [
            ("Public payable rate", "6.71%"),
            ("Calculated payable rate", "From 6.55%"),
            ("Last verified pricing", "6.10%–6.29%"),
        ]:
            primary, direct = financial_claims(
                f"A, Bank, {label} {value}, Comparison rate 7.10% · Fixed, Tier #1",
                self.source,
            )
            self.assertEqual(primary, label + " " + value)
            self.assertEqual(
                direct,
                [
                    {
                        "metric": "Comparison rate",
                        "displayedPercent": "7.10",
                        "publishedPercent": "7.100",
                    }
                ],
            )

    def test_ongoing_rate_is_a_separate_source_field(self):
        self.assertEqual(
            financial_claims("A, Bank, Ongoing rate 2.20%, Tier #1", self.source)[1][0][
                "metric"
            ],
            "Ongoing rate",
        )
        with self.assertRaisesRegex(ValueError, "edition has"):
            financial_claims("A, Bank, Ongoing rate 1.50%, Tier #1", self.source)

    def test_range_does_not_qualify_as_a_single_source_percentage(self):
        self.assertEqual(
            financial_claims(
                "A, Bank, Public payable rate 6.10%–6.29%, Tier #1", self.source
            )[1],
            [],
        )
