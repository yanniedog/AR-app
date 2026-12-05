# UX review

UX review: 9 major, 209 minor across 115 screens. Weakest: Frustration and abandonment risk 2.3/5, Appropriateness 2.7/5, Design consistency 4.6/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (3 measured captures).
First value 116.3 s, relaunch 16.5 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | /search: contrast "Comparison rate · 7,805 rates · 87 banks · Spread:", 1.1:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | /search: contrast "Browse these products", 1.1:1, needs 4.5:1 | Fix: Darken the text or lighten the background
- major | /search: contrast "Trends", 1.1:1, needs 3:1 | Fix: Darken the text or lighten the background
- major | debug log uploaded: contrast "Rates", 1.3:1, needs 4.5:1 | Fix: Darken the text or lighten the background

Frustration and abandonment risk 2.3/5: 5 major, 103 minor.
- major | open app: slow, 104.9 s to settle | Fix: Show content first and defer the slow work
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | restart with a saved rate: slow, 21.9 s to settle | Fix: Show content first and defer the slow work
- major | cold start: slow-first-value, 116.3 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- major | cold start: slow-relaunch, 16.5 s from relaunch to rates showing | Fix: Draw the cached rates first, then refresh in the background
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 4.6/5 | 5 |
| Layout | 5/5 | 0 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.7/5 | 5 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 2.7/5 | 105 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.8/5 | 2 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2.3/5 | 108 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 116.3 s |
| Compare | unknown | unknown |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.8 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- major /search: contrast "Comparison rate · 7,805 rates · 87 banks · Spread: 133 bps" (1.1:1, needs 3:1). Fix: Darken the text or lighten the background
- major /search: contrast "Browse these products" (1.1:1, needs 4.5:1). Fix: Darken the text or lighten the background
- major /search: contrast "Trends" (1.1:1, needs 3:1). Fix: Darken the text or lighten the background

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major open app: slow (104.9 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major restart with a saved rate: slow (21.9 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (116.3 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (116.3 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- major cold start: slow-relaunch (16.5 s from relaunch to rates showing). Fix: Draw the cached rates first, then refresh in the background

**Frustration and abandonment risk**
- major open app: slow (104.9 s to settle). Fix: Show content first and defer the slow work
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major restart with a saved rate: slow (21.9 s to settle). Fix: Show content first and defer the slow work

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 52 | 30 | 7 | 1 |
| scroll rates 1 | 49 | 30 | 9 | 0 |
| scroll rates 2 | 57 | 26 | 6 | 0 |
| scroll rates back | 57 | 26 | 6 | 0 |
| open product | 28 | 12 | 1 | 0 |
| scroll product | 40 | 11 | 1 | 0 |
| expand visible fees | 40 | 11 | 1 | 0 |
| expand product facts | 30 | 14 | 1 | 0 |
| scroll product fees | 29 | 11 | 0 | 0 |
| scroll product eligibility | 24 | 13 | 0 | 0 |
| expand eligibility | 28 | 12 | 0 | 0 |
| expand constraints | 32 | 11 | 0 | 0 |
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
| scroll rba | 22 | 9 | 0 | 0 |
| back from rba | 40 | 14 | 0 | 0 |
| scroll market | 38 | 11 | 0 | 0 |
| open saved | 23 | 11 | 0 | 0 |
| return to rates | 57 | 26 | 4 | 0 |
| verify Income Plus rate history | 28 | 12 | 2 | 1 |
| start category switch | 57 | 26 | 4 | 0 |
| open term deposits | 49 | 30 | 0 | 0 |
| verify term deposit rates | 49 | 30 | 0 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 49 | 30 | 0 | 0 |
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
| restart with a saved rate | 52 | 30 | 7 | 1 |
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
| narrow saved accounts to an empty search | 41 | 19 | 1 | 0 |
| restore audit profile | 31 | 14 | 1 | 0 |
| clear audit requirements | 25 | 12 | 0 | 0 |
| leave savings profile | 50 | 28 | 8 | 0 |
| cold start | 45 | 24 | 4 | 0 |
| /browse | 48 | 27 | 5 | 0 |
| /watchlist | 24 | 11 | 0 | 0 |
| /market | 24 | 11 | 0 | 0 |
| /tools | 35 | 17 | 1 | 0 |
| /trends | 30 | 12 | 0 | 0 |
| /search | 30 | 12 | 3 | 3 |
| /banks | 48 | 27 | 5 | 0 |
| /bank-rates | 43 | 20 | 0 | 0 |
| /categories | 48 | 27 | 5 | 0 |
| /catalogue | 41 | 16 | 1 | 0 |
| /compare | 11 | 5 | 0 | 0 |
| /matches | 41 | 16 | 1 | 0 |
| /calculator | 35 | 17 | 0 | 0 |
| /projections | 37 | 17 | 0 | 0 |
| /profile | 28 | 12 | 0 | 0 |
| /research | 30 | 12 | 0 | 0 |
| /rba | 26 | 8 | 0 | 0 |
| /rba-response | 36 | 14 | 0 | 0 |
| /settings | 28 | 8 | 0 | 0 |
| /about | 24 | 10 | 0 | 0 |
| /terms | 18 | 7 | 0 | 0 |
| /privacy | 18 | 7 | 0 | 0 |
| /third-party-notices | 20 | 7 | 0 | 0 |
| /node | 41 | 16 | 1 | 0 |
| /passthrough | 37 | 14 | 0 | 0 |
| /calculation-receipt | 24 | 10 | 0 | 0 |
| /rate-receipt | 14 | 7 | 0 | 0 |
| warm resume | 14 | 7 | 0 | 0 |
| cold relaunch | 52 | 30 | 6 | 0 |
| about | 25 | 11 | 0 | 0 |
| audit screen | 27 | 11 | 0 | 0 |
| about for debug log | 25 | 11 | 0 | 0 |
| debug log screen | 33 | 12 | 0 | 0 |
| debug log uploaded | 32 | 12 | 1 | 1 |
