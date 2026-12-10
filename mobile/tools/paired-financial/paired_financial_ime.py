"""Exercise Savings checkbox targets, keyboard dismissal and reset on the installed APK."""
import json
import re
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from urllib.parse import unquote

from paired_financial_android import Native


def label(frame, value):
    return next((node for node in frame.nodes
                 if value in (node.get("text"), node.get("content-desc"))), None)


def reveal(native, name, predicate, direction):
    for _ in range(12):
        frame = native.snapshot(name)
        value = predicate(frame)
        if value is not None:
            return frame, value
        native.scroll(frame, direction)
    raise RuntimeError(f"Could not reach {name} by scrolling {direction}")


def _displayed_percent(row):
    rate = Decimal(str(row["rate"]))
    expected = rate * 100 if rate <= 1 else rate
    # The app contract formats nonzero percentages with three significant digits.
    rounded = expected.quantize(Decimal(1).scaleb(expected.adjusted() - 2), rounding=ROUND_HALF_UP)
    displayed = format(rounded.quantize(Decimal(1).scaleb(rounded.adjusted() - 2)), 'f') if rounded else '0'
    return displayed, str(expected)


def visible_quotes(frame, rows):
    found = {}
    for node in frame.nodes:
        identity = re.fullmatch(r"rate-save:(.+):(\d+)", node.get("resource-id", ""))
        if not identity:
            continue
        key = (unquote(identity[1]), int(identity[2]))
        row = rows.get(key)
        description = node.get("content-desc", "")
        match = re.search(r"\bRate\s+(\d+(?:\.\d+)?)%", description, re.I)
        if not row or not match or row["product_name"].casefold() not in description.casefold():
            raise ValueError("Visible Savings quote has no independently attributable edition row")
        displayed, source = _displayed_percent(row)
        if match[1] != displayed:
            raise ValueError(f"Displayed Savings percentage differs from frozen edition for {key}")
        found[key] = {"productKey": key[0], "tierIndex": key[1],
                      "percent": match[1], "sourcePercent": source, "observedLabel": description}
    if found:
        return found
    # A single Visible rates row can expose rate-card-Savings while the save
    # control stays clipped out of the accessibility tree. Attribute from the
    # card label when exactly one frozen edition matches name and percentage.
    for node in frame.nodes:
        if node.get("resource-id") != "rate-card-Savings":
            continue
        description = node.get("content-desc", "")
        match = re.search(r"\bRate\s+(\d+(?:\.\d+)?)%", description, re.I)
        if not match:
            continue
        matched = []
        named = False
        for key, row in rows.items():
            if row["product_name"].casefold() not in description.casefold():
                continue
            named = True
            displayed, source = _displayed_percent(row)
            # Same product name can span several frozen tiers; keep only the
            # tier whose formatted percent matches the visible card.
            if match[1] != displayed:
                continue
            matched.append((key, {"productKey": key[0], "tierIndex": key[1],
                                  "percent": match[1], "sourcePercent": source,
                                  "observedLabel": description}))
        if named and not matched:
            raise ValueError("Displayed Savings percentage differs from frozen edition for rate-card")
        if len(matched) != 1:
            raise ValueError("Visible Savings quote has no independently attributable edition row")
        key, quote = matched[0]
        found[key] = quote
    return found or None


def run(behavior: str, directory: Path, core: dict) -> dict:
    if behavior != "savings-ime-reset":
        raise ValueError("Unexpected behavior")
    native = Native(directory)
    rows = {(r["product_key"], r["rate_index"]): r for r in core["sections"]["Savings"]["rates"]}
    native.open_initial("/profile")
    native.wait("profile", lambda f: label(f, "Account") is not None or
                f.find(rid="profile:Savings:accountFeatures:open") is not None)
    _, features = reveal(native, "savings-features", lambda f: f.find(
        rid="profile:Savings:accountFeatures:open"), "down")
    native.tap(features)
    checks = []
    for feature in ("Card access", "PayID"):
        def checkbox(frame, checked):
            return next((n for n in frame.nodes if n.get("checked") == checked and
                         n.get("clickable") == "true" and feature in (n.get("content-desc"), n.get("text"))), None)
        before = native.wait("unchecked-feature", lambda f: checkbox(f, "false") is not None)
        native.tap(checkbox(before, "false"))
        after = native.wait("checked-feature", lambda f: checkbox(f, "true") is not None)
        checks.append({"label": feature, "before": before.xml_path.name, "after": after.xml_path.name})
    _, done = reveal(native, "feature-done", lambda f: label(f, "Done"), "down")
    native.tap(done)
    native.open("/browse?section=Savings")
    native.wait("savings", lambda f: f.find(desc="Savings", selected="true") is not None)
    # Default swipes overshoot a single Visible rates row under tall task controls.
    # Prefer short spans until a rate-save or clipped rate-card is attributable.
    baseline, prior = None, None
    for _ in range(16):
        frame = native.snapshot("priced-before")
        prior = visible_quotes(frame, rows)
        if prior is not None:
            baseline = frame
            break
        native.scroll(frame, "down", span=0.16)
    if baseline is None or prior is None:
        raise RuntimeError("Could not reach priced-before by scrolling down")
    _, search = reveal(native, "search", lambda f: f.find(desc="Search rates or banks"), "up")
    native.tap(search)
    opened = native.wait("keyboard-open", lambda f: f.ime_visible)
    query = "NoMatchingSavingsAccount"
    native.type_text(query)
    typed = native.wait("typed", lambda f: f.ime_visible and f.find(text=query) is not None)
    native.key("KEYCODE_BACK")
    dismissed = native.wait("empty-without-keyboard", lambda f: not f.ime_visible and
                            f.find(text=query) is not None and label(f, "Visible rates: 0") is not None
                            and not visible_quotes(f, rows))
    # With saved requirements active, Visible rates: 0 keeps Show saved matches in
    # the summary and may omit the No matching products empty title from a11y.
    empty = native.wait(
        "empty-message",
        lambda f: not f.ime_visible
        and not visible_quotes(f, rows)
        and f.find(text=query) is not None
        and (
            label(f, "No matching products") is not None
            or label(f, "Visible rates: 0") is not None
        ),
    )
    # Empty search hides "Reset Rates view" (visibleRates === 0). Clear search
    # restores priced rows while leaving saved profile requirements intact.
    _, reset = reveal(
        native,
        "reset-control",
        lambda f: label(f, "Clear search") or label(f, "Reset Rates view"),
        "up",
    )
    native.tap(reset)
    restored = native.wait("reset", lambda f: not f.ime_visible and label(f, "No matching products") is None
                           and f.find(text=query) is None and bool(f.nodes))
    # Clear search can leave Visible rates > 0 before compact rate-save rows remount.
    # Re-open Savings so the filtered catalogue materializes attributable quotes.
    native.open("/browse?section=Savings")
    native.wait("savings-after-clear", lambda f: f.find(desc="Savings", selected="true") is not None
                and not f.ime_visible)
    after, quotes = None, None
    for _ in range(16):
        frame = native.snapshot("priced-after")
        quotes = visible_quotes(frame, rows)
        if quotes is not None:
            after = frame
            break
        native.scroll(frame, "down", span=0.16)
    if after is None or quotes is None:
        raise RuntimeError("Could not reach priced-after by scrolling down")
    common = sorted(prior.keys() & quotes.keys())
    if not common:
        raise ValueError("Reset did not restore any previously observed Savings quote")
    _, edit = reveal(native, "edit-saved-requirements", lambda f: f.find(
        desc="Edit saved requirements", clickable="true"), "up")
    native.tap(edit)
    native.wait("retained-profile", lambda f: f.find(rid="profile:Savings:accountFeatures:open") is not None
                or f.find(text="Profile") is not None)
    _, features = reveal(native, "retained-features", lambda f: f.find(
        rid="profile:Savings:accountFeatures:open"), "down")
    native.tap(features)
    retained = native.wait("retained-checkboxes", lambda f: all(
        any(n.get("checked") == "true" and feature in (n.get("content-desc"), n.get("text"))
            for n in f.nodes) for feature in ("Card access", "PayID")))
    result = {"behavior": behavior, "checkboxes": checks, "before": baseline.xml_path.name,
              "keyboardOpen": opened.xml_path.name, "keyboardDismissed": dismissed.xml_path.name, "typed": typed.xml_path.name,
              "keyboardDismissedAndEmpty": empty.xml_path.name, "reset": restored.xml_path.name,
              "after": after.xml_path.name, "requirementsRetained": retained.xml_path.name,
              "restoredQuotes": [quotes[k] for k in common]}
    (Path(directory) / "observations.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
    return result
