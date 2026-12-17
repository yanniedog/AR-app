"""Native changed-behavior checks for the restricted Savings profile and TCU balance scopes."""

from __future__ import annotations

import json
import re
import time
from decimal import Decimal
from pathlib import Path
from urllib.parse import quote, unquote

from paired_financial_android import Native, bounds

# December 3 bank responses independently reconciled to the on-device occurrences.
WAW = {
    "S18_Inactive": (
        "Club and Community Transact",
        "c874c073e14fd971db4ea8ae9e880635a590d29c40311593829e44791656d1e5",
    ),
    "WAW_Club_and_Community_Transact": (
        "WAW Club and Community Transact",
        "c8213735630e9e6c503a3dcc08284eca7e2e9b30bfd15f5b0e12303fd0906f91",
    ),
    "WAW_Disability_Support": (
        "Disability Support",
        "414c53a61828530ac004b857559d0f6afeb43e77883923d509c1a356350c1ac3",
    ),
    "WAW_Youth_Transact": (
        "Youth Transact",
        "db5acffc90d22eb72e9dcccd4fdc186a8f32e5a2ba61e197725ec53781d47d5a",
    ),
}
S4_NAME = "S4 Family/Clan/Group Account"
S4 = "Traditional Credit Union|TCU004|TRANS_AND_SAVINGS_ACCOUNTS|" + S4_NAME
REQUIREMENTS = ("Card access", "PayID", "Unlimited transactions", "Bill payment")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def text(node):
    return node.get("text") or node.get("content-desc") or ""


def button(frame, label):
    return next(
        (
            n
            for n in frame.nodes
            if n.get("clickable") == "true" and (n.get("content-desc") == label or n.get("text") == label)
        ),
        None,
    )


def separate_option_bounds(rectangles):
    ordered = sorted(rectangles, key=lambda rect: rect[1])
    return (all(left < right and top < bottom for left, top, right, bottom in ordered)
            and all(first[3] <= second[1] for first, second in zip(ordered, ordered[1:])))


def texts(frame):
    return {n.get("text") for n in frame.nodes if n.get("text")}


def evidence(frame):
    return {"nativeXml": frame.xml_path.name, "screenshot": frame.png_path.name}


def seek(native, name, match, direction="down", pages=25):
    for _ in range(pages):
        frame = native.wait(name, lambda frame: len(frame.nodes) > 0)
        value = match(frame)
        if value is not None and value is not False:
            return frame, value
        require(not frame.ime_visible, f"{name}: keyboard obscures scrolling")
        native.scroll(frame, direction)
    raise ValueError(f"{name}: native target was not visible after scrolling")


def tap(native, name, selector):
    frame = native.wait(name, lambda f: selector(f) is not None)
    native.tap(selector(frame))
    return frame


def occurrence(core, key, index):
    matched = [
        r
        for r in core["sections"]["Savings"]["rates"]
        if r.get("product_key") == key and r.get("rate_index") == index
    ]
    require(len(matched) == 1, f"Pinned edition must identify exactly one occurrence: {key} tier {index}")
    return matched[0]


def txt_frame(native, name, labels, timeout=60):
    return native.wait(name, lambda f: set(labels) <= texts(f) and not f.ime_visible, timeout=timeout)


def visible_rate_percent(nodes):
    observed = [
        node.get("text")[:-1] for node in nodes
        if node.get("resource-id") == "compact-primary-rate"
        and re.fullmatch(r"[0-9]+(?:\.[0-9]+)?%", node.get("text", ""))
    ]
    require(len(observed) == 1, "Exactly one legible advertised rate is required")
    return observed[0]


def profile_catalogue_ready(frame):
    # Feature controls can render before core. The subsequent attribute rows
    # move Savings features down, leaving Repayment at the old tap location.
    return any(frame.find(rid=rid, clickable="true") is not None for rid in (
        "profile:Mortgage:loanPurposes:open",
        "profile:Mortgage:repaymentTypes:open",
        "profile:Savings:depositKinds:open",
    ))


def restricted_profile(native, core):
    expected = {
        f"bankWAW|{code}|TRANS_AND_SAVINGS_ACCOUNTS|{name}": (name, digest)
        for code, (name, digest) in WAW.items()
    }
    for key in expected:
        require(
            Decimal(str(occurrence(core, key, 1)["rate"])) == Decimal("0.0001"),
            f"Pinned price differs from independent December 3 bank receipt for {key}",
        )
    native.open_initial("/profile")
    native.wait("profile-ready", profile_catalogue_ready, timeout=120)
    _, feature_control = seek(
        native,
        "account-features",
        lambda f: f.find(rid="profile:Savings:accountFeatures:open", clickable="true"),
    )
    native.tap(feature_control)
    checked = {}
    for label in REQUIREMENTS:
        name = label.lower().replace(" ", "-")
        frame = native.wait(name, lambda f: button(f, label) is not None)
        control = button(frame, label)
        if control.get("checked") != "true":
            native.tap(control)
        confirmed = native.wait(
            name + "-checked",
            lambda f: button(f, label) is not None and button(f, label).get("checked") == "true",
        )
        checked[label] = evidence(confirmed)
    tap(native, "save-features", lambda f: button(f, "Done"))
    native.wait("four-saved", lambda f: "Savings · Saved requirements 4" in texts(f))
    _, kinds = seek(
        native, "deposit-kind", lambda f: f.find(rid="profile:Savings:depositKinds:open", clickable="true")
    )
    native.tap(kinds)
    # A frame may expose the final option bounds while the visible sheet is animating.
    # Wait for both adjacent choices to settle before issuing the single selection tap.
    positions, stable_since = None, None

    def settled_options(frame):
        nonlocal positions, stable_since
        options = [button(frame, choice) for choice in ("Any", "Ongoing", "Bonus rate", "Introductory")]
        if frame.ime_visible or any(option is None for option in options):
            positions, stable_since = None, None
            return False
        current = tuple(bounds(option) for option in options)
        if not separate_option_bounds(current):
            positions, stable_since = None, None
            return False
        if current != positions:
            positions, stable_since = current, time.monotonic()
            return False
        return time.monotonic() - stable_since >= 1.5

    options_frame = native.wait("ongoing", settled_options)
    native.tap(button(options_frame, "Ongoing"))
    saved = txt_frame(native, "five-saved", ["Savings · Saved requirements 5"])
    native.open("/browse?section=Savings")
    native.wait("rates-ready", lambda f: "Savings" in texts(f) and not f.ime_visible, timeout=120)
    # The standard view must itself expose the four rows. Never tap the broader search action.
    summary_frame, summary = seek(
        native,
        "restricted-summary",
        lambda f: next((n for n in f.nodes if n.get("text") == "Outside standard view · 4"), None),
    )
    found = {}
    # Large default swipes can skip a mid-list WAW row (Disability Support). Hunt
    # with a shorter span down then up so each preview card enters the tree.
    for direction in ("down", "up"):
        for _ in range(32):
            frame = native.wait("restricted-cards", lambda frame: len(frame.nodes) > 0)
            for container in frame.nodes:
                if container.get("resource-id") != "compact-product-row":
                    continue
                left, top, right, bottom = bounds(container)
                nodes = [
                    node for node in frame.nodes
                    if (box := bounds(node))[0] >= left and box[1] >= top and box[2] <= right and box[3] <= bottom
                ]
                saves = [n for n in nodes if n.get("resource-id", "").startswith("rate-save:")]
                names = [n for n in nodes if n.get("resource-id") == "compact-product-name"]
                cards = [n for n in nodes if n.get("resource-id") == "rate-card-Savings"]
                # A row clipped at the viewport edge can expose rate-card without
                # rate-save / compact-product-name or the primary percentage node.
                if not cards:
                    continue
                require(len(cards) == 1, "Ambiguous native product occurrence")
                label = cards[0].get("content-desc", "")
                if saves:
                    require(len(saves) == 1, "Ambiguous native product occurrence")
                    raw = saves[0].get("resource-id")[len("rate-save:") :]
                    encoded, tier = raw.rsplit(":", 1)
                    key = unquote(encoded)
                    require(key in expected and tier == "1", f"Unexpected restricted occurrence: {raw}")
                else:
                    matched = [
                        candidate
                        for candidate, (product_name, _) in expected.items()
                        if product_name in label and "bankWAW" in label
                    ]
                    if len(matched) != 1:
                        continue
                    key = matched[0]
                if names:
                    require(len(names) == 1, "Ambiguous native product occurrence")
                name, digest = expected[key]
                if names:
                    require(names[0].get("text") == "bankWAW · " + name, f"Incorrect restricted product name: {key}")
                else:
                    require(
                        name in label and "bankWAW" in label,
                        f"Incorrect restricted product name: {key}",
                    )
                group = (
                    "Youth"
                    if name == "Youth Transact"
                    else "Pensioners" if name == "Disability Support" else "Membership"
                )
                require(
                    "Tier #1" in label and "Ongoing" in label and f"{group} · Eligibility unverified" in label,
                    f"Missing restricted occurrence facts: {label}",
                )
                if group == "Membership":
                    require("Non-standard" in label, f"Missing non-standard membership label: {label}")
                rate = re.search(r"(?:^|, )Rate (\d+(?:\.\d+)?)%(?:,|$)", label)
                require(
                    rate is not None and Decimal(rate[1]) == Decimal("0.01"),
                    f"Wrong displayed bank rate: {label}",
                )
                percent = rate[1]
                if any(n.get("resource-id") == "compact-primary-rate" for n in nodes):
                    percent = visible_rate_percent(nodes)
                    require(
                        Decimal(percent) == Decimal(rate[1]),
                        "Native visible percentage differs from the advertised bank rate",
                    )
                found[key] = {
                    "productKey": key,
                    "rateIndex": 1,
                    "advertisedPercent": percent,
                    "eligibilityGroup": group,
                    "bankResponseSha256": digest,
                    **evidence(frame),
                }
            if set(found) == set(expected):
                return {
                    "savedFeatures": checked,
                    "depositKind": "Ongoing",
                    "savedConfirmation": evidence(saved),
                    "previewHeading": text(summary),
                    "previewEvidence": evidence(summary_frame),
                    "occurrences": list(found.values()),
                }
            native.scroll(frame, direction, span=0.18)
    raise ValueError(
        "Missing restricted native occurrences: " + ", ".join(sorted(set(expected) - set(found)))
    )


def enter(native, name, description, value):
    def select(f):
        return next(
            (
                n
                for n in f.nodes
                if n.get("class") == "android.widget.EditText"
                and n.get("content-desc") == description
                and bounds(n)[3] - bounds(n)[1] >= 35
            ),
            None,
        )

    _, field = seek(native, name, select)
    native.tap(field)
    if name == "entered-balance":
        keyboard = native.wait(name + "-keyboard", lambda f: f.ime_visible)
        if select(keyboard) is None and bounds(field)[3] > keyboard.ime_top:
            # On tall displays the native keyboard can cover the Balance field
            # it just focused. Scroll using only the visible calculator area.
            for _ in range(3):
                native.scroll(keyboard)
                keyboard = native.snapshot(name + "-reveal")
                require(keyboard.ime_visible, "Balance lost its keyboard during the reveal")
                if select(keyboard) is not None:
                    break
    focused = native.wait(
        name + "-focused",
        lambda f: f.ime_visible and select(f) is not None and select(f).get("focused") == "true",
    )
    current = select(focused).get("text", "")
    if current != value:
        require(
            re.fullmatch(r"[0-9.,]{0,16}", current) is not None, f"Unexpected calculator input: {current}"
        )
        native.key("KEYCODE_MOVE_END")
        for _ in current:
            native.key("KEYCODE_DEL")
        native.type_text(value)
    native.wait(name + "-typed", lambda f: select(f) is not None and select(f).get("text") == value)
    native.key("KEYCODE_BACK")
    return native.wait(
        name + "-entered",
        lambda f: not f.ime_visible and select(f) is not None and select(f).get("text") == value,
    )


def verified_facts(frame, expected):
    coords = {}
    for label, value in expected.items():
        # Product detail can repeat a sticky fact row in the accessibility tree
        # (same label/value further down the viewport). Accept the uppermost
        # horizontally aligned pair instead of requiring a unique label node.
        candidates = []
        for node in frame.nodes:
            if node.get("text") != label:
                continue
            x1, y1, x2, y2 = bounds(node)
            matched = [
                n
                for n in frame.nodes
                if n.get("text") == value and bounds(n)[0] >= x2 and abs(bounds(n)[1] - y1) <= 6
            ]
            if len(matched) != 1 or x2 - x1 < 40 or y2 - y1 < 20:
                continue
            value_box = bounds(matched[0])
            # Reject 1px-tall clipped rows at the fold; keep scrolling until the
            # label and value are both readable in the product ScrollView.
            if value_box[2] - value_box[0] < 40 or value_box[3] - value_box[1] < 20:
                continue
            candidates.append((y1, x1, y2, x2, matched[0]))
        if not candidates:
            return False
        candidates.sort()
        y1, x1, y2, x2, value_node = candidates[0]
        coords[label] = {
            "value": value,
            "labelBounds": [x1, y1, x2, y2],
            "valueBounds": list(bounds(value_node)),
        }
    return coords


def tcu_scope(native, core):
    source = occurrence(core, S4, 2)
    require(
        Decimal(str(source["rate"])) == Decimal("0.0225")
        and str(source.get("balance_min")) == "1000"
        and str(source.get("balance_max")) == "0",
        "The independent S4 tier-2 bank evidence no longer matches this edition",
    )
    scope = source.get("balance_scope_evidence")
    if scope is None:
        expected = {
            "Listed balance": "Minimum balance $1000 · Unverified · Maximum balance $0 · Unverified",
            "Bank brochure balance": "Unverified",
            "Balance scope": "Unverified",
        }
    else:
        require(
            scope.get("status") == "conflict"
            and scope.get("minimumStatus") == "conflict"
            and scope.get("maximumStatus") == "unverified"
            and scope["cdr"]["sourcePointer"] == "/data/depositRates/1/tiers/0"
            and scope["cdr"]["minimum"] == "1000"
            and scope["cdr"]["maximum"] == "0"
            and scope["cdr"]["sourceSha256"]
            == "48ccf128791c5ce4b4db27d89e5f34f9bd9efc84a42db4553765d9e3aaea8f44"
            and scope["retail"]["sha256"]
            == "9b8019b09b8ef50ea46a4057b28b0430dfc73346b38053e4546eaff4197dd5e2"
            and scope["retail"]["minimum"] == "10000"
            and scope["retail"]["maximum"] is None
            and scope["retail"]["maximumKind"] == "open"
            and scope["retail"]["page"] == 2,
            "The S4 source contract differs from the independent CDR and brochure receipts",
        )
        expected = {
            "CDR balance": "≥$1000 · Maximum balance $0 · Unverified",
            "Bank brochure balance": "≥$10000 · No upper limit",
            "Balance scope": "Unverified",
        }
    native.open_initial("/product/" + quote(S4, safe="") + "?ri=2")
    product = txt_frame(native, "s4-product", [S4_NAME, "Advertised rate", "2.25%"], timeout=150)
    details_frame, toggle = seek(
        native,
        "rate-details",
        lambda f: (
            button(f, "Show Rate details")
            if button(f, "Show Rate details") is not None
            else button(f, "Hide Rate details")
        ),
    )
    if toggle.get("content-desc") == "Show Rate details":
        native.tap(toggle)
    # CDR/brochure balance rows sit mid-product; prefer short spans so a clipped
    # CDR label is not jumped past before Bank brochure balance appears.
    facts, observed = None, None
    for direction in ("down", "up"):
        for _ in range(28):
            frame = native.wait("s4-source-scopes", lambda f: len(f.nodes) > 0)
            observed = verified_facts(frame, expected)
            if observed:
                facts = frame
                break
            native.scroll(frame, direction, span=0.16)
        if facts is not None:
            break
    require(facts is not None and observed, "s4-source-scopes: native target was not visible after scrolling")
    # The unhydrated product can already display its receipt action. Late details
    # insert extra rows and move that action below the finger. Wait for this
    # exact product's source-backed absence of eligibility criteria first.
    for _ in range(4):
        field, _ = seek(native, "s4-eligibility-field", lambda f: "Eligibility" in texts(f))
        if verified_facts(field, {"Eligibility": "Not published"}):
            break
        hydrated = native.wait(
            "s4-hydrated-eligibility",
            lambda f: "Eligibility" not in texts(f) or verified_facts(f, {"Eligibility": "Not published"}),
            timeout=120,
        )
        if verified_facts(hydrated, {"Eligibility": "Not published"}):
            break
        # A taller hydrated row can push Eligibility below the viewport. Locate
        # it again with real scrolling before accepting its native value.
    else:
        raise ValueError("Could not locate the hydrated S4 eligibility fact")
    _, receipt_button = seek(native, "receipt-button", lambda f: button(f, "Negotiation summary"))
    native.tap(receipt_button)
    receipt = txt_frame(
        native, "s4-receipt", [S4_NAME, "2.25%", "Tier: 2 · Observed: " + display_day(core["run_date"])]
    )
    # Reopen the exact row at its top. Returning from the receipt can restore and
    # then reflow the product scroll offset while its inputs hydrate.
    native.open("/product/" + quote(S4, safe="") + "?ri=2")
    native.wait("reopened-exact-product", lambda frame: S4_NAME in texts(frame) and button(frame, "Calculate") is not None,
                timeout=120)
    seek(native, "calculate-hero", lambda frame: button(frame, "Calculate")
         if {S4_NAME, "Advertised rate", "2.25%"} <= texts(frame) else None, direction="up")
    stable_since = None
    last_bounds = None

    def stable_calculate(frame):
        nonlocal stable_since, last_bounds
        target = button(frame, "Calculate")
        labels = texts(frame)
        if target is None or frame.ime_visible or not {S4_NAME, "Advertised rate", "2.25%"} <= labels:
            stable_since, last_bounds = None, None
            return False
        location = bounds(target)
        if location != last_bounds or stable_since is None:
            last_bounds, stable_since = location, time.monotonic()
        return time.monotonic() - stable_since >= 3

    restored = native.wait("calculate-exact-product", stable_calculate, timeout=120)
    calculate = button(restored, "Calculate")
    native.tap(calculate)
    selected = txt_frame(native, "calculator-selected", [S4_NAME, "2.25% · Advertised"])
    current_rate = enter(native, "entered-rate", "Current interest rate percent", "1")
    balance = enter(native, "entered-balance", "Balance in dollars, thousands of dollars", "15")
    _, switch = seek(native, "projection", lambda f: button(f, "Projection"), direction="up")
    native.tap(switch)
    blocked = txt_frame(native, "blocked-projection", [S4_NAME, "2.25% · Advertised", "Balance unverified"])
    # A balance stored by the calculator used to erase the exact selected receipt.
    native.open("/product/" + quote(S4, safe="") + "?ri=2")
    txt_frame(native, "s4-after-balance", [S4_NAME, "Advertised rate", "2.25%"])
    _, saved_receipt_button = seek(
        native, "saved-balance-receipt", lambda f: button(f, "Negotiation summary")
    )
    native.tap(saved_receipt_button)
    saved_receipt = txt_frame(
        native,
        "s4-saved-balance-receipt",
        [S4_NAME, "2.25%", "Tier: 2 · Observed: " + display_day(core["run_date"])],
    )
    return {
        "case": "legacy" if scope is None else "corrected",
        "savedBalanceReceipt": evidence(saved_receipt),
        "productKey": S4,
        "rateIndex": 2,
        "advertisedPercent": "2.25",
        "product": evidence(product),
        "sourceFacts": observed,
        "sourceScreen": evidence(facts),
        "exactReceipt": evidence(receipt),
        "selectedCalculator": evidence(selected),
        "enteredCurrentRatePercent": "1",
        "enteredBalanceAUD": "15000",
        "rateInput": evidence(current_rate),
        "balanceInput": evidence(balance),
        "projectionStatus": "Balance unverified",
        "projectionScreen": evidence(blocked),
    }


def display_day(value):
    from datetime import date

    day = date.fromisoformat(value)
    return f"{day.day} {('Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec')[day.month-1]} {day.year}"


def run(behavior: str, directory: Path, core: dict) -> dict:
    native = Native(directory)
    driver = {"restricted-savings-profile": restricted_profile, "tcu-balance-scope": tcu_scope}.get(behavior)
    require(driver is not None, f"Unknown financial behavior: {behavior}")
    receipt = {"behavior": behavior, **driver(native, core)}
    (directory / "behavior-observations.json").write_text(
        json.dumps(receipt, ensure_ascii=False, indent=2) + "\n", encoding="utf8"
    )
    return receipt
