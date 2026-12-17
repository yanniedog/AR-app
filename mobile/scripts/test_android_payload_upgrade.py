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


class CrashReceiptTest(unittest.TestCase):
    # Exercise Android's wire format with the package, launch time, PID and
    # debugger process from job 154304041836. That receipt only kept #30-39.
    start = "1797511843.144160453"
    header = "pid: 12862, tid: 12863, name: thread  >>> com.eyex.australianrates <<<"

    def rows(self, *messages, epoch="1797511860.548000", writer=13784):
        return "\n".join(f"{epoch} {writer} {writer} F DEBUG   : {msg}" for msg in messages)

    def test_first_frames_survive_a_long_tail_without_unrelated_log_text(self):
        frame = "#00 pc 000000000036fa88  /apex/com.android.art/lib64/libart.so (nterp_helper+3736)"
        logs = self.rows(self.header, "signal 5 (SIGTRAP), code 1", "Abort message: private",
                         frame + " (BuildId: 0123abcd)", "#01 pc 1234 /data/private/base.apk!libhermes.so")
        logs += "\n" + self.rows("#02 pc abcd /other.so", writer=13785)
        logs += "\n" + self.rows(*(f"#{i:02} pc abcd /libart.so" for i in range(2, 70)))
        proof = upgrade.crash_summary(logs, self.start, "12862")
        self.assertEqual(proof["signal"], 5)
        self.assertEqual(len(proof["frames"]), 8)
        self.assertEqual(proof["frames"][0], {
            "index": 0, "pc": "000000000036fa88", "module": "libart.so", "build_id": "0123abcd"})
        self.assertEqual(proof["frames"][1]["module"], "libhermes.so")
        self.assertNotRegex(json.dumps(proof), r"private|nterp_helper|other\.so")

    def test_missing_or_unrelated_header_never_binds_a_stack(self):
        frame = "#30 pc 000000000036fa88  /apex/com.android.art/lib64/libart.so"
        for logs in (self.rows(frame), self.rows(self.header, frame, epoch="1797511843.144160"),
                     self.rows(self.header.replace("12862", "12865"), frame),
                     self.rows(self.header.replace("australianrates", "australianrates.other"), frame),
                     self.rows(self.header, "*** *** ***", frame),
                     self.rows(self.header, self.header.replace("12862", "12865"), frame)):
            with self.subTest(logs=logs):
                self.assertFalse(upgrade.crash_summary(logs, self.start, "12862"))

    def test_exit_record_selects_only_the_failed_pid_and_package(self):
        # Relevant fields of the ActivityManager exit receipt in 154304041836.
        entry = ("ApplicationExitInfo #0:\n  timestamp=2026-12-17 12:51:00.836 pid=12862 realUid=10192\n"
                 "  process=com.eyex.australianrates reason=5 (APP CRASH(NATIVE)) subreason=0 (UNKNOWN) status=5\n"
                 "  importance=100 pss=164MB rss=274MB description=crash state=empty trace=null")
        self.assertEqual(upgrade.exit_hint(entry, "12862"), {"reason": 5, "status": 5})
        self.assertIsNone(upgrade.exit_hint(entry, "128"))
        self.assertIsNone(upgrade.exit_hint(entry.replace("rates ", "rates.beta "), "12862"))

    def test_published_failure_event_stops_the_upgrade_and_records_its_pid(self):
        # Same emulator event as the stale-PID regression below, this time
        # for the currently observed process. Exercise the full failure path.
        event = ("1796916405.635048 10725 13504 I am_crash: "
                 "[10725,0,com.eyex.australianrates,549994052,Native crash,Trap,unknown,0,0]")
        device = upgrade.Device("emulator-5554")

        def read(*args, **kwargs):
            if args[0] == "pidof":
                return "10725"
            if args[0] == "logcat" and "events" in args:
                return event
            if args[0] == "logcat" and "crash" in args:
                return self.rows(self.header.replace("12862", "10725"), "signal 5 (SIGTRAP), code 1",
                                 epoch="1796916405.635049")
            if args[0] == "dumpsys":
                return ""
            raise AssertionError(args)

        device.shell = read
        metrics = {}
        launch = {"started_after_epoch_seconds": "1796916389.217988452"}
        with self.assertRaisesRegex(RuntimeError, "offline: Android reported app crash"):
            device.wait_for_app("offline", [], metrics, launch)
        self.assertFalse(metrics["offline"]["foreground_verified"])
        self.assertEqual(metrics["offline"]["failure_event"], "am_crash")
        self.assertEqual(metrics["offline"]["failed_pid"], "10725")
        self.assertEqual(metrics["offline"]["native_crash"], {"signal": 5})
        self.assertNotIn("549994052", json.dumps(metrics))

    def test_crash_evidence_failure_cannot_override_a_failed_launch(self):
        device = upgrade.Device("emulator-5554")
        def unavailable(*args, **kwargs):
            raise subprocess.TimeoutExpired("adb", 60)
        device.shell = unavailable
        evidence = {}
        device.record_failure(evidence, self.start, "12862")
        self.assertEqual(evidence["failed_pid"], "12862")
        self.assertNotIn("native_crash", evidence)
        self.assertNotIn("exit_hint", evidence)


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
