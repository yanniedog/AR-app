# App explorer: 1.0.559 (615)

**Real-use session FAIL vs 1.0.557: 2 broken, 14 friction, 6 slower**

- Broken: "verify term deposit rates" failed: UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible []
- Broken: Screen never settled on "open mortgage filter draft"
- Friction: 15.3 s loading capture window · loading samples at least 10.1 s apart on "open app"
- Friction: No reaction for at least 4.4 s after "open Rates from Market"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.4 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.6 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "open savings features"
- Friction: No reaction for at least 8.8 s after "require PayID"
- Friction: No reaction for at least 8.8 s after "require Bill payment"
- Friction: No reaction for at least 8.9 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "scroll lenders" content 0.8 s to 3.2 s
- Slower: "open bank behaviour" content 2.9 s to 6.9 s
- Slower: "start search from rates" content 0.0 s to 2.1 s
- Slower: Dropped frames 46% to 67% on "start filter rollback"
- Slower: "open savings features" content 2.6 s to 8.8 s
- Slower: "open savings features" reaction from 2.6 s to at least 4.5 s

**Initial Rates readiness:** 149.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 2 passed, 1 failed, 3 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 168 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 24
Baseline 1.0.557
**Audit live: outcome failed | 1314 s | audit log 897725 bytes (audit-log.txt) https://paste.c-net.org/079321f8-8521-1b0c-58cd-88a4ab389894 | debug log 5898881 bytes read from host https://paste.c-net.org/7b13eb27-f1cb-a2cf-3946-ccd943c1900e**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18566 | -3378 | 184/283 | 85 | 500 | 1 errors; start 2384ms |
| 2 | open Rates from Market | 10576 | -863 | 86/126 | 81 | 520 |  |
| 3 | open product | 90 | +39 | 17/27 | 101 | 530 |  |
| 4 | scroll product | 775 | 0 | 32/53 | 73 | 523 |  |
| 5 | scroll open fees and features | 777 | -14 | 30/57 | 65 | 523 |  |
| 6 | scroll open eligibility and constraints | 734 | -59 | 30/56 | 61 | 524 |  |
| 7 | scroll product sources | 3190 | +2384 | 54/83 | 69 | 592 |  |
| 8 | scroll past attributes to history | 782 | -17 | 28/51 | 73 | 636 |  |
| 9 | back to rates | 36 | -2336 | 16/24 | 69 | 644 |  |
| 10 | scroll rates 1 | 746 | -36 | 32/56 | 69 | 652 |  |
| 11 | scroll rates 2 | 789 | +37 | 23/36 | 85 | 637 |  |
| 12 | scroll rates back | 709 | +1 |  |  | 646 |  |
| 13 | restore rates list after scrolls | 18 | -4 | 13/20 | 65 | 691 |  |
| 14 | open lenders | 42 | -8 | 23/24 | 250 | 652 |  |
| 15 | scroll lenders | 3333 | +2483 | 19/23 | 101 | 686 | boot js-start 711322, layout-mounted 711980, cache-read 712238, hydrated 712320, splash-hide 712320, manifest 713432, resolved 713464, core-fetched 719289, core-saved 720257, market-core 720425, details-start 720515, details-fetched 727255, suitability-built 728510, details-saved 728596, post-refresh-wait 731090, refresh-done 732046, rows-prepared 744488, search-index-idle 744488, detail-filters-idle 744488, leading-requested 744488, last-intent 744488, last-pricing 744780, leading-scoped 748184, leading-page 748184, pricing-ready 860309, last-rows 860309, rates-ready 860931, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4885, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 61823, filter-runs 3, filter-rows 50535, filter-yields 40, filter-ms 638, sort-runs 1, sort-rows 2167, sort-yields 6, sort-ms 104 |
| 16 | back from lenders | 38 | -8 | 8/9 | 350 | 696 |  |
| 17 | switch to savings and see a priced account | 41 | -7 | 33/47 | 89 | 677 |  |
| 18 | open savings published catalogue from rates | 42 | +1 | 23/38 | 101 | 672 |  |
| 19 | back from savings catalogue | 39 | -1 | 18/31 | 85 | 688 |  |
| 20 | switch to term deposits and see a priced offer | 3112 | +46 | 61/92 | 69 | 712 |  |
| 21 | open td published catalogue from rates | 36 | -2 | 24/35 | 89 | 703 |  |
| 22 | back from td catalogue | 46 | -17 | 22/29 | 85 | 721 |  |
| 23 | switch to home loans | 37 | -5 | 9/14 | 57 | 748 |  |
| 24 | open filters | 43 | +4 | 23/27 | 150 | 762 |  |
| 25 | close filters | 42 | -2 | 9/10 | 200 | 775 |  |
| 26 | open market from rates changes | 45 | -9 | 30/47 | 81 | 727 |  |
| 27 | return to rates after changes | 35 | -5 | 16/24 | 109 | 734 |  |
| 28 | open market | 50 | +2 | 23/34 | 81 | 738 |  |
| 29 | open bank behaviour | 4507 | +4461 | 23/37 | 81 | 752 |  |
| 30 | compare responses to cuts | 42 | -6650 | 7/14 | 57 | 746 |  |
| 31 | return from bank behaviour | 42 | +3 | 22/31 | 85 | 748 |  |
| 32 | open bank response fact sheet | 41 | -2328 | 37/58 | 73 | 747 |  |
| 33 | verify and dismiss native bank response share | 15 | 0 | 7/10 | 150 | 746 |  |
| 34 | return from bank response fact sheet | 41 | -3 | 12/23 | 57 | 746 |  |
| 35 | open rba | 2638 | -182 | 65/86 | 73 | 760 |  |
| 36 | scroll rba | 753 | -45 | 28/56 | 73 | 754 |  |
| 37 | back from rba | 37 | -6 | 11/20 | 53 | 756 |  |
| 38 | collapse market movers before sharing | 41 | -19 | 8/14 | 57 | 753 |  |
| 39 | open customer benefit ranks | 42 | -8 | 8/14 | 48 | 755 |  |
| 40 | collapse customer benefit before sharing | 41 | -3 | 6/14 | 48 | 754 |  |
| 41 | verify and dismiss native Market changes share | 16 | 0 | 26/54 | 113 | 756 |  |
| 42 | scroll market | 727 | -97 | 15/27 | 65 | 754 |  |
| 43 | open saved | 33 | -12 | 13/28 | 61 | 756 |  |
| 44 | open saved bonus planner | 36 | -6 | 6/15 | 57 | 756 |  |
| 45 | inspect savings switch costs | 33 | -6 | 11/14 | 61 | 756 |  |
| 46 | collapse savings switch costs | 33 | -12 | 8/15 | 48 | 757 |  |
| 47 | return to rates | 36 | -10 | 20/30 | 85 | 769 |  |
| 48 | verify Income Plus rate history | 160 | -3017 | 17/26 | 200 | 231 | 1 errors |
| 49 | start category switch | 97 | +53 | 101/154 | 89 | 318 | boot js-start 1075280, layout-mounted 1076122, hydrated 1076782, splash-hide 1076782, cache-read 1078413, core-ready 1078437, manifest 1081918, resolved 1081950, rows-prepared 1082468, search-index-idle 1082468, detail-filters-idle 1082468, leading-requested 1082468, last-intent 1082468, last-pricing 1083919, leading-scoped 1086835, leading-page 1086835, pricing-ready 1087284, last-rows 1087284, rates-ready 1087467, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2786, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 92, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 25 |
| 50 | open term deposits | 6155 | +2786 | 97/163 | 73 | 433 |  |
| 51 | verify term deposit rates | 788 | -79 | 31/52 | 69 | 539 | UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible [] |
| 52 | start search from rates | 18 | +3 | 69/120 | 77 | 557 |  |
| 53 | open savings search | 51 | -1 | 40/54 | 73 | 564 |  |
| 54 | inspect savings quote | 42 | -9 | 20/32 | 73 | 572 |  |
| 55 | return from savings quote | 39 | 0 | 12/23 | 65 | 571 |  |
| 56 | search Macquarie | 154 | +98 | 51/61 | 150 | 588 |  |
| 57 | verify Macquarie result | 15 | 0 | 12/16 | 16 | 580 | 1 errors |
| 58 | clear query and restore results | 49 | -20 | 23/30 | 81 | 594 |  |
| 59 | return from savings search | 3569 | -267 | 67/92 | 73 | 631 |  |
| 60 | start filter rollback | 15 | -1 | 14/21 | 57 | 652 | 29 errors |
| 61 | open mortgage filter draft | 22317 | -73 | 20/25 | 200 | 617 | no settle; 1 UI dump failures |
| 62 | open mortgage filter draft again | 36 | -10 |  |  | 649 |  |
| 63 | select fixed in draft | 43 |  | 13/18 | 101 | 653 |  |
| 64 | discard unsaved filter draft | 50 |  | 6/8 | 150 | 659 |  |
| 65 | verify fixed was not applied | 44 |  | 22/25 | 113 | 670 |  |
| 66 | close verified filter draft | 44 |  | 8/9 | 93 | 676 |  |
| 67 | start save from rates | 16 | -22391 | 1/1 | 16 | 652 |  |
| 68 | open unsaved rate | 55 |  | 18/28 | 77 | 655 |  |
| 69 | save a rate | 46 |  | 22/22 | 200 | 647 |  |
| 70 | keep alerts off | 36 |  | 3/4 | 150 | 643 |  |
| 71 | leave saved product | 38 |  | 12/21 | 77 | 654 |  |
| 72 | restart with a saved rate | 9737 |  | 117/176 | 93 | 384 | 1 errors; start 2376ms |
| 73 | verify saved rate after restart | 43 |  | 30/51 | 85 | 323 |  |
| 74 | dismiss update before saved product | 14 |  |  |  | 322 |  |
| 75 | open product from saved rates | 37 |  | 15/26 | 133 | 377 |  |
| 76 | remove saved rate | 60 |  | 10/17 | 44 | 405 |  |
| 77 | leave removed product | 38 |  | 16/25 | 73 | 463 |  |
| 78 | follow browse rates recovery | 13093 |  | 77/122 | 73 | 500 |  |
| 79 | start compare from rates | 19 | -22289 | 15/24 | 65 | 545 |  |
| 80 | enter selection mode | 42 |  | 10/14 | 53 | 574 |  |
| 81 | select first comparison rate | 53 |  | 10/14 | 61 | 561 |  |
| 82 | select second comparison rate | 51 |  | 11/15 | 73 | 572 |  |
| 83 | open two-rate comparison | 41 |  | 20/32 | 117 | 588 |  |
| 84 | return from two-rate comparison | 36 |  | 19/29 | 85 | 594 |  |
| 85 | open savings profile | 14 | -1 | 10/25 | 69 | 595 |  |
| 86 | open savings features | 6723 | +6680 | 19/26 | 150 | 598 |  |
| 87 | require Card access | 31 | -6 | 12/14 | 81 | 620 |  |
| 88 | require PayID | 11019 | -2433 | 10/14 | 65 | 599 |  |
| 89 | require Unlimited transactions | 37 | -1 | 13/16 | 73 | 596 |  |
| 90 | require Bill payment | 11196 | -2154 | 14/16 | 85 | 612 |  |
| 91 | save four savings features | 39 | -6 | 11/14 | 125 | 634 |  |
| 92 | open savings rate kinds | 11088 | -4449 | 22/26 | 150 | 629 |  |
| 93 | choose ongoing savings | 42 | -61 | 18/21 | 97 | 629 |  |
| 94 | reconcile saved savings matches | 15256 | +8545 | 42/58 | 65 | 647 | boot js-start 1256773, layout-mounted 1257395, hydrated 1257707, splash-hide 1257707, cache-read 1262589, core-ready 1262626, market-core 1262697, manifest 1264088, resolved 1264115, post-refresh-wait 1265367, details-cache-read 1303485, suitability-built 1303486, rows-prepared 1317791, search-index-idle 1317791, detail-filters-idle 1317791, leading-requested 1317791, last-intent 1317791, last-pricing 1318815, leading-scoped 1321422, leading-page 1321422, pricing-ready 1438349, rates-ready 1438349, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2256, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 29833 |
| 95 | narrow saved accounts to an empty search | 75 | -27 | 109/127 | 125 | 649 |  |
| 96 | reset empty savings view | 38 | -9 | 16/24 | 73 | 654 | 1 errors |
| 97 | open a priced matching account | 58 | +3 | 21/35 | 69 | 651 | 1 errors |
| 98 | restore audit profile | 14 | 0 | 16/28 | 57 | 640 |  |
| 99 | clear audit requirements | 47 | +1 | 33/62 | 61 | 639 |  |
| 100 | leave savings profile | 10983 | -2206 | 12/24 | 48 | 647 |  |
| 101 | restore home loans rates | 117 | +26 | 111/165 | 77 | 660 |  |
| 102 | cold start | 4395 | -890 | 30/47 | 200 | 293 | 1 errors; start 1364ms |
| 103 | /browse | 19 | -2213 | 17/25 | 117 | 422 | boot js-start 1508941, layout-mounted 1509117, hydrated 1509215, splash-hide 1509215, cache-read 1511309, core-ready 1511351, market-core 1511405, manifest 1512934, resolved 1513055, post-refresh-wait 1513627, rows-prepared 1524110, search-index-idle 1524110, detail-filters-idle 1524110, leading-requested 1524110, last-intent 1524110, last-pricing 1524452, leading-scoped 1525172, leading-page 1525172, pricing-ready 1525706, last-rows 1525706, rates-ready 1525985, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1011, filter-runs 2, filter-rows 37741, filter-yields 26, filter-ms 144, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 60 |
| 104 | /watchlist | 14 | 0 | 13/24 | 48 | 500 |  |
| 105 | /market | 4392 | -2267 | 18/39 | 53 | 548 |  |
| 106 | /tools | 15 | -2480 | 13/25 | 61 | 552 |  |
| 107 | /trends | 15 | -4 | 21/34 | 77 | 546 |  |
| 108 | /search | 14 | -11 | 27/39 | 89 | 573 |  |
| 109 | /banks | 19 | +4 | 28/43 | 85 | 613 |  |
| 110 | /bank-behaviour | 14 | -1 | 24/36 | 93 | 603 |  |
| 111 | /bank-rates | 12 | -3 | 18/31 | 65 | 621 |  |
| 112 | /categories | 18 | +1 | 38/53 | 73 | 606 |  |
| 113 | /catalogue | 12 | -3 | 30/48 | 93 | 631 |  |
| 114 | /compare | 14 | -1 | 15/18 | 89 | 621 |  |
| 115 | /matches | 12 | -2 | 36/55 | 81 | 641 |  |
| 116 | /calculator | 16 | -4452 | 14/27 | 65 | 623 |  |
| 117 | /projections | 14 | -7965 | 21/31 | 69 | 631 |  |
| 118 | /profile | 13 | -2 | 16/28 | 65 | 632 |  |
| 119 | /research | 12 | -9 | 22/33 | 69 | 669 |  |
| 120 | /rba | 14 | -2282 | 14/28 | 57 | 667 |  |
| 121 | /rba-response | 14 | -2 | 16/32 | 53 | 657 |  |
| 122 | /settings | 11 | -5 | 27/46 | 57 | 673 |  |
| 123 | /about | 13 | -3 | 13/26 | 57 | 670 |  |
| 124 | /terms | 12 | -3 | 13/24 | 61 | 703 |  |
| 125 | /privacy | 12 | -5 | 1/2 | 16 | 692 |  |
| 126 | /third-party-notices | 13 | -3 | 12/26 | 61 | 700 |  |
| 127 | /node | 12 | -4377 | 32/43 | 73 | 702 |  |
| 128 | /passthrough | 13 | -9 | 32/46 | 97 | 709 |  |
| 129 | /calculation-receipt | 11 | -2252 | 15/27 | 57 | 702 |  |
| 130 | /rate-receipt | 12 | -4 | 9/11 | 57 | 722 |  |
| 131 | warm resume | 471 | -785 | 6/6 | 57 | 706 |  |
| 132 | cold relaunch | 4110 | -2313 | 34/48 | 250 | 314 | 1 errors; start 1326ms |
| 133 | about | 12 | -9 | 14/24 | 65 | 309 |  |
| 134 | audit screen | 34 | -4 | 96/228 | 57 | 318 |  |
| 135 | audit 0 min | 0 | 0 | 24/30 | 117 | 780 |  |
| 136 | audit 2 min | 0 | 0 | 1202/1420 | 101 | 963 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 184/190 | 93 | 1022 | 80 errors |
| 138 | audit 5 min | 0 | 0 | 356/404 | 105 | 1077 | 80 errors |
| 139 | audit 6 min | 0 |  | 604/731 | 97 | 1132 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 328/406 | 89 | 1259 | 76 errors |
| 141 | audit 8 min | 0 | 0 | 185/220 | 113 | 1179 | 80 errors |
| 142 | audit 10 min | 0 |  | 810/951 | 105 | 1153 | 80 errors |
| 143 | audit 11 min | 0 | 0 | 22/23 | 44 | 1185 | 19 errors |
| 144 | audit 12 min | 0 | 0 | 143/160 | 89 | 1143 | 80 errors |
| 145 | audit 13 min | 0 | 0 | 367/423 | 105 | 1237 | 80 errors |
| 146 | audit 14 min | 0 |  | 524/646 | 97 | 1252 | 80 errors |
| 147 | audit 15 min | 0 | 0 | 333/421 | 93 | 1391 | 80 errors |
| 148 | audit 16 min | 0 | 0 | 137/162 | 105 | 1304 | 76 errors |
| 149 | audit 17 min | 0 | 0 | 410/471 | 101 | 1344 | 80 errors |
| 150 | audit 19 min | 0 |  | 541/651 | 105 | 1300 | 80 errors |
| 151 | audit 21 min | 0 |  | 126/165 | 48 | 1318 |  |
| 152 | audit 22 min | 0 |  | 36/53 | 65 | 1325 |  |
| 153 | audit finished | 0 | 0 | 89/164 | 69 | 1302 |  |
| 154 | audit result 1 | 0 | 0 |  |  | 1299 |  |
| 155 | audit result 2 | 0 | 0 |  |  | 1298 |  |
| 156 | audit result 3 | 0 | 0 |  |  | 1299 |  |
| 157 | audit result 4 | 0 | 0 |  |  | 1300 |  |
| 158 | audit result 5 | 0 | 0 |  |  | 1298 |  |
| 159 | audit result 6 | 0 | 0 |  |  | 1301 |  |
| 160 | audit result 7 | 0 | 0 |  |  | 1299 |  |
| 161 | audit result 8 | 0 | 0 |  |  | 1299 |  |
| 162 | audit result 9 | 0 | 0 |  |  | 1302 |  |
| 163 | audit result 10 | 0 | 0 |  |  | 1300 |  |
| 164 | audit result 11 | 0 | 0 |  |  | 1302 |  |
| 165 | audit result 12 | 0 | 0 |  |  | 1301 |  |
| 166 | about for debug log | 14 | -8 | 17/28 | 65 | 1325 |  |
| 167 | debug log screen | 19 | -1 | 104/227 | 57 | 1316 |  |
| 168 | debug log uploaded | 0 | 0 | 28/32 | 113 | 1372 |  |

## Fatal lines
```
60 E/unknown:MountItemDispatcher(19598): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6434 for commandId: blur
```

## Errors

### 1 open app
```
12-17 03:05:57.551 E/australianrates(15005): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 03:12:00.992 E/australianrates(19598): Not starting debugger since process cannot load the jdwp agent.
```

### 57 verify Macquarie result
```
12-17 03:13:18.371 E/FrameTracker(19598): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 60 start filter rollback
```
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	... 19 more
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at B3.h.doFrame(SourceFile:1)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.os.Looper.loop(Looper.java:294)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 03:13:30.999 E/unknown:MountItemDispatcher(19598): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-17 03:15:02.938 E/australianrates(22085): Not starting debugger since process cannot load the jdwp agent.
```

### 96 reset empty savings view
```
12-17 03:18:29.377 E/FrameTracker(22085): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 97 open a priced matching account
```
12-17 03:18:33.321 E/FrameTracker(22085): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 102 cold start
```
12-17 03:19:15.913 E/australianrates(25432): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
12-17 03:24:11.172 E/australianrates(29119): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 2 min
```
12-17 03:25:24.325 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13295.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":200.2,"liveStage:revision:verified:ms":78.2,"liveStage:Core asset:downloaded:ms":361.7,"liveStage:Core asset:hash-verified:ms":9.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":307,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":191.8,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":578.2,"liveStage:Details asset:downloaded:ms":1911,"liveStage:Details asset:hash-verified:ms":50.8,"liveStage:Details asset:native-inflated-and-text-…
12-17 03:25:24.327 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:25:24.327 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:25:24.327 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:25:24.327 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:25:24.327 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:25:24.327 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:25:24.327 E/unknown:ReactNative(29119): _next@1:597307
```

### 137 audit 4 min
```
12-17 03:28:00.474 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10258,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-17","actionMs":0.2,"preActionWaitMs":662.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-17 03:28:00.476 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:28:00.476 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:28:00.476 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:28:00.476 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:28:00.476 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:28:00.476 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:28:00.476 E/unknown:ReactNative(29119): _next@1:597307
```

### 138 audit 5 min
```
12-17 03:28:53.214 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10033.8,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":661.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-17 03:28:53.215 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:28:53.215 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:28:53.215 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:28:53.215 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:28:53.215 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:28:53.215 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:28:53.215 E/unknown:ReactNative(29119): _next@1:597307
```

### 139 audit 6 min
```
12-17 03:30:07.197 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":10017.4,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":37.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":994.7,"firstReadyFrameObserved":false,"readinessMs":8969.6,"backgroundSettleMs":0,"backgro…
12-17 03:30:07.199 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:30:07.199 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:30:07.199 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:30:07.199 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:30:07.199 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:30:07.199 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:30:07.199 E/unknown:ReactNative(29119): _next@1:597307
```

### 140 audit 7 min
```
12-17 03:31:20.045 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":962.2,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":257,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":38.4,"forwardWorkMs":38.4,"navigationCommitMs":0,"firstReadyFrameMs":38.4,"firstReadyFram…
12-17 03:31:20.046 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:31:20.046 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:31:20.046 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:31:20.046 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:31:20.046 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:31:20.046 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:31:20.046 E/unknown:ReactNative(29119): _next@1:597307
```

### 141 audit 8 min
```
12-17 03:32:20.412 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1367.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/AAA%20FINANCIAL%20CORPORATION%7CSMSF_Residential%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Residential","expectedPath":"/product/AAA%20FINANCIAL%20CORPORATION%7CSMSF_Residential%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Residential","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter"…
12-17 03:32:20.413 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:32:20.413 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:32:20.413 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:32:20.413 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:32:20.413 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:32:20.413 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:32:20.413 E/unknown:ReactNative(29119): _next@1:597307
```

### 142 audit 10 min
```
12-17 03:33:20.878 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":8928.4,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":8261.1,"preActionWaitMs":0.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1…
12-17 03:33:20.879 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:33:20.879 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:33:20.879 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:33:20.879 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:33:20.879 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:33:20.879 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:33:20.879 E/unknown:ReactNative(29119): _next@1:597307
```

### 143 audit 11 min
```
12-17 03:35:54.575 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10029.4,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":665.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-17 03:35:54.577 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:35:54.577 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:35:54.577 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:35:54.577 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:35:54.577 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:35:54.577 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:35:54.577 E/unknown:ReactNative(29119): _next@1:597307
```

### 144 audit 12 min
```
12-17 03:36:05.353 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.rates.search.filter.provider.first","label":"route.rates: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":10022.4,"metrics":{"journeyId":"route.rates.search.filter.provider.first","journeyLabel":"route.rates: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":22,"actionRevisionAfter":23,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-15","actionMs":0.1,"preActionWaitMs":659,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries…
12-17 03:36:05.354 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:36:05.354 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:36:05.354 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:36:05.354 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:36:05.354 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:36:05.354 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:36:05.354 E/unknown:ReactNative(29119): _next@1:597307
```

### 145 audit 13 min
```
12-17 03:37:14.903 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":10071.4,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":28,"actionRevisionAfter":29,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.1,"preActionWaitMs":668.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActi…
12-17 03:37:14.904 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:37:14.904 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:37:14.904 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:37:14.904 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:37:14.904 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:37:14.904 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:37:14.904 E/unknown:ReactNative(29119): _next@1:597307
```

### 146 audit 14 min
```
12-17 03:38:31.918 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":10020.3,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"2026-12-17:103#AAA FINANCIAL CORPORATION|SMSF_Residential|RESIDENTIAL_MORTGAGES|SMSF Residential|2#MA Money|91bdf4c5-fb95-460f-8480-b23b3f06e50e|RESIDENTIAL_MORTGAGES|SMSF Residential Home Loan – Prime","actionMs":746,"preActionWaitMs":0.8,"preActionQuietWindowR…
12-17 03:38:31.919 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:38:31.919 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:38:31.919 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:38:31.919 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:38:31.919 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:38:31.919 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:38:31.919 E/unknown:ReactNative(29119): _next@1:597307
```

### 147 audit 15 min
```
12-17 03:39:33.455 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1369.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/AAA%20FINANCIAL%20CORPORATION%7CSMSF_Residential%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Residential","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"render…
12-17 03:39:33.456 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:39:33.456 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:39:33.456 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:39:33.456 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:39:33.456 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:39:33.456 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:39:33.456 E/unknown:ReactNative(29119): _next@1:597307
```

### 148 audit 16 min
```
12-17 03:40:35.678 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1583.8,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/AAA%20FINANCIAL%20CORPORATION%7CSMSF_Residential%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Residential","expectedPath":"/product/AAA%20FINANCIAL%20CORPORATION%7CSMSF_Residential%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Residential","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17…
12-17 03:40:35.680 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:40:35.680 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:40:35.680 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:40:35.680 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:40:35.680 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:40:35.680 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:40:35.680 E/unknown:ReactNative(29119): _next@1:597307
```

### 149 audit 17 min
```
12-17 03:41:25.959 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":8749.6,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-17 03:41:25.962 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:41:25.962 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:41:25.962 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:41:25.962 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:41:25.962 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:41:25.962 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:41:25.962 E/unknown:ReactNative(29119): _next@1:597307
```

### 150 audit 19 min
```
12-17 03:42:45.925 E/ReactNativeJS(29119): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqzxr6s-14f0121b11636908","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10015.5,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":116.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1342.8,"firstReadyFrameObserved":false,"r…
12-17 03:42:45.926 E/unknown:ReactNative(29119): ?anon_0_@1:3900655
12-17 03:42:45.926 E/unknown:ReactNative(29119): ?anon_0_@1:3906460
12-17 03:42:45.926 E/unknown:ReactNative(29119): SyntheticError@1:165307
12-17 03:42:45.926 E/unknown:ReactNative(29119): Wrapper@1:165822
12-17 03:42:45.926 E/unknown:ReactNative(29119): _callSuper@1:150686
12-17 03:42:45.926 E/unknown:ReactNative(29119): _construct@1:166170
12-17 03:42:45.926 E/unknown:ReactNative(29119): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 4 / 85 | 4 / 634 |

Visible tier observations: matched 52
List-to-detail quotes: Mortgage matched, Savings matched, TD unverified
Historical changes: selected tier core delta matches 6
Direct bank CDR product checks: read 348
CDR values within rate type and published term: value present 5088, retail scope differs 9, retail scope unverified 15, source payment conflict 27, retail payment corroborated 24, source payment unverified 439, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify term deposit rates: No visible product rows, UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible []
- restore home loans: Checkpoint missing
- open app: No visible product rows

