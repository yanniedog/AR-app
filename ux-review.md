# UX review

UX review: 12 major, 253 minor across 115 screens. Weakest: Appropriateness 1.6/5, Frustration and abandonment risk 2.6/5, Design consistency 4.4/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 0 (4 measured captures).
First value 21.5 s, relaunch 8.1 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | restart with a saved rate: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | restart with a saved rate: contrast "Principal & interest", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | clear audit requirements: overlap "Show Private customer inputs / Removed", 34% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Show Private customer inputs / Undo", 35% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them

Frustration and abandonment risk 2.6/5: 3 major, 97 minor.
- major | open app: slow, 23.8 s to settle | Fix: Show content first and defer the slow work
- major | restart with a saved rate: slow, 12.8 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 21.5 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Save, PLUS HOME LOAN FIXED 2YR 60-80 LVR PI, Cairn", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: crowded-targets "View Cairns bank · History · Freshness · Unknown /", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.4/5 | 8 |
| Layout | 4.8/5 | 2 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.8/5 | 3 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 1.6/5 | 155 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.6/5 | 100 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 21.5 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.5 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major restart with a saved rate: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major restart with a saved rate: contrast "Principal & interest" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major cold start: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Layout**
- major clear audit requirements: overlap "Show Private customer inputs / Removed" (34% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major clear audit requirements: overlap "Show Private customer inputs / Undo" (35% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Comfort**
- major open app: slow (23.8 s to settle). Fix: Show content first and defer the slow work
- major restart with a saved rate: slow (12.8 s to settle). Fix: Show content first and defer the slow work
- minor open savings profile: slow (7.7 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (21.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (21.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor cold start: slow-relaunch (8.1 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (23.8 s to settle). Fix: Show content first and defer the slow work
- major restart with a saved rate: slow (12.8 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (21.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 8 | 1 |
| scroll rates 1 | 48 | 31 | 10 | 0 |
| scroll rates 2 | 57 | 27 | 6 | 0 |
| scroll rates back | 57 | 27 | 6 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 24 | 8 | 1 | 0 |
| expand visible fees | 24 | 8 | 1 | 0 |
| expand product facts | 33 | 8 | 1 | 0 |
| scroll product fees | 25 | 10 | 1 | 0 |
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
| return to rates | 60 | 30 | 9 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 60 | 30 | 9 | 0 |
| open term deposits | 49 | 31 | 0 | 0 |
| verify term deposit rates | 49 | 31 | 0 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 49 | 31 | 0 | 0 |
| restore home loans | 57 | 30 | 7 | 0 |
| start search from rates | 57 | 30 | 7 | 0 |
| open savings search | 49 | 31 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 31 | 0 | 0 |
| search Macquarie | 50 | 32 | 0 | 0 |
| verify Macquarie result | 50 | 32 | 0 | 0 |
| clear query and restore results | 49 | 31 | 0 | 0 |
| return from savings search | 57 | 30 | 7 | 0 |
| start filter rollback | 57 | 30 | 7 | 0 |
| open mortgage filter draft | 38 | 17 | 0 | 0 |
| select fixed in draft | 38 | 17 | 0 | 0 |
| discard unsaved filter draft | 57 | 30 | 7 | 0 |
| verify fixed was not applied | 38 | 17 | 0 | 0 |
| close verified filter draft | 57 | 30 | 7 | 0 |
| start save from rates | 57 | 30 | 7 | 0 |
| open unsaved rate | 26 | 11 | 1 | 0 |
| save a rate | 26 | 11 | 1 | 0 |
| leave saved product | 57 | 30 | 7 | 0 |
| restart with a saved rate | 52 | 31 | 10 | 3 |
| verify saved rate after restart | 26 | 12 | 2 | 0 |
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
| open savings profile | 30 | 13 | 1 | 0 |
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
| restore audit profile | 30 | 13 | 1 | 0 |
| clear audit requirements | 27 | 13 | 3 | 2 |
| leave savings profile | 50 | 28 | 8 | 0 |
| cold start | 52 | 30 | 8 | 2 |
| /browse | 52 | 30 | 6 | 0 |
| /watchlist | 52 | 30 | 6 | 0 |
| /market | 40 | 14 | 0 | 0 |
| /tools | 41 | 21 | 0 | 0 |
| /trends | 37 | 16 | 0 | 0 |
| /search | 52 | 30 | 6 | 0 |
| /banks | 52 | 30 | 6 | 0 |
| /bank-rates | 47 | 23 | 0 | 0 |
| /categories | 52 | 30 | 6 | 0 |
| /catalogue | 46 | 17 | 1 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 46 | 17 | 1 | 0 |
| /calculator | 41 | 21 | 0 | 0 |
| /projections | 39 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 0 | 0 |
| /rba | 27 | 9 | 0 | 0 |
| /rba-response | 40 | 16 | 0 | 0 |
| /settings | 31 | 11 | 0 | 0 |
| /about | 25 | 11 | 0 | 0 |
| /terms | 18 | 7 | 0 | 0 |
| /privacy | 18 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 46 | 17 | 1 | 0 |
| /passthrough | 40 | 14 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 52 | 30 | 8 | 2 |
| about | 25 | 11 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 25 | 11 | 0 | 0 |
| debug log screen | 32 | 12 | 0 | 0 |
| debug log uploaded | 32 | 12 | 1 | 1 |
