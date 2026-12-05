# UX review

UX review: 7 major, 215 minor across 74 screens. Weakest: Appropriateness 0.7/5, Frustration and abandonment risk 1/5, Comfort 4.2/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (5 measured captures).
First value 94.6 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.

Frustration and abandonment risk 1/5: 7 major, 89 minor.
- major | open app: slow, 54.5 s to settle | Fix: Show content first and defer the slow work
- major | back from bank response: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back from bank response: slow, 22.4 s to settle | Fix: Show content first and defer the slow work
- major | back from rba: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back from rba: slow, 22.3 s to settle | Fix: Show content first and defer the slow work
- major | restart with a saved rate: slow, 17.6 s to settle | Fix: Show content first and defer the slow work

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.2/5 | 7 |
| Helpfulness | 4.7/5 | 2 |
| Appropriateness | 0.7/5 | 126 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 1/5 | 96 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 94.6 s |
| Compare | unknown | 4.4 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.9 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Comfort**
- major open app: slow (54.5 s to settle). Fix: Show content first and defer the slow work
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from bank response: slow (22.4 s to settle). Fix: Show content first and defer the slow work

**Helpfulness**
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from rba: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (94.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (94.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major open app: slow (54.5 s to settle). Fix: Show content first and defer the slow work
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from bank response: slow (22.4 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 8 | 1 |
| scroll rates 1 | 49 | 31 | 9 | 0 |
| scroll rates 2 | 48 | 30 | 10 | 0 |
| scroll rates back | 48 | 30 | 10 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 31 | 8 | 1 | 0 |
| scroll product fees | 25 | 10 | 1 | 0 |
| scroll product eligibility | 22 | 12 | 1 | 0 |
| expand eligibility | 28 | 10 | 1 | 0 |
| expand constraints | 34 | 9 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 57 | 27 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 57 | 27 | 6 | 0 |
| switch to savings and see a priced account | 49 | 31 | 0 | 0 |
| switch to term deposits and see a priced offer | 49 | 31 | 0 | 0 |
| switch to home loans | 61 | 30 | 8 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 61 | 30 | 8 | 0 |
| open market | 42 | 13 | 0 | 0 |
| open bank response | 43 | 15 | 0 | 0 |
| back from bank response | 42 | 13 | 2 | 2 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 42 | 13 | 2 | 2 |
| scroll market | 30 | 9 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 61 | 30 | 8 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 61 | 30 | 8 | 0 |
| open term deposits | 49 | 31 | 0 | 0 |
| verify term deposit rates | 49 | 31 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 49 | 31 | 2 | 0 |
| restore home loans | 61 | 30 | 8 | 0 |
| start search from rates | 61 | 30 | 8 | 0 |
| open savings search | 49 | 31 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 31 | 0 | 0 |
| search Macquarie | 48 | 30 | 0 | 0 |
| verify Macquarie result | 48 | 30 | 0 | 0 |
| clear query and restore results | 49 | 31 | 0 | 0 |
| return from savings search | 61 | 30 | 8 | 0 |
| start filter rollback | 61 | 30 | 8 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 61 | 30 | 8 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 61 | 30 | 8 | 0 |
| start save from rates | 61 | 30 | 8 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 26 | 11 | 1 | 0 |
| leave saved product | 61 | 30 | 8 | 0 |
| restart with a saved rate | 52 | 31 | 8 | 1 |
| verify saved rate after restart | 26 | 12 | 2 | 0 |
| open product from saved rates | 26 | 11 | 1 | 0 |
| remove saved rate | 26 | 11 | 1 | 0 |
| leave removed product | 19 | 9 | 0 | 0 |
| follow browse rates recovery | 52 | 31 | 7 | 0 |
| start compare from rates | 51 | 31 | 7 | 0 |
| enter selection mode | 41 | 21 | 7 | 0 |
| select first comparison rate | 41 | 21 | 7 | 0 |
| select second comparison rate | 41 | 21 | 7 | 0 |
| open two-rate comparison | 20 | 3 | 1 | 0 |
| return from two-rate comparison | 41 | 21 | 7 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
