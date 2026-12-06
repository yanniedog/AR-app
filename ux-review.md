# UX review

UX review: 6 major, 183 minor across 74 screens. Weakest: Appropriateness 1.6/5, Frustration and abandonment risk 2/5, Layout 4.5/5.
Product details: duplicate source records removed across audited payload: unmeasured; confirmed extra rows visible in captured disclosures: 0 (4 measured captures).
First value 38.5 s, 0 gate taps. Taps: find the best rate 0, compare unknown, open a lender unknown, open a product 1, save a rate unknown.
- major | clear audit requirements: overlap "Show Private customer inputs / Removed", 65% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Show Private customer inputs / Undo", 64% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Show Private customer inputs / Undo", 83% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them
- major | clear audit requirements: overlap "Private customer inputs / Removed", 28% of the smaller box overlaps | Fix: Stop the elements sharing space; wrap or stack them

Frustration and abandonment risk 2/5: 2 major, 82 minor.
- major | verify Income Plus rate history: tap-target "Share", 5x48 dp, minimum 48 | Fix: Pad the control to 48 dp or add hitSlop
- major | cold start: slow-first-value, 38.5 s from launch to rates showing | Fix: Show cached rates on launch before the refresh
- minor | open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 1: jargon "Variable · MoveBank · Owner Occupier P&I No Offset", unexpanded P&I | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: jargon "Save, PLUS HOME LOAN VARIABLE 60-80 LVR PI, Cairns", unexpanded LVR | Fix: Replace the abbreviation with a plain label
- minor | scroll rates 2: crowded-targets "View Cairns bank · History · Freshness · Unknown /", 4 dp apart | Fix: Add at least 8 dp between adjacent controls

| dimension | score | findings |
| --- | --- | --- |
| Design consistency | 5/5 | 1 |
| Layout | 4.5/5 | 4 |
| Ease of use | 4.9/5 | 1 |
| Comfort | 4.8/5 | 2 |
| Helpfulness | 5/5 | 0 |
| Appropriateness | 1.6/5 | 100 |
| Onboarding ease | 4.9/5 | 1 |
| Barriers to entry and use | 4.9/5 | 1 |
| Engagement hooks | 5/5 | 0 |
| Frustration and abandonment risk | 2/5 | 84 |

## Task cost

| task | taps from first screen | seconds |
| --- | --- | --- |
| Find the best rate | 0 | 38.5 s |
| Compare | unknown | 3.3 s |
| Open a lender | unknown | unknown |
| Open a product | 1 | 2.5 s |
| Save a rate | unknown | unknown |

## Top findings per dimension

**Design consistency**
- minor restore audit profile: contrast "Install" (4.4:1, needs 4.5:1). Fix: Darken the text or lighten the background

**Layout**
- major clear audit requirements: overlap "Show Private customer inputs / Removed" (65% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major clear audit requirements: overlap "Show Private customer inputs / Undo" (64% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them
- major clear audit requirements: overlap "Show Private customer inputs / Undo" (83% of the smaller box overlaps). Fix: Stop the elements sharing space; wrap or stack them

**Ease of use**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop

**Comfort**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- minor verify Income Plus rate history: slow (9.8 s to settle). Fix: Show content first and defer the slow work

**Appropriateness**
- minor open app: accuracy "CLASSIC HOME LOAN VARIABLE 60-80 LVR PI, Cairns bank" (comparison 6% is below advertised 6.54%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.15% is below advertised 6.29%). Fix: Fix the displayed figure or its sort
- minor open app: accuracy "Owner Occupier P&I No Offset Mortgage, MoveBank" (comparison 6.19% is below advertised 6.49%). Fix: Fix the displayed figure or its sort

**Onboarding ease**
- major cold start: slow-first-value (38.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Barriers to entry and use**
- major cold start: slow-first-value (38.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh

**Frustration and abandonment risk**
- major verify Income Plus rate history: tap-target "Share" (5x48 dp, minimum 48). Fix: Pad the control to 48 dp or add hitSlop
- major cold start: slow-first-value (38.5 s from launch to rates showing). Fix: Show cached rates on launch before the refresh
- minor open app: jargon "Variable · Cairns · CLASSIC HOME LOAN VARIABLE 60-80 LVR PI" (unexpanded LVR). Fix: Replace the abbreviation with a plain label

## Screens

| screen | elements | tappable | findings | major |
| --- | --- | --- | --- | --- |
| open app | 48 | 28 | 6 | 0 |
| scroll rates 1 | 48 | 30 | 7 | 0 |
| scroll rates 2 | 48 | 31 | 9 | 0 |
| scroll rates back | 48 | 31 | 9 | 0 |
| open product | 26 | 11 | 1 | 0 |
| scroll product | 26 | 8 | 2 | 0 |
| expand visible fees | 26 | 8 | 2 | 0 |
| expand product facts | 29 | 8 | 1 | 0 |
| scroll product fees | 20 | 11 | 1 | 0 |
| scroll product eligibility | 22 | 12 | 1 | 0 |
| expand eligibility | 28 | 10 | 1 | 0 |
| expand constraints | 34 | 9 | 2 | 0 |
| scroll product sources | 24 | 10 | 2 | 0 |
| back to rates | 56 | 27 | 8 | 0 |
| open lenders | 35 | 18 | 0 | 0 |
| scroll lenders | 35 | 18 | 0 | 0 |
| back from lenders | 56 | 27 | 8 | 0 |
| switch to savings and see a priced account | 48 | 30 | 0 | 0 |
| switch to term deposits and see a priced offer | 48 | 30 | 0 | 0 |
| switch to home loans | 60 | 30 | 9 | 0 |
| open filters | 40 | 18 | 0 | 0 |
| close filters | 60 | 30 | 9 | 0 |
| open market | 39 | 14 | 0 | 0 |
| open bank response | 43 | 15 | 0 | 0 |
| back from bank response | 39 | 14 | 0 | 0 |
| open rba | 24 | 7 | 0 | 0 |
| scroll rba | 25 | 10 | 0 | 0 |
| back from rba | 39 | 14 | 0 | 0 |
| scroll market | 46 | 11 | 0 | 0 |
| open saved | 19 | 9 | 0 | 0 |
| return to rates | 56 | 27 | 8 | 0 |
| verify Income Plus rate history | 28 | 12 | 3 | 1 |
| start category switch | 48 | 27 | 6 | 0 |
| open term deposits | 45 | 27 | 0 | 0 |
| verify term deposit rates | 47 | 29 | 1 | 0 |
| inspect term deposit quote | 28 | 12 | 0 | 0 |
| return from term deposit quote | 47 | 29 | 1 | 0 |
| restore home loans | 48 | 27 | 6 | 0 |
| start search from rates | 48 | 27 | 6 | 0 |
| open savings search | 45 | 27 | 0 | 0 |
| inspect savings quote | 28 | 12 | 0 | 0 |
| return from savings quote | 45 | 27 | 0 | 0 |
| search Macquarie | 47 | 28 | 0 | 0 |
| verify Macquarie result | 47 | 28 | 0 | 0 |
| clear query and restore results | 45 | 27 | 0 | 0 |
| return from savings search | 48 | 27 | 6 | 0 |
| start filter rollback | 48 | 27 | 6 | 0 |
| open mortgage filter draft | 37 | 18 | 0 | 0 |
| select fixed in draft | 37 | 18 | 0 | 0 |
| discard unsaved filter draft | 48 | 27 | 6 | 0 |
| verify fixed was not applied | 37 | 18 | 0 | 0 |
| close verified filter draft | 48 | 27 | 6 | 0 |
| start save from rates | 48 | 27 | 6 | 0 |
| open unsaved rate | 48 | 27 | 6 | 0 |
| start compare from rates | 48 | 27 | 6 | 0 |
| enter selection mode | 44 | 23 | 6 | 0 |
| select first comparison rate | 44 | 23 | 6 | 0 |
| select second comparison rate | 37 | 18 | 6 | 0 |
| open two-rate comparison | 20 | 5 | 2 | 0 |
| return from two-rate comparison | 37 | 18 | 6 | 0 |
| open savings profile | 30 | 13 | 0 | 0 |
| open savings features | 19 | 10 | 0 | 0 |
| require Card access | 19 | 10 | 0 | 0 |
| require PayID | 19 | 10 | 0 | 0 |
| require Unlimited transactions | 19 | 10 | 0 | 0 |
| require Bill payment | 19 | 10 | 0 | 0 |
| save four savings features | 31 | 14 | 0 | 0 |
| open savings rate kinds | 11 | 6 | 0 | 0 |
| choose ongoing savings | 31 | 14 | 0 | 0 |
| reconcile saved savings matches | 38 | 17 | 0 | 0 |
| narrow saved accounts to an empty search | 39 | 18 | 0 | 0 |
| restore audit profile | 31 | 14 | 1 | 0 |
| clear audit requirements | 28 | 13 | 4 | 4 |
| leave savings profile | 46 | 25 | 6 | 0 |
