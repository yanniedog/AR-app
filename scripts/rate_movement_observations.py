"""Check the selected advertised movement against retained native and dated observations."""

from collections import Counter
from datetime import date, datetime, timedelta
from decimal import Decimal
import hashlib
import json
import re
from urllib.parse import unquote

from market_launch_evidence import RATES_FROM_MARKET, verified_market_launch

NATIVE = re.compile(
    r", Advertised rate ([↑↓]) ([0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?) bps · ([^,]+)"
)


def written_day(label, device_day):
    offset = {"today": 0, "yesterday": 1}.get(label)
    relative = re.fullmatch(r"(\d+) days ago", label)
    if relative:
        offset = int(relative[1])
    if offset is not None:
        return (date.fromisoformat(device_day) - timedelta(days=offset)).isoformat()
    return (
        datetime.strptime(label.replace("Sept ", "Sep "), "%d %b %Y").date().isoformat()
    )


def visible(node, size, keyboard):
    left, top, right, bottom = node["bounds"]
    return (
        node["pkg"] == "com.eyex.australianrates"
        and node["clickable"]
        and node["enabled"]
        and max(0, left) < min(size[0], right)
        and max(0, top) < min(size[1], bottom)
        and not (
            keyboard
            and keyboard[0] <= left < right <= keyboard[2]
            and keyboard[1] <= top < bottom <= keyboard[3]
        )
    )


def native_claims(capture, section, step):
    nodes = [
        node
        for node in capture["nodes"]
        if visible(node, capture["size"], step.get("keyboardBounds"))
    ]
    claims = []
    for node in nodes:
        match = NATIVE.search(node["desc"])
        # The compact Mortgage row exposes its label on a native button
        # without a resource ID. Its Save sibling still names the exact tier.
        compact_mortgage = (
            section == "Mortgage" and node["id"] == "" and node.get("cls") == "Button"
            and not node["desc"].startswith(("Save, ", "Remove, "))
        )
        if not match or not (compact_mortgage or node["id"] == "rate-card-" + section):
            continue
        tier = re.search(r", Tier #(\d+)(?:,|$)", node["desc"])
        top, bottom = node["bounds"][1::2]
        saves = [
            n["id"][len("rate-save:") :].rsplit(":", 1)
            for n in nodes
            if n["id"].startswith("rate-save:")
            and 0 <= n["bounds"][0] - node["bounds"][2] <= (n["bounds"][2] - n["bounds"][0]) / 2
            and top <= sum(n["bounds"][1::2]) / 2 < bottom
        ]
        if not tier or len(saves) != 1 or len(saves[0]) != 2 or saves[0][1] != tier[1]:
            raise ValueError(
                "Selected advertised movement has no unique adjacent native tier identity"
            )
        bps = Decimal(match[2].replace(",", "")) * (1 if match[1] == "↑" else -1)
        claims.append(
            (
                node["desc"],
                unquote(saves[0][0]),
                int(tier[1]),
                written_day(match[3], step.get("deviceDay")),
                bps,
            )
        )
    return claims


def released_witnesses(evidence, steps, read_capture):
    """Account for all explicit advertised movements in the measured native checkpoints."""
    slugs = [check["capture"] for check in evidence["checkpoints"]]
    if not 0 < len(slugs) <= 32 or len(set(slugs)) != len(slugs) or len(steps) > 250:
        raise ValueError("Invalid released session checkpoint population")
    # Independently identify measured destinations from the native session. An
    # omitted checkpoint must not erase its claims from the audit denominator.
    sections = {
        **dict.fromkeys(("open app", RATES_FROM_MARKET, "scroll rates 1", "scroll rates 2",
                        "scroll rates back", "switch to home loans", "restore home loans",
                        "restore rates list after scrolls"), "Mortgage"),
        **dict.fromkeys(("switch to savings", "switch to savings and see a priced account",
                        "open savings search", "verify Macquarie result",
                        "clear query and restore results"), "Savings"),
        **dict.fromkeys(("open term deposits", "verify term deposit rates",
                        "switch to term deposits and see a priced offer"), "TD"),
    }
    if not verified_market_launch(evidence, steps, read_capture):
        raise ValueError("Released Market launch is missing a verified native route receipt")
    if any(s.get("session") and s.get("name") == RATES_FROM_MARKET for s in steps):
        del sections["open app"]
    required = [(s["slug"], sections[s["name"]]) for s in steps
                if s.get("session") and s.get("name") in sections]
    reported = [(check["capture"], check["section"]) for check in evidence["checkpoints"]]
    if not required or Counter(reported) != Counter(required):
        raise ValueError("Reported checkpoints differ from the captured native Rates destinations")
    by_slug = {s["slug"]: s for s in steps}
    expected = set()
    count = 0
    for check in evidence["checkpoints"]:
        slug = check["capture"]
        if not re.fullmatch(r"[\w-]+", slug) or not by_slug.get(slug):
            raise ValueError("Missing native financial checkpoint")
        section = check["section"]
        live = native_claims(read_capture(slug), section, by_slug[slug])
        measured = []
        for row in check["rows"]:
            if not NATIVE.search(row["label"]):
                continue
            movement = row["movement"]
            if (
                row.get("state") != "matched"
                or row.get("field") != "rate"
                or movement.get("basis") != "selected_tier"
            ):
                raise ValueError(
                    "Released advertised movement has an unconfirmed metric or tier"
                )
            measured.append(
                (
                    row["label"],
                    row["product"],
                    row["tier"],
                    written_day(movement["dateLabel"], by_slug[slug].get("deviceDay")),
                    Decimal(str(movement["bps"])),
                )
            )
        if Counter(live) != Counter(measured):
            raise ValueError(
                "Released reader does not account for all native advertised movements"
            )
        expected.update(
            (section, key, tier, day, bps) for _, key, tier, day, bps in live
        )
        count += len(live)
    if not expected:
        raise ValueError("Missing positive advertised movement in released APK")
    receipts = set()
    for movement in evidence["movements"]:
        identity = (
            movement["section"],
            movement["product"],
            movement.get("tier"),
            movement.get("day"),
            Decimal(str(movement["bps"])),
        )
        if identity not in expected:
            continue
        before, after = movement["observations"]
        if (
            identity in receipts
            or movement["state"] != "selected_tier_core_delta_matches"
            or movement.get("basis") != "selected_tier"
            or movement.get("metric") != "rate"
            or (before["day"], after["day"]) != (movement["previous"], movement["day"])
            or before["day"] >= after["day"]
            or not all(
                re.fullmatch("[a-f0-9]{64}", r["sha256"])
                and r["tag"].startswith("app-payload-" + r["day"] + "-r")
                and len(r["tiers"]) == 1
                for r in (before, after)
            )
        ):
            raise ValueError("Missing or ambiguous dated financial observations")
        terms = [
            {
                k: v
                for k, v in r["tiers"][0].items()
                if k not in ("rate_index", "ongoing_rate")
            }
            for r in (before, after)
        ]
        if not terms[0] or terms[0] != terms[1]:
            raise ValueError("Dated movement points use different economic terms")
        actual = (Decimal(after["rate"]) - Decimal(before["rate"])) * 10000
        if abs(actual - identity[-1]) > Decimal("0.05") or actual != Decimal(
            str(movement["observedBps"])
        ):
            raise ValueError(
                "Native advertised change disagrees with the two dated rates"
            )
        receipts.add(identity)
    if receipts != expected:
        raise ValueError(
            "Released audit is missing a dated advertised-movement receipt"
        )
    return {"occurrences": count, "historicalMovements": len(receipts)}


def native_witnesses(directory, output, checkpoints):
    """Retain the original native capture and its complete dated advertised claims."""
    observations = []
    for step in json.loads((directory / "report.json").read_bytes())["steps"]:
        section = checkpoints.get(step["name"])
        if not section:
            continue
        slug = step["slug"]
        if not re.fullmatch(r"[\w-]+", slug):
            raise ValueError("Invalid checkpoint filename")
        nodes = (directory / "ui" / (slug + ".nodes.json")).read_bytes()
        claims = native_claims(json.loads(nodes), section, step)
        if not claims:
            continue
        png = (directory / "screens" / (slug + ".png")).read_bytes()
        if not png.startswith(b"\x89PNG\r\n\x1a\n"):
            raise ValueError("Native movement screenshot missing")
        (output / (slug + ".nodes.json")).write_bytes(nodes)
        (output / (slug + ".png")).write_bytes(png)
        observations.append(
            {
                "capture": slug,
                "section": section,
                "pngSha256": hashlib.sha256(png).hexdigest(),
                "nodeSha256": hashlib.sha256(nodes).hexdigest(),
                "claims": [
                    {
                        "description": label,
                        "product": key,
                        "tier": tier,
                        "day": day,
                        "bps": str(bps),
                    }
                    for label, key, tier, day, bps in claims
                ],
            }
        )
    if not observations:
        raise ValueError(
            "Missing positive native advertised movement on the paired candidate"
        )
    return observations
