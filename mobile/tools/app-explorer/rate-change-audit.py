"""Reconcile actual emulator banners with the immutable full-tier archive."""
import base64
import gzip
import hashlib
import json
import math
import re
import subprocess
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
import sys
from functools import lru_cache
from pathlib import Path

BASE = "https://ar-app-data.jkokavec.workers.dev/v1/release/"
OBSERVATIONS = {"rate", "comparison_rate", "ongoing_rate", "last_updated", "rate_index",
                "exact_alert_eligible", "bank_rate_tier"}


def percent(value):
    if value == 0:
        return "0%"
    number = Decimal(str(value))
    precision = Decimal(1).scaleb(number.adjusted() - 2)
    return f"{number.quantize(precision, rounding=ROUND_HALF_UP):f}%"


def signature(row):
    return json.dumps({k: v for k, v in row.items() if k not in OBSERVATIONS}, sort_keys=True)


def archive_moves(core, catalogue):
    days = catalogue["run_dates"]
    result = {}
    for section, tiers in catalogue["sections"].items():
        indexed = {}
        for tier in tiers:
            descriptor = signature(tier["row"])
            indexed[descriptor] = [] if descriptor in indexed else tier["spans"]
        for row in core["sections"][section]["rates"]:
            spans = indexed.get(signature(row), [])
            last = move = None
            next_position = 0
            for start, count, values, _ in spans:
                if start != next_position or len(values) != 1:
                    last = move = None
                next_position = start + count
                if len(values) == 1:
                    value = round(values[0], 9)
                    if last is not None and last != value:
                        move = (days[start - 1], last, days[start], value)
                    last = value
            key = (section, row["product_key"], row.get("rate_index"))
            try:
                current = float(row.get("rate"))
            except (TypeError, ValueError):
                current = None
            if current is None or isinstance(row.get("rate"), bool) or not math.isfinite(current):
                result[key] = None
                continue
            if current <= 1:
                current *= 100
            valid = move and days[next_position - 1] == core["run_date"] and abs(last - current) < 1e-7
            result[key] = move if valid and key not in result else None
    return result


def checked(data, digest):
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError("Historical source checksum mismatch")
    return data


@lru_cache(maxsize=2)
def publication(tag, digest):
    if not re.fullmatch(r"app-payload-\d{4}-\d{2}-\d{2}(?:-r\d+)?", tag or ""):
        raise ValueError(f"Unpinned publication {tag}")
    def read(name):
        if "/" in name:
            raise ValueError("Invalid asset name")
        return subprocess.check_output(["curl", "--fail", "--silent", "--show-error", "--location",
                                        "--retry", "2", "--max-time", "60", BASE + tag + "/" + name])
    manifest = json.loads(read("manifest.json"))
    def asset(desc):
        return json.loads(gzip.decompress(checked(read(desc["name"]), desc["sha256"])))
    core_desc = manifest["files"]["core"]
    if core_desc["sha256"] != digest:
        raise ValueError("Emulator and archive core editions differ")
    core = asset(core_desc)
    descriptor = manifest.get("bank_rate_history_catalogue") or manifest["bank_rate_history_catalogue_packed"]
    archive = asset(descriptor["file"])
    if archive["core_sha256"] != digest:
        raise ValueError("Catalogue belongs to a different core")
    envelope = archive["catalogue"]
    data = checked(gzip.decompress(base64.b64decode(envelope["gzip_base64"])), envelope["sha256"])
    catalogue = json.loads(data)
    if "format" in catalogue:
        decoder = Path(__file__).with_name("unpack-rate-history.mjs")
        catalogue = json.loads(subprocess.check_output(["node", str(decoder)], input=data, timeout=120))
    moves = archive_moves(core, catalogue)
    published = core.get("exact_rate_moves")
    if published is not None:
        actual = {(sec, product, int(index)): move for sec, products in published.items()
                  for product, items in products.items() for index, move in items.items()}
        expected = {key: move for key, move in moves.items() if move and type(key[2]) is int}
        if actual.keys() != expected.keys():
            raise ValueError(f"Incomplete or spurious movements in {tag}: {len(actual.keys() ^ expected.keys())} offers")
        for key, (prior, before, day, after) in expected.items():
            recorded = actual[key]
            if (recorded[0] != prior or recorded[2] != day or
                    abs(recorded[1] * 100 - before) > 1e-7 or abs(recorded[3] * 100 - after) > 1e-7):
                raise ValueError(f"{key}: published {recorded}, archive {expected[key]}")
        print(f"{tag}: reconciled {len(expected)} changes across {len(moves)} catalogue rows")
    return moves, core


def audit(directory):
    device_day = date.fromisoformat(subprocess.check_output(
        ["adb", "shell", "date", "+%Y-%m-%d"], text=True, timeout=10).strip())
    covered = set()
    verified_income_plus = set()
    for file in Path(directory).rglob("*.nodes.json"):
        nodes = json.loads(file.read_text())["nodes"]
        heroes = {}
        observed = {}
        selected_heroes = []
        selected_identities = set()
        # Each deposit card keeps its stable button ID. Its native parent carries the
        # exact offer identity and spans that button, including in a clipped list.
        card_offers = [n for n in nodes if n.get("id", "").startswith('["rate-move",')
                       and not (n.get("text") or n.get("desc")) and n.get("bounds")]
        for node in nodes:
            marker = node.get("id", "")
            label = node.get("text") or node.get("desc") or ""
            match = re.search(r"(?:Best advertised|Advertised rate) [↑↓] ", label)
            if marker.startswith('["rate-evidence",'):
                _, tag, digest, section, product, index = json.loads(marker)
                heroes[tag, digest, section, product, index] = node
            elif marker == "selected-offer-rate":
                selected_heroes.append(node)
            if match:
                if marker in ("rate-card-Savings", "rate-card-TD") and node.get("bounds"):
                    left, top, right, bottom = node["bounds"]
                    parents = {n["id"] for n in card_offers if n["bounds"][0] <= left
                               and n["bounds"][1] <= top and n["bounds"][2] >= right
                               and n["bounds"][3] >= bottom}
                    if len(parents) == 1:
                        marker = parents.pop()
                if not marker.startswith('["rate-move",'):
                    raise ValueError(f"{file.name}: movement without offer identity: {label}")
                key = tuple(json.loads(marker)[1:])
                observed.setdefault(key, set()).add(label[match.start():].split(", ", 1)[0])
        if len(selected_heroes) > 1:
            raise ValueError(f"{file.name}: multiple selected-offer heroes")
        # Exact-rate routes use a stable short selector that survives Android's
        # resource-id normalisation. Bind it to the unique structured movement
        # on the same screen before reconciling the archived offer identity.
        if selected_heroes:
            selected = selected_heroes[0]
            selected_bounds = selected.get("bounds")
            structured = []
            if selected_bounds:
                left, top, right, bottom = selected_bounds
                structured = [
                    identity for identity, node in heroes.items()
                    if node.get("bounds")
                    and node["bounds"][0] <= left and node["bounds"][1] <= top
                    and node["bounds"][2] >= right and node["bounds"][3] >= bottom
                ]
            if len(structured) == 1:
                identity = structured[0]
                heroes[identity] = selected
                selected_identities.add(identity)
            elif len(structured) > 1:
                raise ValueError(f"{file.name}: selected-offer hero has ambiguous structured identity")
            elif len(observed) == 1:
                identity = next(iter(observed))
                heroes.setdefault(identity, selected)
                selected_identities.add(identity)
            elif len(observed) > 1:
                raise ValueError(f"{file.name}: selected-offer hero has ambiguous movement identity")
            else:
                raise ValueError(f"{file.name}: selected-offer hero lacks structured offer identity")
        for identity in heroes.keys() | observed.keys():
            tag, digest, section, product, index = identity
            moves, core = publication(tag, digest)
            key = (section, product, index)
            covered.add(key)
            move = moves.get(key)
            banners = observed.get(identity, set())
            hero = heroes.get(identity, {})
            for banner in banners:
                if not move:
                    raise ValueError(f"{key}: no matching archived change for {banner}")
                _, before, day, after = move
                bps = round((after - before) * 100, 1)
                movement = f"{'↑' if bps > 0 else '↓'} {abs(bps):g} bps"
                seen = date.fromisoformat(day)
                age = (device_day - seen).days
                when = ("today" if age <= 0 else "yesterday" if age == 1 else
                        f"{age} days ago" if age < 7 else f"{seen.day} {seen:%b %Y}")
                expected = f"Advertised rate {movement} · {when}"
                if hero or " → " in banner:
                    expected += f" · {percent(before)} → {percent(after)}"
                # Android ICU versions use both shortened and full spellings for these months.
                canonical = banner.replace("June ", "Jun ").replace("July ", "Jul ").replace("Sept ", "Sep ")
                if expected != canonical:
                    raise ValueError(f"{key}: {banner}; archive {move}")
                if hero and section == "TD" and product.split("|")[1:2] == ["3b2158a8-34ee-4cb2-870d-1b741ad6e77e"]:
                    selected = [r for r in core["sections"][section]["rates"] if r.get("product_key") == product
                                and r.get("rate_index") == index and r.get("term") == "P12M"
                                and r.get("interest_payment") == "monthly"]
                    if len(selected) == 1 and hero.get("text") == percent(after):
                        if core["run_date"] == "2026-11-28" and move != ("2026-11-23", 5.3, "2026-11-24", 5.5):
                            raise ValueError(f"Unexpected November Income Plus archive endpoints: {move}")
                        verified_income_plus.add((tag, banner))
            if (identity in selected_identities and hero and not banners and section == "TD"
                    and product.split("|")[1:2] == ["3b2158a8-34ee-4cb2-870d-1b741ad6e77e"]):
                selected = [r for r in core["sections"][section]["rates"] if r.get("product_key") == product
                            and r.get("rate_index") == index and r.get("term") == "P12M"
                            and r.get("interest_payment") == "monthly"]
                if len(selected) != 1:
                    raise ValueError(f"{key}: selected Income Plus offer is not unique")
                current = selected[0].get("rate")
                try:
                    current = float(current)
                except (TypeError, ValueError):
                    current = None
                if current is None or isinstance(selected[0].get("rate"), bool) or not math.isfinite(current):
                    raise ValueError(f"{key}: selected Income Plus rate is invalid")
                if current <= 1:
                    current *= 100
                if hero.get("text") != percent(current):
                    raise ValueError(f"{key}: selected Income Plus hero does not match the verified offer")
                verified_income_plus.add((tag, "no movement badge"))
            if (hero and move and hero.get("text") == percent(move[3]) and not banners
                    and identity not in selected_identities):
                raise ValueError(f"{key}: missing advertised change {move}")
    if not verified_income_plus:
        raise ValueError("Income Plus regression screen was not verified")
    for tag, banner in sorted(verified_income_plus):
        print(f"Income Plus 12 months monthly | {tag} | {banner}")
    print(f"Exact rate history checked on {len(covered)} distinct emulator offers")


if __name__ == "__main__":
    audit(sys.argv[1])
