# App explorer: 1.0.537 (593)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 11 friction, 18 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "back from lenders"
- Friction: No reaction for at least 6.8 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.7 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 11.0 s after "require PayID"
- Friction: No reaction for at least 11.0 s after "require Bill payment"
- Friction: No reaction for at least 11.0 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.1 s after "leave savings profile"
- Slower: "back to rates" content 2.4 s to 7.8 s
- Slower: "back from lenders" content 2.6 s to 9.0 s
- Slower: "back from lenders" reaction from 2.6 s to at least 4.6 s
- Slower: Dropped frames 43% to 70% on "return to rates"
- Slower: Dropped frames 57% to 76% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 2.4 s to 14.2 s
- Slower: "open term deposits" content 2.7 s to 6.1 s
- Slower: "inspect term deposit quote" content 2.5 s to 13.1 s
- Slower: "inspect term deposit quote" reaction from 2.5 s to at least 6.8 s
- Slower: "restore home loans" content 3.2 s to 5.2 s
- Slower: "open savings search" content 2.8 s to 4.6 s
- Slower: "open unsaved rate" content 0.0 s to 2.6 s
- Slower: "return from two-rate comparison" content 2.3 s to 9.3 s
- Slower: "return from two-rate comparison" reaction from 2.3 s to at least 4.7 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.3 s
- Slower: "require PayID" content 0.0 s to 16.0 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.4 s
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 106.1 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 8.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 23
Baseline 1.0.511
**Audit live: outcome failed | 1110 s | audit log 895701 bytes (audit-log.txt) https://paste.c-net.org/5286e6e7-ae30-6ccf-eec3-b03051cca0e7 | debug log 5936380 bytes read from host https://paste.c-net.org/4b93e348-bbb1-0f4d-6581-61c076320b9c**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17623 | -37069 | 196/268 | 81 | 349 | 1 errors; start 2857ms |
| 2 | open Rates from Market | 47 |  | 116/162 | 101 | 429 |  |
| 3 | open product | 43 | -12 | 13/24 | 150 | 441 |  |
| 4 | scroll product | 791 | +67 | 36/55 | 73 | 424 |  |
| 5 | scroll open fees and features | 845 |  | 30/53 | 69 | 435 |  |
| 6 | scroll open eligibility and constraints | 770 |  | 33/55 | 73 | 401 |  |
| 7 | scroll product sources | 793 | -32 | 60/80 | 81 | 466 |  |
| 8 | scroll past attributes to history | 716 |  | 27/49 | 85 | 521 |  |
| 9 | back to rates | 4611 | +4553 | 17/23 | 65 | 508 |  |
| 10 | scroll rates 1 | 5717 | +4868 | 48/66 | 81 | 503 | boot js-start 935123, layout-mounted 935918, cache-read 936034, hydrated 936156, splash-hide 936156, manifest 937289, resolved 937768, core-fetched 943990, core-saved 945177, details-start 945541, details-fetched 949763, suitability-built 951133, post-refresh-wait 952437, rows-prepared 960663, search-index-idle 960663, detail-filters-idle 960663, leading-requested 960663, last-intent 960663, last-pricing 961533, leading-scoped 965709, leading-page 965709, details-saved 971672, refresh-done 975262, pricing-ready 1040726, last-rows 1040726, rates-ready 1041258, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 319, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 20112, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 190, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 56 |
| 11 | scroll rates 2 | 780 | -20 | 20/32 | 69 | 531 |  |
| 12 | scroll rates back | 698 | -1 |  |  | 521 |  |
| 13 | restore rates list after scrolls | 15 |  | 16/28 | 73 | 541 |  |
| 14 | open lenders | 44 | +3 | 20/25 | 250 | 534 |  |
| 15 | scroll lenders | 975 | +92 | 20/22 | 150 | 534 |  |
| 16 | back from lenders | 6899 | +6857 | 8/9 | 150 | 544 |  |
| 17 | switch to savings and see a priced account | 40 | -11 | 52/75 | 85 | 547 |  |
| 18 | open savings published catalogue from rates | 37 |  | 26/35 | 109 | 553 |  |
| 19 | back from savings catalogue | 41 |  | 24/29 | 89 | 565 |  |
| 20 | switch to term deposits and see a priced offer | 41 | -7 | 85/116 | 85 | 582 |  |
| 21 | open td published catalogue from rates | 38 |  | 24/36 | 85 | 585 |  |
| 22 | back from td catalogue | 44 |  | 20/30 | 101 | 598 |  |
| 23 | switch to home loans | 2370 | +2315 | 9/11 | 73 | 631 |  |
| 24 | open filters | 38 | -48 | 23/26 | 150 | 628 |  |
| 25 | close filters | 34 | -37 | 8/9 | 109 | 630 |  |
| 26 | open market from rates changes | 40 |  | 15/26 | 73 | 626 |  |
| 27 | return to rates after changes | 35 |  | 20/32 | 89 | 669 |  |
| 28 | open market | 54 | +10 | 16/28 | 65 | 669 |  |
| 29 | open bank behaviour | 36 |  | 16/30 | 150 | 658 |  |
| 30 | compare responses to cuts | 42 |  | 10/14 | 77 | 653 |  |
| 31 | return from bank behaviour | 36 |  | 23/30 | 101 | 679 |  |
| 32 | open bank response fact sheet | 46 |  | 63/94 | 81 | 652 |  |
| 33 | verify and dismiss native bank response share | 15 |  | 9/13 | 150 | 661 |  |
| 34 | return from bank response fact sheet | 37 |  | 15/22 | 81 | 689 |  |
| 35 | open rba | 2635 | -14 | 63/78 | 65 | 675 |  |
| 36 | scroll rba | 738 | -72 | 30/53 | 69 | 677 |  |
| 37 | back from rba | 47 | -5 | 11/19 | 65 | 707 |  |
| 38 | collapse market movers before sharing | 37 |  | 8/13 | 69 | 683 |  |
| 39 | collapse customer benefit before sharing | 43 |  | 6/13 | 57 | 689 |  |
| 40 | verify and dismiss native Market changes share | 14 |  | 28/55 | 69 | 680 |  |
| 41 | scroll market | 792 | +35 | 25/42 | 77 | 679 |  |
| 42 | open saved | 45 | -9 | 8/18 | 65 | 681 |  |
| 43 | return to rates | 49 | -1 | 23/33 | 69 | 723 |  |
| 44 | verify Income Plus rate history | 50 | -12 | 264/349 | 85 | 291 | 1 errors |
| 45 | start category switch | 14 | -38 | 92/135 | 85 | 315 |  |
| 46 | open term deposits | 49 | +4 | 95/130 | 85 | 331 | boot js-start 1313393, layout-mounted 1314460, hydrated 1315456, cache-read 1316301, core-ready 1317124, splash-hide 1317385, manifest 1320155, resolved 1320610, details-cache-read 1329291, suitability-built 1329291, post-refresh-wait 1329904, rows-prepared 1333668, search-index-idle 1333668, detail-filters-idle 1333668, leading-requested 1333668, last-intent 1333668, last-pricing 1334479, leading-scoped 1338135, leading-page 1338135, pricing-ready 1344359, last-rows 1344359, rates-ready 1347974, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 149, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 5, pricing-scope-ms 10106, filter-ms 775, sort-runs 1, sort-rows 3058, sort-yields 6, sort-ms 320 |
| 47 | verify term deposit rates | 849 | +127 | 35/54 | 73 | 414 |  |
| 48 | inspect term deposit quote | 9046 | +8991 | 33/55 | 81 | 415 |  |
| 49 | return from term deposit quote | 38 | -12 | 12/20 | 77 | 417 |  |
| 50 | restore home loans | 39 | -4 | 68/96 | 77 | 435 |  |
| 51 | start search from rates | 16 | -32 | 19/26 | 101 | 470 |  |
| 52 | open savings search | 39 | -13 | 53/83 | 85 | 453 |  |
| 53 | inspect savings quote | 42 | -39 | 38/57 | 73 | 463 |  |
| 54 | return from savings quote | 41 | -4 | 16/23 | 77 | 461 |  |
| 55 | search Macquarie | 161 | -3435 | 59/71 | 150 | 479 |  |
| 56 | verify Macquarie result | 26 | +10 | 14/15 | 16 | 471 | 1 errors |
| 57 | clear query and restore results | 38 | -6 | 29/41 | 85 | 486 |  |
| 58 | return from savings search | 46 | 0 | 13/20 | 65 | 492 |  |
| 59 | start filter rollback | 15 | -32 | 18/29 | 69 | 505 | 29 errors |
| 60 | open mortgage filter draft | 40 | +2 | 23/23 | 400 | 505 |  |
| 61 | select fixed in draft | 37 | -4 | 12/14 | 109 | 511 |  |
| 62 | discard unsaved filter draft | 38 | -5 | 6/7 | 200 | 507 |  |
| 63 | verify fixed was not applied | 36 | -9 | 20/23 | 200 | 511 |  |
| 64 | close verified filter draft | 35 | -5 | 7/8 | 121 | 511 |  |
| 65 | start save from rates | 14 | -37 | 0/1 | 10 | 507 |  |
| 66 | open unsaved rate | 39 | 0 | 17/26 | 81 | 524 |  |
| 67 | save a rate | 36 |  | 29/35 | 150 | 518 |  |
| 68 | keep alerts off | 34 |  | 4/5 | 150 | 518 |  |
| 69 | leave saved product | 43 |  | 16/23 | 89 | 524 |  |
| 70 | restart with a saved rate | 6126 |  | 56/85 | 101 | 266 | 1 errors; start 5754ms |
| 71 | verify saved rate after restart | 51 |  | 25/37 | 150 | 229 |  |
| 72 | dismiss update before saved product | 15 |  |  |  | 319 |  |
| 73 | open product from saved rates | 48 |  | 202/283 | 77 | 421 |  |
| 74 | remove saved rate | 4622 |  | 6/13 | 46 | 415 |  |
| 75 | leave removed product | 43 |  | 7/11 | 85 | 406 |  |
| 76 | follow browse rates recovery | 53 |  | 109/147 | 85 | 431 |  |
| 77 | start compare from rates | 15 | -41 | 20/25 | 97 | 458 | boot js-start 1479652, layout-mounted 1480438, hydrated 1480632, cache-read 1481887, core-ready 1482712, splash-hide 1482773, manifest 1485034, resolved 1486004, post-refresh-wait 1486142, details-cache-read 1527091, suitability-built 1527092, rows-prepared 1545283, search-index-idle 1545283, detail-filters-idle 1545283, leading-requested 1545283, last-intent 1545283, last-pricing 1546261, leading-scoped 1549630, leading-page 1549630, pricing-ready 1558014, last-rows 1558014, rates-ready 1558587, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 197, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10608, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 203, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 46 |
| 78 | enter selection mode | 38 | -2 | 10/15 | 61 | 463 |  |
| 79 | select first comparison rate | 42 | -9 | 11/14 | 48 | 463 |  |
| 80 | select second comparison rate | 38 | -8 | 12/17 | 69 | 500 |  |
| 81 | open two-rate comparison | 40 | -8 | 22/31 | 150 | 493 |  |
| 82 | return from two-rate comparison | 7030 | +6984 | 20/29 | 97 | 498 |  |
| 83 | open savings profile | 13 | -44 | 17/25 | 81 | 489 |  |
| 84 | open savings features | 56 | +11 | 19/22 | 300 | 486 |  |
| 85 | require Card access | 34 | -61 | 10/15 | 97 | 493 |  |
| 86 | require PayID | 13122 | +13075 | 13/15 | 77 | 533 |  |
| 87 | require Unlimited transactions | 36 |  | 12/15 | 93 | 534 |  |
| 88 | require Bill payment | 13321 |  | 12/15 | 81 | 514 |  |
| 89 | save four savings features | 36 |  | 10/13 | 121 | 523 |  |
| 90 | open savings rate kinds | 13220 |  | 21/25 | 150 | 552 |  |
| 91 | choose ongoing savings | 43 |  | 23/24 | 105 | 541 |  |
| 92 | reconcile saved savings matches | 6720 |  | 35/55 | 81 | 563 |  |
| 93 | narrow saved accounts to an empty search | 76 |  | 112/139 | 150 | 558 |  |
| 94 | reset empty savings view | 41 |  | 21/27 | 69 | 564 |  |
| 95 | open a priced matching account | 38 |  | 26/39 | 65 | 552 | 1 errors |
| 96 | restore audit profile | 14 | -36 | 16/27 | 65 | 544 |  |
| 97 | clear audit requirements | 41 | +25 | 35/58 | 69 | 544 |  |
| 98 | leave savings profile | 13317 |  | 15/25 | 69 | 560 |  |
| 99 | restore home loans rates | 19 |  | 101/135 | 81 | 563 |  |
| 100 | cold start | 4414 | -5421 | 21/27 | 250 | 264 | 1 errors; start 4169ms |
| 101 | /browse | 16 | -2350 | 23/28 | 200 | 355 | boot js-start 1746876, layout-mounted 1747094, hydrated 1747250, cache-read 1748463, core-ready 1749250, splash-hide 1749325, manifest 1750950, resolved 1751482, post-refresh-wait 1751619, rows-prepared 1759729, search-index-idle 1759729, detail-filters-idle 1759729, leading-requested 1759729, last-intent 1759729, last-pricing 1759955, leading-scoped 1760821, leading-page 1760821, pricing-ready 1761473, last-rows 1761473, rates-ready 1762115, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 25, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1240, filter-runs 2, filter-rows 37601, filter-yields 18, filter-ms 500, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 48 |
| 102 | /watchlist | 14 | -40 | 3/3 | 42 | 407 |  |
| 103 | /market | 8819 | +8777 | 12/20 | 69 | 428 |  |
| 104 | /tools | 83 | +24 | 17/23 | 350 | 238 | 1 errors |
| 105 | /trends | 15 | -6272 | 21/32 | 150 | 228 |  |
| 106 | /search | 17 | -28 | 28/37 | 150 | 353 | boot js-start 1796353, layout-mounted 1796523, hydrated 1796719, cache-read 1797952, core-ready 1798786, rows-prepared 1798960, search-index-idle 1798960, detail-filters-idle 1798960, last-intent 1798960, splash-hide 1798969, manifest 1801280, resolved 1801528, post-refresh-wait 1802172, leading-requested 1819998, last-pricing 1820180, leading-scoped 1821403, leading-page 1821403, pricing-ready 1822518, last-rows 1822518, rates-ready 1822864, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1585, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 194, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 59 |
| 107 | /banks | 19 | -20 | 25/33 | 133 | 411 |  |
| 108 | /bank-behaviour | 15 |  | 23/33 | 101 | 408 |  |
| 109 | /bank-rates | 19 | -26 | 10/12 | 65 | 464 |  |
| 110 | /categories | 22 | -43 | 30/38 | 101 | 463 |  |
| 111 | /catalogue | 14 | -44 | 28/36 | 117 | 459 |  |
| 112 | /compare | 15 | -50 | 10/15 | 121 | 461 |  |
| 113 | /matches | 16 | -44 | 36/50 | 85 | 462 |  |
| 114 | /calculator | 63 | +2 | 19/25 | 150 | 276 | 1 errors |
| 115 | /projections | 3592 | +3542 | 13/15 | 850 | 240 | 1 errors |
| 116 | /profile | 14 | -32 | 10/21 | 57 | 199 |  |
| 117 | /research | 19 | -28 | 20/30 | 73 | 309 |  |
| 118 | /rba | 2280 | +2205 | 14/19 | 109 | 332 |  |
| 119 | /rba-response | 14 | -38 | 17/31 | 81 | 340 |  |
| 120 | /settings | 14 | -43 | 17/24 | 65 | 342 |  |
| 121 | /about | 14 | -29 | 13/24 | 65 | 343 |  |
| 122 | /terms | 15 | -38 | 14/23 | 73 | 341 |  |
| 123 | /privacy | 15 | -33 |  |  | 336 |  |
| 124 | /third-party-notices | 13 | -32 | 12/24 | 69 | 340 |  |
| 125 | /node | 22 | -20 | 25/35 | 150 | 349 | boot js-start 1910205, layout-mounted 1910396, hydrated 1910675, cache-read 1911952, core-ready 1912779, splash-hide 1912859, manifest 1914562, resolved 1914678, post-refresh-wait 1914895, rows-prepared 2010858, search-index-idle 2010858, detail-filters-idle 2010858, leading-requested 2010858, last-intent 2010858, pricing-ready 2011340, last-catalogue 2011340, details-cache-read 2014406, suitability-built 2014407, rates-ready 2014509, pricing-starts 1 |
| 126 | /passthrough | 22 | -31 |  |  | 389 |  |
| 127 | /calculation-receipt | 14 | -36 | 20/32 | 85 | 403 |  |
| 128 | /rate-receipt | 13 | -31 | 6/10 | 81 | 408 |  |
| 129 | warm resume | 834 | -298 | 4/5 | 69 | 408 | start 458ms |
| 130 | cold relaunch | 4588 | -346 | 19/30 | 250 | 264 | 1 errors; start 4196ms |
| 131 | about | 14 | -41 | 13/22 | 69 | 221 |  |
| 132 | audit screen | 39 | -2 | 109/211 | 65 | 315 |  |
| 133 | audit 0 min | 0 | 0 | 22/27 | 113 | 508 |  |
| 134 | audit 1 min | 0 | 0 | 702/821 | 109 | 643 | 80 errors |
| 135 | audit 3 min | 0 |  | 826/945 | 109 | 840 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 687/813 | 105 | 997 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 309/365 | 105 | 925 | 80 errors |
| 138 | audit 6 min | 0 |  | 361/420 | 105 | 920 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 200/226 | 121 | 913 | 80 errors |
| 140 | audit 8 min | 0 | 0 | 936/1059 | 117 | 963 | 80 errors |
| 141 | audit 10 min | 0 |  | 84/93 | 105 | 930 | 76 errors |
| 142 | audit 11 min | 0 | 0 | 931/1075 | 105 | 1045 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 351/406 | 97 | 1136 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 171/197 | 121 | 1055 | 80 errors |
| 145 | audit 15 min | 0 |  | 814/952 | 113 | 1108 | 80 errors |
| 146 | audit 17 min | 0 | 0 | 180/225 | 48 | 1116 |  |
| 147 | audit 18 min | 0 | 0 | 22/27 | 89 | 1181 |  |
| 148 | audit finished | 0 | 0 | 79/145 | 69 | 1028 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1026 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1025 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1037 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1026 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1028 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1026 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1026 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1035 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1030 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1031 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1030 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1029 |  |
| 161 | about for debug log | 17 | -5125 | 20/34 | 61 | 1040 |  |
| 162 | debug log screen | 19 | -7 | 118/214 | 61 | 1059 |  |
| 163 | debug log uploaded | 0 | 0 | 25/30 | 113 | 1156 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20959): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8326 for commandId: blur
```

## Errors

### 1 open app
```
12-13 22:39:47.704 E/australianrates(16496): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-13 22:46:06.184 E/australianrates(20959): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-13 22:47:53.312 E/FrameTracker(20959): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	... 19 more
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at B3.h.doFrame(SourceFile:1)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.os.Handler.handleCallback(Handler.java:958)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.os.Looper.loop(Looper.java:294)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.os.Looper.loopOnce(Looper.java:205)
12-13 22:48:04.117 E/unknown:MountItemDispatcher(20959): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-13 22:48:52.293 E/australianrates(23140): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-13 22:52:33.509 E/FrameTracker(23140): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-13 22:53:20.422 E/australianrates(26428): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-13 22:54:09.947 E/australianrates(27058): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-13 22:55:46.780 E/australianrates(28316): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-13 22:56:03.935 E/australianrates(28552): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-13 22:58:30.392 E/australianrates(30509): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 1 min
```
12-13 22:59:43.565 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13275.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":204.8,"liveStage:revision:verified:ms":49.9,"liveStage:Core asset:downloaded:ms":381.7,"liveStage:Core asset:hash-verified:ms":18.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":315.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":238.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":606.7,"liveStage:Details asset:downloaded:ms":1349.4,"liveStage:Details asset:hash-verified:ms":30,"liveStage:Details asset:native-inflated-and-…
12-13 22:59:43.567 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 22:59:43.567 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 22:59:43.567 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 22:59:43.567 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 22:59:43.567 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 22:59:43.567 E/unknown:ReactNative(30509): _construct@1:165451
12-13 22:59:43.567 E/unknown:ReactNative(30509): _next@1:596500
```

### 135 audit 3 min
```
12-13 23:01:02.941 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3715.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2939.7,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2939.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":2821.2700730003417,"backgroundSettleMs":448.6,"destinationReadinessMs":2821.3,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":35,"firstBackMs":35,"firstBackDestination":"/performance-audit","originReadinessMs":31.9,"backDestination":"/performan…
12-13 23:01:02.960 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:01:02.960 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:01:02.960 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:01:02.960 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:01:02.960 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:01:02.960 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:01:02.960 E/unknown:ReactNative(30509): _next@1:596500
```

### 136 audit 4 min
```
12-13 23:02:50.369 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10036.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-9","actionMs":133.8,"preActionWaitMs":669.9,"preActionQuietWindowReused":fa…
12-13 23:02:50.370 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:02:50.370 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:02:50.370 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:02:50.370 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:02:50.370 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:02:50.370 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:02:50.370 E/unknown:ReactNative(30509): _next@1:596500
```

### 137 audit 5 min
```
12-13 23:04:11.892 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2466.7,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/IMB%20Bank","expectedPath":"/bank/IMB%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"IMB Bank|TSA-22-2|TRANS_AND_SAVINGS_ACCOUNTS|Reward Saver Kick Start:2:settled:history-deferred","renderRevisionAfter":"IMB Bank|TSA-22-2|TRANS_AND_SAVINGS_ACCOUNTS|Reward Saver Kick St…
12-13 23:04:11.893 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:04:11.893 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:04:11.893 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:04:11.893 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:04:11.893 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:04:11.893 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:04:11.893 E/unknown:ReactNative(30509): _next@1:596500
```

### 138 audit 6 min
```
12-13 23:04:49.580 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1439.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/IMB%20Bank%7CTSA-22-2%7CTRANS_AND_SAVINGS_ACCOUNTS%7CReward%20Saver%20Kick%20Start","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderR…
12-13 23:04:49.581 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:04:49.581 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:04:49.581 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:04:49.581 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:04:49.581 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:04:49.581 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:04:49.581 E/unknown:ReactNative(30509): _next@1:596500
```

### 139 audit 7 min
```
12-13 23:05:48.350 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":2240,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/IMB%20Bank%7CTSA-22-2%7CTRANS_AND_SAVINGS_ACCOUNTS%7CReward%20Saver%20Kick%20Start","expectedPath":"/product/IMB%20Bank%7CTSA-22-2%7CTRANS_AND_SAVINGS_ACCOUNTS%7CReward%20Saver%20Kick%20Start","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a……
12-13 23:05:48.353 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:05:48.353 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:05:48.353 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:05:48.353 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:05:48.353 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:05:48.353 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:05:48.353 E/unknown:ReactNative(30509): _next@1:596500
```

### 140 audit 8 min
```
12-13 23:06:51.942 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10117.1,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":9458.9,"preActionWaitMs":0.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"o…
12-13 23:06:51.943 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:06:51.943 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:06:51.943 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:06:51.943 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:06:51.943 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:06:51.943 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:06:51.943 E/unknown:ReactNative(30509): _next@1:596500
```

### 141 audit 10 min
```
12-13 23:08:52.066 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10019.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":99.5,"preActionWaitMs":1019.4,"preActionQuietWindowReused":false,"preAct…
12-13 23:08:52.068 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:08:52.068 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:08:52.068 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:08:52.068 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:08:52.068 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:08:52.068 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:08:52.068 E/unknown:ReactNative(30509): _next@1:596500
```

### 142 audit 11 min
```
12-13 23:09:18.858 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":2331.4,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-13 23:09:18.860 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:09:18.860 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:09:18.860 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:09:18.860 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:09:18.860 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:09:18.860 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:09:18.860 E/unknown:ReactNative(30509): _next@1:596500
```

### 143 audit 12 min
```
12-13 23:11:03.326 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1344.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/IMB%20Bank%7CTSA-22-2%7CTRANS_AND_SAVINGS_ACCOUNTS%7CReward%20Saver%20Kick%20Start","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBef…
12-13 23:11:03.327 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:11:03.327 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:11:03.327 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:11:03.327 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:11:03.327 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:11:03.327 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:11:03.327 E/unknown:ReactNative(30509): _next@1:596500
```

### 144 audit 13 min
```
12-13 23:11:57.185 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":18656.8,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":258.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":36.6,"forwardWorkMs":36.6,"navigationCommitMs":0,"firstReadyFrameMs":36.6,"firstReadyFrameObserved":true,"readinessMs":36.6,"backgroundSettleMs":18361.3,"readinessQuie…
12-13 23:11:57.186 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:11:57.186 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:11:57.186 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:11:57.186 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:11:57.186 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:11:57.186 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:11:57.186 E/unknown:ReactNative(30509): _next@1:596500
```

### 145 audit 15 min
```
12-13 23:13:05.842 E/ReactNativeJS(30509): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmg4iyo-1488ede330356553","check":{"id":"deep-repeat.route.profile.profile.open","label":"route.profile: profile.open (repeat)","kind":"journey","status":"fail","durationMs":1143.7,"metrics":{"journeyId":"route.profile.profile.open","journeyLabel":"route.profile: profile.open","iteration":"warm","passId":"repeat","scenarioId":"route.profile","semanticActionId":"profile.open","depth":0,"plannedExpectedPath":"/profile","expectedPath":"/profile","expectedSurface":"profile.filters","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":217.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":285.4,"forwardWorkMs":285.4,"navigationCommitMs":0,"firstReadyFrameMs":285.3,"firstReadyFrameObserved":true,"readinessMs":285.3,"backgroundSettleMs…
12-13 23:13:05.843 E/unknown:ReactNative(30509): ?anon_0_@1:3833846
12-13 23:13:05.843 E/unknown:ReactNative(30509): ?anon_0_@1:3839651
12-13 23:13:05.843 E/unknown:ReactNative(30509): SyntheticError@1:164588
12-13 23:13:05.843 E/unknown:ReactNative(30509): Wrapper@1:165103
12-13 23:13:05.843 E/unknown:ReactNative(30509): _callSuper@1:149976
12-13 23:13:05.843 E/unknown:ReactNative(30509): _construct@1:165451
12-13 23:13:05.843 E/unknown:ReactNative(30509): _next@1:596500
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 138 | 10 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 337, bank response unavailable 10
CDR values within rate type and published term: value present 5023, value absent 39, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

