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

    def test_unavailable_optional_cache_selects_the_exact_fresh_build(self):
        sha = 'c' * 40
        def api(path, paginate=False):
            if path == 'pulls/734':
                return {'changed_files': 1}
            if path.startswith('pulls/734/files'):
                return [[{'filename': prequal.PREFIX + 'paired_financial_paging.py'}]]
            if path == 'pulls/661':
                return {'head': {'sha':sha,'repo':{'full_name':prequal.REPO}},
                        'base':{'ref':'main'}, 'state':'open'}
            raise AssertionError(path)
        def unavailable(matrix, pr):
            matrix[0].update(cacheId=999, cacheDigest='unconfirmed')
            raise subprocess.CalledProcessError(1, ['gh', 'api', 'historical-jobs'])
        with tempfile.TemporaryDirectory() as tmp, patch.dict(prequal.os.environ, POLICY_PR='734'), \
             patch.object(prequal, 'github', side_effect=api), patch.object(prequal, 'find_cached_builds', side_effect=unavailable):
            prequal.plan(Path(tmp))
            self.assertEqual(prequal.load(Path(tmp)/'plan.json')['include'],
                             [dict(pr=661, sha=sha, behavior='rates-filter-paging', cacheId=0)])
            with patch.object(prequal, 'github', side_effect=subprocess.CalledProcessError(1, ['gh', 'api', 'pulls/661'])):
                with self.assertRaises(subprocess.CalledProcessError):
                    prequal.plan(Path(tmp))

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
        self.assertEqual(prequal.choose([prequal.PREFIX + 'paired_financial_candidate.py']), list(prequal.CASES))
        self.assertEqual(prequal.choose([prequal.PREFIX + 'test_paired_financial_measure.py']), [])
        self.assertEqual(prequal.choose(['scripts/lib/paired-financial-plan.mjs']), list(prequal.CASES))
