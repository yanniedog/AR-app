"""Exercise two pinned Savings editions on a disposable emulator running the exact candidate APK."""

import argparse
import base64
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import tarfile
import tempfile
import time
import urllib.request
import zipfile

from paired_financial_android import PACKAGE, adb, shell
from paired_financial_behavior import run, require
from paired_financial_public_seed import android_uid, disconnected, isolate_before_launch, network_sample, protect_app_network

FIXTURES = Path(__file__).with_name("tcu-fixtures")
KEY_SHA = "221e0a3106aa4c3ccc154e0a418b55020b3f9ea6e84f92e8749cd9e2f39f5e58"
EXPO_ARCHIVE = "https://registry.npmjs.org/expo/-/expo-54.0.38.tgz"
EXPO_INTEGRITY = "W8ZpBjx6nKRbZ0xyE1klb8KSdHRCRgPDm4HHNL+p9AHbNQJD845gB9jcXfO9SRWsvkGtE52QsWoYQZpQEV9YVw=="


def sha(data):
    return hashlib.sha256(data).hexdigest()


def encode(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()


def public_test_keystore():
    # The Expo template ships this example identity publicly. It must also sign the candidate.
    template = Path("mobile/node_modules/expo/template.tgz")
    if template.is_file():
        archive = template.read_bytes()
    else:
        with urllib.request.urlopen(EXPO_ARCHIVE, timeout=60) as response:
            outer = response.read(20 * 1024 * 1024)
        require(
            base64.b64encode(hashlib.sha512(outer).digest()).decode() == EXPO_INTEGRITY,
            "Expo package digest differs",
        )
        with tarfile.open(fileobj=io.BytesIO(outer), mode="r:gz") as npm:
            archive = npm.extractfile("package/template.tgz").read()
    with tarfile.open(fileobj=io.BytesIO(archive), mode="r:gz") as expo:
        key = expo.extractfile("package/android/app/debug.keystore").read()
    require(sha(key) == KEY_SHA, "Unknown Expo test signing identity")
    return key


def asset_case(work, case):
    expected = json.loads((FIXTURES / "sources.json").read_bytes())[case]["assets"]
    manifest = json.loads((FIXTURES / "selected-manifest.json").read_bytes())
    assets = {}
    for kind, digest in expected.items():
        raw = (FIXTURES / f"{case}-{kind}.json.gz").read_bytes()
        require(sha(raw) == digest, f"{case} {kind} fixture bytes differ")
        assets[kind] = gzip.decompress(raw)
        # Use the private fixture identity throughout this offline emulator cache.
        manifest["files"][kind] = {
            "bytes": len(raw),
            "sha256": digest,
            "name": f"{case}-{kind}.json.gz",
            "url": f"https://fixture.invalid/{case}-{kind}.json.gz",
        }
    meta = {
        "manifest": manifest,
        "source": "cache",
        "savedAt": "2026-12-03T00:00:00Z",
        "coreSha": expected["core"],
        "detailsSha": expected["details"],
    }
    identity = {
        "schemaVersion": 1,
        "assetSha256": expected["details"],
        "contentSha256": sha(assets["details"]),
    }
    cache = {
        "core-bundle.json": b'{"meta":' + encode(meta) + b',"core":' + assets["core"] + b"}",
        "core-meta.json": encode(meta),
        "details.json": assets["details"],
        "details.json.verified": encode(identity),
    }
    folder = work / "assets" / case
    folder.mkdir(parents=True)
    for name, data in cache.items():
        (folder / name).write_bytes(data)
    return {
        "case": case,
        "coreSha256": expected["core"],
        "detailsSha256": expected["details"],
        "cacheFiles": {name: sha(data) for name, data in cache.items()},
    }, json.loads(assets["core"])


def compile_seed(work, candidate):
    sdk = Path(os.environ.get("ANDROID_HOME") or os.environ["ANDROID_SDK_ROOT"])
    tools = max(
        (p for p in (sdk / "build-tools").iterdir() if re.fullmatch(r"\d+(?:\.\d+)+", p.name)),
        key=lambda p: tuple(map(int, p.name.split("."))),
    )
    jar = (
        max(
            (p for p in (sdk / "platforms").iterdir() if re.fullmatch(r"android-\d+", p.name)),
            key=lambda p: int(p.name.split("-")[1]),
        )
        / "android.jar"
    )

    def tool(name):
        return str(
            next(p for p in (tools / name, tools / (name + ".exe"), tools / (name + ".bat")) if p.exists())
        )

    def call(*args):
        return subprocess.run(list(map(str, args)), capture_output=True, text=True, check=True).stdout

    classes, dex = work / "classes", work / "dex"
    classes.mkdir()
    dex.mkdir()
    call(
        "javac",
        "-encoding",
        "UTF-8",
        "-source",
        "8",
        "-target",
        "8",
        "-classpath",
        jar,
        "-d",
        classes,
        FIXTURES / "Seed.java",
    )
    call(
        tool("d8"), "--min-api", "28", "--lib", jar, "--output", dex, classes / "au/test/financial/Seed.class"
    )
    unsigned, aligned, signed = (work / (name + ".apk") for name in ("unsigned", "aligned", "seed"))
    call(
        tool("aapt2"),
        "link",
        "-I",
        jar,
        "--min-sdk-version",
        "28",
        "--target-sdk-version",
        "34",
        "--manifest",
        FIXTURES / "AndroidManifest.xml",
        "-A",
        work / "assets",
        "-o",
        unsigned,
    )
    with zipfile.ZipFile(unsigned, "a") as apk:
        apk.write(dex / "classes.dex", "classes.dex")
    call(tool("zipalign"), "-f", "4", unsigned, aligned)
    key = work / "public-template.keystore"
    key.write_bytes(public_test_keystore())
    call(
        tool("apksigner"),
        "sign",
        "--ks",
        key,
        "--ks-key-alias",
        "androiddebugkey",
        "--ks-pass",
        "pass:android",
        "--key-pass",
        "pass:android",
        "--out",
        signed,
        aligned,
    )

    # SDK versions vary the human-readable signer prefix. Require the signature
    # to verify and read the single certificate from its structured result.
    verifier = tools / "lib" / "apksigner.jar"
    call("javac", "-encoding", "UTF-8", "-classpath", verifier, "-d", classes, FIXTURES / "VerifySigner.java")
    def cert(pkg):
        return call("java", "-classpath", os.pathsep.join((str(classes), str(verifier))), "VerifySigner", pkg).strip()

    expected_signer = "fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c"
    require(cert(candidate) == cert(signed) == expected_signer, "Candidate or fixture lacks the public Expo test signer")
    require(
        call(tool("aapt2"), "dump", "packagename", candidate).strip() == PACKAGE,
        "Unexpected Android application id",
    )
    return signed


def verify_offline(path, uid):
    sample = network_sample()
    path.write_bytes(encode(sample) + b"\n")
    require(disconnected(sample), f"Emulator network isolation failed: {sample['state']}")
    protect_app_network(uid)


def main(sources, apk, output):
    source = os.environ["SOURCE_SHA"]
    require(re.fullmatch(r"[0-9a-f]{40}", source) is not None, "Missing candidate source SHA")
    edition = json.loads((sources / "edition.json").read_bytes())
    require(
        all(
            re.fullmatch(r"[a-f0-9]{64}", edition[k])
            for k in ("manifestSha256", "coreSha256", "detailsSha256")
        ),
        "Missing public edition identity",
    )
    serial = adb("get-serialno").decode().strip()
    require(
        re.fullmatch(r"emulator-\d+", serial) and shell("getprop", "ro.kernel.qemu").strip() == b"1",
        "Fixture requires an isolated emulator",
    )
    os.environ["ANDROID_SERIAL"] = serial
    adb("root")
    adb("wait-for-device")
    require(shell("id", "-u").strip() == b"0", "Network guard requires a disposable rooted emulator")
    output.mkdir(parents=True, exist_ok=True)
    require(not (output / "fixture-proof.json").exists(), "Refusing to replace fixture proof")
    apk_digest = sha(apk.read_bytes())
    with tempfile.TemporaryDirectory() as temporary:
        work = Path(temporary)
        cases = [asset_case(work, name) for name in ("legacy", "corrected")]
        seed = compile_seed(work, apk)
        for package in (apk, seed):
            require(b"Success" in adb("install", "-r", "-g", str(package), timeout=180), "Install failed")
        installed = shell("pm", "path", PACKAGE).decode().strip().removeprefix("package:")
        require(
            installed.endswith("/base.apk")
            and sha(adb("exec-out", "cat", installed, timeout=120)) == apk_digest,
            "Installed APK bytes differ",
        )
        uid = android_uid()
        protect_app_network(uid, install=True)
        results = []
        for record, core in cases:
            case = record["case"]
            folder = output / case
            folder.mkdir()
            shell("am", "force-stop", PACKAGE)
            isolate_before_launch(folder, "before-fixture")
            verify_offline(folder / "network-start.json", uid)
            require(
                shell("pm", "clear", PACKAGE).strip() == b"Success",
                "Could not reset the disposable app state",
            )
            seeded = adb(
                "shell",
                "am",
                "instrument",
                "-w",
                "-e",
                "variant",
                case,
                "au.test.financial/au.test.financial.Seed",
                timeout=90,
            ).decode()
            (folder / "seed.txt").write_text(seeded, encoding="utf8")
            require("INSTRUMENTATION_CODE: -1" in seeded, "Fixture instrumentation did not complete")
            for filename, digest in record["cacheFiles"].items():
                require(
                    f"INSTRUMENTATION_RESULT: {filename}={digest}" in seeded,
                    "Installed fixture content differs",
                )
            verify_offline(folder / "network-after-seed.json", uid)
            record["observations"] = run("tcu-balance-scope", folder, core)
            require(record["observations"]["case"] == case, "Native source scope case differs")
            verify_offline(folder / "network-end.json", uid)
            results.append(record)
    proof = {"sourceSha": source, "apkSha256": apk_digest, "publicEdition": edition, "cases": results}
    (output / "fixture-proof.json").write_bytes(encode(proof) + b"\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("sources", "apk", "output"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    main(args.sources, args.apk, args.output)
