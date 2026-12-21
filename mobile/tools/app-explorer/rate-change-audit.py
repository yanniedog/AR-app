"""Reconcile actual emulator banners with the immutable full-tier archive."""
import base64
import gzip
import hashlib
import json
import math
import re
import subprocess
from collections import Counter
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
import sys
from functools import lru_cache
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from rate_evidence import exact_save_target, visible
from rate_tier_identity import tier_identity

BASE = "https://ar-app-data.jkokavec.workers.dev/v1/release/"

DETAIL_TAP_SECTIONS = {
    "open product from saved rates": ("Mortgage", "Savings", "TD"),
    "open a priced matching account": ("Savings",),
}


def percent(value):
    if value == 0:
        return "0%"
    number = Decimal(str(value))
    precision = Decimal(1).scaleb(number.adjusted() - 2)
    return f"{number.quantize(precision, rounding=ROUND_HALF_UP):f}%"


def intersects_screen(node, size):
    bounds = node.get("bounds")
    if not bounds:
        return False
    left, top, right, bottom = bounds
    width, height = size
    # Android can retain clipped or inverted rectangles for off-screen items.
    return max(0, left) < min(width, right) and max(0, top) < min(height, bottom)


def published_card_candidates(node, capture, core, section, index, keyboard=None):
    label = node.get("text") or node.get("desc") or ""
    rows = [row for row in core["sections"][section]["rates"]
            if row.get("rate_index") == index and label.startswith(
                f"{row.get('product_name')}, {row.get('provider')},")]
    if section == "TD" and len(rows) > 1:
        def unobscured(item):
            if not visible(item, capture["size"], keyboard):
                return False
            left, top, right, bottom = item["bounds"]
            return not keyboard or not (
                left < keyboard[2] and keyboard[0] < right and top < keyboard[3] and keyboard[1] < bottom)

        if unobscured(node):
            # Keep the viewport as clipping evidence even if the keyboard lies
            # over a different part of the scroll region.
            native_nodes = [item for item in capture["nodes"]
                            if unobscured(item) or (item.get("scrollable") and visible(item, capture["size"], keyboard))]
            return exact_save_target(node, native_nodes, rows)
    return rows


def signature(row):
    return json.dumps(tier_identity(row), sort_keys=True)


def archive_moves(core, catalogue):
    days = catalogue["run_dates"]
    calendar = [date.fromisoformat(day) for day in days]
    if (not days or any(parsed.isoformat() != raw for parsed, raw in zip(calendar, days))
            or any((right - left).days != 1 for left, right in zip(calendar, calendar[1:]))):
        raise ValueError("Rate history requires an explicit calendar including missing days")
    result = {}
    for section, tiers in catalogue["sections"].items():
        indexed = {}
        for tier in tiers:
            descriptor = signature(tier["row"])
            indexed[descriptor] = [] if descriptor in indexed else tier["spans"]
        observed = [(row, signature(row)) for row in core["sections"][section]["rates"]]
        multiplicity = Counter(descriptor for _, descriptor in observed)
        for row, descriptor in observed:
            spans = indexed.get(descriptor, []) if multiplicity[descriptor] == 1 else []
            last = move = None
            next_position = 0
            for start, count, values, _ in spans:
                if (type(start) is not int or type(count) is not int or start < next_position or count < 1
                        or start + count > len(days) or not isinstance(values, list) or not values
                        or any(type(n) not in (int, float) or not math.isfinite(n) or n < 0 for n in values)):
                    raise ValueError("Invalid or overlapping historical rate observations")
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


def tapped_offer_identities(step, tag, digest, sections):
    """Resolve an exact card tap without a Rates checkpoint or native offer marker.

    The app shows the lender through displayProviderName, which only changes letter
    case, so the label is matched to the published row case-insensitively."""
    label = step.get("tapped") or ""
    tier = re.search(r", Tier #(\d+)(?:,|$)", label)
    if not tier:
        return set()
    index = int(tier.group(1))
    _, core = publication(tag, digest)
    matches = [
        (tag, digest, section, row["product_key"], index)
        for section in sections
        for row in core["sections"][section]["rates"]
        if type(row.get("rate_index")) is int and row["rate_index"] == index
        and row.get("product_name") and row.get("provider")
        and label.casefold().startswith(f"{row['product_name']}, {row['provider']},".casefold())
    ]
    return set(matches) if len(matches) == 1 else set()


def exact_detail_tap_fallback(step, tag, digest):
    # Both journeys can open an exact offer outside the ordinary Rates
    # checkpoints. Resolve the recorded tap against the checksum-bound core;
    # never carry an earlier, unrelated detail identity into this screen.
    name = step.get("name")
    sections = DETAIL_TAP_SECTIONS.get(name)
    if step.get("route") or not sections:
        return None
    identity = tapped_offer_identities(step, tag, digest, sections)
    if not identity and not step.get("skipped"):
        raise ValueError(f"{step.get('slug') or name}: {name} tap does not resolve to one published offer")
    return identity


def profile_return_identity(parent, steps, identities):
    """Back from Profile may reveal the exact Savings detail already verified here."""
    if [s.get("name") for s in steps] != [
        "open a priced matching account", "restore audit profile",
        "clear audit requirements", "leave savings profile",
    ]:
        return set()
    opened, profile, cleared, returned = steps
    if (profile.get("route") != "/profile" or cleared.get("route") or returned.get("route")
            or returned.get("tapped") or not (cleared.get("tapped") or "").startswith("Clear all saved requirements")
            or any(s.get("activityStartMs") is not None or s.get("error") or s.get("skipped")
                   or s.get("settleTimedOut") or s.get("alive") is not True for s in steps)):
        return set()
    origin = opened.get("slug")
    candidates = identities.get((parent, origin), set())
    if len(candidates) != 1 or next(iter(candidates))[2] != "Savings":
        return set()
    # Never infer identity from a similar label, rate, or Back alone. The
    # original and returning native hierarchies must be byte-for-byte equal.
    paths = []
    for slug in (origin, returned.get("slug")):
        if not re.fullmatch(r"[0-9]+-[a-z0-9-]+", slug or ""):
            return set()
        path = parent / "ui" / (slug + ".nodes.json")
        if not path.is_file() or path.resolve().parent != parent / "ui":
            return set()
        paths.append(path)
    return candidates if paths[0] != paths[1] and paths[0].read_bytes() == paths[1].read_bytes() else set()


def audit(directory):
    capture_days = {}
    capture_keyboards = {}
    reports = []
    for report_file in Path(directory).rglob("report.json"):
        report = json.loads(report_file.read_text())
        parent = report_file.parent.resolve()
        reports.append((parent, report))
        for step in report.get("steps", []):
            captured = step.get("deviceDay")
            if slug := step.get("slug"):
                capture_keyboards[parent, slug] = step.get("keyboardBounds")
                if isinstance(captured, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", captured):
                    capture_days[parent, slug] = date.fromisoformat(captured)
    covered = set()
    offscreen_rate_nodes = 0
    verified_income_plus = set()
    evidence_identities = {}
    identities_by_label = {}
    detail_identities = {}
    sources = {}
    for evidence_file in Path(directory).rglob("rate-evidence.json"):
        evidence = json.loads(evidence_file.read_text())
        source = evidence.get("source", {})
        tag, digest = source.get("tag"), source.get("sha256")
        parent = evidence_file.parent.resolve()
        if evidence.get("captureBinding") != "core_sha256" or not tag or not digest:
            continue
        sources[parent] = (tag, digest)
        for checkpoint in evidence.get("checkpoints", []):
            section, capture = checkpoint.get("section"), checkpoint.get("capture")
            for row in checkpoint.get("rows", []):
                index = row.get("tier")
                if (section in {"Mortgage", "Savings", "TD"} and capture and row.get("label")
                        and row.get("product") and type(index) is int and tag and digest):
                    identity = (tag, digest, section, row["product"], index)
                    evidence_identities.setdefault((parent, capture, row["label"]), set()).add(identity)
                    identities_by_label.setdefault((parent, row["label"]), set()).add(identity)
    category_sections = {
        "RESIDENTIAL_MORTGAGES": "Mortgage",
        "TRANS_AND_SAVINGS_ACCOUNTS": "Savings",
        "TERM_DEPOSITS": "TD",
    }
    for report_parent, report in reports:
        tag, digest = sources.get(report_parent, (None, None))
        if not tag or not digest:
            continue
        active_detail = set()
        steps = report.get("steps", [])
        for position, step in enumerate(steps):
            capture = step.get("slug")
            route = step.get("route") or ""
            if step.get("activityStartMs") is not None:
                active_detail = set()
            if route:
                active_detail = set()
            if route.startswith("/product/"):
                parsed = urlsplit(route)
                product = unquote(parsed.path.removeprefix("/product/"))
                indices = parse_qs(parsed.query).get("ri", [])
                section = category_sections.get(product.split("|")[2] if product.count("|") >= 2 else "")
                if section and len(indices) == 1 and indices[0].isdigit():
                    active_detail = {(tag, digest, section, product, int(indices[0]))}
            tapped = step.get("tapped")
            tapped_identity = identities_by_label.get((report_parent, tapped), set()) if tapped else set()
            sections = DETAIL_TAP_SECTIONS.get(step.get("name"))
            if sections:
                tapped_identity = {identity for identity in tapped_identity if identity[2] in sections}
            if len(tapped_identity) == 1:
                active_detail = tapped_identity
            else:
                fallback = exact_detail_tap_fallback(step, tag, digest)
                if fallback is not None:
                    active_detail = fallback
            if step.get("name") == "leave savings profile":
                # Bind this one return only. Do not revive stale detail state.
                returned = profile_return_identity(report_parent, steps[max(0, position - 3):position + 1],
                                                   detail_identities)
                if returned and capture:
                    detail_identities[report_parent, capture] = returned.copy()
                active_detail = set()
            if capture and active_detail:
                detail_identities.setdefault((report_parent, capture), set()).update(active_detail)
    for file in Path(directory).rglob("*.nodes.json"):
        report_parent = next((parent.resolve() for parent in file.parents
                              if any(saved == parent.resolve() for saved, _ in reports)), None)
        capture = file.name.removesuffix(".nodes.json")
        shown_day = capture_days.get((report_parent, capture))
        keyboard = capture_keyboards.get((report_parent, capture))
        tag, digest = sources.get(report_parent, (None, None))
        hierarchy = json.loads(file.read_text())
        nodes = hierarchy["nodes"]
        size = hierarchy["size"]
        heroes = {}
        observed = {}
        unidentified = []
        selected_heroes = []
        selected_identities = set()
        # Each deposit card keeps its stable button ID. Its native parent carries the
        # exact offer identity and spans that button, including in a clipped list.
        card_offers = [n for n in nodes if n.get("id", "").startswith('["rate-move",')
                       and not (n.get("text") or n.get("desc")) and intersects_screen(n, size)]
        for node in nodes:
            marker = node.get("id", "")
            label = node.get("text") or node.get("desc") or ""
            match = re.search(r"(?:Best advertised|Advertised rate) [↑↓] ", label)
            if ((match or marker == "selected-offer-rate" or marker.startswith('["rate-evidence",'))
                    and not intersects_screen(node, size)):
                offscreen_rate_nodes += 1
                continue
            if marker.startswith('["rate-evidence",'):
                heroes[tuple(json.loads(marker)[1:])] = node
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
                if marker.startswith('["rate-move",'):
                    key = tuple(json.loads(marker)[1:])
                else:
                    candidates = evidence_identities.get((report_parent, capture, label), set())
                    if len(candidates) == 1:
                        key = next(iter(candidates))
                    else:
                        unidentified.append((node, label, match.start(), marker))
                        continue
                observed.setdefault(key, set()).add((label[match.start():].split(", ", 1)[0], shown_day))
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
            elif len(detail_identities.get((report_parent, capture), set())) == 1:
                identity = next(iter(detail_identities[report_parent, capture]))
                heroes[identity] = selected
                selected_identities.add(identity)
            elif len(observed) == 1:
                identity = next(iter(observed))
                heroes.setdefault(identity, selected)
                selected_identities.add(identity)
            elif len(observed) > 1:
                raise ValueError(f"{file.name}: selected-offer hero has ambiguous movement identity")
            else:
                raise ValueError(f"{file.name}: selected-offer hero lacks structured offer identity")
        detail_candidates = detail_identities.get((report_parent, capture), set())
        has_rate_cards = any(re.fullmatch(r"rate-card-(Mortgage|Savings|TD)", node.get("id", ""))
                             for node in nodes)
        if (not heroes and not has_rate_cards and len(detail_candidates) == 1
                and next(iter(detail_candidates))[2] in {"Savings", "TD"}):
            key = next(iter(detail_candidates))
            moves, core = publication(key[0], key[1])
            move = moves.get((key[2], key[3], key[4]))
            selected = [row for row in core["sections"][key[2]]["rates"]
                        if row.get("product_key") == key[3] and row.get("rate_index") == key[4]]
            labels = {node.get("text") or node.get("desc") or "" for node in nodes}
            has_context = len(selected) == 1 and all(
                any(value in label for label in labels)
                for value in (selected[0].get("product_name"), selected[0].get("provider")) if value)
            if move and has_context:
                rate_labels = [node for node in nodes
                               if (node.get("text") or node.get("desc") or "") == "Rate"
                               and intersects_screen(node, size)]
                percentages = [node for node in nodes
                               if re.fullmatch(r"\d+(?:\.\d+)?%", node.get("text") or node.get("desc") or "")
                               and intersects_screen(node, size)]
                matching = []
                for label_node in rate_labels:
                    left, _, right, bottom = label_node["bounds"]
                    below = [node for node in percentages if node["bounds"][1] >= bottom
                             and node["bounds"][0] < right and node["bounds"][2] > left]
                    if below:
                        nearest = min(node["bounds"][1] - bottom for node in below)
                        matching.extend(node for node in below if node["bounds"][1] - bottom == nearest)
                if len({tuple(node["bounds"]) for node in matching}) == 1:
                    heroes[key] = matching[0]
                else:
                    raise ValueError(f"{file.name}: legacy detail hero is missing or ambiguous")
        for node, label, start, marker in unidentified:
            card = re.fullmatch(r"rate-card-(Mortgage|Savings|TD)", marker)
            context = set() if card else (detail_identities.get((report_parent, capture), set()) or set(heroes))
            candidates = (context if len(context) == 1 else
                          identities_by_label.get((report_parent, label), set()))
            tier = re.search(r", Tier #(\d+)(?:,|$)", label)
            if card and tier and tag and digest and (card.group(1) == "TD" or not candidates):
                section, index = card.group(1), int(tier.group(1))
                _, core = publication(tag, digest)
                rows = published_card_candidates(node, hierarchy, core, section, index, keyboard)
                candidates = {(tag, digest, section, rows[0]["product_key"], index)} if len(rows) == 1 else set()
            if len(candidates) != 1:
                raise ValueError(f"{file.name}: movement without offer identity: {label}")
            key = next(iter(candidates))
            observed.setdefault(key, set()).add((label[start:].split(", ", 1)[0], shown_day))
        for identity in heroes.keys() | observed.keys():
            tag, digest, section, product, index = identity
            moves, core = publication(tag, digest)
            key = (section, product, index)
            covered.add(key)
            move = moves.get(key)
            banners = observed.get(identity, set())
            hero = heroes.get(identity, {})
            for banner, shown_day in banners:
                if not move:
                    raise ValueError(f"{key}: no matching archived change for {banner}")
                if shown_day is None:
                    raise ValueError(f"{file.name}: movement date lacks a capture-bound device day")
                _, before, day, after = move
                bps = round((after - before) * 100, 1)
                movement = f"{'↑' if bps > 0 else '↓'} {abs(bps):g} bps"
                seen = date.fromisoformat(day)
                age = (shown_day - seen).days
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
                    if len(selected) == 1:
                        if hero.get("text") != percent(after):
                            raise ValueError(f"{key}: selected Income Plus hero does not match the archive")
                        if core["run_date"] in {"2026-11-28", "2026-11-29"} and move != ("2026-11-23", 5.3, "2026-11-24", 5.5):
                            raise ValueError(f"Unexpected November Income Plus archive endpoints: {move}")
                        verified_income_plus.add((tag, banner))
            if (identity in selected_identities and hero and not banners and section == "TD"
                    and product.split("|")[1:2] == ["3b2158a8-34ee-4cb2-870d-1b741ad6e77e"]):
                if move:
                    raise ValueError(f"{key}: missing advertised change {move}")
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
    if offscreen_rate_nodes:
        print(f"Off-screen rate nodes excluded by native bounds: {offscreen_rate_nodes}")
    if not verified_income_plus:
        raise ValueError("Income Plus regression screen was not verified")
    for tag, banner in sorted(verified_income_plus):
        print(f"Income Plus 12 months monthly | {tag} | {banner}")
    print(f"Exact rate history checked on {len(covered)} distinct emulator offers")


if __name__ == "__main__":
    audit(sys.argv[1])
