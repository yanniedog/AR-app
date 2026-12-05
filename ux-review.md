# UX review

UX review: 11 major, 132 minor across 80 screens. Weakest: Appropriateness 2.3/5, Frustration and abandonment risk 2.4/5, Comfort 4/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
First value unknown, 0 gate taps. Taps: find the best rate unknown, compare unknown, open a lender unknown, open a product unknown, save a rate unknown.
- major | restart with a saved rate: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | restart with a saved rate: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.4/5: 9 major, 46 minor.
- major | back to rates: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back to rates: slow, 22.3 s to settle | Fix: Show content first and defer the slow work
- major | close filters: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | close filters: slow, 22.3 s to settle | Fix: Show content first and defer the slow work
- major | back from rba: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back from rba: slow, 22.3 s to settle | Fix: Show content first and defer the slow work

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.8/5 | 2 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 4/5 | 8 |
| Helpfulness | 4.6/5 | 3 |
| Appropriateness | 2.3/5 | 86 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.4/5 | 55 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | unknown | unknown |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major restart with a saved rate: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major restart with a saved rate: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Comfort**
- major back to rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back to rates: slow (22.3 s to settle). Fix: Show content first and defer the slow work
- major close filters: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Helpfulness**
- major back to rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major close filters: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from rba: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor start category switch: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor start category switch: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor start category switch: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: no-first-value (no rate rows on the first screen). Fix: Show cached rates on launch instead of an error screen

**Barriers to entry and use**
- major cold start: no-first-value (no rate rows on the first screen). Fix: Show cached rates on launch instead of an error screen

**Frustration and abandonment risk**
- major back to rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back to rates: slow (22.3 s to settle). Fix: Show content first and defer the slow work
- major close filters: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 35 | 17 | 0 | 0 |
| scroll rates 1 | 35 | 17 | 0 | 0 |
| scroll rates 2 | 35 | 17 | 0 | 0 |
| scroll rates back | 35 | 17 | 0 | 0 |
| open product | 35 | 17 | 0 | 0 |
| scroll product | 35 | 17 | 0 | 0 |
| expand visible fees | 35 | 17 | 0 | 0 |
| expand product facts | 35 | 17 | 0 | 0 |
| scroll product fees | 35 | 17 | 0 | 0 |
| scroll product eligibility | 35 | 17 | 0 | 0 |
| expand eligibility | 35 | 17 | 0 | 0 |
| expand constraints | 35 | 17 | 0 | 0 |
| scroll product sources | 35 | 17 | 0 | 0 |
| back to rates | 0 | 0 | 2 | 2 |
| open lenders | 0 | 0 | 0 | 0 |
| scroll lenders | 0 | 0 | 0 | 0 |
| back from lenders | 0 | 0 | 0 | 0 |
| switch to savings and see a priced account | 0 | 0 | 0 | 0 |
| switch to term deposits and see a priced offer | 0 | 0 | 0 | 0 |
| switch to home loans | 0 | 0 | 0 | 0 |
| open filters | 0 | 0 | 0 | 0 |
| close filters | 0 | 0 | 2 | 2 |
| open market | 0 | 0 | 0 | 0 |
| open rba | 0 | 0 | 0 | 0 |
| scroll rba | 0 | 0 | 0 | 0 |
| back from rba | 0 | 0 | 2 | 2 |
| scroll market | 0 | 0 | 0 | 0 |
| open saved | 0 | 0 | 0 | 0 |
| return to rates | 0 | 0 | 0 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 51 | 31 | 8 | 1 |
| open term deposits | 49 | 31 | 0 | 0 |
| verify term deposit rates | 52 | 34 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 52 | 34 | 2 | 0 |
| restore home loans | 51 | 31 | 7 | 0 |
| start search from rates | 51 | 31 | 7 | 0 |
| open savings search | 49 | 31 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 31 | 0 | 0 |
| search Macquarie | 48 | 30 | 0 | 0 |
| verify Macquarie result | 48 | 30 | 0 | 0 |
| clear query and restore results | 49 | 31 | 0 | 0 |
| return from savings search | 51 | 31 | 7 | 0 |
| start filter rollback | 51 | 31 | 7 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 51 | 31 | 7 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 51 | 31 | 7 | 0 |
| start save from rates | 51 | 31 | 7 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 26 | 11 | 1 | 0 |
| leave saved product | 51 | 31 | 7 | 0 |
| restart with a saved rate | 52 | 31 | 10 | 3 |
| verify saved rate after restart | 26 | 12 | 2 | 0 |
| open product from saved rates | 26 | 11 | 1 | 0 |
| remove saved rate | 26 | 11 | 1 | 0 |
| leave removed product | 19 | 9 | 0 | 0 |
| follow browse rates recovery | 51 | 31 | 7 | 0 |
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
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 38 | 17 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 18 | 0 | 0 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 50 | 29 | 9 | 0 |
