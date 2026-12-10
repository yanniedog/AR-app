"""Replay the actual ActivityManager receipts from candidate native CI."""
import calendar
from datetime import datetime
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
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

    def test_same_second_order_uses_actual_subsecond_log_timestamps(self):
        # Real lines in job 148198023277 (the failed ActivityManager receipt).
        # They exercise timestamp ordering only, not a fabricated app crash.
        earlier = "2026-12-09T09:59:30.4947764Z"
        later = "2026-12-09T09:59:30.4950050Z"

        def epoch_text(value):
            whole, fraction = value[:-1].split(".")
            seconds = calendar.timegm(datetime.fromisoformat(whole).timetuple())
            return f"{seconds}.{fraction}"

        old = epoch_text(earlier)
        start = epoch_text(later)
        self.assertEqual(old.split(".")[0], start.split(".")[0])
        self.assertFalse(upgrade.event_at_or_after(old, start))
        self.assertTrue(upgrade.event_at_or_after(start, old))
        self.assertTrue(upgrade.event_at_or_after(start, start))
        with self.assertRaises(RuntimeError):
            upgrade.precise_epoch(old.split(".")[0])

    def test_missing_fixture_preserves_failed_receipt_and_original_error(self):
        # No device call can occur: run reads expected.json before ADB access.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            receipt = root / "receipt.json"
            result = subprocess.run([
                sys.executable, str(HERE / "android-payload-upgrade.py"),
                "--serial", "emulator-5554", "--fixture", str(root / "missing"),
                "--receipt", str(receipt),
            ], capture_output=True, text=True, check=False)
            self.assertNotEqual(result.returncode, 0)
            proof = json.loads(receipt.read_text())
            self.assertFalse(proof["passed"])
            self.assertIn("expected.json", proof["failure_reason"])
            self.assertIn("FileNotFoundError", result.stderr)

    def test_missing_status_or_activity_is_not_a_valid_launch_receipt(self):
        output = (HERE / "testdata" / "48273734345-activity-start.txt").read_text()
        for prefix in ("Status:", "Activity:"):
            with self.subTest(prefix=prefix):
                incomplete = "\n".join(line for line in output.splitlines() if not line.startswith(prefix))
                with self.assertRaises(RuntimeError):
                    upgrade.activity_launch_observation(incomplete)

    def test_stale_native_crash_for_other_pid_is_ignored_once_live_pid_is_known(self):
        # Real am_crash from candidate job 48573352646 (#784 d3236cf2).
        start = "1796916389.217988452"
        crash = ("         1796916405.635048 10725 13504 I am_crash: "
                 "[10725,0,com.eyex.australianrates,549994052,Native crash,Trap,unknown,0,0]")
        self.assertIsNotNone(upgrade.fresh_app_failure(crash, start))
        self.assertIsNone(upgrade.fresh_app_failure(crash, start, pid="12383"))
        self.assertIsNotNone(upgrade.fresh_app_failure(crash, start, pid="10725"))

    def test_become_root_retries_closed_transport_then_confirms_uid(self):
        device = upgrade.Device("emulator-5554")
        calls = []

        def fake_adb(*args, check=True):
            calls.append((args, check))
            root_attempts = len([c for c in calls if c[0] == ("root",)])
            if args == ("root",):
                return ""
            if args == ("wait-for-device",):
                if root_attempts == 1:
                    raise RuntimeError("adb ('wait-for-device',) exited 1: adb: unable to connect for root: closed")
                return ""
            if args[:2] == ("shell", "id -u"):
                return "0"
            raise AssertionError(args)

        device.adb = fake_adb
        device.become_root(timeout=5)
        self.assertEqual([args for args, _ in calls if args == ("root",)], [("root",), ("root",)])
        self.assertFalse(any(check for args, check in calls if args == ("root",)))


if __name__ == "__main__":
    unittest.main()
