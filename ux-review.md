# UX review

UX review: 7 major, 212 minor across 140 screens. Weakest: Frustration and abandonment risk 2.9/5, Appropriateness 3.1/5, Comfort 4.6/5.
Product details: duplicate source records removed across audited payload: 109; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
First value Market fact observed by 23.3 s (capture upper bound), relaunch Market fact observed by 12.6 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare 1, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements unobserved.
Market relaunch facts: cash rate observed; next decision unavailable; movements unobserved.
- major | remove saved rate: contrast "50.0%", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | remove saved rate: contrast ">60.0%–80.0%", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | remove saved rate: contrast "Listed LVR", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | debug log uploaded: contrast "Rates", 1.3:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.9/5: 3 major, 104 minor.
- major | open app: slow, 16.9 s to settle | Fix: Show content first and defer the slow work
- major | open mortgage filter draft: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | open mortgage filter draft: slow, 22.3 s to settle | Fix: Show content first and defer the slow work
- minor | open Rates from Market: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | open Rates from Market: slow, 9.4 s to settle | Fix: Show content first and defer the slow work
- minor | open product: jargon "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.7/5 | 4 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 2 |
| Comfort | 4.6/5 | 13 |
| Helpfulness | 4.9/5 | 1 |
| Appropriateness | 3.1/5 | 108 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.9/5 | 107 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | 1 | 6.5 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major remove saved rate: contrast "50.0%" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major remove saved rate: contrast ">60.0%–80.0%" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major remove saved rate: contrast "Listed LVR" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Ease of use**
- minor verify and dismiss native Market changes share: tap-target "17 Dec 2026 · ↑ 1 · ↓ 1 · Mixed 0 · Partial" (40x106 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor scroll market: tap-target "17 Dec 2026 · ↑ 1 · ↓ 1 · Mixed 0 · Partial" (40x106 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (16.9 s to settle). Fix: Show content first and defer the slow work
- major open mortgage filter draft: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major open mortgage filter draft: slow (22.3 s to settle). Fix: Show content first and defer the slow work

**Helpfulness**
- major open mortgage filter draft: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open Rates from Market: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.79%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (16.9 s to settle). Fix: Show content first and defer the slow work
- major open mortgage filter draft: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major open mortgage filter draft: slow (22.3 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 19 | 1 | 1 |
| open Rates from Market | 46 | 26 | 6 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 39 | 13 | 1 | 0 |
| scroll open fees and features | 29 | 10 | 1 | 0 |
| scroll open eligibility and constraints | 34 | 10 | 1 | 0 |
| scroll product sources | 23 | 8 | 1 | 0 |
| scroll past attributes to history | 26 | 8 | 1 | 0 |
| back to rates | 46 | 26 | 5 | 0 |
| scroll rates 1 | 50 | 32 | 9 | 0 |
| scroll rates 2 | 50 | 31 | 9 | 0 |
| scroll rates back | 50 | 31 | 9 | 0 |
| restore rates list after scrolls | 50 | 32 | 11 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 50 | 32 | 11 | 0 |
| switch to savings and see a priced account | 51 | 30 | 0 | 0 |
| open savings published catalogue from rates | 28 | 14 | 0 | 0 |
| back from savings catalogue | 51 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 48 | 28 | 0 | 0 |
| open td published catalogue from rates | 27 | 13 | 0 | 0 |
| back from td catalogue | 48 | 28 | 0 | 0 |
| switch to home loans | 49 | 27 | 5 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 49 | 27 | 5 | 0 |
| open market from rates changes | 48 | 19 | 0 | 0 |
| return to rates after changes | 49 | 27 | 5 | 0 |
| open market | 48 | 19 | 0 | 0 |
| open bank behaviour | 44 | 14 | 0 | 0 |
| compare responses to cuts | 35 | 14 | 0 | 0 |
| return from bank behaviour | 48 | 19 | 0 | 0 |
| open bank response fact sheet | 43 | 14 | 0 | 0 |
| verify and dismiss native bank response share | 43 | 14 | 0 | 0 |
| return from bank response fact sheet | 48 | 19 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 27 | 10 | 0 | 0 |
| back from rba | 48 | 19 | 0 | 0 |
| collapse market movers before sharing | 37 | 14 | 0 | 0 |
| open customer benefit ranks | 37 | 14 | 0 | 0 |
| collapse customer benefit before sharing | 37 | 14 | 0 | 0 |
| verify and dismiss native Market changes share | 49 | 20 | 3 | 0 |
| scroll market | 46 | 15 | 2 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| open saved bonus planner | 26 | 11 | 0 | 0 |
| inspect savings switch costs | 36 | 16 | 0 | 0 |
| collapse savings switch costs | 23 | 11 | 0 | 0 |
| return to rates | 49 | 27 | 5 | 0 |
| verify Income Plus rate history | 30 | 10 | 0 | 0 |
| start category switch | 46 | 26 | 5 | 0 |
| open term deposits | 48 | 28 | 0 | 0 |
| verify term deposit rates | 52 | 33 | 2 | 0 |
| inspect term deposit quote | 29 | 11 | 1 | 0 |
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
| open mortgage filter draft again | 40 | 18 | 0 | 0 |
| select fixed in draft | 40 | 18 | 0 | 0 |
| discard unsaved filter draft | 49 | 27 | 5 | 0 |
| verify fixed was not applied | 40 | 18 | 0 | 0 |
| close verified filter draft | 49 | 27 | 5 | 0 |
| start save from rates | 49 | 27 | 5 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 4 | 2 | 1 | 0 |
| keep alerts off | 26 | 11 | 1 | 0 |
| leave saved product | 49 | 27 | 5 | 0 |
| restart with a saved rate | 48 | 19 | 1 | 0 |
| verify saved rate after restart | 30 | 14 | 2 | 0 |
| dismiss update before saved product | 30 | 14 | 2 | 0 |
| open product from saved rates | 31 | 10 | 1 | 0 |
| remove saved rate | 31 | 10 | 4 | 3 |
| leave removed product | 23 | 11 | 1 | 0 |
| follow browse rates recovery | 46 | 26 | 5 | 0 |
| start compare from rates | 46 | 26 | 5 | 0 |
| enter selection mode | 40 | 20 | 5 | 0 |
| select first comparison rate | 40 | 20 | 5 | 0 |
| select second comparison rate | 40 | 20 | 5 | 0 |
| open two-rate comparison | 37 | 4 | 2 | 0 |
| return from two-rate comparison | 40 | 20 | 5 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 1 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 1 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 42 | 22 | 0 | 0 |
| narrow saved accounts to an empty search | 41 | 20 | 0 | 0 |
| reset empty savings view | 42 | 22 | 0 | 0 |
| open a priced matching account | 33 | 10 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 33 | 10 | 1 | 0 |
| restore home loans rates | 40 | 20 | 5 | 0 |
| cold start | 48 | 19 | 0 | 0 |
| /browse | 46 | 26 | 5 | 0 |
| /watchlist | 23 | 11 | 0 | 0 |
| /market | 48 | 19 | 0 | 0 |
| /tools | 41 | 20 | 0 | 0 |
| /trends | 33 | 14 | 0 | 0 |
| /search | 46 | 26 | 5 | 0 |
| /banks | 46 | 26 | 5 | 0 |
| /bank-behaviour | 44 | 14 | 0 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 34 | 17 | 0 | 0 |
| /catalogue | 45 | 17 | 1 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 45 | 17 | 1 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 1 | 0 |
| /profile | 28 | 12 | 0 | 0 |
| /research | 33 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 43 | 14 | 0 | 0 |
| /settings | 30 | 9 | 0 | 0 |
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
| about | 27 | 9 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 27 | 9 | 0 | 0 |
| debug log screen | 32 | 12 | 0 | 0 |
| debug log uploaded | 32 | 12 | 1 | 1 |
