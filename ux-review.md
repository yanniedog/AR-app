# UX review

UX review: 6 major, 211 minor across 80 screens. Weakest: Appropriateness 0.9/5, Frustration and abandonment risk 2.3/5, Design consistency 4.8/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 47.6 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | restart with a saved rate: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | restart with a saved rate: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | clear audit requirements: overlap "Show Private customer inputs / Removed", 34% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Show Private customer inputs / Undo", 35% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them

Frustration and abandonment risk 2.3/5: 2 major, 80 minor.
- major | restart with a saved rate: slow, 15.1 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 47.6 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Fixed · Cairns · PLUS HOME LOAN FIXED 1YR 60-80 LV", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Save, Virgin Money Lite Home Loan, Virgin Money, C", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "View Virgin Money · History · Freshness · Unknown ", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.8/5 | 2 |
| Layout | 4.8/5 | 2 |
| Ease of use | 5/5 | 0 |
| Comfort | 4.9/5 | 1 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 0.9/5 | 131 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.3/5 | 82 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 47.6 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major restart with a saved rate: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major restart with a saved rate: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Layout**
- major clear audit requirements: overlap "Show Private customer inputs / Removed" (34% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major clear audit requirements: overlap "Show Private customer inputs / Undo" (35% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Comfort**
- major restart with a saved rate: slow (15.1 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (47.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (47.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major restart with a saved rate: slow (15.1 s to settle). Fix: Show content first and defer the slow work
- major cold start: slow-first-value (47.6 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 31 | 7 | 0 |
| scroll rates 1 | 49 | 31 | 7 | 0 |
| scroll rates 2 | 47 | 28 | 10 | 0 |
| scroll rates back | 47 | 28 | 10 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 22 | 8 | 1 | 0 |
| expand visible fees | 22 | 8 | 1 | 0 |
| expand product facts | 30 | 8 | 1 | 0 |
| scroll product fees | 21 | 12 | 1 | 0 |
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
| open filters | 40 | 18 | 0 | 0 |
| close filters | 57 | 30 | 7 | 0 |
| open market | 42 | 13 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 42 | 13 | 0 | 0 |
| scroll market | 30 | 9 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 57 | 30 | 7 | 0 |
| verify Income Plus rate history | 26 | 11 | 0 | 0 |
| start category switch | 57 | 30 | 7 | 0 |
| open term deposits | 49 | 31 | 0 | 0 |
| verify term deposit rates | 52 | 34 | 2 | 0 |
| inspect term deposit quote | 26 | 11 | 0 | 0 |
| return from term deposit quote | 52 | 34 | 2 | 0 |
| restore home loans | 57 | 30 | 7 | 0 |
| start search from rates | 57 | 30 | 7 | 0 |
| open savings search | 49 | 31 | 0 | 0 |
| inspect savings quote | 26 | 11 | 0 | 0 |
| return from savings quote | 49 | 31 | 0 | 0 |
| search Macquarie | 48 | 30 | 0 | 0 |
| verify Macquarie result | 48 | 30 | 0 | 0 |
| clear query and restore results | 49 | 31 | 0 | 0 |
| return from savings search | 57 | 30 | 7 | 0 |
| start filter rollback | 57 | 30 | 7 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 57 | 30 | 7 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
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
| clear audit requirements | 28 | 13 | 3 | 2 |
| leave savings profile | 50 | 29 | 9 | 0 |
