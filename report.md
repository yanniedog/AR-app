# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 13 friction, 17 slower**

- Friction: Nothing to read for 6.4 s on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "switch to savings and see a priced account"
- Friction: No reaction for at least 6.7 s after "inspect term deposit quote"
- Friction: No reaction for at least 6.8 s after "remove saved rate"
- Friction: No reaction for at least 4.8 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 11.2 s after "require PayID"
- Friction: No reaction for at least 11.1 s after "require Bill payment"
- Friction: No reaction for at least 11.0 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.0 s after "leave savings profile"
- Slower: "back to rates" content 2.4 s to 4.7 s
- Slower: "switch to savings and see a priced account" content 5.0 s to 11.7 s
- Slower: Dropped frames 43% to 60% on "return to rates"
- Slower: Dropped frames 57% to 72% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 2.4 s to 14.3 s
- Slower: "open term deposits" content 2.7 s to 6.2 s
- Slower: "inspect term deposit quote" content 2.5 s to 13.3 s
- Slower: "inspect term deposit quote" reaction from 2.5 s to at least 6.7 s
- Slower: "restore home loans" content 3.2 s to 5.3 s
- Slower: "open unsaved rate" content 0.0 s to 2.7 s
- Slower: Dropped frames 61% to 77% on "open two-rate comparison"
- Slower: "return from two-rate comparison" content 2.3 s to 9.5 s
- Slower: "return from two-rate comparison" reaction from 2.3 s to at least 4.8 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.4 s
- Slower: "require PayID" content 0.0 s to 16.1 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.4 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 102.5 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 8.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 165 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 25
Baseline 1.0.511
**Audit live: outcome failed | 1217 s | audit log 898129 bytes (audit-log.txt) https://paste.c-net.org/22bbb890-a359-9128-0cc1-acc3b6ed2318 | debug log 5905632 bytes read from host https://paste.c-net.org/6d692c71-07f7-6b37-3a9d-35a7e2545ada**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17109 | -37583 | 194/252 | 93 | 348 | 1 errors; start 2824ms |
| 2 | open Rates from Market | 45 |  | 125/171 | 89 | 382 |  |
| 3 | open product | 55 | 0 | 16/24 | 150 | 450 |  |
| 4 | scroll product | 807 | +83 | 31/53 | 69 | 440 |  |
| 5 | scroll open fees and features | 779 |  | 31/58 | 73 | 428 |  |
| 6 | scroll open eligibility and constraints | 770 |  | 33/55 | 77 | 413 |  |
| 7 | scroll product sources | 715 | -110 | 52/82 | 85 | 465 |  |
| 8 | scroll past attributes to history | 787 |  | 36/54 | 81 | 507 |  |
| 9 | back to rates | 2379 | +2321 | 15/23 | 69 | 502 |  |
| 10 | scroll rates 1 | 3609 | +2760 | 39/52 | 81 | 507 | boot js-start 966637, layout-mounted 967275, cache-read 967563, hydrated 967747, splash-hide 967747, manifest 968985, resolved 969521, core-fetched 975486, core-saved 976303, details-start 976549, details-fetched 980952, suitability-built 982448, post-refresh-wait 983754, rows-prepared 991786, search-index-idle 991786, detail-filters-idle 991786, leading-requested 991786, last-intent 991786, last-pricing 992553, leading-scoped 997275, leading-page 997275, details-saved 1002956, refresh-done 1006655, pricing-ready 1068569, last-rows 1068569, rates-ready 1069090, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 331, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 20342, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 202, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 28 |
| 11 | scroll rates 2 | 780 | -20 | 27/38 | 93 | 531 |  |
| 12 | scroll rates back | 698 | -1 |  |  | 529 |  |
| 13 | restore rates list after scrolls | 15 |  | 30/44 | 65 | 547 |  |
| 14 | open lenders | 38 | -3 | 22/24 | 250 | 536 |  |
| 15 | scroll lenders | 783 | -100 | 18/20 | 150 | 534 |  |
| 16 | back from lenders | 35 | -7 | 7/8 | 200 | 536 |  |
| 17 | switch to savings and see a priced account | 6784 | +6733 | 56/77 | 81 | 539 |  |
| 18 | open savings published catalogue from rates | 52 |  | 23/34 | 77 | 549 |  |
| 19 | back from savings catalogue | 39 |  | 20/29 | 85 | 566 |  |
| 20 | switch to term deposits and see a priced offer | 44 | -4 | 118/164 | 81 | 592 |  |
| 21 | open td published catalogue from rates | 54 |  | 23/34 | 101 | 584 |  |
| 22 | back from td catalogue | 40 |  | 21/31 | 97 | 601 |  |
| 23 | switch to home loans | 2383 | +2328 | 9/12 | 65 | 633 |  |
| 24 | open filters | 40 | -46 | 23/26 | 121 | 630 |  |
| 25 | close filters | 44 | -27 | 6/8 | 150 | 632 |  |
| 26 | open market from rates changes | 40 |  | 19/29 | 69 | 630 |  |
| 27 | return to rates after changes | 47 |  | 23/37 | 65 | 670 |  |
| 28 | open market | 48 | +4 | 14/25 | 65 | 666 |  |
| 29 | open bank behaviour | 47 |  | 22/32 | 113 | 660 |  |
| 30 | compare responses to cuts | 38 |  | 8/13 | 61 | 655 |  |
| 31 | return from bank behaviour | 41 |  | 21/29 | 109 | 682 |  |
| 32 | open bank response fact sheet | 41 |  | 51/66 | 81 | 650 |  |
| 33 | verify and dismiss native bank response share | 14 |  | 9/13 | 150 | 661 |  |
| 34 | return from bank response fact sheet | 37 |  | 15/23 | 65 | 688 |  |
| 35 | open rba | 2698 | +49 | 81/95 | 69 | 668 |  |
| 36 | scroll rba | 810 | 0 | 35/53 | 81 | 668 |  |
| 37 | back from rba | 37 | -15 | 11/17 | 73 | 699 |  |
| 38 | collapse market movers before sharing | 53 |  | 9/14 | 57 | 698 |  |
| 39 | collapse customer benefit before sharing | 40 |  | 9/14 | 57 | 682 |  |
| 40 | verify and dismiss native Market changes share | 14 |  | 33/51 | 69 | 668 |  |
| 41 | scroll market | 808 | +51 | 26/39 | 73 | 667 |  |
| 42 | open saved | 43 | -11 | 18/27 | 81 | 672 |  |
| 43 | return to rates | 41 | -9 | 21/35 | 69 | 705 |  |
| 44 | verify Income Plus rate history | 130 | +68 | 258/358 | 81 | 253 | 1 errors |
| 45 | start category switch | 21 | -31 | 102/132 | 93 | 312 |  |
| 46 | open term deposits | 50 | +5 | 83/126 | 81 | 334 | boot js-start 1335739, layout-mounted 1336424, hydrated 1337497, cache-read 1338363, core-ready 1339202, splash-hide 1339439, manifest 1342263, resolved 1342879, details-cache-read 1351567, suitability-built 1351568, post-refresh-wait 1351994, rows-prepared 1355813, search-index-idle 1355813, detail-filters-idle 1355813, leading-requested 1355813, last-intent 1355813, last-pricing 1357037, leading-scoped 1360555, leading-page 1360555, pricing-ready 1366589, last-rows 1366589, rates-ready 1370365, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 155, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 13, pricing-scope-ms 9254, filter-ms 1739, sort-runs 1, sort-rows 3058, sort-yields 5, sort-ms 478 |
| 47 | verify term deposit rates | 778 | +56 | 38/53 | 85 | 417 |  |
| 48 | inspect term deposit quote | 8940 | +8885 | 13/28 | 129 | 421 |  |
| 49 | return from term deposit quote | 43 | -7 | 13/22 | 73 | 419 |  |
| 50 | restore home loans | 49 | +6 | 75/97 | 81 | 435 |  |
| 51 | start search from rates | 15 | -33 | 17/24 | 73 | 463 |  |
| 52 | open savings search | 53 | +1 | 44/59 | 81 | 481 |  |
| 53 | inspect savings quote | 56 | -25 | 43/62 | 73 | 468 |  |
| 54 | return from savings quote | 40 | -5 | 15/23 | 81 | 463 |  |
| 55 | search Macquarie | 82 | -3514 | 88/107 | 150 | 484 |  |
| 56 | verify Macquarie result | 15 | -1 | 11/16 | 16 | 472 | 2 errors |
| 57 | clear query and restore results | 65 | +21 | 31/44 | 85 | 488 |  |
| 58 | return from savings search | 40 | -6 | 11/20 | 65 | 492 |  |
| 59 | start filter rollback | 20 | -27 | 19/26 | 73 | 502 | 29 errors |
| 60 | open mortgage filter draft | 43 | +5 | 20/25 | 350 | 503 |  |
| 61 | select fixed in draft | 48 | +7 | 12/14 | 97 | 507 |  |
| 62 | discard unsaved filter draft | 36 | -7 | 5/7 | 150 | 504 |  |
| 63 | verify fixed was not applied | 43 | -2 | 23/25 | 150 | 508 |  |
| 64 | close verified filter draft | 42 | +2 | 7/8 | 121 | 507 |  |
| 65 | start save from rates | 14 | -37 | 1/1 | 16 | 505 |  |
| 66 | open unsaved rate | 45 | +6 | 17/29 | 77 | 519 |  |
| 67 | save a rate | 36 |  | 21/25 | 200 | 513 |  |
| 68 | keep alerts off | 36 |  | 4/4 | 150 | 512 |  |
| 69 | leave saved product | 47 |  | 14/23 | 69 | 518 |  |
| 70 | restart with a saved rate | 6427 |  | 49/75 | 150 | 287 | 1 errors; start 5971ms |
| 71 | verify saved rate after restart | 40 |  | 43/67 | 117 | 215 |  |
| 72 | dismiss update before saved product | 20 |  |  |  | 322 |  |
| 73 | open product from saved rates | 54 |  | 224/312 | 81 | 375 |  |
| 74 | remove saved rate | 9152 |  | 8/15 | 65 | 399 |  |
| 75 | leave removed product | 41 |  | 9/11 | 73 | 392 |  |
| 76 | follow browse rates recovery | 56 |  | 111/163 | 85 | 439 |  |
| 77 | start compare from rates | 15 | -41 | 13/19 | 48 | 459 | boot js-start 1503510, layout-mounted 1503945, hydrated 1505161, cache-read 1506100, core-ready 1506928, splash-hide 1506986, manifest 1509173, resolved 1510108, post-refresh-wait 1510234, details-cache-read 1552991, suitability-built 1552992, rows-prepared 1574389, search-index-idle 1574389, detail-filters-idle 1574389, leading-requested 1574389, last-intent 1574389, last-pricing 1575723, leading-scoped 1579373, leading-page 1579373, pricing-ready 1587588, last-rows 1587588, rates-ready 1588117, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 198, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10770, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 199, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 47 |
| 78 | enter selection mode | 45 | +5 | 10/16 | 53 | 461 |  |
| 79 | select first comparison rate | 38 | -13 | 11/16 | 48 | 458 |  |
| 80 | select second comparison rate | 43 | -3 | 10/12 | 46 | 464 |  |
| 81 | open two-rate comparison | 55 | +7 | 24/31 | 121 | 482 |  |
| 82 | return from two-rate comparison | 7299 | +7253 | 20/29 | 97 | 495 |  |
| 83 | open savings profile | 14 | -43 | 17/25 | 77 | 495 |  |
| 84 | open savings features | 42 | -3 | 19/24 | 250 | 493 |  |
| 85 | require Card access | 41 | -54 | 10/14 | 85 | 513 |  |
| 86 | require PayID | 13408 | +13361 | 12/13 | 85 | 491 |  |
| 87 | require Unlimited transactions | 42 |  | 11/14 | 93 | 508 |  |
| 88 | require Bill payment | 13240 |  | 11/14 | 81 | 525 |  |
| 89 | save four savings features | 42 |  | 13/15 | 109 | 525 |  |
| 90 | open savings rate kinds | 13226 |  | 23/25 | 150 | 546 |  |
| 91 | choose ongoing savings | 42 |  | 19/24 | 97 | 536 |  |
| 92 | reconcile saved savings matches | 6729 |  | 39/57 | 81 | 548 |  |
| 93 | narrow saved accounts to an empty search | 96 |  | 107/122 | 150 | 557 |  |
| 94 | reset empty savings view | 42 |  | 31/44 | 77 | 563 |  |
| 95 | open a priced matching account | 35 |  | 25/40 | 73 | 567 | 1 errors |
| 96 | restore audit profile | 14 | -36 | 16/25 | 73 | 563 |  |
| 97 | clear audit requirements | 38 | +22 | 33/55 | 81 | 564 |  |
| 98 | leave savings profile | 13271 |  | 13/22 | 69 | 561 |  |
| 99 | restore home loans rates | 21 |  | 99/136 | 81 | 563 |  |
| 100 | cold start | 4575 | -5260 | 18/22 | 400 | 219 | 1 errors; start 4332ms |
| 101 | /browse | 16 | -2350 | 19/29 | 200 | 363 | boot js-start 1774833, layout-mounted 1775028, hydrated 1775127, cache-read 1776391, core-ready 1777200, splash-hide 1777281, manifest 1778768, resolved 1779697, post-refresh-wait 1779824, rows-prepared 1787901, search-index-idle 1787901, detail-filters-idle 1787901, leading-requested 1787901, last-intent 1787901, last-pricing 1788144, leading-scoped 1789050, leading-page 1789050, pricing-ready 1789816, last-rows 1789816, rates-ready 1790455, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 25, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1180, filter-runs 2, filter-rows 37601, filter-yields 12, filter-ms 239, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 49 |
| 102 | /watchlist | 15 | -39 | 3/5 | 36 | 395 |  |
| 103 | /market | 8960 | +8918 | 11/19 | 65 | 418 |  |
| 104 | /tools | 109 | +50 | 19/28 | 400 | 238 | 2 errors |
| 105 | /trends | 14 | -6273 | 21/34 | 101 | 226 |  |
| 106 | /search | 15 | -30 | 31/45 | 200 | 353 | boot js-start 1825284, layout-mounted 1825444, hydrated 1825679, cache-read 1826929, core-ready 1827765, rows-prepared 1827962, search-index-idle 1827962, detail-filters-idle 1827962, last-intent 1827962, splash-hide 1827975, manifest 1830682, resolved 1830996, post-refresh-wait 1831655, leading-requested 1849795, last-pricing 1849950, leading-scoped 1851422, leading-page 1851422, pricing-ready 1852574, last-rows 1852574, rates-ready 1852920, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1716, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 197, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 60 |
| 107 | /banks | 16 | -23 | 31/36 | 129 | 406 |  |
| 108 | /bank-behaviour | 15 |  | 26/36 | 89 | 410 |  |
| 109 | /bank-rates | 16 | -29 | 7/11 | 81 | 454 |  |
| 110 | /categories | 20 | -45 | 28/38 | 105 | 463 |  |
| 111 | /catalogue | 15 | -43 | 34/48 | 97 | 453 |  |
| 112 | /compare | 14 | -51 | 11/15 | 121 | 451 |  |
| 113 | /matches | 14 | -46 | 32/49 | 89 | 454 |  |
| 114 | /calculator | 60 | -1 | 20/28 | 129 | 226 | 1 errors |
| 115 | /projections | 3635 | +3585 | 12/15 | 950 | 260 | 1 errors |
| 116 | /profile | 14 | -32 | 14/22 | 69 | 219 |  |
| 117 | /research | 16 | -31 | 20/30 | 69 | 302 |  |
| 118 | /rba | 2249 | +2174 | 11/22 | 117 | 332 |  |
| 119 | /rba-response | 15 | -37 | 17/29 | 81 | 331 |  |
| 120 | /settings | 15 | -42 | 16/26 | 73 | 334 |  |
| 121 | /about | 14 | -29 | 13/24 | 65 | 334 |  |
| 122 | /terms | 15 | -38 | 13/23 | 65 | 340 |  |
| 123 | /privacy | 15 | -33 |  |  | 336 |  |
| 124 | /third-party-notices | 15 | -30 | 15/24 | 65 | 341 |  |
| 125 | /node | 18 | -24 | 23/35 | 101 | 386 | boot js-start 1940798, layout-mounted 1940998, hydrated 1941165, cache-read 1942623, core-ready 1943464, splash-hide 1943533, manifest 1945021, resolved 1945364, post-refresh-wait 1945575, rows-prepared 2041856, search-index-idle 2041856, detail-filters-idle 2041856, leading-requested 2041856, last-intent 2041856, pricing-ready 2042085, last-catalogue 2042085, details-cache-read 2045504, suitability-built 2045504, rates-ready 2045608, pricing-starts 1 |
| 126 | /passthrough | 18 | -35 |  |  | 384 |  |
| 127 | /calculation-receipt | 19 | -31 | 27/38 | 101 | 385 |  |
| 128 | /rate-receipt | 14 | -30 | 6/9 | 81 | 389 |  |
| 129 | warm resume | 935 | -197 | 5/5 | 125 | 390 | start 549ms |
| 130 | cold relaunch | 4561 | -373 | 22/36 | 150 | 243 | 1 errors; start 4104ms |
| 131 | about | 14 | -41 | 14/22 | 77 | 220 |  |
| 132 | audit screen | 36 | -5 | 111/208 | 61 | 313 |  |
| 133 | audit 0 min | 0 | 0 | 21/24 | 101 | 525 |  |
| 134 | audit 2 min | 0 | 0 | 714/827 | 109 | 634 | 80 errors |
| 135 | audit 3 min | 0 |  | 601/702 | 109 | 749 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 298/317 | 101 | 773 | 80 errors |
| 137 | audit 6 min | 0 |  | 898/1029 | 109 | 884 | 80 errors |
| 138 | audit 7 min | 0 | 0 | 370/437 | 97 | 968 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 174/201 | 113 | 930 | 80 errors |
| 140 | audit 9 min | 0 | 0 | 594/688 | 109 | 871 | 80 errors |
| 141 | audit 10 min | 0 |  | 294/333 | 117 | 925 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 292/315 | 101 | 919 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 829/956 | 109 | 1011 | 80 errors |
| 144 | audit 14 min | 0 | 0 | 364/426 | 101 | 1116 | 80 errors |
| 145 | audit 15 min | 0 |  | 130/157 | 113 | 1049 | 76 errors |
| 146 | audit 16 min | 0 | 0 | 430/504 | 109 | 1052 | 80 errors |
| 147 | audit 18 min | 0 | 0 | 503/587 | 109 | 1011 | 80 errors |
| 148 | audit 19 min | 0 |  | 175/212 | 48 | 1043 |  |
| 149 | audit 20 min | 0 |  | 19/26 | 97 | 1162 |  |
| 150 | audit finished | 0 | 0 | 81/145 | 69 | 1112 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1111 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1111 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1122 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1111 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1111 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1114 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1112 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1121 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1114 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1114 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1117 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1115 |  |
| 163 | about for debug log | 17 | -5125 | 20/37 | 57 | 1132 |  |
| 164 | debug log screen | 21 | -5 | 120/218 | 57 | 1137 |  |
| 165 | debug log uploaded | 0 | 0 | 25/30 | 109 | 1214 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20751): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8310 for commandId: blur
```

## Errors

### 1 open app
```
12-11 22:07:14.460 E/australianrates(16342): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-11 22:13:23.405 E/australianrates(20751): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-11 22:15:08.071 E/FrameTracker(20751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-11 22:15:11.093 E/FrameTracker(20751): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	... 19 more
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at B3.h.doFrame(SourceFile:1)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.os.Handler.handleCallback(Handler.java:958)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.os.Looper.loop(Looper.java:294)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.os.Looper.loopOnce(Looper.java:205)
12-11 22:15:22.866 E/unknown:MountItemDispatcher(20751): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-11 22:16:11.297 E/australianrates(22919): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-11 22:19:57.960 E/FrameTracker(22919): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-11 22:20:43.437 E/australianrates(26240): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-11 22:21:34.061 E/australianrates(26870): Not starting debugger since process cannot load the jdwp agent.
12-11 22:21:38.940 W/ReactNativeJS(26870): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 114 /calculator
```
12-11 22:23:12.603 E/australianrates(28124): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-11 22:23:29.591 E/australianrates(28360): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-11 22:25:56.621 E/australianrates(30326): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 2 min
```
12-11 22:27:10.475 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":13307.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":264.3,"liveStage:revision:verified:ms":66.7,"liveStage:Core asset:downloaded:ms":420.8,"liveStage:Core asset:hash-verified:ms":20.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":357.1,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":213.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":592,"liveStage:Details asset:downloaded:ms":1454,"liveStage:Details asset:hash-verified:ms":32.4,"liveStage:Details asset:native-inflated-and-te…
12-11 22:27:10.477 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:27:10.477 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:27:10.477 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:27:10.477 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:27:10.477 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:27:10.477 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:27:10.477 E/unknown:ReactNative(30326): _next@1:596471
```

### 135 audit 3 min
```
12-11 22:28:30.416 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3752.1,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2994.1,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2994.1,"firstReadyFrameObserved":true,"firstReadyFrameMs":2866.373207000084,"backgroundSettleMs":450.7,"destinationReadinessMs":2866.4,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":34.8,"firstBackMs":34.8,"firstBackDestination":"/performance-audit","originReadinessMs":0.5,"backDestination":"/perform…
12-11 22:28:30.421 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:28:30.421 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:28:30.421 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:28:30.421 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:28:30.421 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:28:30.421 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:28:30.421 E/unknown:ReactNative(30326): _next@1:596471
```

### 136 audit 4 min
```
12-11 22:29:48.053 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6251,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-19","renderRevisionAfter":"state-22","actionMs":0.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-11 22:29:48.055 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:29:48.055 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:29:48.055 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:29:48.055 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:29:48.055 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:29:48.055 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:29:48.055 E/unknown:ReactNative(30326): _next@1:596471
```

### 137 audit 6 min
```
12-11 22:31:13.814 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3633.4,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":162.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2818,"forwardWorkMs":2818,"navigationCommitMs":0.1,"firstReadyFrameMs":2818,"firstReadyFrameObserved":true,"readinessMs":2818,"backgroundSettleMs":…
12-11 22:31:13.821 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:31:13.821 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:31:13.821 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:31:13.821 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:31:13.821 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:31:13.821 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:31:13.821 E/unknown:ReactNative(30326): _next@1:596471
```

### 138 audit 7 min
```
12-11 22:32:52.497 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1395.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Dnister%7C22%7CRESIDENTIAL_MORTGAGES%7CPremier%20HL%20Fixed%20Interest%20Rate","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisi…
12-11 22:32:52.498 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:32:52.498 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:32:52.498 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:32:52.498 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:32:52.498 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:32:52.498 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:32:52.498 E/unknown:ReactNative(30326): _next@1:596471
```

### 139 audit 8 min
```
12-11 22:33:48.777 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":10206.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":275,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":87.7,"forwardWorkMs":87.7,"navigationCommitMs":0,"firstReadyFrameMs":87.6,"firstReadyFrameObserved":true,"readinessMs":87.6,"backgroundSettleMs":9842.8,"read…
12-11 22:33:48.783 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:33:48.783 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:33:48.783 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:33:48.783 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:33:48.783 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:33:48.783 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:33:48.783 E/unknown:ReactNative(30326): _next@1:596471
```

### 140 audit 9 min
```
12-11 22:35:06.463 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":9933.2,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":9262.3,"preActionWaitMs":4.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"ob…
12-11 22:35:06.464 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:35:06.464 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:35:06.464 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:35:06.464 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:35:06.464 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:35:06.464 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:35:06.464 E/unknown:ReactNative(30326): _next@1:596471
```

### 141 audit 10 min
```
12-11 22:36:14.230 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-first-pass.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (first-pass)","kind":"journey","status":"fail","durationMs":5008.1,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":127,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1518.9,"forwardWorkMs":1518.9,"navigationCommitMs":1518.5,"firstReadyFrameMs":…
12-11 22:36:14.231 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:36:14.231 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:36:14.231 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:36:14.231 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:36:14.231 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:36:14.231 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:36:14.231 E/unknown:ReactNative(30326): _next@1:596471
```

### 142 audit 11 min
```
12-11 22:36:57.290 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":7268.1,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-26","actionMs":0.2,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-11 22:36:57.291 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:36:57.291 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:36:57.291 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:36:57.291 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:36:57.291 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:36:57.291 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:36:57.291 E/unknown:ReactNative(30326): _next@1:596471
```

### 143 audit 13 min
```
12-11 22:38:26.763 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":2344,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-11 22:38:26.765 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:38:26.765 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:38:26.765 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:38:26.765 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:38:26.765 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:38:26.765 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:38:26.765 E/unknown:ReactNative(30326): _next@1:596471
```

### 144 audit 14 min
```
12-11 22:39:47.896 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3953.3,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":422,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":34.2,"forwardWorkMs":34.2,"navigationCommitMs":0.1,"firstReadyFrameMs":34.1,"firstReadyFrameObserved":true,"re…
12-11 22:39:47.897 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:39:47.897 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:39:47.897 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:39:47.897 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:39:47.897 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:39:47.897 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:39:47.897 E/unknown:ReactNative(30326): _next@1:596471
```

### 145 audit 15 min
```
12-11 22:41:03.847 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1650.6,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Dnister%7C22%7CRESIDENTIAL_MORTGAGES%7CPremier%20HL%20Fixed%20Interest%20Rate","expectedPath":"/product/Dnister%7C22%7CRESIDENTIAL_MORTGAGES%7CPremier%20HL%20Fixed%20Interest%20Rate","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionRes…
12-11 22:41:03.848 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:41:03.848 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:41:03.848 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:41:03.848 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:41:03.848 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:41:03.848 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:41:03.848 E/unknown:ReactNative(30326): _next@1:596471
```

### 146 audit 16 min
```
12-11 22:41:47.723 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":9570.2,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-11 22:41:47.725 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:41:47.725 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:41:47.725 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:41:47.725 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:41:47.725 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:41:47.725 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:41:47.725 E/unknown:ReactNative(30326): _next@1:596471
```

### 147 audit 18 min
```
12-11 22:43:02.623 E/ReactNativeJS(30326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjk2ycr-0918c161c972d32f","check":{"id":"deep-repeat.redirect.banks.redirect.banks.verify","label":"redirect.banks: redirect.banks.verify (repeat)","kind":"journey","status":"fail","durationMs":2876.5,"metrics":{"journeyId":"redirect.banks.redirect.banks.verify","journeyLabel":"redirect.banks: redirect.banks.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.banks","semanticActionId":"redirect.banks.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":82.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2097.7,"forwardWorkMs":2097.7,"navigationCommitMs":1714.7,"firstReadyFrameMs":382.9,"firstReadyFrameOb…
12-11 22:43:02.624 E/unknown:ReactNative(30326): ?anon_0_@1:3832596
12-11 22:43:02.624 E/unknown:ReactNative(30326): ?anon_0_@1:3838401
12-11 22:43:02.624 E/unknown:ReactNative(30326): SyntheticError@1:164560
12-11 22:43:02.624 E/unknown:ReactNative(30326): Wrapper@1:165075
12-11 22:43:02.624 E/unknown:ReactNative(30326): _callSuper@1:149948
12-11 22:43:02.624 E/unknown:ReactNative(30326): _construct@1:165423
12-11 22:43:02.624 E/unknown:ReactNative(30326): _next@1:596471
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
Direct bank CDR product checks: read 335, bank response unavailable 9
CDR values within rate type and published term: value present 4926, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

