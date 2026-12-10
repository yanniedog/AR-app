"""Read actual Android views and retain each observation used by financial checks."""
from __future__ import annotations

import hashlib
import json
import os
import re
import shlex
import subprocess
import time
from dataclasses import dataclass
from pathlib import Path
from xml.etree import ElementTree as ET


PACKAGE = "com.eyex.australianrates"


def adb(*args: str, timeout: int = 20) -> bytes:
    return subprocess.run(["adb", *args], check=True, capture_output=True, timeout=timeout).stdout


def shell(*args: str) -> bytes:
    return adb("shell", shlex.join(args))


def bounds(node: ET.Element) -> tuple[int, int, int, int]:
    match = re.fullmatch(r"\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]", node.get("bounds", ""))
    if not match:
        raise ValueError("Android view has no measured bounds")
    return tuple(map(int, match.groups()))


def scroll_swipe(frame, direction="down", span=None):
    """Return (x, start_y, end_y) for a list swipe that stays below fixed task controls.

    Portrait Rates keeps rates-task-controls in the upper half. A mid-screen fine
    swipe then never touches FlashList, so Outside-standard and Visible rates
    rows stay stuck off-screen.
    """
    if direction not in ("down", "up"):
        raise ValueError("Unknown scroll direction")
    available = frame.ime_top if frame.ime_visible else frame.height
    region_top = 0
    region_bottom = available
    for node in frame.nodes:
        rid = node.get("resource-id") or ""
        if rid == "rates-task-controls" or rid.endswith(":id/rates-task-controls"):
            region_top = max(region_top, bounds(node)[3])
        # Bottom Rates/Saved/Market tabs sit under the list. Starting a swipe
        # inside that chrome never moves FlashList (pagination + legend stuck).
        label = node.get("content-desc") or node.get("text") or ""
        top = bounds(node)[1]
        if label in ("Rates", "Saved", "Market") and top > available * 2 // 3:
            region_bottom = min(region_bottom, top)
    if region_bottom - region_top < 200:
        region_top = 0
        region_bottom = available
    region = region_bottom - region_top
    if span is None:
        if region_top > 0:
            # Rates list under fixed task controls: long travel inside the list
            # viewport so footers and multi-page Mortgage hunts still move.
            start = region_bottom - max(24, region // 8)
            end = region_top + max(24, region // 8)
        else:
            # Product/detail screens have no task-controls band; keep the
            # historical mid-screen travel so balance-scope rows are not skipped.
            start, end = available * 3 // 4, available * 2 // 5
    else:
        fraction = max(0.08, min(0.45, float(span)))
        mid = region_top + region // 2
        half = max(48, int(region * fraction / 2))
        start, end = mid + half, mid - half
        start = min(start, region_bottom - 8)
        end = max(end, region_top + 8)
    if direction == "up":
        start, end = end, start
    return frame.width // 2, start, end


def keyboard(display: str) -> tuple[bool, int | None, str]:
    # Android 35 InsetsSource is independent of the app's accessibility tree.
    states = set()
    for line in display.splitlines():
        if "type=ime frame=" not in line:
            continue
        match = re.search(r"type=ime frame=\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\].*?visible=(true|false)\b", line)
        if not match:
            raise ValueError("Unrecognized Android IME inset")
        if match[5] == "true" and int(match[4]) <= int(match[2]):
            raise ValueError("Visible IME has no measured height")
        states.add((match[5] == "true", int(match[2]) if match[5] == "true" else None))
    if len(states) != 1:
        raise ValueError("Missing or ambiguous Android keyboard visibility")
    visible, top = states.pop()
    return visible, top, next(line.strip() for line in display.splitlines() if "type=ime frame=" in line)


@dataclass
class Frame:
    root: ET.Element
    nodes: list[ET.Element]
    width: int
    height: int
    ime_visible: bool
    ime_top: int | None
    xml_path: Path
    png_path: Path

    def find(self, text=None, desc=None, rid=None, cls=None, **attrs):
        queried = {"text": text, "content-desc": desc, "resource-id": rid, "class": cls, **attrs}
        return next((node for node in self.nodes if all(
            value is None or node.get(field) == value for field, value in queried.items())), None)


class Native:
    def __init__(self, directory: Path):
        import uiautomator2

        self.directory = Path(directory)
        self.directory.mkdir(parents=True, exist_ok=True)
        self.sequence = 0
        sizes = re.findall(rb"(?:Physical|Override) size: (\d+)x(\d+)", shell("wm", "size"))
        if not sizes:
            raise ValueError("Android display dimensions unavailable")
        self.width, self.height = map(int, sizes[-1])
        self.device = uiautomator2.connect(os.environ.get("ANDROID_SERIAL"))

    def snapshot(self, name: str) -> Frame:
        if not re.fullmatch(r"[\w-]+", name):
            raise ValueError("Invalid snapshot name")
        self.sequence += 1
        stem = self.directory / f"{self.sequence:04d}-{name}"
        xml_path, png_path = stem.with_suffix(".xml"), stem.with_suffix(".png")
        # Keep one UIAutomation connection. Reconnecting for every sample can
        # give the preceding page's hierarchy while Android is updating it.
        xml = self.device.dump_hierarchy(compressed=False).encode("utf-8")
        root = ET.fromstring(xml)
        display = shell("dumpsys", "window", "displays").decode(errors="replace")
        ime_visible, ime_top, ime_source = keyboard(display)
        focus = next((line.strip() for line in shell("dumpsys", "window", "windows").decode(
            errors="replace").splitlines() if "mCurrentFocus=" in line), "")
        # Some Android builds print the focused window only in the display dump.
        if not focus:
            focus = next((line.strip() for line in display.splitlines() if "mCurrentFocus=" in line), "")
        screenshot = adb("exec-out", "screencap", "-p")
        if not screenshot.startswith(b"\x89PNG\r\n\x1a\n"):
            raise ValueError("Android screenshot unavailable")
        with xml_path.open("xb") as stream:
            stream.write(xml)
        with png_path.open("xb") as stream:
            stream.write(screenshot)
        stem.with_suffix(".json").write_text(json.dumps({
            "focusedWindow": focus, "imeInset": ime_source, "size": [self.width, self.height],
            "xmlSha256": hashlib.sha256(xml).hexdigest(), "pngSha256": hashlib.sha256(screenshot).hexdigest(),
        }, indent=2), encoding="utf-8")
        nodes = []
        if PACKAGE + "/" in focus:
            for node in root.iter("node"):
                if node.get("package") != PACKAGE or node.get("visible-to-user") == "false":
                    continue
                left, top, right, bottom = bounds(node)
                if 0 <= left < right <= self.width and 0 <= top < bottom <= (ime_top if ime_visible else self.height):
                    nodes.append(node)
        return Frame(root, nodes, self.width, self.height, ime_visible, ime_top, xml_path, png_path)

    def wait(self, name, predicate, timeout=40):
        deadline = time.monotonic() + timeout
        last_error = ""
        while time.monotonic() < deadline:
            try:
                frame = self.snapshot(name)
            except (ET.ParseError, subprocess.TimeoutExpired, subprocess.CalledProcessError, RuntimeError) as exc:
                last_error = str(exc)
            else:
                if predicate(frame):
                    return frame
            time.sleep(0.3)
        raise RuntimeError(f"Android did not show {name}: {last_error or 'observed views did not match'}")

    def tap(self, node):
        left, top, right, bottom = bounds(node)
        shell("input", "tap", str((left + right) // 2), str((top + bottom) // 2))

    def scroll(self, frame, direction="down", span=None):
        x, start, end = scroll_swipe(frame, direction, span)
        shell("input", "swipe", str(x), str(start), str(x), str(end), "420")

    def open(self, route):
        if not route.startswith("/") or route.startswith("//"):
            raise ValueError("Expected an app route")
        shell("am", "start", "-W", "-a", "android.intent.action.VIEW", "-d", "arrates:/" + route, PACKAGE)

    def open_initial(self, route):
        """Recover once from Android's Pixel Launcher crash dialog before measuring the app."""
        self.open(route)
        title_query = ".//node[@package='android'][@resource-id='android:id/alertTitle']"
        frame = self.wait("initial-foreground", lambda f: bool(f.nodes) or f.root.find(title_query) is not None,
                          timeout=120)
        title = frame.root.find(title_query)
        if title is None:
            return
        if title.get("text") != "Pixel Launcher isn't responding":
            raise ValueError("Unexpected Android system dialog during app startup")
        buttons = frame.root.findall(".//node[@package='android'][@resource-id='android:id/aerr_close']")
        if len(buttons) != 1 or buttons[0].get("text") != "Close app" or buttons[0].get("clickable") != "true":
            raise ValueError("Cannot identify exact Pixel Launcher recovery action")
        self.tap(buttons[0])
        self.open(route)
        # A repeated dialog or app crash must still prevent financial observations.
        self.wait("post-launcher-recovery", lambda f: bool(f.nodes) and f.root.find(title_query) is None,
                  timeout=120)

    def key(self, key):
        if not re.fullmatch(r"KEYCODE_[A-Z0-9_]+", key):
            raise ValueError("Expected a named Android key")
        shell("input", "keyevent", key)

    def type_text(self, text):
        if not re.fullmatch(r"[a-zA-Z0-9 ._-]+", text):
            raise ValueError("Unsupported adb input text")
        shell("input", "text", text.replace(" ", "%s"))
