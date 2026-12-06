# UX review

UX review: 7 major, 217 minor across 101 screens. Weakest: Appropriateness 1.9/5, Frustration and abandonment risk 2.5/5, Design consistency 4.7/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 100.0 s, relaunch unknown, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | cold relaunch: overlap "No matching products / Refresh failed · Observed: ", 50% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | cold relaunch: contrast "No matching products", 1.7:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | about: overlap "No matching products / Refresh failed · Observed: ", 50% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | about: contrast "No matching products", 1.7:1, needs 3:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.5/5: 2 major, 93 minor.
- major | open app: slow, 54.7 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 100.0 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 1YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE >90", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "CLASSIC HOME LOAN VARIABLE >90 LVR PI, Cairns bank", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.7/5 | 3 |
| Layout | 4.8/5 | 2 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.9/5 | 3 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 1.9/5 | 124 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.5/5 | 95 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 100.0 s |
| Compare | unknown | 2.2 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 3.0 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major cold relaunch: contrast "No matching products" (1.7:1, needs 3:1). Fix: Darken the text or lighten the background
- major about: contrast "No matching products" (1.7:1, needs 3:1). Fix: Darken the text or lighten the background
- major debug log uploaded: contrast "Rates" (1.3:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Layout**
- major cold relaunch: overlap "No matching products / Refresh failed · Observed: 7 Dec 2026" (50% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major about: overlap "No matching products / Refresh failed · Observed: 7 Dec 2026" (50% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Comfort**
- major open app: slow (54.7 s to settle). Fix: Show content first and defer the slow work
- minor /trends: slow (6.3 s to settle). Fix: Show content first and defer the slow work
- minor about for debug log: slow (5.1 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (100.0 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (100.0 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major open app: slow (54.7 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (100.0 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 50 | 28 | 7 | 1 |
| scroll rates 1 | 48 | 28 | 7 | 0 |
| scroll rates 2 | 55 | 24 | 6 | 0 |
| scroll rates back | 55 | 24 | 6 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 39 | 10 | 1 | 0 |
| expand visible fees | 39 | 10 | 1 | 0 |
| expand product facts | 31 | 8 | 1 | 0 |
| scroll product fees | 23 | 10 | 1 | 0 |
| scroll product eligibility | 20 | 11 | 1 | 0 |
| expand eligibility | 20 | 11 | 1 | 0 |
| expand constraints | 24 | 10 | 1 | 0 |
| scroll product sources | 24 | 10 | 1 | 0 |
| back to rates | 55 | 24 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 55 | 24 | 6 | 0 |
| switch to savings and see a priced account | 49 | 29 | 0 | 0 |
| switch to term deposits and see a priced offer | 47 | 28 | 0 | 0 |
| switch to home loans | 58 | 27 | 9 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 58 | 27 | 9 | 0 |
| open market | 39 | 14 | 0 | 0 |
| open bank response | 42 | 16 | 0 | 0 |
| back from bank response | 39 | 14 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 27 | 11 | 0 | 0 |
| back from rba | 39 | 14 | 0 | 0 |
| scroll market | 46 | 11 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 55 | 24 | 6 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 55 | 24 | 6 | 0 |
| open term deposits | 47 | 28 | 0 | 0 |
| verify term deposit rates | 47 | 28 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 47 | 28 | 2 | 0 |
| restore home loans | 58 | 27 | 9 | 0 |
| start search from rates | 58 | 27 | 9 | 0 |
| open savings search | 49 | 29 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 29 | 0 | 0 |
| search Macquarie | 48 | 28 | 0 | 0 |
| verify Macquarie result | 48 | 28 | 0 | 0 |
| clear query and restore results | 49 | 29 | 0 | 0 |
| return from savings search | 58 | 27 | 9 | 0 |
| start filter rollback | 58 | 27 | 9 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 58 | 27 | 9 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 58 | 27 | 9 | 0 |
| start save from rates | 58 | 27 | 9 | 0 |
| open unsaved rate | 58 | 27 | 9 | 0 |
| start compare from rates | 58 | 27 | 9 | 0 |
| enter selection mode | 54 | 23 | 6 | 0 |
| select first comparison rate | 54 | 23 | 6 | 0 |
| select second comparison rate | 48 | 22 | 8 | 0 |
| open two-rate comparison | 16 | 3 | 2 | 0 |
| return from two-rate comparison | 48 | 22 | 8 | 0 |
| open savings profile | 28 | 12 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
| cold start | 34 | 16 | 0 | 0 |
| /browse | 58 | 27 | 9 | 0 |
| /watchlist | 19 | 9 | 0 | 0 |
| /market | 19 | 9 | 0 | 0 |
| /tools | 19 | 9 | 0 | 0 |
| /trends | 34 | 14 | 1 | 0 |
| /search | 34 | 14 | 0 | 0 |
| /banks | 58 | 27 | 9 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 49 | 28 | 6 | 0 |
| /catalogue | 33 | 13 | 0 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 33 | 13 | 0 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 34 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 42 | 16 | 0 | 0 |
| /settings | 30 | 9 | 0 | 0 |
| /about | 25 | 8 | 0 | 0 |
| /terms | 13 | 5 | 0 | 0 |
| /privacy | 13 | 5 | 0 | 0 |
| /third-party-notices | 16 | 5 | 0 | 0 |
| /node | 33 | 13 | 0 | 0 |
| /passthrough | 33 | 13 | 0 | 0 |
| /calculation-receipt | 19 | 8 | 0 | 0 |
| /rate-receipt | 10 | 5 | 0 | 0 |
| warm resume | 10 | 5 | 0 | 0 |
| cold relaunch | 35 | 13 | 2 | 2 |
| about | 35 | 13 | 2 | 2 |
| audit screen | 24 | 9 | 0 | 0 |
| about for debug log | 25 | 8 | 1 | 0 |
| debug log screen | 30 | 11 | 0 | 0 |
| debug log uploaded | 30 | 11 | 1 | 1 |
