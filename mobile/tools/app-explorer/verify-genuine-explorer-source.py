"""Actual retained deposit disclosure/source checks. No fake bank responses or mocked transport."""
from collections import Counter
from decimal import Decimal
import hashlib
import importlib
import json
from pathlib import Path
from rate_sources import matching_rates, missing_whole_balance_bands

HERE = Path(__file__).resolve().parent / "testdata"
def read(name, digest):
    raw=(HERE/name).read_bytes()
    if hashlib.sha256(raw).hexdigest()!=digest:
        raise ValueError("Retained financial source bytes changed: " + name)
    return raw

# The committed, retained table excerpt; not a new live bank price receipt.
macquarie=read("macquarie-td-tables-20261220.html","e9716df74fd727984e41cd51019d78e064bef83ee24d23209c5cde6fcde0ad18")
prices=importlib.import_module("deposit-offers").bank_table(macquarie)
digital,standard="TD001MBLTDA002","TD001MBLTDA001"
assert Counter(key[:2] for key in prices)=={(digital,"under"):4,(digital,"over"):4,(standard,"under"):33,(standard,"over"):33}
assert prices[digital,"under",3,"at_maturity"]==Decimal("0.0545")
assert prices[digital,"over",3,"at_maturity"]==Decimal("0.052")
assert prices[standard,"under",36,"monthly"]==Decimal("0.0198")

# Actual Bank of Sydney captured rows and occurrences, unchanged.
gbp=json.loads(read("48959380715-gbp-bands.json","5764726992f2419772a71a7d014f24178f99da427a6b6f9762c3152e2470d4a3"))
gaps=missing_whole_balance_bands(gbp["rows"],gbp["entries"])
assert [(g["sourceRate"],g["term"],g["balanceMin"],g["balanceMax"]) for g in gaps]==[(1,"P2M","5000","49999"),(4,"P12M","5000","49999"),(6,"P3M","50000","99999"),(9,"P6M","50000","99999"),(11,"P1M","50000","99999")]
assert all(g["sourceBand"]==2 for g in gaps)
assert [index for index,_ in matching_rates("TD",gbp["rows"][0],gbp["entries"],payment=False)]==[0]

# Genuine historical CDR excerpts only. Do not manufacture original response
# digests or interpret same reported time as independent financial clearance.
record=json.loads(read("cdr-product-term-excerpts-20261202.json","c676ed11bc2c0256df3f2f91a43d1dd048e9c3e80badd26ed153c6a31f723b87"))
catalogue=importlib.import_module("deposit-catalogue")
observed=[catalogue.compare(row,case["bank"],case["section"]) for case in record["products"] for row in case["rows"]]
assert len(observed)==9
assert Counter(row["rate"] for row in observed)=={"matches":7,"differs":2}
assert Counter(row["payment"] for row in observed)=={"matches":6,"unverified":1,"not applicable":2}
assert all(row["currency"]=="unspecified" and row["identity"]=="same product, reported update time and occurrence" for row in observed)
print(json.dumps({"kind":"genuine retained financial source observations","macquarie_table_prices":len(prices),"sydney_observed_missing_bands":len(gaps),"cdr_rows":len(observed),"cdr_numeric_matches":7,"cdr_numeric_differences":2,"currency_unverified":9,"financial_clearance":False,"unobserved_legacy_negative_cases":"not assessed"}))
