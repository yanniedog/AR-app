"""Comparable CDR term and structured payment fields for independent rate audits."""
import re

FREQUENCIES = {"P14D": "fortnightly", "P2W": "fortnightly", "P28D": "four_weekly", "P4W": "four_weekly",
               "P1M": "monthly", "P3M": "quarterly", "P6M": "semi_annually",
               "P12M": "annually", "P1Y": "annually"}


def published_term(value):
    return (' '.join(value.split()) or None) if isinstance(value, str) else None


def structured_payment(source):
    if source.get("applicationType") == "MATURITY":
        return "at_maturity"
    if source.get("applicationType") == "PERIODIC":
        return FREQUENCIES.get(source.get("applicationFrequency"))
    return None


PERIOD_MONTHS = {"fortnightly": 14 / 30, "four_weekly": 28 / 30, "monthly": 1, "quarterly": 3,
                 "semi_annually": 6, "annually": 12}
_DURATION = re.compile(r"P(?:\d+(?:\.\d+)?[YMWD])+", re.IGNORECASE)
_PART = re.compile(r"(\d+(?:\.\d+)?)([YMWD])", re.IGNORECASE)
_UNIT_MONTHS = {"D": 1 / 30, "W": 7 / 30, "M": 1, "Y": 12}


def duration_months(value):
    """Longest ISO duration in a CDR term or frequency, in months. Each duration sums its
    components (P1Y6M is 18); a range uses its upper bound."""
    if not isinstance(value, str):
        return None
    spans = [sum(float(n) * _UNIT_MONTHS[unit.upper()] for n, unit in _PART.findall(token))
             for token in _DURATION.findall(value)]
    return max(spans) if spans else None


def _lump_sum(payment, term_months):
    # One payment at or after the end of the term is interest at maturity. The 5% allowance only
    # absorbs calendar conversion (P12M against P365D); it never spans a second payment period.
    if payment == "at_maturity":
        return True
    period = PERIOD_MONTHS.get(payment)
    return period is not None and term_months is not None and period >= term_months * 0.95


def payment_agrees(source, payment, term):
    """True when a CDR rate pays interest on the published cadence, False when it contradicts it,
    None when either side states no comparable cadence."""
    bank = structured_payment(source)
    if bank is None or payment in (None, "", "unknown"):
        return None
    if bank == payment:
        return True
    months = duration_months(term) or duration_months(source.get("additionalValue"))
    return _lump_sum(bank, months) and _lump_sum(payment, months)
