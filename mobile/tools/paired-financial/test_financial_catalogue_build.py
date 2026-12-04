import unittest

from paired_financial_catalogue_source import completed_build


class CatalogueBuildTests(unittest.TestCase):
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
