"""Join independent native Savings inventories to the APK and frozen edition used by both Android roles."""

import gzip
import hashlib
import json
from pathlib import Path

SECTIONS = ("Savings", "Savings-unpriced", "Savings-selected")
BEHAVIOR = "savings-publication-catalogue"


def read(path):
    return json.loads(path.read_bytes())


def sha(path):
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def verified_asset(root, expected):
    blob = root / "sources" / "bodies" / expected
    if sha(blob) != expected:
        raise ValueError("Savings census input differs from the frozen edition")
    return json.loads(gzip.decompress(blob.read_bytes()))


def check_seed(directory, edition):
    before = read(directory / "public-cache-seed.json")
    after = read(directory / "public-cache-verify.json")
    if (
        before != after
        or before.get("edition") != edition
        or not before.get("serial")
        or not before.get("files")
    ):
        raise ValueError("Savings census did not retain the same installed edition")
    if before.get("activeDefaultNetwork") != "none" or before.get("airplaneMode") is not True:
        raise ValueError("Savings census lacks offline edition verification")


def protected_census(root, edition, build, scope, proofs):
    from paired_financial_measure import canonical, digest, write
    from paired_financial_catalogue_replay import (
        census_precision,
        census_rows,
        census_unpriced,
        selected_quote,
    )
    from paired_savings_primary import source_for_selected

    core = verified_asset(root, edition["coreSha256"])
    details = verified_asset(root, edition["detailsSha256"])
    source, apk = build["sourceSha"], build["apkSha256"]
    context = dict(sourceSha=source, apkSha256=apk, edition=edition, scopeSha256=scope["scopeSha256"])
    summary, archives = {}, {}
    for section in SECTIONS:
        directory = root / "savings-census" / section
        if read(directory / "identity.json") != context:
            raise ValueError("Different protected Savings role, edition, scope or binary")
        check_seed(directory / "seed", edition)
        evidence = directory / "census"
        if section == "Savings":
            summary["priced"] = census_rows(evidence, core, edition, "Savings", apk, source)
            summary["ordinaryQuote"] = selected_quote(evidence, core, edition, "Savings")
        elif section == "Savings-unpriced":
            summary["unpriced"] = census_unpriced(evidence, core, details, edition, apk, source)
        else:
            summary["precision"] = census_precision(evidence, core, edition, apk, source)
        archives[section] = {
            p.relative_to(directory).as_posix(): sha(p) for p in sorted(directory.rglob("*")) if p.is_file()
        }
    if (
        not summary["precision"]["required"]
        or not summary["unpriced"]["products"]
        or not summary["priced"]["tiers"]
    ):
        raise ValueError("Missing positive priced, unpriced or selected-precision proof")
    summary["primarySourceTiers"] = source_for_selected(root, core, details, summary["precision"]["selected"])
    acquisition = root / "sources" / "precision"
    records = read(acquisition / "products.json")
    expected = {tier["product"]: tier["sourceSha256"] for tier in summary["primarySourceTiers"]}
    if {key: entry["sha256"] for key, entry in records.items()} != expected:
        raise ValueError("Different frozen Savings precision product set")
    summary["precisionSourceAcquisition"] = dict(products=records, requestsSha256=sha(acquisition / "requests.json"))
    actual = read(root / "savings-actual.json")
    if actual != read(Path(__file__).with_name("paired_savings_scope_expected.json")):
        raise ValueError("Saved eligibility, exact detail action or unpriced section changed")
    summary["savedScopeAndUnpriced"] = actual
    boundary = read(root / "savings-source-boundary.json")
    if boundary != dict(baseSha=scope["baseSha"], headSha=scope["headSha"], scopeSha256=scope["scopeSha256"]):
        raise ValueError("Missing protected shared-source verification")
    folder = root / "candidate" / "behaviors" / BEHAVIOR
    folder.mkdir(parents=True, exist_ok=True)
    write(folder / "observations.json", {**context, **summary, "sourceBoundary": boundary})
    write(folder / "native-files.json", archives)
    files = {name: sha(folder / name) for name in ("native-files.json", "observations.json")}
    write(folder / "proof-files.json", files)
    return [*proofs, dict(id=BEHAVIOR, status="passed", evidenceSha256=digest(canonical(files)))]
