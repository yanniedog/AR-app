# UX review

UX review: 8 major, 222 minor across 115 screens. Weakest: Frustration and abandonment risk 2.3/5, Appropriateness 2.5/5, Comfort 4.7/5.
Product details: duplicate source records removed across audited payload: 135; confirmed extra rows visible in captured disclosures: 0 (2 measured captures).
First value 64.3 s, relaunch 9.4 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | restart with a saved rate: contrast "Updating", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | restart with a saved rate: contrast "Edit", 1.2:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | clear audit requirements: overlap "Show Private customer inputs / Removed", 34% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Show Private customer inputs / Undo", 35% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them

Frustration and abandonment risk 2.3/5: 4 major, 108 minor.
- major | open app: slow, 53.1 s to settle | Fix: Show content first and defer the slow work
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | restart with a saved rate: slow, 14.4 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 64.3 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Save, PLUS HOME LOAN FIXED 2YR 60-80 LVR PI, Cairn", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.8/5 | 3 |
| Layout | 4.8/5 | 2 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.7/5 | 3 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 2.5/5 | 113 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.3/5 | 112 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 64.3 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.6 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major restart with a saved rate: contrast "Updating" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major restart with a saved rate: contrast "Edit" (1.2:1, needs 4.5:1). Fix: Darken the text or lighten the background
- minor restore audit profile: contrast "Install" (4.4:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Layout**
- major clear audit requirements: overlap "Show Private customer inputs / Removed" (34% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major clear audit requirements: overlap "Show Private customer inputs / Undo" (35% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (53.1 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major restart with a saved rate: slow (14.4 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (64.3 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (64.3 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor cold start: slow-relaunch (9.4 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (53.1 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major restart with a saved rate: slow (14.4 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 30 | 7 | 1 |
| scroll rates 1 | 48 | 30 | 9 | 0 |
| scroll rates 2 | 57 | 26 | 6 | 0 |
| scroll rates back | 57 | 26 | 6 | 0 |
| open product | 28 | 12 | 1 | 0 |
| scroll product | 31 | 10 | 0 | 0 |
| expand visible fees | 35 | 10 | 0 | 0 |
| expand product facts | 33 | 10 | 0 | 0 |
| scroll product fees | 24 | 13 | 0 | 0 |
| scroll product eligibility | 22 | 12 | 0 | 0 |
| expand eligibility | 22 | 12 | 0 | 0 |
| expand constraints | 22 | 12 | 0 | 0 |
| scroll product sources | 22 | 12 | 0 | 0 |
| back to rates | 57 | 26 | 6 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 57 | 26 | 6 | 0 |
| switch to savings and see a priced account | 49 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 49 | 30 | 0 | 0 |
| switch to home loans | 60 | 29 | 7 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 60 | 29 | 7 | 0 |
| open market | 40 | 14 | 0 | 0 |
| open rba | 27 | 9 | 0 | 0 |
| scroll rba | 29 | 12 | 0 | 0 |
| back from rba | 40 | 14 | 0 | 0 |
| scroll market | 29 | 11 | 0 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| return to rates | 57 | 26 | 6 | 0 |
| verify Income Plus rate history | 28 | 12 | 2 | 1 |
| start category switch | 57 | 26 | 6 | 0 |
| open term deposits | 49 | 30 | 0 | 0 |
| verify term deposit rates | 51 | 32 | 1 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 51 | 32 | 1 | 0 |
| restore home loans | 60 | 29 | 7 | 0 |
| start search from rates | 60 | 29 | 7 | 0 |
| open savings search | 49 | 30 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| return from savings quote | 49 | 30 | 0 | 0 |
| search Macquarie | 48 | 29 | 0 | 0 |
| verify Macquarie result | 48 | 29 | 0 | 0 |
| clear query and restore results | 49 | 30 | 0 | 0 |
| return from savings search | 60 | 29 | 7 | 0 |
| start filter rollback | 60 | 29 | 7 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 60 | 29 | 7 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 60 | 29 | 7 | 0 |
| start save from rates | 60 | 29 | 7 | 0 |
| open unsaved rate | 28 | 12 | 1 | 0 |
| save a rate | 28 | 12 | 1 | 0 |
| leave saved product | 60 | 29 | 7 | 0 |
| restart with a saved rate | 52 | 30 | 9 | 3 |
| verify saved rate after restart | 30 | 14 | 1 | 0 |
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
| clear audit requirements | 28 | 13 | 2 | 2 |
| leave savings profile | 50 | 28 | 8 | 0 |
| cold start | 52 | 30 | 6 | 0 |
| /browse | 51 | 30 | 6 | 0 |
| /watchlist | 23 | 11 | 0 | 0 |
| /market | 23 | 11 | 0 | 0 |
| /tools | 41 | 21 | 0 | 0 |
| /trends | 37 | 16 | 0 | 0 |
| /search | 51 | 30 | 6 | 0 |
| /banks | 51 | 30 | 6 | 0 |
| /bank-rates | 47 | 23 | 0 | 0 |
| /categories | 51 | 30 | 6 | 0 |
| /catalogue | 46 | 18 | 1 | 0 |
| /compare | 10 | 5 | 0 | 0 |
| /matches | 46 | 18 | 1 | 0 |
| /calculator | 41 | 21 | 0 | 0 |
| /projections | 39 | 18 | 0 | 0 |
| /profile | 30 | 13 | 0 | 0 |
| /research | 37 | 16 | 0 | 0 |
| /rba | 27 | 9 | 0 | 0 |
| /rba-response | 40 | 16 | 0 | 0 |
| /settings | 31 | 10 | 0 | 0 |
| /about | 25 | 11 | 0 | 0 |
| /terms | 18 | 7 | 0 | 0 |
| /privacy | 18 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 46 | 18 | 1 | 0 |
| /passthrough | 40 | 14 | 0 | 0 |
| /calculation-receipt | 23 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 52 | 30 | 6 | 0 |
| about | 25 | 11 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 25 | 11 | 0 | 0 |
| debug log screen | 33 | 12 | 0 | 0 |
| debug log uploaded | 33 | 12 | 0 | 0 |
