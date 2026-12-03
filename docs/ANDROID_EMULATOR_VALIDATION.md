# Android emulator validation artifact

On pull requests, `app-ci` builds the exact candidate head as a release-mode x86_64 APK when the PR changes files under `mobile/` other than Markdown, or either candidate CI workflow. Ordinary mobile checks run in parallel. The required `mobile-ci` status checks both results. The `Android emulator validation artifact` workflow can also run the candidate job manually.

App Explorer cold-starts the candidate with empty app data and a pinned publication, opens a Rates offer, saves it, verifies the same product key and tier in Saved, and opens Market. An app crash, ANR, wrong offer or failed action fails the gate. A lost UI capture gets one fresh attempt on the same emulator. A second capture gap blocks the gate as **verification incomplete**. The job uploads both attempts' reports, UI captures and verdicts. The same emulator also runs the pinned ANZ two-month monthly rate check.

The three-day Actions artifact contains `validation.apk`, `metadata.json`, `apk.sha256`, `source-sha.txt`, `badging.txt`, `manifest.txt` and `signature.txt`. The build checks the actual package/version, exactly x86_64 ABI, APK signature and immutable checked-out source, then records the actual bytes, SHA-256 and signer fingerprint. Signature validity does not establish the production signing identity; no release signing key is supplied. The generated test signing configuration is intended only for an isolated emulator.

Before using an artifact, review its workflow run/source association and verify the downloaded APK against `metadata.json` and `apk.sha256`. Preserve the installed-package/ABI/hash readback with each native capture. An operator must separately execute and assess Back, keyboard input, task/state restoration, accessibility and the approved Android matrix. A successful build or signature receipt proves none of those interactions.

Validation artifacts retain the source version/build fields and are not the public update channel. Public manifest/hash/signing verification, final public-byte installation and physical-device acceptance remain separate release-closeout evidence.
