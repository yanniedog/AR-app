# UX review

UX review: 22 major, 237 minor across 109 screens. Weakest: Appropriateness 1.9/5, Frustration and abandonment risk 2.2/5, Design consistency 3.3/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 56.5 s, relaunch 9.9 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | expand visible fees: contrast "90 days", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | expand visible fees: contrast "1 year", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold start: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold start: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.2/5: 4 major, 104 minor.
- major | open app: slow, 53.1 s to settle | Fix: Show content first and defer the slow work
- major | about for debug log: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | about for debug log: slow, 47.1 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 56.5 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 1YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 3.3/5 | 18 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.7/5 | 3 |
| Helpfulness | 4.9/5 | 1 |
| Appropriateness | 1.9/5 | 133 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.2/5 | 108 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 56.5 s |
| Compare | unknown | 2.1 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major expand visible fees: contrast "90 days" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major expand visible fees: contrast "1 year" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major cold start: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Comfort**
- major open app: slow (53.1 s to settle). Fix: Show content first and defer the slow work
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major about for debug log: slow (47.1 s to settle). Fix: Show content first and defer the slow work

**Helpfulness**
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (56.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (56.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor cold start: slow-relaunch (9.9 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (53.1 s to settle). Fix: Show content first and defer the slow work
- major about for debug log: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major about for debug log: slow (47.1 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 50 | 28 | 7 | 1 |
| scroll rates 1 | 49 | 30 | 9 | 0 |
| scroll rates 2 | 55 | 24 | 6 | 0 |
| scroll rates back | 55 | 24 | 6 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 34 | 12 | 1 | 0 |
| expand visible fees | 34 | 12 | 3 | 2 |
| expand visible fees again | 34 | 12 | 1 | 0 |
| expand product facts | 31 | 8 | 1 | 0 |
| scroll product fees | 23 | 10 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 20 | 11 | 1 | 0 |
| expand constraints | 24 | 10 | 1 | 0 |
| scroll product sources | 24 | 10 | 1 | 0 |
| back to rates | 55 | 24 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 55 | 24 | 6 | 0 |
| switch to savings and see a priced account | 47 | 28 | 0 | 0 |
| switch to term deposits and see a priced offer | 47 | 28 | 0 | 0 |
| switch to home loans | 58 | 27 | 9 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 58 | 27 | 9 | 0 |
| open market | 39 | 14 | 0 | 0 |
| open bank response | 42 | 16 | 0 | 0 |
| back from bank response | 39 | 14 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 39 | 14 | 0 | 0 |
| scroll market | 43 | 11 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 55 | 24 | 6 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 55 | 24 | 6 | 0 |
| open term deposits | 47 | 28 | 0 | 0 |
| verify term deposit rates | 50 | 31 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 50 | 31 | 2 | 0 |
| restore home loans | 58 | 27 | 9 | 0 |
| start search from rates | 58 | 27 | 9 | 0 |
| open savings search | 47 | 28 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 47 | 28 | 0 | 0 |
| search Macquarie | 46 | 27 | 0 | 0 |
| verify Macquarie result | 46 | 27 | 0 | 0 |
| clear query and restore results | 47 | 28 | 0 | 0 |
| return from savings search | 58 | 27 | 9 | 0 |
| start filter rollback | 58 | 27 | 9 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 58 | 27 | 9 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 58 | 27 | 9 | 0 |
| start save from rates | 58 | 27 | 9 | 0 |
| open unsaved rate | 58 | 27 | 9 | 0 |
| start compare from rates | 58 | 27 | 9 | 0 |
| enter selection mode | 54 | 23 | 6 | 0 |
| select first comparison rate | 54 | 23 | 6 | 0 |
| select second comparison rate | 48 | 22 | 8 | 0 |
| open two-rate comparison | 16 | 3 | 2 | 0 |
| return from two-rate comparison | 48 | 22 | 8 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 38 | 16 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 17 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 48 | 26 | 8 | 0 |
| cold start | 50 | 28 | 8 | 2 |
| /browse | 49 | 28 | 6 | 0 |
| /watchlist | 19 | 9 | 0 | 0 |
| /market | 19 | 9 | 0 | 0 |
| /tools | 41 | 20 | 0 | 0 |
| /trends | 33 | 14 | 0 | 0 |
| /search | 49 | 28 | 6 | 0 |
| /banks | 49 | 28 | 6 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 49 | 28 | 6 | 0 |
| /catalogue | 44 | 16 | 1 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 44 | 16 | 1 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 0 | 0 |
| /profile | 28 | 12 | 0 | 0 |
| /research | 33 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 42 | 16 | 0 | 0 |
| /settings | 30 | 9 | 0 | 0 |
| /about | 25 | 8 | 0 | 0 |
| /terms | 13 | 5 | 0 | 0 |
| /privacy | 13 | 5 | 0 | 0 |
| /third-party-notices | 16 | 5 | 0 | 0 |
| /node | 44 | 16 | 1 | 0 |
| /passthrough | 39 | 14 | 0 | 0 |
| /calculation-receipt | 19 | 8 | 0 | 0 |
| /rate-receipt | 10 | 5 | 0 | 0 |
| warm resume | 10 | 5 | 0 | 0 |
| cold relaunch | 44 | 16 | 1 | 0 |
| about | 44 | 16 | 14 | 14 |
| audit screen | 25 | 10 | 0 | 0 |
| audit stalled | 0 | 0 | 0 | 0 |
| about for debug log | 0 | 0 | 2 | 2 |
