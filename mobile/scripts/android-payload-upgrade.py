"""Run only on a fresh, disposable userdebug emulator with the signed APK installed."""
import argparse
from decimal import Decimal
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import time

PACKAGE = "com.eyex.australianrates"
ROOT = f"/data/user/0/{PACKAGE}"
CACHE = f"{ROOT}/files/payload"
LOG = f"{ROOT}/files/logs/ar-local.log"


def activity_launch_observation(output):
    """Android's -W timeout is an incomplete observation, not a launch verdict."""
    status = re.search(r"(?m)^Status:\s*(\S+)\s*$", output)
    activity = re.search(r"(?m)^Activity:\s*(\S+)\s*$", output)
    wait = re.search(r"(?m)^WaitTime:\s*(\d+)\s*$", output)
    if not status or status[1] not in ("ok", "timeout") or not activity or activity[1] != PACKAGE + "/.MainActivity":
        raise RuntimeError(f"Activity launch failed: {output}")
    return {"status": status[1], "activity": activity[1],
            "activity_wait_ms": int(wait[1]) if wait else None}


def precise_epoch(value):
    # Android date and logcat must use at least microsecond resolution. Do not
    # round to a whole second or use binary floating-point timestamps.
    if not re.fullmatch(r"\d+\.\d{6,9}", value):
        raise RuntimeError(f"Expected a subsecond Android epoch timestamp: {value!r}")
    return Decimal(value)


def event_at_or_after(timestamp, started_after):
    return precise_epoch(timestamp) >= precise_epoch(started_after)


def fresh_app_failure(events, started_after, pid=None):
    """Only post-launch Android crash/ANR events for this package count.

    Once the live PID is known, ignore crash/ANR lines for other PIDs. A timed-out
    am start -W can leave a native crash for the previous process while a later
    PID is healthy (candidate job 48573352646: crash pid 10725 vs live 12383).
    """
    for line in events.splitlines():
        if not re.search(r"\bam_(?:anr|crash)\s*:", line) or not re.search(
                rf"(?<![\w.]){re.escape(PACKAGE)}(?=[:,\s\]])", line):
            continue
        timestamp = re.match(r"^\s*(\d+(?:\.\d+)?)\s", line)
        if not timestamp:
            raise RuntimeError("Could not establish the timestamp of an app crash/ANR event")
        if pid is not None and not re.search(rf"\bam_(?:anr|crash)\s*:\s*\[{re.escape(str(pid))},", line):
            continue
        if event_at_or_after(timestamp[1], started_after):
            return line
    return None


def crash_summary(log, started_after, pid):
    """Keep symbolication inputs only from this launch's debuggerd backtrace."""
    writer = None
    proof = {}
    frames = []
    for line in log.splitlines():
        match = re.fullmatch(r"\s*(\d+\.\d{6,9})\s+(\d+\s+\d+)\s+F\s+DEBUG\s*:\s*(.*)", line)
        if not match or not event_at_or_after(match[1], started_after):
            continue
        message = match[3]
        if message.startswith(("*** ***", "pid:")):
            if match[2] == writer:
                writer = None
            if re.fullmatch(rf"pid:\s*{re.escape(pid)},\s*tid:\s*\d+,.*>>>\s*{re.escape(PACKAGE)}\s*<<<", message):
                writer, proof, frames = match[2], {}, []
            continue
        if match[2] != writer:
            continue
        signal = re.match(r"signal (\d{1,3})\b", message)
        if signal:
            proof["signal"] = int(signal[1])
        # Omit register dumps, abort text, install paths and arbitrary symbols.
        frame = re.match(r"#(\d{2,3})\s+pc\s+([a-fA-F0-9]{1,16})\s+(\S+)", message)
        if not frame or len(frames) == 8:
            continue
        module = re.split(r"[/!]", frame[3])[-1]
        if not re.fullmatch(r"[\w.+-]{1,96}\.(?:so|apk|oat|odex|dex)", module):
            continue
        entry = {"index": int(frame[1]), "pc": frame[2], "module": module}
        build = re.search(r"\(BuildId: ([a-fA-F0-9]{8,128})\)", message)
        if build:
            entry["build_id"] = build[1]
        frames.append(entry)
    if frames:
        proof["frames"] = frames
    return proof


def exit_hint(output, pid):
    """Exit history may outlive the launch. Never use it to decide the verdict."""
    for block in re.split(r"ApplicationExitInfo #\d+:", output)[1:]:
        if not re.search(rf"\bpid={re.escape(pid)}\s", block):
            continue
        match = re.search(rf"\bprocess={re.escape(PACKAGE)}\s+reason=(\d+)\b[^\n]*\bstatus=(-?\d+)\b", block)
        if match:
            return {"reason": int(match[1]), "status": int(match[2])}
    return None


def foreground_activity(output):
    return bool(re.search(
        rf"(?m)^\s*(?:topResumedActivity|mResumedActivity)\s*[:=].*?{re.escape(PACKAGE)}/\.MainActivity(?:\s|}})",
        output))


class Device:
    def __init__(self, serial):
        if not re.fullmatch(r"emulator-\d+", serial):
            raise ValueError("An explicit local emulator serial is required")
        self.prefix = [os.environ.get("ADB", "adb"), "-s", serial]

    def adb(self, *args, check=True):
        result = subprocess.run([*self.prefix, *args], capture_output=True, text=True, timeout=60)
        if check and result.returncode:
            raise RuntimeError(f"adb {args} exited {result.returncode}: {(result.stderr or result.stdout)[-500:]}")
        return result.stdout.strip()

    def become_root(self, timeout=90):
        # `adb root` restarts adbd; the transport often closes mid-command after a
        # long candidate walkthrough. Wait for the device and confirm uid 0.
        deadline = time.monotonic() + timeout
        last = None
        while time.monotonic() < deadline:
            try:
                self.adb("root", check=False)
                self.adb("wait-for-device")
                if self.shell("id", "-u", check=False) == "0":
                    return
                last = RuntimeError("adb root did not elevate to uid 0")
            except (RuntimeError, subprocess.TimeoutExpired) as err:
                last = err
            time.sleep(2)
        raise RuntimeError(f"Could not become root: {last}")

    def shell(self, *args, check=True):
        # adb shell passes a command string to Android's shell even when the
        # host process was launched with an argv list.
        return self.adb("shell", shlex.join(args), check=check)

    def network(self, online):
        switch = "enable" if online else "disable"
        airplane = "disabled" if online else "enabled"
        deadline = time.monotonic() + 120
        while time.monotonic() < deadline:
            # System services can start after PackageManager. Some emulator
            # profiles have only a mobile radio, others retain Wi-Fi in airplane mode.
            self.shell("cmd", "connectivity", "airplane-mode", "disable" if online else "enable", check=False)
            self.shell("svc", "wifi", switch, check=False)
            self.shell("svc", "data", switch, check=False)
            mode = self.shell("cmd", "connectivity", "airplane-mode", check=False)
            status = self.shell("dumpsys", "connectivity", check=False)
            active = re.search(r"(?m)^\s*Active default network:\s*(\d+|none)\s*$", status)
            if mode == airplane and active and (active[1] != "none") == online:
                return
            time.sleep(2)
        raise TimeoutError(f"Expected network {switch}: airplane={mode!r}, default={active[1] if active else 'unknown'}")

    def start(self):
        # Drop pre-probe crash/ANR lines so only this launch's events remain.
        self.shell("logcat", "-b", "events", "-c", check=False)
        started_after = self.shell("date", "+%s.%N")
        precise_epoch(started_after)
        launch = self.shell("am", "start", "-W", "--user", "0", "-n", PACKAGE + "/.MainActivity")
        return {**activity_launch_observation(launch), "started_after_epoch_seconds": started_after}

    def app_failure(self, started_after, pid=None):
        events = self.shell("logcat", "-d", "-b", "events", "-v", "epoch", "-v", "usec",
                            "-s", "am_anr:I", "am_crash:I")
        return fresh_app_failure(events, started_after, pid)

    def stop(self):
        self.shell("am", "force-stop", PACKAGE)

    def record_failure(self, metrics, started_after, pid):
        """An unavailable diagnostic must never mask the original failure."""
        if not pid or not pid.isdecimal():
            return
        metrics["failed_pid"] = pid
        try:
            # A long backtrace can push the header and first frames out of a
            # 50-line tail. The log writer is debuggerd, not the crashing PID.
            log = self.shell("logcat", "-d", "-b", "crash", "-t", "500", "-v", "epoch",
                             "-v", "usec", "-s", "DEBUG:F", check=False)
            proof = crash_summary(log, started_after, pid)
            if proof:
                metrics["native_crash"] = proof
        except (RuntimeError, ValueError, OSError, subprocess.SubprocessError):
            metrics["crash_log_unavailable"] = True
        try:
            hint = exit_hint(self.shell("dumpsys", "activity", "exit-info", PACKAGE, check=False), pid)
            if hint:
                metrics["exit_hint"] = hint
        except (RuntimeError, ValueError, OSError, subprocess.SubprocessError):
            metrics["exit_history_unavailable"] = True

    def wait_for_app(self, stage, markers, metrics, launch, timeout=600):
        deadline = time.monotonic() + timeout
        pid = None
        log = ""
        peak = metrics[stage] = {"sampled_peak_pss_kib": 0, "sampled_peak_disk_kib": 0,
                                 "launch": launch, "foreground_verified": False}
        while time.monotonic() < deadline:
            observed_pid = self.shell("pidof", "-s", PACKAGE, check=False)
            # Prefer the live PID when filtering crash/ANR lines so a previous
            # process's native crash cannot fail a healthy successor.
            failure = self.app_failure(launch["started_after_epoch_seconds"], observed_pid or pid)
            if failure:
                event = re.search(r"\b(am_anr|am_crash)\s*:\s*\[(\d+),", failure)
                if event:
                    peak["failure_event"] = event[1]
                    self.record_failure(peak, launch["started_after_epoch_seconds"], event[2])
                raise RuntimeError(f"{stage}: Android reported app crash or ANR")
            if pid is None and not observed_pid:
                # -W may return timeout before the runtime establishes a PID.
                # Require actual evidence within the same existing stage budget.
                time.sleep(4)
                continue
            if pid is None:
                pid = observed_pid
                peak["pid"] = pid
            elif observed_pid != pid:
                self.record_failure(peak, launch["started_after_epoch_seconds"], pid)
                raise RuntimeError(f"{stage}: app process died or restarted")
            log = self.shell("tail", "-n", "500", LOG, check=False)
            memory = self.shell("dumpsys", "meminfo", pid)
            match = re.search(r"TOTAL PSS:\s*(\d+)", memory)
            if match:
                peak["sampled_peak_pss_kib"] = max(peak["sampled_peak_pss_kib"], int(match[1]))
            disk = self.shell("du", "-sk", CACHE, f"{ROOT}/cache", check=False)
            used = sum(int(line.split()[0]) for line in disk.splitlines() if re.match(r"^\d+\s", line))
            peak["sampled_peak_disk_kib"] = max(peak["sampled_peak_disk_kib"], used)
            if stage == "refresh" and "store: refresh failed:" in log:
                raise RuntimeError(next(line for line in log.splitlines() if "store: refresh failed:" in line))
            if all(marker in log for marker in markers):
                if not peak["sampled_peak_pss_kib"] or not used:
                    raise RuntimeError(f"{stage}: missing device memory or storage measurements")
                # The native wait receipt alone cannot stand in for the actual
                # resumed app plus all original publication and resource proofs.
                if foreground_activity(self.shell("dumpsys", "activity", "activities")):
                    live = self.shell("pidof", "-s", PACKAGE, check=False)
                    failure = self.app_failure(launch["started_after_epoch_seconds"], live or pid)
                    if failure or live != pid:
                        raise RuntimeError(f"{stage}: app failed before foreground verification: {failure or 'PID changed'}")
                    peak["foreground_verified"] = True
                    return
            time.sleep(4)
        raise TimeoutError(f"{stage}: incomplete launch evidence: pid={pid}, foreground={peak['foreground_verified']}, "
                           f"missing log evidence={[marker for marker in markers if marker not in log]}")


def run(device, fixture, result):
    expected = json.loads((fixture / "expected.json").read_text())
    if device.shell("getprop", "ro.kernel.qemu") != "1":
        raise RuntimeError("Requires a disposable emulator")
    device.become_root()
    if device.shell("id", "-u") != "0":
        raise RuntimeError("Requires a userdebug system image")
    if device.shell("ls", "-A", CACHE, check=False) or device.shell("cat", LOG, check=False):
        raise RuntimeError("Expected an unused test installation")
    if device.shell("getprop", "dalvik.vm.heapgrowthlimit") != "128m":
        device.shell("setprop", "dalvik.vm.heapgrowthlimit", "128m")
        device.shell("stop")
        device.shell("setprop", "sys.boot_completed", "0")
        device.shell("start")
    end = time.monotonic() + 150
    while (device.shell("getprop", "sys.boot_completed") != "1"
           or device.shell("am", "get-started-user-state", "0", check=False) != "RUNNING_UNLOCKED"
           or not device.shell("pm", "path", PACKAGE, check=False).startswith("package:")):
        if time.monotonic() >= end:
            raise TimeoutError("Android runtime did not restart")
        time.sleep(2)
    heap = device.shell("getprop", "dalvik.vm.heapgrowthlimit")
    if heap != "128m" or "LARGE_HEAP" in device.shell("dumpsys", "package", PACKAGE):
        raise RuntimeError("Candidate must run with a 128 MiB app heap")
    device.stop()
    uid = device.shell("stat", "-c", "%u", ROOT)
    label = re.search(r"u:object_r:app_data_file:s0(?::c\d+(?:,c\d+)*)?", device.shell("ls", "-ldZ", ROOT))
    if not uid.isdecimal() or not label:
        raise RuntimeError("Unknown test package owner or label")
    device.shell("mkdir", "-p", CACHE)
    device.adb("push", str(fixture / "payload") + "/.", CACHE + "/")
    device.shell("chown", "-R", f"{uid}:{uid}", ROOT + "/files")
    device.shell("chcon", "-R", label[0], ROOT + "/files")
    result.update(expected, heap_limit=heap)
    today, prior = expected["today"], expected["previousDate"]
    shown = f"payload-run-date: shown={today} core={expected['coreSha']}"
    try:
        device.network(True)
        launch = device.start()
        device.wait_for_app("refresh", [
            f"cache hit run_date={prior}", f"payload-run-date: shown={prior} core={expected['previousCoreSha']}",
            f"refresh ok run_date={today} changed=true pending=none", shown,
        ], result, launch)
        device.stop()
        meta = json.loads(device.shell("cat", CACHE + "/core-meta.json"))
        if (meta["coreSha"], meta["detailsSha"], meta["manifest"]["payload_revision"]["generation_id"]) != (
                expected["coreSha"], expected["detailsSha"], expected["generation"]):
            raise RuntimeError("Committed edition differs from selected immutable revision")
        compact = f"{CACHE}/details.json.{meta['detailsSha']}.gz"
        if device.shell("sha256sum", compact).split()[0] != meta["detailsSha"]:
            raise RuntimeError("On-disk gzip differs from published asset")
        result["installed_details_bytes"] = int(device.shell("stat", "-c", "%s", compact))
        if result["installed_details_bytes"] != expected["detailsBytes"]:
            raise RuntimeError("Unexpected retained details size")
        if device.shell("ls", compact[:-3], check=False):
            raise RuntimeError("Both expanded and compressed copies were retained")
        # Force a real details-cache read on cold start, independent of the precomputed filter index.
        device.shell("rm", "-f", CACHE + "/suitability-index.json", LOG)
        device.network(False)
        launch = device.start()
        device.wait_for_app("offline", [f"cache hit run_date={today}", shown,
            f"details-cache: verified gzip run_date={today} sha={meta['detailsSha']}"], result, launch)
    finally:
        primary_error = sys.exc_info()[1]
        try:
            device.stop()
            device.network(True)
        except (RuntimeError, TimeoutError, subprocess.SubprocessError) as cleanup_error:
            if primary_error is None:
                raise
            print(f"Emulator cleanup also failed: {cleanup_error}", file=sys.stderr)
    result["passed"] = True


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--serial", required=True)
    parser.add_argument("--fixture", required=True, type=Path)
    parser.add_argument("--receipt", required=True, type=Path)
    args = parser.parse_args()
    receipt = {"passed": False}
    try:
        run(Device(args.serial), args.fixture, receipt)
    except (RuntimeError, ValueError, OSError, subprocess.SubprocessError) as error:
        receipt["failure_reason"] = str(error)[:3000]
        raise
    finally:
        args.receipt.write_text(json.dumps(receipt, indent=2))
        print(json.dumps(receipt))
