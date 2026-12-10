import unittest
from types import SimpleNamespace
from unittest.mock import Mock
from xml.etree import ElementTree as ET

from paired_financial_android import Native, scroll_swipe


def dialog(title, button_title="Close app"):
    tree = ET.Element("hierarchy")
    ET.SubElement(tree, "node", {"package": "android", "resource-id": "android:id/alertTitle", "text": title})
    close = ET.SubElement(tree, "node", {"package": "android", "resource-id": "android:id/aerr_close",
                                          "text": button_title, "clickable": "true"})
    return SimpleNamespace(nodes=[], root=tree), close


class ScrollViewport(unittest.TestCase):
    def test_fine_swipe_stays_below_rates_task_controls(self):
        controls = ET.Element("node", {
            "resource-id": "rates-task-controls",
            "bounds": "[32,359][688,1016]",
        })
        frame = SimpleNamespace(nodes=[controls], width=720, height=1600, ime_visible=False, ime_top=None)
        x, start, end = scroll_swipe(frame, "down", span=0.16)
        self.assertEqual(x, 360)
        self.assertGreaterEqual(start, 1016)
        self.assertGreaterEqual(end, 1016)
        self.assertGreater(start, end)

    def test_default_swipe_still_begins_in_the_list_viewport(self):
        controls = ET.Element("node", {
            "resource-id": "rates-task-controls",
            "bounds": "[32,359][688,1016]",
        })
        tabs = [
            ET.Element("node", {"content-desc": label, "bounds": f"[{x0},1393][{x1},1552]"})
            for label, x0, x1 in (("Rates", 0, 240), ("Saved", 240, 480), ("Market", 480, 720))
        ]
        frame = SimpleNamespace(
            nodes=[controls, *tabs], width=720, height=1600, ime_visible=False, ime_top=None
        )
        _, start, end = scroll_swipe(frame, "down")
        self.assertLessEqual(start, 1393)
        self.assertGreaterEqual(start, 1016)
        self.assertGreaterEqual(end, 1016)
        self.assertGreater(start, end)
        self.assertGreaterEqual(start - end, 200)

    def test_default_swipe_without_task_controls_keeps_mid_screen_travel(self):
        frame = SimpleNamespace(nodes=[], width=720, height=1600, ime_visible=False, ime_top=None)
        _, start, end = scroll_swipe(frame, "down")
        self.assertEqual((start, end), (1200, 640))

    def test_fine_swipe_stays_above_bottom_tabs(self):
        controls = ET.Element("node", {
            "resource-id": "rates-task-controls",
            "bounds": "[32,359][688,919]",
        })
        rates = ET.Element("node", {"content-desc": "Rates", "bounds": "[0,1393][240,1552]"})
        frame = SimpleNamespace(
            nodes=[controls, rates], width=720, height=1600, ime_visible=False, ime_top=None
        )
        _, start, end = scroll_swipe(frame, "down", span=0.16)
        self.assertLess(start, 1393)
        self.assertGreater(end, 919)
        self.assertGreater(start, end)


class LauncherRecovery(unittest.TestCase):
    def test_closes_only_the_exact_pixel_launcher_alert_and_reopens_route_once(self):
        blocked, close = dialog("Pixel Launcher isn't responding")
        ready = SimpleNamespace(nodes=[ET.Element("node")], root=ET.Element("hierarchy"))
        device = Mock()
        frames = iter((blocked, ready))
        def wait(name, predicate, timeout):
            frame = next(frames)
            self.assertTrue(predicate(frame))
            return frame
        device.wait.side_effect = wait
        Native.open_initial(device, "/profile")
        device.tap.assert_called_once_with(close)
        self.assertEqual([x.args for x in device.open.call_args_list], [("/profile",), ("/profile",)])

    def test_never_dismisses_an_app_anr_or_unknown_action(self):
        for title, action in (("Australian Rates isn't responding","Close app"),
                              ("Pixel Launcher isn't responding","Wait")):
            with self.subTest(title=title, action=action):
                device = Mock()
                device.wait.return_value = dialog(title, action)[0]
                with self.assertRaises(ValueError):
                    Native.open_initial(device, "/browse")
                device.tap.assert_not_called()
                device.open.assert_called_once_with("/browse")


if __name__ == "__main__":
    unittest.main()
