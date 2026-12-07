# Monetisation stub (dormant)

**Status:** Sketch alignment only. **No live revenue**, checkout, Play Billing, or Stripe.

## Decision (roadmap X5)

| Line | Role |
| --- | --- |
| **B2B Bank Response Ledger** | Primary cash sketch — dated history, CSV/export, RBA pass-through classes, honest Unknowns |
| **Thin Play Pro** | Secondary habit unlock after AU Play — widget, longer on-device history, receipt export |
| Free MCP / full free archive dump | Declined (undercuts B2B; free agents already contested) |
| Paid ranking / affiliate CPC | Explicitly not sold |

Ladder shape: **Free / Pro / Enterprise** (competitive published-tier shape). Prices and go-live are owner decisions after Trust → deploy → evidence → Play gates.

## Code reality today

| Surface | Behaviour |
| --- | --- |
| `mobile/src/lib/proAccess.ts` | Preference toggles only; all consumer features free |
| `Prefs.rateIntelligencePro` | Dormant stub; stripped from persistence; audit profile may set it true |
| Entitlement / IAP | None |

Do not gate Bank response, provenance receipts, or Unknown/Unverified/Missing facts behind a paywall. Do not wire billing without an explicit owner request.
