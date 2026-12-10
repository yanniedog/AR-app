"""Observe the reviewed rate-card presentation using native controls, pixels and pinned edition rows."""

import hashlib
import re
from decimal import Decimal
from urllib.parse import unquote
from paired_financial_android import Native, bounds, shell

SECTIONS = {"Home loans": "Mortgage", "Savings": "Savings", "Term deposits": "TD"}
INKS = {
    "light": {"Fixed": (135, 55, 97), "Variable": (75, 96, 20)},
    "dark": {"Fixed": (247, 180, 216), "Variable": (205, 220, 139)},
}
WARNING = {"light": (147, 96, 0), "dark": (233, 191, 114)}


def warning_triangle(image, box, ink):
    """Find the rising sides and wide flat foot of the 16dp ledger triangle at 320 dpi."""
    left, top, right, bottom = box
    pixels = image.load()
    marked = {
        (x, y)
        for y in range(top, bottom)
        for x in range(left, right)
        if sum(abs(a - b) for a, b in zip(pixels[x, y], ink)) < 70
    }
    while marked:
        points = [marked.pop()]
        component = set(points)
        while points:
            x, y = points.pop()
            for dx, dy in (
                (1, 0),
                (-1, 0),
                (0, 1),
                (0, -1),
                (1, 1),
                (-1, -1),
                (1, -1),
                (-1, 1),
            ):
                neighbour = x + dx, y + dy
                if neighbour in marked:
                    marked.remove(neighbour)
                    component.add(neighbour)
                    points.append(neighbour)
        if len(component) < 55:
            continue
        x0, y0 = min(x for x, _ in component), min(y for _, y in component)
        w = max(x for x, _ in component) - x0 + 1
        h = max(y for _, y in component) - y0 + 1
        if not (22 <= w <= 26 and 20 <= h <= 24):
            continue
        spans = []
        for part in range(5):
            row = [x for x, y in component if y == y0 + h * part // 5]
            spans.append(max(row) - min(row) + 1 if row else 0)
        if (
            spans[0] <= 7
            and all(a + 1 < b for a, b in zip(spans, spans[1:]))
            and spans[-1] >= 19
        ):
            return True
    return False


def app_nodes(frame):
    return [n for n in frame.nodes if n.get("package") == "com.eyex.australianrates"]


def selected(frame, label):
    return frame.find(desc=label, selected="true") is not None


SOURCE_FIELDS = {
    "Comparison rate": "comparison_rate",
    "Advertised rate": "rate",
    "Rate": "rate",
    "Ongoing rate": "ongoing_rate",
}


def financial_claims(description, source):
    # A public resolver may show a calculation, range, or historical value.
    # Preserve its exact wording; only explicitly published scalar fields can
    # independently attest to the financial value on this presentation route.
    text = description.removeprefix(
        source["product_name"] + ", " + source["provider"] + ", "
    )
    primary = text.split(",", 1)[0]
    direct = []
    for label, value in re.findall(
        r"(?:^|, | · )(Comparison rate|Advertised rate|Rate|Ongoing rate) ([0-9]+(?:[.][0-9]+)?)%(?=$|,| · )",
        text,
    ):
        raw = source.get(SOURCE_FIELDS[label])
        if raw is None:
            raise ValueError(
                f"Published source field missing for native {label} {value}%"
            )
        expected = Decimal(str(raw)) * 100
        if Decimal(value) != expected:
            raise ValueError(
                f"{source['product_key']} tier {source.get('rate_index')}: {label} shows {value}%, edition has {expected}%"
            )
        direct.append(
            {
                "metric": label,
                "displayedPercent": value,
                "publishedPercent": str(expected),
            }
        )
    return primary, direct


def inspect_rows(frame, core_rows, mode, section):
    if frame.ime_visible or (frame.width, frame.height) != (720, 1600):
        raise ValueError("Unexpected rate-card viewport or keyboard")
    result = []
    nodes = app_nodes(frame)
    titles = [
        n for n in nodes if n.get("resource-id", "").endswith("compact-product-name")
    ]
    prices = [
        n
        for n in nodes
        if n.get("clickable") == "true" and ", Tier #" in n.get("content-desc", "")
    ]
    if not prices:
        return []
    from PIL import Image

    with Image.open(frame.png_path) as raw:
        image = raw.convert("RGB")
    for save in nodes:
        rid = save.get("resource-id", "").split(":id/")[-1]
        if not rid.startswith("rate-save:"):
            continue
        spec = rid[len("rate-save:") :].rsplit(":", 1)
        if len(spec) != 2 or not spec[1].isdigit():
            raise ValueError("Missing exact native tier index")
        key, index = unquote(spec[0]), int(spec[1])
        source = core_rows.get((key, index))
        if not source:
            continue  # Also seen transiently while the prior tab is being replaced.
        _, sy, _, ey = bounds(save)
        matches = [
            n
            for n in prices
            if bounds(n)[1] <= (sy + ey) // 2 < bounds(n)[3]
            and n.get("content-desc", "").startswith(
                source["product_name"] + ", " + source["provider"] + ", "
            )
        ]
        if len(matches) != 1:
            continue
        row = matches[0]
        box = bounds(row)
        title = [n for n in titles if box[1] <= bounds(n)[1] < bounds(n)[3] <= box[3]]
        bodies = [
            bounds(n)
            for n in nodes
            if n.get("class") == "android.widget.ScrollView"
            and n.get("scrollable") == "true"
            and bounds(n)[0] <= box[0] < box[2] <= bounds(n)[2]
            and bounds(n)[1] < box[1] < box[3] <= bounds(n)[3]
        ]
        if len(title) != 1 or len(bodies) != 1 or box[3] - box[1] < 110:
            continue
        label, title_box = title[0].get("text", ""), bounds(title[0])
        desc = row.get("content-desc", "")
        if not re.search(r", Tier #" + str(index) + r"(?:,|$)", desc):
            raise ValueError("Native financial description and Save identity disagree")
        primary, direct = financial_claims(desc, source)
        structure = (
            (source.get("ribbon_rate_structure") or source.get("rate_type") or "")
            .strip()
            .lower()
        )
        expected_label = next(
            (kind for kind in INKS[mode] if re.match(kind.lower() + r"\b", structure)),
            None,
        )
        coloured = None
        if section == "Mortgage" and expected_label:
            if (
                not label.startswith(expected_label + " · ")
                or expected_label not in desc
            ):
                raise ValueError(
                    "Visible mortgage type or its accessible source label differs"
                )
            count = sum(
                1
                for rgb in image.crop(title_box).getdata()
                if rgb == INKS[mode][expected_label]
            )
            if count < 12:
                raise ValueError(
                    "Published mortgage type was not drawn in its readable theme colour"
                )
            coloured = {
                "label": expected_label,
                "rgb": INKS[mode][expected_label],
                "pixels": count,
            }
        unresolved = "Conditions: Unverified" in desc
        if unresolved and warning_triangle(image, box, WARNING[mode]):
            raise ValueError(
                "An unresolved-condition triangle is visible in the exact card"
            )
        result.append(
            {
                "product": key,
                "tier": index,
                "primaryClaim": primary,
                "directClaims": direct,
                "description": desc,
                "title": label,
                "colour": coloured,
                "unresolved": unresolved,
                "bounds": box,
                "titleBounds": title_box,
            }
        )
    return result


def wait_rows(native, section, label, core_rows, mode):
    previous = None

    def stable(frame):
        nonlocal previous
        if not selected(frame, label) or frame.ime_visible:
            previous = None
            return False
        state = [
            (n.get("resource-id"), n.get("content-desc"), n.get("bounds"))
            for n in app_nodes(frame)
            if ", Tier #" in n.get("content-desc", "")
            or "rate-save:" in n.get("resource-id", "")
        ]
        if not state or any(n.get("text") == "Updating" for n in app_nodes(frame)):
            previous = None
            return False
        ok = previous == state
        previous = state
        return ok

    return native.wait(section + "-" + mode + "-rows", stable, timeout=120)


def read_legend(native, section):
    frame = native.wait(
        "search-actions",
        lambda f: f.find(desc="Search actions", clickable="true") is not None,
    )
    native.tap(frame.find(desc="Search actions", clickable="true"))

    def action(f):
        return next(
            (
                n
                for n in app_nodes(f)
                if n.get("clickable") == "true" and n.get("content-desc") == "Icon key"
            ),
            None,
        )

    previous = None

    def settled_action(frame):
        nonlocal previous
        button = action(frame)
        close = frame.find(desc="Close Search", clickable="true")
        current = (
            (bounds(button), bounds(close))
            if button is not None and close is not None
            else None
        )
        stable = current is not None and current == previous
        previous = current
        return stable

    frame = native.wait("icon-key-action", settled_action)
    native.tap(action(frame))
    frame = native.wait(
        "icon-key-product-facts", lambda f: f.find(text="Product facts") is not None
    )
    expected = {
        "Mortgage": [
            "Advertised or quoted rate",
            "Comparison rate",
            "Loan-to-value ratio (LVR)",
        ],
        "Savings": ["Rate", "Balance"],
        "TD": ["Rate", "Term"],
    }[section] + [
        "Unknown",
        "Conditional",
        "Eligibility",
        "Tier",
        "Compare",
        "Selected",
        "Save",
        "Saved rate",
    ]
    seen = set()
    captures = []
    for _ in range(8):
        entries = [n.get("text") for n in app_nodes(frame) if n.get("text")]
        if "Unresolved conditions" in entries:
            raise ValueError("Removed triangle remains in the native icon key")
        seen.update(set(entries) & set(expected))
        captures.append(
            {"xml": frame.xml_path.name, "png": frame.png_path.name, "entries": entries}
        )
        if set(expected) == seen:
            native.key("KEYCODE_BACK")
            native.wait(
                "legend-closed",
                lambda f: f.find(desc="Search actions", clickable="true") is not None
                and f.find(text="Product facts") is None,
            )
            return captures
        native.scroll(frame)
        frame = native.snapshot("icon-key-scroll")
    raise ValueError(
        "Missing native legend entries: " + str(sorted(set(expected) - seen))
    )


def run(behavior, directory, core):
    if behavior != "rate-card-legend":
        raise ValueError("Wrong native behavior")
    native = Native(directory)
    result = {}
    initial_mode = shell("cmd", "uimode", "night").decode().strip().split()[-1]
    if initial_mode not in ("yes", "no", "auto", "custom_bedtime", "custom_schedule"):
        raise ValueError("Cannot identify original Android night mode")
    try:
        for mode in ("light", "dark"):
            shell("cmd", "uimode", "night", "yes" if mode == "dark" else "no")
            if mode == "light":
                native.open_initial("/browse")
            else:
                native.open("/browse")
            for label, section in SECTIONS.items():
                if mode == "dark" and section != "Mortgage":
                    continue
                ready = native.wait(
                    "tab-" + section,
                    lambda f: f.find(desc=label, clickable="true") is not None,
                    timeout=150,
                )
                if not selected(ready, label):
                    native.tap(ready.find(desc=label, clickable="true"))
                core_rows = {
                    (r["product_key"], r.get("rate_index")): r
                    for r in core["sections"][section]["rates"]
                }
                seen = {}
                for page in range(18):
                    frame = wait_rows(native, section, label, core_rows, mode)
                    if section == "Mortgage" and any(
                        (n.get("text") or "").startswith("Eligibility unverified")
                        for n in app_nodes(frame)
                    ):
                        raise ValueError(
                            "Aggregate Mortgage eligibility warning visible"
                        )
                    all_rows = inspect_rows(frame, core_rows, mode, section)
                    for row in all_rows:
                        if (
                            row["unresolved"]
                            or row["colour"]
                            or not row["directClaims"]
                        ):
                            seen[(row["product"], row["tier"])] = dict(
                                row,
                                xml=frame.xml_path.name,
                                png=frame.png_path.name,
                                pngSha256=hashlib.sha256(
                                    frame.png_path.read_bytes()
                                ).hexdigest(),
                            )
                    colours = {
                        r["colour"]["label"] for r in seen.values() if r["colour"]
                    }
                    if any(
                        r["unresolved"] and r["directClaims"] for r in seen.values()
                    ) and (section != "Mortgage" or colours == set(INKS[mode])):
                        break
                    native.scroll(frame)
                else:
                    raise ValueError(
                        "Missing unresolved source-exact rows or Mortgage colour witnesses"
                    )
                result[section + "-" + mode] = list(seen.values())
                if mode == "light":
                    result[section + "-legend"] = read_legend(native, section)
    finally:
        shell("cmd", "uimode", "night", initial_mode)
    return result
