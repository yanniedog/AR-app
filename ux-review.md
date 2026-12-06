# UX review

UX review: 8 major, 186 minor across 108 screens. Weakest: Appropriateness 2.5/5, Frustration and abandonment risk 2.6/5, Comfort 4.6/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
First value 81.1 s, relaunch 10.4 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | cold start: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold start: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.6/5: 6 major, 78 minor.
- major | open app: slow, 54.0 s to settle | Fix: Show content first and defer the slow work
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | about for debug log: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | about for debug log: slow, 46.8 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 81.1 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- major | cold start: slow-relaunch, 10.4 s from relaunch to rates showing | Fix: Draw the cached rates first, then refresh in the background

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.8/5 | 3 |
| Layout | 5/5 | 0 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.6/5 | 4 |
| Helpfulness | 4.9/5 | 1 |
| Appropriateness | 2.5/5 | 107 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.8/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.6/5 | 84 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 81.1 s |
| Compare | unknown | 3.9 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 3.1 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major cold start: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major cold start: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- minor restore audit profile: contrast "Install" (4.4:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (54.0 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Helpfulness**
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (81.1 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (81.1 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- major cold start: slow-relaunch (10.4 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (54.0 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 49 | 26 | 6 | 1 |
| scroll rates 1 | 37 | 18 | 0 | 0 |
| scroll rates 2 | 47 | 27 | 7 | 0 |
| scroll rates back | 47 | 27 | 7 | 0 |
| open product | 28 | 12 | 0 | 0 |
| scroll product | 26 | 10 | 0 | 0 |
| expand visible fees | 26 | 10 | 0 | 0 |
| expand product facts | 30 | 10 | 0 | 0 |
| scroll product fees | 27 | 11 | 0 | 0 |
| scroll product eligibility | 23 | 13 | 0 | 0 |
| expand eligibility | 22 | 12 | 0 | 0 |
| expand constraints | 22 | 12 | 0 | 0 |
| scroll product sources | 22 | 12 | 0 | 0 |
| back to rates | 47 | 27 | 8 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 47 | 27 | 8 | 0 |
| switch to savings and see a priced account | 47 | 27 | 0 | 0 |
| switch to term deposits and see a priced offer | 47 | 27 | 0 | 0 |
| switch to home loans | 47 | 27 | 7 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 47 | 27 | 7 | 0 |
| open market | 38 | 15 | 0 | 0 |
| open bank response | 41 | 16 | 0 | 0 |
| back from bank response | 38 | 15 | 0 | 0 |
| open rba | 27 | 9 | 0 | 0 |
| scroll rba | 29 | 12 | 0 | 0 |
| back from rba | 38 | 15 | 0 | 0 |
| scroll market | 44 | 12 | 0 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| return to rates | 47 | 27 | 7 | 0 |
| verify Income Plus rate history | 28 | 12 | 2 | 1 |
| start category switch | 47 | 27 | 7 | 0 |
| open term deposits | 47 | 27 | 0 | 0 |
| verify term deposit rates | 48 | 28 | 1 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 48 | 28 | 1 | 0 |
| restore home loans | 47 | 27 | 7 | 0 |
| start search from rates | 47 | 27 | 7 | 0 |
| open savings search | 47 | 27 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| return from savings quote | 47 | 27 | 0 | 0 |
| search Macquarie | 46 | 26 | 0 | 0 |
| verify Macquarie result | 46 | 26 | 0 | 0 |
| clear query and restore results | 47 | 27 | 0 | 0 |
| return from savings search | 47 | 27 | 7 | 0 |
| start filter rollback | 47 | 27 | 7 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 47 | 27 | 7 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 47 | 27 | 7 | 0 |
| start save from rates | 47 | 27 | 7 | 0 |
| open unsaved rate | 47 | 27 | 7 | 0 |
| start compare from rates | 47 | 27 | 7 | 0 |
| enter selection mode | 39 | 19 | 5 | 0 |
| select first comparison rate | 39 | 19 | 5 | 0 |
| select second comparison rate | 39 | 19 | 5 | 0 |
| open two-rate comparison | 20 | 5 | 2 | 0 |
| return from two-rate comparison | 39 | 19 | 5 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 31 | 14 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 31 | 14 | 0 | 0 |
| reconcile saved savings matches | 38 | 16 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 17 | 0 | 0 |
| restore audit profile | 31 | 14 | 1 | 0 |
| clear audit requirements | 25 | 12 | 0 | 0 |
| leave savings profile | 46 | 24 | 5 | 0 |
| cold start | 49 | 26 | 7 | 2 |
| /browse | 49 | 27 | 5 | 0 |
| /watchlist | 23 | 11 | 0 | 0 |
| /market | 23 | 11 | 0 | 0 |
| /tools | 41 | 21 | 0 | 0 |
| /trends | 37 | 16 | 0 | 0 |
| /search | 49 | 27 | 5 | 0 |
| /banks | 49 | 27 | 5 | 0 |
| /bank-rates | 47 | 23 | 0 | 0 |
| /categories | 49 | 27 | 5 | 0 |
| /catalogue | 43 | 17 | 1 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 43 | 17 | 1 | 0 |
| /calculator | 41 | 21 | 0 | 0 |
| /projections | 39 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 0 | 0 |
| /rba | 27 | 9 | 0 | 0 |
| /rba-response | 41 | 16 | 0 | 0 |
| /settings | 31 | 11 | 0 | 0 |
| /about | 27 | 9 | 0 | 0 |
| /terms | 15 | 7 | 0 | 0 |
| /privacy | 15 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 43 | 17 | 1 | 0 |
| /passthrough | 38 | 15 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 43 | 17 | 1 | 0 |
| about | 43 | 17 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| audit stalled | 0 | 0 | 0 | 0 |
| about for debug log | 0 | 0 | 2 | 2 |
