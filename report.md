# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.587: 1 broken, 9 friction, 3 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: 16.3 s loading capture window · loading samples at least 10.3 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 6.8 s after "return from savings quote"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.7 s after "leave savings profile"
- Slower: "compare responses to cuts" content 2.4 s to 4.3 s
- Slower: "return from savings quote" content 2.3 s to 12.1 s
- Slower: "return from savings quote" reaction from 2.3 s to at least 6.8 s

**Initial Rates readiness:** 70.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 37.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 100 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.587

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 21304 | +5162 | 300/510 | 69 | 644 | 1 errors; start 3458ms |
| 2 | open Rates from Market | 35252 | +11420 | 687/1110 | 69 | 704 | boot js-start 77164, layout-mounted 77489, cache-read 77597, hydrated 77734, splash-hide 77734, manifest 79306, resolved 79455, core-fetched 90488, core-saved 92420, browse-ready 92454, market-core 92546, details-start 98735, rows-prepared 110044, search-index-idle 110044, detail-filters-idle 110044, leading-requested 110044, last-intent 110044, last-pricing 110615, leading-scoped 144917, leading-page 144917, pricing-ready 146248, last-rows 146248, rates-ready 147383, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 73, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 34845, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 785, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 215 |
| 3 | open product | 41 | -47 | 14/27 | 73 | 727 |  |
| 4 | scroll product | 829 | -48 | 24/60 | 65 | 729 |  |
| 5 | scroll open fees and features | 824 | +91 | 33/49 | 73 | 798 |  |
| 6 | scroll open eligibility and constraints | 785 | -32 | 30/59 | 69 | 839 |  |
| 7 | scroll product sources | 5769 | +4977 | 42/69 | 73 | 896 |  |
| 8 | scroll past attributes to history | 805 | -4936 | 25/58 | 77 | 880 |  |
| 9 | back to rates | 41 | -2484 | 37/73 | 69 | 648 |  |
| 10 | scroll rates 1 | 806 | +62 | 31/53 | 73 | 664 |  |
| 11 | scroll rates 2 | 819 | +60 | 27/44 | 69 | 781 |  |
| 12 | scroll rates back | 694 | -13 |  |  | 777 |  |
| 13 | restore rates list after scrolls | 15 | -4 | 28/46 | 69 | 795 |  |
| 14 | open lenders | 41 | -4 | 24/28 | 150 | 817 |  |
| 15 | scroll lenders | 769 | -59 | 23/24 | 121 | 789 |  |
| 16 | back from lenders | 50 | +3 | 7/10 | 121 | 787 |  |
| 17 | switch to savings and see a priced account | 63 | -2851 | 24/43 | 81 | 798 |  |
| 18 | open savings published catalogue from rates | 44 | -6 | 21/35 | 89 | 796 |  |
| 19 | back from savings catalogue | 37 | -11 | 18/31 | 73 | 811 |  |
| 20 | switch to term deposits and see a priced offer | 2906 | -463 | 49/80 | 69 | 857 |  |
| 21 | open td published catalogue from rates | 37 | -9 | 21/37 | 81 | 838 |  |
| 22 | back from td catalogue | 43 | -4 | 17/29 | 105 | 872 |  |
| 23 | switch to home loans | 42 | -24 | 7/10 | 117 | 913 |  |
| 24 | open filters | 60 | -3741 | 22/28 | 133 | 910 |  |
| 25 | close filters | 55 | -1 | 5/10 | 117 | 882 |  |
| 26 | open market from rates changes | 81 | +30 | 30/60 | 69 | 888 |  |
| 27 | return to rates after changes | 45 | -2 | 17/27 | 69 | 861 |  |
| 28 | open market | 46 | -22 | 21/37 | 73 | 859 |  |
| 29 | open bank behaviour | 41 | -16 | 20/37 | 113 | 869 |  |
| 30 | compare responses to cuts | 2255 | +2202 | 7/14 | 40 | 866 |  |
| 31 | return from bank behaviour | 42 | -16 | 20/33 | 89 | 869 |  |
| 32 | open bank response fact sheet | 52 | -3103 | 26/51 | 57 | 868 |  |
| 33 | verify and dismiss native bank response share | 13 | -6 | 11/23 | 121 | 865 |  |
| 34 | return from bank response fact sheet | 39 | -10 | 13/25 | 69 | 867 |  |
| 35 | open rba | 2596 | -246 | 66/113 | 57 | 880 |  |
| 36 | scroll rba | 752 | -15 | 28/58 | 65 | 874 |  |
| 37 | back from rba | 41 | -14 | 8/20 | 65 | 877 |  |
| 38 | collapse market movers before sharing | 52 | 0 | 7/15 | 57 | 873 |  |
| 39 | open customer benefit ranks | 36 | -21 | 7/14 | 53 | 875 |  |
| 40 | collapse customer benefit before sharing | 37 | -20 | 7/15 | 40 | 873 |  |
| 41 | verify and dismiss native Market changes share | 14 | -4 | 25/61 | 69 | 877 |  |
| 42 | scroll market | 740 | -69 | 24/52 | 61 | 875 |  |
| 43 | open saved | 38 | -9 | 21/34 | 69 | 877 |  |
| 44 | open saved bonus planner | 40 | -14 | 8/14 | 57 | 876 |  |
| 45 | inspect savings switch costs | 41 | -8 | 9/13 | 53 | 877 |  |
| 46 | collapse savings switch costs | 40 | -10 | 7/15 | 61 | 877 |  |
| 47 | return to rates | 43 | -3 | 12/17 | 105 | 897 |  |
| 48 | verify Income Plus rate history | 2873 | +2682 | 20/33 | 250 | 655 | 1 errors |
| 49 | start category switch | 50 | -8 | 133/243 | 69 | 460 |  |
| 50 | open term deposits | 9334 | -5352 | 178/303 | 69 | 493 | boot js-start 604898, layout-mounted 605069, hydrated 605167, splash-hide 605167, cache-read 607210, core-ready 607230, manifest 611118, resolved 611191, rows-prepared 616388, search-index-idle 616388, detail-filters-idle 616388, leading-requested 616388, last-intent 616388, last-pricing 617292, leading-scoped 625553, leading-page 625553, pricing-ready 626199, last-rows 626199, rates-ready 626678, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 22, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8044, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 280, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 80 |
| 51 | verify term deposit rates | 752 | +14 | 30/49 | 77 | 491 |  |
| 52 | inspect term deposit quote | 39 | -14 | 19/29 | 101 | 499 |  |
| 53 | return from term deposit quote | 43 | -11 | 14/22 | 65 | 502 |  |
| 54 | restore home loans | 43 | -4 | 21/30 | 81 | 536 |  |
| 55 | start search from rates | 16 | -10 | 15/22 | 65 | 565 |  |
| 56 | open savings search | 2858 | -4843 | 50/75 | 65 | 578 |  |
| 57 | inspect savings quote | 41 | -15 | 19/32 | 69 | 675 |  |
| 58 | return from savings quote | 9025 | +8977 | 20/36 | 69 | 817 |  |
| 59 | search Macquarie | 122 | +55 | 55/69 | 150 | 604 |  |
| 60 | verify Macquarie result | 16 | -5 | 9/15 | 16 | 593 | 1 errors |
| 61 | clear query and restore results | 39 | -4666 | 21/33 | 81 | 605 |  |
| 62 | return from savings search | 2982 | -244 | 46/77 | 65 | 631 |  |
| 63 | start filter rollback | 19 | -1 | 15/23 | 57 | 683 | 29 errors |
| 64 | open mortgage filter draft | 22372 | -102 | 20/26 | 150 | 755 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4707 |  |  |  |  |  |
| 66 | start save from rates | 15 | -10 | 10/14 | 150 | 743 |  |
| 67 | open unsaved rate | 39 | -32 | 14/29 | 73 | 753 |  |
| 68 | save a rate | 53 | +4 | 24/28 | 200 | 746 |  |
| 69 | keep alerts off | 37 | -16 | 7/7 | 97 | 746 |  |
| 70 | leave saved product | 36 | -21 | 14/22 | 77 | 723 |  |
| 71 | restart with a saved rate | 6140 | -4867 | 111/186 | 81 | 343 | 1 errors; start 2188ms |
| 72 | verify saved rate after restart | 42 | -20 | 24/41 | 101 | 340 |  |
| 73 | dismiss update before saved product | 13 | -6 |  |  | 328 |  |
| 74 | open product from saved rates | 38 | -11 | 14/26 | 81 | 695 |  |
| 75 | remove saved rate | 39 | -17 | 7/13 | 61 | 693 |  |
| 76 | leave removed product | 42 | -8 | 16/24 | 73 | 693 |  |
| 77 | follow browse rates recovery | 12346 | -11463 | 229/382 | 69 | 733 | boot js-start 824552, layout-mounted 825152, hydrated 825382, splash-hide 825382, cache-read 829382, core-ready 829466, market-core 829671, manifest 830933, resolved 831007, post-refresh-wait 832166, rows-prepared 887817, search-index-idle 887817, detail-filters-idle 887817, leading-requested 887817, last-intent 887817, last-pricing 888536, leading-scoped 898808, leading-page 898808, pricing-ready 899884, last-rows 899884, rates-ready 900948, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10708, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 734, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 211 |
| 78 | start compare from rates | 14 | -12 | 14/22 | 65 | 746 |  |
| 79 | enter selection mode | 39 | -12 | 10/18 | 42 | 745 |  |
| 80 | select first comparison rate | 36 | -14 | 12/18 | 48 | 750 |  |
| 81 | select second comparison rate | 40 | -18 | 10/18 | 46 | 757 |  |
| 82 | open two-rate comparison | 41 | -17 | 25/34 | 101 | 685 |  |
| 83 | return from two-rate comparison | 39 | -17 | 43/67 | 73 | 735 |  |
| 84 | open savings profile | 13 | -7 | 10/26 | 77 | 628 |  |
| 85 | open savings features | 34 | -2273 | 22/26 | 150 | 617 |  |
| 86 | require Card access | 42 | -8 | 12/15 | 73 | 612 |  |
| 87 | require PayID | 4372 | -2406 | 11/15 | 81 | 626 |  |
| 88 | require Unlimited transactions | 6846 | +107 | 12/16 | 61 | 676 |  |
| 89 | require Bill payment | 4581 | -4496 | 11/15 | 69 | 756 |  |
| 90 | save four savings features | 6762 | -5 | 9/15 | 93 | 773 |  |
| 91 | open savings rate kinds | 37 | -7 | 21/22 | 150 | 751 |  |
| 92 | choose ongoing savings | 37 | -6940 | 20/23 | 97 | 773 |  |
| 93 | reconcile saved savings matches | 14 | -5 | 26/51 | 65 | 767 |  |
| 94 | narrow saved accounts to an empty search | 2350 | -4595 | 48/62 | 97 | 771 |  |
| 95 | reset empty savings view | 37 | -17 | 18/26 | 65 | 774 |  |
| 96 | open a priced matching account | 38 | -15 | 20/32 | 61 | 782 | 1 errors |
| 97 | restore audit profile | 14 | -4 | 11/24 | 57 | 779 |  |
| 98 | clear audit requirements | 33 | -19 | 27/62 | 57 | 780 |  |
| 99 | leave savings profile | 8888 | -2497 | 12/25 | 53 | 778 |  |
| 100 | restore home loans rates | 18 | -55 | 49/81 | 69 | 784 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12393): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 09:46:47.216 E/australianrates( 5249): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 09:55:35.979 E/australianrates(12393): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 09:57:38.370 E/FrameTracker(12393): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	... 19 more
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at B3.h.doFrame(SourceFile:1)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.os.Looper.loop(Looper.java:294)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 09:57:59.615 E/unknown:MountItemDispatcher(12393): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-19 09:59:15.843 E/australianrates(15289): Not starting debugger since process cannot load the jdwp agent.
```

### 96 open a priced matching account
```
12-19 10:03:04.483 E/FrameTracker(15289): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: date only match 62, ambiguous identity 3
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 340, bank response unavailable 3
CDR values within rate type and published term: value present 5167, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

