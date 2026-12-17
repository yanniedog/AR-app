"""Validate retained deposit evidence once per product before comparing live CDR.

Version 1 carries explicit original pointers. Version 2 encodes the same fields
as masks with redundant positions and counts. Neither version proves a price
without the independently retrieved response. Missing legacy evidence is
distinct from a present but inconsistent envelope.
"""
from collections import defaultdict
from decimal import Decimal
import re

RATE = ("rate", "comparisonRate", "currency", "applicationType", "applicationFrequency",
        "calculationFrequency", "additionalValue", "depositRateType", "lendingRateType")
BAND = ("minimumValue", "maximumValue", "currency", "unitOfMeasure", "rateApplicationMethod")
PATHS = ("/data/depositRates", "/depositRates")
MAX_ROWS = 2048


def _require(condition):
    if not condition:
        raise ValueError("invalid original deposit evidence")


def _position(value, expected):
    _require(type(value) is int and value == expected)


def _fields(quote, names):
    _require(isinstance(quote, dict))
    fields = {key: quote[key] for key in names if key in quote}
    for field, value in fields.items():
        limit = 16384 if field == "additionalValue" else 256
        _require(value is None or isinstance(value, str) and len(value) <= limit)
    return fields


def _unpack(values, names):
    _require(isinstance(values, list) and 1 <= len(values) <= len(names) + 1)
    mask = values[0]
    _require(type(mask) is int and 0 <= mask < 1 << len(names))
    keys = [name for i, name in enumerate(names) if mask & (1 << i)]
    _require(len(keys) == len(values) - 1)
    return _fields(dict(zip(keys, values[1:])), names)


def _dense(envelope, entries):
    _require(set(envelope) == {"schemaVersion", "sourceSha256", "path", "entries", "count"})
    _require(envelope["path"] in PATHS)
    _position(envelope["count"], len(entries))
    for i, row in enumerate(entries):
        _require(isinstance(row, list) and len(row) == 4)
        pos, encoded, count, bands = row
        _position(pos, i)
        _require(isinstance(bands, list) and len(bands) <= MAX_ROWS)
        _position(count, len(bands))
        tiers = []
        for j, band in enumerate(bands):
            _require(isinstance(band, list) and 2 <= len(band) <= len(BAND) + 2)
            _position(band[0], j)
            tiers.append(_unpack(band[1:], BAND))
        yield f"{envelope['path']}/{i}", dict(_unpack(encoded, RATE), tiers=tiers)


def _explicit(envelope, entries, trace_null_tiers):
    _require(set(envelope) <= {"schemaVersion", "sourceSha256", "entries", "invalidRatePointers"})
    skipped = envelope.get("invalidRatePointers", [])
    _require(isinstance(skipped, list) and len(entries) + len(skipped) <= MAX_ROWS)
    _require(isinstance(entries[0], dict))
    root = str(entries[0].get("rateSourcePointer")).rsplit("/", 1)[0]
    _require(root in PATHS)
    skip = i = 0
    for pos in range(len(entries) + len(skipped)):
        pointer = f"{root}/{pos}"
        if skip < len(skipped) and skipped[skip] == pointer:
            skip += 1
            continue
        _require(i < len(entries))
        row = entries[i]
        i += 1
        _require(isinstance(row, dict) and set(row) - set(RATE) ==
                 {"rateFamily", "rateIndex", "rateSourcePointer", "tiers"})
        _position(row["rateIndex"], i)
        _require(row["rateFamily"] == "deposit" and row["rateSourcePointer"] == pointer)
        if trace_null_tiers and row["tiers"] is None:
            yield pointer, dict(_fields(row, RATE), tiers=None)
            continue
        _require(isinstance(row["tiers"], list) and len(row["tiers"]) <= MAX_ROWS)
        tiers = []
        for j, tier in enumerate(row["tiers"]):
            _require(isinstance(tier, dict) and set(tier) - set(BAND) == {"tierSourcePointer"})
            _require(tier["tierSourcePointer"] == f"{pointer}/tiers/{j}")
            tiers.append(_fields(tier, BAND))
        yield pointer, dict(_fields(row, RATE), tiers=tiers)
    _require(i == len(entries) and skip == len(skipped))


def decode(envelope, *, trace_null_tiers=False):
    """Return original references in legacy export order or reject the whole ambiguous mapping."""
    _require(isinstance(envelope, dict))
    version, digest, entries = (envelope.get(key) for key in ("schemaVersion", "sourceSha256", "entries"))
    _require(type(version) is int and version in (1, 2))
    _require(isinstance(digest, str) and re.fullmatch("[0-9a-f]{64}", digest))
    _require(isinstance(entries, list) and 0 < len(entries) <= MAX_ROWS)
    quotes = list(_dense(envelope, entries) if version == 2 else _explicit(envelope, entries, trace_null_tiers))
    _require(all(isinstance(q.get("rate"), str) and q["rate"].strip() for _, q in quotes))
    return digest, quotes


def _live_fields(row, keys):
    fields = {k: row[k] for k in keys if k in row}
    for name in ("rate", "comparisonRate", "minimumValue", "maximumValue"):
        if type(fields.get(name)) in (int, Decimal):
            fields[name] = str(fields[name])
    return _fields(fields, keys)


def _band_field(name, value):
    # The raw response can encode a numeric bound as 2000.00 while the
    # historical JSON export represents it as 2000.0. Preserve every digit
    # of significance, and keep missing, blank and null fields distinct.
    if (name in ("minimumValue", "maximumValue") and isinstance(value, str)
            and re.fullmatch(r"-?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]{1,4})?", value)):
        return Decimal(value)
    return value


def _key(quote):
    # Include presence and order, not just the first balance band. This only
    # identifies the fields retained on the wire, not off-wire conditions.
    return (tuple((k, quote[k]) for k in RATE if k in quote),
            None if quote["tiers"] is None else tuple(
                tuple((k, _band_field(k, band[k])) for k in BAND if k in band) for band in quote["tiers"]))


TERMS = ("repaymentType", "loanPurpose", "interestPaymentDue", "interestPaymentFrequency",
         "paymentTiming", "paymentFrequency", "interestPayment", "repaymentFrequency")
CONDITION = ("rateApplicabilityType", "additionalValue", "additionalInfo", "additionalInfoUri")


def _text(value):
    _require(value is None or isinstance(value, str) and len(value) <= 16384)
    return value


def _condition(value):
    _require(isinstance(value, dict) and not set(value).difference(CONDITION))
    return tuple((key, _text(value[key])) for key in CONDITION if key in value)


def _qualifiers(row, *, live=False):
    _require(isinstance(row, dict) and (live or not set(row).difference(TERMS, ("applicabilityConditions",))))
    fields = tuple((key, _text(row[key])) for key in TERMS if key in row)
    if "applicabilityConditions" not in row:
        return fields
    value = row["applicabilityConditions"]
    if isinstance(value, list):
        value = ("list", tuple(_condition(item) for item in value))
    elif value is not None:
        value = ("object", _condition(value))
    return fields + (("applicabilityConditions", value),)


def _terms_index(terms, digest, quotes):
    _require(isinstance(terms, dict) and set(terms) == {"schemaVersion", "sourceSha256", "values", "slots"})
    _position(terms["schemaVersion"], 1)
    _require(terms["sourceSha256"] == digest)
    slots, values = terms["slots"], terms["values"]
    _require(isinstance(slots, list) and isinstance(values, list) and len(slots) == len(quotes))
    decoded, result = [], []
    for index, (_, quote) in zip(slots, quotes):
        _require(type(index) is int and 0 <= index < len(values) and index <= len(decoded))
        if index == len(decoded):
            pair = values[index]
            _require(isinstance(pair, list) and len(pair) == 2 and (pair[1] is None or isinstance(pair[1], list)))
            bands = None if pair[1] is None else tuple(_qualifiers(band) for band in pair[1])
            decoded.append((_qualifiers(pair[0]), bands))
        bands = decoded[index][1]
        _require((bands is None) == (quote["tiers"] is None))
        _require(bands is None or len(bands) == len(quote["tiers"]))
        result.append(decoded[index])
    _require(len(decoded) == len(values))
    return result


def _live_index(product, qualified):
    groups = defaultdict(list)
    for index, entry in enumerate(product.get("depositRates", []), 1):
        tiers = entry.get("tiers", [])
        _require(tiers is None or isinstance(tiers, list))
        bands = None if tiers is None else [_live_fields(t, BAND) for t in tiers]
        terms = None
        if qualified:
            qualifiers = None if tiers is None else tuple(_qualifiers(band, live=True) for band in tiers)
            terms = (_qualifiers(entry, live=True), qualifiers)
        groups[_key(dict(_live_fields(entry, RATE), tiers=bands)), terms].append(index)
    return groups


def bindings(detail, legacy_digest, product, live_digest, *, trace_null_tiers=False):
    """A differing response never supplies the original occurrence by array offset."""
    if isinstance(detail, dict) and ("offerEvidenceStatus" in detail
                                     or "offerTerms" in detail and "offerEvidence" not in detail):
        return None, {}
    if not isinstance(detail, dict) or "offerEvidence" not in detail:
        return legacy_digest, None
    try:
        digest, quotes = decode(detail["offerEvidence"], trace_null_tiers=trace_null_tiers)
        if trace_null_tiers:
            # Only a byte-identical malformed response can establish which
            # siblings were preserved. These positions never qualify a price.
            _require(product is not None and digest == live_digest and any(q["tiers"] is None for _, q in quotes))
        if "rateConditions" in detail:
            _require(legacy_digest == digest)
        terms = _terms_index(detail["offerTerms"], digest, quotes) if "offerTerms" in detail else None
        groups = _live_index(product, terms is not None) if product is not None else {}
    except (ValueError, TypeError, AttributeError):
        return None, {}
    receipts = {}
    same = product is not None and digest == live_digest
    for ordinal, (pointer, quote) in enumerate(quotes, 1):
        positions = groups.get((_key(quote), terms[ordinal - 1] if terms else None), [])
        exact = same and len(quotes) == len(product.get("depositRates", [])) and ordinal in positions
        exact = exact and pointer == f"/data/depositRates/{ordinal - 1}"
        count = None if quote["tiers"] is None else len(quote["tiers"])
        receipts[ordinal] = dict(state=("matches" if exact else "differs") if same else "unverified",
                                 rateSourcePointer=pointer, tierCount=count,
                                 projectedCandidates=len(positions),
                                 projectedIndex=positions[0] if len(positions) == 1 else None)
    # Even a malformed sibling without a displayed row changes the proof.
    if same and any(x["state"] != "matches" for x in receipts.values()):
        for receipt in receipts.values():
            receipt["state"] = "differs"
    elif trace_null_tiers:
        for receipt in receipts.values():
            receipt["state"] = "invalid_tier_list" if receipt["tierCount"] is None else "sibling_position_only"
    return digest, receipts
