import copy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from paired_financial_anchor_evidence import fully_visible_anchors, read_image, verify_anchors, xml_capture

class NativeAnchors(unittest.TestCase):
    def test_clipped_or_unidentified_price_cannot_be_an_anchor(self):
        raw = b"""<hierarchy><node package="com.eyex.australianrates" enabled="true" clickable="true"
          bounds="[10,120][490,247]" content-desc="Bank, Rate 4.00%, Tier #1"/>
          <node package="com.eyex.australianrates" enabled="true" clickable="true" bounds="[500,134][600,230]"
          resource-id="rate-save:key:1" content-desc="Save, Bank, Rate 4.00%"/></hierarchy>"""
        cap = xml_capture(raw)
        screen = dict(cards=[['rate-save:key:1','Bank, Rate 4.00%, Tier #1']],body=[0,100,720,500])
        self.assertEqual(fully_visible_anchors(cap,screen), [('rate-save:key:1',134)])
        cap['nodes'][1]['bounds'][1:4:2] = [100,196]
        self.assertEqual(fully_visible_anchors(cap,screen), [])
        cap['nodes'][1]['bounds'][1:4:2] = [134,230]
        cap['nodes'][0]['bounds'][3] = 132
        self.assertEqual(fully_visible_anchors(cap,screen), [])

    def test_every_original_financial_claim_must_be_measured_uniquely_on_both_builds(self):
        claim = 'Product, Bank, Rate 4.00%, Tier #1'
        key = 'rate-save:bank-prod:1'
        initial = ({'scroll rates 1':dict(anchorId=key,targetTop=800,finalTop=800)},
                   [['rate-card-TD',claim]], {(key,claim)})
        for fault in ('none','missing','ambiguous','changed rate','wrong key','wrong anchor'):
            sides = [copy.deepcopy(initial),copy.deepcopy(initial)]
            if fault=='missing':
                sides[1][2].clear()
            if fault=='ambiguous':
                for side in sides:
                    side[2].add(('rate-save:other:1', claim))
            if fault=='changed rate':
                sides[1][1][0][1] = claim.replace('4.00%','4.01%')
            if fault=='wrong key':
                sides[1][1][0][0] = 'rate-save:other:1'
            if fault=='wrong anchor':
                sides[1][0]['scroll rates 1']['anchorId'] = 'rate-save:other:1'
            with self.subTest(fault=fault), patch('paired_financial_anchor_evidence.verify_role', side_effect=sides):
                if fault=='none':
                    self.assertEqual(verify_anchors(Path('.'))['base']['originalCards'][0][1],claim)
                else:
                    with self.assertRaises(ValueError): verify_anchors(Path('.'))

    def test_an_unmeasured_image_is_not_a_capture(self):
        with self.assertRaises(ValueError): read_image(b'not a screenshot')
