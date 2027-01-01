# UX review

UX review: 5 major, 154 minor across 100 screens. Weakest: Appropriateness 2.9/5, Frustration and abandonment risk 3/5, Comfort 4.6/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: unmeasured (0 measured captures).
Contrast coverage incomplete: 94/100 screens measured; geometry or pixels changed 6, alignment unavailable 0, keyboard measurement gaps 0, unreadable screenshots 0 (gaps may overlap).
First value Market fact observed by 26.1 s (capture upper bound), 0 gate taps. Taps: find the best rate unknown, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
Market launch facts: cash rate observed; next decision unavailable; movements unobserved.
- major | restart with a saved rate: overlap "30-day movers / Refresh failed · Observed: 1 Jan 2", 75% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | restart with a saved rate: overlap "30-day movers / Retry", 34% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them

Frustration and abandonment risk 3/5: 3 major, 69 minor.
- major | open app: slow, 17.4 s to settle | Fix: Show content first and defer the slow work
- major | reconcile saved savings matches: spinner-no-result "screen never settled", screen kept changing until the settle timeout | Fix: Replace the spinner with a result or a retry action
- major | reconcile saved savings matches: slow, 22.3 s to settle | Fix: Show content first and defer the slow work
- minor | open Rates from Market: jargon "Variable · MoveBank · Owner Occupier P&I No Offset", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | open Rates from Market: slow, 8.2 s to settle | Fix: Show content first and defer the slow work
- minor | open product: jargon "Owner Occupier P&I No Offset Mortgage", unexpanded P&I | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 4.8/5 | 2 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.6/5 | 8 |
| Helpfulness | 4.9/5 | 1 |
| Appropriateness | 2.9/5 | 84 |
| Onboarding ease | 5/5 | 0 |
| Barriers to entry and use | 5/5 | 0 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 3/5 | 72 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | unknown | unknown |
| Compare | unknown | 3.0 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.8 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Layout**
- major restart with a saved rate: overlap "30-day movers / Refresh failed · Observed: 1 Jan 2027" (75% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major restart with a saved rate: overlap "30-day movers / Retry" (34% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Comfort**
- major open app: slow (17.4 s to settle). Fix: Show content first and defer the slow work
- major reconcile saved savings matches: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major reconcile saved savings matches: slow (22.3 s to settle). Fix: Show content first and defer the slow work

**Helpfulness**
- major reconcile saved savings matches: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action

**Appropriateness**
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort
- minor open Rates from Market: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.23% is below advertised 6.34%). Fix: Fix the displayed figure or its sort

**Frustration and abandonment risk**
- major open app: slow (17.4 s to settle). Fix: Show content first and defer the slow work
- major reconcile saved savings matches: spinner-no-result "screen never settled" (screen kept changing until the settle timeout). Fix: Replace the spinner with a result or a retry action
- major reconcile saved savings matches: slow (22.3 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 19 | 1 | 1 |
| open Rates from Market | 46 | 26 | 5 | 0 |
| open product | 27 | 10 | 2 | 0 |
| scroll product | 26 | 9 | 1 | 0 |
| scroll open fees and features | 23 | 9 | 1 | 0 |
| scroll open eligibility and constraints | 40 | 16 | 3 | 0 |
| scroll product sources | 22 | 7 | 1 | 0 |
| scroll past attributes to history | 34 | 12 | 2 | 0 |
| back to rates | 34 | 17 | 0 | 0 |
| scroll rates 1 | 50 | 32 | 7 | 0 |
| scroll rates 2 | 57 | 27 | 5 | 0 |
| scroll rates back | 57 | 27 | 5 | 0 |
| restore rates list after scrolls | 50 | 32 | 7 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 50 | 32 | 7 | 0 |
| switch to savings and see a priced account | 51 | 30 | 0 | 0 |
| open savings published catalogue from rates | 28 | 14 | 0 | 0 |
| back from savings catalogue | 51 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 51 | 30 | 0 | 0 |
| open td published catalogue from rates | 27 | 13 | 0 | 0 |
| back from td catalogue | 51 | 30 | 0 | 0 |
| switch to home loans | 49 | 27 | 4 | 0 |
| open filters | 38 | 17 | 0 | 0 |
| close filters | 49 | 27 | 4 | 0 |
| open market from rates changes | 48 | 19 | 0 | 0 |
| return to rates after changes | 49 | 27 | 4 | 0 |
| open market | 48 | 19 | 0 | 0 |
| open bank behaviour | 32 | 10 | 0 | 0 |
| compare responses to other RBA direction | 26 | 7 | 0 | 0 |
| return from bank behaviour | 48 | 19 | 0 | 0 |
| open bank response fact sheet | 43 | 14 | 0 | 0 |
| verify and dismiss native bank response share | 43 | 14 | 0 | 0 |
| return from bank response fact sheet | 48 | 19 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 11 | 0 | 0 |
| back from rba | 48 | 19 | 0 | 0 |
| collapse market movers before sharing | 37 | 14 | 0 | 0 |
| open customer benefit ranks | 37 | 14 | 0 | 0 |
| collapse customer benefit before sharing | 37 | 14 | 0 | 0 |
| verify and dismiss native Market changes share | 49 | 19 | 0 | 0 |
| scroll market | 54 | 18 | 4 | 0 |
| open saved | 36 | 15 | 0 | 0 |
| open saved bonus planner | 41 | 15 | 0 | 0 |
| inspect savings switch costs | 36 | 15 | 0 | 0 |
| collapse savings switch costs | 36 | 15 | 0 | 0 |
| return to rates | 49 | 27 | 4 | 0 |
| verify Income Plus rate history | 30 | 10 | 1 | 0 |
| start category switch | 46 | 26 | 4 | 0 |
| open term deposits | 49 | 29 | 0 | 0 |
| verify term deposit rates | 52 | 33 | 2 | 0 |
| inspect term deposit quote | 30 | 10 | 1 | 0 |
| return from term deposit quote | 52 | 33 | 2 | 0 |
| restore home loans | 46 | 26 | 4 | 0 |
| start search from rates | 46 | 26 | 4 | 0 |
| open savings search | 51 | 30 | 0 | 0 |
| inspect savings quote | 32 | 10 | 0 | 0 |
| return from savings quote | 51 | 30 | 0 | 0 |
| search Macquarie | 51 | 30 | 0 | 0 |
| verify Macquarie result | 51 | 30 | 0 | 0 |
| clear query and restore results | 51 | 30 | 0 | 0 |
| return from savings search | 49 | 27 | 4 | 0 |
| start filter rollback | 49 | 27 | 4 | 0 |
| open mortgage filter draft | 38 | 17 | 0 | 0 |
| select fixed in draft | 38 | 17 | 0 | 0 |
| discard unsaved filter draft | 49 | 27 | 4 | 0 |
| verify fixed was not applied | 38 | 17 | 0 | 0 |
| close verified filter draft | 49 | 27 | 4 | 0 |
| start save from rates | 49 | 27 | 4 | 0 |
| open unsaved rate | 27 | 11 | 1 | 0 |
| save a rate | 4 | 2 | 1 | 0 |
| keep alerts off | 27 | 11 | 1 | 0 |
| leave saved product | 49 | 27 | 4 | 0 |
| restart with a saved rate | 40 | 14 | 3 | 2 |
| verify saved rate after restart | 30 | 14 | 2 | 0 |
| dismiss update before saved product | 30 | 14 | 2 | 0 |
| open product from saved rates | 27 | 10 | 2 | 0 |
| remove saved rate | 27 | 10 | 2 | 0 |
| leave removed product | 36 | 15 | 0 | 0 |
| follow browse rates recovery | 46 | 26 | 4 | 0 |
| start compare from rates | 46 | 26 | 4 | 0 |
| enter selection mode | 40 | 20 | 4 | 0 |
| select first comparison rate | 40 | 20 | 4 | 0 |
| select second comparison rate | 38 | 20 | 5 | 0 |
| open two-rate comparison | 38 | 4 | 2 | 0 |
| return from two-rate comparison | 38 | 20 | 4 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 1 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 1 | 0 |
| save four savings features | 30 | 13 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 30 | 13 | 0 | 0 |
| reconcile saved savings matches | 40 | 18 | 2 | 2 |
| restore audit profile | 30 | 13 | 0 | 0 |
| clear audit requirements | 24 | 11 | 0 | 0 |
| leave savings profile | 51 | 30 | 0 | 0 |
| restore home loans rates | 40 | 20 | 4 | 0 |
