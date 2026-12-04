import unittest
from xml.etree import ElementTree as ET

from paired_financial_catalogue_source import completed_build
from paired_financial_catalogue_native import catalogue_page


class CatalogueBuildTests(unittest.TestCase):
    def test_unchanged_pages_do_not_consume_the_missing_identity_budget(self):
        prefix = 'published-deposit-tiers-Savings-exact-core-'
        page = ET.Element('node', {'resource-id':prefix + '1-100'})
        missing = 0
        for _ in range(12):
            node, missing = catalogue_page([page], prefix, missing)
            self.assertIs(node, page)
        for i in range(8):
            node, missing = catalogue_page([], prefix, missing)
            self.assertEqual((node, missing), (None, i + 1))
        with self.assertRaisesRegex(ValueError, 'lost'):
            catalogue_page([], prefix, missing)
        self.assertEqual(catalogue_page([page], prefix, missing), (page, 0))
        with self.assertRaisesRegex(ValueError, 'Ambiguous'):
            catalogue_page([page, page], prefix, 0)

    def test_successful_job_requires_its_own_completed_gradle_step(self):
        head = '1' * 40
        step = dict(name='Build the candidate APK against the live publication',
                    status='completed', conclusion='success')
        job = dict(status='completed', conclusion='success', head_sha=head, steps=[step])
        self.assertTrue(completed_build(job, head))
        self.assertFalse(completed_build(job, '2' * 40))
        for steps in ([], [step, step], [{**step, 'status':'in_progress', 'conclusion':None}],
                      [{**step, 'conclusion':'skipped'}]):
            with self.subTest(steps=steps):
                self.assertFalse(completed_build({**job, 'steps':steps}, head))
