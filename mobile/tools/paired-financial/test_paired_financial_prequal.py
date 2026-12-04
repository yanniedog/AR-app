import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import paired_financial_prequal as prequal
from paired_financial_paging import locate
from xml.etree import ElementTree as ET
from types import SimpleNamespace


class DriverReference(unittest.TestCase):
    def test_cache_transport_failure_builds_every_exact_reference_afresh(self):
        matrix = [dict(pr=661, sha='a'*40, behavior='rates-filter-paging'),
                  dict(pr=665, sha='b'*40, behavior='savings-ime-reset')]
        def interrupted(items, pr):
            items[0].update(cacheId=123, cacheDigest='partial')
            raise subprocess.CalledProcessError(1, ['gh', 'api', 'jobs'])
        with patch.object(prequal, 'find_cached_builds', side_effect=interrupted):
            self.assertEqual(prequal.cached_builds(matrix, 727), [{**v, 'cacheId':0} for v in matrix])
        with patch.object(prequal, 'find_cached_builds', side_effect=ValueError('Prior archive differs')):
            with self.assertRaisesRegex(ValueError, 'archive differs'):
                prequal.cached_builds(matrix, 727)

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
        for path in ('scripts/lib/paired-tcu-scope.mjs', prequal.PREFIX + 'paired_financial_tcu_render.cjs',
                     prequal.PREFIX + 'paired_financial_tcu_expected.json'):
            self.assertEqual(prequal.choose([path]), [721])
