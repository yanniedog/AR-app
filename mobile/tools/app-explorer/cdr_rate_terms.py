"""Comparable CDR term and structured payment fields for independent rate audits."""
import re

FREQUENCIES = {"P14D": "fortnightly", "P2W": "fortnightly", "P28D": "four_weekly", "P4W": "four_weekly",
               "P1M": "monthly", "P3M": "quarterly", "P6M": "semi_annually",
               "P12M": "annually", "P1Y": "annually"}


def published_term(value):
    return (' '.join(value.split()) or None) if isinstance(value, str) else None


def _interval(source):
    value = source.get("applicationFrequency")
    if not isinstance(value, str):
        return None
    return re.sub(r"^P0+(?=[1-9]\d*[DMWY]$)", "P", value)


def structured_payment(source):
    if source.get("applicationType") == "MATURITY":
        return "at_maturity"
    if source.get("applicationType") == "PERIODIC":
        return FREQUENCIES.get(_interval(source))
    return None


_PARTS = re.compile(r"P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?", re.IGNORECASE)
_CADENCE = {"fortnightly": (0, 14), "four_weekly": (0, 28), "monthly": (1, 0),
            "quarterly": (3, 0), "semi_annually": (6, 0), "annually": (12, 0)}


# Minimum and maximum lengths of consecutive months over the Gregorian cycle.
_MONTH_DAYS = ((0, 0), (28, 31), (59, 62), (89, 92), (120, 123), (150, 153),
               (181, 184), (212, 215), (242, 245), (273, 276), (303, 306), (334, 337))


def _term_units(value):
    match = _PARTS.fullmatch(value) if isinstance(value, str) else None
    if not match or not any(match.groups()) or any(len(n) > 4 for n in match.groups() if n):
        return None
    years, months, weeks, days = (int(x or 0) for x in match.groups())
    if (match[1] and match[2] and months >= 12) or not (years or months or weeks or days):
        return None
    return (years * 12 + months, weeks * 7 + days)


def displayed_payment(row, term, *, source):
    """Only combine a displayed cadence and maturity for one exact payment."""
    if source:
        payment = structured_payment(row)
        if payment is None and payment_state(row, "at_maturity", term) == "value_present":
            payment = "at_maturity"
        if payment_state(row, payment, term) != "value_present":
            return None
    else:
        payment = row.get("interest_payment")
    if payment == "at_maturity":
        return payment
    if not isinstance(payment, str) or payment not in _CADENCE:
        return None
    return "at_maturity" if _CADENCE[payment] == _term_units(term) else payment


def payment_identity(source):
    interval = _interval(source)
    mode = source.get("applicationType")
    # Only collapse a periodic quote whose first payment falls exactly on
    # the fixed term. Longer, shorter or unknown intervals remain distinct.
    duration = _term_units(source.get("additionalValue"))
    units = _term_units(interval)
    if duration and (mode == "MATURITY" and "applicationFrequency" not in source or
                     mode in ("MATURITY", "PERIODIC") and units == duration):
        return ("MATURITY", duration)
    return (mode if isinstance(mode, str) else None, units or interval)


def _lump_sum(payment, term):
    """Can the first periodic payment only fall on or after maturity at every term/date?"""
    if payment == "at_maturity":
        return True
    return _first_payment_at_maturity(_CADENCE.get(payment), term)


def _first_payment_at_maturity(cadence, term):
    if cadence is None or not isinstance(term, str):
        return None
    results = []
    for endpoint in re.split(r"\s*[-–]\s*", term.strip()):
        duration = _term_units(endpoint)
        if not duration:
            return None
        delta_months = cadence[0] - duration[0]
        delta_days = cadence[1] - duration[1]
        # Gregorian month lengths depend on the start date. Full years span
        # 365-366 days; the remaining months vary with their position. Require a result that
        # holds throughout those bounds. Exact same-unit dates compare directly.
        years, months = divmod(abs(delta_months), 12)
        low, high = 365 * years + _MONTH_DAYS[months][0], 366 * years + _MONTH_DAYS[months][1]
        if delta_months < 0:
            low, high = -high, -low
        if low + delta_days >= 0:
            results.append(True)
        elif high + delta_days < 0:
            results.append(False)
        else:
            results.append(None)
    return results[0] if len(set(results)) == 1 else None


def payment_agrees(source, payment, term):
    """True when a CDR rate pays interest on the published cadence, False when it contradicts it,
    None when either side states no comparable cadence."""
    bank = structured_payment(source)
    interval = _interval(source)
    # Unnamed periodic intervals such as P119D can pay once at the end of
    # this exact term. Keep the bank's raw frequency in the receipt.
    units = _term_units(interval)
    if (bank is None and source.get("applicationType") == "PERIODIC" and units
            and units == _term_units(source.get("additionalValue")) == _term_units(term)):
        bank = "at_maturity"
    if bank is None or payment in (None, "", "unknown"):
        return None
    if bank == payment:
        return True
    term = term or source.get("additionalValue")
    outcomes = (_lump_sum(bank, term), _lump_sum(payment, term))
    if False in outcomes:
        return False
    return None if None in outcomes else True


def payment_state(source, payment, term):
    """Compare explicit payment terms, retaining conflicts within the bank response."""
    bank = structured_payment(source)
    if bank == 'at_maturity' and 'applicationFrequency' in source:
        # Even a cadence without an app label can contradict the maturity
        # claim. Malformed or date-dependent intervals stay unverified.
        units = _term_units(_interval(source))
        relation = _first_payment_at_maturity(units, term or source.get('additionalValue'))
        if relation is None:
            return 'source_payment_unverified'
        if not relation:
            return 'source_payment_conflict'
    if payment == 'fortnightly_or_monthly' and bank in ('fortnightly', 'monthly'):
        terms = ' '.join(str(source.get('additionalInfo') or '').casefold().split())
        if re.fullmatch(r'interest paid\s*[-:]\s*fortnightly or monthly as nominated and balance (?:on|at) maturity\.?', terms):
            return 'value_present'
    agrees = payment_agrees(source, payment, term)
    if agrees is None:
        return 'source_payment_unverified'
    return 'value_present' if agrees else 'payment_frequency_differs'
