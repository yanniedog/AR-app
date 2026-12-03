import unittest
from unittest.mock import patch

from deposit_website_evidence import destinations, lender_page
from savings_display import website_control


class LenderWebsiteEvidence(unittest.TestCase):
    def test_source_precedence_and_membership(self):
        host = 'bank.example'
        root = 'https://' + host + '/'
        details = {'products': {
            'terms': {'links': {'overview': root, 'eligibility': root + 'eligibility'}},
            'home': {'links': {'terms': 'http://bank.example./#section'}},
            'fallback': {'links': {'overview': root + 'fees.pdf'}},
            'unknown': {'links': {'overview': 'https://supplementary.example/'}},
        }}
        with patch('deposit_website_evidence.registry_hosts', return_value={host}):
            self.assertEqual(destinations(details, {'fallback': root + 'offers', 'home': root + 'other'},
                                         ['terms', 'home', 'fallback', 'unknown', 'missing']),
                             {'terms': root + 'eligibility', 'home': root, 'fallback': root + 'offers'})

    def test_technical_document_and_credential_urls_do_not_qualify(self):
        for url in ['https://bank.example/a%2epdf', 'https://bank.example/api/one',
                    'https://bank.example/rates?api_key=private', 'https://bank.example:444/',
                    'https://bank.example/feed/', 'https://other.bank.example/']:
            self.assertIsNone(lender_page(url, {'bank.example'}), url)

    def test_switch_requires_exact_native_state(self):
        attrs = {'resource-id': 'lender-website-available', 'enabled': 'true', 'clickable': 'true',
                 'checkable': 'true', 'checked': 'true'}
        self.assertEqual(website_control([attrs], True), attrs)
        self.assertIsNone(website_control([attrs], False))
        self.assertIsNone(website_control([dict(attrs, checkable='false')], True))
        self.assertIsNone(website_control([attrs, attrs], True))
