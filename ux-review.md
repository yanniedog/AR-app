# UX review

UX review: 21 major, 105 minor across 90 screens. Weakest: Frustration and abandonment risk 2.7/5, Design consistency 2.9/5, Appropriateness 4.2/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 7 (2 measured captures).
First value 46.4 s, relaunch 9.6 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | /tools: contrast "No saved rates", 1.1:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | /search: contrast "Comparison rate · 7,725 rates · 86 banks · Spread:", 1.7:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | /search: contrast "Rate history", 2.2:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | /search: contrast "Home loans · Observed: 29 Nov 2026", 1.7:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.7/5: 4 major, 68 minor.
- major | clear audit requirements: tap-target "Digital banking", 47x27 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | /settings: tap-target "Changelog 1.0.402", 328x24 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | cold start: slow-first-value, 46.4 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "MoveBank · Owner Occupier P&I No Offset Mortgage", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Unity Bank · Momentum Home Loan 60-80LVR - Owner O", unexpanded P&I | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 2.9/5 | 25 |
| Layout | 5/5 | 0 |
| Ease of use | 4.6/5 | 6 |
| Comfort | 4.6/5 | 7 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 4.2/5 | 29 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.7/5 | 72 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 46.4 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.8 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major /tools: contrast "No saved rates" (1.1:1, needs 3:1). Fix: Darken the text or lighten the background
- major /search: contrast "Comparison rate · 7,725 rates · 86 banks · Spread: 134 bps" (1.7:1, needs 3:1). Fix: Darken the text or lighten the background
- major /search: contrast "Rate history" (2.2:1, needs 3:1). Fix: Darken the text or lighten the background

**Ease of use**
- major clear audit requirements: tap-target "Digital banking" (47x27 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major clear audit requirements: tap-target "Undo" (33x20 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major /settings: tap-target "Changelog 1.0.402" (328x24 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major clear audit requirements: tap-target "Digital banking" (47x27 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major clear audit requirements: tap-target "Undo" (33x20 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major /settings: tap-target "Changelog 1.0.402" (328x24 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor scroll rates 1: accuracy "PLUS HOME LOAN FIXED 3YR 60-80 LVR PI, Cairns bank" (comparison 6.25% is below advertised 6.64%). Fix: Fix the displayed figure or its sort
- minor scroll rates 1: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.25% is below advertised 6.44%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (46.4 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (46.4 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor cold start: slow-relaunch (9.6 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major clear audit requirements: tap-target "Digital banking" (47x27 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major clear audit requirements: tap-target "Undo" (33x20 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major /settings: tap-target "Changelog 1.0.402" (328x24 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 30 | 3 | 0 |
| scroll rates 1 | 49 | 30 | 7 | 0 |
| scroll rates 2 | 57 | 26 | 5 | 0 |
| scroll rates back | 57 | 26 | 5 | 0 |
| open product | 25 | 10 | 2 | 0 |
| scroll product | 36 | 11 | 1 | 0 |
| expand visible fees | 36 | 11 | 1 | 0 |
| expand product facts | 33 | 10 | 0 | 0 |
| scroll product fees | 33 | 8 | 1 | 0 |
| scroll product eligibility | 24 | 13 | 0 | 0 |
| expand eligibility | 32 | 11 | 0 | 0 |
| expand constraints | 22 | 12 | 0 | 0 |
| scroll product sources | 22 | 12 | 0 | 0 |
| back to rates | 57 | 26 | 5 | 0 |
| open lenders | 35 | 18 | 3 | 0 |
| scroll lenders | 35 | 18 | 3 | 0 |
| back from lenders | 57 | 26 | 5 | 0 |
| switch to savings and see a priced account | 49 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 49 | 30 | 0 | 0 |
| switch to home loans | 57 | 29 | 5 | 0 |
| open filters | 45 | 20 | 2 | 0 |
| close filters | 57 | 29 | 5 | 0 |
| open market | 41 | 15 | 0 | 0 |
| open rba | 27 | 9 | 0 | 0 |
| scroll rba | 29 | 12 | 0 | 0 |
| back from rba | 41 | 15 | 0 | 0 |
| scroll market | 32 | 11 | 1 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| return to rates | 57 | 26 | 5 | 0 |
| start category switch | 57 | 26 | 5 | 0 |
| open term deposits | 49 | 30 | 0 | 0 |
| verify term deposit rates | 49 | 30 | 1 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| start search from rates | 49 | 30 | 1 | 0 |
| open savings search | 49 | 30 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| start filter rollback | 49 | 30 | 0 | 0 |
| open mortgage filter draft | 36 | 16 | 1 | 0 |
| start save from rates | 36 | 16 | 1 | 0 |
| start compare from rates | 36 | 16 | 1 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 12 | 10 | 0 | 0 |
| require Card access | 12 | 10 | 0 | 0 |
| require PayID | 12 | 10 | 0 | 0 |
| require Unlimited transactions | 12 | 10 | 0 | 0 |
| require Bill payment | 12 | 10 | 0 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 7 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 38 | 17 | 0 | 0 |
| show saved savings matches if hidden | 42 | 20 | 0 | 0 |
| open a priced matching account | 28 | 12 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 27 | 13 | 3 | 2 |
| leave savings profile | 52 | 30 | 3 | 0 |
| cold start | 52 | 30 | 3 | 0 |
| /browse | 52 | 30 | 3 | 0 |
| /watchlist | 23 | 11 | 0 | 0 |
| /market | 23 | 11 | 0 | 0 |
| /tools | 23 | 11 | 1 | 1 |
| /trends | 37 | 16 | 1 | 0 |
| /search | 37 | 16 | 15 | 15 |
| /banks | 52 | 30 | 3 | 0 |
| /bank-rates | 48 | 23 | 4 | 0 |
| /categories | 52 | 30 | 3 | 0 |
| /catalogue | 46 | 17 | 1 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 46 | 17 | 1 | 0 |
| /calculator | 43 | 21 | 3 | 0 |
| /projections | 39 | 18 | 3 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 1 | 0 |
| /rba | 27 | 9 | 0 | 0 |
| /rba-response | 42 | 16 | 1 | 0 |
| /settings | 33 | 11 | 1 | 1 |
| /about | 25 | 11 | 0 | 0 |
| /terms | 18 | 7 | 0 | 0 |
| /privacy | 18 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 46 | 17 | 1 | 0 |
| /passthrough | 41 | 15 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 52 | 30 | 3 | 0 |
| about | 25 | 11 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 25 | 11 | 0 | 0 |
| debug log screen | 32 | 12 | 0 | 0 |
| debug log uploaded | 32 | 12 | 1 | 1 |
