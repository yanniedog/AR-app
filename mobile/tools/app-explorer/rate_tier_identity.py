"""The v1 catalogue strips derived facts, but retains all financial descriptors."""
import json
from pathlib import Path

_PATH = Path(__file__).resolve().parents[2] / "src/contracts/rate-tier-identity-v1.json"
_SPEC = json.loads(_PATH.read_text(encoding="utf-8"))
if _SPEC["version"] != 1:
    raise ValueError("Unsupported rate-tier identity version")
OBSERVATIONS = frozenset(_SPEC["observationFields"])


def tier_identity(row):
    return {k: v for k, v in row.items() if k not in OBSERVATIONS}
