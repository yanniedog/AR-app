"""Replay the actual ActivityManager receipts from candidate native CI."""
import importlib.util
from pathlib import Path
import unittest

HERE = Path(__file__).parent
SPEC = importlib.util.spec_from_file_location("upgrade", HERE / "android-payload-upgrade.py")
upgrade = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(upgrade)


class ActivityLaunchEvidenceTest(unittest.TestCase):
    def test_real_wait_timeouts_are_incomplete_observations(self):
        for run, wait in (("48205105013", 10667), ("48273734345", 10892)):
            with self.subTest(run=run):
                output = (HERE / "testdata" / f"{run}-activity-start.txt").read_text()
                observation = upgrade.activity_launch_observation(output)
                self.assertEqual(observation, {
                    "status": "timeout",
                    "activity": upgrade.PACKAGE + "/.MainActivity",
                    "activity_wait_ms": wait,
                })
                # A timeout receipt alone neither asserts foreground nor success.
                self.assertFalse(upgrade.foreground_activity(output))
                self.assertNotIn("passed", observation)

    def test_missing_status_or_activity_is_not_a_valid_launch_receipt(self):
        output = (HERE / "testdata" / "48273734345-activity-start.txt").read_text()
        for prefix in ("Status:", "Activity:"):
            with self.subTest(prefix=prefix):
                incomplete = "\n".join(line for line in output.splitlines() if not line.startswith(prefix))
                with self.assertRaises(RuntimeError):
                    upgrade.activity_launch_observation(incomplete)


if __name__ == "__main__":
    unittest.main()
