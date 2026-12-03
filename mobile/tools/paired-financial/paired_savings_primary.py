import hashlib
import json
import re
from decimal import Decimal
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
        paths = [root / "sources" / "bodies" / digest, retained / (digest + ".json")]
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
