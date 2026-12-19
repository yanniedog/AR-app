# UX review

UX review: 2 major, 214 minor across 138 screens. Weakest: Frustration and abandonment risk 2.9/5, Appropriateness 3.1/5, Comfort 4.6/5.
UX coverage incomplete: 1 unverified crawl destination(s); captures not attributed to those routes: /node.
Product details: duplicate source records removed across audited payload: 0; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
Contrast coverage incomplete: 127/138 screens measured; geometry or pixels changed 11, alignment unavailable 0, keyboard measurement gaps 0, unreadable screenshots 0 (gaps may overlap).
First value Market fact observed by 16.7 s (capture upper bound), relaunch Market fact observed by 10.9 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare 1, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements unobserved.
Market relaunch facts: cash rate observed; next decision unavailable; movements unobserved.

Frustration and abandonment risk 2.9/5: 2 major, 109 minor.
- major | open app: slow, 10.3 s to settle | Fix: Show content first and defer the slow work
- major | scroll product sources: tap-target "Show Mortgage · History", 328x19 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- minor | open Rates from Market: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | open Rates from Market: slow, 8.9 s to settle | Fix: Show content first and defer the slow work
- minor | open product: jargon "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll product: jargon "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 5/5 | 0 |
| Ease of use | 4.9/5 | 5 |
| Comfort | 4.6/5 | 15 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 3.1/5 | 104 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.9/5 | 111 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | 1 | 2.3 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.4 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Ease of use**
- major scroll product sources: tap-target "Show Mortgage · History" (328x19 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor scroll past attributes to history: tap-target "30 days" (73x46 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor scroll past attributes to history: tap-target "90 days" (73x46 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (10.3 s to settle). Fix: Show content first and defer the slow work
- major scroll product sources: tap-target "Show Mortgage · History" (328x19 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor open Rates from Market: slow (8.9 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open Rates from Market: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.79%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (10.3 s to settle). Fix: Show content first and defer the slow work
- major scroll product sources: tap-target "Show Mortgage · History" (328x19 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor open Rates from Market: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 19 | 1 | 1 |
| open Rates from Market | 46 | 26 | 6 | 0 |
| open product | 27 | 10 | 1 | 0 |
| scroll product | 26 | 9 | 1 | 0 |
| scroll open fees and features | 23 | 8 | 2 | 0 |
| scroll open eligibility and constraints | 37 | 15 | 1 | 0 |
| scroll product sources | 23 | 7 | 6 | 1 |
| scroll past attributes to history | 34 | 12 | 9 | 0 |
| back to rates | 34 | 17 | 0 | 0 |
| scroll rates 1 | 50 | 32 | 11 | 0 |
| scroll rates 2 | 50 | 31 | 9 | 0 |
| scroll rates back | 50 | 31 | 9 | 0 |
| restore rates list after scrolls | 50 | 32 | 11 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 50 | 32 | 11 | 0 |
| switch to savings and see a priced account | 51 | 30 | 0 | 0 |
| open savings published catalogue from rates | 28 | 14 | 0 | 0 |
| back from savings catalogue | 51 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 51 | 30 | 0 | 0 |
| open td published catalogue from rates | 27 | 13 | 0 | 0 |
| back from td catalogue | 51 | 30 | 0 | 0 |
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
| scroll rba | 27 | 12 | 0 | 0 |
| back from rba | 48 | 19 | 0 | 0 |
| collapse market movers before sharing | 37 | 14 | 0 | 0 |
| open customer benefit ranks | 37 | 14 | 0 | 0 |
| collapse customer benefit before sharing | 37 | 14 | 0 | 0 |
| verify and dismiss native Market changes share | 45 | 19 | 0 | 0 |
| scroll market | 38 | 14 | 1 | 0 |
| open saved | 36 | 15 | 0 | 0 |
| open saved bonus planner | 40 | 15 | 0 | 0 |
| inspect savings switch costs | 36 | 15 | 0 | 0 |
| collapse savings switch costs | 36 | 15 | 0 | 0 |
| return to rates | 49 | 27 | 5 | 0 |
| verify Income Plus rate history | 30 | 10 | 1 | 0 |
| start category switch | 34 | 17 | 0 | 0 |
| open term deposits | 49 | 29 | 1 | 0 |
| verify term deposit rates | 52 | 33 | 2 | 0 |
| inspect term deposit quote | 30 | 10 | 1 | 0 |
| return from term deposit quote | 52 | 33 | 2 | 0 |
| restore home loans | 46 | 26 | 5 | 0 |
| start search from rates | 46 | 26 | 5 | 0 |
| open savings search | 51 | 30 | 0 | 0 |
| inspect savings quote | 32 | 10 | 0 | 0 |
| return from savings quote | 51 | 30 | 0 | 0 |
| search Macquarie | 51 | 30 | 0 | 0 |
| verify Macquarie result | 51 | 30 | 0 | 0 |
| clear query and restore results | 51 | 30 | 0 | 0 |
| return from savings search | 46 | 26 | 5 | 0 |
| start filter rollback | 49 | 27 | 5 | 0 |
| open mortgage filter draft | 40 | 18 | 0 | 0 |
| select fixed in draft | 40 | 18 | 0 | 0 |
| discard unsaved filter draft | 49 | 27 | 5 | 0 |
| verify fixed was not applied | 40 | 18 | 0 | 0 |
| close verified filter draft | 49 | 27 | 5 | 0 |
| start save from rates | 49 | 27 | 5 | 0 |
| open unsaved rate | 27 | 11 | 1 | 0 |
| save a rate | 4 | 2 | 1 | 0 |
| keep alerts off | 27 | 11 | 1 | 0 |
| leave saved product | 49 | 27 | 5 | 0 |
| restart with a saved rate | 48 | 19 | 1 | 0 |
| verify saved rate after restart | 30 | 14 | 2 | 0 |
| dismiss update before saved product | 30 | 14 | 2 | 0 |
| open product from saved rates | 27 | 10 | 1 | 0 |
| remove saved rate | 27 | 10 | 1 | 0 |
| leave removed product | 36 | 15 | 0 | 0 |
| follow browse rates recovery | 46 | 26 | 6 | 0 |
| start compare from rates | 46 | 26 | 5 | 0 |
| enter selection mode | 40 | 20 | 5 | 0 |
| select first comparison rate | 40 | 20 | 5 | 0 |
| select second comparison rate | 36 | 18 | 0 | 0 |
| open two-rate comparison | 32 | 4 | 2 | 0 |
| return from two-rate comparison | 40 | 20 | 5 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 1 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 46 | 25 | 0 | 0 |
| narrow saved accounts to an empty search | 41 | 20 | 0 | 0 |
| reset empty savings view | 46 | 25 | 0 | 0 |
| open a priced matching account | 29 | 10 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 29 | 10 | 0 | 0 |
| restore home loans rates | 46 | 26 | 6 | 0 |
| cold start | 48 | 19 | 0 | 0 |
| /browse | 46 | 26 | 5 | 0 |
| /watchlist | 36 | 15 | 0 | 0 |
| /market | 48 | 19 | 0 | 0 |
| /tools | 41 | 20 | 1 | 0 |
| /trends | 33 | 14 | 0 | 0 |
| /search | 46 | 26 | 5 | 0 |
| /banks | 46 | 26 | 5 | 0 |
| /bank-behaviour | 44 | 14 | 0 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 46 | 26 | 5 | 0 |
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
| /about | 25 | 8 | 0 | 0 |
| /terms | 13 | 5 | 0 | 0 |
| /privacy | 13 | 5 | 0 | 0 |
| /third-party-notices | 16 | 5 | 0 | 0 |
| /passthrough | 48 | 19 | 0 | 0 |
| /calculation-receipt | 19 | 8 | 0 | 0 |
| /rate-receipt | 10 | 5 | 0 | 0 |
| warm resume | 10 | 5 | 0 | 0 |
| cold relaunch | 48 | 19 | 0 | 0 |
| about | 25 | 8 | 0 | 0 |
| audit screen | 25 | 10 | 0 | 0 |
| about for debug log | 25 | 8 | 0 | 0 |
| debug log screen | 31 | 11 | 0 | 0 |
| debug log uploaded | 31 | 11 | 0 | 0 |
