import hashlib
import tempfile
import unittest
import paired_financial_anchor_evidence as verifier
from pathlib import Path
from unittest.mock import patch

from paired_financial_anchor import align, complete_rows, correction_target, normal_nodes
from paired_financial_viewport import PACKAGE, read, write


def node(rid, top, bottom, desc='', kind='Button'):
    return dict(pkg=PACKAGE, id=rid, cls=kind, clickable=kind == 'Button', scrollable=kind == 'ScrollView',
                enabled=True, bounds=[0, top, 720, bottom], desc=desc)


def native_list(positions=(755, 899, 1043)):
    nodes = [node('', 718, 1392, kind='ScrollView')]
    for index, y in enumerate(positions, 1):
        price = f'Product {index}, Bank, Comparison rate 5.00%'
        nodes.extend([node('compact-product-row', y - 5, y + 139, kind='ViewGroup'),
                      node('', y, y + 127, price + ', Tier #1'),
                      node(f'rate-save:product{index}:1', y + 16, y + 112, 'Save, ' + price)])
    return nodes


class NativeAnchorTransportTests(unittest.TestCase):
    def test_start_anchor_uses_complete_same_row_price_and_save(self):
        nodes = native_list()
        body = nodes[0]['bounds']
        self.assertEqual(complete_rows(nodes, body)[2], (1059, 'rate-save:product3:1'))
        nodes[-1]['desc'] = 'Save, other product'
        self.assertEqual(len(complete_rows(nodes, body)), 2)
        nodes[2]['bounds'][3] = nodes[2]['bounds'][1] + 1
        self.assertEqual(complete_rows(nodes, body), [(915, 'rate-save:product2:1')])

    def test_disable_or_clip_either_side_prevents_reference_selection(self):
        for position in (2, 3):
            nodes = native_list()
            nodes[position]['enabled'] = False
            self.assertNotIn('rate-save:product1:1', [rid for _, rid in complete_rows(nodes, nodes[0]['bounds'])])
            nodes[position]['enabled'] = True
            nodes[position]['bounds'][1] = nodes[0]['bounds'][1]
            self.assertNotIn('rate-save:product1:1', [rid for _, rid in complete_rows(nodes, nodes[0]['bounds'])])
        xml = ('<hierarchy><node package="' + PACKAGE + '" enabled="false" bounds="[0,0][20,20]"/></hierarchy>').encode()
        self.assertFalse(normal_nodes(xml)[0]['enabled'])

    def test_correction_can_recover_edge_clipped_price_with_interior_save(self):
        nodes = native_list()
        nodes[2]['bounds'][1] = 718
        nodes[3]['bounds'] = [592, 719, 688, 815]
        self.assertNotIn('rate-save:product1:1', [rid for _, rid in complete_rows(nodes, nodes[0]['bounds'])])
        self.assertEqual(correction_target(None, 789, nodes, 'rate-save:product1:1', nodes[0]['bounds'], 16),
                         ('up', 86))

    def test_unknown_or_missing_anchor_is_not_replaced_by_another_product(self):
        nodes = native_list()
        with self.assertRaisesRegex(ValueError, 'Cannot locate'):
            correction_target(None, 940, nodes, 'rate-save:missing:1', nodes[0]['bounds'], 16)

    def test_second_scroll_selects_fourth_tier_from_first_scroll_in_both_readers(self):
        ref, gesture, stop = 'scroll rates 1', 'gesture: scroll rates 2', 'scroll rates 2'
        script = [dict(name=name, slug=f'00{i}-rates', pairedNativeAnchor=name == stop)
                  for i, name in enumerate((ref, gesture, stop), 1)]
        reference = native_list((755, 899, 1043, 1187))
        final = native_list((341, 485, 629, 773))
        key = 'rate-save:product4:1'
        body = reference[0]['bounds']

        def material(nodes):
            cards = [(nodes[i+1]['id'], node['desc']) for i, node in enumerate(nodes)
                     if ', Tier #' in node['desc']]
            return dict(size=[720, 1600], nodes=nodes), dict(body=body, keyboard=None, cards=cards)

        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp)
            ui = directory / 'ui'
            ui.mkdir()
            write(directory / 'session-script.json', script)
            write(directory / 'report.json', dict(steps=script))
            for step in script[:2]:
                write(ui / (step['slug'] + '.nodes.json'), material(reference)[0])
            sample = dict(body=body, top=789, atMs=1, keyboardVisible=False,
                          focusedWindow=PACKAGE + '/MainActivity', imeSource='measured')
            for ext in ('xml', 'png'):
                data = ext.encode()
                (directory / ('sample.' + ext)).write_bytes(data)
                sample[ext] = 'sample.' + ext
                sample[ext + 'Sha256'] = hashlib.sha256(data).hexdigest()
            with patch('paired_financial_anchor.observation', return_value=(sample, final)):
                align(directory, 'platform-adb')
            receipt, = read(directory / 'financial-anchors.json')
            self.assertEqual((receipt['anchorId'], receipt['referenceTop'], receipt['targetTop']),
                             (key, 1203, 789))
            # Stub the device file decoding; both independent tier/geometry
            # selections operate on the four actual fixture card and Save pairs.
            with patch.dict(verifier.TARGETS, {stop: verifier.TARGETS[stop]}, clear=True), \
                 patch.object(verifier, 'CHECKPOINTS', [stop]), \
                 patch.object(verifier, 'material', side_effect=lambda _, s: material(final if s['name']==stop else reference)), \
                 patch.object(verifier, 'read_image'), patch.object(verifier, 'xml_capture', return_value=material(final)[0]), \
                 patch.object(verifier, 'observe', return_value=material(final)[1]):
                accepted, _, _ = verifier.verify_role(directory)
                self.assertEqual((accepted[stop]['anchorId'], accepted[stop]['targetTop']), (key, 789))
                receipt['anchorId'] = 'rate-save:product3:1'
                write(directory / 'financial-anchors.json', [receipt])
                with self.assertRaisesRegex(ValueError, 'wrong reference identity'):
                    verifier.verify_role(directory)

    def test_alignment_issues_separate_real_correction_and_requires_measured_convergence(self):
        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp)
            ui = directory / 'ui'
            ui.mkdir()
            nodes = native_list()
            raw = dict(size=[720, 1600], nodes=nodes)
            body = nodes[0]['bounds']
            write(ui / '001-open-app.nodes.json', raw)
            write(ui / '002-gesture-scroll-rates-1.nodes.json', raw)
            write(directory / 'session-script.json', [dict(name='open app'), dict(name='gesture: scroll rates 1'),
                  dict(name='scroll rates 1', pairedNativeAnchor=True, key='KEYCODE_UNKNOWN')])
            start, final = 1020, 936
            with patch('paired_financial_anchor.observation', side_effect=[
                    (dict(body=body, top=start), nodes), (dict(body=body, top=final), nodes)]), patch(
                    'paired_financial_anchor.subprocess.run') as send:
                send.return_value.returncode = 0
                align(directory, 'platform-adb')
            entry, = read(directory / 'financial-anchors.json')
            self.assertEqual(entry['anchorId'], 'rate-save:product3:1')
            self.assertEqual(entry['targetTop'], 933)
            self.assertEqual([f['top'] for f in entry['observations']], [start, final])
            correction, = entry['corrections']
            self.assertEqual(correction['direction'], 'down')
            self.assertEqual(correction['returncode'], 0)
            self.assertEqual(correction['pixels'], start - 933 + 16)
            self.assertEqual(send.call_args.args[0][0], 'platform-adb')
            self.assertIn('input motionevent DOWN', send.call_args.args[0][2])
