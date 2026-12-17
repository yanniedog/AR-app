"""Regressions for frozen HTTP replay and native identity coverage in paired receipts."""
import copy
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import paired_financial_measure as measure
from paired_financial_paging import cards, capture_transition
from xml.etree import ElementTree as ET


class ProfileLayout(unittest.TestCase):
    def test_static_feature_rows_do_not_prove_catalogue_readiness(self):
        from paired_financial_android import Frame
        from paired_financial_behavior import profile_catalogue_ready

        nodes = [ET.Element("node", text="Profile")]
        frame = Frame(ET.Element("hierarchy"), nodes, 720, 1600, False, None, Path("x"), Path("p"))
        for section in ("Mortgage", "Savings"):
            nodes.append(ET.Element("node", {"resource-id": f"profile:{section}:accountFeatures:open", "clickable": "true"}))
        self.assertFalse(profile_catalogue_ready(frame))
        nodes.append(ET.Element("node", {"resource-id": "profile:Mortgage:repaymentTypes:open", "clickable": "true"}))
        self.assertTrue(profile_catalogue_ready(frame))


class TransitionEvidence(unittest.TestCase):
    def test_only_duplicate_empty_pending_screens_skip_the_photo(self):
        device = Mock()
        with tempfile.TemporaryDirectory() as directory, patch('paired_financial_paging.time.sleep') as pause:
            root = Path(directory)
            capture_transition(device, root / 'first', 'wait', None, True, [])
            capture_transition(device, root / 'same', 'wait', 'wait', True, [])
            capture_transition(device, root / 'changed', 'next', 'wait', True, [])
            capture_transition(device, root / 'cards', 'next', 'next', False, [{'tier': 1}])
            self.assertEqual((root / 'same.xml').read_text(), 'wait')
            self.assertEqual([Path(c.args[0]).stem for c in device.screenshot.call_args_list],
                             ['first', 'changed', 'cards'])
            pause.assert_called_once_with(0.2)


class PreferenceIsolation(unittest.TestCase):
    def test_each_behavior_starts_from_clean_preferences_on_the_same_edition(self):
        saved = set()
        calls = []
        def seed(action, source, output):
            calls.append((action, source, output))
            if action == 'seed':
                saved.clear()
        def exercise(behavior, path, core):
            self.assertFalse(saved)
            saved.add('Card access')
            return behavior
        module = Mock()
        module.run.side_effect = exercise
        cases = ['restricted-savings-profile', 'savings-ime-reset']
        source = Path('frozen')
        with patch('paired_financial_public_seed.run', side_effect=seed):
            for behavior in cases:
                self.assertEqual(measure.native_behavior(module, behavior, Path(behavior), {}, source), behavior)
        self.assertEqual(calls, [(action, source, Path(b)) for b in cases for action in ('seed', 'verify')])


class FrozenSources(unittest.TestCase):
    def test_only_canonical_edition_details_get_the_details_download_budget(self):
        url = measure.rate_sources.DELIVERY + 'app-payload-2026-12-16-r000002/details-2026-12-16-6de4550d04be.json.gz'
        for target, probe, mib, seconds in [
                (url, False, 12, 60), (url, True, 8, 25),
                (url.replace('details-', 'core-'), False, 8, 25),
                (url.replace('details-2026-12-16', 'details-2026-12-15'), False, 8, 25),
                (url + '?other', False, 8, 25)]:
            with self.subTest(target=target, probe=probe), patch.object(measure.subprocess, 'run') as run:
                run.return_value = Mock(returncode=0, stdout=b'body200')
                self.assertEqual(measure.capture_http(target, product_probe=probe), (200, b'body'))
                command = run.call_args.args[0]
                self.assertEqual(command[command.index('--max-filesize') + 1], str(mib * 1024 * 1024))
                self.assertEqual(command[command.index('--max-time') + 1], str(seconds))
                self.assertEqual(run.call_args.kwargs['timeout'], seconds + 5)

    def test_retry_requires_a_public_bank_timeout_with_no_status_or_bytes(self):
        for public, code, output, retryable in [
                (True, 28, b'000', True), (False, 28, b'000', False),
                (True, 28, b'partial000', False), (True, 28, b'200', False),
                (True, 28, b'partial200', False), (True, 7, b'000', False)]:
            with self.subTest(public=public, code=code, output=output):
                response = Mock(returncode=code, stdout=output, stderr=b'curl failed')
                with patch.object(measure.socket, 'getaddrinfo', return_value=[(0, 0, 0, '', ('8.8.8.8', 443))]), \
                     patch.object(measure.subprocess, 'run', return_value=response), \
                     self.assertRaises(ValueError) as caught:
                    measure.capture_http('https://bank.example', public_bank=public)
                self.assertEqual(isinstance(caught.exception, measure.EmptyBankTimeout), retryable)

    def test_empty_attempts_stay_in_one_bank_sample_and_replay_offline(self):
        for result in [(200, b'published'), (503, b'unavailable'), measure.EmptyBankTimeout('last')]:
            with self.subTest(result=result), tempfile.TemporaryDirectory() as directory:
                path = Path(directory)
                archive = measure.SourceArchive(path, True)
                archive.fetch_live = Mock(side_effect=[measure.EmptyBankTimeout('first'),
                                                       measure.EmptyBankTimeout('second'), result])
                def observe(source):
                    if result == (200, b'published'):
                        self.assertEqual(source.fetch('https://a.example', public_bank=True), b'published')
                    else:
                        with self.assertRaisesRegex(ValueError, 'last|HTTP 503'):
                            source.fetch('https://a.example', public_bank=True)
                observe(archive)
                self.assertEqual(archive.fetch_live.call_count, 3)
                record, = archive.index.values()
                self.assertEqual(record['request']['sample'], 1)
                errors = [entry['error'] for entry in record['transportFailures']]
                self.assertEqual(errors, ['first', 'second', 'last'] if isinstance(result, Exception)
                                 else ['first', 'second'])
                measure.write(path / 'requests.json', archive.index)
                replay = measure.SourceArchive(path, False)
                replay.fetch_live = Mock(side_effect=AssertionError('unexpected request'))
                observe(replay)
                replay.fetch_live.assert_not_called()

    def test_delivery_gateway_failures_are_retained_before_offline_replay(self):
        url = measure.rate_sources.DELIVERY + 'app-payload-latest/dates-index.json'
        for final_status in (200, 504):
            with self.subTest(final_status=final_status), tempfile.TemporaryDirectory() as directory:
                path = Path(directory)
                archive = measure.SourceArchive(path, True)
                archive.fetch_live = Mock(side_effect=[(502, b'first'), (503, b'second'), (final_status, b'last')])

                def observe(current):
                    if final_status == 200:
                        self.assertEqual(current.fetch(url), b'last')
                    else:
                        with self.assertRaisesRegex(ValueError, 'HTTP 504 body'):
                            current.fetch(url)

                with patch.object(measure.time, 'sleep') as sleep:
                    observe(archive)
                self.assertEqual([call.args for call in sleep.call_args_list], [(1,), (2,)])
                record, = archive.index.values()
                retries = record['transportFailures']
                self.assertEqual([r['httpStatus'] for r in retries], [502, 503])
                self.assertEqual([(path / 'bodies' / r['sha256']).read_bytes() for r in retries], [b'first', b'second'])
                measure.write(path / 'requests.json', archive.index)
                replay = measure.SourceArchive(path, False)
                replay.fetch_live = Mock(side_effect=AssertionError('unexpected request'))
                observe(replay)
                replay.fetch_live.assert_not_called()

    def test_other_http_responses_remain_single_observations(self):
        for url, status, public_bank in [
                (measure.rate_sources.DELIVERY + 'asset', 403, False),
                ('https://bank.example/rate', 502, True),
                ('https://provider.example/rate', 503, False)]:
            with self.subTest(url=url), tempfile.TemporaryDirectory() as directory:
                archive = measure.SourceArchive(Path(directory), True)
                archive.fetch_live = Mock(return_value=(status, b'refused'))
                with self.assertRaisesRegex(ValueError, f'HTTP {status} body'):
                    archive.fetch(url, public_bank=public_bank)
                archive.fetch_live.assert_called_once()

    def test_only_temporary_dns_retries_and_revalidates_all_addresses_before_connecting(self):
        getaddr = measure.socket.getaddrinfo
        timeout = measure.socket.gaierror(measure.socket.EAI_AGAIN, 'Temporary failure in name resolution')
        for second in [
                [(0, 0, 0, '', ('8.8.8.8', 443))],
                [(0, 0, 0, '', ('127.0.0.1', 443))],
                measure.socket.gaierror(measure.socket.EAI_NONAME, 'Unknown host')]:
            with self.subTest(second=second), tempfile.TemporaryDirectory() as directory:
                archive = measure.SourceArchive(Path(directory), True)
                response = Mock(returncode=0, stdout=b'bank200', stderr=b'')
                with patch.object(measure.socket, 'getaddrinfo', spec=getaddr, side_effect=[timeout, second]) as dns, \
                     patch.object(measure.subprocess, 'run', return_value=response) as curl, \
                     patch.object(measure.time, 'sleep') as sleep:
                    if isinstance(second, list) and second[0][4][0] == '8.8.8.8':
                        self.assertEqual(archive.fetch('https://bank.example', public_bank=True), b'bank')
                        curl.assert_called_once()
                    else:
                        with self.assertRaises(ValueError):
                            archive.fetch('https://bank.example', public_bank=True)
                        curl.assert_not_called()
                    sleep.assert_called_once_with(1)
                    self.assertEqual(dns.call_count, 2)
                record, = archive.index.values()
                failure, = record['transportFailures']
                self.assertEqual((failure['phase'], failure['dnsError'], failure['receivedBytes']),
                                 ('dns', 'EAI_AGAIN', 0))
                self.assertNotIn('curlExitCode', failure)

    def test_duplicate_holder_probes_replay_exact_http_outcomes(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)
            archive = measure.SourceArchive(path, True)
            archive.fetch_live = Mock(side_effect=[(404, b'missing'), (200, b'product'), (403, b'forbidden'), (204, b'')])
            options = dict(public_bank=True, product_probe=True)
            def check(current):
                self.assertIsNone(current.fetch('https://a.example/loan', **options))
                self.assertEqual(current.fetch('https://b.example/loan', **options), b'product')
                for url, status in [('https://c.example/loan', 403), ('https://d.example/loan', 204)]:
                    with self.assertRaisesRegex(ValueError, f'HTTP {status} body'):
                        current.fetch(url, **options)
            check(archive)
            measure.write(path / 'requests.json', archive.index)
            check(measure.SourceArchive(path, False))
            (path / 'bodies' / measure.digest(b'missing')).write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, 'SHA-256'):
                measure.SourceArchive(path, False).fetch('https://a.example/loan', **options)

    def test_immutable_bytes_deduplicate_and_bank_samples_replay_in_order(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)
            archive = measure.SourceArchive(path, True)
            archive.fetch_live = Mock(side_effect=[(200, b'edition'), (200, b'first'), (200, b'conflicting')])
            for _ in range(2):
                self.assertEqual(archive.fetch('https://edition.example'), b'edition')
            for expected in (b'first', b'conflicting'):
                self.assertEqual(archive.fetch('https://a.example', 'x-v: 7', public_bank=True), expected)
            self.assertEqual(archive.fetch_live.call_count, 3)
            measure.write(path / 'requests.json', archive.index)
            replay = measure.SourceArchive(path, False)
            replay.fetch_live = Mock(side_effect=AssertionError('replay made a live request'))
            for expected in (b'first', b'conflicting'):
                self.assertEqual(replay.fetch('https://a.example', 'x-v: 7', public_bank=True), expected)
            with self.assertRaisesRegex(ValueError, 'Missing frozen'):
                replay.fetch('https://a.example', 'x-v: 7', public_bank=True)
            self.assertTrue(replay.missing)
            (path / 'bodies' / measure.digest(b'edition')).write_bytes(b'changed')
            with self.assertRaisesRegex(ValueError, 'SHA-256'):
                replay.fetch('https://edition.example')
            replay.fetch_live.assert_not_called()

    def test_unavailable_bank_is_an_explicit_frozen_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory)
            archive = measure.SourceArchive(path, True)
            archive.fetch_live = Mock(side_effect=ValueError('Unavailable bank'))
            with self.assertRaisesRegex(ValueError, 'Unavailable bank'):
                archive.fetch('https://bank.example')
            measure.write(path / 'requests.json', archive.index)
            with self.assertRaisesRegex(ValueError, 'Unavailable bank'):
                measure.SourceArchive(path, False).fetch('https://bank.example')


class VisibleFinancialEvidence(unittest.TestCase):
    def setUp(self):
        self.report = dict(captureBinding='core_sha256', movements=[],
                           banks=[dict(state='read', section='TD', product='td', counts={'value_present': 1})],
                           retail=[dict(url='retail', rows=[dict(product='td', tier=0, state='payment_frequency_differs')])],
                           checkpoints=[], quotes=[])
        for section in ('Mortgage', 'TD', 'Savings'):
            self.report['checkpoints'].append(dict(step=section + '-tab', section=section, errors=[], rows=[
                dict(state='matched', product='key', tier=0, field='rate', displayedPercent='2.25', coreFraction='0.0225')]))
            self.report['quotes'].append(dict(section=section, state='matched', product='key', tier=0, publishedField='rate',
                                              tapped='Account, Lender, Rate 2.25%, Tier #0', publishedFraction='0.0225'))

    def test_identity_substitution_and_source_state_changes_are_visible(self):
        before = measure.summarize(self.report)
        changed = copy.deepcopy(self.report)
        changed['checkpoints'][0]['rows'][0]['tier'] = 6
        changed['retail'][0]['rows'][0]['state'] = 'retail_rate_differs'
        after = measure.summarize(changed)
        self.assertNotEqual(before['coverage'], after['coverage'])
        self.assertNotEqual(before['display'], after['display'])
        self.assertNotEqual(before['findings'], after['findings'])
        self.assertEqual(len(before['findings']), len(after['findings']))

    def test_selected_quote_and_successful_numeric_movement_are_distinct_display_observations(self):
        before = measure.summarize(self.report)
        changed = copy.deepcopy(self.report)
        changed['quotes'][1]['tapped'] = 'Account, Lender, Rate 2.3%, Tier #0'
        after = measure.summarize(changed)
        self.assertEqual(before['coverage'], after['coverage'])
        self.assertNotEqual(before['display'], after['display'])
        changed['movements'] = [dict(section='Savings', product='key', tier=0, day='2026-12-03',
            basis='selected_tier', metric='rate', dateLabel='today', bps=5, observedBps=5,
            observations=[dict(rate='0.0220'), dict(rate='0.0225')], state='selected_tier_core_delta_matches')]
        one = measure.summarize(changed)
        changed['movements'][0]['bps'] = 6
        self.assertNotEqual(one['display'], measure.summarize(changed)['display'])
        del changed['movements'][0]['observedBps']
        with self.assertRaisesRegex(ValueError, 'delta'):
            measure.summarize(changed)

    def test_missing_native_or_bank_evidence_fails(self):
        for edit in [lambda r: r['checkpoints'][0]['rows'].clear(),
                     lambda r: r['checkpoints'][0]['rows'][0].update(state='ambiguous_identity'),
                     lambda r: r['quotes'][0].update(state='unverified'),
                     lambda r: r['banks'][0].update(counts={'unmatched_scope': 3}),
                     lambda r: r['retail'][0].update(missingProducts=['absent']),
                     lambda r: r.update(captureBinding='date_only')]:
            with self.subTest(edit=edit):
                report = copy.deepcopy(self.report)
                edit(report)
                with self.assertRaises(ValueError):
                    measure.summarize(report)

    def test_only_retained_http_refusal_preserves_every_expected_retail_tier(self):
        from types import SimpleNamespace
        import retail_rates as retail
        products = {(section, 'key'): [dict(provider=section)] for section in ('Mortgage', 'Savings', 'TD')}
        for product in ('TCU001', 'TCU004', 'TCU0028'):
            products['Savings', product] = [dict(provider='Traditional Credit Union', product_id=product)]
        for key in (retail.JUDO_PERSONAL, retail.AMB_INCOME, retail.AMB_INVEST):
            products['TD', key] = [dict(provider=key, term_months=9, interest_payment='monthly', rate='0.0525', rate_index=t)
                                   for t in (3, 6)]
        report = dict(shownDate='2026-12-03', checkpoints=[], quotes=[], sectionCoverage={},
                      banks=[dict(section=section, product=key, state='read') for section, key in products])
        for name, section in measure.CHECKPOINTS.items():
            report['checkpoints'].append(dict(step=name, section=section, rows=[dict(product='key')]))
        for section, name in measure.QUOTES.items():
            report['quotes'].append(dict(section=section, capture='01-' + name))
            report['sectionCoverage'][section] = dict(publishedProducts=sum(s == section for s, _ in products), capturedProducts=1)
        report['retail'] = [
            dict(url=retail.JUDO, productKeys=[retail.JUDO_PERSONAL], error='HTTP 403'),
            dict(url=retail.AMB, productKeys=[retail.AMB_INCOME, retail.AMB_INVEST], rows=[
                dict(product=key, tier=t, state='rate_and_frequency_match')
                for key in [retail.AMB_INCOME, retail.AMB_INVEST] for t in [3, 6]])]
        status = dict(request=dict(url=retail.JUDO), httpStatus=403, sha256='a'*64)
        archive = SimpleNamespace(index={'judo': status})
        measure.validate_coverage(report, products, archive)
        for product in ('TCU001', 'TCU004', 'TCU0028'):
            partial = copy.deepcopy(report)
            partial['banks'] = [b for b in partial['banks'] if b['product'] != product]
            with self.assertRaisesRegex(ValueError, 'bank product denominator'):
                measure.validate_coverage(partial, products, archive)
        inherited = report['retail'][0]['rows']
        self.assertEqual([r['tier'] for r in inherited], [3, 6])
        self.assertTrue(all(r['state'] == 'inherited_http_unverified' and r['bodySha256'] == 'a'*64 for r in inherited))
        for change in [lambda r: r['checkpoints'].pop(), lambda r: r['quotes'].pop(),
                       lambda r: r['banks'].pop(), lambda r: r['retail'][1]['rows'].pop()]:
            changed = copy.deepcopy(report)
            change(changed)
            with self.assertRaises(ValueError):
                measure.validate_coverage(changed, products, archive)
        with self.assertRaisesRegex(ValueError, 'No retained HTTP'):
            measure.validate_coverage(report, products, SimpleNamespace(index={}))

    def test_partial_keyboard_occlusion_and_out_of_view_nodes_do_not_supply_rate_evidence(self):
        node = dict(pkg='com.eyex.australianrates', enabled=True, bounds=[0, 20, 150, 55])
        self.assertTrue(measure.visible_native(node, [200, 200], [0, 56, 200, 200]))
        self.assertFalse(measure.visible_native(node, [200, 200], [0, 54, 200, 200]))
        self.assertFalse(measure.visible_native({**node, 'bounds': [-1, 20, 100, 55]}, [200, 200], None))

    def test_cold_start_movement_requires_a_matching_native_claim_and_exact_selected_source_day(self):
        product = dict(product_key='k', rate_index=5, rate='0.0525')
        core = dict(run_date='2026-12-03', sections={s:{'rates':[product]} for s in ('Mortgage','Savings','TD')})
        card = dict(product='k',tier=5,state='matched',field='rate')
        result = dict(checkpoints=[dict(step='savings',section='Savings',rows=[card])], movements=[])
        missing = measure.movement_denominator(result,core,'f'*64)
        self.assertEqual(missing['sourceState'],'no-published-cold-start-move-index')
        core['exact_rate_moves'] = {'Savings':{'k':{'5':['2026-12-02',0.05,'2026-12-03',0.0525]}}}
        with self.assertRaisesRegex(ValueError, 'Missing, extra'):
            measure.movement_denominator(result,core,'f'*64)
        card['movement'] = dict(bps=25,basis='selected_tier')
        with self.assertRaisesRegex(ValueError,'misdated'):
            measure.movement_denominator(result,core,'f'*64)
        result['movements'] = [dict(section='Savings',product='k',tier=5,basis='selected_tier',metric='rate',day='2026-12-03',bps=25)]
        checked = measure.movement_denominator(result,core,'f'*64)
        self.assertEqual(checked['rows'][0][-1],{'day':'2026-12-03','bps':25.0})

    def test_mortgage_rows_use_displayed_product_provider_tier_and_price(self):
        row = dict(product_key='k', rate_index=5, comparison_rate='0.0525', repayment_type='INTEREST_ONLY')
        index = {('loan, lender', 5): [row]}
        node = ET.Element('node', {'clickable': 'true', 'package': 'com.eyex.australianrates',
                                   'content-desc': 'Loan, Lender, Comparison rate 5.25%, Tier #5'})
        self.assertEqual(cards([node], index)[0]['repayment'], 'INTEREST_ONLY')
        node.set('content-desc', 'Loan, Lender, Comparison rate 5.26%, Tier #5')
        with self.assertRaisesRegex(ValueError, 'price'):
            cards([node], index)
        node.set('content-desc', 'Loan, Lender, Comparison rate 5.25%, Tier #6')
        with self.assertRaisesRegex(ValueError, 'identity'):
            cards([node], index)


if __name__ == '__main__':
    unittest.main()
