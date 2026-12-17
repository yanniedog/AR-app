# App explorer: 1.0.560 (616)

**Real-use session FAIL vs 1.0.557: 1 broken, 10 friction, 3 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing [{"contains":"Visible rates: 0"},{"label":"Clear search","clickable":true}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.3 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "open savings features"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 4.3 s after "restore home loans rates"
- Slower: "open savings features" content 2.6 s to 8.5 s
- Slower: "open savings features" reaction from 2.6 s to at least 4.3 s
- Slower: "restore home loans rates" content 2.9 s to 9.7 s

**Initial Rates readiness:** 32.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 162 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 17
Baseline 1.0.557
**Audit live: outcome failed | 962 s | audit log 892353 bytes (audit-log.txt) https://paste.c-net.org/fedc270c-6995-c625-3d82-3b887163353d | debug log 5967409 bytes read from host https://paste.c-net.org/caade702-632f-d55f-44f9-d7bc10df9bed**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14224 | -7720 | 135/251 | 81 | 597 | 1 errors; start 2187ms |
| 2 | open Rates from Market | 3989 | -7450 | 44/90 | 61 | 515 |  |
| 3 | open product | 30 | -21 | 13/31 | 65 | 548 | boot js-start 663674, layout-mounted 664087, cache-read 664286, hydrated 664475, splash-hide 664475, manifest 665778, resolved 665818, core-fetched 670283, core-saved 670903, market-core 670963, details-start 671051, details-fetched 676360, suitability-built 677355, details-saved 677421, post-refresh-wait 679118, refresh-done 679969, rows-prepared 687304, search-index-idle 687304, detail-filters-idle 687304, leading-requested 687304, last-intent 687304, last-pricing 687460, leading-scoped 689457, leading-page 689457, pricing-ready 695590, last-rows 695590, rates-ready 695882, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 524, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7717, filter-runs 2, filter-rows 37741, filter-yields 22, filter-ms 101, sort-runs 1, sort-rows 2167, sort-yields 6, sort-ms 76 |
| 4 | scroll product | 732 | -43 | 20/63 | 57 | 541 |  |
| 5 | scroll open fees and features | 741 | -50 | 22/63 | 53 | 537 |  |
| 6 | scroll open eligibility and constraints | 724 | -69 | 21/66 | 53 | 538 |  |
| 7 | scroll product sources | 3280 | +2474 | 42/103 | 57 | 676 |  |
| 8 | scroll past attributes to history | 752 | -47 | 24/61 | 57 | 649 |  |
| 9 | back to rates | 30 | -2342 | 13/23 | 61 | 657 |  |
| 10 | scroll rates 1 | 769 | -13 | 28/65 | 61 | 661 |  |
| 11 | scroll rates 2 | 751 | -1 | 27/62 | 61 | 673 |  |
| 12 | scroll rates back | 689 | -19 |  |  | 667 |  |
| 13 | restore rates list after scrolls | 10 | -12 | 13/35 | 48 | 688 |  |
| 14 | open lenders | 30 | -20 | 19/27 | 117 | 681 |  |
| 15 | scroll lenders | 751 | -99 | 21/25 | 117 | 677 |  |
| 16 | back from lenders | 29 | -17 | 8/10 | 150 | 692 |  |
| 17 | switch to savings and see a priced account | 38 | -10 | 29/56 | 61 | 700 |  |
| 18 | open savings published catalogue from rates | 34 | -7 | 21/38 | 73 | 697 |  |
| 19 | back from savings catalogue | 33 | -7 | 18/33 | 81 | 716 |  |
| 20 | switch to term deposits and see a priced offer | 2751 | -315 | 36/84 | 57 | 741 |  |
| 21 | open td published catalogue from rates | 45 | +7 | 19/37 | 77 | 733 |  |
| 22 | back from td catalogue | 40 | -23 | 17/34 | 85 | 762 |  |
| 23 | switch to home loans | 38 | -4 | 6/13 | 53 | 759 |  |
| 24 | open filters | 36 | -3 | 24/29 | 109 | 744 |  |
| 25 | close filters | 29 | -15 | 5/9 | 101 | 742 |  |
| 26 | open market from rates changes | 29 | -25 | 20/50 | 57 | 747 |  |
| 27 | return to rates after changes | 28 | -12 | 14/26 | 77 | 748 |  |
| 28 | open market | 32 | -16 | 19/38 | 77 | 749 |  |
| 29 | open bank behaviour | 33 | -13 | 18/36 | 97 | 761 |  |
| 30 | compare responses to cuts | 28 | -6664 | 5/15 | 38 | 759 |  |
| 31 | return from bank behaviour | 32 | -7 | 17/35 | 65 | 757 |  |
| 32 | open bank response fact sheet | 36 | -2333 | 24/59 | 61 | 760 |  |
| 33 | verify and dismiss native bank response share | 10 | -5 | 10/23 | 105 | 758 |  |
| 34 | return from bank response fact sheet | 34 | -10 | 9/25 | 44 | 758 |  |
| 35 | open rba | 2575 | -245 | 59/107 | 48 | 774 |  |
| 36 | scroll rba | 773 | -25 | 26/53 | 73 | 767 |  |
| 37 | back from rba | 28 | -15 | 8/21 | 38 | 768 |  |
| 38 | collapse market movers before sharing | 29 | -31 | 5/13 | 29 | 765 |  |
| 39 | open customer benefit ranks | 28 | -22 | 5/14 | 42 | 767 |  |
| 40 | collapse customer benefit before sharing | 28 | -16 | 6/16 | 38 | 766 |  |
| 41 | verify and dismiss native Market changes share | 11 | -5 | 21/63 | 61 | 769 |  |
| 42 | scroll market | 771 | -53 | 19/47 | 61 | 767 |  |
| 43 | open saved | 28 | -17 | 9/35 | 57 | 768 |  |
| 44 | open saved bonus planner | 30 | -12 | 7/15 | 38 | 767 |  |
| 45 | inspect savings switch costs | 35 | -4 | 6/13 | 48 | 768 |  |
| 46 | collapse savings switch costs | 31 | -14 | 6/15 | 42 | 769 |  |
| 47 | return to rates | 33 | -13 | 18/26 | 85 | 772 |  |
| 48 | verify Income Plus rate history | 132 | -3045 | 21/37 | 200 | 266 | 1 errors |
| 49 | start category switch | 12 | -32 | 64/143 | 61 | 363 | boot js-start 1020012, layout-mounted 1020350, hydrated 1020607, splash-hide 1020607, cache-read 1022812, core-ready 1022829, rows-prepared 1026336, search-index-idle 1026336, detail-filters-idle 1026336, leading-requested 1026336, last-intent 1026336, last-pricing 1027338, manifest 1027862, resolved 1027975, leading-scoped 1029761, leading-page 1029761, pricing-ready 1030031, last-rows 1030031, rates-ready 1030378, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 22, pricing-tier-scan 2, pricing-scope-ms 2006, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37741, filter-yields 7, filter-ms 208, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 39 |
| 50 | open term deposits | 183 | -3186 | 55/116 | 65 | 458 |  |
| 51 | verify term deposit rates | 726 | -141 | 27/59 | 61 | 530 |  |
| 52 | inspect term deposit quote | 31 | -15705 | 23/53 | 53 | 556 |  |
| 53 | return from term deposit quote | 40 | +2 | 9/27 | 65 | 555 |  |
| 54 | restore home loans | 2791 | -595 | 43/99 | 61 | 566 |  |
| 55 | start search from rates | 14 | -1 | 13/25 | 57 | 594 |  |
| 56 | open savings search | 36 | -16 | 27/60 | 69 | 602 |  |
| 57 | inspect savings quote | 27 | -24 | 14/35 | 65 | 607 |  |
| 58 | return from savings quote | 28 | -11 | 10/26 | 48 | 603 |  |
| 59 | search Macquarie | 77 | +21 | 50/75 | 129 | 621 |  |
| 60 | verify Macquarie result | 11 | -4 | 11/15 | 16 | 611 | 1 errors |
| 61 | clear query and restore results | 29 | -40 | 15/25 | 48 | 629 | 1 errors |
| 62 | return from savings search | 28 | -3808 | 11/19 | 38 | 614 |  |
| 63 | start filter rollback | 13 | -3 | 15/31 | 46 | 620 | 29 errors |
| 64 | open mortgage filter draft | 31 | -22359 | 20/28 | 121 | 626 |  |
| 65 | select fixed in draft | 35 |  | 11/14 | 81 | 626 |  |
| 66 | discard unsaved filter draft | 33 |  | 8/11 | 77 | 651 |  |
| 67 | verify fixed was not applied | 31 |  | 28/32 | 101 | 648 |  |
| 68 | close verified filter draft | 27 |  | 7/7 | 117 | 647 |  |
| 69 | start save from rates | 11 | -22396 | 1/1 | 16 | 649 |  |
| 70 | open unsaved rate | 31 |  | 12/32 | 69 | 655 |  |
| 71 | save a rate | 32 |  | 20/23 | 200 | 647 |  |
| 72 | keep alerts off | 25 |  | 5/6 | 101 | 646 |  |
| 73 | leave saved product | 30 |  | 9/25 | 61 | 651 |  |
| 74 | restart with a saved rate | 5834 |  | 87/187 | 77 | 324 | 1 errors; start 1937ms |
| 75 | verify saved rate after restart | 31 |  | 17/40 | 85 | 320 |  |
| 76 | dismiss update before saved product | 10 |  |  |  | 310 |  |
| 77 | open product from saved rates | 32 |  | 13/26 | 105 | 383 |  |
| 78 | remove saved rate | 45 |  | 6/15 | 36 | 408 |  |
| 79 | leave removed product | 31 |  | 11/25 | 53 | 467 |  |
| 80 | follow browse rates recovery | 10159 |  | 51/103 | 65 | 502 |  |
| 81 | start compare from rates | 15 | -22293 | 13/23 | 57 | 565 | boot js-start 1150400, layout-mounted 1150824, hydrated 1150874, splash-hide 1150874, cache-read 1154944, core-ready 1154973, market-core 1155065, manifest 1156213, resolved 1156298, post-refresh-wait 1157224, details-cache-read 1191547, suitability-built 1191547, rows-prepared 1204772, search-index-idle 1204772, detail-filters-idle 1204772, leading-requested 1204772, last-intent 1204772, last-pricing 1205553, leading-scoped 1207203, leading-page 1207203, pricing-ready 1215067, last-rows 1215067, rates-ready 1215300, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 625, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8929, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 89, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 34 |
| 82 | enter selection mode | 35 |  | 11/19 | 48 | 593 |  |
| 83 | select first comparison rate | 32 |  | 8/14 | 44 | 578 |  |
| 84 | select second comparison rate | 32 |  | 6/17 | 40 | 586 |  |
| 85 | open two-rate comparison | 40 |  | 15/34 | 101 | 602 |  |
| 86 | return from two-rate comparison | 33 |  | 22/33 | 73 | 620 |  |
| 87 | open savings profile | 11 | -4 | 8/26 | 65 | 628 |  |
| 88 | open savings features | 6493 | +6450 | 20/24 | 150 | 630 |  |
| 89 | require Card access | 49 | +12 | 11/15 | 73 | 638 |  |
| 90 | require PayID | 8725 | -4727 | 10/16 | 61 | 615 |  |
| 91 | require Unlimited transactions | 46 | +8 | 10/16 | 69 | 619 |  |
| 92 | require Bill payment | 8828 | -4522 | 10/17 | 57 | 640 |  |
| 93 | save four savings features | 31 | -14 | 10/17 | 65 | 639 |  |
| 94 | open savings rate kinds | 8555 | -6982 | 25/30 | 125 | 629 |  |
| 95 | choose ongoing savings | 29 | -74 | 15/20 | 101 | 633 |  |
| 96 | reconcile saved savings matches | 4454 | -2257 | 30/66 | 61 | 659 |  |
| 97 | narrow saved accounts to an empty search | 62291 | +62189 | 7/11 | 32 | 662 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Visible rates: 0"},{"label":"Clear search","clickable":true}], still visible [] |
| 98 | restore audit profile | 9 | -5 | 13/28 | 53 | 636 |  |
| 99 | clear audit requirements | 27 | -19 | 23/70 | 57 | 638 |  |
| 100 | leave savings profile | 32 | -13157 | 23/65 | 53 | 646 |  |
| 101 | restore home loans rates | 9890 | +9799 | 58/137 | 61 | 679 |  |
| 102 | cold start | 1206 | -4079 | 31/64 | 117 | 332 | 1 errors; start 992ms |
| 103 | /browse | 19 | -2213 | 17/32 | 77 | 469 | boot js-start 1430063, layout-mounted 1430221, hydrated 1430221, splash-hide 1430221, cache-read 1431831, core-ready 1431842, market-core 1431877, manifest 1432783, resolved 1432881, post-refresh-wait 1433237, rows-prepared 1441940, search-index-idle 1441940, detail-filters-idle 1441940, leading-requested 1441940, last-intent 1441940, last-pricing 1442181, leading-scoped 1442680, leading-page 1442680, pricing-ready 1443048, last-rows 1443048, rates-ready 1443254, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 693, filter-runs 2, filter-rows 37741, filter-yields 20, filter-ms 112, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 104 | /watchlist | 10 | -4 | 8/21 | 42 | 556 |  |
| 105 | /market | 2204 | -4455 | 15/37 | 53 | 550 |  |
| 106 | /tools | 10 | -2485 | 11/27 | 48 | 555 |  |
| 107 | /trends | 12 | -7 | 20/38 | 77 | 554 |  |
| 108 | /search | 13 | -12 | 26/40 | 85 | 590 |  |
| 109 | /banks | 12 | -3 | 27/45 | 65 | 621 |  |
| 110 | /bank-behaviour | 11 | -4 | 20/39 | 73 | 617 |  |
| 111 | /bank-rates | 10 | -5 | 14/33 | 44 | 637 |  |
| 112 | /categories | 12 | -5 | 30/57 | 77 | 680 |  |
| 113 | /catalogue | 9 | -6 | 27/54 | 69 | 661 |  |
| 114 | /compare | 10 | -5 | 12/18 | 81 | 645 |  |
| 115 | /matches | 11 | -3 | 24/62 | 61 | 664 |  |
| 116 | /calculator | 11 | -4457 | 11/28 | 48 | 650 |  |
| 117 | /projections | 10 | -7969 | 15/34 | 53 | 678 |  |
| 118 | /profile | 10 | -5 | 11/27 | 48 | 679 |  |
| 119 | /research | 10 | -11 | 14/33 | 48 | 698 |  |
| 120 | /rba | 11 | -2285 | 9/30 | 34 | 690 |  |
| 121 | /rba-response | 11 | -5 | 12/33 | 53 | 720 |  |
| 122 | /settings | 10 | -6 | 18/46 | 57 | 722 |  |
| 123 | /about | 10 | -6 | 12/27 | 46 | 754 |  |
| 124 | /terms | 10 | -5 | 11/29 | 48 | 735 |  |
| 125 | /privacy | 10 | -7 | 2/2 | 16 | 753 |  |
| 126 | /third-party-notices | 10 | -6 | 11/30 | 57 | 679 |  |
| 127 | /node | 10 | -4379 | 19/43 | 77 | 695 |  |
| 128 | /passthrough | 9 | -13 | 22/47 | 81 | 674 |  |
| 129 | /calculation-receipt | 12 | -2251 | 11/28 | 48 | 693 |  |
| 130 | /rate-receipt | 10 | -6 | 7/13 | 42 | 669 |  |
| 131 | warm resume | 448 | -808 | 5/6 | 400 | 671 |  |
| 132 | cold relaunch | 1493 | -4930 | 27/61 | 150 | 319 | 1 errors; start 1121ms |
| 133 | about | 10 | -11 | 10/25 | 77 | 314 |  |
| 134 | audit screen | 28 | -10 | 62/253 | 40 | 322 |  |
| 135 | audit 0 min | 0 | 0 | 17/28 | 81 | 805 |  |
| 136 | audit 2 min | 0 | 0 | 1032/1372 | 85 | 989 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 1087/1449 | 85 | 1190 | 80 errors |
| 138 | audit 5 min | 0 | 0 | 85/119 | 77 | 1229 | 19 errors |
| 139 | audit 6 min | 0 |  | 176/243 | 89 | 1191 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 704/911 | 89 | 1203 | 80 errors |
| 141 | audit 8 min | 0 | 0 | 603/758 | 89 | 1277 | 80 errors |
| 142 | audit 10 min | 0 |  | 656/864 | 89 | 1331 | 80 errors |
| 143 | audit 11 min | 0 | 0 | 49/64 | 97 | 1354 | 19 errors |
| 144 | audit 12 min | 0 | 0 | 817/1088 | 85 | 1419 | 80 errors |
| 145 | audit 14 min | 0 |  | 145/200 | 32 | 1451 |  |
| 146 | audit 15 min | 0 | 0 | 75/110 | 46 | 1316 |  |
| 147 | audit finished | 0 | 0 | 103/223 | 53 | 1449 |  |
| 148 | audit result 1 | 0 | 0 |  |  | 1459 |  |
| 149 | audit result 2 | 0 | 0 |  |  | 1454 |  |
| 150 | audit result 3 | 0 | 0 |  |  | 1447 |  |
| 151 | audit result 4 | 0 | 0 |  |  | 1450 |  |
| 152 | audit result 5 | 0 | 0 |  |  | 1447 |  |
| 153 | audit result 6 | 0 | 0 |  |  | 1448 |  |
| 154 | audit result 7 | 0 | 0 |  |  | 1450 |  |
| 155 | audit result 8 | 0 | 0 |  |  | 1448 |  |
| 156 | audit result 9 | 0 | 0 |  |  | 1451 |  |
| 157 | audit result 10 | 0 | 0 |  |  | 1449 |  |
| 158 | audit result 11 | 0 | 0 |  |  | 1449 |  |
| 159 | audit result 12 | 0 | 0 |  |  | 1452 |  |
| 160 | about for debug log | 15 | -7 | 19/32 | 57 | 1302 |  |
| 161 | debug log screen | 12 | -8 | 74/242 | 46 | 1315 |  |
| 162 | debug log uploaded | 0 | 0 | 21/31 | 121 | 1548 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(20089): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7986 for commandId: blur
```

## Errors

### 1 open app
```
12-17 03:34:02.552 E/australianrates(15201): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 03:39:58.991 E/australianrates(20089): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 03:41:14.455 E/FrameTracker(20089): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 61 clear query and restore results
```
12-17 03:41:16.343 E/FrameTracker(20089): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	... 19 more
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at B3.h.doFrame(SourceFile:1)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.os.Looper.loop(Looper.java:294)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 03:41:24.678 E/unknown:MountItemDispatcher(20089): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 03:42:09.420 E/australianrates(22226): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
12-17 03:46:49.597 E/australianrates(25867): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
12-17 03:51:26.012 E/australianrates(29564): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 2 min
```
12-17 03:52:31.954 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10007.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":249.3,"liveStage:revision:verified:ms":117,"liveStage:Core asset:downloaded:ms":239.3,"liveStage:Core asset:hash-verified:ms":10.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":240.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":153.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":444.4,"liveStage:Details asset:downloaded:ms":1370,"liveStage:Details asset:hash-verified:ms":55,"liveStage:Details asset:native-inflated-and-tex…
12-17 03:52:31.956 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:52:31.956 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:52:31.956 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:52:31.956 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:52:31.956 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:52:31.956 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:52:31.956 E/unknown:ReactNative(29564): _next@1:597307
```

### 137 audit 4 min
```
12-17 03:54:31.234 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-first-pass.route.rates.search.mortgage.scope.apply.0","label":"route.rates: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":8633.3,"metrics":{"journeyId":"route.rates.search.mortgage.scope.apply.0","journeyLabel":"route.rates: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.mortgage.scope.apply.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-42","renderRevisionAfter":"state-48","actionMs":125.9,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedAc…
12-17 03:54:31.236 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:54:31.236 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:54:31.236 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:54:31.236 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:54:31.236 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:54:31.236 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:54:31.236 E/unknown:ReactNative(29564): _next@1:597307
```

### 138 audit 5 min
```
12-17 03:57:09.028 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-first-pass.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (first-pass)","kind":"journey","status":"fail","durationMs":10032.8,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"cold","passId":"first-pass","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:Savings:race:All:2026-12-16","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":118.4,"preActionWaitMs":0.9,"preActionQuietWindowReused":false,"preAc…
12-17 03:57:09.029 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:57:09.029 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:57:09.029 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:57:09.029 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:57:09.029 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:57:09.029 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:57:09.029 E/unknown:ReactNative(29564): _next@1:597307
```

### 139 audit 6 min
```
12-17 03:57:24.229 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1400.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a…
12-17 03:57:24.230 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:57:24.230 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:57:24.230 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:57:24.230 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:57:24.230 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:57:24.230 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:57:24.230 E/unknown:ReactNative(29564): _next@1:597307
```

### 140 audit 7 min
```
12-17 03:58:18.128 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":7158.9,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6498.8,"preActionWaitMs":0.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1…
12-17 03:58:18.129 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:58:18.129 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:58:18.129 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:58:18.129 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:58:18.129 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:58:18.129 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:58:18.129 E/unknown:ReactNative(29564): _next@1:597307
```

### 141 audit 8 min
```
12-17 03:59:57.439 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-repeat.route.rates.search.mortgage.scope.apply.0","label":"route.rates: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10025,"metrics":{"journeyId":"route.rates.search.mortgage.scope.apply.0","journeyLabel":"route.rates: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.mortgage.scope.apply.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-36","renderRevisionAfter":"state-39","actionMs":84.4,"preActionWaitMs":0.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"re…
12-17 03:59:57.440 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 03:59:57.440 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 03:59:57.440 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 03:59:57.440 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 03:59:57.440 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 03:59:57.440 E/unknown:ReactNative(29564): _construct@1:166170
12-17 03:59:57.440 E/unknown:ReactNative(29564): _next@1:597307
```

### 142 audit 10 min
```
12-17 04:01:35.612 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-repeat.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (repeat)","kind":"journey","status":"fail","durationMs":1641.8,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":566.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scroll…
12-17 04:01:35.613 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 04:01:35.613 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 04:01:35.613 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 04:01:35.613 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 04:01:35.613 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 04:01:35.613 E/unknown:ReactNative(29564): _construct@1:166170
12-17 04:01:35.613 E/unknown:ReactNative(29564): _next@1:597307
```

### 143 audit 11 min
```
12-17 04:03:05.144 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1400.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedPath":"/product/QBANK%7C2YearFixedHomeLoan%7CRESIDENTIAL_MORTGAGES%7C2%20Year%20Fixed%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0…
12-17 04:03:05.145 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 04:03:05.145 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 04:03:05.145 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 04:03:05.145 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 04:03:05.145 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 04:03:05.145 E/unknown:ReactNative(29564): _construct@1:166170
12-17 04:03:05.145 E/unknown:ReactNative(29564): _next@1:597307
```

### 144 audit 12 min
```
12-17 04:03:27.013 E/ReactNativeJS(29564): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr0wprz-181b751e2498f902","check":{"id":"deep-repeat.route.saved.saved.compare.select.0","label":"route.saved: saved.compare.select.0 (repeat)","kind":"journey","status":"fail","durationMs":10017.9,"metrics":{"journeyId":"route.saved.saved.compare.select.0","journeyLabel":"route.saved: saved.compare.select.0","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.select.0","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessT…
12-17 04:03:27.014 E/unknown:ReactNative(29564): ?anon_0_@1:3900655
12-17 04:03:27.014 E/unknown:ReactNative(29564): ?anon_0_@1:3906460
12-17 04:03:27.014 E/unknown:ReactNative(29564): SyntheticError@1:165307
12-17 04:03:27.014 E/unknown:ReactNative(29564): Wrapper@1:165822
12-17 04:03:27.014 E/unknown:ReactNative(29564): _callSuper@1:150686
12-17 04:03:27.014 E/unknown:ReactNative(29564): _construct@1:166170
12-17 04:03:27.014 E/unknown:ReactNative(29564): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 54
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

