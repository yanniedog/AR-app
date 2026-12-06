# UX review

UX review: 6 major, 241 minor across 107 screens. Weakest: Appropriateness 1.9/5, Frustration and abandonment risk 2.2/5, Design consistency 4.6/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 50.9 s, relaunch 9.5 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | cold start: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold start: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold relaunch: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | cold relaunch: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.2/5: 2 major, 110 minor.
- major | about for debug log: slow, 11.6 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 50.9 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 1YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Save, Momentum Home Loan 60-80LVR - Owner Occupier", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "View Unity Bank · History · Freshness · Unknown / ", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.6/5 | 4 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.9/5 | 1 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 1.9/5 | 131 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.2/5 | 112 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 50.9 s |
| Compare | unknown | 2.1 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major cold start: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major cold start: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major cold relaunch: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Comfort**
- major about for debug log: slow (11.6 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (50.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (50.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor cold start: slow-relaunch (9.5 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major about for debug log: slow (11.6 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (50.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 28 | 6 | 0 |
| scroll rates 1 | 49 | 31 | 8 | 0 |
| scroll rates 2 | 56 | 27 | 8 | 0 |
| scroll rates back | 56 | 27 | 8 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 29 | 8 | 1 | 0 |
| scroll product fees | 21 | 12 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 20 | 11 | 1 | 0 |
| expand constraints | 26 | 10 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 56 | 27 | 8 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 56 | 27 | 8 | 0 |
| switch to savings and see a priced account | 48 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 48 | 30 | 0 | 0 |
| switch to home loans | 60 | 30 | 9 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 60 | 30 | 9 | 0 |
| open market | 39 | 14 | 0 | 0 |
| open bank response | 43 | 15 | 0 | 0 |
| back from bank response | 39 | 14 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 39 | 14 | 0 | 0 |
| scroll market | 43 | 11 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 56 | 27 | 8 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 56 | 27 | 8 | 0 |
| open term deposits | 48 | 30 | 0 | 0 |
| verify term deposit rates | 50 | 32 | 1 | 0 |
| inspect term deposit quote | 50 | 32 | 1 | 0 |
| start search from rates | 50 | 32 | 1 | 0 |
| open savings search | 48 | 30 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 48 | 30 | 0 | 0 |
| search Macquarie | 48 | 30 | 0 | 0 |
| verify Macquarie result | 48 | 30 | 0 | 0 |
| clear query and restore results | 48 | 30 | 0 | 0 |
| return from savings search | 60 | 30 | 9 | 0 |
| start filter rollback | 60 | 30 | 9 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 60 | 30 | 9 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 60 | 30 | 9 | 0 |
| start save from rates | 60 | 30 | 9 | 0 |
| open unsaved rate | 60 | 30 | 9 | 0 |
| start compare from rates | 60 | 30 | 9 | 0 |
| enter selection mode | 54 | 24 | 7 | 0 |
| select first comparison rate | 54 | 24 | 7 | 0 |
| select second comparison rate | 48 | 23 | 9 | 0 |
| open two-rate comparison | 20 | 3 | 2 | 0 |
| return from two-rate comparison | 48 | 23 | 9 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 38 | 17 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 18 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 46 | 26 | 6 | 0 |
| cold start | 48 | 28 | 8 | 2 |
| /browse | 51 | 31 | 7 | 0 |
| /watchlist | 19 | 9 | 0 | 0 |
| /market | 19 | 9 | 0 | 0 |
| /tools | 41 | 20 | 0 | 0 |
| /trends | 33 | 14 | 0 | 0 |
| /search | 51 | 31 | 7 | 0 |
| /banks | 51 | 31 | 7 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 51 | 31 | 7 | 0 |
| /catalogue | 44 | 16 | 1 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 44 | 16 | 1 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 0 | 0 |
| /profile | 28 | 12 | 0 | 0 |
| /research | 33 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 43 | 15 | 0 | 0 |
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
| cold relaunch | 48 | 28 | 8 | 2 |
| about | 25 | 8 | 0 | 0 |
| audit screen | 25 | 10 | 0 | 0 |
| about for debug log | 27 | 9 | 1 | 1 |
| debug log screen | 33 | 12 | 0 | 0 |
| debug log uploaded | 33 | 12 | 0 | 0 |
