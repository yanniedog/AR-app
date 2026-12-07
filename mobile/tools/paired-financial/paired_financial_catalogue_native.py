"""Navigate a seeded, offline Android APK and collect independent native deposit evidence."""

import argparse
import gzip
import json
import os
import re
import subprocess
import time
from decimal import Decimal
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile

from paired_financial_android import Native, keyboard as keyboard_state
from paired_financial_catalogue_replay import (
    PACKAGE,
    census_rows,
    census_precision,
    precision_identities,
    census_unpriced,
    native_id,
    ranked_rate_visible,
    rectangle,
    selected_quote,
    validate_title,
)
from paired_financial_measure import SourceArchive, digest, edition_inputs, load, write


def adb(*args):
    return subprocess.check_output(["adb", *args], timeout=90)


def text(node):
    return node.get("content-desc") or node.get("text", "")


def enabled(node):
    return node.get("enabled") == "true" and node.get("clickable") == "true"


def press(node):
    l, t, r, b = rectangle(node)
    adb("shell", "input", "tap", str((l + r) // 2), str((t + b) // 2))


def settled_offline_edition(nodes):
    # The frozen phone briefly keeps its old rate rows and moves the catalogue
    # button when the startup refresh banner gives way to the offline strip.
    labels = [text(node) for node in nodes if node.get("visible-to-user") != "false"]
    if any(label.startswith(("Loading · ", "Updated · ")) or label == "Loading rates" for label in labels):
        return None
    return next((label for label in labels if label.startswith(("Offline · Observed: ", "Pending · Observed: "))), None)


class Reader:
    def __init__(self, website_mode=None):
        import uiautomator2
        self.website_mode = website_mode

        self.device = uiautomator2.connect(os.environ.get("ANDROID_SERIAL"))

    def view(self):
        raw = self.device.dump_hierarchy(compressed=False).encode("utf-8")
        return raw, [
            node
            for node in ET.fromstring(raw).iter("node")
            if node.get("package") == PACKAGE
        ]

    def open_tiers(self, section, prefix, archive, phase):
        tab = {"Savings": "Savings", "TD": "Term deposits"}[section]
        deadline = time.monotonic() + 180
        sequence = 0
        previous = None
        pushed = set()
        while time.monotonic() < deadline:
            raw, nodes = self.view()
            sequence += 1
            if self.website_mode == 'on':
                labels = {text(n) for n in nodes}
                if 'Catalogue unavailable' in labels:
                    archive.writestr(f'{phase}-unavailable.xml', raw)
                    raise ValueError('Frozen catalogue link membership unavailable on the phone')
                if 'Loading' in labels:
                    archive.writestr(f'{phase}-loading-{sequence:03}.xml', raw)
                    time.sleep(0.7)
                    continue
            if any(native_id(n).startswith(prefix) for n in nodes):
                archive.writestr(f"{phase}-opened-tiers.xml", raw)
                return
            chosen = next((n for n in nodes if enabled(n) and text(n) == tab), None)
            if chosen is not None and chosen.get("selected") != "true":
                press(chosen)
            else:
                control = next(
                    (
                        n
                        for wanted in (
                            "open-published-deposit-tiers",
                            "open-deposit-catalogue",
                        )
                        for n in nodes
                        if native_id(n) == wanted and enabled(n)
                    ),
                    None,
                )
                if control is not None:
                    archive.writestr(f"{phase}-open-control-{sequence}.xml", raw)
                    if self.website_mode:
                        identifier = native_id(control)
                        status = settled_offline_edition(nodes)
                        if not status:
                            previous = None
                            time.sleep(0.6)
                            continue
                        bounds = rectangle(control)
                        signature = (identifier, tuple(bounds), status)
                        if identifier in pushed or signature != previous:
                            previous = signature
                            time.sleep(0.6)
                            continue
                        pushed.add(identifier)
                        archive.writestr(f"{phase}-press-{identifier}.json", json.dumps({
                            "before": f"{phase}-open-control-{sequence}.xml",
                            "bounds": bounds, "editionStatus": status,
                        }))
                    press(control)
                elif self.website_mode:
                    previous = None
            time.sleep(0.3)
        raise RuntimeError(
            "Ordinary Rates route did not open the requested published tier list"
        )


def website_preference(reader, checked, name, out, require_priced=False):
    previous = None
    deadline = time.monotonic() + 120
    while time.monotonic() < deadline:
        raw, nodes = reader.view()
        switches = [n for n in nodes if native_id(n) == 'lender-website-available' and
                    n.get('checked') == str(checked).lower() and n.get('checkable') == 'true'
                    and enabled(n) and visible(n)]
        ready = not require_priced or ranked_rate_visible(nodes)
        bounds = rectangle(switches[0]) if ready and len(switches) == 1 else None
        if bounds and bounds == previous:
            (out / (name + '.xml')).write_bytes(raw)
            (out / (name + '.png')).write_bytes(adb('exec-out', 'screencap', '-p'))
            return switches[0]
        previous = bounds
        time.sleep(0.4)
    (out / (name + '-timeout.xml')).write_bytes(raw)
    raise ValueError('Missing stable Android lender website preference at ' + name)


def observe_website_link(reader, out, targets):
    selected = load(out / 'selected-tier.json')
    product = selected['product']
    wanted = ['product-website', product, targets[product]]
    deadline = time.monotonic() + 100
    while time.monotonic() < deadline:
        raw, nodes = reader.view()
        if not (out / 'website-link-initial.xml').exists():
            (out / 'website-link-initial.xml').write_bytes(raw)
        for n in nodes:
            if not native_id(n).startswith('["product-website",'):
                continue
            if json.loads(native_id(n)) != wanted:
                raise ValueError('Selected product website action differs from its immutable sources')
            left, top, right, bottom = rectangle(n)
            if enabled(n) and visible(n) and 0 <= left < right <= 720 and 0 < top < bottom < 1510:
                (out / 'website-link-ime.txt').write_bytes(keyboard())
                (out / 'website-link.xml').write_bytes(raw)
                (out / 'website-link.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                write(out / 'website-link.json', wanted)
                return
        # The selected-tier step just read the exact quote at the top. Its
        # lender link mounts immediately above that same hero.
        time.sleep(0.4)
    (out / 'website-link-timeout.xml').write_bytes(raw)
    raise ValueError('Could not see an actual lender website action for the selected product')


def required_page_tiers(footer, previous_last, total_expected, observed, seen):
    first, last, total = footer
    if (total != total_expected or first != previous_last + 1
            or not first <= last <= total or len(observed) > last - first + 1
            or not seen.isdisjoint(observed)):
        raise ValueError("Native footer or observed tier identities disagree with the frozen catalogue")
    return last - first + 1


def page_control(body, target):
    left, top, right, bottom = rectangle(body)
    for label in ("Next page", f"Page {target}"):
        for node in body.iter("node"):
            l, t, r, b = rectangle(node)
            if (text(node) == label and enabled(node) and node.get("visible-to-user") != "false"
                    and left <= l < r <= right and top < t < b < bottom):
                return node
    return None


def tap_settled_page(reader, current_id, target, archive, sequence):
    previous = None
    for sample in range(8):
        time.sleep(0.35)
        raw, nodes = reader.view()
        body = next((n for n in nodes if native_id(n) == current_id), None)
        if body is None:
            return
        control = page_control(body, target)
        point = (text(control), rectangle(control)) if control is not None else None
        if point is not None and point == previous:
            archive.writestr(f"page-touch-{sequence:04}-{sample}.xml", raw)
            press(control)
            return
        previous = point


def visible(node):
    left, top, right, bottom = rectangle(node)
    return (
        node.get("visible-to-user") != "false"
        and 0 <= left < right <= 720
        and 0 < top < bottom < 1600
    )


def select_published_tier(reader, section, expected, edition, out, wanted=None):
    """Tap a real row's own button, then bind its visible price to the same key and tier."""
    chosen = None
    for attempt in range(160 if wanted else 35):
        raw, nodes = reader.view()
        body = next((n for n in nodes if native_id(n).startswith('published-deposit-tiers-')), None)
        if body is None:
            raise ValueError('Lost the edition-bound tier list')
        left, top, right, bottom = rectangle(body)
        contained = [n for n in body.iter('node') if visible(n) and
                     top < rectangle(n)[1] < rectangle(n)[3] < bottom and
                     left <= rectangle(n)[0] < rectangle(n)[2] <= right]
        if chosen is None:
            titles = [n for n in contained if native_id(n).startswith('["published-deposit-tier",')]
            if wanted:
                titles = [n for n in titles if tuple(json.loads(native_id(n))[1:]) == wanted]
            if titles:
                chosen = titles[0]
                _, key, tier = json.loads(native_id(chosen))
                rate = validate_title(chosen, expected[key, tier])
                (out / "selected-tier-before-inset.txt").write_bytes(keyboard())
                (out / 'selected-tier-before.xml').write_bytes(raw)
                (out / 'selected-tier-before.png').write_bytes(adb('exec-out', 'screencap', '-p'))
        if chosen is not None:
            buttons = [n for n in contained if native_id(n).startswith('["published-deposit-details",')
                       and json.loads(native_id(n)) == ['published-deposit-details', key, tier]
                       and text(n) == 'Product details' and enabled(n)]
            if len(buttons) == 1:
                button = buttons[0]
                (out / "selected-tier-action-inset.txt").write_bytes(keyboard())
                (out / 'selected-tier-action.xml').write_bytes(raw)
                (out / 'selected-tier-action.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                write(out / 'selected-tier-touch.json', dict(buttonBounds=rectangle(button), tierId=native_id(chosen)))
                break
        forward = next((n for n in contained if text(n) == 'Next page' and enabled(n)), None)
        if wanted and chosen is None and forward:
            press(forward)
            time.sleep(0.8)
            continue
        x, height = (left + right) // 2, bottom - top
        adb('shell', 'input', 'swipe', str(x), str(top + height * 3 // 4),
            str(x), str(top + height // 2), '600')
    else:
        (out / 'unselected-handset.xml').write_bytes(raw)
        raise ValueError('No native Product details action for the selected published tier')
    press(button)
    wanted = [
        "rate-evidence",
        edition["tag"],
        edition["coreSha256"],
        section,
        key,
        tier,
    ]
    deadline = time.monotonic() + 90
    while time.monotonic() < deadline:
        raw, nodes = reader.view()
        quote = next(
            (
                n
                for n in nodes
                if native_id(n).startswith('["rate-evidence",')
                and json.loads(native_id(n)) == wanted
            ),
            None,
        )
        if quote is not None:
            prices = [
                n
                for n in quote.iter("node")
                if native_id(n) == "selected-offer-rate" and visible(n)
            ]
            detail = text(prices[0]) if len(prices) == 1 else ""
            if not re.fullmatch(r"\d+(?:\.\d+)?%", detail) or Decimal(
                detail[:-1]
            ) != Decimal(rate[:-1]):
                raise ValueError("Selected tier details show a different price")
            (out / "selected-tier-after-inset.txt").write_bytes(keyboard())
            (out / "selected-tier-after.xml").write_bytes(raw)
            (out / "selected-tier-after.png").write_bytes(
                adb("exec-out", "screencap", "-p")
            )
            write(
                out / "selected-tier.json",
                dict(product=key, tier=tier, rate=rate, evidenceId=wanted),
            )
            return
        time.sleep(0.4)
    (out / "selected-tier-timeout.xml").write_bytes(raw)
    raise ValueError(
        "Product details did not identify the selected edition, product and tier"
    )


def keyboard():
    visible, _, line = keyboard_state(
        adb("shell", "dumpsys", "window", "displays").decode("utf-8")
    )
    if visible:
        raise ValueError("The keyboard covers the native catalogue")
    return line.encode("utf-8")


def collect_unpriced(reader, core, details, edition, apk_sha, sha, out):
    priced = {
        row["product_key"]
        for section in core["sections"].values()
        for row in section["rates"]
    }
    total = sum(
        key not in priced
        and entry.get("displayIdentity", {}).get("productCategory")
        == "TRANS_AND_SAVINGS_ACCOUNTS"
        for key, entry in details["products"].items()
    )

    def wait(name, predicate):
        deadline = time.monotonic() + 120
        while time.monotonic() < deadline:
            raw, nodes = reader.view()
            result = predicate(nodes)
            if result is not None:
                (out / (name + ".xml")).write_bytes(raw)
                return result
            time.sleep(0.4)
        (out / (name + "-timeout.xml")).write_bytes(raw)
        raise ValueError("Missing unpriced catalogue checkpoint: " + name)

    def tap_label(name, label):
        previous = None
        def settled(nodes):
            nonlocal previous
            if label == 'No listed rate' and any(text(n) == 'Filter \u00b7 Loading' for n in nodes):
                previous = None
                return None
            control = next((n for n in nodes if text(n) == label and enabled(n) and visible(n)), None)
            current = rectangle(control) if control is not None else None
            stable = current is not None and current == previous
            previous = current
            return control if stable else None
        press(wait(name, settled))

    adb("shell", "wm", "size", "720x1600")
    adb("shell", "wm", "density", "320")
    Native(out / "startup").open_initial("/browse")
    tap_label("savings-tab", "Savings")
    wait(
        "priced-savings",
        lambda nodes: next(
            (n for n in nodes if native_id(n) == "rate-card-Savings"), None
        ),
    )
    tap_label("filters", "Temporary filters")
    wait("priced-filter-count", lambda nodes: next((n for n in nodes if enabled(n) and visible(n)
        and re.fullmatch(r"Show [0-9,]+ rates?", text(n))), None))
    tap_label("unpriced-option", "No listed rate")
    tap_label(
        "applied-unpriced-count",
        "Show " + f"{total:,}" + (" product" if total == 1 else " products"),
    )
    if total:
        wait(
            "handset",
            lambda nodes: next(
                (n for n in nodes if native_id(n).startswith("product-unlisted:")), None
            ),
        )
    else:
        wait(
            "empty-unpriced",
            lambda nodes: next(
                (n for n in nodes if text(n) in ("No products", "No matches")), None
            ),
        )
    keyboard()
    (out / "handset.png").write_bytes(adb("exec-out", "screencap", "-p"))
    adb("shell", "wm", "size", "720x4800")
    offset = 0
    with ZipFile(out / "native-pages.zip", "w", ZIP_DEFLATED) as archive:
        while offset < total:

            def page(nodes):
                for n in nodes:
                    footer = re.fullmatch(
                        r"([\d,]+)–([\d,]+) / ([\d,]+) products?", text(n)
                    )
                    if footer:
                        lo, hi, claimed = (
                            int(x.replace(",", "")) for x in footer.groups()
                        )
                        if lo == offset + 1 and claimed == total and hi >= lo:
                            cards = [
                                n
                                for n in nodes
                                if native_id(n).startswith("product-unlisted:")
                                and enabled(n)
                            ]
                            if len(cards) == hi - lo + 1:
                                return hi, nodes
                return None

            tag = "products-" + str(offset + 1)
            archive.writestr(tag + "-ime.txt", keyboard())
            hi, nodes = wait(tag, page)
            archive.writestr(tag + ".xml", (out / (tag + ".xml")).read_bytes())
            archive.writestr(tag + "-ime-after.txt", keyboard())
            if hi < total:
                press(next(n for n in nodes if text(n) == "Next page" and enabled(n)))
            offset = hi
    write(
        out / "summary.json",
        dict(status="matched", sourceSha=sha, apkSha256=apk_sha, **edition),
    )
    write(
        out / "independent-native-replay.json",
        census_unpriced(out, core, details, edition, apk_sha, sha),
    )


def collect_precision(reader, core, edition, out, apk_sha, sha):
    rows = core["sections"]["Savings"]["rates"]
    expected = {(r["product_key"], r["rate_index"]): r for r in rows}
    targets = precision_identities(core)
    adb("shell", "wm", "size", "720x1600")
    adb("shell", "wm", "density", "320")
    prefix = f"published-deposit-tiers-Savings-{edition['coreSha256']}-"
    for index, identity in enumerate(sorted(targets), 1):
        case = out / f"selected-{index:03d}"
        case.mkdir()
        adb("shell", "am", "force-stop", PACKAGE)
        Native(case / "startup").open_initial("/browse")
        with ZipFile(case / "navigation.zip", "w", ZIP_DEFLATED) as archive:
            reader.open_tiers("Savings", prefix, archive, "precision")
        field = reader.device(className="android.widget.EditText", packageName=PACKAGE)
        name = expected[identity]["product_name"]
        field.set_text(name)
        deadline = time.monotonic() + 45
        presses = 0
        next_press = 0
        search_rows = [r for r in rows if name.casefold() in r["product_name"].casefold()
                       or name.casefold() in r["provider"].casefold()]
        search_counts = (len({r["product_key"] for r in search_rows}), len(search_rows))
        hidden_count = 0
        while time.monotonic() < deadline:
            tree, nodes = reader.view()
            found = any(n.get("class") == "android.widget.EditText" and n.get("text") == name for n in nodes)
            count_text = next((text(n) for n in nodes if native_id(n) == "published-deposit-count"), "")
            count = re.fullmatch(r"([\d,]+) / [\d,]+ products · ([\d,]+) rates", count_text)
            settled = found and count and tuple(int(v.replace(",", "")) for v in count.groups()) == search_counts
            ime, _, inset = keyboard_state(adb("shell", "dumpsys", "window", "displays").decode("utf-8"))
            if ime:
                hidden_count = 0
                if settled and presses < 4 and time.monotonic() >= next_press:
                    (case / f"search-keyboard-{presses}.xml").write_bytes(tree)
                    (case / f"search-keyboard-{presses}.txt").write_text(inset)
                    # The submitted native Search action blurs the TextInput; Android
                    # Back dismisses a keyboard that remains open after submission.
                    adb("shell", "input", "keyevent", "KEYCODE_ENTER" if presses == 0 else "KEYCODE_BACK")
                    presses += 1
                    next_press = time.monotonic() + 2
            elif settled:
                hidden_count += 1
                if hidden_count >= 3:
                    (case / "search.xml").write_bytes(tree)
                    (case / "search-inset.txt").write_text(inset)
                    break
            else:
                hidden_count = 0
            time.sleep(0.5)
        else:
            (case / "search-timeout.xml").write_bytes(tree)
            (case / "search-timeout-inset.txt").write_text(inset)
            raise ValueError("Source product search did not settle with the keyboard closed")
        select_published_tier(reader, "Savings", expected, edition, case, wanted=identity)
    write(out / "summary.json", dict(status="matched", edition=edition, apkSha256=apk_sha, sourceSha=sha))
    write(out / "independent-native-replay.json", census_precision(out, core, edition, apk_sha, sha))


def catalogue_page(nodes, prefix, consecutive_missing):
    matches = [node for node in nodes if native_id(node).startswith(prefix)]
    if len(matches) > 1:
        raise ValueError("Ambiguous native catalogue identity")
    if matches:
        return matches[0], 0
    if consecutive_missing >= 8:
        raise ValueError("Android lost the edition-bound catalogue")
    return None, consecutive_missing + 1


def run(section, sources, apk, out, sha):
    out.mkdir(parents=True, exist_ok=True)
    edition = load(sources / "edition.json")
    day = re.fullmatch(r"app-payload-(\d{4}-\d{2}-\d{2})-r\d{6}", edition["tag"])[1]
    archive = SourceArchive(sources, False)
    core, confirmed = edition_inputs(archive, day)
    if confirmed != edition:
        raise ValueError("Frozen edition mismatch")
    install = (
        adb("shell", "pm", "path", PACKAGE).decode().strip().removeprefix("package:")
    )
    apk_sha = digest(adb("exec-out", "cat", install))
    if apk_sha != digest(apk.read_bytes()):
        raise ValueError("Unexpected installed APK")
    mode = None
    targets = {}
    details = None
    if '-website-' in section:
        from paired_financial_website_sources import from_frozen, target_population, apply_population
        section, mode = section.split('-website-')
        if mode not in ('on', 'off') or section not in ('Savings', 'Savings-unpriced'):
            raise ValueError('Unexpected native website census role')
        details, sources_by_key, _ = from_frozen(archive, edition)
        population = target_population(core, details, sources_by_key, section == 'Savings-unpriced')
        write(out / 'website-population.json', population)
        targets = population['included']
        reader = Reader()
        adb("shell", "wm", "size", "720x1600")
        adb("shell", "wm", "density", "320")
        Native(out / 'website-initial').open_initial('/browse')
        initial = website_preference(reader, True, 'website-default-on', out, require_priced=True)
        if mode == 'off':
            press(initial)
            website_preference(reader, False, 'website-switched-off', out, require_priced=True)
            before_pid = int(adb('shell', 'pidof', PACKAGE).strip())
            adb('shell', 'am', 'force-stop', PACKAGE)
            Native(out / 'website-relaunch').open_initial('/browse')
            website_preference(reader, False, 'website-off-after-relaunch', out, require_priced=True)
            after_pid = int(adb('shell', 'pidof', PACKAGE).strip())
            if min(before_pid, after_pid) <= 0 or before_pid == after_pid:
                raise ValueError('Persisted website preference has no new Android application process')
            write(out / 'website-relaunch.json', dict(beforePid=before_pid, afterPid=after_pid))
        if mode == 'on':
            core, details = apply_population(core, details, targets, section == 'Savings-unpriced')
    if section == "Savings-selected":
        collect_precision(Reader(), core, edition, out, apk_sha, sha)
        return
    if section == "Savings-unpriced":
        data = (sources / "bodies" / edition["detailsSha256"]).read_bytes()
        if digest(data) != edition["detailsSha256"]:
            raise ValueError("Frozen details changed")
        collect_unpriced(
            Reader(),
            core,
            details if details is not None else json.loads(gzip.decompress(data)),
            edition,
            apk_sha,
            sha,
            out,
        )
        return
    rows = core["sections"][section]["rates"]
    expected = {(r["product_key"], r.get("rate_index")): r for r in rows}
    if not rows or len(expected) != len(rows):
        raise ValueError("Missing or ambiguous published tier keys")
    prefix = f"published-deposit-tiers-{section}-{edition['coreSha256']}-"
    reader = Reader(mode)
    seen = set()
    page = 1
    pages = {}
    prev_range = 0
    required = 0
    attempts = 0
    identical = 0
    consecutive_missing = 0
    last_view = None
    deadline = time.monotonic() + 3 * 3600
    with ZipFile(out / "native-hierarchies.zip", "w", ZIP_DEFLATED) as evidence:
        adb("shell", "wm", "size", "720x1600")
        adb("shell", "wm", "density", "320")
        Native(out / "startup").open_initial("/browse")
        reader.open_tiers(section, prefix, evidence, "selection")
        if mode:
            website_preference(reader, mode == 'on', 'website-catalogue', out)
        select_published_tier(reader, section, expected, edition, out)
        if mode == 'on':
            observe_website_link(reader, out, targets)
        adb("shell", "input", "keyevent", "4")
        deadline_back = time.monotonic() + 60
        while not any(native_id(n).startswith(prefix) for n in reader.view()[1]):
            if time.monotonic() >= deadline_back:
                raise ValueError("Back did not return to the original tier list")
            time.sleep(0.4)
        (out / "ordinary-handset.png").write_bytes(adb("exec-out", "screencap", "-p"))
        # Keep the selected product and price on a normal phone above. A taller
        # viewport reduces repeated scrolling during the complete tier inventory.
        adb("shell", "wm", "size", "1080x4800")
        adb("shell", "wm", "density", "240")
        # Display configuration recreates MainActivity on some emulator images.
        # Start the independent census on its own route only after resizing.
        adb("shell", "am", "force-stop", PACKAGE)
        Native(out / "inventory-startup").open_initial("/browse")
        reader.open_tiers(section, prefix, evidence, "inventory")
        while time.monotonic() < deadline:
            attempts += 1
            before = keyboard()
            raw, nodes = reader.view()
            after = keyboard()
            if before != after:
                raise ValueError("Android keyboard changed while reading a tier")
            evidence.writestr(f"ime-{attempts:04}.txt", after)
            evidence.writestr(f"viewport-{attempts:04}.xml", raw)
            body, consecutive_missing = catalogue_page(nodes, prefix, consecutive_missing)
            if body is None:
                time.sleep(0.3)
                continue
            page_text = re.fullmatch(r"(\d+)-(\d+)", native_id(body)[len(prefix) :])
            if not page_text:
                raise ValueError("Missing page identity")
            active, total_pages = map(int, page_text.groups())
            # A slower native transition can still expose the preceding full page.
            if active == page - 1:
                if identical % 3 == 2:
                    bounds = rectangle(body)
                    control = page_control(body, page)
                    if control is None:
                        # A missed tap during a footer animation can leave the
                        # same page at its top. Reach its actual footer again.
                        x = (bounds[0] + bounds[2]) // 2
                        height = bounds[3] - bounds[1]
                        adb("shell", "input", "swipe", str(x), str(bounds[1] + height * 4 // 5),
                            str(x), str(bounds[1] + height // 4), "900")
                    else:
                        evidence.writestr(f"retry-{attempts:04}.json", json.dumps(dict(
                            fromPage=active, toPage=page, action=text(control), bounds=rectangle(control))))
                        tap_settled_page(reader, native_id(body), page, evidence, attempts)
                identical += 1
                if identical > 15:
                    raise ValueError("Could not advance ordinary page navigation")
                time.sleep(0.3)
                continue
            if active != page:
                raise ValueError("Unexpected page skip")
            l, t, r, b = rectangle(body)
            body_nodes = list(body.iter("node"))
            keys = pages.setdefault(page, set())
            footprint = []
            for n in body_nodes:
                rid = native_id(n)
                if not rid.startswith('["published-deposit-tier",'):
                    continue
                nl, nt, nr, nb = rectangle(n)
                if (
                    not l <= nl < nr <= r
                    or not t < nt < nb < b
                    or n.get("visible-to-user") == "false"
                ):
                    continue
                _, key, tier = json.loads(rid)
                validate_title(n, expected[key, tier])
                keys.add((key, tier))
                footprint.append((key, tier, nt))
            footer = None
            for n in body_nodes:
                m = re.fullmatch(r"([\d,]+)–([\d,]+) / ([\d,]+) rates?", text(n))
                if m:
                    footer = tuple(int(v.replace(",", "")) for v in m.groups())
                    break
            next_button = next((n for n in body_nodes if text(n) == "Next page"), None)
            at_footer = footer is not None and next_button is not None and rectangle(next_button)[3] <= b
            if at_footer:
                claimed = required_page_tiers(footer, prev_range, len(expected), keys, seen)
                if required and claimed != required:
                    raise ValueError("Native footer changed during page traversal")
                required = claimed
            if required and len(keys) > required:
                raise ValueError("Native page exposed more tiers than its footer")
            if at_footer and len(keys) == required:
                seen.update(keys)
                prev_range = footer[1]
                if page == total_pages:
                    if enabled(next_button) or seen != set(expected):
                        raise ValueError("Incomplete terminal catalogue page")
                    break
                if not enabled(next_button):
                    raise ValueError("No usable Next control before last page")
                tap_settled_page(reader, native_id(body), page + 1, evidence, attempts)
                page += 1
                required = 0
                identical = 0
                last_view = None
                continue
            # A page switch may preserve the previous scroll offset. Read back
            # toward the top until every claimed tier has actually been visible.
            rewind = len(keys) < required
            signature = (active, rewind, tuple(footprint))
            identical = identical + 1 if signature == last_view else 0
            if identical >= 4:
                raise ValueError(
                    "Android scrolling stopped before the complete page footer"
                )
            last_view = signature
            x = (l + r) // 2
            height = b - t
            start, end = t + height * 4 // 5, t + height // 4
            if rewind:
                start, end = end, start
            adb(
                "shell",
                "input",
                "swipe",
                str(x),
                str(start),
                str(x),
                str(end),
                "900",
            )
        else:
            raise TimeoutError("Catalogue traversal exceeded its budget")
    write(
        out / "summary.json",
        dict(
            status="matched",
            edition={"sha256": edition["coreSha256"]},
            sourceSha=sha,
            apkSha256=apk_sha,
            section=section,
            viewports=attempts,
        ),
    )
    replay = census_rows(out, core, edition, section, apk_sha, sha)
    replay["selectedQuote"] = selected_quote(out, core, edition, section)
    write(out / "independent-native-replay.json", replay)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("section", choices=("Savings", "TD", "Savings-unpriced", "Savings-selected",
        "Savings-website-on", "Savings-website-off", "Savings-unpriced-website-on", "Savings-unpriced-website-off"))
    parser.add_argument("sources", type=Path)
    parser.add_argument("apk", type=Path)
    parser.add_argument("out", type=Path)
    args = parser.parse_args()
    run(args.section, args.sources, args.apk, args.out, os.environ["SOURCE_SHA"])
