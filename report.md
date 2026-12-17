# App explorer: 1.0.557 (613)

**Real-use session FAIL vs 1.0.555: 4 broken, 17 friction, 4 slower**

- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "open mortgage filter draft again" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: Spinner 17.4 s on "open app"
- Friction: No reaction for at least 4.5 s after "open Rates from Market"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "compare responses to cuts"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 13.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.6 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 20.1 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 11.2 s after "require PayID"
- Friction: No reaction for at least 11.1 s after "require Bill payment"
- Friction: No reaction for at least 13.2 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 11.0 s after "leave savings profile"
- Slower: "scroll lenders" reaction from 3.4 s to at least 5.6 s
- Slower: "verify Income Plus rate history" content 3.0 s to 5.2 s
- Slower: "require PayID" content 2.8 s to 15.8 s
- Slower: "require PayID" reaction from 2.8 s to at least 11.2 s

**Initial Rates readiness:** 168.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 13.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 147 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 19
Baseline 1.0.555
**Audit live: outcome failed | 1070 s | audit log 896673 bytes (audit-log.txt) https://paste.c-net.org/6bae2b42-6f9a-7cba-8d70-4d23c625749e | debug log 6006475 bytes read from host https://paste.c-net.org/0c85a0eb-25ee-8fae-cf0e-a9276b204f3d**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 21944 | -2351 | 205/285 | 93 | 504 | 1 errors; start 2576ms |
| 2 | open Rates from Market | 11439 | +703 | 74/99 | 93 | 522 |  |
| 3 | open product | 51 | -14 | 16/26 | 81 | 542 |  |
| 4 | scroll product | 775 | -13 | 31/51 | 81 | 536 |  |
| 5 | scroll open fees and features | 791 | +43 | 34/56 | 73 | 537 |  |
| 6 | scroll open eligibility and constraints | 793 | +14 | 29/48 | 85 | 536 |  |
| 7 | scroll product sources | 806 | +50 | 56/81 | 77 | 584 |  |
| 8 | scroll past attributes to history | 799 | +17 | 35/52 | 81 | 645 |  |
| 9 | back to rates | 2372 | -25 | 13/21 | 73 | 656 |  |
| 10 | scroll rates 1 | 782 | -27 | 37/55 | 89 | 659 |  |
| 11 | scroll rates 2 | 752 | -81 | 20/30 | 101 | 672 |  |
| 12 | scroll rates back | 708 | -22 |  |  | 643 |  |
| 13 | restore rates list after scrolls | 22 | +1 | 16/29 | 73 | 675 |  |
| 14 | open lenders | 50 | -9818 | 20/23 | 200 | 677 |  |
| 15 | scroll lenders | 850 | -104 | 16/20 | 125 | 658 |  |
| 16 | back from lenders | 46 | +1 | 6/6 | 150 | 676 | boot js-start 727100, layout-mounted 727674, cache-read 727782, hydrated 728156, splash-hide 728156, manifest 729483, resolved 729511, core-fetched 735635, core-saved 737050, market-core 737269, details-start 737405, details-fetched 745865, suitability-built 747454, details-saved 747578, post-refresh-wait 750849, refresh-done 751889, rows-prepared 764263, search-index-idle 764263, detail-filters-idle 764263, leading-requested 764263, last-intent 764263, last-pricing 764610, leading-scoped 767622, leading-page 767622, pricing-ready 894737, last-rows 894737, rates-ready 895328, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 5295, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 75059, filter-runs 3, filter-rows 50535, filter-yields 46, filter-ms 666, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 65 |
| 17 | switch to savings and see a priced account | 48 | -3260 | 38/56 | 77 | 687 |  |
| 18 | open savings published catalogue from rates | 41 | -11 | 18/34 | 113 | 682 |  |
| 19 | back from savings catalogue | 40 | -13 | 21/27 | 109 | 700 |  |
| 20 | switch to term deposits and see a priced offer | 3066 | -765 | 55/75 | 77 | 724 |  |
| 21 | open td published catalogue from rates | 38 | -15 | 24/35 | 85 | 713 |  |
| 22 | back from td catalogue | 63 | +14 | 22/31 | 105 | 732 |  |
| 23 | switch to home loans | 42 | -8 | 8/13 | 85 | 759 |  |
| 24 | open filters | 39 | -19 | 24/26 | 133 | 771 |  |
| 25 | close filters | 44 | -2 | 7/8 | 150 | 769 |  |
| 26 | open market from rates changes | 54 | -12 | 25/42 | 77 | 736 |  |
| 27 | return to rates after changes | 40 | -5 | 22/30 | 101 | 744 |  |
| 28 | open market | 48 | -4 | 24/36 | 101 | 747 |  |
| 29 | open bank behaviour | 46 | -58 | 22/30 | 150 | 756 |  |
| 30 | compare responses to cuts | 6692 | -150 | 10/14 | 65 | 769 |  |
| 31 | return from bank behaviour | 39 | -16 | 20/30 | 81 | 752 |  |
| 32 | open bank response fact sheet | 2369 | +2318 | 43/57 | 81 | 761 |  |
| 33 | verify and dismiss native bank response share | 15 | -4 | 15/22 | 129 | 756 |  |
| 34 | return from bank response fact sheet | 44 | -9 | 15/24 | 65 | 756 |  |
| 35 | open rba | 2820 | +203 | 75/85 | 73 | 769 |  |
| 36 | scroll rba | 798 | -37 | 35/52 | 85 | 764 |  |
| 37 | back from rba | 43 | -3 | 11/19 | 81 | 765 |  |
| 38 | collapse market movers before sharing | 60 | +13 | 9/14 | 65 | 763 |  |
| 39 | open customer benefit ranks | 50 | -11 | 8/13 | 65 | 765 |  |
| 40 | collapse customer benefit before sharing | 44 | -22 | 7/15 | 73 | 763 |  |
| 41 | verify and dismiss native Market changes share | 16 | -3 | 27/52 | 105 | 767 |  |
| 42 | scroll market | 824 | +45 | 24/38 | 81 | 764 |  |
| 43 | open saved | 45 | -7 | 21/34 | 69 | 765 |  |
| 44 | open saved bonus planner | 42 | -15 | 8/13 | 53 | 765 |  |
| 45 | inspect savings switch costs | 39 | -10 | 7/11 | 53 | 766 |  |
| 46 | collapse savings switch costs | 45 | -7 | 10/15 | 73 | 766 |  |
| 47 | return to rates | 46 | -4 | 18/24 | 105 | 778 |  |
| 48 | verify Income Plus rate history | 3177 | +3098 | 22/32 | 250 | 288 | 1 errors |
| 49 | start category switch | 44 | -51 | 97/140 | 89 | 274 | boot js-start 1126601, layout-mounted 1127179, hydrated 1128429, splash-hide 1128429, cache-read 1130718, core-ready 1130747, manifest 1134530, resolved 1134558, rows-prepared 1135464, search-index-idle 1135464, detail-filters-idle 1135464, leading-requested 1135464, last-intent 1135465, last-pricing 1136650, leading-scoped 1139327, leading-page 1139327, pricing-ready 1139951, last-rows 1139951, rates-ready 1140207, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2645, filter-runs 1, filter-rows 12794, filter-yields 5, filter-ms 151, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 29 |
| 50 | open term deposits | 3369 | +53 | 92/131 | 77 | 366 |  |
| 51 | verify term deposit rates | 867 | -3828 | 57/82 | 81 | 428 |  |
| 52 | inspect term deposit quote | 15736 | +3942 | 22/26 | 121 | 552 |  |
| 53 | return from term deposit quote | 38 | -15 | 15/23 | 81 | 547 |  |
| 54 | restore home loans | 3386 | -843 | 69/88 | 89 | 570 |  |
| 55 | start search from rates | 15 | -5 | 14/20 | 65 | 587 |  |
| 56 | open savings search | 52 | -3 | 42/61 | 81 | 593 |  |
| 57 | inspect savings quote | 51 | -12 | 18/32 | 69 | 600 |  |
| 58 | return from savings quote | 39 | -16 | 16/21 | 85 | 598 |  |
| 59 | search Macquarie | 56 | -48 | 60/77 | 150 | 615 |  |
| 60 | verify Macquarie result | 15 | -5 | 16/16 | 16 | 606 | 1 errors |
| 61 | clear query and restore results | 69 | +13 | 26/32 | 93 | 620 |  |
| 62 | return from savings search | 3836 | -171 | 80/105 | 81 | 645 |  |
| 63 | start filter rollback | 16 | -5 | 13/28 | 77 | 614 | 29 errors |
| 64 | open mortgage filter draft | 22390 | -23 | 22/25 | 250 | 616 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 65 | open mortgage filter draft again | 46 | +1 |  |  | 636 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 66 | start save from rates | 22407 | -125 | 3/5 | 32 | 649 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | start compare from rates | 22308 | -128 | 37/47 | 150 | 685 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 68 | open savings profile | 15 | -4 | 24/29 | 150 | 694 |  |
| 69 | open savings features | 43 | -14 | 20/22 | 150 | 684 |  |
| 70 | require Card access | 37 | -18 | 12/15 | 81 | 689 |  |
| 71 | require PayID | 13452 | +13403 | 10/14 | 97 | 659 |  |
| 72 | require Unlimited transactions | 38 | -30 | 13/15 | 121 | 659 |  |
| 73 | require Bill payment | 13350 | -277 | 12/14 | 101 | 668 |  |
| 74 | save four savings features | 45 | -41 | 7/12 | 93 | 662 |  |
| 75 | open savings rate kinds | 15537 | +1653 | 22/26 | 150 | 666 |  |
| 76 | choose ongoing savings | 103 | +54 | 16/20 | 150 | 678 |  |
| 77 | reconcile saved savings matches | 6711 | -436 | 29/44 | 77 | 681 |  |
| 78 | narrow saved accounts to an empty search | 102 | -36 | 106/134 | 150 | 685 |  |
| 79 | reset empty savings view | 47 | -8 | 20/25 | 69 | 682 |  |
| 80 | open a priced matching account | 55 | +1 | 22/33 | 61 | 691 | 1 errors |
| 81 | restore audit profile | 14 | -6 | 14/23 | 57 | 690 |  |
| 82 | clear audit requirements | 46 | -17 | 38/56 | 85 | 691 |  |
| 83 | leave savings profile | 13189 | +1887 | 12/22 | 69 | 702 |  |
| 84 | restore home loans rates | 91 | +23 | 95/123 | 85 | 716 |  |
| 85 | cold start | 5285 | -1962 | 36/56 | 250 | 354 | 1 errors; start 1987ms |
| 86 | /browse | 2232 | +2208 | 19/25 | 150 | 472 | boot js-start 1513034, layout-mounted 1513230, hydrated 1513827, splash-hide 1513827, cache-read 1515664, core-ready 1515681, market-core 1515725, manifest 1518028, resolved 1518060, post-refresh-wait 1518670, rows-prepared 1530999, search-index-idle 1530999, detail-filters-idle 1530999, leading-requested 1530999, last-intent 1530999, last-pricing 1531436, leading-scoped 1532306, leading-page 1532306, pricing-ready 1532965, last-rows 1532965, rates-ready 1533734, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1095, filter-runs 2, filter-rows 37741, filter-yields 39, filter-ms 551, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 56 |
| 87 | /watchlist | 14 | -5 | 14/19 | 81 | 477 |  |
| 88 | /market | 6659 | +2100 | 20/34 | 69 | 546 |  |
| 89 | /tools | 2495 | -3424 | 21/28 | 350 | 262 | 1 errors |
| 90 | /trends | 19 | -1 | 17/29 | 150 | 227 |  |
| 91 | /search | 25 | 0 | 29/44 | 117 | 364 | boot js-start 1563435, layout-mounted 1563610, hydrated 1563795, splash-hide 1563795, cache-read 1565736, core-ready 1565755, rows-prepared 1566122, search-index-idle 1566122, detail-filters-idle 1566122, last-intent 1566122, manifest 1569223, resolved 1569253, post-refresh-wait 1569905, leading-requested 1585713, last-pricing 1585835, leading-scoped 1588348, leading-page 1588348, pricing-ready 1589097, last-rows 1589097, rates-ready 1589317, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2394, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 100, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 34 |
| 92 | /banks | 15 | -16 | 34/43 | 133 | 476 |  |
| 93 | /bank-behaviour | 15 | -3 | 24/34 | 93 | 483 |  |
| 94 | /bank-rates | 15 | -4541 | 6/7 | 150 | 554 |  |
| 95 | /categories | 17 | -8 | 32/42 | 105 | 587 |  |
| 96 | /catalogue | 15 | -4 | 33/44 | 93 | 574 |  |
| 97 | /compare | 15 | -3 | 12/14 | 150 | 572 |  |
| 98 | /matches | 14 | -5 | 34/48 | 85 | 574 |  |
| 99 | /calculator | 4468 | +4450 | 13/23 | 73 | 580 |  |
| 100 | /projections | 7979 | +7961 | 19/23 | 450 | 252 | 1 errors |
| 101 | /profile | 15 | -3 | 13/21 | 65 | 203 |  |
| 102 | /research | 21 | +3 | 21/32 | 81 | 316 |  |
| 103 | /rba | 2296 | +2276 | 15/20 | 117 | 341 |  |
| 104 | /rba-response | 16 | -4 | 22/31 | 81 | 336 |  |
| 105 | /settings | 16 | -2 | 18/27 | 65 | 340 |  |
| 106 | /about | 16 | -2 | 17/24 | 65 | 341 |  |
| 107 | /terms | 15 | -2 | 15/22 | 65 | 344 |  |
| 108 | /privacy | 17 | -1 |  |  | 343 |  |
| 109 | /third-party-notices | 16 | -3 | 15/25 | 65 | 346 |  |
| 110 | /node | 4389 | +4370 | 26/38 | 150 | 456 | boot js-start 1673115, layout-mounted 1673314, hydrated 1673594, splash-hide 1673594, cache-read 1676172, core-ready 1676210, manifest 1679789, resolved 1679820, post-refresh-wait 1680093, rows-prepared 1777303, search-index-idle 1777303, detail-filters-idle 1777303, leading-requested 1777303, last-intent 1777303, pricing-ready 1778293, last-catalogue 1778293, details-cache-read 1784092, suitability-built 1784093, rates-ready 1784222, pricing-starts 1 |
| 111 | /passthrough | 22 | +3 |  |  | 460 |  |
| 112 | /calculation-receipt | 2263 | +2244 | 27/39 | 129 | 465 |  |
| 113 | /rate-receipt | 16 | -3 | 6/9 | 69 | 460 |  |
| 114 | warm resume | 1256 | +495 | 5/5 | 150 | 464 |  |
| 115 | cold relaunch | 6423 | +672 | 35/52 | 250 | 329 | 1 errors; start 1337ms |
| 116 | about | 21 | +4 | 9/21 | 65 | 326 |  |
| 117 | audit screen | 38 | -18 | 115/219 | 65 | 332 |  |
| 118 | audit 0 min | 0 | 0 | 29/32 | 53 | 790 |  |
| 119 | audit 1 min | 0 | 0 | 764/858 | 113 | 808 | 80 errors |
| 120 | audit 2 min | 0 |  | 616/715 | 105 | 994 | 80 errors |
| 121 | audit 4 min | 0 | 0 | 860/1024 | 113 | 1251 | 80 errors |
| 122 | audit 5 min | 0 |  | 368/423 | 105 | 1162 | 80 errors |
| 123 | audit 7 min | 0 | 0 | 167/191 | 125 | 1219 | 80 errors |
| 124 | audit 8 min | 0 |  | 933/1053 | 113 | 1322 | 80 errors |
| 125 | audit 9 min | 0 | 0 | 801/929 | 109 | 1273 | 80 errors |
| 126 | audit 11 min | 0 |  | 168/199 | 101 | 1266 | 80 errors |
| 127 | audit 12 min | 0 | 0 | 372/445 | 105 | 1426 | 80 errors |
| 128 | audit 13 min | 0 | 0 | 874/973 | 113 | 1409 | 80 errors |
| 129 | audit 15 min | 0 |  | 139/176 | 34 | 1433 |  |
| 130 | audit 16 min | 0 | 0 | 119/150 | 61 | 1271 |  |
| 131 | audit 17 min | 0 | 0 | 33/51 | 69 | 1471 |  |
| 132 | audit finished | 0 | 0 | 97/166 | 73 | 1446 |  |
| 133 | audit result 1 | 0 | 0 |  |  | 1452 |  |
| 134 | audit result 2 | 0 | 0 |  |  | 1457 |  |
| 135 | audit result 3 | 0 | 0 |  |  | 1444 |  |
| 136 | audit result 4 | 0 | 0 |  |  | 1447 |  |
| 137 | audit result 5 | 0 | 0 |  |  | 1444 |  |
| 138 | audit result 6 | 0 | 0 |  |  | 1444 |  |
| 139 | audit result 7 | 0 | 0 |  |  | 1447 |  |
| 140 | audit result 8 | 0 | 0 |  |  | 1446 |  |
| 141 | audit result 9 | 0 | 0 |  |  | 1448 |  |
| 142 | audit result 10 | 0 | 0 |  |  | 1446 |  |
| 143 | audit result 11 | 0 | 0 |  |  | 1446 |  |
| 144 | audit result 12 | 0 | 0 |  |  | 1448 |  |
| 145 | about for debug log | 22 | +3 | 17/27 | 73 | 1281 |  |
| 146 | debug log screen | 20 | -26 | 112/210 | 57 | 1286 |  |
| 147 | debug log uploaded | 0 | 0 | 24/32 | 109 | 1534 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19531): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8252 for commandId: blur
```

## Errors

### 1 open app
```
12-17 01:49:20.123 E/australianrates(14642): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 01:55:59.436 E/australianrates(19531): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 01:57:38.933 E/FrameTracker(19531): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	... 19 more
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at B3.h.doFrame(SourceFile:1)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.os.Looper.loop(Looper.java:294)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 01:57:52.195 E/unknown:MountItemDispatcher(19531): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 80 open a priced matching account
```
12-17 02:01:44.181 E/FrameTracker(19531): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 85 cold start
```
12-17 02:02:26.954 E/australianrates(24232): Not starting debugger since process cannot load the jdwp agent.
```

### 89 /tools
```
12-17 02:03:17.318 E/australianrates(24934): Not starting debugger since process cannot load the jdwp agent.
```

### 100 /projections
```
12-17 02:05:07.082 E/australianrates(26368): Not starting debugger since process cannot load the jdwp agent.
```

### 115 cold relaunch
```
12-17 02:07:44.198 E/australianrates(28425): Not starting debugger since process cannot load the jdwp agent.
```

### 119 audit 1 min
```
12-17 02:09:03.167 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":17542,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":216.8,"liveStage:revision:verified:ms":47,"liveStage:Core asset:downloaded:ms":267.8,"liveStage:Core asset:hash-verified:ms":14.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":419.7,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":285.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":687.6,"liveStage:Details asset:downloaded:ms":2580.7,"liveStage:Details asset:hash-verified:ms":69.2,"liveStage:Details asset:native-inflated-and-…
12-17 02:09:03.170 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:09:03.170 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:09:03.170 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:09:03.170 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:09:03.170 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:09:03.170 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:09:03.170 E/unknown:ReactNative(28425): _next@1:597307
```

### 120 audit 2 min
```
12-17 02:10:20.693 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"journey-rates-savings-warm","label":"Rates: Savings accounts (warm)","kind":"journey","status":"fail","durationMs":3105.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1889.2,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1889.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":281.2952490001917,"backgroundSettleMs":801.3,"destinationReadinessMs":281.3,"backgroundTasks":"Product details, Search index availability","backMs":238.4,"firstBackMs":1…
12-17 02:10:20.695 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:10:20.695 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:10:20.695 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:10:20.695 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:10:20.695 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:10:20.695 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:10:20.695 E/unknown:ReactNative(28425): _next@1:597307
```

### 121 audit 4 min
```
12-17 02:12:02.081 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10022.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":95.1,"preActionWaitMs":660.6,"preActionQuietWindowReused":false,"preAc…
12-17 02:12:02.083 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:12:02.083 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:12:02.083 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:12:02.083 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:12:02.083 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:12:02.083 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:12:02.083 E/unknown:ReactNative(28425): _next@1:597307
```

### 122 audit 5 min
```
12-17 02:13:30.938 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1449.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C1003%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCash%20Management%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRev…
12-17 02:13:30.939 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:13:30.939 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:13:30.939 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:13:30.939 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:13:30.939 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:13:30.939 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:13:30.939 E/unknown:ReactNative(28425): _next@1:597307
```

### 123 audit 7 min
```
12-17 02:14:28.122 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":18999.8,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":341.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":46.2,"forwardWorkMs":46.2,"navigationCommitMs":0.1,"firstReadyFrameMs":46.2,"firstReadyFrameObserved":true,"readinessMs":46.2,"backgroundSettleMs":18611,"r…
12-17 02:14:28.123 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:14:28.123 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:14:28.123 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:14:28.123 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:14:28.123 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:14:28.123 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:14:28.123 E/unknown:ReactNative(28425): _next@1:597307
```

### 124 audit 8 min
```
12-17 02:15:35.403 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10100.1,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":9269.1,"preActionWaitMs":164.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions…
12-17 02:15:35.405 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:15:35.405 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:15:35.405 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:15:35.405 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:15:35.405 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:15:35.405 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:15:35.405 E/unknown:ReactNative(28425): _next@1:597307
```

### 125 audit 9 min
```
12-17 02:17:14.532 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10029.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":724.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":812.1,"firstReadyFrameObserved":false,"readinessMs":8489.7,"backgroundSettleMs":0…
12-17 02:17:14.533 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:17:14.533 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:17:14.533 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:17:14.533 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:17:14.533 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:17:14.533 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:17:14.533 E/unknown:ReactNative(28425): _next@1:597307
```

### 126 audit 11 min
```
12-17 02:18:55.004 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-repeat.sample.catalogue.3.product.lender.open","label":"sample.catalogue.3: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2100.9,"metrics":{"journeyId":"sample.catalogue.3.product.lender.open","journeyLabel":"sample.catalogue.3: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Hume%20Bank","expectedPath":"/bank/Hume%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"Hume Bank|6M_Online|TERM_DEPOSITS|Term Deposit Online 6M (Interest at Maturity):1:settled:history-deferred","renderRevisionAfter":"Hume Bank|6M_Online|TERM_DEPOSITS|Term Deposit Online 6M (Inte…
12-17 02:18:55.006 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:18:55.006 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:18:55.006 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:18:55.006 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:18:55.006 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:18:55.006 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:18:55.006 E/unknown:ReactNative(28425): _next@1:597307
```

### 127 audit 12 min
```
12-17 02:19:22.154 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1584.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C1003%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCash%20Management%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter"…
12-17 02:19:22.156 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:19:22.156 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:19:22.156 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:19:22.156 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:19:22.156 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:19:22.156 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:19:22.156 E/unknown:ReactNative(28425): _next@1:597307
```

### 128 audit 13 min
```
12-17 02:20:30.582 E/ReactNativeJS(28425): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqx7gqo-d1cbe4cc37449543","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":10279.3,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionMs":0.1,"preActionWaitMs":368,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-17 02:20:30.584 E/unknown:ReactNative(28425): ?anon_0_@1:3900655
12-17 02:20:30.584 E/unknown:ReactNative(28425): ?anon_0_@1:3906460
12-17 02:20:30.584 E/unknown:ReactNative(28425): SyntheticError@1:165307
12-17 02:20:30.584 E/unknown:ReactNative(28425): Wrapper@1:165822
12-17 02:20:30.584 E/unknown:ReactNative(28425): _callSuper@1:150686
12-17 02:20:30.584 E/unknown:ReactNative(28425): _construct@1:166170
12-17 02:20:30.584 E/unknown:ReactNative(28425): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 4 / 85 | 4 / 634 |

Visible tier observations: matched 58, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 6
Direct bank CDR product checks: read 347, bank response unavailable 1
CDR values within rate type and published term: value present 5088, retail scope differs 9, retail scope unverified 15, source payment conflict 27, retail payment corroborated 24, source payment unverified 438, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

