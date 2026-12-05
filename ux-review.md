# UX review

UX review: 1 major, 215 minor across 107 screens. Weakest: Appropriateness 1.9/5, Frustration and abandonment risk 3/5, Onboarding ease 4.9/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 33.4 s, relaunch unknown, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.

Frustration and abandonment risk 3/5: 1 major, 83 minor.
- major | cold start: slow-first-value, 33.4 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 80-90 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "MoveBank · Owner Occupier P&I With Offset Mortgage", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "View MoveBank · History · Freshness · Unknown / Ow", 4 dp apart | Fix: Add at least 8 dp between adjacent controls
- minor | scroll rates back: jargon "MoveBank · Owner Occupier P&I With Offset Mortgage", unexpanded P&I | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 0 |
| Layout | 5/5 | 0 |
| Ease of use | 5/5 | 0 |
| Comfort | 5/5 | 2 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 1.9/5 | 132 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 3/5 | 84 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 33.4 s |
| Compare | unknown | 4.4 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.8 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Comfort**
- minor restart with a saved rate: slow (7.2 s to settle). Fix: Show content first and defer the slow work
- minor /trends: slow (5.2 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (33.4 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (33.4 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major cold start: slow-first-value (33.4 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label
- minor open app: jargon "MoveBank · Owner Occupier P&I No Offset Mortgage" (unexpanded P&I). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 7 | 0 |
| scroll rates 1 | 49 | 31 | 7 | 0 |
| scroll rates 2 | 51 | 33 | 9 | 0 |
| scroll rates back | 51 | 33 | 9 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 26 | 8 | 2 | 0 |
| expand visible fees | 26 | 8 | 2 | 0 |
| expand product facts | 29 | 8 | 1 | 0 |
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
| scroll market | 40 | 10 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 57 | 27 | 6 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 57 | 27 | 6 | 0 |
| open term deposits | 49 | 31 | 0 | 0 |
| verify term deposit rates | 48 | 31 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 48 | 31 | 2 | 0 |
| restore home loans | 57 | 30 | 7 | 0 |
| start search from rates | 57 | 30 | 7 | 0 |
| open savings search | 49 | 31 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 31 | 0 | 0 |
| search Macquarie | 50 | 32 | 0 | 0 |
| verify Macquarie result | 50 | 32 | 0 | 0 |
| clear query and restore results | 49 | 31 | 0 | 0 |
| return from savings search | 57 | 27 | 6 | 0 |
| start filter rollback | 57 | 27 | 6 | 0 |
| open mortgage filter draft | 38 | 17 | 0 | 0 |
| select fixed in draft | 38 | 17 | 0 | 0 |
| discard unsaved filter draft | 57 | 27 | 6 | 0 |
| verify fixed was not applied | 38 | 17 | 0 | 0 |
| close verified filter draft | 57 | 27 | 6 | 0 |
| start save from rates | 57 | 27 | 6 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 26 | 11 | 1 | 0 |
| leave saved product | 57 | 27 | 6 | 0 |
| restart with a saved rate | 52 | 31 | 8 | 0 |
| verify saved rate after restart | 26 | 12 | 1 | 0 |
| open product from saved rates | 26 | 11 | 1 | 0 |
| remove saved rate | 26 | 11 | 1 | 0 |
| leave removed product | 19 | 9 | 0 | 0 |
| follow browse rates recovery | 52 | 31 | 7 | 0 |
| start compare from rates | 52 | 31 | 7 | 0 |
| enter selection mode | 42 | 21 | 7 | 0 |
| select first comparison rate | 42 | 21 | 7 | 0 |
| select second comparison rate | 42 | 21 | 7 | 0 |
| open two-rate comparison | 20 | 3 | 1 | 0 |
| return from two-rate comparison | 42 | 21 | 7 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| restore audit profile | 19 | 10 | 0 | 0 |
| clear audit requirements | 19 | 10 | 0 | 0 |
| cold start | 32 | 16 | 0 | 0 |
| /browse | 52 | 31 | 7 | 0 |
| /watchlist | 19 | 9 | 0 | 0 |
| /market | 19 | 9 | 0 | 0 |
| /tools | 19 | 9 | 0 | 0 |
| /trends | 34 | 14 | 1 | 0 |
| /search | 34 | 14 | 0 | 0 |
| /banks | 52 | 31 | 7 | 0 |
| /bank-rates | 44 | 21 | 0 | 0 |
| /categories | 52 | 31 | 7 | 0 |
| /catalogue | 31 | 13 | 0 | 0 |
| /compare | 6 | 3 | 0 | 0 |
| /matches | 31 | 13 | 0 | 0 |
| /calculator | 41 | 20 | 0 | 0 |
| /projections | 40 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 34 | 14 | 0 | 0 |
| /rba | 24 | 7 | 0 | 0 |
| /rba-response | 43 | 15 | 0 | 0 |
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
| cold relaunch | 32 | 16 | 0 | 0 |
| about | 22 | 9 | 0 | 0 |
| audit screen | 25 | 10 | 0 | 0 |
| about for debug log | 22 | 9 | 0 | 0 |
| debug log screen | 30 | 11 | 0 | 0 |
| debug log uploaded | 30 | 11 | 0 | 0 |
