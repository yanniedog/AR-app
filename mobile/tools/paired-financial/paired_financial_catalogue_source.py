"""Import a reviewed catalogue PR APK as data for independent native collection."""

import argparse
import hashlib
import io
import json
import re
import stat
import subprocess
import time
from pathlib import Path
from zipfile import ZipFile

from paired_financial_candidate import REPO, api
from paired_financial_measure import write

RECIPES = {
    732: ("savings-catalogue-candidate.yml", "567e5f69fb993d361013ddcb545030e00d134c74",
          ["Savings-website-on", "Savings-website-off", "Savings-unpriced-website-on", "Savings-unpriced-website-off"]),
    726: ("savings-catalogue-candidate.yml", "ddce4c2d26b465be8e7aea1cd5c7c03a16011e6f",
          ["Savings", "Savings-unpriced", "Savings-selected"]),
    716: ("deposit-candidate-evidence.yml", "055960afd6868f88d2ecb813c515edc0c75a15c7",
          ["Savings", "TD", "Savings-unpriced"]),
}


def source_archive(asset, source, directory):
    if asset["expired"] or not 0 < asset["size_in_bytes"] < 150 * 1024 * 1024:
        raise ValueError("Invalid source APK archive size or lifetime")
    data = api(f"actions/artifacts/{asset['id']}/zip", True)
    if (
        "sha256:" + hashlib.sha256(data).hexdigest() != asset["digest"]
        or len(data) != asset["size_in_bytes"]
    ):
        raise ValueError("Original GitHub APK archive digest differs")
    with ZipFile(io.BytesIO(data)) as archive:
        if sorted(archive.namelist()) != sorted(
            ["app.apk", "apk.sha256", "source-sha.txt", "build-sha.txt"]
        ):
            raise ValueError("Unexpected source archive members")
        for entry in archive.infolist():
            maximum = 128 * 1024 * 1024 if entry.filename == "app.apk" else 512
            if not 0 < entry.file_size <= maximum or stat.S_ISLNK(
                entry.external_attr >> 16
            ):
                raise ValueError("Invalid source archive member")
        apk = archive.read("app.apk")
        sha = hashlib.sha256(apk).hexdigest()
        merge = archive.read("build-sha.txt").decode("ascii").strip()
        if (
            archive.read("source-sha.txt").decode("ascii").strip() != source
            or archive.read("apk.sha256").decode("ascii").strip() != sha + "  app.apk"
            or not re.fullmatch("[0-9a-f]{40}", merge)
        ):
            raise ValueError("Recorded source or APK digest differs")
    source_tree = api("git/commits/" + source)["tree"]["sha"]
    tested = api("git/commits/" + merge)
    if (
        len(tested["parents"]) != 2
        or tested["parents"][1]["sha"] != source
        or tested["tree"]["sha"] != source_tree
    ):
        raise ValueError("Compiled merge is not the exact PR source tree")
    directory.mkdir(exist_ok=True, parents=True)
    (directory / "app.apk").write_bytes(apk)
    return dict(
        apkSha256=sha,
        sourceSha=source,
        sourceTree=source_tree,
        buildSha=merge,
        buildBaseSha=tested["parents"][0]["sha"],
        artifactDigest=asset["digest"],
        artifactId=asset["id"],
    )


def released_source(feature, directory):
    releases = api("releases?per_page=100")
    published = next(
        (
            r
            for r in releases
            if not r["draft"]
            and not r["prerelease"]
            and re.fullmatch(r"app-v\d+\.\d+\.\d+", r["tag_name"])
        ),
        None,
    )
    if not published:
        raise ValueError("No immutable public Android release is available")
    tag = published["tag_name"]
    source = api("commits/" + tag)["sha"]
    if api("compare/" + feature["merge_commit_sha"] + "..." + source)["status"] not in (
        "ahead",
        "identical",
    ):
        raise ValueError("The released APK predates the feature")
    assets = [
        a
        for a in published["assets"]
        if a["name"] == "app-preview.apk" and a["state"] == "uploaded"
    ]
    if len(assets) != 1 or not 0 < assets[0]["size"] < 128 * 1024 * 1024:
        raise ValueError("Invalid public APK identity or size")
    asset = assets[0]
    directory.mkdir(exist_ok=True, parents=True)
    apk = directory / "app.apk"
    subprocess.run(
        [
            "gh",
            "release",
            "download",
            tag,
            "--repo",
            REPO,
            "--pattern",
            asset["name"],
            "--output",
            str(apk),
        ],
        check=True,
        timeout=240,
    )
    actual = hashlib.sha256(apk.read_bytes()).hexdigest()
    if apk.stat().st_size != asset["size"] or "sha256:" + actual != asset["digest"]:
        raise ValueError("Downloaded public APK digest differs")
    write(
        directory / "source.json",
        dict(sourceSha=source, releaseTag=tag, assetId=asset["id"], apkSha256=actual),
    )


def main(directory, pr):
    recipe, reviewed_blob, sections = RECIPES[pr]
    workflow = ".github/workflows/" + recipe
    feature = api("pulls/" + str(pr))
    if feature["merged"]:
        released_source(feature, directory)
        return sections
    if feature["state"] != "open" or feature["head"]["repo"]["full_name"] != REPO:
        raise ValueError("Expected the open same-repository feature PR")
    head = feature["head"]["sha"]
    base_ref = feature["base"]["ref"]
    if base_ref != "main":
        if pr != 732:
            raise ValueError("Unexpected base for reviewed feature")
        catalogue = api("pulls/726")
        if (feature["base"]["repo"]["full_name"] != REPO or
            catalogue["head"]["repo"]["full_name"] != REPO or base_ref != catalogue["head"]["ref"] or
            catalogue["head"]["sha"] != feature["base"]["sha"]):
            raise ValueError("Website feature's stacked base is not the reviewed Savings catalogue")
    if (
        not re.fullmatch("[0-9a-f]{40}", head)
        or api("contents/" + workflow + "?ref=" + head)["sha"] != reviewed_blob
    ):
        raise ValueError("Feature source or reviewed build recipe differs")
    runs = api(
        f"actions/workflows/{recipe}/runs?event=pull_request&head_sha="
        + head
        + "&per_page=100"
    )
    if runs["total_count"] > 100:
        raise ValueError("Incomplete feature workflow run list")
    matches = [
        r
        for r in runs["workflow_runs"]
        if r["head_sha"] == head
        and r["event"] == "pull_request"
        and r["path"] == workflow
        and r["head_repository"]["full_name"] == REPO
        and any(
            p["number"] == pr
            and p["head"]["sha"] == head
            and p["base"]["ref"] == base_ref
            for p in r["pull_requests"]
        )
    ]
    if not matches:
        raise ValueError("No source-bound feature workflow")
    run = max(matches, key=lambda r: r["run_number"])
    rid = run["id"]
    deadline = time.monotonic() + 3600
    while time.monotonic() < deadline:
        jobs = api(f"actions/runs/{rid}/attempts/{run['run_attempt']}/jobs?per_page=100")
        assets = api(f"actions/runs/{rid}/artifacts?name=explorer-apk-{head}&per_page=100")
        if jobs["total_count"] != len(jobs["jobs"]) or assets["total_count"] > 1:
            raise ValueError("Missing or ambiguous feature evidence")
        build = [j for j in jobs["jobs"] if j["name"] == "candidate-apk"]
        if len(build) > 1 or any(j["status"] == "completed" and j["conclusion"] != "success" for j in build):
            raise ValueError("Exact source build failed or was superseded")
        if build and build[0]["conclusion"] == "success" and assets["total_count"] == 1:
            break
        if api("pulls/" + str(pr))["head"]["sha"] != head:
            raise ValueError("Selected feature source changed during compilation")
        time.sleep(30)
    else:
        raise ValueError("Timed out waiting for the exact feature APK")
    asset = assets["artifacts"][0]
    builds = [
        j
        for j in jobs["jobs"]
        if j["name"] == "candidate-apk"
        and j["conclusion"] == "success"
        and j["head_sha"] == head
        and any(
            s["name"] == "Build the candidate APK against the live publication"
            and s["conclusion"] == "success"
            for s in j["steps"]
        )
    ]
    if (
        not builds
        or asset["workflow_run"]["id"] != rid
        or asset["workflow_run"]["head_sha"] != head
    ):
        raise ValueError("No successful source-bound Android compilation")
    provenance = source_archive(asset, head, directory)
    if all(
        p["base"]["sha"] != provenance["buildBaseSha"]
        for p in run["pull_requests"]
        if p["number"] == pr
    ):
        raise ValueError(
            "Tested merge's first parent differs from the triggering PR base"
        )
    write(
        directory / "source.json",
        dict(**provenance, prNumber=pr, runId=rid, recipeBlob=reviewed_blob, buildJobIds=[b["id"] for b in builds]),
    )

    return sections


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("directory", type=Path)
    parser.add_argument("pr", type=int, choices=RECIPES)
    args = parser.parse_args()
    print(json.dumps(main(args.directory, args.pr)))
