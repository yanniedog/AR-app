# UX review

UX review: 4 major, 81 minor across 79 screens. Weakest: Frustration and abandonment risk 3.5/5, Appropriateness 3.6/5, Barriers to entry and use 4.6/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 34.9 s, relaunch 8.6 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | debug log uploaded: contrast "Rates", 1.3:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 3.5/5: 3 major, 36 minor.
- major | /market: dead-end-state "No observations", empty or error state with no action | Fix: Give the empty or error state a retry or back action
- major | /tools: dead-end-state "No observations", empty or error state with no action | Fix: Give the empty or error state a retry or back action
- major | cold start: slow-first-value, 34.9 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Save, PLUS HOME LOAN FIXED 2YR 60-80 LVR PI, Cairn", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: crowded-targets "View Cairns bank · History · Freshness · Unknown /", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.9/5 | 1 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 5/5 | 0 |
| Helpfulness | 4.7/5 | 2 |
| Appropriateness | 3.6/5 | 45 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.6/5 | 4 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 3.5/5 | 39 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 34.9 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.8 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major debug log uploaded: contrast "Rates" (1.3:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Helpfulness**
- major /market: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action
- major /tools: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (34.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major /market: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action
- major /tools: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action
- major cold start: slow-first-value (34.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major /market: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action
- major /tools: dead-end-state "No observations" (empty or error state with no action). Fix: Give the empty or error state a retry or back action
- major cold start: slow-first-value (34.9 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 7 | 0 |
| scroll rates 1 | 52 | 34 | 10 | 0 |
| scroll rates 2 | 57 | 27 | 6 | 0 |
| scroll rates back | 57 | 27 | 6 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 28 | 7 | 2 | 0 |
| expand visible fees | 28 | 7 | 2 | 0 |
| expand product facts | 30 | 8 | 1 | 0 |
| scroll product fees | 20 | 11 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 20 | 11 | 1 | 0 |
| expand constraints | 26 | 10 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 57 | 27 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 57 | 27 | 6 | 0 |
| switch to savings and see a priced account | 49 | 31 | 0 | 0 |
| switch to term deposits and see a priced offer | 49 | 31 | 0 | 0 |
| switch to home loans | 57 | 30 | 7 | 0 |
| open filters | 45 | 20 | 0 | 0 |
| close filters | 57 | 30 | 7 | 0 |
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
| open mortgage filter draft | 36 | 16 | 0 | 0 |
| start save from rates | 36 | 16 | 0 | 0 |
| start compare from rates | 36 | 16 | 0 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
| cold start | 42 | 20 | 0 | 0 |
| /browse | 42 | 20 | 0 | 0 |
| /watchlist | 42 | 20 | 0 | 0 |
| /market | 33 | 12 | 1 | 1 |
| /tools | 33 | 12 | 1 | 1 |
| /trends | 34 | 14 | 0 | 0 |
| /search | 42 | 20 | 0 | 0 |
| /banks | 42 | 20 | 0 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 42 | 20 | 0 | 0 |
| /catalogue | 31 | 13 | 0 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 31 | 13 | 0 | 0 |
| /calculator | 35 | 17 | 0 | 0 |
| /projections | 47 | 22 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 34 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 35 | 13 | 0 | 0 |
| /settings | 30 | 9 | 0 | 0 |
| /about | 22 | 9 | 0 | 0 |
| /terms | 15 | 5 | 0 | 0 |
| /privacy | 15 | 5 | 0 | 0 |
| /third-party-notices | 16 | 5 | 0 | 0 |
| /node | 31 | 13 | 0 | 0 |
| /passthrough | 33 | 12 | 0 | 0 |
| /calculation-receipt | 19 | 8 | 0 | 0 |
| /rate-receipt | 10 | 5 | 0 | 0 |
| warm resume | 10 | 5 | 0 | 0 |
| cold relaunch | 42 | 20 | 0 | 0 |
| about | 42 | 20 | 0 | 0 |
| audit screen | 25 | 10 | 0 | 0 |
| about for debug log | 22 | 9 | 0 | 0 |
| debug log screen | 30 | 11 | 0 | 0 |
| debug log uploaded | 30 | 11 | 1 | 1 |
