---
name: app-explorer
description: Run the latest (or any) released AR-app APK on a real Android emulator in GitHub Actions and inspect every screen - screenshots, visible UI, settle times, jank, memory, crashes and JS errors. Use to experience the app, check UX, verify a release or reproduce a bug.
---

# AR-app explorer

A cloud Android emulator (API 34, x86_64, KVM, 720x1600 @ 320dpi) runs the released `app-preview.apk` and drives it with adb. Every step records a screenshot, the visible UI as JSON, settle time, jank frames, memory and logcat errors. Results go to the orphan branch `explorer/run-<runId>`, fetched with plain git (Actions artifacts are not reachable from the Claude workspace; git and release assets are).

It runs automatically once for every new release (a 30-minute schedule checks; full route crawl plus a full live audit, compared with the previous run), and on demand. Cost: standard runner on a public repo, so free; never switch to larger runners or paid services.

## Report window

All agents and LLMs may read only the current App Explorer report and its immediately preceding report, including issue comments, logs, screenshots and result branches. Select the two newest posted run reports by metadata before reading their contents. Never load a results issue's comment history or follow baseline links into older runs.

## Token discipline (important)

Emulator runs take 10-120 minutes and cost nothing in GitHub; waiting must cost nothing in tokens either. Never poll in the conversation and never keep a background wait alive across a reply (the workspace stops it). Dispatch with `run ... --no-wait`, then schedule one check-in with the session's send_later tool (about 45 min for crawl/script, 90 min for full or audit). At the check-in run `node scripts/app-explorer.mjs status` (one line); only if results are new, read `report.md` and the logs. If still in flight, schedule one more check-in. Read `report.md` and `ui/*.json` first and open PNGs only for screens that matter.

## Acting on a release audit

For an autonomous review of a release, use one repair PR at most, followed by verification. An explicit request covering several repairs can set a different scope.

1. Find the run's report in the [App Explorer results issues](https://github.com/yanniedog/AR-app/issues?q=is%3Aissue%20label%3Aapp-explorer). Match the run ID, APK tag and mode. Trace the affected user action to its screenshot, UI capture or log. A missing hierarchy or incomplete collection leaves the product outcome unknown unless other evidence establishes it.
2. Establish a reproducible defect with a concrete user consequence, such as an incorrect rate, a crash, an inaccessible action or a blocked journey. An independently demonstrated harness defect also qualifies. Stop if all that remains is timing variance, cosmetic preference or inconclusive evidence.
3. Search open, closed and reverted PRs for the journey, symptom and prior fix. If an open PR covers it, use that PR for follow-up. Retry a declined or reverted approach only when fresh evidence addresses the original reason. Open a repair PR only if the search leaves the defect outstanding and uncovered. In the PR, link the release report and any relevant prior attempt, and state what observable result would verify the fix.
4. Preserve the assertion about what the user can do. For a harness correction, show how the old check misclassified the captured behavior and how the revised check still detects the underlying failure.
5. For an app repair, check the affected journey in the report for the first published APK containing the fix. For a harness-only repair, replay the corrected check against the original evidence or the affected APK. Record the result or the specific gap in evidence and stop, including when verification fails. A second repair requires a new explicit request.

## Commands (repo root)

```bash
node scripts/app-explorer.mjs run                         # crawl every route on the latest release (~12-18 min)
node scripts/app-explorer.mjs run --routes /market,/rba   # crawl selected routes only
node scripts/app-explorer.mjs run --script steps.json     # scripted interaction
node scripts/app-explorer.mjs run --audit                  # full in-app live audit, as on a phone (30-120 min)
node scripts/app-explorer.mjs run --audit local            # local audit
node scripts/app-explorer.mjs run --tag app-v1.0.300      # a specific release
node scripts/app-explorer.mjs run --mode full             # crawl then full audit
node scripts/app-explorer.mjs watch                       # wait for the next results (post-release run)
node scripts/app-explorer.mjs fetch latest                # newest results
node scripts/app-explorer.mjs reports                     # current and previous posted report links
node scripts/app-explorer.mjs fetch previous              # immediately preceding posted report
node scripts/app-explorer.mjs list                        # recent runs
```

`run` dispatches, waits, fetches into `.explorer/<runId>/` and prints `report.md`. Run it in the background (it takes 10-20 minutes) and do other work meanwhile. Add `--keep-data` to skip clearing app data; `--ref <branch>` runs the workflow file from another branch, but the APK always comes from a release.

## Reading results

- `report.md`: one row per step - settle ms (and change vs the previous run), jank frames, p90 frame ms, memory, crashes, errors.
- `ui/NNN-step.json`: visible labels with tap coordinates and flags (`tap`, `scroll`, `on`, `sel`, `off`). Read these first; they are cheap.
- `screens/NNN-step.png`: open with the Read tool when layout or visual quality matters.
- `logcat.txt`: ReactNativeJS and crash output per step.
- Audit mode: if the app crashes mid-audit the run stops, relaunches, records the recovery screen and reports `outcome app crashed` with the fatal lines in `report.md`; a counter frozen for 12 min reports `stalled`. Afterwards the harness always uploads the app's debug log (About > Debug log > Upload and copy link) and saves it as `debug-log.txt`. `audit-log.txt` is the exact log the app uploaded to public hosting (paste.rs or paste.c-net.org), fetched by the runner; `audit.json` has the URL, outcome and duration; `screens/*audit-N-min*` show progression once a minute and `*audit-result-N*` the final result screen top to bottom. The audit is started from About > Diagnostics > App health audit with Public upload on, exactly as on a phone.

## Script steps

JSON array. A `launch` step (cold: force-stop first; `"warm"`: Home then resume) is prepended if absent. Selectors are a string (exact text or accessibility label, case-insensitive) or an object `{ "text"|"desc"|"id"|"contains"|"label": ..., "index": n }`.

```json
[
  { "launch": true },
  { "launch": "warm" },
  { "open": "/bank-rates" },
  { "tap": "Saved" },
  { "tap": { "contains": "Fixed" }, "scroll": true },
  { "type": "4.5", "into": "Rate", "submit": true },
  { "scroll": "down", "times": 3 },
  { "longPress": "Commonwealth Bank" },
  { "waitFor": { "contains": "Updated" }, "timeout": 90000 },
  { "expect": "Compare" },
  { "rotate": "landscape" },
  { "back": true },
  { "key": 82 },
  { "wait": 2000 },
  { "audit": "live", "timeoutMin": 90 },
  { "shot": "final" }
]
```

Ordinary steps wait for stable hierarchy dumps with no progress indicator. A back step with explicit destination selectors finishes when a usable, non-loading hierarchy matches those selectors. Add `"name"` to any step for a readable label. Deep-linkable routes are listed in `mobile/app/+native-intent.tsx`. Reach screens such as the performance audit and debug log by tapping.

If a hierarchy capture fails while a spinner is visible, the session reports a spinner evidence gap when it cannot verify clearance within 15 seconds.

## Iterating

1. Crawl or fetch the latest results, read `report.md` and the `ui/*.json` for the screens in question.
2. Write a script reproducing the flow, run it, read screenshots where needed.
3. For release-audit follow-up, use the verification and stopping rules in [Acting on a release audit](#acting-on-a-release-audit).

Local alternative with an attached device or emulator: `node mobile/tools/app-explorer/driver.mjs --mode script --script steps.json --out out` (needs `adb` and the app installed).
