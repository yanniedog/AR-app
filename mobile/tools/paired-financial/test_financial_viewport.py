import copy
import subprocess
from pathlib import Path
import unittest

from paired_financial_viewport import observe, profile


def action(desc, rid, bounds):
    return dict(pkg='com.eyex.australianrates', cls='Button', enabled=True, clickable=True,
                scrollable=False, bounds=bounds, id=rid, desc=desc)


class ViewportTests(unittest.TestCase):
    def setUp(self):
        body = dict(action('', '', [0, 600, 720, 1392]), cls='ScrollView', scrollable=True)
        self.card = action('Product, Bank, Comparison rate 5.00%, Tier #1', '', [160, 640, 590, 760])
        self.save = action('Save, Product', 'rate-save:Bank%7Cproduct-key:1', [600, 645, 680, 727])
        self.capture = dict(size=[720, 1600], nodes=[body, self.card, self.save])
        self.step = dict(name='open app', keyboardMeasurement='measured')

    def test_real_list_drag_protocol(self):
        subprocess.run(['node', '--test', str(Path(__file__).with_name('test_financial_drag.mjs'))], check=True)

    def test_real_visible_stable_identity(self):
        actual = observe(self.capture, self.step)
        self.assertEqual(actual['cards'], [[self.save['id'], self.card['desc']]])
        changed = copy.deepcopy(self.capture)
        changed['nodes'][2]['id'] = 'rate-save:Bank%7Cother-product:1'
        self.assertNotEqual(actual, observe(changed, self.step))

    def test_reject_only_card_covered_by_keyboard(self):
        with self.assertRaisesRegex(ValueError, 'No unobscured'):
            observe(self.capture, dict(self.step, keyboardBounds=[0, 690, 720, 1600]))

    def test_profile_preserves_distinct_os_insets(self):
        raw = dict(size='Physical size: 1080x1920\nOverride size: 720x1600',
                   density='Physical density: 420\nOverride density: 320', system='test/image',
                   fonts='1.0', navigation='[x] com.android.internal.systemui.navbar.gestural',
                   displays='InsetsSource type=statusBars frame=[0,0][720,48] visible=true\n'
                            'InsetsSource type=navigationBars frame=[0,1552][720,1600] visible=true')
        actual = profile(raw)
        self.assertNotEqual(actual, profile(dict(raw, displays=raw['displays'].replace('720,48', '720,85'))))
        with self.assertRaisesRegex(ValueError, 'Missing Android inset'):
            profile(dict(raw, displays='not measured'))
