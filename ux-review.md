# UX review

UX review: 32 major, 191 minor across 135 screens. Weakest: Frustration and abandonment risk 2.9/5, Design consistency 3/5, Appropriateness 3.1/5.
Product details: duplicate source records removed across audited payload: 134; confirmed extra rows visible in captured disclosures: 0 (2 measured captures).
First value Market fact observed by 25.0 s (capture upper bound), relaunch Market fact observed by 13.5 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare 1, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements observed.
Market relaunch facts: cash rate observed; next decision unavailable; movements observed.
- major | /browse: contrast "Variable · MoveBank · Owner Occupier P&I No Offset", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /browse: contrast "Fixed · MoveBank · Owner Occupier P&I No Offset Mo", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /browse: contrast "Variable · Qudos · Low Cost Home Loan", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /browse: contrast "Owner occupied", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.9/5: 5 major, 91 minor.
- major | open app: slow, 17.6 s to settle | Fix: Show content first and defer the slow work
- major | require PayID: slow, 13.1 s to settle | Fix: Show content first and defer the slow work
- major | require Bill payment: slow, 13.3 s to settle | Fix: Show content first and defer the slow work
- major | open savings rate kinds: slow, 13.2 s to settle | Fix: Show content first and defer the slow work
- major | leave savings profile: slow, 13.3 s to settle | Fix: Show content first and defer the slow work
- minor | open Rates from Market: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 3/5 | 27 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.5/5 | 12 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 3.1/5 | 100 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.9/5 | 96 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | 1 | 2.3 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.9 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major /browse: contrast "Variable · MoveBank · Owner Occupier P&I No Offset Mortgage" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major /browse: contrast "Fixed · MoveBank · Owner Occupier P&I No Offset Mortgage" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major /browse: contrast "Variable · Qudos · Low Cost Home Loan" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Comfort**
- major open app: slow (17.6 s to settle). Fix: Show content first and defer the slow work
- major require PayID: slow (13.1 s to settle). Fix: Show content first and defer the slow work
- major require Bill payment: slow (13.3 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open Rates from Market: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.79%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (17.6 s to settle). Fix: Show content first and defer the slow work
- major require PayID: slow (13.1 s to settle). Fix: Show content first and defer the slow work
- major require Bill payment: slow (13.3 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 39 | 15 | 1 | 1 |
| open Rates from Market | 52 | 29 | 5 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 38 | 7 | 1 | 0 |
| scroll open fees and features | 28 | 8 | 1 | 0 |
| scroll open eligibility and constraints | 30 | 9 | 1 | 0 |
| scroll product sources | 29 | 10 | 1 | 0 |
| scroll past attributes to history | 31 | 12 | 1 | 0 |
| back to rates | 52 | 29 | 5 | 0 |
| scroll rates 1 | 48 | 29 | 10 | 0 |
| scroll rates 2 | 49 | 29 | 8 | 0 |
| scroll rates back | 49 | 29 | 8 | 0 |
| restore rates list after scrolls | 51 | 29 | 5 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 51 | 29 | 6 | 0 |
| switch to savings and see a priced account | 51 | 30 | 0 | 0 |
| open savings published catalogue from rates | 28 | 14 | 0 | 0 |
| back from savings catalogue | 51 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 51 | 30 | 0 | 0 |
| open td published catalogue from rates | 27 | 13 | 0 | 0 |
| back from td catalogue | 51 | 30 | 0 | 0 |
| switch to home loans | 51 | 29 | 5 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 51 | 29 | 5 | 0 |
| open market from rates changes | 39 | 15 | 0 | 0 |
| return to rates after changes | 51 | 29 | 5 | 0 |
| open market | 39 | 15 | 0 | 0 |
| open bank behaviour | 44 | 14 | 0 | 0 |
| compare responses to cuts | 35 | 14 | 0 | 0 |
| return from bank behaviour | 39 | 15 | 0 | 0 |
| open bank response fact sheet | 43 | 14 | 0 | 0 |
| verify and dismiss native bank response share | 43 | 14 | 0 | 0 |
| return from bank response fact sheet | 39 | 15 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 27 | 10 | 0 | 0 |
| back from rba | 39 | 15 | 0 | 0 |
| collapse market movers before sharing | 33 | 14 | 0 | 0 |
| collapse customer benefit before sharing | 33 | 14 | 0 | 0 |
| verify and dismiss native Market changes share | 35 | 15 | 0 | 0 |
| scroll market | 34 | 9 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 51 | 29 | 5 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 52 | 29 | 5 | 0 |
| open term deposits | 51 | 30 | 0 | 0 |
| verify term deposit rates | 53 | 32 | 1 | 0 |
| inspect term deposit quote | 26 | 11 | 1 | 0 |
| return from term deposit quote | 53 | 32 | 1 | 0 |
| restore home loans | 52 | 29 | 5 | 0 |
| start search from rates | 52 | 29 | 5 | 0 |
| open savings search | 51 | 30 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 51 | 30 | 0 | 0 |
| search Macquarie | 50 | 29 | 0 | 0 |
| verify Macquarie result | 50 | 29 | 0 | 0 |
| clear query and restore results | 51 | 30 | 0 | 0 |
| return from savings search | 51 | 29 | 5 | 0 |
| start filter rollback | 51 | 29 | 5 | 0 |
| open mortgage filter draft | 40 | 18 | 0 | 0 |
| select fixed in draft | 40 | 18 | 0 | 0 |
| discard unsaved filter draft | 51 | 29 | 5 | 0 |
| verify fixed was not applied | 40 | 18 | 0 | 0 |
| close verified filter draft | 51 | 29 | 5 | 0 |
| start save from rates | 51 | 29 | 5 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 4 | 2 | 1 | 0 |
| keep alerts off | 26 | 11 | 1 | 0 |
| leave saved product | 51 | 29 | 5 | 0 |
| restart with a saved rate | 39 | 15 | 1 | 0 |
| verify saved rate after restart | 26 | 12 | 2 | 0 |
| dismiss update before saved product | 26 | 12 | 2 | 0 |
| open product from saved rates | 26 | 11 | 1 | 0 |
| remove saved rate | 26 | 11 | 1 | 0 |
| leave removed product | 19 | 9 | 0 | 0 |
| follow browse rates recovery | 52 | 29 | 5 | 0 |
| start compare from rates | 52 | 29 | 5 | 0 |
| enter selection mode | 43 | 21 | 5 | 0 |
| select first comparison rate | 43 | 21 | 5 | 0 |
| select second comparison rate | 43 | 21 | 5 | 0 |
| open two-rate comparison | 20 | 3 | 1 | 0 |
| return from two-rate comparison | 43 | 21 | 6 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 1 | 1 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 1 | 1 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 1 | 1 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 44 | 22 | 1 | 0 |
| narrow saved accounts to an empty search | 43 | 20 | 0 | 0 |
| reset empty savings view | 44 | 22 | 0 | 0 |
| open a priced matching account | 32 | 10 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 32 | 10 | 1 | 1 |
| restore home loans rates | 50 | 27 | 7 | 0 |
| cold start | 39 | 15 | 0 | 0 |
| /browse | 51 | 29 | 10 | 5 |
| /watchlist | 19 | 9 | 0 | 0 |
| /market | 39 | 15 | 1 | 0 |
| /tools | 41 | 20 | 0 | 0 |
| /trends | 33 | 14 | 0 | 0 |
| /search | 51 | 29 | 10 | 5 |
| /banks | 52 | 29 | 5 | 0 |
| /bank-behaviour | 44 | 14 | 0 | 0 |
| /bank-rates | 44 | 14 | 17 | 17 |
| /categories | 36 | 17 | 0 | 0 |
| /catalogue | 46 | 17 | 1 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 46 | 17 | 1 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 0 | 0 |
| /profile | 28 | 12 | 0 | 0 |
| /research | 33 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 43 | 14 | 0 | 0 |
| /settings | 30 | 9 | 0 | 0 |
| /about | 25 | 8 | 0 | 0 |
| /terms | 13 | 5 | 0 | 0 |
| /privacy | 13 | 5 | 0 | 0 |
| /third-party-notices | 16 | 5 | 0 | 0 |
| /node | 46 | 17 | 1 | 0 |
| /passthrough | 46 | 17 | 1 | 0 |
| /calculation-receipt | 19 | 8 | 0 | 0 |
| /rate-receipt | 10 | 5 | 0 | 0 |
| warm resume | 10 | 5 | 0 | 0 |
| cold relaunch | 39 | 15 | 0 | 0 |
| about | 25 | 8 | 0 | 0 |
| audit screen | 25 | 10 | 0 | 0 |
| about for debug log | 25 | 8 | 0 | 0 |
| debug log screen | 30 | 11 | 0 | 0 |
| debug log uploaded | 30 | 11 | 0 | 0 |
