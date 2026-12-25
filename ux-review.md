# UX review

UX review: 16 major, 99 minor across 55 screens. Weakest: Frustration and abandonment risk 0/5, Comfort 2.1/5, Appropriateness 2.9/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
Contrast coverage incomplete: 52/55 screens measured; geometry or pixels changed 3, alignment unavailable 0, keyboard measurement gaps 0, unreadable screenshots 0 (gaps may overlap).
First value Market fact observed by 35.3 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare 1, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements unobserved.

Frustration and abandonment risk 0/5: 16 major, 51 minor.
- major | open app: slow, 26.8 s to settle | Fix: Show content first and defer the slow work
- major | open Rates from Market: slow, 23.3 s to settle | Fix: Show content first and defer the slow work
- major | start category switch: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | start category switch: slow, 22.2 s to settle | Fix: Show content first and defer the slow work
- major | start search from rates: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | start search from rates: slow, 22.4 s to settle | Fix: Show content first and defer the slow work

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.8/5 | 4 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 2.1/5 | 16 |
| Helpfulness | 3.7/5 | 7 |
| Appropriateness | 2.9/5 | 47 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 0/5 | 67 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | 1 | 2.3 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 3.7 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- minor start save from rates: truncated-text "96.0%…" (ends in an ellipsis). Fix: Let the label wrap or shorten the value
- minor start compare from rates: truncated-text "99.0%…" (ends in an ellipsis). Fix: Let the label wrap or shorten the value
- minor open savings profile: truncated-text "99.0%…" (ends in an ellipsis). Fix: Let the label wrap or shorten the value

**Comfort**
- major open app: slow (26.8 s to settle). Fix: Show content first and defer the slow work
- major open Rates from Market: slow (23.3 s to settle). Fix: Show content first and defer the slow work
- major start category switch: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Helpfulness**
- major start category switch: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major start search from rates: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major start filter rollback: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open Rates from Market: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.79%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (26.8 s to settle). Fix: Show content first and defer the slow work
- major open Rates from Market: slow (23.3 s to settle). Fix: Show content first and defer the slow work
- major start category switch: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 19 | 1 | 1 |
| open Rates from Market | 46 | 26 | 6 | 1 |
| open product | 27 | 10 | 1 | 0 |
| scroll product | 26 | 10 | 1 | 0 |
| scroll open fees and features | 22 | 8 | 1 | 0 |
| scroll open eligibility and constraints | 27 | 9 | 1 | 0 |
| scroll product sources | 22 | 10 | 1 | 0 |
| scroll past attributes to history | 23 | 10 | 1 | 0 |
| back to rates | 34 | 17 | 0 | 0 |
| scroll rates 1 | 50 | 32 | 10 | 0 |
| scroll rates 2 | 46 | 29 | 9 | 0 |
| scroll rates back | 46 | 29 | 9 | 0 |
| restore rates list after scrolls | 49 | 27 | 5 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 49 | 27 | 5 | 0 |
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
| scroll market | 48 | 18 | 4 | 0 |
| open saved | 36 | 15 | 0 | 0 |
| open saved bonus planner | 41 | 15 | 0 | 0 |
| inspect savings switch costs | 36 | 15 | 0 | 0 |
| collapse savings switch costs | 36 | 15 | 0 | 0 |
| return to rates | 49 | 27 | 5 | 0 |
| verify Income Plus rate history | 30 | 10 | 1 | 0 |
| start category switch | 45 | 23 | 6 | 2 |
| start search from rates | 45 | 23 | 6 | 2 |
| start filter rollback | 45 | 23 | 6 | 2 |
| start save from rates | 45 | 23 | 7 | 2 |
| start compare from rates | 45 | 23 | 7 | 2 |
| open savings profile | 29 | 11 | 3 | 2 |
| restore audit profile | 29 | 11 | 3 | 2 |
