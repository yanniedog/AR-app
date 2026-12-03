import unittest
from types import SimpleNamespace
from unittest.mock import Mock
from xml.etree import ElementTree as ET

from paired_financial_android import Native


def dialog(title, button_title="Close app"):
    tree = ET.Element("hierarchy")
    ET.SubElement(tree, "node", {"package": "android", "resource-id": "android:id/alertTitle", "text": title})
    close = ET.SubElement(tree, "node", {"package": "android", "resource-id": "android:id/aerr_close",
                                          "text": button_title, "clickable": "true"})
    return SimpleNamespace(nodes=[], root=tree), close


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
