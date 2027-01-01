# AR-app Agent Instructions

This repo owns only the installable Expo app and app-release automation.

- Do not make Pi, ingest, dashboard, payload-builder, or systemd changes here.
- Daily CDR payloads are published by `yanniedog/AR-local`; keep app payload URLs pointed there unless a later migration explicitly changes that.
- APK update releases belong to `yanniedog/AR-app`.
- Primary local verification is focused **genuine** source and actual-data checks for touched packages. `cd mobile && npm run ci` runs genuine doctor/typecheck/lint, exact published history benchmark, source/asset checks and real Android export/size checks; GitHub `mobile-ci` additionally requires applicable actual native/emulator and financial evidence. Legacy Jest/CLI cases with mocks or generated data are not genuine qualification and must not be invoked for this workflow.
- Keep the `mobile/` directory layout until a separate flattening migration is planned.
- After substantive code fixes in this repo: commit, push, open a PR, and babysit to squash-merge **without asking**. Never pause to confirm commit/PR preference.

## Consumer interface hard rules

- Follow [the Android redesign contract](docs/ANDROID_REDESIGN_CONTRACT.md): optimise friction, task completion, app complexity and sitemap complexity together.
- Explanatory application prose is prohibited everywhere, including helper/description/subtitle text, tooltips, native dialogs, accessibility hints and dynamically supplied marketing text. Keep concise headings, explicit actions/field labels and necessary financial/status facts. Do not move prose into a collapsed panel or rename its prop. The Android update changelog alone may show concise, version-bound technical changes after both user-controlled disclosures open; it is not a help or marketing exception.
- Preserve rate metrics, eligibility, conditions, fees, assumptions, dates and unknown/unverified states as structured facts. Required legal/licence documents have a narrow document boundary, not a general help/diagnostics exemption.
- Core tasks must be discoverable without instructions: direct results, stable Rates/Saved/Market navigation, contextual actions and preserved input/filter/scroll state. No mandatory onboarding or directory gates.
- `cd mobile && npm run check:ui-copy` must report zero violations; GitHub `mobile-ci` (and full local `npm run ci` when used) includes this guard. Follow [the copy contract](docs/UI_COPY_CONTRACT.md). No grandfather baseline, route exemption, arbitrary string branding or renamed help prop.

## Global ship bar (canonical)

PR bot babysitting follows **[yanniedog/cursor-global-workflow](https://github.com/yanniedog/cursor-global-workflow)** — especially `WORKFLOW.md` steps 4–7, `skills/pr-fix-agent/SKILL.md`, and always-on rules `respond-to-each-review-comment.mdc`, `pr-review-bot-replies.mdc`, and `no-early-stop-after-pr.mdc`. Repo notes below specialize that bar for AR-app; when they conflict, prefer the global workflow unless this file states an AR-app exception.

## PR babysitting (mandatory — every repo, every session)

Do not stop after opening a PR. Always monitor each owned open PR (and any still open from this session) until squash-merged — without being asked. Prefer **one dedicated ship-bar / babysit loop per open PR number** (do not abandon a PR because another task started).

- After every push: commit, push, create/update the PR, then watch checks until they settle.
- Required gates here are `mobile-ci`, `bot-feedback-gate` and `review-settled`. The protected review-status workflow publishes the last check on the PR head for both manual and automatic merges. It requires successful applicable financial driver prequalification and Savings catalogue candidate runs for the same PR, base and head. Both run independently of paired comparison dispatch. The single code definition is `DEFAULT_REQUIRED_CHECKS` in `scripts/lib/required-ci-checks.mjs`; the merge reconciler, `wait-for-bots`, the policy fallback and `npm run branch-protection:apply` all read it. GitHub itself enforces only the checks listed by the effective repository ruleset ("Protect main") and any classic branch protection (the union applies). The reconciler requires all three on the exact head regardless of what GitHub lists. Observed on a live PR: the "Protect main" ruleset lists `mobile-ci` and `bot-feedback-gate`, while classic branch protection (set by `branch-protection:apply`) adds `review-settled`, so `gh pr checks --required` shows all three. Only the repository owner can change either; keep them at these three.
- `rate-evidence` is advisory. It compares the released APK with live CDR data, so a failing run reports upstream data and never blocks a merge, never raises a closeout finding, and is not a required check even when explorer paths change. Breakage or regression in the evidence-matching code or its tests (`mobile/tools/app-explorer/rate_evidence.py`, `test_rate_evidence.py`, `ci-run.sh`) fails the required `explore` job instead. A running `rate-evidence` job is awaited, not ignored. Policy: `ADVISORY_EVIDENCE_CHECK` and `expectedProductChecks` in `scripts/lib/pr-auto-merge-policy.mjs`.
- For presentation-only changes the reconciler may report a financial finding against a separately identified released APK alongside passing native candidate verification. Both workflow identities, the exact PR head and the bound released evidence must verify. Financial, validation and workflow changes retain their full gates. The original finding stays visible in Actions and the App Explorer report.
- For enrolled financial changes, protected main runs the base and exact candidate APKs against a single immutable edition and the same retained bank observations. The comparison requires complete expected observations, matching display and finding identities, matching coverage and denominators, and a positive independent proof for each changed behavior. An observed upstream refusal on an unaffected field remains visibly unverified. Missing observations or fewer findings cannot count as improvement. The reconciliation summary links the original release audit, paired receipt and frozen evidence.
- A held PR may be measured with its hold in place. Update it through the normal governed main sync first, then run `node scripts/paired-financial-scope.mjs --pr <N>` to obtain the exact source commits and supported behaviors. Dispatch `paired-financial-evidence.yml` on protected `main` with `pr_number`, `base_sha` and `head_sha` from that output. A new base, head or failed comparison requires fresh evidence. Unsupported changes retain their ordinary strict gates.
- Qwen and `bot-presence-gate` are disabled. Do not enable either, add either to branch protection, dispatch either for generated PRs, or start the local Qwen runner unless the repository owner explicitly changes that policy.
- If Qwen is explicitly re-enabled later, keep it advisory and resource-bounded: use trusted reviewer code from protected `main`, one model call per PR head, at most 10 risk-ranked files and 60,000 diff characters, and cancel superseded runs.
- Qwen may publish only validated, line-addressable defects with direct revisions or GitHub suggestion blocks. Never add PR/file/script summaries, walkthroughs, praise, or whole-PR coverage.
- CodeRabbit, Sourcery, Codex, and Cursor remain visible in the bot matrix and all substantive findings still require disposition. Their quota or service availability must not make merge liveness depend on an external vendor.
- Run `npm run wait-for-bots -- --pr <N>` (repo root) until exit 0. With no required reviewer configured, this waits only for required CI to settle. Re-run while exit 2.
- Merging is automatic: `.github/workflows/pr-auto-merge.yml` runs `scripts/pr-auto-merge-reconcile.mjs` on PR events, whenever `app-ci` or `pr-bot-feedback-check` completes, and on a best-effort schedule. For non-draft owner PRs to `main` whose commits are all by trusted authors (owner, `claude`), it waits until the current head has had ten minutes for review from the start of its PR lifecycle check, reopening or promotion from draft (whichever occurred most recently). Any outstanding GitHub reviewer or team request, active vendor check or commit status, or in-progress Codex receipt delays the merge. New review submissions and requests restart the quiet period. A finished vendor check can fail without blocking on service availability. An explicit review command waits for the requested reviewer’s response. Review and CI run concurrently throughout this interval. It then checks gates, hold and head again and requests a squash merge pinned to that SHA. Both tokens use the same merge path. The owner token can update behind branches and its merges fire normal push workflows. The workflow token explicitly dispatches the APK for every eligible squash merge into `main`, including non-mobile changes. The final read rejects drafts and PRs with the `hold` label. GitHub accepts the expected head SHA as the merge precondition, so apply holds before the final eligibility check. Agents do not merge and the owner should not need to click anything; an agent only keeps its branch up to date and its threads resolved.
- The same workflow checks every reviewed squash from the supported release-recipe migration, not just mobile changes. It dispatches an exact source if no release run exists and 20 minutes have passed; a genuine observed existing versioned APK pair avoids duplicate builds. An agent's job ends when its PR merges and the release run is green.
- Keep GitHub's native auto-merge disabled for AR-app. `npm run pr:merge -- --pr <N>` requests guarded reconciliation on `main` for that pull request. The reconciler revokes any older standing native request it finds. The repository setting `allow_auto_merge` should be off (`DESIRED` in `scripts/apply-repo-merge-settings.mjs`, `npm run repo-merge-settings:apply`); while it is on, the revoke-on-sight guard is the only protection, and only the repository owner can switch it off (Settings, General, Pull Requests, Allow auto-merge). It was observed on at the time of writing.
- Do not declare the task done while any owned PR is open and mergeable by you. Never end on “CI green” alone.

## Bot feedback (mandatory — every finding, every session)

**babysit skill etc must always address PR bot feedback where appropriate.**

Babysit and PR-fix workers must follow the per-finding disposition rules below for every substantive PR bot finding, including advisory findings. Always respond to **all** substantive bot (and human) review feedback. Green CI does not replace thread closure. Bots in scope include Sourcery, Cursor Auto Review / Codex, Gemini, Copilot, CodeRabbit, Greptile, and similar.

### After `wait-for-bots` exit 0 — synthesize first (global step 5b)

1. Fetch **all** review threads.
2. **Read every thread before replying to any.**
3. Post one `## Feedback plan` on the PR (implement / defer / decline per thread).
4. One code push for the implement set, then in-thread replies.

### Per finding (global step 6)

1. Prefer fixing valid bug risks, correctness gaps, and test holes in the same PR when in scope.
2. Reply in-thread with disposition and reason:
   - `implemented in <sha>`
   - `deferred — <reason>`
   - `declined — <reason>`
3. Resolve the thread after the reply (live gate requires resolution). `pr-auto-resolve-dispositions` does this automatically: on any same-repo reply by the owner or a collaborator it resolves every thread whose latest comment is a trusted reply starting `implemented in <sha>`, `deferred — <reason>` or `declined — <reason>`, then re-runs the head's `bot-feedback-gate`. If the integration lacks permission or an exact mutation readback cannot be verified, the job reports owner action and fails closed. The authorised owner must re-check the latest disposition, resolve through the standard review UI or authorised owner tool, and verify the current head feedback gate; do not widen the workflow token or force a green result. GitHub thread resolution is not an atomic compare-and-set of the latest reply. Use ManagePullRequest `post_comment` (`in_reply_to`) and `resolve_comment` when `gh` cannot write.
4. Re-run `npm run pr:bot-feedback-check -- --pr <N>` until exit 0; confirm GitHub `bot-feedback-gate` is green.
5. After later pushes, re-check for **new** bot threads and handle them the same way before merge.

Low-signal noise (quota notices, empty “react with thumbs” prompts) can be left alone if the feedback gate classifies them as non-blocking; everything else gets an explicit response.

## Audit screenshots

Each audit run captures up to 21 targeted screenshots from `mobile/tools/app-explorer/shots.json` and posts a contact sheet and flag list to the results issue. A PR that changes a screen edits `shots.json` so the next run captures the screens it touched, with a `why` for each. Read only the flagged shots from the sheet.

## Real-use session

For autonomous follow-up on App Explorer release findings, use the [release audit triage and stopping rules](.claude/skills/app-explorer/SKILL.md#acting-on-a-release-audit).

`audit` and `full` runs first replay a real-use session (`mobile/tools/app-explorer/scripts/session.json`): one cold launch, then taps and scrolls through rates, a product, lenders, the market tab and RBA and back, with human pauses and real animations. It records tap-to-reaction, time to first content, spinner time, blank screens and dropped frames. The verdict (`session-verdict.mjs`) fails on a crash, ANR, spinner over 15 s, blank screen, failed step or extreme jank, and flags a regression only against the previous session's report, so emulator speed does not decide pass or fail. Absolute timings are informational. The outcome leads the #530 comment and `report.md`. A PR that changes a navigation path edits `session.json` so the walkthrough still follows what a user taps. `node scripts/app-explorer.mjs run --mode session` runs the walkthrough alone.
