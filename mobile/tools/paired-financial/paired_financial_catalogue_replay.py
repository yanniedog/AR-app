"""Verify published identities directly in archived Android TextViews and inspectable native pages."""

import json
import re
import struct
import zlib
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree as ET
from zipfile import ZipFile

from paired_financial_measure import canonical, digest

PACKAGE = "com.eyex.australianrates"


def value(node, field):
    return node.get(field, "")


def ranked_rate_visible(nodes):
    priced, identities = [], []
    for node in nodes:
        if (node.get('package') != PACKAGE or node.get('clickable') != 'true'
                or node.get('visible-to-user') == 'false'):
            continue
        left, top, right, bottom = rectangle(node)
        if left < 0 or right <= left or top <= 0 or bottom <= top:
            continue
        marker = native_id(node)
        if marker.startswith('rate-save:'):
            product = unquote(marker[len('rate-save:'):].rpartition(':')[0]).split('|')
            if len(product) >= 4 and product[-1]:
                identities.append((product[-1], top, bottom))
        elif re.search(r'\d+(?:\.\d+)?%', node.get('content-desc','')):
            priced.append((node.get('content-desc'), top, bottom))
    return any(label.startswith(product + ', ') and top < price_bottom and price_top < bottom
               for product, top, bottom in identities for label, price_top, price_bottom in priced)


def native_id(node):
    return value(node, "resource-id").removeprefix(PACKAGE + ":id/")


def rectangle(node):
    match = re.fullmatch(
        r"\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]", value(node, "bounds")
    )
    if not match:
        raise ValueError("Invalid native node bounds")
    return tuple(map(int, match.groups()))


def validate_title(node, row):
    if (
        value(node, "class") != "android.widget.TextView"
        or value(node, "package") != PACKAGE
    ):
        raise ValueError("Tier does not have native rendered text")
    name, sep, amount = value(node, "text").rpartition(" · Advertised rate · ")
    if (
        not sep
        or name.casefold() != f"{row['product_name']} · {row['provider']}".casefold()
    ):
        raise ValueError("Rendered product or provider text differs")
    match = re.fullmatch(r"(\d+(?:\.\d+)?)%", amount)
    try:
        fraction = Decimal(str(row.get("rate")))
    except (ValueError, InvalidOperation):
        fraction = None
    if fraction is None or not fraction.is_finite() or fraction < 0:
        if amount != "Unknown":
            raise ValueError("Unpriced tier shows a numeric advertised rate")
        return amount
    if not match or Decimal(match[1]) != (fraction if fraction > 1 else fraction * 100):
        raise ValueError("Rendered percentage differs")
    return amount


def checked_zip(path):
    archive = ZipFile(path)
    names = archive.namelist()
    if (
        len(names) != len(set(names))
        or len(names) > 100000
        or any(
            item.file_size > 12 * 1024 * 1024
            or item.filename.startswith("/")
            or ".." in Path(item.filename).parts
            for item in archive.infolist()
        )
    ):
        archive.close()
        raise ValueError("Invalid list of native evidence files")
    return archive


def census_rows(root, core, edition, section, apk_sha, source_sha, query=""):
    rows = [
        r
        for r in core["sections"][section]["rates"]
        if not query
        or query.casefold() in r["product_name"].casefold()
        or query.casefold() in r["provider"].casefold()
    ]
    expected = {(r["product_key"], r["rate_index"]): r for r in rows}
    if not rows or len(rows) != len(expected):
        raise ValueError("Published denominator is missing or has duplicate tier keys")
    facts = json.loads((root / "summary.json").read_bytes())
    if (
        facts["section"],
        facts["edition"]["sha256"],
        facts["apkSha256"],
        facts["sourceSha"],
        facts["status"],
    ) != (section, edition["coreSha256"], apk_sha, source_sha, "matched"):
        raise ValueError("APK, edition, section or capture status differs")
    prefix = "published-deposit-tiers-" + section + "-" + edition["coreSha256"] + "-"
    observed, pages, ranges = {}, {}, {}
    with checked_zip(root / "native-hierarchies.zip") as archive:
        frames = sorted(
            i for i in archive.namelist() if re.fullmatch(r"viewport-\d+\.xml", i)
        )
        if not frames or len(frames) != facts["viewports"]:
            raise ValueError("Missing native viewport sequence")
        for i, frame in enumerate(frames, 1):
            index = int(re.search(r"\d+", frame)[0])
            if index != i or not re.search(
                rb"\bvisible=false\b", archive.read(f"ime-{i:04}.txt")
            ):
                raise ValueError("Missing native frame or visible keyboard")
            nodes = list(ET.fromstring(archive.read(frame)).iter("node"))
            candidates = [
                n
                for n in nodes
                if native_id(n).startswith(prefix) and value(n, "package") == PACKAGE
            ]
            if len(candidates) != 1:
                # A page transition can briefly expose no tier list. It supplies
                # no coverage. A visible tier node without its own container is invalid.
                if not candidates and not any(
                    native_id(n).startswith('["published-deposit-tier",') for n in nodes
                ):
                    continue
                raise ValueError("Ambiguous or absent edition-bound native container")
            container = candidates[0]
            match = re.fullmatch(r"(\d+)-(\d+)", native_id(container)[len(prefix) :])
            if not match or not 1 <= int(match[1]) <= int(match[2]):
                raise ValueError("Invalid page identity")
            page, page_count = map(int, match.groups())
            x, y, right, bottom = rectangle(container)
            members = pages.setdefault((page, page_count), set())
            for node in container.iter("node"):
                rid = native_id(node)
                if not rid.startswith('["published-deposit-tier",'):
                    label = value(node, "text") or value(node, "content-desc")
                    footer = re.fullmatch(r"([\d,]+)–([\d,]+) / ([\d,]+) rates?", label)
                    if footer:
                        bounds = tuple(int(v.replace(",", "")) for v in footer.groups())
                        if page in ranges and ranges[page] != bounds:
                            raise ValueError("Page changed its claimed range")
                        ranges[page] = bounds
                    continue
                l, t, r, b = rectangle(node)
                if (
                    not (x <= l < r <= right and y < t < b < bottom)
                    or node.get("visible-to-user") == "false"
                ):
                    continue
                kind, key, tier = json.loads(rid)
                if kind != "published-deposit-tier" or (key, tier) not in expected:
                    raise ValueError("Extra product or tier in native body")
                amount = validate_title(node, expected[key, tier])
                members.add((key, tier))
                observed[key, tier] = amount
    page_counts = {count for _, count in pages}
    if len(page_counts) != 1 or set(observed) != set(expected):
        raise ValueError("Missing native product/tier keys or page identity")
    count = next(iter(page_counts))
    prev = 0
    seen = set()
    for page in range(1, count + 1):
        here = pages.get((page, count), set())
        if page not in ranges or not here:
            raise ValueError("Missing complete page")
        first, last, total = ranges[page]
        if (
            first != prev + 1
            or last - first + 1 != len(here)
            or total != len(expected)
            or seen.intersection(here)
        ):
            raise ValueError("Invalid actual page ranges or repeated tier")
        seen.update(here)
        prev = last
    if prev != len(expected):
        raise ValueError("Last page is incomplete")
    ledger = sorted(([k, t, r] for (k, t), r in observed.items()), key=canonical)
    return dict(
        products=len({k for k, _ in observed}),
        tiers=len(observed),
        pages=count,
        viewports=len(frames),
        identitiesAndExactPercentSha256=digest(canonical(ledger)),
    )


def census_unpriced(root, core, details, edition, apk_sha, source_sha):
    priced = {
        r["product_key"]
        for group in core["sections"].values()
        for r in group.get("rates", [])
    }
    eligible = {
        key: item["displayIdentity"]
        for key, item in details["products"].items()
        if key not in priced
        and item.get("displayIdentity", {}).get("productCategory")
        == "TRANS_AND_SAVINGS_ACCOUNTS"
    }
    summary = json.loads((root / "summary.json").read_bytes())
    if (
        summary["sourceSha"],
        summary["apkSha256"],
        summary["coreSha256"],
        summary["detailsSha256"],
        summary["status"],
    ) != (
        source_sha,
        apk_sha,
        edition["coreSha256"],
        edition["detailsSha256"],
        "matched",
    ):
        raise ValueError("Unpriced APK or edition binding differs")
    normal = root / "handset.png"
    if not normal.is_file() or normal.read_bytes()[:8] != bytes.fromhex(
        "89504e470d0a1a0a"
    ):
        raise ValueError("Missing ordinary-handset screen for unpriced products")
    if not eligible:
        empty = list(
            ET.fromstring((root / "empty-unpriced.xml").read_bytes()).iter("node")
        )
        if any(native_id(n).startswith("product-unlisted:") for n in empty) or not any(
            (value(n, "text") or value(n, "content-desc"))
            in ("No matches", "No products")
            for n in empty
        ):
            raise ValueError("No verified native empty state")
    seen = {}
    offset = 0
    with checked_zip(root / "native-pages.zip") as archive:
        frames = sorted(
            (int(match[1]), name)
            for name in archive.namelist()
            if (match := re.fullmatch(r"products-(\d+)\.xml", name))
        )
        for first, name in frames:
            if first != offset + 1:
                raise ValueError("Noncontiguous unpriced pages")
            stem = name[:-4]
            if any(
                not re.search(rb"\bvisible=false\b", archive.read(stem + suffix))
                for suffix in ("-ime.txt", "-ime-after.txt")
            ):
                raise ValueError("Keyboard occludes unpriced rows")
            nodes = list(ET.fromstring(archive.read(name)).iter("node"))
            rows = {}
            footer = set()
            last_page = False
            for n in nodes:
                if value(n, "package") != PACKAGE:
                    continue
                label = value(n, "content-desc") or value(n, "text")
                if label == "Next page":
                    last_page |= value(n, "enabled") == "false"
                record = re.fullmatch(r"([\d,]+)–([\d,]+) / ([\d,]+) products?", label)
                if record:
                    footer.add(tuple(int(x.replace(",", "")) for x in record.groups()))
                rid = native_id(n)
                if (
                    not rid.startswith("product-unlisted:")
                    or value(n, "clickable") != "true"
                ):
                    continue
                key = unquote(rid[len("product-unlisted:") :])
                left, top, right, bottom = rectangle(n)
                if (
                    not (0 <= left < right <= 720 and 0 < top < bottom < 4800)
                    or n.get("visible-to-user") == "false"
                ):
                    raise ValueError("Unpriced native card is outside the viewport")
                if key not in eligible or key in rows or key in seen:
                    raise ValueError("Unexpected or duplicate native unpriced key")
                identity = eligible[key]
                if any(
                    not identity.get(field)
                    or identity[field].casefold() not in label.casefold()
                    for field in ("name", "provider")
                ):
                    raise ValueError("Unexpected native unpriced product or bank name")
                rows[key] = label
            if footer != {(first, offset + len(rows), len(eligible))} or not rows:
                raise ValueError("Unpriced viewport disagrees with its own footer")
            offset += len(rows)
            if last_page != (offset == len(eligible)):
                raise ValueError("Unexpected terminal page state")
            seen.update(rows)
    if set(seen) != set(eligible):
        raise ValueError(
            "A published unpriced Savings product never appeared on screen"
        )
    return dict(
        products=len(seen),
        pages=len(frames),
        identitiesAndLabelsSha256=digest(canonical(seen)),
    )


def selected_quote(root, core, edition, section):
    """Bind the ordinary-phone selection to its unrounded source and archived native price."""
    selection = json.loads((root / "selected-tier.json").read_bytes())
    key, tier = selection["product"], selection["tier"]
    matches = [
        row
        for row in core["sections"][section]["rates"]
        if row["product_key"] == key and row["rate_index"] == tier
    ]
    if len(matches) != 1:
        raise ValueError("Selected product/tier membership is ambiguous")

    def read(stem):
        screenshot = (root / (stem + ".png")).read_bytes()
        if (
            len(screenshot) < 45
            or screenshot[:8] != b"\x89PNG\r\n\x1a\n"
            or screenshot[12:16] != b"IHDR"
        ):
            raise ValueError("Missing ordinary-phone selection screenshot")
        width, height, depth, color, compression, filtering, interlace = struct.unpack(
            ">IIBBBBB", screenshot[16:29]
        )
        if (width, height, depth, compression, filtering, interlace) != (
            720,
            1600,
            8,
            0,
            0,
            0,
        ) or color not in (2, 6):
            raise ValueError("Unexpected handset screenshot dimensions or encoding")
        body = bytearray()
        pos = 8
        kind = None
        while pos + 12 <= len(screenshot):
            size = int.from_bytes(screenshot[pos : pos + 4], "big")
            kind = screenshot[pos + 4 : pos + 8]
            data = screenshot[pos + 8 : pos + 8 + size]
            checksum = screenshot[pos + 8 + size : pos + 12 + size]
            if len(checksum) != 4 or zlib.crc32(kind + data) != int.from_bytes(
                checksum, "big"
            ):
                raise ValueError("Corrupt native screenshot")
            if kind == b"IDAT":
                body.extend(data)
            pos += size + 12
            if kind == b"IEND":
                break
        expected_bytes = height * (1 + width * (3 if color == 2 else 4))
        stream = zlib.decompressobj()
        pixels = stream.decompress(body, expected_bytes + 1)
        if (
            kind != b"IEND"
            or pos != len(screenshot)
            or len(pixels) != expected_bytes
            or not stream.eof
            or stream.unused_data
        ):
            raise ValueError("Incomplete native screenshot")
        return ET.fromstring((root / (stem + ".xml")).read_bytes())

    def handset(node):
        left, top, right, bottom = rectangle(node)
        return (
            node.get("package") == PACKAGE
            and node.get("visible-to-user") != "false"
            and 0 <= left < right <= 720
            and 0 < top < bottom < 1600
        )

    def catalogue_nodes(tree):
        prefix = f"published-deposit-tiers-{section}-{edition['coreSha256']}-"
        lists = [n for n in tree.iter("node") if native_id(n).startswith(prefix) and handset(n)]
        if len(lists) != 1:
            raise ValueError("Selection has no unique edition-bound list")
        left, top, right, bottom = rectangle(lists[0])
        return [n for n in lists[0].iter("node") if handset(n) and
                left <= rectangle(n)[0] < rectangle(n)[2] <= right and top < rectangle(n)[1] < rectangle(n)[3] < bottom]

    before, after = read("selected-tier-before"), read("selected-tier-after")
    title_id = json.dumps(
        ["published-deposit-tier", key, tier], separators=(",", ":"), ensure_ascii=False
    )
    titles = [n for n in catalogue_nodes(before) if native_id(n) == title_id]
    if len(titles) != 1:
        raise ValueError("The original chosen tier was not fully visible")
    action = json.loads((root / "selected-tier-touch.json").read_bytes())
    if action["tierId"] != title_id:
        raise ValueError("Tap was recorded for another tier")
    touch = read("selected-tier-action")
    button_id = json.dumps(["published-deposit-details", key, tier], separators=(",", ":"), ensure_ascii=False)
    buttons = [n for n in catalogue_nodes(touch) if native_id(n) == button_id
               and n.get("content-desc") == "Product details" and n.get("enabled") == "true"
               and n.get("clickable") == "true" and list(rectangle(n)) == action["buttonBounds"]]
    if len(buttons) != 1:
        raise ValueError("Tap was not bound to the chosen product and tier")
    amount = validate_title(titles[0], matches[0])
    quote_id = [
        "rate-evidence",
        edition["tag"],
        edition["coreSha256"],
        section,
        key,
        tier,
    ]
    quotes = [
        n
        for n in after.iter("node")
        if native_id(n).startswith('["rate-evidence",')
        and json.loads(native_id(n)) == quote_id
        and handset(n)
    ]
    if len(quotes) != 1:
        raise ValueError(
            "The selected receipt identified a different edition, product or tier"
        )
    prices = [
        n.get("text", "")
        for n in quotes[0].iter("node")
        if native_id(n) == "selected-offer-rate" and handset(n)
    ]
    if (
        len(prices) != 1
        or not re.fullmatch(r"\d+(?:\.\d+)?%", prices[0])
        or Decimal(prices[0][:-1]) != Decimal(amount[:-1])
    ):
        raise ValueError("Selected receipt price differs from its source tier")
    return dict(product=key, tier=tier, amount=amount, selectedText=prices[0])

def precision_identities(core):
    rows = core["sections"]["Savings"]["rates"]
    identities = {(row["product_key"], row["rate_index"]) for row in rows}
    if not rows or len(identities) != len(rows):
        raise ValueError("Missing or ambiguous Savings tier denominator")
    result = set()
    for row in rows:
        try:
            rate = Decimal(str(row.get("rate")))
        except InvalidOperation:
            continue
        if not rate.is_finite() or rate < 0:
            continue
        percent = rate if rate > 1 else rate * 100
        if len(percent.normalize().as_tuple().digits) > 3:
            result.add((row["product_key"], row["rate_index"]))
    return result


def census_precision(root, core, edition, apk_sha, source_sha):
    metadata = json.loads((root / "summary.json").read_bytes())
    if metadata != dict(status="matched", edition=edition, apkSha256=apk_sha, sourceSha=source_sha):
        raise ValueError("Selected-price evidence belongs to another source, APK or edition")
    targets = precision_identities(core)
    seen = set()
    results = []
    for case in sorted(root.glob("selected-*")):
        if not case.is_dir() or not re.fullmatch(r"selected-\d{3,}", case.name):
            raise ValueError("Unexpected selected-price proof")
        for stage in ("before", "action", "after"):
            inset = (case / f"selected-tier-{stage}-inset.txt").read_text()
            if "type=ime frame=" not in inset or re.findall(r"\bvisible=(true|false)\b", inset) != ["false"]:
                raise ValueError("Keyboard obscures the selected-price capture")
        result = selected_quote(case, core, edition, "Savings")
        key = result["product"], result["tier"]
        if key in seen or key not in targets:
            raise ValueError("Unexpected or duplicate selected-price observation")
        seen.add(key)
        results.append(result)
    if seen != targets:
        raise ValueError("Missing selected-price observations")
    return dict(pricedTiers=len(core["sections"]["Savings"]["rates"]), selected=results,
                required=len(targets), observationsSha256=digest(canonical(results)))
