# Closeout acknowledgements

Red checks on merged PRs that were superseded rather than fixed in place. Each entry names the failed check, why no follow-up code change applies, and the evidence that main is green for the same check today. The PR closeout monitor clears an item once a merged PR mentions it, so this file is that record.

Evidence date: 2026-11-30. Main `65f6ff8` has CodeQL, `mobile-ci`, `bot-feedback-gate` and the APK release green.

| PR | Failed check | Reason |
|---|---|---|
| #7, #21, #26, #28, #48, #51, #72 | `bot-feedback-gate` (after merge), `android preview apk (GHA)` (merge commit) | July 2026 pipeline. The preview APK job was replaced by `mobile-android-apk` release builds, and the gate re-ran after merge on late bot feedback. Late review feedback on these PRs is tracked separately by the monitor. |
| #30, #63 | `bot-feedback-gate` (after merge) | Gate re-ran after merge on late bot feedback. That feedback is tracked separately by the monitor. |
| #39, #52, #54, #61 | `android preview apk (GHA)` (merge commit) | Retired preview APK job. Later release builds of these commits' successors are green. |
| #66 | `Automated Gemini Code Review / review` (at merge), `bot-feedback-gate` (after merge) | Advisory reviewer that no longer runs in this repository. Its feedback is tracked separately by the monitor. |
| #78, #82 | `bot-feedback-gate` (cancelled after merge), `android preview apk (GHA)` (cancelled) | Runs cancelled by concurrency after merge. Not re-run because the job no longer exists. |
| #460 | `mobile-android-apk / Publish verified APK pair` (merge commit, 2026-11-01) | Release publish failed for that commit. Later releases published successfully. Re-running would publish an outdated APK. |
| #548 | `CodeQL / Analyze (java-kotlin)` (at merge, 2026-11-20) | Analysis failure at merge time. CodeQL on main has passed on every run since. |
