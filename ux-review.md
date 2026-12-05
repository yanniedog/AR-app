# UX review

UX review: 10 major, 217 minor across 82 screens. Weakest: Frustration and abandonment risk 1.2/5, Appropriateness 1.3/5, Comfort 4.1/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (5 measured captures).
First value 39.0 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | restart with a saved rate: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | restart with a saved rate: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 1.2/5: 8 major, 93 minor.
- major | back from bank response: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back from bank response: slow, 22.4 s to settle | Fix: Show content first and defer the slow work
- major | back from rba: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | back from rba: slow, 22.4 s to settle | Fix: Show content first and defer the slow work
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | restart with a saved rate: slow, 14.4 s to settle | Fix: Show content first and defer the slow work

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.7/5 | 3 |
| Layout | 5/5 | 0 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.1/5 | 8 |
| Helpfulness | 4.8/5 | 2 |
| Appropriateness | 1.3/5 | 123 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 1.2/5 | 101 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 39.0 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major restart with a saved rate: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major restart with a saved rate: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- minor restore audit profile: contrast "Install" (4.4:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from bank response: slow (22.4 s to settle). Fix: Show content first and defer the slow work
- major back from rba: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Helpfulness**
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from rba: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (39.0 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (39.0 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major back from bank response: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major back from bank response: slow (22.4 s to settle). Fix: Show content first and defer the slow work
- major back from rba: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 7 | 0 |
| scroll rates 1 | 49 | 31 | 9 | 0 |
| scroll rates 2 | 48 | 30 | 10 | 0 |
| scroll rates back | 48 | 30 | 10 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 29 | 8 | 1 | 0 |
| scroll product fees | 25 | 10 | 1 | 0 |
| scroll product eligibility | 22 | 12 | 1 | 0 |
| expand eligibility | 28 | 10 | 1 | 0 |
| expand constraints | 26 | 10 | 2 | 0 |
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
| verify Income Plus rate history | 28 | 12 | 3 | 1 |
| start category switch | 47 | 26 | 8 | 0 |
| open term deposits | 49 | 30 | 0 | 0 |
| verify term deposit rates | 48 | 30 | 2 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 48 | 30 | 2 | 0 |
| restore home loans | 47 | 26 | 8 | 0 |
| start search from rates | 47 | 26 | 8 | 0 |
| open savings search | 49 | 30 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| return from savings quote | 49 | 30 | 0 | 0 |
| search Macquarie | 48 | 29 | 0 | 0 |
| verify Macquarie result | 48 | 29 | 0 | 0 |
| clear query and restore results | 49 | 30 | 0 | 0 |
| return from savings search | 47 | 26 | 8 | 0 |
| start filter rollback | 47 | 26 | 8 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 47 | 26 | 8 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 47 | 26 | 8 | 0 |
| start save from rates | 47 | 26 | 8 | 0 |
| open unsaved rate | 28 | 12 | 1 | 0 |
| save a rate | 28 | 12 | 1 | 0 |
| leave saved product | 47 | 26 | 8 | 0 |
| restart with a saved rate | 52 | 30 | 9 | 3 |
| verify saved rate after restart | 30 | 14 | 2 | 0 |
| open product from saved rates | 28 | 12 | 1 | 0 |
| remove saved rate | 28 | 12 | 1 | 0 |
| leave removed product | 23 | 11 | 0 | 0 |
| follow browse rates recovery | 51 | 30 | 6 | 0 |
| start compare from rates | 51 | 30 | 6 | 0 |
| enter selection mode | 43 | 22 | 6 | 0 |
| select first comparison rate | 43 | 22 | 6 | 0 |
| select second comparison rate | 43 | 22 | 6 | 0 |
| open two-rate comparison | 22 | 5 | 1 | 0 |
| return from two-rate comparison | 43 | 22 | 6 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 31 | 14 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 31 | 14 | 0 | 0 |
| reconcile saved savings matches | 40 | 18 | 0 | 0 |
| narrow saved accounts to an empty search | 41 | 19 | 0 | 0 |
| restore audit profile | 31 | 14 | 1 | 0 |
| clear audit requirements | 25 | 12 | 0 | 0 |
| leave savings profile | 43 | 22 | 7 | 1 |
