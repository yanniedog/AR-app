import json
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest import TestCase
from unittest.mock import Mock, patch

import savings_display as census


def node(identifier='', text='', **attributes):
    return {'resource-id': identifier, 'text': text, 'content-desc': '', 'enabled': 'true', 'clickable': 'false',
            'class': 'android.widget.TextView', 'bounds': '[1,10][99,20]', **attributes}


def viewport(page, total_pages, indexes, count, first, last):
    bounds = node(f'published-deposit-tiers-Savings-core-{page}-{total_pages}', bounds='[0,0][100,100]')
    rows = [node(json.dumps(['published-deposit-tier', 'product', i], separators=(',', ':')),
                 'Account · Bank · Advertised rate · 2.225%') for i in indexes]
    return b'<hierarchy/>', [bounds, *rows, node(text=f'{first}–{last} / {count} rates'),
        node(**{'content-desc': 'Next page', 'enabled': 'true' if page < total_pages else 'false'})]


class SavingsPageCensus(TestCase):
    def test_empty_previous_page_container_never_scrolls_the_incoming_page(self):
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        remount = (b'', [first[1][0], node('published-deposit-count')])
        with TemporaryDirectory() as tmp, patch.object(census.time, 'sleep'):
            proof = self.verify(21, [first, first, first, remount, viewport(2, 2, [21], 21, 21, 21)], Path(tmp))
        self.assertEqual([p['observed'] for p in proof['pages']], [20, 1])
        self.assertNotIn('swipe', [call.args[2] for call in self.device_calls if call.args[:2] == ('shell', 'input')])

    def verify(self, count, screens, directory):
        rows = [dict(product_key='product', rate_index=i, product_name='Account', provider='Bank', rate='0.02225')
                for i in range(1, count + 1)]
        apk = directory / 'app.apk'
        apk.write_bytes(b'apk')
        args = SimpleNamespace(section='Savings', query='', day='edition', source_sha='head', out=directory, apk=apk)
        with patch.object(census, 'fetch', return_value=b'{}'), \
             patch.object(census, 'edition', return_value=({'sections': {'Savings': {'rates': rows}}}, {'sha256': 'core'})), \
             patch.object(census, 'adb', return_value=b'apk') as adb, patch.object(census, 'diagnostic', return_value=b''), \
             patch.object(census, 'open_tiers'), patch.object(census, 'keyboard_hidden', return_value=b'visible=false'), \
             patch.object(census, 'hierarchy', side_effect=screens):
            census.verify(args)
            self.device_calls = adb.call_args_list
        return json.loads((directory / 'summary.json').read_text(encoding='utf-8'))

    def test_terminal_page_with_a_single_tier(self):
        with TemporaryDirectory() as tmp:
            proof = self.verify(1, [viewport(1, 1, [1], 1, 1, 1)], Path(tmp))
            self.assertEqual((proof['status'], proof['observedTiers']), ('matched', 1))

    def test_next_page_may_take_one_frame(self):
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        with TemporaryDirectory() as tmp:
            proof = self.verify(21, [first, first, first, (b'', [node('published-deposit-count')]),
                                     viewport(2, 2, [21], 21, 21, 21)], Path(tmp))
            self.assertEqual(proof['pageTransitions'], [3])
            self.assertEqual([p['observed'] for p in proof['pages']], [20, 1])
            self.assertEqual(proof['observedTiers'], 21)

    def test_disappearing_footer_does_not_scroll_the_incoming_page(self):
        # A prior tap can complete between the last footer-free hierarchy and
        # the next input. Earlier frames with controls are not reflow evidence.
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        shifted = (b'', first[1][:-1])
        last = viewport(2, 2, [21], 21, 21, 21)
        with TemporaryDirectory() as tmp, patch.object(census.time, 'sleep'):
            proof = self.verify(21, [first, first, first, first, shifted, last], Path(tmp))
        self.assertEqual(proof['observedTiers'], 21)
        self.assertFalse(any(call.args[:3] == ('shell', 'input', 'swipe') for call in self.device_calls))

    def test_changing_tiers_or_blank_transition_restart_reflow_confirmation(self):
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        shifted = (b'', first[1][:-1])
        moving = (b'', first[1][:-3] + first[1][-2:-1])
        remount = (b'', [node('published-deposit-count')])
        last = viewport(2, 2, [21], 21, 21, 21)
        with TemporaryDirectory() as tmp, patch.object(census.time, 'sleep'):
            proof = self.verify(21, [first, first, shifted, moving, remount, moving, last], Path(tmp))
        self.assertEqual(proof['observedTiers'], 21)
        self.assertFalse(any(call.args[:3] == ('shell', 'input', 'swipe') for call in self.device_calls))

    def test_late_conditions_move_footer_below_viewport_without_adding_tier_credit(self):
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        shifted = (b'', first[1][:-1])
        with TemporaryDirectory() as tmp, patch.object(census.time, 'sleep'):
            proof = self.verify(21, [first, first, shifted, shifted, first, first, viewport(2, 2, [21], 21, 21, 21)], Path(tmp))
        self.assertEqual([p['observed'] for p in proof['pages']], [20, 1])
        self.assertEqual([call.args[2] for call in self.device_calls if call.args[:2] == ('shell', 'input')],
                         ['tap', 'swipe', 'tap'])

    def test_reflowed_footer_uses_fresh_next_instead_of_last_page_coordinates(self):
        first = viewport(1, 2, [1], 2, 1, 1)
        shifted = (b'', [*first[1][:-1], node(**{'content-desc': 'Page 106'}),
                         {**first[1][-1], 'bounds': '[20,60][90,80]'}])
        with TemporaryDirectory() as tmp, patch.object(census.time, 'sleep'):
            proof = self.verify(2, [first, shifted, viewport(2, 2, [2], 2, 2, 2)], Path(tmp))
        taps = [call.args[3:] for call in self.device_calls if call.args[:3] == ('shell', 'input', 'tap')]
        self.assertEqual(taps, [('55', '70')])
        self.assertEqual([p['observed'] for p in proof['pages']], [1, 1])

    def test_never_reuse_coordinates_for_missing_ambiguous_or_offscreen_footer(self):
        _, nodes = viewport(1, 2, [1], 2, 1, 1)
        page_id = census.resource(nodes[0])
        self.assertIsNone(census.page_forward_button(nodes, page_id + '-other'))
        for screen in [nodes[:-1], [*nodes, nodes[-1]], [*nodes[:-1], {**nodes[-1], 'bounds': '[0,80][80,120]'}],
                       [*nodes[:-1], {**nodes[-1], 'enabled': 'false'}]]:
            self.assertIsNone(census.page_forward_button(screen, page_id))

    def test_retry_requires_same_visible_tier_and_never_taps_through_a_detail_view(self):
        page = node('published-deposit-tiers-Savings-core-1-1', bounds='[0,100][100,500]')
        detail = node('["published-deposit-details","key",2]', **{
            'content-desc': 'Product details', 'clickable': 'true', 'bounds': '[10,200][90,240]'})
        origin = census.resource(page), census.resource(detail), detail['bounds']
        self.assertIs(census.unchanged_tier_button([page, detail], origin), detail)
        for screen in [[page], [page, detail, detail], [page, detail, node('selected-offer-rate')],
                       [node('published-deposit-tiers-Savings-other-1-1'), detail],
                       [page, {**detail, 'resource-id': '["published-deposit-details","key",1]'}],
                       [page, {**detail, 'bounds': '[10,190][90,230]'}],
                       [page, {**detail, 'visible-to-user': 'false'}], [page, {**detail, 'enabled': 'false'}]]:
            with self.subTest(screen=screen):
                self.assertIsNone(census.unchanged_tier_button(screen, origin))

    def test_precise_tier_rechecks_layout_after_capture_and_refresh(self):
        row = dict(product_key='key', rate_index=2)
        page = node('published-deposit-tiers-Savings-core-1-1', bounds='[32,635][688,1392]')
        button = node('["published-deposit-details","key",2]', **{
            'content-desc': 'Product details', 'clickable': 'true', 'bounds': '[32,1208][688,1304]'})
        field = node(text='Account', **{'class': 'android.widget.EditText'})
        moved = {**button, 'bounds': '[32,1078][688,1174]'}
        current = [{**page, 'bounds': '[32,505][688,1392]'}, field, moved]
        initial = [page, field, button]
        notice = node(text='Updated \u00b7 Observed: 17 Dec 2026')
        frames = [
            (b'<notice/>', [*initial, notice]),
            (b'<old/>', initial), (b'<shift/>', current),
            (b'<fresh/>', current), (b'<search-changed/>', [current[0], moved]),
            (b'<fresh/>', current), (b'<stable/>', current),
        ]
        with TemporaryDirectory() as tmp, patch.object(census, 'open_tiers'), \
             patch.object(census, 'selection_search_options', return_value=[('Account', 1, 1)]), \
             patch.object(census, 'enter_search', return_value=('Account', 1, 1)), \
             patch.object(census, 'keyboard_hidden'), patch.object(census.time, 'sleep'), \
             patch.object(census, 'adb', return_value=b'png') as adb, \
             patch.object(census, 'hierarchy', side_effect=frames) as observe:
            stem = Path(tmp) / '007'
            origin = census.select_precise_tier(row, [row], {'sha256': 'core'}, stem)
            self.assertEqual(origin[2], moved['bounds'])
            self.assertEqual(observe.call_count, len(frames))
            actions = [call.args for call in adb.call_args_list if call.args[:2] == ('shell', 'input')]
            self.assertEqual(actions, [('shell', 'input', 'tap', '360', '1126')])
            with census.ZipFile(stem.with_suffix('.navigation.zip')) as saved:
                self.assertEqual(saved.read('button.xml'), b'<stable/>')

    def test_missed_precision_tap_still_requires_exact_visible_price(self):
        import xml.etree.ElementTree as ET
        row = dict(product_key='key', rate_index=2, rate='0.042075')
        source = dict(tag='tag', sha256='core')
        page = node('published-deposit-tiers-Savings-core-1-1', bounds='[0,100][100,500]')
        detail = node('["published-deposit-details","key",2]', **{
            'content-desc': 'Product details', 'clickable': 'true', 'bounds': '[10,200][90,240]'})
        origin = census.resource(page), census.resource(detail), detail['bounds']
        for price in ('4.2075%', '4.21%'):
            group = ET.Element('node', {'package': census.PACKAGE,
                               'resource-id': '["rate-evidence","tag","core","Savings","key",2]'})
            ET.SubElement(group, 'node', node('selected-offer-rate', text=price))
            with self.subTest(price=price), TemporaryDirectory() as tmp, \
                    patch.object(census, 'select_precise_tier', return_value=origin), \
                    patch.object(census, 'keyboard_hidden'), patch.object(census, 'tap') as tap, \
                    patch.object(census, 'adb', return_value=b'png'), patch.object(census.time, 'sleep'), \
                    patch.object(census.time, 'monotonic', side_effect=[0, 5, 5, 6]), \
                    patch.object(census, 'hierarchy', side_effect=[(b'<list/>', [page, detail]), (ET.tostring(group), [])]):
                if price == '4.21%':
                    with self.assertRaisesRegex(ValueError, 'differs from the published precise rate'):
                        census.verify_selected_precision([row], source, Path(tmp))
                else:
                    census.verify_selected_precision([row], source, Path(tmp))
                    proof = json.loads((Path(tmp) / 'selected-precision' / 'observed.json').read_text())
                    self.assertEqual((proof[0]['rate'], proof[0]['tapRetries']), (price, 1))
                tap.assert_called_once_with(detail)

    def test_precise_selection_queries_use_regular_search_input_and_frozen_counts(self):
        rows = [dict(product_key=k, product_name=n, provider=b) for k, n, b in [
            ('fx', 'FX Account (Business)', 'Bank'), ('fx', 'FX Account (Business)', 'Bank'),
            ('other', 'Business', 'Bank'), ('other2', 'Deposit', 'Bank'),
            ('retail', 'FX Account (Retail)', 'Bank')]]
        # Only literal in-app substrings are typeable. "FX Account Business" is not a
        # substring of "FX Account (Business)", so the query stays "FX Account".
        self.assertEqual(census.selection_search(rows[0], rows), ('FX Account', 2, 3))
        self.assertTrue(all('Business' not in term or term == 'Business'
                            for term, _, _ in census.selection_search_options(rows[0], rows)))

    def test_enter_search_clears_zero_hit_queries_and_tries_literal_fallback(self):
        bad = 'FX Account Business'
        good = 'FX Account'
        prefix = 'published-deposit-tiers-Savings-core-'
        tier = node(f'{prefix}1-1')
        empty = node('published-deposit-count', text='0 / 747 products · 0 rates')
        ready = node('published-deposit-count', text='2 / 747 products · 3 rates')
        field = node(text='Search', **{'class': 'android.widget.EditText', 'clickable': 'true'})
        typed = dict(field, text=bad)
        cleared = dict(field, text='Search')
        matched = dict(field, text=good)
        clear = node(**{'content-desc': 'Clear search', 'class': 'android.widget.Button', 'clickable': 'true'})
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[
                 (b'', [tier, field, empty]),
                 (b'', [tier, dict(field, focused='true'), empty]),
                 (b'', [tier, typed, empty, clear]),
                 (b'', [tier, cleared, empty]),
                 (b'', [tier, dict(cleared, focused='true'), empty]),
                 (b'', [tier, matched, ready]),
             ]):
            settled = census.enter_search(bad, prefix, 1, 2, archives, alternatives=[(good, 2, 3)])
        self.assertEqual(settled, (good, 2, 3))
        self.assertEqual(tap.call_args_list[0].args[0], field)
        self.assertEqual(tap.call_args_list[1].args[0], clear)

    def test_precise_tier_backs_out_of_accidental_product_detail(self):
        from tempfile import TemporaryDirectory
        from pathlib import Path
        row = dict(product_key='fx', product_name='FX Account (Business)', provider='Bank', rate_index=4)
        rows = [row, dict(product_key='other', product_name='Deposit', provider='Bank', rate_index=1)]
        prefix = 'published-deposit-tiers-Savings-core-'
        viewport = node(f'{prefix}1-1', bounds='[0,100][100,500]')
        field = node(text='FX Account', **{'class': 'android.widget.EditText'})
        detail = node(json.dumps(['published-deposit-details', 'fx', 4], separators=(',', ':')),
                      **{'content-desc': 'Product details', 'clickable': 'true', 'bounds': '[10,200][90,240]'})
        wrong_screen = node('selected-offer-rate', text='0%')
        with TemporaryDirectory() as tmp, \
             patch.object(census, 'open_tiers'), \
             patch.object(census, 'selection_search_options', return_value=[('FX Account', 1, 1)]), \
             patch.object(census, 'enter_search', return_value=('FX Account', 1, 1)), \
             patch.object(census, 'keyboard_hidden', return_value=b'visible=false'), \
             patch.object(census, 'adb', return_value=b'png') as adb, \
             patch.object(census, 'tap') as tap, \
             patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[
                 (b'<list/>', [viewport, field]),  # saw tiers, target not visible yet -> swipe
                 (b'<detail/>', [wrong_screen]),  # accidental product detail -> BACK
                 (b'<list/>', [viewport, field, detail]),
                 (b'<confirmed/>', [viewport, field, detail]),
             ]):
            census.select_precise_tier(row, rows, {'sha256': 'core'}, Path(tmp) / '001')
        self.assertTrue(any(call.args[:2] == ('shell', 'input') and 'KEYCODE_BACK' in call.args
                            for call in adb.call_args_list))
        self.assertEqual(tap.call_args_list[-1].args[0], detail)

    def test_open_tiers_prefers_catalogue_over_sticky_update_banner(self):
        dismiss = node(**{'content-desc': 'Dismiss update banner', 'class': 'android.widget.Button', 'clickable': 'true'})
        products = node('open-deposit-catalogue', clickable='true')
        tiers = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [dismiss, products]), (b'', [tiers]), (b'', [tier_list])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
        # Do not loop dismiss while All published products is already on screen.
        self.assertEqual([call.args[0] for call in tap.call_args_list], [products, tiers])

    def test_open_tiers_dismisses_update_banner_only_when_catalogue_is_absent(self):
        dismiss = node(**{'content-desc': 'Dismiss update banner', 'class': 'android.widget.Button', 'clickable': 'true'})
        products = node('open-deposit-catalogue', clickable='true')
        tiers = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [dismiss]), (b'', [products]), (b'', [tiers]), (b'', [tier_list])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
        self.assertEqual([call.args[0] for call in tap.call_args_list], [dismiss, products, tiers])

    def test_hidden_native_tier_cannot_complete_a_visually_contained_page(self):
        xml, nodes = viewport(1, 1, [1, 2], 2, 1, 2)
        nodes[1]['visible-to-user'] = 'false'
        with TemporaryDirectory() as tmp, self.assertRaisesRegex(ValueError, '1 distinct tiers'):
            self.verify(2, [(xml, nodes)], Path(tmp))

    def test_rejects_a_footer_with_an_unseen_tier(self):
        with TemporaryDirectory() as tmp, self.assertRaisesRegex(ValueError, '1 distinct tiers'):
            self.verify(2, [viewport(1, 1, [1], 2, 1, 2)], Path(tmp))


class CatalogueNavigation(TestCase):
    def test_tier_search_dismisses_install_and_confirms_text_focus_without_enter(self):
        prefix = 'published-deposit-tiers-Savings-core-'
        tier = node(prefix + '1-1')
        field = node(text='Search', **{'class': 'android.widget.EditText'})
        install = node(**{'content-desc': 'Install verified update', 'clickable': 'true'})
        dismiss = node(**{'content-desc': 'Dismiss update banner', 'clickable': 'true'})
        count = node('published-deposit-count', text='1 / 708 products · 3 rates')
        archive = Mock()
        with patch.object(census, 'adb') as adb, patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[
                 (b'<update/>', [tier, install, dismiss, field]),
                 (b'', [tier, field]),
                 (b'', [tier, dict(field, focused='false')]),
                 (b'', [tier, dict(field, focused='true')]),
                 (b'<settled/>', [tier, dict(field, text='Everyday Saver'), count]),
             ]):
            self.assertEqual(census.enter_search('Everyday Saver', prefix, 1, 3, archive), ('Everyday Saver', 1, 3))
        self.assertEqual([call.args[0] for call in tap.call_args_list], [dismiss, field, dict(field, focused='false')])
        adb.assert_called_once_with('shell', 'input', 'text', 'Everyday%sSaver')
        archive.writestr.assert_any_call('search-ready.xml', b'<settled/>')

    def test_startup_recovery_only_closes_the_identified_launcher_alert(self):
        alert = b"""<hierarchy><node package="android" resource-id="android:id/alertTitle" text="Pixel Launcher isn't responding"/><node package="android" resource-id="android:id/aerr_close" text="Close app"/></hierarchy>"""
        self.assertEqual(census.launcher_alert(alert)['resource-id'], 'android:id/aerr_close')
        for altered in [alert.replace(b'Pixel Launcher', b'Australian Rates'), alert.replace(b'Pixel Launcher', b'System UI'),
                        alert.replace(b'Close app', b'Wait'), alert.replace(b'android:id/alertTitle', b'title')]:
            self.assertIsNone(census.launcher_alert(altered))

    def test_an_ignored_all_rates_tap_keeps_the_search_on_the_proper_screen(self):
        products = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        field = node(text='Search', **{'class': 'android.widget.EditText'})
        count = node('published-deposit-count', text='12 / 595 products · 60 rates')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [products, field]), (b'', [products, field]),
                 (b'', [tier_list]), (b'', [tier_list, field]), (b'', [tier_list, dict(field, focused='true')]),
                 (b'', [tier_list, dict(field, text='Notice Saver')]), (b'', [tier_list, count, dict(field, text='Notice Saver')])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
            census.enter_search('Notice Saver', 'published-deposit-tiers-Savings-core-', 12, 60, archives)
        self.assertEqual([call.args[0] for call in tap.call_args_list], [products, products, field])

    def test_open_tiers_closes_temporary_filters_before_catalogue_controls(self):
        close = node(**{'content-desc': 'Close Temporary filters', 'class': 'android.widget.Button', 'clickable': 'true'})
        products = node('open-deposit-catalogue', clickable='true')
        tiers = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [close]), (b'', [products]), (b'', [tiers]), (b'', [tier_list])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
        self.assertEqual([call.args[0] for call in tap.call_args_list], [close, products, tiers])
        self.assertTrue(any(call.args[0] == 'open-001-close-filters.xml' for call in archives.writestr.call_args_list))

    def test_open_tiers_closes_account_sheet_before_catalogue_controls(self):
        close = node(**{'content-desc': 'Close Account', 'class': 'android.widget.Button', 'clickable': 'true'})
        products = node('open-deposit-catalogue', clickable='true')
        tiers = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [close]), (b'', [products]), (b'', [tiers]), (b'', [tier_list])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
        self.assertEqual([call.args[0] for call in tap.call_args_list], [close, products, tiers])
        self.assertTrue(any(call.args[0] == 'open-001-close-account.xml' for call in archives.writestr.call_args_list))

    def test_dismiss_covering_overlay_clears_update_failed_alert(self):
        title = node('com.eyex.australianrates:id/alert_title', text='Update failed')
        ok = node('android:id/button1', text='OK', clickable='true')
        archives = Mock()
        with patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'):
            cleared = census.dismiss_covering_overlay([title, ok], b'<alert/>', archives, 5, prefix='select')
        self.assertTrue(cleared)
        self.assertEqual(tap.call_args_list[0].args[0], ok)
        self.assertTrue(any(call.args[0] == 'select-005-update-failed.xml' for call in archives.writestr.call_args_list))

    def test_select_precise_tier_dismisses_update_banner_before_tier_hunt(self):
        row = dict(product_key='product', rate_index=1, product_name='Account', provider='Bank', rate='0.02225')
        rows = [row]
        dismiss = node(**{'content-desc': 'Dismiss update banner', 'class': 'android.widget.Button',
                          'clickable': 'true', 'enabled': 'true'})
        viewport_node = node('published-deposit-tiers-Savings-core-1-1', bounds='[0,100][100,400]')
        field = node(text='Account', **{'class': 'android.widget.EditText'})
        detail = node(json.dumps(['published-deposit-details', 'product', 1], separators=(',', ':')),
                      **{'content-desc': 'Product details', 'clickable': 'true', 'enabled': 'true',
                         'bounds': '[10,150][90,200]', 'visible-to-user': 'true'})
        with TemporaryDirectory() as tmp, \
             patch.object(census, 'open_tiers'), \
             patch.object(census, 'selection_search_options', return_value=[('Account', 1, 1)]), \
             patch.object(census, 'enter_search', return_value=('Account', 1, 1)), \
             patch.object(census, 'keyboard_hidden', return_value=b'visible=false'), \
             patch.object(census, 'adb', return_value=b'png') as adb, \
             patch.object(census, 'tap') as tap, \
             patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[
                 (b'<banner/>', [dismiss, viewport_node, field]),
                 (b'<list/>', [viewport_node, field, detail]),
                 (b'<confirmed/>', [viewport_node, field, detail]),
             ]):
            census.select_precise_tier(row, rows, {'sha256': 'core'}, Path(tmp) / '001')
        self.assertEqual([call.args[0] for call in tap.call_args_list], [dismiss, detail])
        self.assertFalse(any(call.args[:2] == ('shell', 'input') and 'KEYCODE_BACK' in call.args
                             for call in adb.call_args_list))


class UnpricedSavingsIdentity(TestCase):
    def test_wrong_or_unrendered_edition_cannot_supply_unpriced_cards(self):
        from deposit_unpriced_display import edition_view
        from xml.etree import ElementTree as ET
        root = ET.Element('hierarchy')
        group = ET.SubElement(root, 'node', {'package': census.PACKAGE, 'resource-id': 'source-page-2'})
        ET.SubElement(group, 'node', {'package': census.PACKAGE, 'resource-id': 'product-unlisted:included'})
        ET.SubElement(root, 'node', {'package': census.PACKAGE, 'resource-id': 'product-unlisted:outside'})
        self.assertEqual([n['resource-id'] for n in edition_view(ET.tostring(root),'source-page-2')],
                         ['source-page-2', 'product-unlisted:included'])
        with self.assertRaisesRegex(ValueError,'verified edition'):
            edition_view(ET.tostring(root), 'source-page-1')

    def test_unpriced_confirmation_requires_the_published_total_from_the_selected_filter(self):
        from deposit_unpriced_display import unpriced_confirmation
        captures = json.loads((Path(__file__).parent / 'testdata/unpriced-savings-20261220.json').read_bytes())
        self.assertIsNone(unpriced_confirmation(captures['timedOut']['nodes'], 135))
        button = unpriced_confirmation(captures['ready']['nodes'], 135)
        self.assertEqual(button['content-desc'], 'Show 135 products')
        # Isolate selection from the count using unchanged controls from the
        # pre-tap and confirmed captures of the same run.
        toggle, = [n for n in captures['beforeSelection']['nodes'] if n['content-desc'] == 'No listed rate']
        self.assertEqual(toggle['selected'], 'false')
        self.assertIsNone(unpriced_confirmation([toggle, button], 135))

    def test_unpriced_diagnostics_distinguish_actual_selected_but_zero_count_from_unselected(self):
        from deposit_unpriced_display import unpriced_frame_state
        captures = json.loads((Path(__file__).parent / 'testdata/unpriced-savings-20261220.json').read_bytes())
        before = unpriced_frame_state(captures['beforeSelection']['nodes'])
        timed_out = unpriced_frame_state(captures['timedOut']['nodes'])
        ready = unpriced_frame_state(captures['ready']['nodes'])
        self.assertEqual(before['selection'], 'listed')
        self.assertEqual([(n['count'], n['noun']) for n in before['footer']], [(321, 'rates')])
        self.assertEqual(timed_out['selection'], 'unlisted')
        self.assertEqual([(n['count'], n['noun']) for n in timed_out['footer']], [(0, 'products')])
        self.assertEqual(ready['selection'], 'unlisted')
        self.assertEqual([(n['count'], n['noun']) for n in ready['footer']], [(135, 'products')])

    def test_unpriced_filter_waits_for_savings_after_banner_moves(self):
        import deposit_unpriced_display as driver
        card = node('rate-card-Savings')
        old = node(text='Temporary filters', clickable='true', bounds='[32,715][128,811]')
        new = dict(old, bounds='[32,548][128,644]')
        frames = [[card, old], [card, old, node(text='Updated · Observed: 18 Dec 2026')],
                  [card, old], [card, new], [new], [card, new], [card, new]]
        with TemporaryDirectory() as tmp, patch.object(driver.time, 'sleep'), patch.object(
                driver, 'hierarchy', side_effect=[(str(i).encode(), nodes) for i, nodes in enumerate(frames)]):
            self.assertIs(driver.savings_filter(Path(tmp)), new)
            self.assertEqual((Path(tmp) / 'filters.xml').read_bytes(), b'6')

    def test_expected_keys_exclude_other_categories_and_any_already_priced_product(self):
        from deposit_unpriced_display import published_keys
        category = 'TRANS_AND_SAVINGS_ACCOUNTS'
        core = {'run_date': '2026-12-03', 'sections': {'TD': {'rates': [{'product_key': 'elsewhere-priced'}]}}}
        details = {'run_date': core['run_date'], 'products': {
            key: {'displayIdentity': {'productCategory': group, 'name': key, 'provider': 'Bank'}}
            for key, group in [('unpriced', category), ('elsewhere-priced', category), ('mortgage', 'RESIDENTIAL_MORTGAGES')]}}
        self.assertEqual(set(published_keys(core, details)), {'unpriced'})

    def test_key_label_and_uniqueness_are_verified_together(self):
        from deposit_unpriced_display import check_rows
        wanted = {'K|A': {'name': 'Account', 'provider': 'Bank'}}
        card = node('product-unlisted:K%7CA', **{'content-desc': 'Account, Bank, No listed rate', 'clickable': 'true'})
        self.assertEqual(set(check_rows([card], wanted)), {'K|A'})
        with self.assertRaisesRegex(ValueError, 'duplicate'):
            check_rows([card, card], wanted)
        with self.assertRaisesRegex(ValueError, 'wrong lender'):
            check_rows([{**card, 'content-desc': 'Account, Another, No listed rate'}], wanted)


class PublicReleaseCensus(TestCase):
    def test_refuses_different_or_rolling_editions_before_install(self):
        import deposit_public_release as release
        manifest = dict(tag='app-payload-2026-12-03-r000002', run_date='2026-12-03',
                        files={'core': {'sha256': 'c' * 64}, 'details': {'sha256': 'd' * 64}})
        body = json.dumps(manifest).encode()
        import hashlib
        sha = hashlib.sha256(body).hexdigest()
        index = json.dumps({'latest_date': '2026-12-03', 'revision_heads': {'2026-12-03': {
            'revision': 2, 'manifest_sha256': sha}}}).encode()
        with patch.object(release, 'fetch', side_effect=[index, body]):
            self.assertEqual(release.edition_identity(manifest['tag'], sha)['coreSha256'], 'c' * 64)
        for tag, expected in [(manifest['tag'], 'a' * 64), ('app-payload-latest', sha)]:
            with patch.object(release, 'fetch', return_value=index), self.assertRaisesRegex(ValueError, 'frozen edition'):
                release.edition_identity(tag, expected)
