# UX review

UX review: 32 major, 128 minor across 120 screens. Weakest: Frustration and abandonment risk 2.5/5, Design consistency 3.5/5, Comfort 3.7/5.
Product details: duplicate source records removed across audited payload: 109; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
First value Market fact observed by 36.3 s (capture upper bound), relaunch Market fact observed by 16.1 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare 1, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements unobserved.
Market relaunch facts: cash rate observed; next decision unavailable; movements unobserved.
- major | /trends: contrast "Current loan ($)", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /trends: contrast "Reference + adjustment", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /trends: contrast "Term deposits", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /trends: contrast "Current rate", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.5/5: 14 major, 64 minor.
- major | open app: slow, 28.2 s to settle | Fix: Show content first and defer the slow work
- major | open Rates from Market: slow, 12.1 s to settle | Fix: Show content first and defer the slow work
- major | inspect term deposit quote: slow, 11.9 s to settle | Fix: Show content first and defer the slow work
- major | open mortgage filter draft: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | open mortgage filter draft: slow, 22.5 s to settle | Fix: Show content first and defer the slow work
- major | start save from rates: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 3.5/5 | 18 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 1 |
| Comfort | 3.7/5 | 19 |
| Helpfulness | 4.8/5 | 3 |
| Appropriateness | 3.7/5 | 64 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.5/5 | 78 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | 1 | 2.4 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 3.1 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major /trends: contrast "Current loan ($)" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major /trends: contrast "Reference + adjustment" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major /trends: contrast "Term deposits" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Ease of use**
- minor scroll market: tap-target "17 Dec 2026 · ↑ 1 · ↓ 1 · Mixed 0 · Partial" (40x106 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (28.2 s to settle). Fix: Show content first and defer the slow work
- major open Rates from Market: slow (12.1 s to settle). Fix: Show content first and defer the slow work
- major inspect term deposit quote: slow (11.9 s to settle). Fix: Show content first and defer the slow work

**Helpfulness**
- major open mortgage filter draft: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major start save from rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major start compare from rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open Rates from Market: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.79%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (28.2 s to settle). Fix: Show content first and defer the slow work
- major open Rates from Market: slow (12.1 s to settle). Fix: Show content first and defer the slow work
- major inspect term deposit quote: slow (11.9 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 19 | 1 | 1 |
| open Rates from Market | 46 | 26 | 6 | 1 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 45 | 14 | 1 | 0 |
| scroll open fees and features | 24 | 11 | 1 | 0 |
| scroll open eligibility and constraints | 28 | 10 | 1 | 0 |
| scroll product sources | 34 | 9 | 1 | 0 |
| scroll past attributes to history | 26 | 11 | 1 | 0 |
| back to rates | 46 | 26 | 5 | 0 |
| scroll rates 1 | 47 | 29 | 8 | 0 |
| scroll rates 2 | 46 | 29 | 11 | 0 |
| scroll rates back | 46 | 29 | 11 | 0 |
| restore rates list after scrolls | 46 | 26 | 5 | 0 |
| open lenders | 16 | 7 | 0 | 0 |
| scroll lenders | 16 | 7 | 0 | 0 |
| back from lenders | 49 | 27 | 5 | 0 |
| switch to savings and see a priced account | 51 | 30 | 0 | 0 |
| open savings published catalogue from rates | 28 | 14 | 1 | 0 |
| back from savings catalogue | 51 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 48 | 28 | 0 | 0 |
| open td published catalogue from rates | 27 | 13 | 0 | 0 |
| back from td catalogue | 48 | 28 | 0 | 0 |
| switch to home loans | 49 | 27 | 5 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 49 | 27 | 5 | 0 |
| open market from rates changes | 48 | 19 | 0 | 0 |
| return to rates after changes | 49 | 27 | 6 | 0 |
| open market | 48 | 19 | 0 | 0 |
| open bank behaviour | 44 | 14 | 0 | 0 |
| compare responses to cuts | 35 | 14 | 0 | 0 |
| return from bank behaviour | 48 | 19 | 0 | 0 |
| open bank response fact sheet | 43 | 14 | 0 | 0 |
| verify and dismiss native bank response share | 43 | 14 | 0 | 0 |
| return from bank response fact sheet | 48 | 19 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 48 | 19 | 0 | 0 |
| collapse market movers before sharing | 37 | 14 | 0 | 0 |
| open customer benefit ranks | 37 | 14 | 0 | 0 |
| collapse customer benefit before sharing | 37 | 14 | 0 | 0 |
| verify and dismiss native Market changes share | 37 | 15 | 0 | 0 |
| scroll market | 46 | 15 | 2 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| open saved bonus planner | 26 | 11 | 0 | 0 |
| inspect savings switch costs | 36 | 16 | 0 | 0 |
| collapse savings switch costs | 23 | 11 | 0 | 0 |
| return to rates | 49 | 27 | 5 | 0 |
| verify Income Plus rate history | 30 | 10 | 0 | 0 |
| start category switch | 34 | 17 | 0 | 0 |
| open term deposits | 49 | 30 | 0 | 0 |
| verify term deposit rates | 52 | 33 | 3 | 0 |
| inspect term deposit quote | 29 | 11 | 1 | 1 |
| return from term deposit quote | 52 | 33 | 2 | 0 |
| restore home loans | 46 | 26 | 5 | 0 |
| start search from rates | 46 | 26 | 5 | 0 |
| open savings search | 51 | 30 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 51 | 30 | 0 | 0 |
| search Macquarie | 51 | 30 | 0 | 0 |
| verify Macquarie result | 51 | 30 | 0 | 0 |
| clear query and restore results | 51 | 30 | 0 | 0 |
| return from savings search | 46 | 26 | 5 | 0 |
| start filter rollback | 46 | 26 | 5 | 0 |
| open mortgage filter draft | 16 | 7 | 2 | 2 |
| open mortgage filter draft again | 16 | 7 | 0 | 0 |
| start save from rates | 16 | 7 | 2 | 2 |
| start compare from rates | 40 | 18 | 2 | 2 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 1 | 1 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 1 | 1 |
| save four savings features | 31 | 14 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 1 | 1 |
| choose ongoing savings | 31 | 14 | 0 | 0 |
| reconcile saved savings matches | 46 | 24 | 1 | 1 |
| narrow saved accounts to an empty search | 43 | 21 | 0 | 0 |
| reset empty savings view | 46 | 24 | 0 | 0 |
| open a priced matching account | 28 | 12 | 0 | 0 |
| restore audit profile | 31 | 14 | 0 | 0 |
| clear audit requirements | 25 | 12 | 0 | 0 |
| leave savings profile | 28 | 12 | 0 | 0 |
| restore home loans rates | 46 | 25 | 5 | 1 |
| cold start | 40 | 15 | 0 | 0 |
| /browse | 46 | 25 | 4 | 0 |
| /watchlist | 27 | 13 | 0 | 0 |
| /market | 40 | 15 | 1 | 0 |
| /tools | 41 | 21 | 0 | 0 |
| /trends | 41 | 21 | 8 | 8 |
| /search | 46 | 25 | 4 | 0 |
| /banks | 46 | 25 | 4 | 0 |
| /bank-behaviour | 42 | 16 | 0 | 0 |
| /bank-rates | 47 | 23 | 0 | 0 |
| /categories | 38 | 19 | 0 | 0 |
| /catalogue | 46 | 18 | 2 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 46 | 18 | 2 | 0 |
| /calculator | 41 | 21 | 0 | 0 |
| /projections | 39 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 0 | 0 |
| /rba | 25 | 8 | 0 | 0 |
| /rba-response | 41 | 15 | 0 | 0 |
| /settings | 31 | 11 | 0 | 0 |
| /about | 27 | 9 | 0 | 0 |
| /terms | 15 | 7 | 0 | 0 |
| /privacy | 15 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 46 | 18 | 2 | 0 |
| /passthrough | 40 | 15 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 40 | 15 | 0 | 0 |
| about | 40 | 15 | 10 | 10 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 27 | 9 | 0 | 0 |
| debug log screen | 32 | 12 | 0 | 0 |
| debug log uploaded | 32 | 12 | 0 | 0 |
