"""The 320-dpi native warning triangle and adjacent Unknown circle have different profiles."""

import unittest
from paired_financial_rate_legend import WARNING, warning_triangle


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
