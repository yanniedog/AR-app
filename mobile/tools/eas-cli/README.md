# Isolated EAS release toolchain

This directory pins the command-line tool used by the EAS build and submission workflows. Release jobs and the required mobile CI compatibility step install it with `--ignore-scripts`, then explicitly run `npm run compat` before using or testing the toolchain. Normal installs apply that compatibility command through postinstall. It is not a dependency of `mobile/package.json`, is not imported by application code, and is not bundled into the Android, iOS, or web app.

## Security overrides

`package.json` retains scoped security overrides for the EAS CLI dependency tree. With EAS CLI 28.5.0, the lockfile resolves `nanoid` 3.3.20, `tar` 8.0.5, `joi` 17.13.9, `yaml` 2.9.1 and `diff` 8.0.3. Its direct Forge 1.4.3 and WebSocket 8.21.1 pins are overridden to `node-forge` 1.4.4 and `ws` 8.23.1. It has both a root `ajv` 8.18.0 and an EAS-local 8.20.0, and both a root `minimatch` 5.1.8 and an EAS-local 5.1.9. The `uuid` override targets CommonJS-compatible 11.1.1 for `@expo/bunyan`, `@expo/rudder-sdk-node`, and `xcode`.

The EAS 28.5.0 project generator, like 27.11.0 and 27.9.0, expects the older callable default export of `ts-deepmerge`. The guarded compatibility command adapts the caller to the named `merge` export in the patched 8.0.0 release. It checks exact versions and caller source, is safe to repeat, and rejects unexpected drift. The same guarded compatibility command retains the four existing tar 8 caller adaptations for template extraction, archive directory permissions, fingerprint text and Info.plist bytes. See [the compatibility policy](../../scripts/DEPENDENCY_COMPAT.md).

Keep each override until EAS CLI selects an equal or newer patched version. Keep overrides scoped to the affected dependency ranges and consumers. The jsdiff major update and UUID consumer overrides have behavioral compatibility tests. Compatible lockfile updates also retain the patched Moment, brace-expansion and fast-uri resolutions.

The `js-yaml@3.15.2` override selects dependency-free `argparse@2.0.1` to remove
`sprintf-js`. The compatibility command adapts only the legacy YAML CLI caller
to argparse 2, with exact installed-version and source-hash checks. Tests cover
the real CLI and both Expo plugins' Oclif YAML table output. See the
[compatibility and remaining-alert assessment](../../scripts/DEPENDENCY_COMPAT.md#legacy-yaml-command-line-parser).

Run `npm ci --ignore-scripts --no-audit --no-fund && npm run compat && npm test` in this directory to verify build-profile validation, metadata UUID validation, fingerprint line diffs, telemetry/Xcode UUID consumers YAML parsing, and real project generation with unsafe-key filtering. The required mobile CI job runs the same compatibility suite. Preserve these checks when adding future caller adapters.

## Licence review

EAS CLI 28.5.0 is MIT in its manifest. The isolated lockfile, npm registry metadata and upstream package manifests identify `@expo/logger`, `@expo/steps` and `@expo/turtle-spawn` at 28.5.0 as BUSL-1.1. Their installed LICENSE files contain MIT text, so do not infer an MIT-only grant from the packaged files. The upstream [EAS Build licence at the 28.5.0 release commit](https://github.com/expo/eas-cli/blob/af144e4bea29521e4c9b48767db789c02a1f15cc/LICENSE-BUSL) is byte-identical to the text at 27.11.0 and 27.9.0 (Git blob `c0020186bc6c1fe0c9ae655a0393e6a82336eb5b`). Its additional use grant permits use subject to restrictions on commercial offerings exposing build functionality to third parties (other than employees and contractors). The stated change date is 2029-10-01 and the change licence is MIT. AR-app uses these packages only for first-party application release automation; retain the conservative BUSL treatment. This is a documented source check, not legal clearance or a resolution of the licence-file discrepancy.

Re-review the licence before using this toolchain to expose build functionality to third parties, redistributing the toolchain, or changing its role beyond first-party AR-app release automation.
