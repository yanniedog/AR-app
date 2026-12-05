# UX review

UX review: 2 major, 84 minor across 44 screens. Weakest: Appropriateness 2.2/5, Frustration and abandonment risk 2.6/5, Comfort 4.8/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (4 measured captures).
First value 83.1 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.

Frustration and abandonment risk 2.6/5: 2 major, 35 minor.
- major | open app: slow, 53.6 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 83.1 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 2YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Save, Owner Occupier P&I With Offset Mortgage, Mov", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "View MoveBank · History · Freshness · Unknown / Ow", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.8/5 | 1 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 2.2/5 | 49 |
| Onboarding ease | 4.8/5 | 1 |
| Barriers to entry and use | 4.8/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.6/5 | 37 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 83.1 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.7 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Comfort**
- major open app: slow (53.6 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (83.1 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (83.1 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major open app: slow (53.6 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (83.1 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 8 | 1 |
| scroll rates 1 | 49 | 31 | 8 | 0 |
| scroll rates 2 | 49 | 31 | 11 | 0 |
| scroll rates back | 49 | 31 | 11 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 29 | 8 | 1 | 0 |
| scroll product fees | 27 | 9 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 28 | 10 | 1 | 0 |
| expand constraints | 33 | 9 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 57 | 27 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 57 | 27 | 6 | 0 |
| switch to savings and see a priced account | 49 | 31 | 0 | 0 |
| switch to term deposits and see a priced offer | 49 | 31 | 0 | 0 |
| switch to home loans | 57 | 27 | 6 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 57 | 27 | 6 | 0 |
| open market | 42 | 13 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 42 | 13 | 0 | 0 |
| scroll market | 30 | 9 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 57 | 27 | 6 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 57 | 27 | 6 | 0 |
| open term deposits | 25 | 13 | 0 | 0 |
| start search from rates | 25 | 13 | 0 | 0 |
| open savings search | 25 | 13 | 0 | 0 |
| start filter rollback | 25 | 13 | 0 | 0 |
| open mortgage filter draft | 37 | 17 | 0 | 0 |
| start save from rates | 37 | 17 | 0 | 0 |
| start compare from rates | 37 | 17 | 0 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
