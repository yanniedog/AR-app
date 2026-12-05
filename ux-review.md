# UX review

UX review: 4 major, 189 minor across 109 screens. Weakest: Appropriateness 2.4/5, Frustration and abandonment risk 2.9/5, Comfort 4.8/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 0 (1 measured captures).
First value 118.5 s, relaunch 11.4 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.

Frustration and abandonment risk 2.9/5: 4 major, 75 minor.
- major | open app: slow, 116.2 s to settle | Fix: Show content first and defer the slow work
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | cold start: slow-first-value, 118.5 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- major | cold start: slow-relaunch, 11.4 s from relaunch to rates showing | Fix: Draw the cached rates first, then refresh in the background
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Save, PLUS HOME LOAN FIXED 1YR 60-80 LVR PI, Cairn", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 1 |
| Layout | 5/5 | 0 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.8/5 | 3 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 2.4/5 | 113 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.8/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.9/5 | 79 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 118.5 s |
| Compare | unknown | 3.5 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.7 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- minor restore audit profile: contrast "Install" (4.4:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (116.2 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor narrow saved accounts to an empty search: slow (6.8 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (118.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (118.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- major cold start: slow-relaunch (11.4 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (116.2 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major cold start: slow-first-value (118.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 27 | 6 | 1 |
| scroll rates 1 | 48 | 30 | 9 | 0 |
| scroll rates 2 | 44 | 27 | 9 | 0 |
| scroll rates back | 44 | 27 | 9 | 0 |
| open product | 28 | 12 | 1 | 0 |
| scroll product | 29 | 10 | 0 | 0 |
| expand visible fees | 35 | 10 | 0 | 0 |
| expand product facts | 22 | 12 | 0 | 0 |
| scroll product fees | 22 | 12 | 0 | 0 |
| scroll product eligibility | 22 | 12 | 0 | 0 |
| expand eligibility | 22 | 12 | 0 | 0 |
| expand constraints | 22 | 12 | 0 | 0 |
| scroll product sources | 22 | 12 | 0 | 0 |
| back to rates | 56 | 26 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 56 | 26 | 6 | 0 |
| switch to savings and see a priced account | 45 | 27 | 0 | 0 |
| switch to term deposits and see a priced offer | 45 | 27 | 0 | 0 |
| switch to home loans | 59 | 28 | 6 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 59 | 28 | 6 | 0 |
| open market | 38 | 15 | 0 | 0 |
| open bank response | 40 | 16 | 0 | 0 |
| back from bank response | 38 | 15 | 0 | 0 |
| open rba | 27 | 9 | 0 | 0 |
| scroll rba | 29 | 12 | 0 | 0 |
| back from rba | 38 | 15 | 0 | 0 |
| scroll market | 40 | 12 | 0 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| return to rates | 59 | 28 | 6 | 0 |
| verify Income Plus rate history | 28 | 12 | 2 | 1 |
| start category switch | 59 | 28 | 6 | 0 |
| open term deposits | 45 | 27 | 0 | 0 |
| verify term deposit rates | 48 | 30 | 2 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 48 | 30 | 2 | 0 |
| restore home loans | 59 | 28 | 6 | 0 |
| start search from rates | 59 | 28 | 6 | 0 |
| open savings search | 45 | 27 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| return from savings quote | 45 | 27 | 0 | 0 |
| search Macquarie | 47 | 28 | 0 | 0 |
| verify Macquarie result | 47 | 28 | 0 | 0 |
| clear query and restore results | 45 | 27 | 0 | 0 |
| return from savings search | 59 | 28 | 6 | 0 |
| start filter rollback | 59 | 28 | 6 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 59 | 28 | 6 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 59 | 28 | 6 | 0 |
| start save from rates | 59 | 28 | 6 | 0 |
| open unsaved rate | 59 | 28 | 6 | 0 |
| start compare from rates | 59 | 28 | 6 | 0 |
| enter selection mode | 56 | 25 | 5 | 0 |
| select first comparison rate | 56 | 25 | 5 | 0 |
| select second comparison rate | 40 | 20 | 5 | 0 |
| open two-rate comparison | 20 | 5 | 2 | 0 |
| return from two-rate comparison | 40 | 20 | 5 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 31 | 14 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 31 | 14 | 0 | 0 |
| reconcile saved savings matches | 38 | 17 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 18 | 1 | 0 |
| restore audit profile | 31 | 14 | 1 | 0 |
| clear audit requirements | 25 | 12 | 0 | 0 |
| leave savings profile | 46 | 25 | 6 | 0 |
| cold start | 48 | 27 | 5 | 0 |
| /browse | 51 | 30 | 6 | 0 |
| /watchlist | 23 | 11 | 0 | 0 |
| /market | 23 | 11 | 0 | 0 |
| /tools | 23 | 11 | 0 | 0 |
| /trends | 37 | 16 | 0 | 0 |
| /search | 37 | 16 | 0 | 0 |
| /banks | 51 | 30 | 6 | 0 |
| /bank-rates | 47 | 23 | 0 | 0 |
| /categories | 51 | 30 | 6 | 0 |
| /catalogue | 44 | 17 | 1 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 44 | 17 | 1 | 0 |
| /calculator | 41 | 21 | 0 | 0 |
| /projections | 39 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 0 | 0 |
| /rba | 27 | 9 | 0 | 0 |
| /rba-response | 40 | 16 | 0 | 0 |
| /settings | 31 | 10 | 0 | 0 |
| /about | 27 | 9 | 0 | 0 |
| /terms | 15 | 7 | 0 | 0 |
| /privacy | 15 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 44 | 17 | 1 | 0 |
| /passthrough | 38 | 15 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 48 | 27 | 5 | 0 |
| about | 27 | 9 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 27 | 9 | 0 | 0 |
| debug log screen | 32 | 12 | 0 | 0 |
| debug log uploaded | 33 | 12 | 0 | 0 |
