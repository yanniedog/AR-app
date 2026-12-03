"""Download one immutable public APK and bind its native census to the selected live edition."""
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from rate_sources import DELIVERY, fetch, verified
from savings_display import PACKAGE, adb


def matches(key, pattern):
    value = os.environ[key]
    if not re.fullmatch(pattern, value):
        raise ValueError("Invalid " + key)
    return value


def gh(endpoint):
    return json.loads(subprocess.check_output(["gh", "api", "repos/yanniedog/AR-app/" + endpoint], timeout=60))


def edition_identity(tag, expected_digest):
    index = json.loads(fetch(DELIVERY + "app-payload-latest/dates-index.json"))
    day = index["latest_date"]
    head = index["revision_heads"][day]
    if f"app-payload-{day}-r{head['revision']:06d}" != tag or head["manifest_sha256"] != expected_digest:
        raise ValueError("The selected public payload differs from the requested frozen edition")
    manifest = json.loads(verified(fetch(DELIVERY + tag + "/manifest.json"), expected_digest))
    if manifest["tag"] != tag or manifest["run_date"] != day:
        raise ValueError("Wrong public manifest identity")
    return dict(tag=tag, manifestSha256=expected_digest, coreSha256=manifest["files"]["core"]["sha256"],
                detailsSha256=manifest["files"]["details"]["sha256"])


def prepare():
    release_tag = matches("RELEASE_TAG", r"app-(?:arm-)?v\d+\.\d+\.\d+")
    commit = matches("RELEASE_SHA", r"[0-9a-f]{40}")
    digest = matches("APK_DIGEST", r"[0-9a-f]{64}")
    edition = edition_identity(matches("EDITION_TAG", r"app-payload-\d{4}-\d{2}-\d{2}-r\d{6}"),
                              matches("MANIFEST_DIGEST", r"[0-9a-f]{64}"))
    release = gh("releases/tags/" + release_tag)
    if release["tag_name"] != release_tag or release["draft"] or gh("commits/" + release_tag)["sha"] != commit:
        raise ValueError("Wrong public release or source commit")
    assets = [asset for asset in release["assets"] if asset["name"] == "app-preview.apk"]
    if len(assets) != 1 or assets[0]["digest"] != "sha256:" + digest or assets[0]["state"] != "uploaded":
        raise ValueError("Released APK asset digest or state differs")
    asset = assets[0]
    dest = Path("candidate")
    dest.mkdir(exist_ok=True)
    apk = dest / "app.apk"
    subprocess.run(["gh", "release", "download", release_tag, "--repo", "yanniedog/AR-app",
                    "--pattern", asset["name"], "--output", str(apk)], check=True, timeout=240)
    if apk.stat().st_size != asset["size"] or hashlib.sha256(apk.read_bytes()).hexdigest() != digest:
        raise ValueError("Publicly downloaded APK bytes differ")
    (dest / "source-sha.txt").write_text(commit + "\n")
    receipt = dict(releaseTag=release_tag, sourceSha=commit, assetId=asset["id"], assetUrl=asset["browser_download_url"],
                   apkSha256=digest, edition=edition)
    (dest / "public-release.json").write_text(json.dumps(receipt, indent=2))


def finish():
    release = json.loads(Path("candidate/public-release.json").read_text())
    out = Path("savings-display")
    census = json.loads((out / "summary.json").read_text())
    edition = release["edition"]
    if (census["sourceSha"], census["apkSha256"], census["status"]) != (release["sourceSha"], release["apkSha256"], "matched"):
        raise ValueError("Native census has no successful observations for the requested public APK")
    if os.environ.get('DISPLAY_WEBSITE') and census.get('websiteMode') != os.environ['DISPLAY_WEBSITE']:
        raise ValueError('Released census used the wrong lender website preference')
    meta = json.loads(adb("exec-out", "cat", "/data/user/0/" + PACKAGE + "/files/payload/core-meta.json"))
    if (meta["coreSha"], meta["detailsSha"]) != (edition["coreSha256"], edition["detailsSha256"]):
        raise ValueError("Installed application's selected core/details disagree with the public edition")
    native_tag = census["edition"]["tag"] if "edition" in census else census["tag"]
    if native_tag != edition["tag"] or edition != edition_identity(edition["tag"], edition["manifestSha256"]):
        raise ValueError("Public edition changed during the census")
    installed = adb("shell", "pm", "path", PACKAGE).decode().strip().removeprefix("package:")
    if hashlib.sha256(adb("exec-out", "cat", installed)).hexdigest() != release["apkSha256"]:
        raise ValueError("Installed public APK changed")
    app = adb("shell", "dumpsys", "package", PACKAGE).decode()
    identity = {}
    for key in ("versionName", "primaryCpuAbi"):
        match = re.search(r"^\s*" + key + r"=(\S+)", app, re.M)
        if not match:
            raise ValueError("Missing package identity " + key)
        identity[key] = match[1]
    if identity["versionName"] != release["releaseTag"].split("v", 1)[1]:
        raise ValueError("Installed release version differs")
    release["installed"] = identity
    release["supportedAbis"] = adb("shell", "getprop", "ro.product.cpu.abilist").decode().strip()
    (out / "public-release.json").write_text(json.dumps(release, indent=2))


if __name__ == "__main__":
    {"prepare": prepare, "finish": finish}[sys.argv[1]]()
