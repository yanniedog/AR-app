import hashlib
import json
import re
from collections import defaultdict
from datetime import datetime, timezone
from decimal import Decimal
from urllib.parse import quote, urlsplit
from pathlib import Path


def exact_decimal(value):
    if value is None:
        return None
    result = Decimal(str(value))
    if not result.is_finite() or result < 0:
        raise ValueError("Invalid published deposit number")
    return result


def original_deposit_rate(bank, tier):
    rates = bank.get("depositRates")
    if not isinstance(rates, list) or not 1 <= tier <= len(rates) or not isinstance(rates[tier - 1], dict):
        raise ValueError(f"Original bank response lacks deposit rate occurrence {tier}")
    return rates[tier - 1]


REGISTER = "https://api.cdr.gov.au/cdr-register/v1/all/data-holders/brands/summary"


def bank_product_response(archive, holders, row):
    if len(holders) != 1:
        raise ValueError("Savings bank identity is absent or ambiguous in the financial register")
    endpoint = holders[0].get("productBaseUri")
    if not isinstance(endpoint, str):
        raise ValueError("Bank has no registered product endpoint")
    base = urlsplit(endpoint)
    if (base.scheme != "https" or not base.hostname or not re.fullmatch(r"[a-z0-9.-]+",base.hostname)
            or base.netloc.lower() not in (base.hostname, base.hostname + ":443") or base.query or base.fragment
            or "identity" in base.path.lower().split("/")):
        raise ValueError("Invalid registered bank product endpoint")
    root = endpoint.rstrip("/")
    if not root.endswith("/cds-au/v1/banking/products"):
        root += ("" if root.endswith("/cds-au/v1") else "/cds-au/v1") + "/banking/products"
    url = root + "/" + quote(row["product_id"],safe="")
    started = datetime.now(timezone.utc).isoformat()
    body = archive.fetch(url,"x-v: 7","x-min-v: 7","Accept: application/json",public_bank=True)
    completed = datetime.now(timezone.utc).isoformat()
    product = json.loads(body)["data"]
    if (product["productId"],product["productCategory"]) != (row["product_id"],row["category"]):
        raise ValueError("Different Savings product at registered bank")
    return dict(url=url,sha256=hashlib.sha256(body).hexdigest(),requestStartedAt=started,responseCompletedAt=completed,
                lastUpdated=product.get("lastUpdated"))


def freeze_precision_sources(core, details, identities, archive):
    """Bind exact raw bank bodies before either APK runs using only the verified edition's targets."""
    keys = {key for key, _ in identities}
    if not keys:
        raise ValueError("No selected-precision tier in the verified edition")
    groups = defaultdict(list)
    for row in core["sections"]["Savings"]["rates"]:
        if row["product_key"] in keys:
            groups[row["product_key"]].append(row)
    if set(groups) != keys:
        raise ValueError("Precision product absent from verified core")
    brands = defaultdict(list)
    for brand in json.loads(archive.fetch(REGISTER, "x-v: 2", "x-min-v: 2"))["data"]:
        if "banking" in brand["industries"] or "non-bank-lending" in brand["industries"]:
            brands[" ".join(brand["brandName"].casefold().split())].append(brand)
    receipts = {}
    for key, rows in sorted(groups.items()):
        expected = details["products"][key]["rateConditions"]["sourceSha256"]
        if not re.fullmatch("[a-f0-9]{64}", expected):
            raise ValueError("Missing source hash for selected Savings tier")
        try:
            observed = bank_product_response(archive,brands[" ".join(rows[0]["provider"].casefold().split())],rows[0])
        except (ValueError, KeyError) as error:
            observed = {"unavailable": str(error)}
        verified = archive.directory / "bodies" / expected
        if verified.is_file() and hashlib.sha256(verified.read_bytes()).hexdigest() == expected:
            origin = "frozen-bank-response"
        else:
            retained = Path(__file__).with_name("savings-source") / (expected + ".json")
            if not retained.is_file() or hashlib.sha256(retained.read_bytes()).hexdigest() != expected:
                raise ValueError("Exact original bank bytes unavailable for " + key)
            origin = "retained-bank-response"
        receipts[key] = dict(sha256=expected, origin=origin, bankObservation=observed)
    return receipts


def source_for_selected(root, core, details, selected):
    """Prove the immutable edition figure independently of a rounded app display or mutable website."""
    rows = {(row["product_key"], row["rate_index"]): row for row in core["sections"]["Savings"]["rates"]}
    sources = []
    retained = Path(__file__).with_name("savings-source")
    for observed in selected:
        key, tier = observed["product"], observed["tier"]
        if type(tier) is not int or tier < 1 or (key, tier) not in rows:
            raise ValueError("Unknown source occurrence for selected precision")
        row = rows[key, tier]
        conditions = details["products"][key]["rateConditions"]
        digest = conditions["sourceSha256"]
        if not re.fullmatch(r"[a-f0-9]{64}", digest):
            raise ValueError("Unbound original bank response")
        paths = [root / "sources" / "precision" / "bodies" / digest, root / "sources" / "bodies" / digest, retained / (digest + ".json")]
        path = next((p for p in paths if p.is_file()), None)
        if path is None:
            raise ValueError("The frozen edition lacks its exact original primary bank response")
        body = path.read_bytes()
        if hashlib.sha256(body).hexdigest() != digest:
            raise ValueError("Different primary bank response")
        bank = json.loads(body)["data"]
        if (bank.get("productId"), bank.get("productCategory")) != (row["product_id"], row["category"]):
            raise ValueError("Selected rate belongs to a different bank product")
        bank_row = original_deposit_rate(bank, tier)
        pointer = f"/data/depositRates/{tier-1}"
        relevant = [
            entry
            for entry in conditions["entries"]
            if entry.get("rateFamily") == "deposit" and entry.get("rateIndex") == tier
        ]
        if not relevant or any(entry.get("rateSourcePointer") != pointer for entry in relevant):
            raise ValueError("Primary bank occurrence not attached to this exact published tier")
        figure = exact_decimal(row["rate"])
        if (
            bank_row.get("depositRateType") != row.get("rate_type")
            or figure is None
            or figure > 1
            or exact_decimal(bank_row.get("rate")) != figure
            or Decimal(observed["selectedText"].removesuffix("%")) != figure * 100
        ):
            raise ValueError("Selected precision differs from the published and primary bank fraction")
        bound_fields = [("balance_min", "minimumValue"), ("balance_max", "maximumValue")]
        if any(row.get(published) is not None for published, _ in bound_fields):
            matching = [
                band
                for band in bank_row.get("tiers") or []
                if band.get("unitOfMeasure") == "DOLLAR"
                and all(
                    exact_decimal(row.get(published)) == exact_decimal(band.get(source))
                    for published, source in bound_fields
                )
            ]
            if len(matching) != 1:
                raise ValueError(
                    "Selected published range is not independently identified by the original bank"
                )
        info = bank_row.get("additionalInfo")
        if info and not any(
            e.get("sourcePointer") == pointer + "/additionalInfo" and e.get("text") == info for e in relevant
        ):
            raise ValueError("Selected published condition differs from the original bank statement")
        sources.append(
            dict(
                product=key,
                tier=tier,
                sourceSha256=digest,
                pointer=pointer,
                fraction=row["rate"],
                minimum=row.get("balance_min"),
                maximum=row.get("balance_max"),
                condition=info,
            )
        )
    return sources

if __name__ == "__main__":
    import sys
    from paired_financial_catalogue_replay import precision_identities
    from paired_financial_measure import SourceArchive, load, write
    from paired_savings_census import verified_asset

    root = Path(sys.argv[1])
    edition = load(root / "sources" / "edition.json")
    core = verified_asset(root, edition["coreSha256"])
    details = verified_asset(root, edition["detailsSha256"])
    archive = SourceArchive(root / "sources" / "precision", True)
    try:
        result = freeze_precision_sources(core, details, precision_identities(core), archive)
        write(archive.directory / "products.json", result)
    finally:
        write(archive.directory / "requests.json", archive.index)
