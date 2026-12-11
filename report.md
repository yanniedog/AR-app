# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 10 friction, 20 slower**

- Friction: Nothing to read for 6.1 s on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.9 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 9.2 s after "require PayID"
- Friction: No reaction for at least 9.2 s after "require Bill payment"
- Friction: No reaction for at least 9.1 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.2 s after "leave savings profile"
- Slower: "back from lenders" content 2.6 s to 7.9 s
- Slower: Dropped frames 52% to 70% on "scroll rba"
- Slower: Dropped frames 43% to 61% on "return to rates"
- Slower: Dropped frames 57% to 73% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 2.4 s to 15.9 s
- Slower: Dropped frames 64% to 83% on "open term deposits"
- Slower: "open term deposits" content 2.7 s to 5.7 s
- Slower: "inspect term deposit quote" content 2.5 s to 4.2 s
- Slower: "restore home loans" content 3.2 s to 6.0 s
- Slower: "start search from rates" content 0.0 s to 3.7 s
- Slower: Dropped frames 60% to 84% on "open savings search"
- Slower: "open savings search" content 2.8 s to 4.6 s
- Slower: "open unsaved rate" content 0.0 s to 2.7 s
- Slower: Dropped frames 61% to 77% on "open two-rate comparison"
- Slower: "return from two-rate comparison" content 2.3 s to 9.8 s
- Slower: "return from two-rate comparison" reaction from 2.3 s to at least 4.9 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.5 s
- Slower: "require PayID" content 0.0 s to 13.9 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.5 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 99.5 s from JS start (at or above the 3 s target) · last blocker: rows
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
**Audit live: outcome failed | 1154 s | audit log 902649 bytes (audit-log.txt) https://paste.c-net.org/e9f72cb6-2917-05de-4bf4-263bb1c271ee | debug log 5956571 bytes read from host https://paste.c-net.org/9d263f4a-d6ac-e8f4-8671-a45bf56fc123**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17371 | -37321 | 178/233 | 101 | 343 | 1 errors; start 2927ms |
| 2 | open Rates from Market | 53 |  | 119/157 | 93 | 382 |  |
| 3 | open product | 47 | -8 | 16/23 | 150 | 439 |  |
| 4 | scroll product | 788 | +64 | 17/25 | 77 | 415 |  |
| 5 | scroll open fees and features | 867 |  | 33/47 | 89 | 412 |  |
| 6 | scroll open eligibility and constraints | 768 |  | 32/49 | 77 | 397 |  |
| 7 | scroll product sources | 708 | -117 | 13/23 | 81 | 397 |  |
| 8 | scroll past attributes to history | 778 |  | 30/48 | 77 | 397 |  |
| 9 | back to rates | 45 | -13 | 12/19 | 97 | 404 |  |
| 10 | scroll rates 1 | 3666 | +2817 | 45/62 | 81 | 475 | boot js-start 994900, layout-mounted 995313, cache-read 995435, hydrated 995540, splash-hide 995540, manifest 996801, resolved 997323, core-fetched 1003235, core-saved 1004053, details-start 1004471, details-fetched 1008725, suitability-built 1009963, post-refresh-wait 1011160, rows-prepared 1020028, search-index-idle 1020028, detail-filters-idle 1020028, leading-requested 1020028, last-intent 1020028, last-pricing 1020734, leading-scoped 1024985, leading-page 1024985, details-saved 1030070, refresh-done 1034055, pricing-ready 1093859, last-rows 1093859, rates-ready 1094369, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 311, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 19576, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 194, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 45 |
| 11 | scroll rates 2 | 759 | -41 | 27/37 | 85 | 507 |  |
| 12 | scroll rates back | 707 | +8 |  |  | 492 |  |
| 13 | restore rates list after scrolls | 18 |  | 36/48 | 101 | 524 |  |
| 14 | open lenders | 45 | +4 | 20/24 | 250 | 511 |  |
| 15 | scroll lenders | 848 | -35 | 18/20 | 150 | 509 |  |
| 16 | back from lenders | 4778 | +4736 | 7/8 | 150 | 519 |  |
| 17 | switch to savings and see a priced account | 64 | +13 | 45/57 | 105 | 531 |  |
| 18 | open savings published catalogue from rates | 70 |  | 25/33 | 97 | 527 |  |
| 19 | back from savings catalogue | 45 |  | 22/28 | 117 | 541 |  |
| 20 | switch to term deposits and see a priced offer | 61 | +13 | 85/116 | 93 | 557 |  |
| 21 | open td published catalogue from rates | 48 |  | 22/31 | 105 | 560 |  |
| 22 | back from td catalogue | 60 |  | 23/29 | 101 | 570 |  |
| 23 | switch to home loans | 2453 | +2398 | 8/12 | 81 | 603 |  |
| 24 | open filters | 61 | -25 | 21/24 | 150 | 600 |  |
| 25 | close filters | 50 | -21 | 7/8 | 133 | 602 |  |
| 26 | open market from rates changes | 59 |  | 20/30 | 73 | 601 |  |
| 27 | return to rates after changes | 57 |  | 21/33 | 73 | 643 |  |
| 28 | open market | 60 | +16 | 15/26 | 69 | 641 |  |
| 29 | open bank behaviour | 59 |  | 22/33 | 101 | 636 |  |
| 30 | compare responses to cuts | 60 |  | 7/13 | 65 | 633 |  |
| 31 | return from bank behaviour | 45 |  | 22/26 | 97 | 654 |  |
| 32 | open bank response fact sheet | 54 |  | 53/70 | 93 | 623 |  |
| 33 | verify and dismiss native bank response share | 17 |  | 7/10 | 150 | 636 |  |
| 34 | return from bank response fact sheet | 57 |  | 13/20 | 93 | 662 |  |
| 35 | open rba | 2869 | +220 | 74/86 | 77 | 651 |  |
| 36 | scroll rba | 801 | -9 | 35/50 | 89 | 654 |  |
| 37 | back from rba | 51 | -1 | 14/19 | 81 | 683 |  |
| 38 | collapse market movers before sharing | 55 |  | 9/13 | 53 | 680 |  |
| 39 | collapse customer benefit before sharing | 62 |  | 10/13 | 57 | 663 |  |
| 40 | verify and dismiss native Market changes share | 19 |  | 27/50 | 93 | 655 |  |
| 41 | scroll market | 879 | +122 | 29/38 | 97 | 655 |  |
| 42 | open saved | 55 | +1 | 22/26 | 81 | 657 |  |
| 43 | return to rates | 55 | +5 | 20/33 | 73 | 696 |  |
| 44 | verify Income Plus rate history | 51 | -11 | 284/387 | 89 | 238 | 1 errors |
| 45 | start category switch | 19 | -33 | 91/119 | 101 | 293 |  |
| 46 | open term deposits | 88 | +43 | 83/100 | 93 | 364 | boot js-start 1365864, layout-mounted 1366640, hydrated 1367487, cache-read 1368777, core-ready 1369072, splash-hide 1369304, manifest 1371726, resolved 1372369, details-cache-read 1383616, suitability-built 1383620, post-refresh-wait 1384244, rows-prepared 1387653, search-index-idle 1387653, detail-filters-idle 1387653, leading-requested 1387653, last-intent 1387653, last-pricing 1388521, leading-scoped 1392134, leading-page 1392134, pricing-ready 1398492, last-rows 1398492, rates-ready 1401563, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 135, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 4, pricing-scope-ms 9752, filter-ms 802, sort-runs 1, sort-rows 3058, sort-yields 11, sort-ms 566 |
| 47 | verify term deposit rates | 786 | +64 | 30/47 | 77 | 395 |  |
| 48 | inspect term deposit quote | 54 | -1 | 42/59 | 89 | 410 |  |
| 49 | return from term deposit quote | 54 | +4 | 16/21 | 81 | 403 |  |
| 50 | restore home loans | 53 | +10 | 86/107 | 89 | 420 |  |
| 51 | start search from rates | 19 | -29 | 21/30 | 85 | 451 |  |
| 52 | open savings search | 91 | +39 | 58/69 | 93 | 471 |  |
| 53 | inspect savings quote | 51 | -30 | 34/52 | 81 | 445 |  |
| 54 | return from savings quote | 47 | +2 | 14/22 | 73 | 441 |  |
| 55 | search Macquarie | 201 | -3395 | 72/82 | 150 | 458 |  |
| 56 | verify Macquarie result | 18 | +2 | 11/16 | 16 | 448 | 1 errors |
| 57 | clear query and restore results | 47 | +3 | 34/39 | 93 | 463 |  |
| 58 | return from savings search | 56 | +10 | 16/19 | 69 | 469 |  |
| 59 | start filter rollback | 20 | -27 | 21/25 | 97 | 476 | 29 errors |
| 60 | open mortgage filter draft | 51 | +13 | 24/27 | 450 | 485 |  |
| 61 | select fixed in draft | 48 | +7 | 10/12 | 109 | 476 |  |
| 62 | discard unsaved filter draft | 52 | +9 | 7/9 | 200 | 478 |  |
| 63 | verify fixed was not applied | 47 | +2 | 19/23 | 300 | 482 |  |
| 64 | close verified filter draft | 46 | +6 | 10/10 | 125 | 481 |  |
| 65 | start save from rates | 19 | -32 | 1/1 | 32 | 478 |  |
| 66 | open unsaved rate | 48 | +9 | 18/25 | 85 | 497 |  |
| 67 | save a rate | 49 |  | 19/22 | 200 | 491 |  |
| 68 | keep alerts off | 47 |  | 3/3 | 150 | 491 |  |
| 69 | leave saved product | 48 |  | 14/21 | 89 | 497 |  |
| 70 | restart with a saved rate | 5600 |  | 45/57 | 113 | 218 | 1 errors; start 5287ms |
| 71 | verify saved rate after restart | 62 |  | 34/46 | 150 | 204 |  |
| 72 | dismiss update before saved product | 20 |  |  |  | 293 |  |
| 73 | open product from saved rates | 55 |  | 248/334 | 89 | 318 |  |
| 74 | remove saved rate | 46 |  | 8/14 | 73 | 379 |  |
| 75 | leave removed product | 4718 |  | 6/10 | 85 | 374 |  |
| 76 | follow browse rates recovery | 55 |  | 91/121 | 89 | 377 |  |
| 77 | start compare from rates | 20 | -36 | 22/27 | 81 | 412 | boot js-start 1539313, layout-mounted 1539911, hydrated 1540214, cache-read 1541555, core-ready 1541849, splash-hide 1541914, manifest 1543781, resolved 1544428, post-refresh-wait 1544583, details-cache-read 1589257, suitability-built 1589258, rows-prepared 1605878, search-index-idle 1605878, detail-filters-idle 1605878, leading-requested 1605878, last-intent 1605878, last-pricing 1607203, leading-scoped 1609788, leading-page 1609788, pricing-ready 1617432, last-rows 1617432, rates-ready 1618008, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 183, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9192, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 191, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 47 |
| 78 | enter selection mode | 55 | +15 | 12/16 | 73 | 431 |  |
| 79 | select first comparison rate | 72 | +21 | 12/15 | 65 | 460 |  |
| 80 | select second comparison rate | 61 | +15 | 12/15 | 77 | 446 |  |
| 81 | open two-rate comparison | 50 | +2 | 23/30 | 150 | 464 |  |
| 82 | return from two-rate comparison | 7270 | +7224 | 19/26 | 101 | 463 |  |
| 83 | open savings profile | 18 | -39 | 15/21 | 81 | 458 |  |
| 84 | open savings features | 51 | +6 | 20/24 | 350 | 458 |  |
| 85 | require Card access | 50 | -45 | 13/14 | 129 | 484 |  |
| 86 | require PayID | 11554 | +11507 | 11/15 | 93 | 508 |  |
| 87 | require Unlimited transactions | 49 |  | 10/14 | 89 | 488 |  |
| 88 | require Bill payment | 11403 |  | 12/13 | 109 | 505 |  |
| 89 | save four savings features | 52 |  | 10/12 | 125 | 497 |  |
| 90 | open savings rate kinds | 11329 |  | 20/21 | 200 | 508 |  |
| 91 | choose ongoing savings | 52 |  | 18/22 | 129 | 532 |  |
| 92 | reconcile saved savings matches | 4587 |  | 51/70 | 93 | 527 |  |
| 93 | narrow saved accounts to an empty search | 83 |  | 91/99 | 150 | 521 |  |
| 94 | reset empty savings view | 56 |  | 21/27 | 81 | 529 | 1 errors |
| 95 | open a priced matching account | 48 |  | 29/42 | 97 | 531 |  |
| 96 | restore audit profile | 17 | -33 | 11/20 | 61 | 529 |  |
| 97 | clear audit requirements | 52 | +36 | 32/50 | 93 | 536 |  |
| 98 | leave savings profile | 11404 |  | 13/21 | 77 | 554 |  |
| 99 | restore home loans rates | 20 |  | 90/110 | 97 | 560 |  |
| 100 | cold start | 4546 | -5289 | 22/30 | 350 | 192 | 1 errors; start 3905ms |
| 101 | /browse | 23 | -2343 | 22/28 | 150 | 335 | boot js-start 1800587, layout-mounted 1800780, hydrated 1801391, cache-read 1802296, core-ready 1802563, splash-hide 1802627, manifest 1803597, resolved 1804651, post-refresh-wait 1804793, rows-prepared 1813089, search-index-idle 1813089, detail-filters-idle 1813089, leading-requested 1813089, last-intent 1813089, last-pricing 1813375, leading-scoped 1814383, leading-page 1814383, pricing-ready 1815372, last-rows 1815372, rates-ready 1815719, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1318, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 188, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 44 |
| 102 | /watchlist | 17 | -37 | 2/3 | 36 | 367 |  |
| 103 | /market | 4515 | +4473 | 13/16 | 85 | 386 |  |
| 104 | /tools | 54 | -5 | 19/22 | 400 | 272 | 1 errors |
| 105 | /trends | 18 | -6269 | 21/30 | 150 | 250 |  |
| 106 | /search | 27 | -18 | 36/44 | 200 | 338 | boot js-start 1847850, layout-mounted 1848038, hydrated 1848232, cache-read 1849578, core-ready 1849869, rows-prepared 1850039, search-index-idle 1850039, detail-filters-idle 1850039, last-intent 1850039, splash-hide 1850049, manifest 1852418, resolved 1852716, post-refresh-wait 1853337, leading-requested 1871752, last-pricing 1872265, leading-scoped 1873408, leading-page 1873408, pricing-ready 1874545, last-rows 1874545, rates-ready 1874850, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1572, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 184, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 23 |
| 107 | /banks | 19 | -20 | 28/34 | 150 | 389 |  |
| 108 | /bank-behaviour | 19 |  | 24/32 | 117 | 410 |  |
| 109 | /bank-rates | 2306 | +2261 | 18/27 | 65 | 425 |  |
| 110 | /categories | 18 | -47 | 27/35 | 109 | 459 |  |
| 111 | /catalogue | 18 | -40 | 34/45 | 101 | 439 |  |
| 112 | /compare | 19 | -46 | 11/17 | 150 | 435 |  |
| 113 | /matches | 19 | -41 | 39/46 | 85 | 438 |  |
| 114 | /calculator | 41 | -20 | 19/24 | 150 | 220 | 1 errors |
| 115 | /projections | 3423 | +3373 | 11/16 | 400 | 218 | 1 errors |
| 116 | /profile | 21 | -25 | 15/20 | 125 | 181 |  |
| 117 | /research | 22 | -25 | 21/29 | 81 | 304 |  |
| 118 | /rba | 18 | -57 | 14/21 | 81 | 324 |  |
| 119 | /rba-response | 18 | -34 | 19/28 | 89 | 312 |  |
| 120 | /settings | 18 | -39 | 16/22 | 85 | 316 |  |
| 121 | /about | 19 | -24 | 15/22 | 73 | 316 |  |
| 122 | /terms | 18 | -35 | 14/22 | 73 | 322 |  |
| 123 | /privacy | 17 | -31 |  |  | 317 |  |
| 124 | /third-party-notices | 18 | -27 | 13/20 | 77 | 321 |  |
| 125 | /node | 2255 | +2213 | 24/34 | 150 | 379 | boot js-start 1969060, layout-mounted 1969264, hydrated 1969534, cache-read 1970943, core-ready 1971237, splash-hide 1971305, manifest 1972711, resolved 1972899, post-refresh-wait 1973133, rows-prepared 2070739, search-index-idle 2070739, detail-filters-idle 2070739, leading-requested 2070739, last-intent 2070739, pricing-ready 2071009, last-catalogue 2071009, details-cache-read 2074605, suitability-built 2074606, rates-ready 2074783, pricing-starts 1 |
| 126 | /passthrough | 19 | -34 | 17/22 | 117 | 364 |  |
| 127 | /calculation-receipt | 18 | -32 | 15/21 | 93 | 375 |  |
| 128 | /rate-receipt | 18 | -26 | 6/9 | 69 | 378 |  |
| 129 | warm resume | 905 | -227 | 4/4 | 129 | 378 |  |
| 130 | cold relaunch | 4585 | -349 | 29/33 | 300 | 217 | 1 errors; start 4169ms |
| 131 | about | 30 | -25 | 12/18 | 200 | 196 |  |
| 132 | audit screen | 52 | +11 | 115/195 | 77 | 299 |  |
| 133 | audit 0 min | 0 | 0 | 25/27 | 93 | 494 |  |
| 134 | audit 2 min | 0 | 0 | 693/796 | 125 | 608 | 80 errors |
| 135 | audit 3 min | 0 |  | 838/938 | 121 | 757 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 760/860 | 117 | 904 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 187/215 | 113 | 919 | 80 errors |
| 138 | audit 6 min | 0 |  | 342/396 | 113 | 915 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 163/186 | 125 | 879 | 80 errors |
| 140 | audit 9 min | 0 | 0 | 948/1045 | 133 | 964 | 80 errors |
| 141 | audit 10 min | 0 |  | 136/150 | 117 | 927 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 895/1007 | 117 | 1060 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 370/419 | 113 | 1031 | 80 errors |
| 144 | audit 14 min | 0 | 0 | 163/180 | 125 | 1025 | 80 errors |
| 145 | audit 15 min | 0 |  | 794/905 | 129 | 1086 | 80 errors |
| 146 | audit 17 min | 0 | 0 | 193/230 | 42 | 1003 |  |
| 147 | audit 18 min | 0 | 0 | 74/84 | 77 | 1006 |  |
| 148 | audit finished | 0 | 0 | 111/160 | 81 | 1098 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1091 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1095 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1103 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1093 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1091 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1096 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1093 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1093 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1096 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1093 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1093 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1096 |  |
| 161 | about for debug log | 21 | -5121 | 19/31 | 77 | 1104 |  |
| 162 | debug log screen | 24 | -2 | 116/202 | 65 | 1121 |  |
| 163 | debug log uploaded | 0 | 0 | 25/31 | 97 | 1209 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20530): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8228 for commandId: blur
```

## Errors

### 1 open app
```
12-11 22:07:29.048 E/australianrates(16200): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-11 22:13:40.739 E/australianrates(20530): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-11 22:15:31.263 E/FrameTracker(20530): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	... 19 more
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at B3.h.doFrame(SourceFile:1)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.os.Handler.handleCallback(Handler.java:958)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.os.Looper.loop(Looper.java:294)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.os.Looper.loopOnce(Looper.java:205)
12-11 22:15:43.016 E/unknown:MountItemDispatcher(20530): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-11 22:16:34.013 E/australianrates(22734): Not starting debugger since process cannot load the jdwp agent.
```

### 94 reset empty savings view
```
12-11 22:20:06.859 E/FrameTracker(22734): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 100 cold start
```
12-11 22:20:55.978 E/australianrates(25953): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-11 22:21:43.381 E/australianrates(26554): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-11 22:23:27.731 E/australianrates(27833): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-11 22:23:44.709 E/australianrates(28078): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-11 22:26:14.656 E/australianrates(30048): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 2 min
```
12-11 22:27:30.459 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12961.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":300.6,"liveStage:revision:verified:ms":87,"liveStage:Core asset:downloaded:ms":312.8,"liveStage:Core asset:hash-verified:ms":16.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":497.1,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":218.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":637.2,"liveStage:Details asset:downloaded:ms":1069.9,"liveStage:Details asset:hash-verified:ms":57.1,"liveStage:Details asset:native-inflated-and-…
12-11 22:27:30.461 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:27:30.461 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:27:30.461 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:27:30.461 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:27:30.461 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:27:30.461 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:27:30.461 E/unknown:ReactNative(30048): _next@1:596471
```

### 135 audit 3 min
```
12-11 22:28:51.346 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3599.7,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2820.7,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2820.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":2676.5870819999836,"backgroundSettleMs":412.4,"destinationReadinessMs":2676.6,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":35.9,"firstBackMs":35.9,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/perfor…
12-11 22:28:51.348 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:28:51.348 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:28:51.348 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:28:51.348 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:28:51.348 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:28:51.348 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:28:51.348 E/unknown:ReactNative(30048): _next@1:596471
```

### 136 audit 4 min
```
12-11 22:30:51.047 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3665.1,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":130.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2871.2,"forwardWorkMs":2871.2,"navigationCommitMs":0.1,"firstReadyFrameMs":2871.1,"firstReadyFrameObserved":true,"readinessMs":2871.1,"backgroundSe…
12-11 22:30:51.049 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:30:51.049 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:30:51.049 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:30:51.049 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:30:51.049 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:30:51.049 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:30:51.049 E/unknown:ReactNative(30048): _next@1:596471
```

### 137 audit 5 min
```
12-11 22:32:14.947 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-first-pass.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1561.8,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Bluebay%C2%A0Home%20Loans%7CSMSF_Commercial%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Commercial","expectedPath":"/product/Bluebay%C2%A0Home%20Loans%7CSMSF_Commercial%7CRESIDENTIAL_MORTGAGES%7CSMSF%20Commercial","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":391.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repea…
12-11 22:32:14.948 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:32:14.948 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:32:14.948 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:32:14.948 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:32:14.948 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:32:14.948 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:32:14.948 E/unknown:ReactNative(30048): _next@1:596471
```

### 138 audit 6 min
```
12-11 22:32:44.582 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1718.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"re…
12-11 22:32:44.583 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:32:44.583 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:32:44.583 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:32:44.583 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:32:44.583 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:32:44.583 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:32:44.583 E/unknown:ReactNative(30048): _next@1:596471
```

### 139 audit 7 min
```
12-11 22:33:45.894 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":2163.6,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:2…
12-11 22:33:45.897 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:33:45.897 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:33:45.897 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:33:45.897 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:33:45.897 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:33:45.897 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:33:45.897 E/unknown:ReactNative(30048): _next@1:596471
```

### 140 audit 9 min
```
12-11 22:34:56.047 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":9524.2,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":8862.9,"preActionWaitMs":0.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"ob…
12-11 22:34:56.049 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:34:56.049 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:34:56.049 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:34:56.049 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:34:56.049 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:34:56.049 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:34:56.049 E/unknown:ReactNative(30048): _next@1:596471
```

### 141 audit 10 min
```
12-11 22:36:58.971 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10347.4,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-32","actionMs":368.6,"preActionWaitMs":5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-11 22:36:58.973 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:36:58.973 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:36:58.973 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:36:58.973 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:36:58.973 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:36:58.973 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:36:58.973 E/unknown:ReactNative(30048): _next@1:596471
```

### 142 audit 11 min
```
12-11 22:37:43.214 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":4360.3,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"state-1","actionMs":2576.7,"preActionWaitMs":230.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFi…
12-11 22:37:43.216 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:37:43.216 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:37:43.216 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:37:43.216 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:37:43.216 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:37:43.216 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:37:43.216 E/unknown:ReactNative(30048): _next@1:596471
```

### 143 audit 13 min
```
12-11 22:39:19.998 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1534.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisi…
12-11 22:39:19.999 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:39:19.999 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:39:19.999 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:39:19.999 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:39:19.999 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:39:19.999 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:39:19.999 E/unknown:ReactNative(30048): _next@1:596471
```

### 144 audit 14 min
```
12-11 22:40:18.618 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1968.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedPath":"/product/Police%20Credit%20Union%20Ltd%7CI50_TERM_DEPOSIT%7CTERM_DEPOSITS%7CTTP%20TERM%20DEPOSIT","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a……
12-11 22:40:18.623 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:40:18.623 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:40:18.623 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:40:18.623 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:40:18.623 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:40:18.623 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:40:18.623 E/unknown:ReactNative(30048): _next@1:596471
```

### 145 audit 15 min
```
12-11 22:41:22.464 E/ReactNativeJS(30048): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk3e9x-e35e776765ecea00","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":9902.1,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":9203.2,"preActionWaitMs":36.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedAct…
12-11 22:41:22.466 E/unknown:ReactNative(30048): ?anon_0_@1:3832596
12-11 22:41:22.466 E/unknown:ReactNative(30048): ?anon_0_@1:3838401
12-11 22:41:22.466 E/unknown:ReactNative(30048): SyntheticError@1:164560
12-11 22:41:22.466 E/unknown:ReactNative(30048): Wrapper@1:165075
12-11 22:41:22.466 E/unknown:ReactNative(30048): _callSuper@1:149948
12-11 22:41:22.466 E/unknown:ReactNative(30048): _construct@1:165423
12-11 22:41:22.466 E/unknown:ReactNative(30048): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 334, bank response unavailable 9
CDR values within rate type and published term: value present 4925, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

