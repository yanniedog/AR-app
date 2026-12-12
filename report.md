# App explorer: 1.0.534 (590)

**Real-use session FAIL vs 1.0.511: 1 broken, 13 friction, 13 slower**

- Broken: "verify term deposit rates" failed: UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible []
- Friction: Nothing to read for 6.0 s on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "back from savings catalogue"
- Friction: No reaction for at least 6.9 s after "remove saved rate"
- Friction: No reaction for at least 4.7 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 11.2 s after "require PayID"
- Friction: No reaction for at least 11.1 s after "require Bill payment"
- Friction: No reaction for at least 11.1 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 13.2 s after "leave savings profile"
- Slower: Dropped frames 43% to 67% on "return to rates"
- Slower: Dropped frames 57% to 76% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 2.4 s to 17.9 s
- Slower: "open term deposits" content 2.7 s to 10.8 s
- Slower: "open savings search" content 2.8 s to 5.2 s
- Slower: "return from savings search" content 3.5 s to 6.0 s
- Slower: "open unsaved rate" content 0.0 s to 2.6 s
- Slower: "return from two-rate comparison" content 2.3 s to 9.9 s
- Slower: "return from two-rate comparison" reaction from 2.3 s to at least 4.7 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.4 s
- Slower: "require PayID" content 0.0 s to 17.0 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.4 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 99.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 7.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode full | 159 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 23
Baseline 1.0.511
**Audit live: outcome failed | 1066 s | audit log 897701 bytes (audit-log.txt) https://paste.c-net.org/d88d7d84-f559-16de-c231-5dc7a26c34bd | debug log 5923485 bytes read from host https://paste.c-net.org/3d2d44df-a4db-1633-240e-a94c62c8d93a**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16942 | -37750 | 174/235 | 97 | 343 | 1 errors; start 3169ms |
| 2 | open Rates from Market | 61 |  | 108/140 | 101 | 418 |  |
| 3 | open product | 54 | -1 | 15/23 | 200 | 442 |  |
| 4 | scroll product | 714 | -10 | 18/27 | 73 | 428 |  |
| 5 | scroll open fees and features | 706 |  | 12/22 | 65 | 441 |  |
| 6 | scroll open eligibility and constraints | 739 |  | 32/54 | 77 | 410 |  |
| 7 | scroll product sources | 806 | -19 | 34/54 | 73 | 410 |  |
| 8 | scroll past attributes to history | 791 |  | 55/83 | 77 | 467 |  |
| 9 | back to rates | 44 | -14 | 12/20 | 77 | 470 |  |
| 10 | scroll rates 1 | 5753 | +4904 | 43/63 | 81 | 496 | boot js-start 969959, layout-mounted 970567, cache-read 970706, hydrated 970898, splash-hide 970898, manifest 971986, resolved 972477, core-fetched 978074, core-saved 978922, details-start 979197, details-fetched 983578, suitability-built 984984, post-refresh-wait 986431, rows-prepared 994421, search-index-idle 994421, detail-filters-idle 994421, leading-requested 994421, last-intent 994421, last-pricing 995286, leading-scoped 999268, leading-page 999268, details-saved 1005408, refresh-done 1008981, pricing-ready 1069237, last-rows 1069237, rates-ready 1069763, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 336, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 20590, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 208, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 26 |
| 11 | scroll rates 2 | 777 | -23 | 23/35 | 109 | 493 |  |
| 12 | scroll rates back | 702 | +3 |  |  | 554 |  |
| 13 | restore rates list after scrolls | 15 |  | 26/40 | 65 | 543 |  |
| 14 | open lenders | 46 | +5 | 19/24 | 250 | 532 |  |
| 15 | scroll lenders | 849 | -34 | 21/21 | 150 | 527 |  |
| 16 | back from lenders | 48 | +6 | 6/7 | 150 | 531 |  |
| 17 | switch to savings and see a priced account | 50 | -1 | 56/75 | 85 | 541 |  |
| 18 | open savings published catalogue from rates | 47 |  | 26/35 | 89 | 550 |  |
| 19 | back from savings catalogue | 6677 |  | 21/28 | 97 | 568 |  |
| 20 | switch to term deposits and see a priced offer | 60 | +12 | 94/126 | 85 | 576 |  |
| 21 | open td published catalogue from rates | 49 |  | 27/35 | 85 | 586 |  |
| 22 | back from td catalogue | 41 |  | 22/30 | 93 | 596 |  |
| 23 | switch to home loans | 2396 | +2341 | 7/11 | 77 | 630 |  |
| 24 | open filters | 53 | -33 | 24/27 | 129 | 627 |  |
| 25 | close filters | 40 | -31 | 6/8 | 150 | 628 |  |
| 26 | open market from rates changes | 48 |  | 16/27 | 65 | 624 |  |
| 27 | return to rates after changes | 44 |  | 25/36 | 65 | 669 |  |
| 28 | open market | 56 | +12 | 15/25 | 61 | 664 |  |
| 29 | open bank behaviour | 47 |  | 23/32 | 121 | 655 |  |
| 30 | compare responses to cuts | 56 |  | 7/13 | 77 | 651 |  |
| 31 | return from bank behaviour | 46 |  | 20/28 | 105 | 670 |  |
| 32 | open bank response fact sheet | 41 |  | 49/74 | 85 | 639 |  |
| 33 | verify and dismiss native bank response share | 17 |  | 9/12 | 150 | 651 |  |
| 34 | return from bank response fact sheet | 58 |  | 15/20 | 73 | 673 |  |
| 35 | open rba | 2820 | +171 | 62/79 | 77 | 657 |  |
| 36 | scroll rba | 820 | +10 | 31/52 | 73 | 659 |  |
| 37 | back from rba | 51 | -1 | 13/19 | 69 | 688 |  |
| 38 | collapse market movers before sharing | 54 |  | 6/13 | 48 | 666 |  |
| 39 | collapse customer benefit before sharing | 44 |  | 8/13 | 65 | 671 |  |
| 40 | verify and dismiss native Market changes share | 20 |  | 35/58 | 77 | 660 |  |
| 41 | scroll market | 718 | -39 | 13/26 | 65 | 659 |  |
| 42 | open saved | 42 | -12 | 15/25 | 93 | 660 |  |
| 43 | return to rates | 43 | -7 | 22/33 | 65 | 695 |  |
| 44 | verify Income Plus rate history | 46 | -16 | 341/447 | 85 | 272 | 3 errors |
| 45 | start category switch | 38 | -14 | 142/198 | 97 | 318 |  |
| 46 | open term deposits | 163 | +118 | 165/243 | 85 | 337 | boot js-start 1339159, layout-mounted 1339849, hydrated 1340908, cache-read 1341829, core-ready 1342684, splash-hide 1342936, manifest 1345554, resolved 1346154, details-cache-read 1359354, suitability-built 1359356, post-refresh-wait 1359880, rows-prepared 1363504, search-index-idle 1363504, detail-filters-idle 1363504, leading-requested 1363504, last-intent 1363504, last-pricing 1364459, leading-scoped 1370648, leading-page 1370648, pricing-ready 1378803, last-rows 1378803, rates-ready 1386494, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 91, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 11, pricing-scope-ms 13546, filter-ms 2650, sort-runs 1, sort-rows 3058, sort-yields 10, sort-ms 578 |
| 47 | verify term deposit rates | 731 | +9 | 32/48 | 73 | 419 | UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible [] |
| 48 | start search from rates | 23 | -25 | 115/155 | 85 | 429 |  |
| 49 | open savings search | 57 | +5 | 67/90 | 89 | 447 |  |
| 50 | inspect savings quote | 47 | -34 | 40/60 | 85 | 449 |  |
| 51 | return from savings quote | 46 | +1 | 12/21 | 77 | 444 |  |
| 52 | search Macquarie | 157 | -3439 | 89/107 | 150 | 480 |  |
| 53 | verify Macquarie result | 18 | +2 | 14/16 | 16 | 467 | 2 errors |
| 54 | clear query and restore results | 47 | +3 | 32/43 | 81 | 492 |  |
| 55 | return from savings search | 49 | +3 | 88/120 | 89 | 514 |  |
| 56 | start filter rollback | 17 | -30 | 22/27 | 77 | 477 | 29 errors |
| 57 | open mortgage filter draft | 7661 | +7623 | 23/26 | 350 | 480 |  |
| 58 | select fixed in draft | 47 | +6 | 11/13 | 105 | 478 |  |
| 59 | discard unsaved filter draft | 40 | -3 | 8/8 | 200 | 485 |  |
| 60 | verify fixed was not applied | 42 | -3 | 24/26 | 150 | 484 |  |
| 61 | close verified filter draft | 49 | +9 | 8/9 | 150 | 484 |  |
| 62 | start save from rates | 15 | -36 | 1/1 | 16 | 481 |  |
| 63 | open unsaved rate | 50 | +11 | 15/27 | 85 | 491 |  |
| 64 | save a rate | 47 |  | 19/25 | 200 | 485 |  |
| 65 | keep alerts off | 54 |  | 3/4 | 200 | 485 |  |
| 66 | leave saved product | 52 |  | 16/22 | 85 | 489 |  |
| 67 | restart with a saved rate | 6057 |  | 51/74 | 85 | 245 | 1 errors; start 5723ms |
| 68 | verify saved rate after restart | 48 |  | 32/51 | 125 | 229 |  |
| 69 | dismiss update before saved product | 19 |  |  |  | 314 |  |
| 70 | open product from saved rates | 42 |  | 252/357 | 81 | 348 |  |
| 71 | remove saved rate | 9169 |  | 8/16 | 46 | 403 |  |
| 72 | leave removed product | 46 |  | 7/10 | 97 | 390 |  |
| 73 | follow browse rates recovery | 44 |  | 108/153 | 85 | 414 |  |
| 74 | start compare from rates | 18 | -38 | 15/23 | 77 | 441 |  |
| 75 | enter selection mode | 55 | +15 | 11/16 | 77 | 466 | boot js-start 1520144, layout-mounted 1520869, hydrated 1520965, cache-read 1522652, core-ready 1523529, splash-hide 1523589, manifest 1525472, resolved 1526472, post-refresh-wait 1526553, details-cache-read 1570747, suitability-built 1570748, rows-prepared 1591868, search-index-idle 1591868, detail-filters-idle 1591868, leading-requested 1591868, last-intent 1591868, last-pricing 1593210, leading-scoped 1596608, leading-page 1596608, pricing-ready 1605481, last-rows 1605481, rates-ready 1606182, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 199, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11210, filter-runs 2, filter-rows 37601, filter-yields 14, filter-ms 273, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 77 |
| 76 | select first comparison rate | 47 | -4 | 11/16 | 73 | 485 |  |
| 77 | select second comparison rate | 57 | +11 | 13/16 | 61 | 474 |  |
| 78 | open two-rate comparison | 42 | -6 | 17/28 | 150 | 493 |  |
| 79 | return from two-rate comparison | 7117 | +7071 | 21/27 | 85 | 490 |  |
| 80 | open savings profile | 15 | -42 | 15/24 | 65 | 485 |  |
| 81 | open savings features | 46 | +1 | 18/22 | 350 | 481 |  |
| 82 | require Card access | 48 | -47 | 13/14 | 97 | 490 |  |
| 83 | require PayID | 13396 | +13349 | 12/15 | 89 | 534 |  |
| 84 | require Unlimited transactions | 36 |  | 11/13 | 109 | 525 |  |
| 85 | require Bill payment | 13287 |  | 11/13 | 93 | 528 |  |
| 86 | save four savings features | 53 |  | 11/14 | 125 | 542 |  |
| 87 | open savings rate kinds | 13343 |  | 22/23 | 150 | 533 |  |
| 88 | choose ongoing savings | 42 |  | 21/25 | 105 | 536 |  |
| 89 | reconcile saved savings matches | 6821 |  | 44/69 | 85 | 554 |  |
| 90 | narrow saved accounts to an empty search | 73 |  | 130/160 | 129 | 557 |  |
| 91 | reset empty savings view | 49 |  | 26/33 | 77 | 561 |  |
| 92 | open a priced matching account | 38 |  | 30/46 | 73 | 564 | 1 errors |
| 93 | restore audit profile | 14 | -36 | 13/24 | 65 | 561 |  |
| 94 | clear audit requirements | 48 | +32 | 30/55 | 73 | 562 |  |
| 95 | leave savings profile | 15477 |  | 13/23 | 89 | 579 |  |
| 96 | restore home loans rates | 16 |  | 128/170 | 81 | 583 |  |
| 97 | cold start | 4616 | -5219 | 18/25 | 400 | 224 | 3 errors; start 4161ms |
| 98 | /browse | 17 | -2349 | 22/25 | 250 | 329 | boot js-start 1799635, layout-mounted 1799840, hydrated 1799878, cache-read 1801258, core-ready 1802090, splash-hide 1802163, manifest 1803282, resolved 1804343, post-refresh-wait 1804452, rows-prepared 1812550, search-index-idle 1812550, detail-filters-idle 1812550, leading-requested 1812550, last-intent 1812550, last-pricing 1812778, leading-scoped 1813712, leading-page 1813712, pricing-ready 1814340, last-rows 1814340, rates-ready 1815100, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 25, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1136, filter-runs 2, filter-rows 37601, filter-yields 18, filter-ms 584, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 80 |
| 99 | /watchlist | 14 | -40 | 4/4 | 48 | 387 |  |
| 100 | /market | 8857 | +8815 | 12/18 | 73 | 409 |  |
| 101 | /tools | 52 | -7 | 18/25 | 300 | 250 | 1 errors |
| 102 | /trends | 17 | -6270 | 17/28 | 69 | 229 |  |
| 103 | /search | 16 | -29 | 36/44 | 250 | 346 | boot js-start 1848168, layout-mounted 1848344, hydrated 1848511, cache-read 1849851, core-ready 1850670, rows-prepared 1850833, search-index-idle 1850833, detail-filters-idle 1850833, last-intent 1850833, splash-hide 1850840, manifest 1853307, resolved 1853555, post-refresh-wait 1854183, leading-requested 1872022, last-pricing 1872385, leading-scoped 1873807, leading-page 1873807, pricing-ready 1874806, last-rows 1874806, rates-ready 1875127, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1605, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 208, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 25 |
| 104 | /banks | 15 | -24 | 26/34 | 121 | 410 |  |
| 105 | /bank-behaviour | 14 |  | 24/36 | 97 | 405 |  |
| 106 | /bank-rates | 15 | -30 | 10/12 | 65 | 463 |  |
| 107 | /categories | 15 | -50 | 33/44 | 101 | 466 |  |
| 108 | /catalogue | 13 | -45 | 32/45 | 93 | 462 |  |
| 109 | /compare | 14 | -51 | 14/16 | 109 | 460 |  |
| 110 | /matches | 14 | -46 | 30/42 | 97 | 464 |  |
| 111 | /calculator | 226 | +165 | 18/23 | 97 | 240 | 3 errors |
| 112 | /projections | 3842 | +3792 | 11/13 | 300 | 261 | 1 errors |
| 113 | /profile | 15 | -31 | 15/22 | 89 | 198 |  |
| 114 | /research | 17 | -30 | 19/29 | 77 | 313 |  |
| 115 | /rba | 2250 | +2175 | 12/21 | 113 | 346 |  |
| 116 | /rba-response | 15 | -37 | 21/31 | 81 | 347 |  |
| 117 | /settings | 15 | -42 | 16/29 | 69 | 345 |  |
| 118 | /about | 16 | -27 | 13/24 | 69 | 347 |  |
| 119 | /terms | 14 | -39 | 11/24 | 57 | 350 |  |
| 120 | /privacy | 14 | -34 |  |  | 349 |  |
| 121 | /third-party-notices | 15 | -30 | 13/24 | 65 | 351 |  |
| 122 | /node | 17 | -25 | 21/31 | 129 | 376 | boot js-start 1962734, layout-mounted 1962938, hydrated 1963218, cache-read 1964544, core-ready 1965409, splash-hide 1965502, manifest 1967305, resolved 1967423, post-refresh-wait 1967644, rows-prepared 2065119, search-index-idle 2065119, detail-filters-idle 2065119, leading-requested 2065119, last-intent 2065119, pricing-ready 2065337, last-catalogue 2065337, details-cache-read 2068750, suitability-built 2068751, rates-ready 2068853, pricing-starts 1 |
| 123 | /passthrough | 16 | -37 |  |  | 406 |  |
| 124 | /calculation-receipt | 16 | -34 | 27/38 | 89 | 408 |  |
| 125 | /rate-receipt | 15 | -29 | 7/9 | 77 | 415 |  |
| 126 | warm resume | 430 | -702 | 3/4 | 65 | 419 |  |
| 127 | cold relaunch | 4452 | -482 | 29/37 | 77 | 260 | 1 errors; start 4046ms |
| 128 | about | 15 | -40 | 13/22 | 69 | 221 |  |
| 129 | audit screen | 37 | -4 | 121/208 | 65 | 319 |  |
| 130 | audit 0 min | 0 | 0 | 25/26 | 117 | 518 |  |
| 131 | audit 1 min | 0 | 0 | 685/785 | 113 | 632 | 80 errors |
| 132 | audit 3 min | 0 |  | 838/954 | 105 | 858 | 80 errors |
| 133 | audit 5 min | 0 | 0 | 812/967 | 109 | 852 | 80 errors |
| 134 | audit 6 min | 0 |  | 359/426 | 105 | 951 | 80 errors |
| 135 | audit 7 min | 0 | 0 | 201/221 | 117 | 894 | 80 errors |
| 136 | audit 8 min | 0 | 0 | 637/739 | 117 | 893 | 80 errors |
| 137 | audit 9 min | 0 | 0 | 392/436 | 109 | 932 | 80 errors |
| 138 | audit 11 min | 0 | 0 | 786/900 | 109 | 1090 | 80 errors |
| 139 | audit 12 min | 0 | 0 | 353/417 | 101 | 1032 | 80 errors |
| 140 | audit 13 min | 0 | 0 | 164/184 | 113 | 1052 | 80 errors |
| 141 | audit 14 min | 0 | 0 | 689/781 | 113 | 1080 | 80 errors |
| 142 | audit 16 min | 0 | 0 | 334/424 | 65 | 1014 | 80 errors |
| 143 | audit 17 min | 0 | 0 | 35/44 | 89 | 1046 |  |
| 144 | audit finished | 0 | 0 | 86/141 | 69 | 1050 |  |
| 145 | audit result 1 | 0 | 0 |  |  | 1050 |  |
| 146 | audit result 2 | 0 | 0 |  |  | 1048 |  |
| 147 | audit result 3 | 0 | 0 |  |  | 1056 |  |
| 148 | audit result 4 | 0 | 0 |  |  | 1047 |  |
| 149 | audit result 5 | 0 | 0 |  |  | 1050 |  |
| 150 | audit result 6 | 0 | 0 |  |  | 1048 |  |
| 151 | audit result 7 | 0 | 0 |  |  | 1048 |  |
| 152 | audit result 8 | 0 | 0 |  |  | 1054 |  |
| 153 | audit result 9 | 0 | 0 |  |  | 1051 |  |
| 154 | audit result 10 | 0 | 0 |  |  | 1053 |  |
| 155 | audit result 11 | 0 | 0 |  |  | 1053 |  |
| 156 | audit result 12 | 0 | 0 |  |  | 1051 |  |
| 157 | about for debug log | 17 | -5125 | 21/33 | 65 | 1062 |  |
| 158 | debug log screen | 26 | 0 | 110/216 | 57 | 1070 |  |
| 159 | debug log uploaded | 0 | 0 | 26/29 | 133 | 1201 |  |

## Fatal lines
```
56 E/unknown:MountItemDispatcher(20931): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 5618 for commandId: blur
```

## Errors

### 1 open app
```
12-12 10:02:33.708 E/australianrates(16514): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 10:08:43.042 E/australianrates(20931): Not starting debugger since process cannot load the jdwp agent.
12-12 10:08:49.783 E/SurfaceSyncGroup(20931): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-12 10:08:49.783 E/SurfaceSyncGroup(20931): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 53 verify Macquarie result
```
12-12 10:10:31.123 E/FrameTracker(20931): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 10:10:33.902 E/FrameTracker(20931): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 56 start filter rollback
```
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	... 19 more
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at B3.h.doFrame(SourceFile:1)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.os.Looper.loop(Looper.java:294)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 10:10:49.383 E/unknown:MountItemDispatcher(20931): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 67 restart with a saved rate
```
12-12 10:11:44.298 E/australianrates(23093): Not starting debugger since process cannot load the jdwp agent.
```

### 92 open a priced matching account
```
12-12 10:15:35.612 E/FrameTracker(23093): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 97 cold start
```
12-12 10:16:25.073 E/australianrates(26407): Not starting debugger since process cannot load the jdwp agent.
12-12 10:16:28.999 E/SurfaceSyncGroup(26407): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-12 10:16:29.000 E/SurfaceSyncGroup(26407): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 101 /tools
```
12-12 10:17:13.287 E/australianrates(27038): Not starting debugger since process cannot load the jdwp agent.
```

### 111 /calculator
```
12-12 10:18:50.780 E/australianrates(28288): Not starting debugger since process cannot load the jdwp agent.
12-12 10:18:55.033 E/SurfaceSyncGroup(28288): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-12 10:18:55.033 E/SurfaceSyncGroup(28288): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 112 /projections
```
12-12 10:19:07.932 E/australianrates(28527): Not starting debugger since process cannot load the jdwp agent.
```

### 127 cold relaunch
```
12-12 10:21:36.411 E/australianrates(30478): Not starting debugger since process cannot load the jdwp agent.
```

### 131 audit 1 min
```
12-12 10:22:46.867 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9573.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":233,"liveStage:revision:verified:ms":30.2,"liveStage:Core asset:downloaded:ms":370.9,"liveStage:Core asset:hash-verified:ms":11.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":334.8,"liveStage:Core asset:inflated:ms":0.4,"liveStage:Core asset:text-decoded:ms":0.9,"liveStage:Core asset:decoded:ms":224.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":598.8,"liveStage:Details asset:downloaded:ms":1434.5,"liveStage:Details asset:hash-verified:ms":33.4,"liveStage:Details asset:native-inflated-a…
12-12 10:22:46.869 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:22:46.869 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:22:46.869 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:22:46.869 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:22:46.869 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:22:46.869 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:22:46.869 E/unknown:ReactNative(30478): _next@1:596471
```

### 132 audit 3 min
```
12-12 10:24:05.843 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3969.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3175,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":3175,"firstReadyFrameObserved":true,"firstReadyFrameMs":3067.0040119998157,"backgroundSettleMs":549,"destinationReadinessMs":3067,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":35,"firstBackMs":35,"firstBackDestination":"/performance-audit","originReadinessMs":1.1,"backDestination":"/performance-audit"…
12-12 10:24:05.847 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:24:05.847 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:24:05.847 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:24:05.847 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:24:05.847 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:24:05.847 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:24:05.847 E/unknown:ReactNative(30478): _next@1:596471
```

### 133 audit 5 min
```
12-12 10:25:56.704 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3827.2,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":402.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2761.3,"forwardWorkMs":2761.3,"navigationCommitMs":0.1,"firstReadyFrameMs":2761.3,"firstReadyFrameObserved":true,"readinessMs":2761.3,"backgroundSe…
12-12 10:25:56.706 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:25:56.706 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:25:56.706 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:25:56.706 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:25:56.706 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:25:56.706 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:25:56.706 E/unknown:ReactNative(30478): _next@1:596471
```

### 134 audit 6 min
```
12-12 10:27:34.288 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":950.4,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":207.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":89.8,"forwardWorkMs":89.8,"navigationCommitMs":0,"firstReadyFrameMs":89.7,"firstReadyFr…
12-12 10:27:34.289 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:27:34.289 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:27:34.289 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:27:34.289 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:27:34.289 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:27:34.289 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:27:34.289 E/unknown:ReactNative(30478): _next@1:596471
```

### 135 audit 7 min
```
12-12 10:28:29.605 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1733.7,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/ANZ%20Plus%7CSAVING02%7CTRANS_AND_SAVINGS_ACCOUNTS%7CANZ%20Plus%20Flex%20Saver","expectedPath":"/product/ANZ%20Plus%7CSAVING02%7CTRANS_AND_SAVINGS_ACCOUNTS%7CANZ%20Plus%20Flex%20Saver","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0…
12-12 10:28:29.606 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:28:29.606 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:28:29.606 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:28:29.606 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:28:29.606 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:28:29.606 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:28:29.606 E/unknown:ReactNative(30478): _next@1:596471
```

### 136 audit 8 min
```
12-12 10:29:32.072 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10077.2,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":8899.9,"preActionWaitMs":513,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"o…
12-12 10:29:32.074 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:29:32.074 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:29:32.074 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:29:32.074 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:29:32.074 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:29:32.074 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:29:32.074 E/unknown:ReactNative(30478): _next@1:596471
```

### 137 audit 9 min
```
12-12 10:30:49.505 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-first-pass.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (first-pass)","kind":"journey","status":"fail","durationMs":8091.9,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"…
12-12 10:30:49.506 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:30:49.506 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:30:49.506 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:30:49.506 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:30:49.506 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:30:49.506 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:30:49.506 E/unknown:ReactNative(30478): _next@1:596471
```

### 138 audit 11 min
```
12-12 10:31:58.538 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":3968,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":405.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2911,"forwardWorkMs":2911,"navigationCommitMs":0.1,"firstReadyFrameMs":2910.9,"firstReadyFrameObserved":true,"readinessMs":2910.9,"backgroundSettleMs":651,"readi…
12-12 10:31:58.539 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:31:58.539 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:31:58.539 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:31:58.539 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:31:58.539 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:31:58.539 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:31:58.539 E/unknown:ReactNative(30478): _next@1:596471
```

### 139 audit 12 min
```
12-12 10:33:35.705 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1367.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/ANZ%20Plus%7CSAVING02%7CTRANS_AND_SAVINGS_ACCOUNTS%7CANZ%20Plus%20Flex%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore"…
12-12 10:33:35.706 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:33:35.706 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:33:35.706 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:33:35.706 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:33:35.706 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:33:35.706 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:33:35.706 E/unknown:ReactNative(30478): _next@1:596471
```

### 140 audit 13 min
```
12-12 10:34:21.208 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":9647,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":186,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":89.1,"forwardWorkMs":89.1,"navigationCommitMs":0.1,"firstReadyFrameMs":89.1,"firstReadyFrameObserved":true,"readinessMs":89.1,"backgroundSettleMs":9371.1,"readinessQuietWin…
12-12 10:34:21.210 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:34:21.210 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:34:21.210 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:34:21.210 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:34:21.210 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:34:21.210 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:34:21.210 E/unknown:ReactNative(30478): _next@1:596471
```

### 141 audit 14 min
```
12-12 10:35:24.735 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout"…
12-12 10:35:24.736 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:35:24.736 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:35:24.736 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:35:24.736 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:35:24.736 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:35:24.736 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:35:24.736 E/unknown:ReactNative(30478): _next@1:596471
```

### 142 audit 16 min
```
12-12 10:36:52.838 E/ReactNativeJS(30478): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk9nbfm-24d47f726ed7f8f6","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":8101.6,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFai…
12-12 10:36:52.840 E/unknown:ReactNative(30478): ?anon_0_@1:3832640
12-12 10:36:52.840 E/unknown:ReactNative(30478): ?anon_0_@1:3838445
12-12 10:36:52.840 E/unknown:ReactNative(30478): SyntheticError@1:164560
12-12 10:36:52.840 E/unknown:ReactNative(30478): Wrapper@1:165075
12-12 10:36:52.840 E/unknown:ReactNative(30478): _callSuper@1:149948
12-12 10:36:52.840 E/unknown:ReactNative(30478): _construct@1:165423
12-12 10:36:52.840 E/unknown:ReactNative(30478): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 4 / 84 | 4 / 591 |

Visible tier observations: matched 49
List-to-detail quotes: Mortgage matched, Savings matched, TD unverified
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 328, bank response unavailable 12
CDR values within rate type and published term: value present 4873, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 24, source payment unverified 576, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify term deposit rates: No visible product rows, UI assertion failed: missing [{"clickable":true,"containsAny":[", Rate ",", Public payable rate ",", Calculated payable rate ",", Last verified pricing "]}], still visible []
- restore home loans: Checkpoint missing
- open app: No visible product rows

