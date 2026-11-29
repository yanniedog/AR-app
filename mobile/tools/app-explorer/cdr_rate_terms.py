"""Comparable CDR term and structured payment fields for independent rate audits."""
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
