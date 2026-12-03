import copy
from pathlib import Path
from unittest.mock import patch
import tempfile
import unittest

from paired_financial_viewport import observe, profile, read, write
from paired_financial_drag import descriptor, drag_data, requested, transfer


def action(desc, rid, bounds):
    return dict(pkg='com.eyex.australianrates', cls='Button', enabled=True, clickable=True,
                scrollable=False, bounds=bounds, id=rid, desc=desc)


class ViewportTests(unittest.TestCase):
    def setUp(self):
        body = dict(action('', '', [0, 600, 720, 1392]), cls='ScrollView', scrollable=True)
        self.card = action('Product, Bank, Comparison rate 5.00%, Tier #1', '', [160, 640, 590, 760])
        self.save = action('Save, Product, Bank, Comparison rate 5.00%', 'rate-save:Bank%7Cproduct-key:1', [600, 645, 680, 727])
        self.capture = dict(size=[720, 1600], nodes=[body, self.card, self.save])
        self.step = dict(name='open app', keyboardMeasurement='measured')

    def test_real_list_drag_protocol(self):
        drag = drag_data(self.capture, 'down')
        self.assertEqual(drag['first'] - drag['last'], 192)
        self.assertGreater(drag['last'], self.capture['nodes'][0]['bounds'][1])
        self.assertEqual(drag['events'][-2:], ['sleep 0.12', 'input motionevent UP 360 ' + str(drag['last'])])
        with self.assertRaisesRegex(ValueError, 'single measured'):
            drag_data(dict(self.capture, nodes=self.capture['nodes'] * 2), 'down')

    def test_only_explicit_expected_swipe_is_transported(self):
        with tempfile.TemporaryDirectory() as tmp:
            directory = Path(tmp)
            ui = directory / 'ui'
            ui.mkdir()
            before = ui / '001-open-app.nodes.json'
            write(before, self.capture)
            script = [dict(name='open app'), dict(name='gesture: scroll rates 1', scroll='down', times=1,
                                                  boundedFinancialDrag=True, scrollFraction=0.12)]
            write(directory / 'session-script.json', script)
            self.assertIsNone(descriptor([script[0]], before, [before]))
            args = ['shell', requested('down')]
            with patch('paired_financial_drag.subprocess.run') as run:
                run.return_value.returncode = 0
                transfer(directory, 'adb-real', args)
                self.assertEqual(run.call_count, 1)
                entry, = read(directory / 'financial-drags.json')
                self.assertEqual(entry['requested'], args)
                self.assertEqual(entry['returncode'], 0)
                self.assertEqual(entry['checkpoint'], 'gesture: scroll rates 1')
                with self.assertRaisesRegex(ValueError, 'extra financial drag'):
                    transfer(directory, 'adb-real', args)
            other = ['shell', requested('up')]
            with patch('paired_financial_drag.os.execv', side_effect=SystemExit) as forward:
                with self.assertRaises(SystemExit):
                    transfer(directory, 'adb-real', other)
                forward.assert_called_once_with('adb-real', ['adb-real', *other])

    def test_real_visible_stable_identity(self):
        actual = observe(self.capture, self.step)
        self.assertEqual(actual['cards'], [[self.save['id'], self.card['desc']]])
        changed = copy.deepcopy(self.capture)
        changed['nodes'][2]['id'] = 'rate-save:Bank%7Cother-product:1'
        self.assertNotEqual(actual, observe(changed, self.step))

    def test_stable_native_sibling_identifies_partly_clipped_price(self):
        self.card['bounds'] = [160, 600, 590, 605]
        self.save['bounds'] = [600, 600, 680, 590]
        self.assertEqual(observe(self.capture, self.step)['cards'], [[self.save['id'], self.card['desc']]])
        self.save['desc'] = 'Save, Wrong product, Bank, Comparison rate 5.00%'
        with self.assertRaisesRegex(ValueError, 'Contradictory native tier'):
            observe(self.capture, self.step)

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
