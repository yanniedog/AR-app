"""Audit every published deposit row against the provider's own product disclosure."""
import argparse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from decimal import Decimal, InvalidOperation
import importlib
import hashlib
import json
from pathlib import Path
import re
import sys
import threading
from urllib.parse import quote, urlsplit

from cdr_rate_terms import displayed_payment, payment_state, published_term, structured_payment
from deposit_offer_evidence import bindings
from rate_sources import (REGISTER, financial_brands, published_source_digest, published_source_tier,
                          registered_product_index)

transport = importlib.import_module("deposit-offers")
DURATION = r"P(?=\d)(?:\d+Y)?(?:\d+M)?(?:\d+W)?(?:\d+D)?"


def product_url(register, brand, product):
    base, error = registered_product_index(register, brand)
    return None if error else base + "/" + quote(product, safe="")


def numeric(value):
    if value is None or value == "":
        return None
    number = Decimal(str(value))
    if not number.is_finite():
        raise InvalidOperation("non-finite value")
    return number


def deposit_rates(product):
    """Validate one disclosure before indexing rates or counting a missing product."""
    if not isinstance(product, dict) or not isinstance(product.get("depositRates", []), list):
        raise ValueError("invalid deposit rates")
    rates = product.get("depositRates", [])
    for rate in rates:
        if not isinstance(rate, dict) or not all(isinstance(rate.get(k), str) and rate[k].strip()
                                                for k in ("depositRateType", "rate")):
            raise ValueError("invalid deposit rate entry")
        for key in ("applicationType", "applicationFrequency", "calculationFrequency"):
            if rate.get(key) is not None and not isinstance(rate[key], str):
                raise ValueError("invalid deposit schedule")
        numeric(rate["rate"])  # Require a finite quoted value, including genuine zero.
        tiers = rate.get("tiers", [])
        if not isinstance(tiers, list) or not all(isinstance(t, dict) for t in tiers):
            raise ValueError("invalid deposit tiers")
        for tier in tiers:
            if not isinstance(tier.get("unitOfMeasure"), str) or not tier["unitOfMeasure"].strip():
                raise ValueError("invalid tier unit")
            try:
                for key in ("minimumValue", "maximumValue"):
                    numeric(tier.get(key))
            except InvalidOperation as exc:
                raise ValueError("invalid tier amount") from exc
    return rates


def quoted_currency(rate, product=None):
    """A product, rate or tier may identify currency. Never default to AUD."""
    codes = set()
    for item in (product or {}, rate, *(rate.get("tiers") or [])):
        code = item.get("currency")
        if code in (None, ""):
            continue
        if not isinstance(code, str) or not re.fullmatch("[A-Z]{3}", code):
            raise ValueError("invalid deposit currency")
        codes.add(code)
    if len(codes) > 1:
        raise ValueError("conflicting deposit currencies")
    return next(iter(codes), None)


def displayed_offer_key(row, section, *, source, product=None):
    # A scalar balance cannot disambiguate multiple bank tiers. A savings
    # term may contain a qualifying condition even for otherwise equal bands.
    try:
        if source:
            tiers = [t for t in row.get("tiers") or [] if t.get("unitOfMeasure") in ("DOLLAR", "AMOUNT")]
            if len(tiers) > 1:
                return None
            tier = tiers[0] if tiers else {}
            bounds = (numeric(tier.get("minimumValue")), numeric(tier.get("maximumValue")))
            if tiers and bounds == (None, None):
                return None
            kind, term = row.get("depositRateType"), row.get("additionalValue")
        else:
            bounds = (numeric(row.get("balance_min")), numeric(row.get("balance_max")))
            kind, term = row.get("rate_type"), row.get("term")
        if not isinstance(kind, str) or not kind.strip() or (term is not None and not isinstance(term, str)):
            return None
        currency = quoted_currency(row, product)
        term = published_term(term)
        if section == "TD":
            payment = displayed_payment(row, term, source=source)
            if kind != "FIXED" or not term or not payment:
                return None
            return kind, term, payment, bounds, currency
        return kind, term, bounds, currency
    except (InvalidOperation, ValueError):
        return None


def source_revision(row, product, published_digest=None, bank_digest=None):
    app_time = row.get("last_updated")
    bank_time = (product or {}).get("lastUpdated")
    if not isinstance(bank_time, str):
        bank_time = None
    times = "missing" if not app_time or not bank_time else "same" if app_time == bank_time else "different"
    revision = "unverified"
    if product and product.get("productId") == row.get("product_id") and all(
        isinstance(d, str) and re.fullmatch(r"[0-9a-f]{64}", d) for d in (published_digest, bank_digest)
    ):
        revision = "same" if published_digest == bank_digest else "different"
    return dict(revision=revision, reportedUpdateTime=times, appUpdated=app_time, bankUpdated=bank_time,
                publishedSourceSha256=published_digest, bankResponseSha256=bank_digest)


def matched_displayed_offer(row, product, section, candidates, revision=None):
    evidence = {"state": "unverified", **(revision or source_revision(row, product))}
    if not product or product.get("productId") != row.get("product_id"):
        return {**evidence, "reason": "product unavailable"}
    key = displayed_offer_key(row, section, source=False)
    matches = candidates.get(key, []) if key else []
    if len(matches) != 1:
        return {**evidence, "reason": "no unique combination of displayed fields", "candidates": len(matches)}
    index, src = matches[0]
    position = published_source_tier(row)
    if position is None:
        return {**evidence, "reason": "occurrence unavailable"}
    if evidence["revision"] == "same" and position != index:
        return {**evidence, "reason": "different occurrence in same response", "candidateIndex": index}
    evidence.update(bankIndex=index, bankRate=src.get("rate"))
    try:
        lhs, rhs = numeric(row.get("rate")), numeric(src.get("rate"))
        if lhs is not None and rhs is not None:
            evidence["state"] = "matches" if lhs == rhs else "differs"
    except InvalidOperation:
        pass
    return evidence


def compare(row, product, section, revision=None):
    result = {"currency": "unspecified", "rate": "unverified", "payment": "unverified" if section == "TD" else "not applicable", "term": "unverified" if section == "TD" else "not applicable", "balance": "unverified"}
    if not product or product.get("productId") != row.get("product_id"):
        return {**result, "identity": "product unavailable"}
    revision = revision or source_revision(row, product)
    if revision["reportedUpdateTime"] != "same":
        return {**result, "identity": "reported update times differ or missing"}
    index = published_source_tier(row)
    variants = product.get("depositRates") or []
    if index is None or index > len(variants):
        return {**result, "identity": "occurrence unavailable"}
    source = variants[index - 1]
    identity = "same source response and occurrence" if revision["revision"] == "same" else "same product, reported update time and occurrence"
    result.update(identity=identity, cdrRate=source.get("rate"), cdrRateType=source.get("depositRateType"))
    try:
        published, bank = quoted_currency(row), quoted_currency(source, product)
    except ValueError as exc:
        return {**result, "currency": "unverified", "currencyReason": str(exc)}
    result.update(appCurrency=published, cdrCurrency=bank)
    if published != bank:
        return {**result, "currency": "differs" if published and bank else "unverified"}
    if published:
        result["currency"] = "matches"
    if source.get("rate") is not None and row.get("rate") is not None:
        try:
            result["rate"] = "matches" if Decimal(str(source["rate"])) == Decimal(str(row["rate"])) else "differs"
        except InvalidOperation:
            pass
    if section == "TD":
        term = published_term(source.get("additionalValue"))
        app_term = published_term(row.get("term"))
        # Both sides must identify the same term before treating two different
        # schedules as equivalent at maturity. Check the bank's own conflicting
        # fields against its disclosed term even when the app term differs.
        payment = payment_state(source, row.get("interest_payment"), term)
        cdr_payment = structured_payment(source)
        if (payment in ("value_present", "payment_frequency_differs") and row.get("interest_payment") != cdr_payment
                and app_term != term):
            payment = "source_payment_unverified"
        result.update(cdrPayment=cdr_payment, cdrApplicationType=source.get("applicationType"),
                      cdrApplicationFrequency=source.get("applicationFrequency"), paymentState=payment,
                      payment={"value_present": "matches", "payment_frequency_differs": "differs"}.get(payment, "unverified"))
        if source.get("depositRateType") == "FIXED" and term and app_term and re.fullmatch(rf"{DURATION}(?:\s*-\s*{DURATION})?", term):
            result.update(cdrTerm=term, term="matches" if app_term == term else "differs")
        else:
            result["term"] = "unverified"
    tiers = [t for t in source.get("tiers") or [] if t.get("unitOfMeasure") in ("DOLLAR", "AMOUNT")]
    # Multiple tiers require a tier-specific binding, unavailable on the v1 rate row.
    if len(tiers) == 1:
        try:
            bounds = (tiers[0].get("minimumValue"), tiers[0].get("maximumValue"))
            lower, upper = (str(v) if isinstance(v, Decimal) else v for v in bounds)
            result.update(cdrMin=lower, cdrMax=upper)
            amounts = tuple(map(numeric, bounds))
            if any(v is not None for v in amounts):
                app = (numeric(row.get("balance_min")), numeric(row.get("balance_max")))
                result["balance"] = "matches" if amounts == app else "differs"
        except InvalidOperation:
            pass
    return result


def collect(core, registry, read, details=None, *, archive=None):
    register = financial_brands(registry)
    products = defaultdict(list)
    for section in ("TD", "Savings"):
        for row in core["sections"][section]["rates"]:
            products[(row["provider"], row["product_id"])].append((section, row))
    hosts = defaultdict(lambda: threading.BoundedSemaphore(2))
    tasks = []
    for (brand, pid), rows in products.items():
        url = product_url(register, brand, pid)
        tasks.append((url, hosts[urlsplit(url or "").netloc], rows))
    def check(task):
        url, limit, rows = task
        product, bank_digest, reason = None, None, "register endpoint unavailable"
        if url:
            try:
                with limit:
                    response = read(url)
                if isinstance(response, bytes):
                    bank_digest = archive.retain(response) if archive else hashlib.sha256(response).hexdigest()
                    prefix = response[:256].removeprefix(b"\xef\xbb\xbf").lstrip().lower()
                    if prefix.startswith((b"<!doctype html", b"<html")):
                        raise ValueError("CDR returned HTML instead of product JSON")
                    response = json.loads(response, parse_float=Decimal)
                deposit_rates(response["data"])
                product = response["data"]
                reason = None
            except (OSError, ArithmeticError, ValueError, KeyError, TypeError, RuntimeError) as exc:
                reason = str(exc)[:200]
        offers = defaultdict(lambda: defaultdict(list))
        for section in {section for section, _ in rows}:
            for index, source in enumerate((product or {}).get("depositRates") or [], 1):
                key = displayed_offer_key(source, section, source=True, product=product)
                if key is not None:
                    offers[section][key].append((index, source))
        positions = Counter(row["rate_index"] for _, row in rows if type(row.get("rate_index")) is int)
        projected = {}

        def inspect_row(section, row):
            key, index = row["product_key"], row.get("rate_index")
            if key not in projected:
                detail = (details or {}).get(key, {})
                original = product if product and product.get("productId") == row["product_id"] else None
                projected[key] = bindings(detail, published_source_digest(detail), original, bank_digest)
            digest, receipts = projected[key]
            receipt, state, conflicts = None, "legacy", []
            if receipts is not None:
                if type(index) is int and positions[index] == 1:
                    receipt = receipts.get(index)
                state = receipt["state"] if receipt else "unverified"
            revision = source_revision(row, product, digest, bank_digest)
            if state not in ("matches", "legacy"):
                if revision["revision"] == "same":
                    revision["revision"] = "unverified"
                # A changed live array or broken pointer cannot identify the
                # original by position. Preserve the independent displayed
                # comparison only for a well-formed, changed response.
                comparison = compare(row, None, section)
                comparison["identity"] = "original occurrence unavailable"
                # Keep contrary price/term evidence blocking. Matching values
                # at an unproven position never receive verification credit.
                probe = compare(row, product, section, revision)
                conflicts = [name for name in CHECKED_FIELDS if probe.get(name) == "differs"]
                displayed = (matched_displayed_offer(row, product, section, offers[section], revision)
                             if receipt and revision["revision"] == "different"
                             else {**revision, "state": "unverified", "reason": comparison["identity"]})
            else:
                comparison = compare(row, product, section, revision)
                displayed = matched_displayed_offer(row, product, section, offers[section], revision)
            return dict(binding=state, sourceBinding=receipt, positionDifferences=conflicts,
                     responseSha256=bank_digest,
                     section=section, provider=row["provider"], product=row["product_name"], key=row["product_key"],
                     index=row.get("rate_index"), source=url, error=reason, appRate=row.get("rate"),
                     appPayment=row.get("interest_payment"), appTerm=row.get("term"), appMin=row.get("balance_min"),
                     appMax=row.get("balance_max"), matchedDisplayedOffer=displayed, **comparison)
        return [inspect_row(section, row) for section, row in rows]
    with ThreadPoolExecutor(max_workers=24) as pool:
        return [r for group in pool.map(check, tasks) for r in group]


def live_bytes(url, versions=(7, 6, 5, 4, 3, 2, 1)):
    # Version negotiation is per data holder. Do not retry missing products.
    import subprocess
    import time
    # Retry a transient transport/gateway response once per product, never
    # once per negotiated version. Fresh processes keep failed bodies separate.
    retries_left = 1
    code = b"000"
    for version in versions:
        while True:
            response = subprocess.run(["curl", "--silent", "--show-error", "--compressed",
                "--proto", "=https", "--connect-timeout", "8",
                "--max-time", "15", "--max-filesize", "8388608", "-H", f"x-v: {version}", "-H", "Accept: application/json",
                "-A", "AustralianRates-Deposit-Audit/1.0", "-w", "\n%{response_code}", "--", url], capture_output=True)
            body, _, code = response.stdout.rpartition(b"\n")
            if response.returncode == 0 and code == b"200":
                return body
            transient = response.returncode in (6, 7, 18, 28, 52, 56) or (
                response.returncode == 0 and code in (b"408", b"500", b"502", b"503", b"504"))
            if not retries_left or not transient:
                break
            retries_left -= 1
            time.sleep(1)
        if response.returncode or code not in (b"400", b"406", b"422"):
            break
    if response.returncode:
        reason = {6: "DNS", 7: "connection", 18: "partial response", 28: "timeout",
                  35: "TLS handshake", 52: "empty response", 56: "receive", 60: "certificate"}.get(
                      response.returncode, "transport")
        raise RuntimeError(f"CDR {reason} failure (curl {response.returncode})")
    raise RuntimeError(f"CDR HTTP {code.decode(errors='replace')}")


def live_read(url, versions=(7, 6, 5, 4, 3, 2, 1)):
    return json.loads(live_bytes(url, versions))


CHECKED_FIELDS = ("rate", "term", "payment", "balance", "currency", "binding")


def report(core, registry, read, details=None, *, archive=None):
    observations = collect(core, registry, read, details, archive=archive)
    by_bank = defaultdict(Counter)
    displayed = Counter()
    for row in observations:
        counts = by_bank[(row["provider"], row["section"])]
        counts["rows"] += 1
        for name in row["positionDifferences"]:
            counts["unconfirmed position differs " + name] += 1
        offer = row["matchedDisplayedOffer"]
        label = "displayed offer " + offer["state"] + " (" + offer.get("revision", "unavailable") + ")"
        counts[label] += 1
        displayed[label] += 1
        for field in CHECKED_FIELDS:
            counts[field + " " + row[field]] += 1
    differences = sum(bool(row["positionDifferences"]) or any(row[k] == "differs" for k in CHECKED_FIELDS)
                      or (row["matchedDisplayedOffer"]["state"] == "differs" and
                          (row["matchedDisplayedOffer"].get("revision") == "same" or row["matchedDisplayedOffer"].get("reportedUpdateTime") == "same")) for row in observations)
    unverified_rates = sum(row["rate"] == "unverified" for row in observations)
    incomplete = sum(any(row[field] == "unverified" for field in CHECKED_FIELDS)
                     or row["matchedDisplayedOffer"]["state"] == "unverified" for row in observations)
    unconfirmed_revision = sum(row["matchedDisplayedOffer"]["revision"] != "same" for row in observations)
    return dict(edition=core["run_date"], unconfirmedSourceRevisionRows=unconfirmed_revision, status="FAIL" if differences else "INCOMPLETE" if incomplete or unconfirmed_revision or not observations else "CHECKED",
        providers=len({row["provider"] for row in observations}), rows=len(observations), differences=differences,
        unverifiedRateRows=unverified_rates, unverifiedOfferRows=incomplete, displayedOfferCounts=dict(displayed), banks=[dict(provider=k[0], section=k[1], **v) for k, v in sorted(by_bank.items())],
        observations=observations)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--retain-responses", type=Path, metavar="NEW_DIRECTORY",
                        help="Keep exact response bodies by SHA-256 in a new private directory outside the checkout")
    args = parser.parse_args()
    out = args.output
    if args.retain_responses and out.resolve().is_relative_to(args.retain_responses.resolve()):
        parser.error('the report must be separate from the response directory')
    try:
        archive = None
        if args.retain_responses:
            from deposit_response_archive import ResponseArchive
            archive = ResponseArchive(args.retain_responses)
        manifest_bytes = transport.fetch(transport.SERVICE + "/app-payload-latest/manifest.json")
        manifest = json.loads(manifest_bytes)
        core = transport.published_asset(manifest, "core")
        register_bytes = transport.fetch(REGISTER, "-H", "x-v: 2")
        registry = json.loads(register_bytes)["data"]
        details = transport.published_asset(manifest, "details")["products"]
        result = report(core, registry, live_bytes, details, archive=archive)
        if archive:
            archive.bind(result, archive.retain(manifest_bytes), archive.retain(register_bytes))
        result["detailsSha256"] = manifest["files"]["details"]["sha256"]
        result["coreSha256"] = manifest["files"]["core"]["sha256"]
    except Exception as exc:
        result = dict(status="INCOMPLETE", error=str(exc))
    out.write_text(json.dumps(result, separators=(",", ":")) + "\n")
    print("All-bank CDR audit:", json.dumps({k: v for k, v in result.items() if k not in ("banks", "observations", "retainedResponses")}))
    sys.exit(0 if result["status"] == "CHECKED" else 1)
