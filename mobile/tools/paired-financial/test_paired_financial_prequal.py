import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import paired_financial_prequal as prequal
from paired_financial_paging import locate
from xml.etree import ElementTree as ET
from types import SimpleNamespace


class DriverReference(unittest.TestCase):
    def test_repayment_filter_locates_exact_active_or_inactive_control(self):
        for label in ('Temporary filters', 'Temporary filters (1)', 'Temporary filters (22)'):
            n = ET.Element('node', {'content-desc':label, 'clickable':'true'})
            self.assertIs(locate(SimpleNamespace(nodes=[n]), 'Temporary filters'), n)
        for label in ('Close Temporary filters','Temporary filters (unknown)','Temporary filters (1) elsewhere'):
            n = ET.Element('node', {'content-desc':label, 'clickable':'true'})
            self.assertIsNone(locate(SimpleNamespace(nodes=[n]), 'Temporary filters'))

    def test_reference_recipe_invalidates_build_changes_and_ignores_android_driver_edits(self):
        body = (prequal.HERE.parents[2] / prequal.WORKFLOW).read_text()
        current = prequal.recipe(body)
        self.assertNotEqual(prequal.recipe(body.replace('java-version: 17','java-version: 22')), current)
        self.assertNotEqual(prequal.recipe(body.replace('assembleRelease','assembleDebug')), current)
        self.assertEqual(prequal.recipe(body.replace('ram-size: 4096M','ram-size: 3000M')), current)
        self.assertEqual(prequal.choose([prequal.PREFIX + 'paired_financial_paging.py']),[661])
