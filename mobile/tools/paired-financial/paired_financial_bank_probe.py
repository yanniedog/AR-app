"""Exercise the candidate comparator offline against retained public CDR and edition bytes."""
import hashlib
import json
import sys
from pathlib import Path
from unittest.mock import patch
from urllib.parse import urlsplit

CASES = Path(__file__).resolve().with_name('bank-cases')
BROCHURE = {
    'url': 'https://tcu.com.au/wp-content/uploads/2025/10/Savings-and-Investment-accounts-IFC-v26-011125.pdf',
    'sha256': '9b8019b09b8ef50ea46a4057b28b0430dfc73346b38053e4546eaff4197dd5e2', 'page': 2,
}


def probe(repository):
    sys.path.insert(0, str(repository / 'mobile/tools/app-explorer'))
    import rate_sources as rates

    publication = json.loads((CASES / 'published.json').read_bytes())
    register = rates.financial_brands(json.loads((CASES / 'register.json').read_bytes()))
    result = {'edition': publication['edition'], 'detailsSha256': publication['detailsSha256'],
              'coreSha256': publication['coreSha256'], 'products': {}, 'controls': {}}
    for name, item in publication['products'].items():
        body = (CASES / (name + '.json')).read_bytes()
        digest = hashlib.sha256(body).hexdigest()
        if digest != item['bodySha256']:
            raise ValueError(f'Unbound bank response for {name}')
        root = urlsplit(item['url'])
        provider = rates.normal(item['rows'][0]['provider'])
        brands = {provider: [{'productBaseUri': root.scheme + '://' + root.netloc}]}
        family = 'lending' if item['section'] == 'Mortgage' else 'deposit'
        outcomes = []
        for row in item['rows']:
            def observed(url, *args, **kwargs):
                if url != item['url']:
                    raise ValueError('unexpected bank request')
                return body
            with patch.object(rates, 'fetch', side_effect=observed):
                receipt = rates.bank_receipt((item['section'], [row]), brands, digest, publication['detailsSha256'],
                                             {'personal': BROCHURE}, {(family, row['rate_index'])})
            outcomes.append({'tier': row['rate_index'], 'state':receipt['state'], 'counts':receipt.get('counts'),
                             'sourceComparison':receipt.get('sourceComparison'), 'sha256':receipt.get('bankResponseSha256'),
                             'retailUnitEvidence':receipt.get('retailUnitEvidence', [])})
        result['products'][name] = outcomes
        if name == 'mezy':
            for control in ('other404', 'otherOutage', 'otherSameBody', 'otherChangedBody', 'all404'):
                def controlled(url, *args, **kwargs):
                    if not kwargs.get('product_probe'):
                        raise ValueError('expected a registered product probe')
                    if control == 'all404':
                        return None
                    if url == item['url']:
                        return body
                    if control == 'otherOutage':
                        raise ValueError('controlled HTTP 503')
                    if control == 'otherSameBody':
                        return body
                    if control == 'otherChangedBody':
                        return body + b' '
                    return None
                with patch.object(rates, 'fetch', side_effect=controlled):
                    receipt = rates.bank_receipt((item['section'], item['rows']), register, digest, publication['detailsSha256'])
                result['controls'][control] = {'state':receipt['state'], 'url':receipt.get('url'),
                                                'other404s':sorted(receipt.get('otherCandidate404s', []))}
    result['register'] = {name: len(register.get(rates.normal(name), []))
                          for name in ('360 MMS', 'Mortgage Ezy', 'Alinta Energy', 'BNK Bank')}
    return result


if __name__ == '__main__':
    repository, destination = map(Path, sys.argv[1:])
    destination.write_text(json.dumps(probe(repository), indent=2, sort_keys=True) + '\n', encoding='utf-8')
