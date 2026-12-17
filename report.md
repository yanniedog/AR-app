# App explorer: 1.0.554 (610)

**Real-use session ATTENTION vs 1.0.553: 0 broken, 8 friction, 4 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.3 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: Dropped frames 49% to 64% on "open savings published catalogue from rates"
- Slower: Dropped frames 50% to 73% on "back from savings catalogue"
- Slower: Dropped frames 41% to 57% on "start search from rates"
- Slower: Dropped frames 27% to 42% on "open unsaved rate"

**Initial Rates readiness:** 31.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.553
**Audit live: outcome failed | 863 s | audit log 880869 bytes (audit-log.txt) https://paste.c-net.org/f3bb367a-1ccd-6334-abe7-f5dc1ff0333f | debug log 5933215 bytes read from host https://paste.c-net.org/0c9b0559-9ee3-e570-7813-63c32e5d4efe**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13338 | -12 | 105/238 | 73 | 531 | 1 errors; start 1874ms |
| 2 | open Rates from Market | 5725 | -363 | 52/111 | 65 | 508 |  |
| 3 | open product | 39 | +11 | 12/31 | 61 | 535 | boot js-start 669867, layout-mounted 670141, cache-read 670285, hydrated 670587, splash-hide 670587, manifest 671532, resolved 671596, core-fetched 675870, core-saved 676355, market-core 676471, details-start 676602, details-fetched 681434, suitability-built 682376, details-saved 682451, post-refresh-wait 684251, refresh-done 684958, rows-prepared 693479, search-index-idle 693479, detail-filters-idle 693479, leading-requested 693479, last-intent 693479, last-pricing 693791, leading-scoped 696094, leading-page 696094, pricing-ready 701571, last-rows 701571, rates-ready 701786, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 481, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7434, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 83, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 4 | scroll product | 728 | +2 | 20/67 | 53 | 529 |  |
| 5 | scroll open fees and features | 735 | +12 | 20/66 | 53 | 529 |  |
| 6 | scroll open eligibility and constraints | 777 | +47 | 19/70 | 48 | 530 |  |
| 7 | scroll product sources | 3241 | +2492 | 37/106 | 57 | 690 |  |
| 8 | scroll past attributes to history | 731 | -26 | 23/63 | 57 | 649 |  |
| 9 | back to rates | 36 | +2 | 13/24 | 53 | 647 |  |
| 10 | scroll rates 1 | 733 | -39 | 30/65 | 61 | 667 |  |
| 11 | scroll rates 2 | 735 | -33 | 21/52 | 65 | 678 |  |
| 12 | scroll rates back | 697 | +9 |  |  | 670 |  |
| 13 | restore rates list after scrolls | 10 | -1 | 10/26 | 40 | 686 |  |
| 14 | open lenders | 31 | +2 | 21/28 | 105 | 681 |  |
| 15 | scroll lenders | 809 | -88 | 25/28 | 101 | 681 |  |
| 16 | back from lenders | 32 | +7 | 5/8 | 125 | 686 |  |
| 17 | switch to savings and see a priced account | 29 | +3 | 22/55 | 61 | 698 |  |
| 18 | open savings published catalogue from rates | 29 | +3 | 23/36 | 89 | 700 |  |
| 19 | back from savings catalogue | 32 | +2 | 22/30 | 97 | 719 |  |
| 20 | switch to term deposits and see a priced offer | 64 | +39 | 29/66 | 53 | 741 |  |
| 21 | open td published catalogue from rates | 30 | +4 | 21/41 | 77 | 729 |  |
| 22 | back from td catalogue | 35 | +10 | 20/36 | 69 | 749 |  |
| 23 | switch to home loans | 36 | +10 | 7/14 | 48 | 792 |  |
| 24 | open filters | 32 | +5 | 22/30 | 150 | 794 |  |
| 25 | close filters | 26 | 0 | 9/11 | 81 | 795 |  |
| 26 | open market from rates changes | 30 | -5 | 19/51 | 53 | 787 |  |
| 27 | return to rates after changes | 30 | +3 | 18/28 | 93 | 744 |  |
| 28 | open market | 29 | -7 | 16/36 | 73 | 744 |  |
| 29 | open bank behaviour | 33 | +2 | 14/35 | 81 | 757 |  |
| 30 | compare responses to cuts | 38 | +5 | 5/15 | 32 | 754 |  |
| 31 | return from bank behaviour | 32 | +6 | 18/37 | 73 | 752 |  |
| 32 | open bank response fact sheet | 36 | +10 | 23/59 | 61 | 756 |  |
| 33 | verify and dismiss native bank response share | 12 | +2 | 11/23 | 101 | 754 |  |
| 34 | return from bank response fact sheet | 32 | 0 | 10/27 | 57 | 755 |  |
| 35 | open rba | 2447 | +42 | 37/78 | 48 | 769 |  |
| 36 | scroll rba | 745 | 0 | 20/68 | 53 | 763 |  |
| 37 | back from rba | 31 | 0 | 8/19 | 48 | 763 |  |
| 38 | collapse market movers before sharing | 61 | +34 | 6/16 | 40 | 760 |  |
| 39 | open customer benefit ranks | 25 | 0 | 7/18 | 44 | 763 |  |
| 40 | collapse customer benefit before sharing | 29 | +2 | 5/15 | 44 | 761 |  |
| 41 | verify and dismiss native Market changes share | 16 | +7 | 16/65 | 77 | 764 |  |
| 42 | scroll market | 719 | +3 | 8/35 | 40 | 762 |  |
| 43 | open saved | 27 | 0 | 12/39 | 53 | 763 |  |
| 44 | open saved bonus planner | 32 | +6 | 7/15 | 36 | 762 |  |
| 45 | inspect savings switch costs | 27 | -3 | 7/15 | 48 | 764 |  |
| 46 | collapse savings switch costs | 29 | +1 | 5/16 | 36 | 764 |  |
| 47 | return to rates | 28 | -3 | 18/32 | 81 | 768 |  |
| 48 | verify Income Plus rate history | 43 | -10 | 21/40 | 150 | 265 | 1 errors |
| 49 | start category switch | 14 | +4 | 116/244 | 61 | 450 | boot js-start 1014856, layout-mounted 1015333, hydrated 1016076, splash-hide 1016076, cache-read 1017409, core-ready 1017427, rows-prepared 1020916, search-index-idle 1020916, detail-filters-idle 1020916, leading-requested 1020916, last-intent 1020916, last-pricing 1021621, manifest 1022201, resolved 1022230, leading-scoped 1023711, leading-page 1023711, pricing-ready 1024096, last-rows 1024096, rates-ready 1024419, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 2, pricing-scope-ms 1802, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37741, filter-yields 6, filter-ms 174, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 21 |
| 50 | open term deposits | 2920 | -886 | 47/117 | 57 | 500 |  |
| 51 | verify term deposit rates | 726 | +18 | 31/69 | 57 | 548 |  |
| 52 | inspect term deposit quote | 38 | +6 | 15/33 | 61 | 565 |  |
| 53 | return from term deposit quote | 34 | +6 | 12/28 | 81 | 562 |  |
| 54 | restore home loans | 2785 | +2 | 29/69 | 61 | 585 |  |
| 55 | start search from rates | 14 | +3 | 13/23 | 40 | 621 |  |
| 56 | open savings search | 39 | +3 | 25/56 | 65 | 651 |  |
| 57 | inspect savings quote | 28 | +3 | 13/34 | 46 | 638 |  |
| 58 | return from savings quote | 33 | +1 | 9/25 | 57 | 604 |  |
| 59 | search Macquarie | 53 | -70 | 40/49 | 125 | 617 |  |
| 60 | verify Macquarie result | 12 | -3 | 13/15 | 17 | 608 | 1 errors |
| 61 | clear query and restore results | 44 | +13 | 17/32 | 57 | 620 | 1 errors |
| 62 | return from savings search | 30 | -5 | 13/22 | 48 | 632 |  |
| 63 | start filter rollback | 13 | 0 | 14/31 | 44 | 653 | 29 errors |
| 64 | open mortgage filter draft | 29 | -2 | 24/31 | 133 | 656 |  |
| 65 | select fixed in draft | 30 | +2 | 12/13 | 93 | 662 |  |
| 66 | discard unsaved filter draft | 30 | -4 | 7/9 | 150 | 640 |  |
| 67 | verify fixed was not applied | 31 | -3 | 19/25 | 133 | 648 |  |
| 68 | close verified filter draft | 30 | +1 | 8/9 | 97 | 657 |  |
| 69 | start save from rates | 11 | +2 | 0/1 | 11 | 655 |  |
| 70 | open unsaved rate | 37 | +1 | 14/33 | 61 | 659 |  |
| 71 | save a rate | 32 | -4 | 20/22 | 150 | 653 |  |
| 72 | keep alerts off | 31 | -5 | 4/5 | 109 | 652 |  |
| 73 | leave saved product | 37 | +9 | 10/26 | 69 | 657 |  |
| 74 | restart with a saved rate | 6022 | +181 | 66/138 | 81 | 328 | 1 errors; start 2512ms |
| 75 | verify saved rate after restart | 29 | -9 | 26/64 | 65 | 331 |  |
| 76 | dismiss update before saved product | 11 | +2 |  |  | 315 |  |
| 77 | open product from saved rates | 45 | +19 | 12/26 | 113 | 366 |  |
| 78 | remove saved rate | 42 | +8 | 7/16 | 40 | 454 |  |
| 79 | leave removed product | 32 | +1 | 11/24 | 46 | 464 |  |
| 80 | follow browse rates recovery | 8866 | -407 | 45/118 | 61 | 545 |  |
| 81 | start compare from rates | 11 | -1 | 10/28 | 48 | 581 | boot js-start 1146473, layout-mounted 1146838, hydrated 1147734, splash-hide 1147734, cache-read 1150117, core-ready 1150179, market-core 1150322, manifest 1151413, resolved 1151460, post-refresh-wait 1151900, details-cache-read 1187492, suitability-built 1187492, rows-prepared 1199535, search-index-idle 1199535, detail-filters-idle 1199535, leading-requested 1199535, last-intent 1199535, last-pricing 1200490, leading-scoped 1202110, leading-page 1202110, pricing-ready 1208985, last-rows 1208985, rates-ready 1209229, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 530, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7818, filter-runs 2, filter-rows 37741, filter-yields 20, filter-ms 102, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 82 | enter selection mode | 35 | +3 | 8/18 | 48 | 583 |  |
| 83 | select first comparison rate | 30 | +1 | 11/14 | 57 | 603 |  |
| 84 | select second comparison rate | 32 | +1 | 8/17 | 48 | 598 |  |
| 85 | open two-rate comparison | 35 | +2 | 18/37 | 117 | 613 |  |
| 86 | return from two-rate comparison | 29 | -6 | 19/35 | 77 | 620 |  |
| 87 | open savings profile | 10 | -2 | 8/26 | 48 | 620 |  |
| 88 | open savings features | 24 | -2 | 22/24 | 117 | 617 |  |
| 89 | require Card access | 25 | -2 | 11/18 | 69 | 649 |  |
| 90 | require PayID | 4319 | -9 | 10/16 | 53 | 637 |  |
| 91 | require Unlimited transactions | 24 | -3 | 12/17 | 85 | 632 |  |
| 92 | require Bill payment | 4265 | -8 | 12/16 | 69 | 649 |  |
| 93 | save four savings features | 32 | +6 | 7/14 | 85 | 647 |  |
| 94 | open savings rate kinds | 6444 | -128 | 21/27 | 125 | 654 |  |
| 95 | choose ongoing savings | 29 | +3 | 14/20 | 97 | 654 |  |
| 96 | reconcile saved savings matches | 2118 | -4 | 26/65 | 53 | 668 |  |
| 97 | narrow saved accounts to an empty search | 65 | -54 | 85/114 | 105 | 670 |  |
| 98 | reset empty savings view | 26 | -7 | 10/20 | 85 | 667 |  |
| 99 | open a priced matching account | 2189 | +20 | 23/43 | 53 | 677 | 2 errors |
| 100 | restore audit profile | 11 | +2 | 7/26 | 48 | 675 |  |
| 101 | clear audit requirements | 30 | +6 | 22/66 | 48 | 677 |  |
| 102 | leave savings profile | 8602 | -2 | 8/27 | 48 | 660 |  |
| 103 | restore home loans rates | 11 | -3 | 37/85 | 61 | 676 |  |
| 104 | cold start | 1294 | -16 | 23/55 | 150 | 314 | 1 errors; start 1042ms |
| 105 | /browse | 16 | +2 | 19/33 | 85 | 482 | boot js-start 1341800, layout-mounted 1341919, hydrated 1341973, splash-hide 1341973, cache-read 1343416, core-ready 1343427, market-core 1343462, manifest 1344485, resolved 1344499, post-refresh-wait 1344743, rows-prepared 1353439, search-index-idle 1353439, detail-filters-idle 1353439, leading-requested 1353439, last-intent 1353439, last-pricing 1353676, leading-scoped 1354197, leading-page 1354197, pricing-ready 1354645, last-rows 1354645, rates-ready 1354808, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 773, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 84, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 106 | /watchlist | 10 | 0 | 8/21 | 34 | 545 |  |
| 107 | /market | 2125 | -25 | 9/34 | 44 | 554 |  |
| 108 | /tools | 49 | +24 | 17/34 | 250 | 308 | 1 errors |
| 109 | /trends | 10 | 0 | 14/36 | 61 | 223 |  |
| 110 | /search | 12 | -1 | 33/52 | 85 | 466 | boot js-start 1379784, layout-mounted 1379914, hydrated 1379914, splash-hide 1379914, cache-read 1381443, core-ready 1381455, rows-prepared 1381629, search-index-idle 1381629, detail-filters-idle 1381629, last-intent 1381629, manifest 1384811, resolved 1384831, post-refresh-wait 1385063, leading-requested 1399945, last-pricing 1400029, leading-scoped 1400918, leading-page 1400918, pricing-ready 1401399, last-rows 1401399, rates-ready 1402266, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 971, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37741, filter-yields 4, filter-ms 65, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 745 |
| 111 | /banks | 14 | +1 | 24/36 | 81 | 522 |  |
| 112 | /bank-behaviour | 10 | 0 | 23/39 | 93 | 597 |  |
| 113 | /bank-rates | 10 | 0 | 12/31 | 48 | 621 |  |
| 114 | /categories | 13 | 0 | 25/44 | 77 | 640 |  |
| 115 | /catalogue | 10 | 0 | 26/51 | 81 | 630 |  |
| 116 | /compare | 10 | 0 | 12/21 | 89 | 627 |  |
| 117 | /matches | 10 | +1 | 20/48 | 73 | 622 |  |
| 118 | /calculator | 43 | +12 | 16/32 | 150 | 290 | 1 errors |
| 119 | /projections | 43 | -6462 | 15/29 | 350 | 283 | 2 errors |
| 120 | /profile | 10 | 0 | 9/26 | 46 | 244 |  |
| 121 | /research | 10 | -1 | 13/34 | 44 | 268 |  |
| 122 | /rba | 10 | 0 | 8/26 | 65 | 348 |  |
| 123 | /rba-response | 10 | 0 | 12/33 | 53 | 358 |  |
| 124 | /settings | 11 | +1 | 10/25 | 48 | 351 |  |
| 125 | /about | 10 | 0 | 7/27 | 48 | 351 |  |
| 126 | /terms | 10 | +1 | 6/28 | 42 | 353 |  |
| 127 | /privacy | 10 | 0 |  |  | 357 |  |
| 128 | /third-party-notices | 10 | 0 | 9/27 | 38 | 358 |  |
| 129 | /node | 2127 | +14 | 20/38 | 133 | 509 | boot js-start 1483097, layout-mounted 1483235, hydrated 1483235, splash-hide 1483235, cache-read 1484920, core-ready 1484944, manifest 1487572, resolved 1487602, post-refresh-wait 1488462, rows-prepared 1573013, search-index-idle 1573013, detail-filters-idle 1573013, leading-requested 1573013, last-intent 1573013, pricing-ready 1573480, last-catalogue 1573480, details-cache-read 1577017, suitability-built 1577018, rates-ready 1577139, pricing-starts 1 |
| 130 | /passthrough | 2133 | -17 | 24/64 | 69 | 514 |  |
| 131 | /calculation-receipt | 10 | +1 | 8/28 | 44 | 518 |  |
| 132 | /rate-receipt | 10 | 0 | 4/12 | 48 | 531 |  |
| 133 | warm resume | 540 | +107 | 2/4 | 48 | 526 | start 299ms |
| 134 | cold relaunch | 1301 | -33 | 27/53 | 150 | 312 | 1 errors; start 991ms |
| 135 | about | 11 | +2 | 8/25 | 57 | 316 |  |
| 136 | audit screen | 25 | +2 | 68/256 | 46 | 321 |  |
| 137 | audit 0 min | 0 | 0 | 18/23 | 89 | 797 |  |
| 138 | audit 2 min | 0 | 0 | 1429/1859 | 89 | 1025 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 695/960 | 77 | 1291 | 80 errors |
| 140 | audit 5 min | 0 |  | 80/118 | 89 | 1160 | 57 errors |
| 141 | audit 6 min | 0 | 0 | 844/1093 | 89 | 1190 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 817/1086 | 85 | 1364 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 212/286 | 77 | 1459 | 38 errors |
| 144 | audit 10 min | 0 | 0 | 180/240 | 93 | 1335 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 695/931 | 85 | 1303 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 127/178 | 40 | 1333 |  |
| 147 | audit 14 min | 0 | 0 | 24/32 | 69 | 1481 |  |
| 148 | audit finished | 0 | 0 | 71/220 | 53 | 1290 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1284 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1285 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1280 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1284 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1282 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1282 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1284 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1282 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1286 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1284 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1287 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1285 |  |
| 161 | about for debug log | 13 | +1 | 15/33 | 48 | 1308 |  |
| 162 | debug log screen | 12 | +1 | 58/254 | 36 | 1313 |  |
| 163 | debug log uploaded | 0 | 0 | 24/33 | 61 | 1555 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19658): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9342 for commandId: blur
```

## Errors

### 1 open app
```
12-17 00:03:01.633 E/australianrates(15095): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 00:08:46.284 E/australianrates(19658): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 00:10:03.272 E/FrameTracker(19658): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 61 clear query and restore results
```
12-17 00:10:04.778 E/FrameTracker(19658): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	... 19 more
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at B3.h.doFrame(SourceFile:1)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.os.Looper.loop(Looper.java:294)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 00:10:12.999 E/unknown:MountItemDispatcher(19658): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 00:10:58.212 E/australianrates(21823): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-17 00:13:34.990 E/FrameTracker(21823): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-17 00:13:38.718 E/FrameTracker(21823): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 00:14:14.112 E/australianrates(24805): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 00:14:52.131 E/australianrates(25375): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 00:16:23.313 E/australianrates(26622): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 00:16:35.384 E/australianrates(26915): Not starting debugger since process cannot load the jdwp agent.
12-17 00:16:36.352 E/unknown:StateWrapperImpl(26915): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-17 00:18:52.165 E/australianrates(28847): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 00:19:57.101 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10436.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":340,"liveStage:revision:verified:ms":49.9,"liveStage:Core asset:downloaded:ms":161.5,"liveStage:Core asset:hash-verified:ms":4.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":303,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":142.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":465.6,"liveStage:Details asset:downloaded:ms":1480.3,"liveStage:Details asset:hash-verified:ms":27.4,"liveStage:Details asset:native-inflated-and-tex…
12-17 00:19:57.102 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:19:57.102 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:19:57.102 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:19:57.102 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:19:57.102 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:19:57.102 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:19:57.102 E/unknown:ReactNative(28847): _next@1:597307
```

### 139 audit 4 min
```
12-17 00:22:26.453 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-first-pass.route.product.product.open","label":"route.product: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1642.7,"metrics":{"journeyId":"route.product.product.open","journeyLabel":"route.product: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":537.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,…
12-17 00:22:26.454 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:22:26.454 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:22:26.454 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:22:26.454 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:22:26.454 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:22:26.454 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:22:26.454 E/unknown:ReactNative(28847): _next@1:597307
```

### 140 audit 5 min
```
12-17 00:24:00.786 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1366.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…
12-17 00:24:00.787 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:24:00.787 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:24:00.787 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:24:00.787 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:24:00.787 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:24:00.787 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:24:00.787 E/unknown:ReactNative(28847): _next@1:597307
```

### 141 audit 6 min
```
12-17 00:24:37.904 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-first-pass.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (first-pass)","kind":"journey","status":"fail","durationMs":10006.4,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"option…
12-17 00:24:37.905 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:24:37.905 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:24:37.905 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:24:37.905 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:24:37.905 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:24:37.905 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:24:37.905 E/unknown:ReactNative(28847): _next@1:597307
```

### 142 audit 8 min
```
12-17 00:26:38.153 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":6788.1,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":31,"actionRevisionAfter":32,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-13","actionMs":76.7,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQu…
12-17 00:26:38.155 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:26:38.155 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:26:38.155 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:26:38.155 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:26:38.155 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:26:38.155 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:26:38.155 E/unknown:ReactNative(28847): _next@1:597307
```

### 143 audit 9 min
```
12-17 00:28:24.786 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-repeat.route.outlook.outlook.open","label":"route.outlook: outlook.open (repeat)","kind":"journey","status":"fail","durationMs":1229.8,"metrics":{"journeyId":"route.outlook.outlook.open","journeyLabel":"route.outlook: outlook.open","iteration":"warm","passId":"repeat","scenarioId":"route.outlook","semanticActionId":"outlook.open","depth":0,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":85.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":485.2,"forwardWorkMs":485.2,"navigationCommitMs":0,"firstReadyFrameMs":485.2,"firstReadyFrameObserved":true,"readinessMs":485.2,"backgroundSettl…
12-17 00:28:24.787 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:28:24.787 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:28:24.787 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:28:24.787 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:28:24.787 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:28:24.787 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:28:24.787 E/unknown:ReactNative(28847): _next@1:597307
```

### 144 audit 10 min
```
12-17 00:28:49.153 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1383.7,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C8f46d7ad-ed48-49a5-a13f-783d3f1102a5%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0"…
12-17 00:28:49.154 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:28:49.154 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:28:49.154 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:28:49.154 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:28:49.154 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:28:49.154 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:28:49.154 E/unknown:ReactNative(28847): _next@1:597307
```

### 145 audit 12 min
```
12-17 00:29:43.427 E/ReactNativeJS(28847): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqtbbx3-7bc6681d7df9e5a3","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":7047.1,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6383.6,"preActionWaitMs":0.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observed…
12-17 00:29:43.428 E/unknown:ReactNative(28847): ?anon_0_@1:3900682
12-17 00:29:43.428 E/unknown:ReactNative(28847): ?anon_0_@1:3906487
12-17 00:29:43.428 E/unknown:ReactNative(28847): SyntheticError@1:165307
12-17 00:29:43.428 E/unknown:ReactNative(28847): Wrapper@1:165822
12-17 00:29:43.428 E/unknown:ReactNative(28847): _callSuper@1:150686
12-17 00:29:43.428 E/unknown:ReactNative(28847): _construct@1:166170
12-17 00:29:43.428 E/unknown:ReactNative(28847): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 54
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

