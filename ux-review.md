# UX review

UX review: 2 major, 212 minor across 66 screens. Weakest: Frustration and abandonment risk 0.8/5, Appropriateness 0.9/5, Comfort 4.8/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (5 measured captures).
First value 86.6 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.

Frustration and abandonment risk 0.8/5: 2 major, 104 minor.
- major | open app: slow, 54.2 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 86.6 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 1YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: crowded-targets "PLUS HOME LOAN FIXED 1YR 60-80 LVR PI, Cairns bank", 4 dp apart | Fix: Add at least 8 dp between adjacent controls
- minor | scroll rates 2: jargon "Save, Momentum Home Loan 60-80LVR - Owner Occupier", unexpanded P&I | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.8/5 | 3 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 0.9/5 | 108 |
| Onboarding ease | 4.8/5 | 1 |
| Barriers to entry and use | 4.8/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 0.8/5 | 106 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 86.6 s |
| Compare | unknown | 2.2 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 8.5 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Comfort**
- major open app: slow (54.2 s to settle). Fix: Show content first and defer the slow work
- minor open product: slow (5.3 s to settle). Fix: Show content first and defer the slow work
- minor back to rates: slow (9.2 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (86.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (86.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major open app: slow (54.2 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (86.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 28 | 7 | 1 |
| scroll rates 1 | 46 | 28 | 8 | 0 |
| scroll rates 2 | 56 | 27 | 8 | 0 |
| scroll rates back | 56 | 27 | 8 | 0 |
| open product | 26 | 11 | 2 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 31 | 8 | 1 | 0 |
| scroll product fees | 29 | 8 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 28 | 10 | 1 | 0 |
| expand constraints | 34 | 9 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 56 | 27 | 9 | 0 |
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
| scroll market | 47 | 11 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 56 | 27 | 8 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 56 | 27 | 8 | 0 |
| open term deposits | 48 | 30 | 0 | 0 |
| verify term deposit rates | 48 | 31 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 48 | 31 | 2 | 0 |
| restore home loans | 60 | 30 | 9 | 0 |
| start search from rates | 60 | 30 | 9 | 0 |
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
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
