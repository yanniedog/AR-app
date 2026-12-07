# Play Console Data Safety — Australian Rates

Publisher: **EyeX Pty Ltd** (ACN 669 458 306) operating **Australian Rates**.  
Privacy policy URL for Play: `https://www.australianrates.com/privacy`  
Support: `support@australianrates.com`

This file is the in-repo answer key for Play Data Safety. Keep it aligned with
`mobile/src/lib/privacyPolicy.ts` and the in-app Terms (`DocumentText` operator /
diagnostics / artwork documents).

## Collected data (mobile)

| Flow | Collected? | Shared? | Purpose | Notes |
| --- | --- | --- | --- | --- |
| Google Firebase Crashlytics | Yes, **opt-in only** | Yes (Google; and, when private maintainer triage is enabled, a private GitHub issue tracker for maintainers only) | App functionality / analytics (crash stability) | Crash traces, device/app-build metadata, fixed technical error categories. Off until the user accepts. Can be disabled in Settings. Triage copies are automatically redacted. |
| App-health audit upload | Yes, when user starts an audit with Public upload on | Yes (paste.rs / paste.c-net.org) | App functionality | Redacted audit report. Public upload defaults on for audits; user can turn it off before running. |
| Debug log upload | Only on explicit user action | Yes (paste hosts) when user uploads | App functionality | Separate from Crashlytics and audits. |
| Lender logos | Connection metadata at image host (e.g. IP) | Host of the integrity-checked HTTPS URL | App functionality | Request does **not** include searches, saved rates, profile, or calculator inputs. Bundled artwork / initials used offline or during audits. |
| Account / Sign-in | No | — | — | No user accounts; Google Sign-In recovery disabled in release. |
| Session replay | No | — | — | Not collected. |
| Financial inputs / saved rates | On device only | No | App functionality | Local encrypted storage; not sent with Crashlytics or logo fetches. |

## Declaration posture

- **App does not require accounts.**
- **Crashlytics is optional and fail-closed.**
- **No sale of user data.**
- Align the live `australianrates.com/privacy` page with EyeX Pty Ltd and the
  three mobile flows above before Play submission (site hosting is outside this
  repo; app About/Terms already name EyeX and the flows).

## Related code

- `mobile/src/lib/privacyPolicy.ts` — publisher identity, runtime policy, legal terms
- `mobile/app/about.tsx` — EyeX Pty Ltd / Australian Rates footer facts
- `mobile/app/terms.tsx` — operator + diagnostics + artwork documents
- `mobile/scripts/ensure-firebase-config.mjs` — Play builds hard-fail on placeholder Firebase
