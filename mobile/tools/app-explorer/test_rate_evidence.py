import gzip
import hashlib
import io
import importlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import zipfile
from copy import deepcopy
from unittest.mock import Mock, patch
from urllib.parse import unquote

from cdr_rate_terms import published_term
from rate_evidence import checkpoint, normal, edition_product_sources
from cdr_rate_terms import payment_agrees, payment_state
from rate_sources import (DELIVERY, bank_receipt, edition, fetch, financial_brands, matching_rates, number,
                          registered_product_index, single_product_term_months)
from retail_rates import AMB, AMB_INCOME, compare_page, corroborate_payment_conflicts
from tcu_disclosures import DOCUMENTS, compare_tier, current_disclosures

# Exact native nodes, publication row and retail table cells from 28 November.
DATA = json.loads((Path(__file__).parent / 'testdata' / 'amb-income-plus-20261128.json').read_text())
ROW = DATA['sourceRow']


class PublishedDetails(unittest.TestCase):
    day = '2026-12-16'
    tag = 'app-payload-2026-12-16-r000001'
    name = 'details-2026-12-16-6de4550d04be.json.gz'

    def test_only_immutable_delivery_details_get_the_larger_download_budget(self):
        url = DELIVERY + self.tag + '/' + self.name
        response = subprocess.CompletedProcess([], 0, b'ok', b'http_status=200')
        for target, mib in [(url, 12), (url.replace('details-', 'core-'), 8),
                            (url.replace(self.tag, 'app-payload-latest'), 8),
                            (url.replace(DELIVERY, 'https://example.org/'), 8),
                            (url.replace('details-2026-12-16', 'details-2026-12-15'), 8)]:
            with self.subTest(target=target), patch('rate_sources.subprocess.run', return_value=response) as run:
                self.assertEqual(fetch(target), b'ok')
                args = run.call_args.args[0]
                self.assertEqual(int(args[args.index('--max-filesize') + 1]), mib * 1024 * 1024)

    def test_details_retain_manifest_digest_size_and_inflation_checks(self):
        prefix = f'https://github.com/yanniedog/AR-local/releases/download/{self.tag}/'
        data = json.dumps(dict(run_date=self.day, products={})).encode()
        compressed = gzip.compress(data)
        digest = hashlib.sha256(compressed).hexdigest()

        def read(size=len(compressed), sha=digest, limit=len(data)):
            asset = dict(name=self.name, url=prefix + self.name, bytes=size, sha256=sha)
            manifest = json.dumps(dict(tag=self.tag, run_date=self.day, files=dict(details=asset))).encode()
            head = dict(revision=1, manifest_url=prefix + 'manifest.json', manifest_sha256=hashlib.sha256(manifest).hexdigest())
            with patch('rate_sources.fetch', side_effect=[manifest, compressed]), \
                    patch('rate_sources.DETAILS_MAX_INFLATED_BYTES', limit):
                return edition({'revision_heads': {self.day: head}}, self.day, 'details')

        self.assertEqual(read(), (json.loads(data), dict(tag=self.tag, url=prefix + self.name, sha256=digest)))
        with self.assertRaisesRegex(ValueError, 'SHA-256'):
            read(sha='0' * 64)
        for change in [dict(size=len(compressed) - 1), dict(size=12 * 1024 * 1024 + 1), dict(limit=len(data) - 1)]:
            with self.subTest(change=change), self.assertRaisesRegex(ValueError, 'Invalid details size'):
                read(**change)


class RegisteredProducts(unittest.TestCase):
    def test_ambiguous_td_label_requires_an_exact_native_save_control(self):
        from rate_evidence import catalog, checkpoint
        name = 'Term Deposit, People First and Heritage Bank'
        label = name + ', Rate 5.85%, 1 yr · $1k+ · Unknown, Tier #12, Observed: 17 Dec 2026 · Partial, Freshness · Unknown'
        product = '8f46d7ad-ed48-49a5-a13f-783d3f1102a5'
        other = '78e74a3d-0266-49ea-9aa7-cb406845da8d'
        provider = 'People First and Heritage Bank'

        def deposit(pid, cadence, lower=None):
            return dict(product_name='Term Deposit', provider=provider, product_id=pid, rate_index=12,
                        product_key=f'{provider}|{pid}|TERM_DEPOSITS|Term Deposit', term='P1Y',
                        interest_payment=cadence, rate='0.0585', balance_min=lower)

        offer = deposit(product, 'unknown', '1000')
        sibling = deposit(other, 'annually')
        node = dict(pkg='com.eyex.australianrates', enabled=True, selected=False, clickable=True)
        tab = dict(node, selected=True, desc='Term deposits', bounds=[0, 200, 100, 250])
        card = dict(node, id='rate-card-TD', desc=label, bounds=[184, 705, 584, 832])
        save = dict(node, id='rate-save:People%20First%20and%20Heritage%20Bank%7C' + product +
                    '%7CTERM_DEPOSITS%7CTerm%20Deposit:12', bounds=[592, 721, 688, 817],
                    desc=f'Save, {name}, Rate 5.85%, Rate index 12, Product ID {product}')

        def read(*nodes, bound=True, rows=None):
            sections = {s: {'rates': []} for s in ('Mortgage', 'Savings', 'TD')}
            sections['TD']['rates'] = rows or [sibling, offer]
            index, _ = catalog({'sections': sections})
            return checkpoint(dict(nodes=[tab, *nodes], size=[720, 1600]),
                              dict(name='open term deposits', slug='td'), 'TD', 'Term deposits', index, bound)['rows'][0]

        for action in ('Save', 'Remove'):
            checked = read(card, dict(save, desc=save['desc'].replace('Save, ', action + ', ')))
            self.assertEqual((checked['product'], checked['state']), (offer['product_key'], 'matched'))
        self.assertEqual(read(dict(card, desc=label.replace('5.85%', '5.07%')), save)['state'], 'rate_differs')
        self.assertEqual(read(card, save, bound=False)['state'], 'ambiguous_identity')
        self.assertEqual(read(card, save, rows=[offer, dict(offer)])['state'], 'ambiguous_identity')
        for controls in ([], [save, save], [dict(save, id=save['id'] + '0')], [dict(save, enabled=False)],
                         [dict(save, bounds=[592, 865, 688, 961])], [dict(save, desc=save['desc'].replace(product, other))]):
            with self.subTest(controls=controls):
                self.assertEqual(read(card, *controls)['state'], 'ambiguous_identity')

    def test_real_bank_of_sydney_multi_band_gbp_terms(self):
        from rate_sources import missing_whole_balance_bands
        sample = json.loads((Path(__file__).parent / 'testdata' / '48959380715-gbp-bands.json').read_text())
        gaps = missing_whole_balance_bands(sample['rows'], sample['entries'])
        self.assertEqual([(g['sourceRate'], g['term'], g['balanceMin'], g['balanceMax']) for g in gaps], [
            (1, 'P2M', '5000', '49999'), (4, 'P12M', '5000', '49999'),
            (6, 'P3M', '50000', '99999'), (9, 'P6M', '50000', '99999'),
            (11, 'P1M', '50000', '99999'),
        ])
        self.assertTrue(all(g['sourceBand'] == 2 for g in gaps))
        self.assertEqual(len(missing_whole_balance_bands([], sample['entries'])), 10)
        published = sample['rows'][0]
        self.assertEqual([index for index, _ in matching_rates('TD', published, sample['entries'], payment=False)], [0])
        unpublished = dict(published, balance_min='5000', balance_max='49999')
        self.assertEqual([index for index, _ in matching_rates('TD', unpublished, sample['entries'], payment=False)], [0])
        self.assertEqual(matching_rates('TD', dict(published, balance_min='1', balance_max='2'), sample['entries'],
                                        payment=False), [])
        open_ended = dict(published, balance_min='250000', balance_max=None)
        open_entry = {'depositRateType': 'FIXED', 'additionalValue': published['term'],
                      'tiers': [{'unitOfMeasure': 'DOLLAR', 'minimumValue': '250000'}]}
        self.assertEqual(matching_rates('TD', open_ended, [open_entry], payment=False), [(0, open_entry)])
        sibling = {'depositRateType': 'FIXED', 'additionalValue': published['term'], 'tiers': [
            {'unitOfMeasure': 'DOLLAR', 'minimumValue': 'n/a', 'maximumValue': '1'},
            {'unitOfMeasure': 'DOLLAR', 'minimumValue': published['balance_min'],
             'maximumValue': published['balance_max']}]}
        self.assertEqual(matching_rates('TD', published, [sibling], payment=False), [(0, sibling)])
        foreign = {'depositRateType': 'FIXED', 'additionalValue': published['term'], 'currency': 'AUD', 'tiers': [
            {'unitOfMeasure': 'DOLLAR', 'minimumValue': published['balance_min'],
             'maximumValue': published['balance_max'], 'currency': 'USD'}]}
        self.assertEqual(matching_rates('TD', dict(published, currency='AUD'), [foreign], payment=False), [])

    def test_expanded_sibling_band_pins_to_the_original_cdr_occurrence(self):
        row = {'provider': 'Bank of Sydney', 'product_key': 'k', 'product_id': 'usd_term_deposit',
               'category': 'TERM_DEPOSITS', 'rate_type': 'FIXED', 'term': 'P2M', 'rate': '0.0002',
               'interest_payment': 'at_maturity', 'balance_min': '5000', 'balance_max': '49999',
               'rate_index': 3, 'source_rate_index': 2}
        band = [{'unitOfMeasure': 'DOLLAR', 'minimumValue': '50000', 'maximumValue': '99999'},
                {'unitOfMeasure': 'DOLLAR', 'minimumValue': '5000', 'maximumValue': '49999'}]
        entries = [
            {'depositRateType': 'FIXED', 'additionalValue': 'P2M', 'applicationType': 'MATURITY',
             'rate': '0.0002', 'tiers': band},
            {'depositRateType': 'FIXED', 'additionalValue': 'P2M', 'applicationType': 'MATURITY',
             'rate': '0.0009', 'tiers': band},
        ]
        body = json.dumps({'data': {'productId': 'usd_term_deposit', 'productCategory': 'TERM_DEPOSITS',
                                    'depositRates': entries}}).encode()
        digest = hashlib.sha256(body).hexdigest()
        brands = {'bank of sydney': [{'productBaseUri': 'https://bank.example'}]}
        with patch('rate_sources.fetch', return_value=body):
            pinned = bank_receipt(('TD', [row]), brands, digest, bound_tiers={('deposit', 2)})
            published_index = bank_receipt(('TD', [row]), brands, digest, bound_tiers={('deposit', 3)})
        self.assertEqual(pinned['counts'], {'value_absent': 1})
        self.assertEqual(published_index['counts'], {'value_present': 1})


    def test_equal_reported_update_times_do_not_identify_the_source_response(self):
        catalogue = importlib.import_module('deposit-catalogue')
        row = dict(product_id='SAVE_ACCOUNT', product_key='First Option|SAVE_ACCOUNT', provider='First Option',
                   product_name='Save Account', last_updated='2026-12-02T14:46:53.000+11:00', rate_index=2,
                   rate_type='VARIABLE', rate='0.056', balance_min='2000.01', balance_max='250000')
        core = {'run_date': '2026-12-03', 'sections': {'Savings': {'rates': [row]}, 'TD': {'rates': []}}}
        product = {'productId': 'SAVE_ACCOUNT', 'lastUpdated': row['last_updated'], 'depositRates': [
            {'depositRateType': 'VARIABLE', 'rate': '0.0075'},
            {'depositRateType': 'VARIABLE', 'rate': '0.038', 'tiers': [{'unitOfMeasure':'DOLLAR',
              'minimumValue':'2000.01', 'maximumValue':'2000000.00'}]}]}
        wire = json.dumps({'data': product}).encode()
        digest = hashlib.sha256(wire).hexdigest()
        with patch.object(catalogue, 'product_url', return_value='https://example.org/SAVE_ACCOUNT'):
            for source, expected in [(None,'unverified'), ('f'*64,'different'), (digest,'same')]:
                details = {row['product_key']: {'rateConditions': {
                    'schemaVersion': 1, 'entries':[{}], 'sourceSha256': source}}}
                report = catalogue.report(core, [], lambda url: wire, details)
                observed = report['observations'][0]
                offer = observed['matchedDisplayedOffer']
                with self.subTest(expected=expected):
                    self.assertEqual((offer['revision'], offer['reportedUpdateTime']), (expected,'same'))
                    self.assertEqual(offer['bankResponseSha256'],digest)
                    self.assertEqual((report['status'], report['differences'], observed['rate']), ('FAIL',1,'differs'))
                    self.assertEqual(report['unconfirmedSourceRevisionRows'], int(expected != 'same'))

    def test_catalogue_cadences_on_same_timestamp_occurrence(self):
        compare = importlib.import_module('deposit-catalogue').compare
        row = {'product_id': 'td', 'rate_index': 1, 'last_updated': '2026-12-03'}
        def observe(term, payment, application_type, frequency, app_term=None):
            source = {'depositRateType': 'FIXED', 'additionalValue': term, 'applicationType': application_type,
                      'applicationFrequency': frequency}
            bank = {'productId': 'td', 'lastUpdated': row['last_updated'], 'depositRates': [source]}
            return compare({**row, 'term': app_term or term, 'interest_payment': payment}, bank, 'TD')
        for args, verdict, meaning in [
                (('P12M', 'at_maturity', 'PERIODIC', 'P1Y'), 'matches', 'value_present'),
                (('P7M', 'annually', 'PERIODIC', 'P6M'), 'differs', 'payment_frequency_differs'),
                (('P1Y', 'at_maturity', 'MATURITY', 'P1M'), 'unverified', 'source_payment_conflict'),
                (('P1M', 'at_maturity', 'PERIODIC', 'P4W'), 'unverified', 'source_payment_unverified'),
                (('P12M', 'at_maturity', 'PERIODIC', 'P1Y', 'P13M'), 'unverified', 'source_payment_unverified')]:
            with self.subTest(args=args):
                result = observe(*args)
                self.assertEqual((result['payment'], result['paymentState']), (verdict, meaning))
                self.assertEqual((result['cdrApplicationType'], result['cdrApplicationFrequency']), args[2:4])

    def test_periodic_exact_term_and_zero_padded_frequency(self):
        # Actual 8 Dec Australian Mutual and Unity Bank term-deposit periods.
        period = {"applicationType": "PERIODIC", "applicationFrequency": "P119D", "additionalValue": "P119D"}
        self.assertEqual(payment_state(period, "at_maturity", "P119D"), "value_present")
        self.assertEqual(payment_state({**period, "applicationFrequency": "P118D"}, "at_maturity", "P119D"),
                         "source_payment_unverified")
        self.assertEqual(payment_state({**period, "applicationFrequency": "P01M"}, "monthly", "P119D"), "value_present")
        self.assertEqual(payment_state(period, "unknown", "P119D"), "source_payment_unverified")
        compound = {**period, "applicationFrequency": "P18M", "additionalValue": "P1Y6M"}
        self.assertEqual(payment_state(compound, "at_maturity", "P1Y6M"), "value_present")
        self.assertEqual(payment_state({**compound, "applicationFrequency": "P1Y12M"}, "at_maturity", "P1Y6M"),
                         "source_payment_unverified")

    def test_term_payment_cannot_borrow_another_balance_or_currency(self):
        from rate_sources import matching_rates
        row = {"rate_type": "FIXED", "term": "P48M", "balance_min": "100000", "balance_max": "499999"}
        rate = {"depositRateType": "FIXED", "additionalValue": "P48M", "applicationType": "MATURITY",
                "applicationFrequency": "P12M", "tiers": [
                    {"unitOfMeasure": "DOLLAR", "minimumValue": "100000.00", "maximumValue": "499999.00"}]}
        self.assertEqual(matching_rates("TD", row, [rate], payment=False), [(0, rate)])
        empty = {**row, "balance_min": "", "balance_max": None}
        no_tier = {**rate, "tiers": []}
        self.assertEqual(matching_rates("TD", empty, [no_tier], payment=False), [(0, no_tier)])
        self.assertEqual(matching_rates("TD", {**row, "balance_min": "10000"}, [rate], payment=False), [])
        usd = {**row, "currency": "USD"}
        self.assertEqual(matching_rates("TD", usd, [rate], payment=False), [(0, rate)])
        for currency in ("AUD", "", None, ["USD"]):
            self.assertEqual(matching_rates("TD", usd, [{**rate, "currency": currency}], payment=False), [])
        duration = {"unitOfMeasure": "MONTH", "minimumValue": "48", "maximumValue": "48"}
        mixed = {**rate, "tiers": [duration, *rate["tiers"]]}
        self.assertEqual(matching_rates("TD", row, [mixed], payment=False), [(0, mixed)])
        wrong = {**rate, "tiers": [*rate["tiers"], {**duration, "maximumValue": "12"}]}
        self.assertEqual(matching_rates("TD", row, [wrong], payment=False), [])
        for tiers in (None, {}, [None], [1], [[]], [rate["tiers"][0], None], [{}]):
            self.assertEqual(matching_rates("TD", row, [{**rate, "tiers": tiers}], payment=False), [])
        self.assertEqual(matching_rates("TD", {**empty, "balance_min": " "}, [no_tier], payment=False),
                         [(0, no_tier)])
        self.assertEqual(matching_rates("TD", {**empty, "balance_min": "0"}, [no_tier], payment=False), [])

    def test_equal_price_nonmatching_payments_and_unspecified_currency(self):
        row = {"provider": "Bank", "product_key": "k", "product_id": "p", "category": "TERM_DEPOSITS",
               "rate_type": "FIXED", "term": "P48M", "rate": "0.033", "rate_index": 1, "interest_payment": "monthly"}
        rates = [{"depositRateType": "FIXED", "additionalValue": "P48M", "rate": "0.033",
                  "applicationType": "PERIODIC", "applicationFrequency": f} for f in ("P3M", "P12M")]
        def check(item, entries):
            body = json.dumps({"data": {"productId": "p", "productCategory": "TERM_DEPOSITS",
                                        "depositRates": entries}}).encode()
            with patch("rate_sources.fetch", return_value=body):
                return bank_receipt(("TD", [item]), {"bank": [{"productBaseUri": "https://bank.example"}]})
        receipt = check(row, rates)
        self.assertEqual(receipt["counts"], {"source_payment_unverified": 1})
        self.assertEqual(receipt["differences"][0]["paymentReason"], "same_price_candidates_disagree")
        missing = check({**row, "currency": "USD"}, rates)
        self.assertEqual(missing["counts"], {"unmatched_scope": 1})
        self.assertEqual(missing["currencyUnverified"][0]["matchingPriceOrdinals"], [1, 2])
        self.assertEqual(check(row, [{**rates[0], "tiers": [None]}])["counts"], {"unmatched_scope": 1})
        self.assertEqual(check(row, [None])["state"], "bank_response_unavailable")

    def test_daily_movements_reject_gaps_duplicate_tiers_and_borrowed_terms(self):
        import rate_evidence as audit
        old = {"product_key": "k", "rate": "0.033", "term": "P48M", "rate_index": 1}
        new = {**old, "rate": "0.034", "last_updated": "2026-12-16", "rate_index": 2}
        movement = {"basis": "selected_tier", "bps": 10, "dateLabel": "16 Dec 2026"}
        def verify(before, after, prior="2026-12-15", basis="selected_tier", latest=None):
            claim = {"section": "TD", "step": "s", "rows": [{"product": "k", "tier": 2, "field": "rate",
                      "movement": {**movement, "basis": basis}}]}
            def read(index, day):
                return {"sections": {s: {"rates": (before if day == prior else after) if s == "TD" else []}
                                     for s in audit.SECTIONS}}, {}
            with patch.object(audit, "edition", side_effect=read) as download:
                result, = audit.movement_receipts([claim], {"dates": [prior, "2026-12-16"]},
                                                  {}, {("TD", "k"): after if latest is None else latest})
                if prior != "2026-12-15":
                    download.assert_not_called()
                return result
        self.assertEqual(verify([old], [new])["state"], "selected_tier_core_delta_matches")
        self.assertEqual(verify([old], [new], basis="product_best")["state"], "product_best_delta_matches")
        for basis in ("product_best", "selected_tier"):
            gap = verify([old], [new], "2026-12-14", basis=basis)
            self.assertEqual(gap["reason"], "missing_previous_calendar_day")
            self.assertNotIn("observedBps", gap)
        self.assertEqual(verify([old], [new], latest=[new, {**new, "rate_index": 3}])["state"], "history_unavailable")
        for before in ([old, {**old, "rate_index": 3, "rate": "0.030"}], [old, {**old, "term": "P6M"}]):
            for basis in ("selected_tier", "product_best"):
                result = verify(before, [new], basis=basis)
                self.assertEqual(result["state"], "history_unavailable")
                self.assertNotIn("observedBps", result)
        for basis in ("selected_tier", "product_best"):
            self.assertNotIn("observedBps", verify([{**old, "term": "P6M"}], [new], basis=basis))

    def test_same_price_cadences_require_unambiguous_source_evidence(self):
        row = {"provider": "Bank", "product_key": "k", "product_id": "p", "category": "TERM_DEPOSITS",
               "rate_type": "FIXED", "term": "P48M", "rate": "0.033", "rate_index": 1, "interest_payment": "monthly"}
        base = {"depositRateType": "FIXED", "additionalValue": "P48M", "rate": "0.033", "applicationType": "PERIODIC"}
        rates = [{**base, "applicationFrequency": frequency} for frequency in ("P1M", "P12M")]
        body = json.dumps({"data": {"productId": "p", "productCategory": "TERM_DEPOSITS", "depositRates": rates}}).encode()
        with patch("rate_sources.fetch", return_value=body):
            receipt = bank_receipt(("TD", [row]), {"bank": [{"productBaseUri": "https://bank.example"}]})
        self.assertEqual(receipt["counts"], {"source_payment_unverified": 1})
        self.assertEqual(receipt["differences"][0]["paymentReason"], "same_price_candidates_disagree")
        short = {**row, "term": "P6M", "interest_payment": "at_maturity"}
        rates = [{**base, "additionalValue": short["term"], "applicationFrequency": f} for f in ("P6M", "P12M")]
        body = json.dumps({"data": {"productId": "p", "productCategory": "TERM_DEPOSITS", "depositRates": rates}}).encode()
        with patch("rate_sources.fetch", return_value=body):
            receipt = bank_receipt(("TD", [short]), {"bank": [{"productBaseUri": "https://bank.example"}]})
        self.assertEqual(receipt["differences"][0]["paymentReason"], "same_price_candidates_disagree")

    def test_tcu_penalty_notice_is_unpriced_but_a_zero_offer_still_counts(self):
        import importlib
        inventory = importlib.import_module("deposit-inventory")
        fixture = json.loads((Path(__file__).parent / "testdata" / "cdr-product-term-excerpts-20261202.json").read_text())
        product = {**next(case["bank"] for case in fixture["products"] if case["bank"]["productId"] == "TCU0030"),
                   "brand": "TCU"}
        row = {"id": product["productId"], "category": product["productCategory"]}
        def inspect(body):
            return inventory.inspect_missing(row, "https://prd.tcu.com.au", lambda url: {"data": body})
        self.assertEqual(inspect(product)["state"], "no published figure")
        self.assertEqual(inspect({**product, "brand": "other"})["state"], "priced product absent")
        with_offer = {**product, "depositRates": product["depositRates"] + [{"depositRateType": "FIXED", "rate": "0"}]}
        self.assertEqual(inspect(with_offer)["figures"], ["0"])

    def test_product_body_must_uniquely_resolve_every_registered_candidate(self):
        records = json.loads((Path(__file__).parent / 'testdata' / 'cdr-register-financial-excerpt-20261129.json').read_text())
        brands = financial_brands(records)
        row = {'product_key': 'Mortgage Ezy|Standard_Home_Loan|RESIDENTIAL_MORTGAGES|Standard Home Loan',
               'product_id': 'Standard_Home_Loan', 'provider': 'Mortgage Ezy', 'category': 'RESIDENTIAL_MORTGAGES',
               'rate_type': 'VARIABLE', 'rate': '0.06'}
        job = ('Mortgage', [row])
        body = json.dumps({'data': {'productId': row['product_id'], 'productCategory': row['category'],
                           'lendingRates': [{'lendingRateType': 'VARIABLE', 'rate': '0.06'}]}}).encode()
        digest = hashlib.sha256(body).hexdigest()
        for bodies, state in [
                ([None, body, None], 'read'), ([body, body], 'register_brand_unresolved'),
                ([None, None, None], 'register_brand_unresolved'), ([body + b' '], 'register_brand_unresolved'),
                ([body, ValueError('HTTP 503')], 'bank_response_unavailable')]:
            with self.subTest(state=state, bodies=bodies), patch('rate_sources.fetch', side_effect=bodies) as request:
                receipt = bank_receipt(job, brands, digest, 'a' * 64)
                self.assertEqual(receipt['state'], state)
                for call in request.call_args_list:
                    self.assertTrue(call.kwargs['public_bank'] and call.kwargs['product_probe'])
                if state == 'read':
                    self.assertEqual(receipt['counts'], {'value_present': 1})
                    self.assertEqual(receipt['sourceSha256'], digest)
                    self.assertEqual(receipt['detailsSha256'], 'a' * 64)
                    self.assertEqual(len(receipt['otherCandidate404s']), 2)
        with patch('rate_sources.fetch', side_effect=[None, body, None]):
            wrong = ('Mortgage', [{**row, 'category': 'OTHER'}])
            self.assertEqual(bank_receipt(wrong, brands, digest, 'a' * 64)['state'], 'product_identity_unresolved')
        with patch('rate_sources.fetch') as request:
            for holders, expected in [(brands['mortgage ezy'], None), (brands['mortgage ezy'], 'invalid digest'),
                                      (brands['mortgage ezy'][:2] * 2, digest), ([{}] * 2, digest),
                                      (brands['mortgage ezy'][:1] * 2, digest)]:
                self.assertEqual(bank_receipt(job, {'mortgage ezy': holders}, expected)['state'], 'register_brand_unresolved')
            request.assert_not_called()

    def test_immutable_details_digest_is_specific_to_product_and_edition(self):
        jobs = [('Mortgage', [{'provider': 'Mortgage Ezy', 'product_key': 'exact'}])]
        conditions = {'schemaVersion': 1, 'entries': [{}], 'sourceSha256': '1' * 64}
        details = {'schema_version': 1, 'products': {'other': {'rateConditions': conditions}}}
        with patch('rate_evidence.edition', return_value=(details, {'sha256': 'a' * 64})) as release:
            self.assertEqual(edition_product_sources({}, '2026-12-02', jobs)[0], {})
            details['products']['exact'] = {'rateConditions': conditions}
            self.assertEqual(edition_product_sources({}, '2026-12-02', jobs), ({'exact': {'sha256': '1' * 64, 'boundTiers': set()}}, 'a' * 64))
            release.assert_called_with({}, '2026-12-02', 'details')
            conditions['schemaVersion'] = 2
            self.assertEqual(edition_product_sources({}, '2026-12-02', jobs)[0], {})
        with patch('rate_evidence.edition', side_effect=ValueError('SHA mismatch')):
            self.assertEqual(edition_product_sources({}, '2026-12-02', jobs), ({}, None))

    def test_exact_source_tier_pointer_prevents_cross_tier_unit_contamination(self):
        rows = [{'provider': 'Zeus', 'product_key': 'k', 'product_id': 'p', 'category': 'RESIDENTIAL_MORTGAGES',
                 'rate_type': 'FIXED', 'term': 'P5Y', 'rate': price, 'comparison_rate': comp, 'rate_index': i}
                for i, (price, comp) in enumerate([('0.0788', '0.0752'), ('0.0783', '0.0747')], 1)]
        entries = [{'lendingRateType': 'FIXED', 'additionalValue': 'P5Y', 'rate': row['rate'], 'comparisonRate': comp}
                   for row, comp in zip(rows, ['7.52', '0.0747'])]
        body = json.dumps({'data': {'productId': 'p', 'productCategory': 'RESIDENTIAL_MORTGAGES', 'lendingRates': entries}}).encode()
        digest = hashlib.sha256(body).hexdigest()
        conditions = {'schemaVersion': 1, 'sourceSha256': digest,
                      'entries': [{'rateIndex': i, 'rateFamily': 'lending', 'rateSourcePointer': f'/data/lendingRates/{i - 1}'}
                                  for i in (1, 2)]}
        details = {'schema_version': 1, 'products': {'k': {'rateConditions': conditions}}}
        jobs = [('Mortgage', rows)]
        with patch('rate_evidence.edition', return_value=(details, {'sha256': 'a' * 64})), patch('rate_sources.fetch', return_value=body):
            def check(sha):
                sources, _ = edition_product_sources({}, '2026-12-03', jobs)
                return bank_receipt(jobs[0], {'zeus': [{'productBaseUri': 'https://bank.example'}]},
                                    sha, bound_tiers=sources['k']['boundTiers'])['counts']
            self.assertEqual(check(digest), {'source_unit_unverified': 1, 'value_present': 1})
            self.assertEqual(check('b' * 64), {'source_unit_unverified': 2})
            conditions['entries'].append({'rateIndex': 2, 'rateFamily': 'lending', 'rateSourcePointer': '/data/lendingRates/0'})
            self.assertEqual(check(digest), {'source_unit_unverified': 2})

    def test_complete_tier_observations_share_scopes_without_merging_rows(self):
        row = {'provider':'Bank', 'product_key':'k', 'product_id':'p', 'category':'TERM_DEPOSITS',
               'rate_type':'FIXED', 'term':'P1Y', 'rate':'0.04', 'interest_payment':'monthly'}
        entry = {'depositRateType':'FIXED', 'additionalValue':'P1Y', 'applicationType':'PERIODIC',
                 'applicationFrequency':'P1M', 'rate':'0.04'}
        entries = [entry, {**entry, 'rate':'0.05'}, entry]
        body = json.dumps({'data':{'productId':'p', 'productCategory':'TERM_DEPOSITS', 'depositRates':entries}}).encode()
        rows = [{**row, 'rate_index':2}, {**row, 'rate_index':4, 'rate':'0.09'}]
        brands = {'bank':[{'productBaseUri':'https://bank.example'}]}
        with patch('rate_sources.fetch', return_value=body):
            receipt = bank_receipt(('TD', rows), brands)
        first, second = receipt['tierObservations']
        sets = receipt['sourceTierRanges']
        self.assertEqual((first['tier'], first['cdrState']), (2, 'value_present'))
        self.assertEqual((second['tier'], second['cdrState']), (4, 'value_absent'))
        self.assertEqual(first['scope'], second['scope'])
        self.assertEqual(sets[first['scope']], [[1, 3]])
        self.assertEqual(sets[first['samePrice']], [[1, 1], [3, 3]])
        self.assertEqual(sets[second['samePrice']], [])
        self.assertEqual(receipt['bankResponseSha256'], hashlib.sha256(body).hexdigest())

    def test_regular_holder_receipt_preserves_live_and_published_identity(self):
        row = {'provider': 'Bank', 'product_key': 'k', 'product_id': 'p', 'category': 'TERM_DEPOSITS',
               'rate_type': 'FIXED', 'term': 'P1Y', 'rate': '0.04', 'interest_payment': 'monthly'}
        product = {'productId': 'p', 'productCategory': 'TERM_DEPOSITS', 'depositRates': [
            {'depositRateType': 'FIXED', 'additionalValue': 'P1Y', 'rate': '0.05'}]}
        body = json.dumps({'data': product}).encode()
        digest = hashlib.sha256(body).hexdigest()
        for recorded, relation in [(digest, 'same_bytes'), ('b' * 64, 'different_bytes'),
                                   (None, 'published_digest_unavailable')]:
            with patch('rate_sources.fetch', return_value=body):
                receipt = bank_receipt(('TD', [row]), {'bank': [{'productBaseUri': 'https://bank.example'}]}, recorded, 'c' * 64)
                self.assertEqual(receipt['bankResponseSha256'], digest)
                self.assertEqual(receipt.get('publishedSourceSha256'), recorded)
                self.assertEqual(receipt['sourceComparison'], relation)
                self.assertEqual(receipt['counts'], {'value_absent': 1})

    def test_conflicting_cdr_fields_and_explicit_bank_cadence_choice(self):
        conflict = {'applicationType': 'MATURITY', 'applicationFrequency': 'P1M', 'additionalValue': 'P9M'}
        for payment in ('monthly', 'at_maturity'):
            self.assertEqual(payment_state(conflict, payment, 'P9M'), 'source_payment_conflict')
        self.assertEqual(payment_state(conflict, 'monthly', 'P1M'), 'value_present')
        choice = {'applicationType': 'PERIODIC', 'applicationFrequency': 'P14D',
                  'additionalInfo': 'Interest Paid - Fortnightly or monthly as nominated and balance on maturity'}
        self.assertEqual(payment_state(choice, 'fortnightly_or_monthly', 'P365D'), 'value_present')
        self.assertEqual(payment_state({**choice, 'additionalInfo': ''}, 'fortnightly_or_monthly', 'P365D'), 'payment_frequency_differs')
        self.assertEqual(payment_state({}, 'monthly', 'P9M'), 'source_payment_unverified')

    def test_only_confirmed_http_404_counts_as_product_absence(self):
        for rc, status, expected in [(0, 200, b'body'), (22, 404, None), (0, 302, ValueError),
                                     (0, 204, ValueError), (22, 403, ValueError), (28, 404, ValueError)]:
            response = subprocess.CompletedProcess([], rc, b'body', f'curl diagnostics\nhttp_status={status}'.encode())
            with self.subTest(rc=rc, status=status), patch('rate_sources.subprocess.run', return_value=response):
                if expected is ValueError:
                    with self.assertRaises(ValueError):
                        fetch('https://example.com/', product_probe=True)
                else:
                    self.assertEqual(fetch('https://example.com/', product_probe=True), expected)

    def test_retries_transient_delivery_http_statuses(self):
        responses = [
            subprocess.CompletedProcess([], 22, b'', b'curl: (22) The requested URL returned error: 502\nhttp_status=502'),
            subprocess.CompletedProcess([], 22, b'', b'curl: (22) The requested URL returned error: 503\nhttp_status=503'),
            subprocess.CompletedProcess([], 0, b'{"ok":true}', b'http_status=200'),
        ]
        with patch('rate_sources.subprocess.run', side_effect=responses) as run, \
                patch('rate_sources.time.sleep') as slept:
            self.assertEqual(fetch('https://example.com/dates-index.json'), b'{"ok":true}')
        self.assertEqual(run.call_count, 3)
        self.assertEqual([call.args[0] for call in slept.call_args_list], [0.5, 1.0])

    def test_transient_http_retries_are_bounded(self):
        response = subprocess.CompletedProcess(
            [], 22, b'', b'curl: (22) The requested URL returned error: 429\nhttp_status=429')
        with patch('rate_sources.subprocess.run', return_value=response) as run, \
                patch('rate_sources.time.sleep') as slept:
            with self.assertRaises(ValueError) as raised:
                fetch('https://example.com/dates-index.json')
        self.assertIn('429', str(raised.exception))
        self.assertEqual(run.call_count, 3)
        self.assertEqual(slept.call_count, 2)

    def test_product_scoped_maturity_and_unproven_scopes(self):
        fixture = json.loads((Path(__file__).parent / 'testdata' / 'cdr-product-term-excerpts-20261202.json').read_text())
        expected = {
            'ab31d327-63fe-4a34-a6cc-56513d79736d': {'value_present': 1},
            '811658cb-c242-4a9b-97a4-b525ba39ee78': {'unmatched_scope': 5},
            'TCU0030': {'unmatched_scope': 1},
            'TCU001': {'source_unit_unverified': 2},
        }
        for case in fixture['products']:
            bank, rows = case['bank'], case['rows']
            brands = {normal(rows[0]['provider']): [{'productBaseUri': case['url'].rsplit('/', 1)[0]}]}
            with self.subTest(product=bank['productId']), patch('rate_sources.fetch', return_value=json.dumps({'data': bank}).encode()):
                receipt = bank_receipt((case['section'], rows), brands)
                self.assertEqual(receipt['counts'], expected[bank['productId']])
                if bank['productId'] == 'ab31d327-63fe-4a34-a6cc-56513d79736d':
                    self.assertEqual(receipt['productTermEvidence']['months'], 5)
                    source = bank['depositRates']
                    for other in ({**bank, 'description': 'Term deposit maturing in 6 months'},
                                  {**bank, 'description': 'Term deposit maturing in 5 months or 12 months'}):
                        self.assertIsNone(single_product_term_months(other, rows, source))
                    self.assertIsNone(single_product_term_months(bank, [{**rows[0], 'term_months': '6'}], source))
                    self.assertIsNone(single_product_term_months(bank, rows, source * 2))
                    self.assertIsNone(single_product_term_months(bank, rows, [{**source[0], 'additionalValue': 'P6M'}]))
                    wrong_payment = bank_receipt(('TD', [{**rows[0], 'interest_payment': 'monthly'}]), brands)
                    self.assertEqual(wrong_payment['counts'], {'payment_frequency_differs': 1})
                    wrong_value = bank_receipt(('TD', [{**rows[0], 'rate': '0.01'}]), brands)
                    self.assertEqual(wrong_value['counts'], {'value_absent': 1})
                else:
                    self.assertNotIn('productTermEvidence', receipt)

    def test_financial_register_identities(self):
        records = json.loads((Path(__file__).parent / 'testdata' / 'cdr-register-financial-excerpt-20261129.json').read_text())
        brands = financial_brands(records)
        self.assertEqual(len(brands['360 mms']), 1)
        self.assertEqual(len(brands['bnk bank (goldfields money_bchl)']), 1)
        self.assertNotIn('alinta energy', brands)
        self.assertEqual(len(brands['mortgage ezy']), 3)
        self.assertEqual([r['productBaseUri'] for r in brands['mortgage ezy_public_cdr_mezy_mamoney_com_au']],
                         ['https://public.cdr.mezy.mamoney.com.au'])
        for name, state in [('Mortgage Ezy', 'register_brand_unresolved'),
                            ('AAA Mortgage Finance', 'register_product_endpoint_unavailable')]:
            self.assertEqual(registered_product_index(brands, name), (None, state))
            catalogue = importlib.import_module('deposit-catalogue')
            self.assertIsNone(catalogue.product_url(brands, name, ''))

    def test_provider_condition_whitespace(self):
        data = json.loads((Path(__file__).parent / 'testdata' / 'cdr-condition-spacing-20261129.json').read_text())
        for condition in data:
            self.assertNotEqual(condition['sourceAdditionalValue'], condition['publishedTerm'])
            self.assertEqual(published_term(condition['sourceAdditionalValue']), condition['publishedTerm'])

    def test_newcastle_term_range_and_payment_scope(self):
        data = json.loads((Path(__file__).parent / 'testdata' / 'newcastle-fixed-term-excerpt-20261129.json').read_text())
        for row in data['publishedRows']:
            with self.subTest(payment=row['interest_payment']):
                rates = matching_rates('TD', row, data['bankRates'])
                self.assertEqual([number(entry['rate']) for _, entry in rates], [number(row['rate'])])
                catalogue = importlib.import_module('deposit-catalogue')
                source = rates[0][1]
                self.assertEqual(catalogue.displayed_offer_key(source, 'TD', source=True),
                                 catalogue.displayed_offer_key(row, 'TD', source=False))
        self.assertIsNone(published_term(data['bankRates'][1]['additionalValue'][-1:]))
        annual = data['unmatchedAnnualRow']
        rates = matching_rates('TD', annual, data['oneYearBankRates'])
        self.assertIn(number(annual['rate']), [number(entry['rate']) for entry in data['oneYearBankRates']])
        self.assertEqual(rates, [])
        # The value is published, on a different cadence: a label finding, not an absent rate.
        self.assertEqual(len(matching_rates('TD', annual, data['oneYearBankRates'], payment=False)), 2)

    def test_interest_cadence_equivalence(self):
        annual = {'applicationType': 'PERIODIC', 'applicationFrequency': 'P12M', 'additionalValue': 'P12M'}
        self.assertIs(payment_agrees(annual, 'at_maturity', 'P12M'), True)
        self.assertIs(payment_agrees(annual, 'at_maturity', 'P365D'), True)
        self.assertIs(payment_agrees(annual, 'at_maturity', 'P375D'), False)
        self.assertIsNone(payment_agrees(annual, 'at_maturity', 'P366D'))
        self.assertIsNone(payment_agrees(annual, 'at_maturity', 'P346D - P385D'))
        self.assertIsNone(payment_agrees(annual, 'at_maturity', 'about P12M'))
        maturity = {'applicationType': 'MATURITY', 'applicationFrequency': 'P1Y'}
        self.assertEqual(payment_state(maturity, 'at_maturity', 'P375D'), 'source_payment_conflict')
        self.assertEqual(payment_state(maturity, 'at_maturity', 'P366D'), 'source_payment_unverified')
        self.assertIs(payment_agrees(annual, 'at_maturity', 'P2Y'), False)
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'annually', 'P1Y'), True)
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'monthly', 'P1Y'), False)
        self.assertIsNone(payment_agrees({'additionalValue': 'P1Y'}, 'at_maturity', 'P1Y'))
        self.assertIsNone(payment_agrees(annual, 'unknown', 'P12M'))
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'fortnightly', 'P28D'), False)
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'annually', 'P13M'), False)
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'semi_annually', 'P136D - P165D'), True)
        self.assertIs(payment_agrees({'applicationType': 'MATURITY'}, 'annually', 'P1Y6M'), False)

    def test_bank_receipt_separates_cadence_from_absent_value(self):
        data = json.loads((Path(__file__).parent / 'testdata' / 'newcastle-fixed-term-excerpt-20261129.json').read_text())
        import rate_sources
        annual = {**data['unmatchedAnnualRow'], 'provider': 'Newcastle Permanent', 'product_key': 'k', 'product_id': 'p',
                  'category': 'TERM_DEPOSITS'}
        absent = {**annual, 'rate': '0.0499'}
        product = {'productId': 'p', 'productCategory': 'TERM_DEPOSITS', 'depositRates': data['oneYearBankRates']}
        original = rate_sources.fetch
        rate_sources.fetch = lambda *args, **kwargs: json.dumps({'data': product}).encode()
        try:
            receipt = bank_receipt(('TD', [annual, absent]), {'newcastle permanent': [{'productBaseUri': 'https://bank.example'}]})
        finally:
            rate_sources.fetch = original
        # Both original offers have the same price. Neither supports annual
        # payment, and the intervals also disagree with each other.
        self.assertEqual(receipt['counts'], {'source_payment_unverified': 1, 'value_absent': 1})
        difference = receipt['differences'][0]
        self.assertEqual(difference['paymentReason'], 'same_price_candidates_disagree')
        self.assertCountEqual([v[3] for v in difference['bankValues']], ['semi_annually', 'quarterly'])
        self.assertEqual(receipt['differences'][1]['state'], 'value_absent')
        for single in data['oneYearBankRates']:
            product['depositRates'] = [single]
            with patch('rate_sources.fetch', return_value=json.dumps({'data': product}).encode()):
                one = bank_receipt(('TD', [annual]), {'newcastle permanent': [{'productBaseUri': 'https://bank.example'}]})
            self.assertEqual(one['counts'], {'payment_frequency_differs': 1})

    def test_percent_comparison_rate_is_unit_unverified(self):
        import rate_sources
        row = {'provider': 'Zeus', 'product_key': 'k', 'product_id': 'p', 'category': 'RESIDENTIAL_MORTGAGES',
               'rate_type': 'FIXED', 'term': 'P5Y', 'rate': '0.0788', 'comparison_rate': '0.0752'}
        product = {'productId': 'p', 'productCategory': 'RESIDENTIAL_MORTGAGES', 'lendingRates': [
            {'lendingRateType': 'FIXED', 'additionalValue': 'P5Y', 'rate': '0.0788', 'comparisonRate': '7.52'}]}
        original = rate_sources.fetch
        rate_sources.fetch = lambda *args, **kwargs: json.dumps({'data': product}).encode()
        try:
            receipt = bank_receipt(('Mortgage', [row]), {'zeus': [{'productBaseUri': 'https://bank.example'}]})
        finally:
            rate_sources.fetch = original
        self.assertEqual(receipt['counts'], {'source_unit_unverified': 1})


class QuotedSavingsUnits(unittest.TestCase):
    def test_unchanged_current_official_documents_are_required(self):
        import tcu_disclosures
        checked = {'personal': ('https://issuer.test/personal.pdf', hashlib.sha256(b'personal').hexdigest()),
                   'business': ('https://issuer.test/business.pdf', hashlib.sha256(b'business').hexdigest())}
        other = tcu_disclosures.BASE + '2021/10/Loan-Interest-Fees-and-charges-Version-2-05102021.pdf'
        urls = [other, *(value[0] for value in checked.values())]
        html = ''.join(f'<a href="{url}">Document</a>' for url in urls).encode()
        with patch.dict(tcu_disclosures.DOCUMENTS, checked, clear=True):
            self.assertEqual(current_disclosures(lambda url: html + b'<a href="replacement.pdf"></a>'), {})
            replies = {tcu_disclosures.INDEX: html, urls[1]: b'new personal', urls[2]: b'business'}
            self.assertEqual(set(current_disclosures(replies.__getitem__)), {'business'})
            replies[urls[1]] = b'personal'
            self.assertEqual(set(current_disclosures(replies.__getitem__)), {'personal', 'business'})

    def test_unit_evidence_keeps_conflicting_and_unverified_balance_limits(self):
        row = {'provider': 'Traditional Credit Union', 'category': 'TRANS_AND_SAVINGS_ACCOUNTS', 'product_id': 'TCU004',
               'product_name': 'S4 Family/Clan/Group Account', 'rate_type': 'VARIABLE', 'balance_min': '1000', 'balance_max': '0',
               'rate_index': 2, 'rate': '0.0225'}
        tier = {'unitOfMeasure': 'DOLLAR', 'minimumValue': 1000.0, 'maximumValue': 0.0, 'rateApplicationMethod': 'WHOLE_BALANCE'}
        entry = {'depositRateType': 'VARIABLE', 'rate': '2.25', 'tiers': [tier]}
        docs = {kind: {'url': url, 'sha256': digest, 'page': 2} for kind, (url, digest) in DOCUMENTS.items()}
        def compare(changes=None, tier_changes=None, documents=None):
            candidate = {**entry, 'tiers': [{**tier, **(tier_changes or {})}]}
            return compare_tier({**row, **(changes or {})}, [(0, candidate)], docs if documents is None else documents)
        proof = compare()
        self.assertEqual((proof['state'], proof['quotedPercent'], proof['retailMinimum']), ('retail_scope_differs', '2.25', '10000'))
        bank = {'productId': row['product_id'], 'productCategory': row['category'],
                'name': row['product_name'], 'depositRates': [entry]}
        brands = {normal(row['provider']): [{'productBaseUri': 'https://bank.example/products'}]}
        with patch('rate_sources.fetch', return_value=json.dumps({'data': bank}).encode()):
            receipt = bank_receipt(('Savings', [{**row, 'product_key': 'tcu-s4'}]), brands, disclosures=docs)
        self.assertEqual(receipt['counts'], {'retail_scope_differs': 1})
        self.assertEqual(receipt['cdrCounts'], {'source_unit_unverified': 1})
        self.assertEqual(receipt['tierObservations'][0]['cdrState'], 'source_unit_unverified')
        self.assertEqual(compare({'balance_min': '10000'}, {'minimumValue': 10000})['state'], 'retail_scope_unverified')
        self.assertIsNone(compare(documents={}))
        self.assertIsNone(compare({'rate': '0.225'}))
        self.assertIsNone(compare({'provider': 'other bank'}))
        self.assertIsNone(compare(tier_changes={'rateApplicationMethod': 'PER_TIER'}))


class ReleasedTermDeposit(unittest.TestCase):
    def test_native_row_and_offscreen_node(self):
        by_label = {('TD', normal(f"{ROW['product_name']}, {ROW['provider']}"), ROW['rate_index']): [ROW]}
        step = {'name': 'verify term deposit rates', 'slug': DATA['capture']}
        check = checkpoint(DATA, step, 'TD', 'Term deposits', by_label)
        self.assertEqual(check['errors'], [])
        legacy = checkpoint(DATA, step, 'TD', 'Term deposits', by_label, bound=False)
        self.assertEqual([r['state'] for r in legacy['rows']], ['date_only_match'])
        self.assertEqual([(r['product'], r['tier'], r['state']) for r in check['rows']], [(AMB_INCOME, 9, 'matched')])

    def test_explicit_advertised_movement_is_bound_to_its_named_field(self):
        capture=deepcopy(DATA)
        card=next(n for n in capture['nodes'] if n['clickable'] and n['desc'].startswith('Income Plus, Australian Military Bank, Rate '))
        card['desc']=card['desc'].replace('Best advertised ↑ 25 bps · 4 days ago',
                                         'Advertised rate ↓ 12.5 bps · 25 Nov 2026')
        by_label = {('TD', normal(f"{ROW['product_name']}, {ROW['provider']}"), ROW['rate_index']): [ROW]}
        step={'name':'verify term deposit rates','slug':capture['capture']}
        parsed=checkpoint(capture,step,'TD','Term deposits',by_label)
        self.assertEqual(parsed['errors'],[])
        self.assertEqual(parsed['rows'][0]['movement'],{'basis':'selected_tier','bps':-12.5,'dateLabel':'25 Nov 2026'})
        card['desc']=card['desc'].replace(', Rate ', ', Comparison rate ', 1)
        wrong=checkpoint(capture,step,'TD','Term deposits',by_label)
        self.assertIn('Explicit advertised movement lacks its selected advertised rate',wrong['errors'])

    def test_corroborate_only_exact_disputed_fields_and_retain_cdr_report(self):
        from retail_rates import corroborate_payment_conflicts
        page = {'url': AMB, 'sha256': 'e' * 64, 'rows': [{'state': 'rate_and_frequency_match', 'product': AMB_INCOME,
                'tier': 2, 'termMonths': '9', 'coreFrequency': 'monthly', 'corePercent': '5.25',
                'retailPercentByFrequency': {'monthly': '5.25'}}]}
        issue = {'state': 'source_payment_conflict', 'tier': 2, 'termMonths': 9, 'payment': 'monthly', 'published': '0.0525'}
        def receipt():
            return {'section': 'TD', 'product': AMB_INCOME, 'state': 'read', 'counts': {'source_payment_conflict': 1},
                    'differences': [dict(issue)]}
        good = receipt()
        corroborate_payment_conflicts([good], [page])
        corroborate_payment_conflicts([good], [page])
        self.assertEqual(good['counts']['retail_payment_corroborated'], 1)
        self.assertEqual(good['cdrCounts']['source_payment_conflict'], 1)
        self.assertEqual(good['differences'][0]['state'], 'source_payment_conflict')
        self.assertEqual(good['differences'][0]['retailPaymentEvidence']['sha256'], 'e' * 64)
        for changed in [{'tier': 3}, {'termMonths': '12'}, {'product': 'other'}, {'coreFrequency': 'annually'},
                        {'corePercent': '5.24'}, {'state': 'payment_frequency_differs'}]:
            bank, edited = receipt(), deepcopy(page)
            edited['rows'][0].update(changed)
            corroborate_payment_conflicts([bank], [edited])
            self.assertEqual(bank['counts'], {'source_payment_conflict': 1})
        bank = receipt()
        corroborate_payment_conflicts([bank], [page, page])
        self.assertEqual(bank['counts'], {'source_payment_conflict': 1})

    def test_bank_frequency_despite_identical_percentage(self):
        page = compare_page(AMB, DATA['tableExcerpt'].encode(), {('TD', AMB_INCOME): [ROW]}, [AMB_INCOME])
        self.assertEqual(page['counts'], {'payment_frequency_differs': 1})
        self.assertEqual(page['rows'][0]['retailPercentByFrequency'], {'monthly': '5.60'})


class PublishedMovementCard(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.verifier = importlib.import_module("rate-change-audit")
        published = Path(__file__).resolve().parents[2] / "__tests__" / "fixtures" / "public_rates"
        cls.rows = json.loads((published / "people-first-20261220.json").read_text())["rates"]

    def test_inverted_people_first_bounds_cannot_supply_a_visible_movement(self):
        capture = json.loads((Path(__file__).parent / "testdata" /
                              "50658250308-offscreen-people-first.nodes.json").read_text())
        card = next(node for node in capture["nodes"] if node["id"] == "rate-card-TD"
                    and "People First and Heritage Bank, Rate 5.85%" in node["desc"])
        self.assertGreater(card["bounds"][1], card["bounds"][3])
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "041-td-after-scroll.nodes.json"
            path.write_text(json.dumps({**capture, "nodes": [card]}))
            with patch("builtins.print") as output:
                with self.assertRaisesRegex(ValueError, "^Income Plus regression screen was not verified$"):
                    self.verifier.audit(temp)
            output.assert_any_call("Off-screen rate nodes excluded by native bounds: 1")

    def test_binds_the_captured_people_first_annual_offer_in_run_50574201061(self):
        capture = json.loads((Path(__file__).parent / "testdata" /
                              "50574201061-people-first-annual.nodes.json").read_text())
        card = next(node for node in capture["nodes"] if node["id"] == "rate-card-TD"
                    and "5.85%, 1 yr · Annually" in node["desc"])
        rows = [row for row in self.rows if row["rate_index"] == 12]
        expected = next(row for row in rows if row["interest_payment"] == "annually")
        resolve = self.verifier.published_card_candidates
        for ordering in (rows, rows[::-1]):
            core = {"sections": {"TD": {"rates": ordering}}}
            self.assertEqual(resolve(card, capture, core, "TD", 12), [expected])

        without_save = {**capture, "nodes": [node for node in capture["nodes"]
                                            if not node["id"].startswith("rate-save:")]}
        self.assertEqual(len(resolve(card, without_save, core, "TD", 12)), 2)

    def test_uses_the_actual_scroll_boundary_for_the_clipped_monthly_offer(self):
        capture = json.loads((Path(__file__).parent / "testdata" /
                              "50585415903-people-first-monthly-clipped.nodes.json").read_text())
        card = next(node for node in capture["nodes"] if node["id"] == "rate-card-TD"
                    and "5.70%, 1 yr · Monthly" in node["desc"])
        core = {"sections": {"TD": {"rates": self.rows}}}
        expected = next(row for row in self.rows if row["rate_index"] == 11 and row["interest_payment"] == "monthly")
        resolve = self.verifier.published_card_candidates
        self.assertEqual(resolve(card, capture, core, "TD", 11), [expected])
        without_viewport = {**capture, "nodes": [node for node in capture["nodes"] if not node["scrollable"]]}
        self.assertEqual(len(resolve(card, without_viewport, core, "TD", 11)), 2)


class ExactSavedMatchTap(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.verifier = importlib.import_module('rate-change-audit')
        cls.capture = json.loads((Path(__file__).parent / 'testdata' / '48883093116-saved-savings-tap.json').read_text())
        # A real, retained earlier publication tests the resolver; this is NOT
        # a claim to have replayed the December 11 source or its movement ledger.
        publication_dir = Path(__file__).resolve().parents[2] / '__fixtures__' / 'public-2026-09-11'
        compressed = (publication_dir / 'core.json.gz').read_bytes()
        manifest = json.loads((publication_dir / 'manifest.json').read_text())
        cls.digest = manifest['files']['core']['sha256']
        if hashlib.sha256(compressed).hexdigest() != cls.digest:
            raise ValueError('Retained publication checksum mismatch')
        cls.core = json.loads(gzip.decompress(compressed))
        cls.tag = 'app-payload-latest'  # original tag of the retained publication

    def test_actual_saved_matches_tap_resolves_to_exact_published_tier(self):
        capture = self.capture
        step = capture['selectedStep']
        self.assertEqual(step['tapped'], capture['card']['desc'])
        self.assertEqual(capture['card']['id'], 'rate-card-Savings')
        self.assertEqual(capture['hero']['id'], 'selected-offer-rate')
        save_key, index = capture['save']['id'].removeprefix('rate-save:').rsplit(':', 1)
        expected = (self.tag, self.digest, 'Savings', unquote(save_key), int(index))
        with patch.object(self.verifier, 'publication', return_value=({}, self.core)) as source:
            self.assertEqual(self.verifier.exact_detail_tap_fallback(step, self.tag, self.digest), {expected})
            source.assert_called_once_with(self.tag, self.digest)
            self.assertEqual(self.verifier.tapped_offer_identities(step, self.tag, self.digest, ('Mortgage',)), set())
            self.assertIsNone(self.verifier.exact_detail_tap_fallback(capture['precedingStep'], self.tag, self.digest))

    def test_audit_binds_the_original_detail_hierarchy_and_reaches_the_completeness_guard(self):
        capture = self.capture
        step = capture['selectedStep']
        save_key, index = capture['save']['id'].removeprefix('rate-save:').rsplit(':', 1)
        expected = ('Savings', unquote(save_key), int(index))
        original = Path(__file__).parent / 'testdata' / '48883093116-matching-detail.nodes.json'
        # Exercise the full audit integration using the unmodified Android
        # hierarchy and recorded tap. This isolated excerpt is explicitly
        # paired with the retained September core, NOT December's archive.
        # No movements are inferred from that unavailable archive.
        movement_lookup = Mock(wraps={})
        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp)
            (directory / 'ui').mkdir()
            (directory / 'ui' / (step['slug'] + '.nodes.json')).write_bytes(original.read_bytes())
            (directory / 'report.json').write_text(json.dumps({
                'steps': [capture['precedingStep'], step],
            }))
            (directory / 'rate-evidence.json').write_text(json.dumps({
                'captureBinding': 'core_sha256',
                'source': {'tag': self.tag, 'sha256': self.digest},
                'checkpoints': [],
            }))
            with patch.object(self.verifier, 'publication', return_value=(movement_lookup, self.core)):
                # The single retained capture cannot satisfy the separate
                # required Income Plus proof. An earlier identity error would
                # fail this regression, not accidentally pass it.
                with self.assertRaisesRegex(ValueError, '^Income Plus regression screen was not verified$'):
                    self.verifier.audit(str(directory))
        movement_lookup.get.assert_called_once_with(expected)

    def test_profile_back_requires_the_exact_preceding_savings_hierarchy(self):
        data = Path(__file__).parent / "testdata"
        steps = json.loads((data / "48959380715-profile-return.json").read_text())
        # Both captures in this run have the same Git blob as the retained detail.
        original = (data / "48883093116-matching-detail.nodes.json").read_bytes()
        self.assertEqual(hashlib.sha1(b"blob %d\0" % len(original) + original).hexdigest(),
                         "b180038ac9d30fb8104fe32bb9ac2e883bbc29fd")
        key, tier = self.capture["save"]["id"].removeprefix("rate-save:").rsplit(":", 1)
        expected = {(self.tag, self.digest, "Savings", unquote(key), int(tier))}
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            (root / "ui").mkdir()
            identities = {(root, steps[0]["slug"]): expected}
            for step in (steps[0], steps[-1]):
                path = root / "ui" / (step["slug"] + ".nodes.json")
                path.write_bytes(original)
            resolve = self.verifier.profile_return_identity
            self.assertEqual(resolve(root, steps, identities), expected)
            self.assertFalse(resolve(root, steps[1:], identities))
            self.assertFalse(resolve(root, steps, {}))
            path.write_bytes((data / "48959380715-profile-return.json").read_bytes())
            self.assertFalse(resolve(root, steps, identities))
            path.unlink()
            self.assertFalse(resolve(root, steps, identities))

    def test_ambiguous_real_published_labels_do_not_resolve(self):
        # The earlier real core contains two distinct Central Murray Bank
        # AT CALL SAVINGS products with the same tier number. Use the
        # observed product names and index, without inventing bank data.
        actual = [row for row in self.core['sections']['Savings']['rates']
                  if row['provider'] == 'Central Murray Bank' and row['product_name'] == 'AT CALL SAVINGS'
                  and row['rate_index'] == 1]
        self.assertGreater(len({row['product_key'] for row in actual}), 1)
        row = actual[0]
        label = f"{row['product_name']}, {row['provider']}, Tier #{row['rate_index']}"
        with patch.object(self.verifier, 'publication', return_value=({}, self.core)):
            self.assertEqual(self.verifier.tapped_offer_identities({'tapped': label}, self.tag, self.digest, ('Savings',)), set())
            with self.assertRaisesRegex(ValueError, 'does not resolve to one published offer'):
                self.verifier.exact_detail_tap_fallback(
                    {**self.capture['selectedStep'], 'tapped': label}, self.tag, self.digest)


class MarketLaunchCheckpoint(unittest.TestCase):
    def setUp(self):
        self.directory = Path(__file__).parent / 'testdata' / '49222117879-market-launch'
        report = json.loads((self.directory / 'steps.json').read_text())
        self.steps = {step['name']: step for step in report['steps']}

    def test_market_startup_is_a_verified_route_not_a_mortgage_quote(self):
        from rate_evidence import market_launch_checkpoint, rate_checkpoint_plan
        market = json.loads((self.directory / 'ui/001-open-app.nodes.json').read_text())
        # The former checkpoint reports no products even though the expected
        # startup Market route, cash rate and bank actions were all rendered.
        old = checkpoint(market, self.steps['open app'], 'Mortgage', 'Home loans', {})
        self.assertEqual(old['errors'], ['No visible product rows'])
        observed = market_launch_checkpoint(self.directory, self.steps)
        self.assertEqual((observed['observedHeaders'], observed['missingActions'], observed['errors']),
                         (['Market'], [], []))
        plan = rate_checkpoint_plan(self.steps)
        self.assertNotIn('open app', plan)
        self.assertEqual(plan['open Rates from Market'], ('Mortgage', 'Home loans'))
        rates = json.loads((self.directory / 'ui/002-open-rates-from-market.nodes.json').read_text())
        captured = checkpoint(rates, self.steps['open Rates from Market'], *plan['open Rates from Market'], {})
        self.assertTrue(captured['rows'])
        self.assertNotIn('No visible product rows', captured['errors'])

    def test_wrong_actual_route_and_missing_hierarchy_are_not_verified(self):
        from rate_evidence import market_launch_observation, market_launch_checkpoint
        rates = json.loads((self.directory / 'ui/002-open-rates-from-market.nodes.json').read_text())
        observed = market_launch_observation(rates, self.steps['open Rates from Market'])
        self.assertEqual(observed['observedHeaders'], ['Rates'])
        self.assertIn('Market launch destination differs or is absent', observed['errors'])
        self.assertEqual(observed['missingActions'], ['Bank behaviour', 'Bank rates', 'Bank response', 'Trends'])
        with tempfile.TemporaryDirectory() as folder:
            # Mirror the report layout while retaining only the real Rates capture.
            directory = Path(folder)
            (directory / 'ui').mkdir()
            source = self.directory / 'ui/002-open-rates-from-market.nodes.json'
            (directory / 'ui' / source.name).write_bytes(source.read_bytes())
            self.assertEqual(market_launch_checkpoint(directory, self.steps)['errors'],
                             ['Market launch hierarchy missing'])

    def test_release_readers_require_the_native_market_receipt_and_keep_priced_rates(self):
        from rate_evidence import market_launch_checkpoint, market_launch_observation
        fixture = json.loads((self.directory / 'priced-evidence.json').read_text())
        evidence = {key: fixture[key] for key in ('checkpoints', 'movements')}
        evidence['marketLaunch'] = market_launch_checkpoint(self.directory, self.steps)
        reader = Path(__file__).resolve().parents[3] / 'scripts/read-released-apk-evidence.py'
        launch_name = 'ui/001-open-app.nodes.json'
        launch = json.loads((self.directory / launch_name).read_text())
        rates = (self.directory / 'ui/002-open-rates-from-market.nodes.json').read_bytes()
        report = (self.directory / 'steps.json').read_bytes()

        def run(capture, *mode, retained_evidence=evidence):
            raw = io.BytesIO()
            with zipfile.ZipFile(raw, 'w') as archive:
                archive.writestr('run.json', json.dumps(fixture['run']))
                archive.writestr('report.json', report)
                archive.writestr('rate-evidence.json', json.dumps(retained_evidence))
                for name in ('002-open-rates-from-market', '056-verify-macquarie-result'):
                    member = 'ui/' + name + '.nodes.json'
                    archive.write(self.directory / member, member)
                if capture is not None:
                    archive.writestr(launch_name, capture)
            data = raw.getvalue()
            return subprocess.run([sys.executable, str(reader), 'sha256:' + hashlib.sha256(data).hexdigest(), *mode],
                                  input=data, capture_output=True)

        actual = (self.directory / launch_name).read_bytes()
        result = run(actual, 'released-movement')
        self.assertEqual(result.returncode, 0, result.stderr.decode())
        proof = json.loads(result.stdout)['evidence']
        self.assertTrue(proof['completeCheckpoints'])
        self.assertGreater(proof['movementProof']['historicalMovements'], 0)

        bad_captures = [None, rates]
        for action in ('Bank behaviour', 'Bank rates', 'Bank response', 'Trends'):
            # Withhold one observed action from the original hierarchy.
            filtered = {**launch, 'nodes': [n for n in launch['nodes'] if n['desc'] != action]}
            observed = market_launch_observation(filtered, self.steps['open app'])
            self.assertEqual(observed['missingActions'], [action])
            self.assertIn('Market launch actions missing', observed['errors'])
            bad_captures.append(json.dumps(filtered))
        for capture in bad_captures:
            result = run(capture)
            self.assertEqual(result.returncode, 0, result.stderr.decode())
            self.assertFalse(json.loads(result.stdout)['evidence']['completeCheckpoints'])
            self.assertNotEqual(run(capture, 'released-movement').returncode, 0)
        missing_rates = {**evidence, 'checkpoints': [
            c for c in evidence['checkpoints'] if c['step'] != 'open Rates from Market'
        ]}
        result = run(actual, retained_evidence=missing_rates)
        self.assertEqual(result.returncode, 0, result.stderr.decode())
        self.assertFalse(json.loads(result.stdout)['evidence']['completeCheckpoints'])

    def test_protected_paired_financial_session_retains_real_open_app_rates_checkpoint(self):
        from rate_evidence import market_launch_checkpoint, rate_checkpoint_plan
        paired = Path(__file__).parent.parent / 'paired-financial' / 'paired_financial_session.py'
        with tempfile.TemporaryDirectory() as folder:
            script = Path(folder) / 'session.json'
            subprocess.run([sys.executable, str(paired), str(script)], check=True)
            steps = {step['name']: step for step in json.loads(script.read_text())}
            self.assertNotIn('open Rates from Market', steps)
            self.assertEqual(steps['open app']['tap'], 'Rates')
            self.assertEqual(rate_checkpoint_plan(steps)['open app'], ('Mortgage', 'Home loans'))
            self.assertIsNone(market_launch_checkpoint(self.directory, steps))


if __name__ == '__main__':
    unittest.main()
