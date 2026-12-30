"""Single-edition BCU124 cadence corroboration; raw CDR conflicts remain visible.

Only the exact independently reviewed dated official PDF byte identity and the
exact same-byte CDR product/tier can corroborate this one normalized cadence.
No broad provider/title/prose exception and no other financial gate changes.
"""
import hashlib

BCU124 = 'BCU Bank|124|TERM_DEPOSITS|24 Month Term Deposit - Qrtly'
BCU124_CDR_URL = 'https://public.cdr-api.bcu.com.au/cds-au/v1/banking/products/124'
BCU124_RETAIL_URL = 'https://www.bcu.com.au/help-centre/interest-rates/term-deposit-interest-rates/'
BCU124_PDF_URL = 'https://www.bcu.com.au/globalassets/bcu-bank/documents/pdfs/term-deposit-interest-rate-schedule.pdf'
BCU124_RAW_SHA = '47f71cb1e967ac03370eb6881f98edcbcf239931d80ae624cfac8e31aafbd94b'
BCU124_DETAIL_SHA = '37009b66ee6752868825481c861f5e6f046afa89c707d4d90330caacf3c44934'
BCU124_CORE_SHA = '913d7b5312057d926a8c9205447770a39a99b61304b375e2425bc741101be4b4'
BCU124_PDF_SHA = '362ff78a3868847485dfe2a9b2c7975a4bce8e20cc6148d247df73ccc94a15df'
BCU124_UPDATED = '2026-12-09T06:00:39.6603515Z'
BCU124_OVERVIEW = 'https://www.bcu.com.au/everyday-banking/term-deposits/regular-income-term-deposit/'
_BCU124_TIER = {
    'state': 'source_payment_conflict', 'tier': 1, 'published': '0.0337',
    'comparison': None, 'term': 'P24M', 'termMonths': '24', 'payment': 'quarterly',
    'coreUpdated': BCU124_UPDATED, 'balanceMin': '1000', 'balanceMax': '1000000', 'currency': None,
    'paymentReason': 'bank_maturity_type_conflicts_with_interval',
    'bankValues': [[0, '0.0337', None, 'at_maturity', 'MATURITY', 'P3M']],
}


def _exact_difference(issue):
    return all(issue.get(k) == v for k, v in _BCU124_TIER.items()) and 'retailPaymentEvidence' not in issue


def _raw_manifest_identity(receipt):
    return (receipt.get('section') == 'TD' and receipt.get('provider') == 'BCU Bank'
            and receipt.get('product') == BCU124 and receipt.get('url') == BCU124_CDR_URL
            and receipt.get('sourceComparison') == 'same_bytes'
            and receipt.get('bankResponseSha256') == receipt.get('publishedSourceSha256') == BCU124_RAW_SHA
            and receipt.get('detailsSha256') == BCU124_DETAIL_SHA
            and receipt.get('bankUpdated') == receipt.get('coreUpdated') == BCU124_UPDATED
            and receipt.get('sourceField') == 'depositRates')


def _raw_evidence():
    return dict(rawSha256=BCU124_RAW_SHA, sourceOrdinal=0, publishedTier=1,
                rawType='MATURITY', rawInterval='P3M', term='P24M',
                literalDisclosure='Interest paid quarterly', normalizedCadence='quarterly',
                fraction='0.0337', balanceMin='1000', balanceMax='1000000',
                tierCurrencyExplicit=False)


def raw_payment_witness(receipt, product, entries, scope, priced_scope, issue):
    if not (_raw_manifest_identity(receipt) and _exact_difference(issue)
            and product.get('productId') == '124' and product.get('brand') == 'BCU'
            and product.get('name') == '24 Month Term Deposit - Qrtly'
            and product.get('productCategory') == 'TERM_DEPOSITS'
            and product.get('lastUpdated') == BCU124_UPDATED
            and product.get('additionalInformation', {}).get('overviewUri') == BCU124_OVERVIEW
            and product.get('additionalInformation', {}).get('feesAndPricingUri') == BCU124_RETAIL_URL
            and len(entries) == len(scope) == len(priced_scope) == 1
            and scope[0][0] == priced_scope[0][0] == 0
            and scope[0][1] is priced_scope[0][1] is entries[0]):
        return None
    rate = entries[0]
    if any(rate.get(k) != v for k, v in {
        'depositRateType': 'FIXED', 'rate': '0.0337', 'applicationType': 'MATURITY',
        'applicationFrequency': 'P3M', 'additionalValue': 'P24M',
        'additionalInfo': 'Interest paid quarterly',
    }.items()):
        return None
    if 'currency' in rate or rate.get('tiers') != [
        {'name': 'Fixed', 'unitOfMeasure': 'DOLLAR', 'minimumValue': '1000.00',
         'maximumValue': '1000000.00', 'rateApplicationMethod': 'WHOLE_BALANCE'},
        {'name': 'Fixed', 'unitOfMeasure': 'MONTH', 'minimumValue': '24.00',
         'maximumValue': '24.00', 'rateApplicationMethod': 'WHOLE_BALANCE'},
    ]:
        return None
    return _raw_evidence()


def eligible_conflict(banks, *, edition, shown_date, capture_binding):
    if (not isinstance(edition, dict) or edition.get('tag') != 'app-payload-2026-12-30-r000001'
            or edition.get('sha256') != BCU124_CORE_SHA or shown_date != '2026-12-30'
            or capture_binding != 'core_sha256'):
        return None
    records = [b for b in banks if b.get('product') == BCU124]
    if len(records) != 1:
        return None
    bank = records[0]
    if (not _raw_manifest_identity(bank) or bank.get('state') != 'read'
            or bank.get('counts') != {'source_payment_conflict': 1}
            or bank.get('bcu124RawPaymentEvidence') != _raw_evidence()):
        return None
    differences = bank.get('differences', [])
    if len(differences) != 1 or not _exact_difference(differences[0]):
        return None
    return bank, differences[0]


def retail_pdf_payment_witness(pdf):
    # This exact public PDF is the dated primary rate schedule. Its original
    # page 1 word/cell geometry was independently read and reviewed against the
    # exact same-byte CDR tier. A matching digest binds that reviewed original;
    # this function does not claim fresh PDF text extraction in hosted CI.
    if (len(pdf) != 135046 or not pdf.startswith(b'%PDF-')
            or hashlib.sha256(pdf).hexdigest() != BCU124_PDF_SHA):
        return None
    return _retail_evidence()


def _retail_evidence():
    return dict(url=BCU124_PDF_URL, sha256=BCU124_PDF_SHA, termMonths='24',
                frequency='quarterly', percent='3.37', pdfUrl=BCU124_PDF_URL,
                pdfSha256=BCU124_PDF_SHA, effectiveDate='2026-12-08',
                sourceDocument='pdf_only_dated_primary', page=1,
                retainedIndependentPageProofSha256='1a37d3d01fd404d7424041515d652d199d4989037de1e8f22fc2a591965dd17f',
                runtimePdfTextExtraction=False,
                scope='Standard and Regular Income TDs; CDR band contained within retail 1000-5000000',
                retailBalanceMin='1000', retailBalanceMax='5000000', cdrCurrencyUnverified=True,
                evidenceField='cadence_only', rawContradictionRetained=True)


def apply_retail_witness(banks, witness, *, edition, shown_date, capture_binding):
    eligible = eligible_conflict(banks, edition=edition, shown_date=shown_date, capture_binding=capture_binding)
    if eligible is None or witness != _retail_evidence():
        return False
    bank, issue = eligible
    # This is the existing corroborated-field accounting pattern; the raw
    # conflict remains in the difference and CDR counts, never rewritten.
    bank.setdefault('cdrCounts', bank['counts'].copy())
    issue['retailPaymentEvidence'] = witness
    bank['counts']['source_payment_conflict'] -= 1
    bank['counts']['retail_payment_corroborated'] = bank['counts'].get('retail_payment_corroborated', 0) + 1
    return True
