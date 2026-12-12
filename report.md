# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 9 friction, 11 slower**

- Friction: Nothing to read for 5.4 s on "open app"
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 8.8 s after "require Bill payment"
- Friction: No reaction for at least 8.8 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 2.4 s to 10.7 s
- Slower: "open term deposits" content 2.7 s to 4.9 s
- Slower: "inspect term deposit quote" content 2.5 s to 8.9 s
- Slower: "inspect term deposit quote" reaction from 2.5 s to at least 4.5 s
- Slower: "restore home loans" content 3.2 s to 5.5 s
- Slower: "open unsaved rate" content 0.0 s to 2.5 s
- Slower: "open two-rate comparison" content 3.3 s to 7.1 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.3 s
- Slower: "require PayID" content 0.0 s to 12.3 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.3 s
- Slower: "clear audit requirements" content 0.0 s to 2.1 s

**Initial Rates readiness:** 84.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 5.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 162 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 21
Baseline 1.0.511
**Audit live: outcome failed | 1040 s | audit log 886637 bytes (audit-log.txt) https://paste.c-net.org/52990770-439f-6bdd-6281-4fc33afaca94 | debug log 5831743 bytes read from host https://paste.c-net.org/eb872b3d-974a-d702-0126-1f0c71f0e5ad**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15117 | -39575 | 146/211 | 81 | 320 | 1 errors; start 2602ms |
| 2 | open Rates from Market | 42 |  | 78/116 | 81 | 374 |  |
| 3 | open product | 36 | -19 | 12/26 | 150 | 444 |  |
| 4 | scroll product | 783 | +59 | 30/56 | 69 | 428 |  |
| 5 | scroll open fees and features | 749 |  | 28/53 | 65 | 425 |  |
| 6 | scroll open eligibility and constraints | 741 |  | 29/55 | 61 | 409 |  |
| 7 | scroll product sources | 791 | -34 | 34/63 | 61 | 468 |  |
| 8 | scroll past attributes to history | 731 |  | 38/70 | 69 | 513 |  |
| 9 | back to rates | 37 | -21 | 16/24 | 85 | 499 | boot js-start 946232, layout-mounted 946792, cache-read 947087, hydrated 947240, splash-hide 947240, manifest 948212, resolved 948684, core-fetched 953189, core-saved 953945, details-start 954219, details-fetched 957832, suitability-built 958907, post-refresh-wait 959949, rows-prepared 968348, search-index-idle 968348, detail-filters-idle 968348, leading-requested 968348, last-intent 968348, last-pricing 968756, leading-scoped 971548, leading-page 971548, pricing-ready 978278, last-rows 978278, details-saved 979155, refresh-done 980987, rates-ready 1031015, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 154, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8869, filter-runs 3, filter-rows 50322, filter-yields 15, filter-cancels 1, filter-ms 1048, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 46 |
| 10 | scroll rates 1 | 837 | -12 | 36/57 | 65 | 521 |  |
| 11 | scroll rates 2 | 767 | -33 | 21/41 | 81 | 513 |  |
| 12 | scroll rates back | 686 | -13 |  |  | 511 |  |
| 13 | restore rates list after scrolls | 13 |  | 14/23 | 57 | 540 |  |
| 14 | open lenders | 46 | +5 | 21/24 | 200 | 543 |  |
| 15 | scroll lenders | 760 | -123 | 20/23 | 125 | 544 |  |
| 16 | back from lenders | 44 | +2 | 7/9 | 101 | 534 |  |
| 17 | switch to savings and see a priced account | 34 | -17 | 49/82 | 73 | 536 |  |
| 18 | open savings published catalogue from rates | 31 |  | 22/34 | 93 | 542 |  |
| 19 | back from savings catalogue | 35 |  | 19/30 | 97 | 552 |  |
| 20 | switch to term deposits and see a priced offer | 32 | -16 | 69/107 | 77 | 561 |  |
| 21 | open td published catalogue from rates | 34 |  | 23/34 | 93 | 568 |  |
| 22 | back from td catalogue | 33 |  | 20/32 | 85 | 583 |  |
| 23 | switch to home loans | 2395 | +2340 | 10/14 | 65 | 615 |  |
| 24 | open filters | 34 | -52 | 21/26 | 125 | 611 |  |
| 25 | close filters | 36 | -35 | 7/8 | 109 | 613 |  |
| 26 | open market from rates changes | 55 |  | 16/29 | 53 | 610 |  |
| 27 | return to rates after changes | 47 |  | 18/31 | 65 | 649 |  |
| 28 | open market | 42 | -2 | 13/28 | 61 | 649 |  |
| 29 | open bank behaviour | 39 |  | 23/32 | 117 | 640 |  |
| 30 | compare responses to cuts | 38 |  | 6/14 | 44 | 637 |  |
| 31 | return from bank behaviour | 37 |  | 23/31 | 85 | 654 |  |
| 32 | open bank response fact sheet | 37 |  | 39/67 | 69 | 626 |  |
| 33 | verify and dismiss native bank response share | 12 |  | 12/19 | 150 | 637 |  |
| 34 | return from bank response fact sheet | 36 |  | 12/22 | 73 | 661 |  |
| 35 | open rba | 2561 | -88 | 80/100 | 65 | 649 |  |
| 36 | scroll rba | 741 | -69 | 29/54 | 65 | 647 |  |
| 37 | back from rba | 46 | -6 | 12/20 | 61 | 672 |  |
| 38 | collapse market movers before sharing | 42 |  | 6/14 | 53 | 660 |  |
| 39 | collapse customer benefit before sharing | 34 |  | 7/14 | 53 | 656 |  |
| 40 | verify and dismiss native Market changes share | 13 |  | 16/42 | 53 | 649 |  |
| 41 | scroll market | 812 | +55 | 26/48 | 77 | 647 |  |
| 42 | open saved | 30 | -24 | 9/19 | 61 | 648 |  |
| 43 | return to rates | 38 | -12 | 20/35 | 65 | 677 |  |
| 44 | verify Income Plus rate history | 90 | +28 | 185/289 | 77 | 253 | 1 errors |
| 45 | start category switch | 17 | -35 | 75/116 | 85 | 310 |  |
| 46 | open term deposits | 36 | -9 | 63/100 | 73 | 331 | boot js-start 1286198, layout-mounted 1286842, hydrated 1287425, cache-read 1288482, core-ready 1289125, splash-hide 1289325, manifest 1290369, resolved 1291460, details-cache-read 1298578, suitability-built 1298579, post-refresh-wait 1298980, rows-prepared 1302264, search-index-idle 1302264, detail-filters-idle 1302264, leading-requested 1302264, last-intent 1302264, last-pricing 1302633, leading-scoped 1305884, leading-page 1305884, pricing-ready 1311545, last-rows 1311545, rates-ready 1314311, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 155, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7913, filter-runs 2, filter-rows 18953, filter-yields 4, filter-cancels 1, filter-ms 1315, sort-runs 1, sort-rows 3058, sort-yields 7, sort-ms 196 |
| 47 | verify term deposit rates | 790 | +68 | 35/57 | 77 | 421 |  |
| 48 | inspect term deposit quote | 6697 | +6642 | 16/28 | 93 | 433 |  |
| 49 | return from term deposit quote | 34 | -16 | 12/25 | 69 | 422 |  |
| 50 | restore home loans | 37 | -6 | 72/112 | 77 | 433 |  |
| 51 | start search from rates | 16 | -32 | 12/23 | 69 | 466 |  |
| 52 | open savings search | 48 | -4 | 47/81 | 73 | 473 |  |
| 53 | inspect savings quote | 37 | -44 | 25/47 | 69 | 475 |  |
| 54 | return from savings quote | 34 | -11 | 13/23 | 65 | 472 |  |
| 55 | search Macquarie | 119 | -3477 | 81/102 | 133 | 490 |  |
| 56 | verify Macquarie result | 12 | -4 | 16/16 | 16 | 483 | 1 errors |
| 57 | clear query and restore results | 34 | -10 | 24/35 | 69 | 495 |  |
| 58 | return from savings search | 37 | -9 | 13/20 | 61 | 498 |  |
| 59 | start filter rollback | 13 | -34 | 17/26 | 48 | 517 | 29 errors |
| 60 | open mortgage filter draft | 39 | +1 | 22/28 | 450 | 527 |  |
| 61 | select fixed in draft | 35 | -6 | 8/11 | 73 | 521 |  |
| 62 | discard unsaved filter draft | 47 | +4 | 7/10 | 150 | 524 |  |
| 63 | verify fixed was not applied | 35 | -10 | 21/26 | 150 | 531 |  |
| 64 | close verified filter draft | 33 | -7 | 7/9 | 150 | 533 |  |
| 65 | start save from rates | 12 | -39 | 1/1 | 16 | 531 |  |
| 66 | open unsaved rate | 35 | -4 | 17/27 | 85 | 553 |  |
| 67 | save a rate | 43 |  | 19/21 | 200 | 546 |  |
| 68 | keep alerts off | 32 |  | 5/5 | 150 | 546 |  |
| 69 | leave saved product | 35 |  | 13/23 | 65 | 553 |  |
| 70 | restart with a saved rate | 5011 |  | 50/78 | 85 | 227 | 1 errors; start 4732ms |
| 71 | verify saved rate after restart | 34 |  | 19/37 | 150 | 209 |  |
| 72 | dismiss update before saved product | 12 |  |  |  | 314 |  |
| 73 | open product from saved rates | 35 |  | 177/283 | 73 | 408 |  |
| 74 | remove saved rate | 4492 |  | 7/16 | 53 | 427 |  |
| 75 | leave removed product | 38 |  | 7/11 | 77 | 410 |  |
| 76 | follow browse rates recovery | 39 |  | 70/99 | 85 | 433 |  |
| 77 | start compare from rates | 16 | -40 | 18/29 | 61 | 461 | boot js-start 1436794, layout-mounted 1437216, hydrated 1437518, cache-read 1438961, core-ready 1439585, splash-hide 1439630, manifest 1441554, resolved 1442189, post-refresh-wait 1442392, details-cache-read 1481664, suitability-built 1481665, rows-prepared 1496993, search-index-idle 1496993, detail-filters-idle 1496993, leading-requested 1496993, last-intent 1496993, last-pricing 1497728, leading-scoped 1499610, leading-page 1499610, pricing-ready 1506286, last-rows 1506286, rates-ready 1506682, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 157, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8013, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 152, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 24 |
| 78 | enter selection mode | 42 | +2 | 8/17 | 65 | 467 |  |
| 79 | select first comparison rate | 35 | -16 | 9/15 | 61 | 500 |  |
| 80 | select second comparison rate | 33 | -13 | 13/18 | 77 | 489 |  |
| 81 | open two-rate comparison | 4512 | +4464 | 17/32 | 133 | 500 |  |
| 82 | return from two-rate comparison | 33 | -13 | 18/31 | 81 | 493 |  |
| 83 | open savings profile | 12 | -45 | 9/23 | 77 | 496 |  |
| 84 | open savings features | 29 | -16 | 15/19 | 250 | 488 |  |
| 85 | require Card access | 31 | -64 | 12/15 | 77 | 498 |  |
| 86 | require PayID | 8677 | +8630 | 11/15 | 69 | 536 |  |
| 87 | require Unlimited transactions | 35 |  | 9/15 | 81 | 555 |  |
| 88 | require Bill payment | 11033 |  | 12/14 | 93 | 528 |  |
| 89 | save four savings features | 46 |  | 11/15 | 109 | 529 |  |
| 90 | open savings rate kinds | 10986 |  | 24/24 | 150 | 549 |  |
| 91 | choose ongoing savings | 39 |  | 18/23 | 113 | 543 |  |
| 92 | reconcile saved savings matches | 4356 |  | 32/50 | 81 | 563 |  |
| 93 | narrow saved accounts to an empty search | 95 |  | 113/155 | 121 | 567 |  |
| 94 | reset empty savings view | 36 |  | 22/36 | 69 | 570 |  |
| 95 | open a priced matching account | 34 |  | 27/42 | 65 | 575 | 1 errors |
| 96 | restore audit profile | 11 | -39 | 12/25 | 81 | 560 |  |
| 97 | clear audit requirements | 36 | +20 | 28/56 | 65 | 543 |  |
| 98 | leave savings profile | 10915 |  | 13/26 | 65 | 555 |  |
| 99 | restore home loans rates | 14 |  | 101/151 | 73 | 561 |  |
| 100 | cold start | 3980 | -5855 | 16/25 | 300 | 248 | 1 errors; start 3652ms |
| 101 | /browse | 16 | -2350 | 17/28 | 150 | 378 | boot js-start 1673835, layout-mounted 1674017, hydrated 1674017, cache-read 1675220, core-ready 1675860, splash-hide 1675921, manifest 1676812, resolved 1677542, post-refresh-wait 1677754, rows-prepared 1685708, search-index-idle 1685708, detail-filters-idle 1685708, leading-requested 1685708, last-intent 1685708, last-pricing 1685959, leading-scoped 1686727, leading-page 1686727, pricing-ready 1687343, last-rows 1687343, rates-ready 1687731, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 20, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 999, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 152, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 24 |
| 102 | /watchlist | 12 | -42 | 2/3 | 40 | 400 |  |
| 103 | /market | 6489 | +6447 | 11/21 | 53 | 427 |  |
| 104 | /tools | 43 | -16 | 17/24 | 350 | 289 | 1 errors |
| 105 | /trends | 11 | -6276 | 19/34 | 125 | 216 |  |
| 106 | /search | 18 | -27 | 35/46 | 150 | 359 | boot js-start 1720215, layout-mounted 1720389, hydrated 1720389, cache-read 1721567, core-ready 1722180, rows-prepared 1722331, search-index-idle 1722331, detail-filters-idle 1722331, last-intent 1722331, splash-hide 1722339, manifest 1724075, resolved 1724354, post-refresh-wait 1724882, leading-requested 1742428, last-pricing 1742609, leading-scoped 1743832, leading-page 1743832, pricing-ready 1744855, last-rows 1744855, rates-ready 1745148, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1632, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 150, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 57 |
| 107 | /banks | 14 | -25 | 24/34 | 101 | 422 |  |
| 108 | /bank-behaviour | 13 |  | 23/34 | 89 | 439 |  |
| 109 | /bank-rates | 4333 | +4288 | 18/30 | 61 | 476 |  |
| 110 | /categories | 17 | -48 | 32/51 | 81 | 498 |  |
| 111 | /catalogue | 12 | -46 | 35/51 | 97 | 494 |  |
| 112 | /compare | 13 | -52 | 13/19 | 109 | 478 |  |
| 113 | /matches | 18 | -42 | 35/53 | 77 | 482 |  |
| 114 | /calculator | 125 | +64 | 20/30 | 117 | 291 | 1 errors |
| 115 | /projections | 3722 | +3672 | 13/16 | 400 | 272 | 1 errors |
| 116 | /profile | 13 | -33 | 11/21 | 77 | 230 |  |
| 117 | /research | 13 | -34 | 17/33 | 65 | 309 |  |
| 118 | /rba | 12 | -63 | 12/23 | 89 | 330 |  |
| 119 | /rba-response | 13 | -39 | 17/29 | 101 | 325 |  |
| 120 | /settings | 12 | -45 | 13/28 | 65 | 328 |  |
| 121 | /about | 13 | -30 | 12/26 | 61 | 328 |  |
| 122 | /terms | 12 | -41 | 12/25 | 65 | 334 |  |
| 123 | /privacy | 11 | -37 |  |  | 329 |  |
| 124 | /third-party-notices | 13 | -32 | 13/25 | 57 | 333 |  |
| 125 | /node | 14 | -28 | 24/37 | 150 | 407 | boot js-start 1836657, layout-mounted 1836863, hydrated 1837668, cache-read 1838591, core-ready 1839366, splash-hide 1839458, manifest 1841234, resolved 1841338, post-refresh-wait 1841549, rows-prepared 1933919, search-index-idle 1933919, detail-filters-idle 1933919, leading-requested 1933919, last-intent 1933919, pricing-ready 1934359, last-catalogue 1934359, details-cache-read 1937069, suitability-built 1937069, rates-ready 1937157, pricing-starts 1 |
| 126 | /passthrough | 17 | -36 |  |  | 403 |  |
| 127 | /calculation-receipt | 13 | -37 | 26/37 | 93 | 401 |  |
| 128 | /rate-receipt | 13 | -31 | 6/10 | 69 | 401 |  |
| 129 | warm resume | 719 | -413 | 4/5 | 129 | 400 | start 316ms |
| 130 | cold relaunch | 3904 | -1030 | 16/28 | 150 | 245 | 1 errors; start 3503ms |
| 131 | about | 12 | -43 | 10/23 | 69 | 205 |  |
| 132 | audit screen | 39 | -2 | 105/219 | 57 | 316 |  |
| 133 | audit 0 min | 0 | 0 | 15/19 | 150 | 515 |  |
| 134 | audit 1 min | 0 | 0 | 638/759 | 101 | 633 | 80 errors |
| 135 | audit 3 min | 0 |  | 739/856 | 101 | 771 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 770/941 | 101 | 902 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 401/493 | 93 | 900 | 80 errors |
| 138 | audit 7 min | 0 | 0 | 733/893 | 105 | 973 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 355/404 | 101 | 931 | 80 errors |
| 140 | audit 10 min | 0 |  | 821/988 | 101 | 1011 | 80 errors |
| 141 | audit 11 min | 0 | 0 | 330/416 | 93 | 1099 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 190/240 | 97 | 1049 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 749/895 | 101 | 1094 | 80 errors |
| 144 | audit 15 min | 0 |  | 139/178 | 34 | 1115 |  |
| 145 | audit 16 min | 0 | 0 | 85/106 | 65 | 1051 |  |
| 146 | audit 17 min | 0 | 0 | 229/464 | 65 | 1040 |  |
| 147 | audit finished | 0 | 0 | 34/61 | 61 | 1012 |  |
| 148 | audit result 1 | 0 | 0 |  |  | 1009 |  |
| 149 | audit result 2 | 0 | 0 |  |  | 1009 |  |
| 150 | audit result 3 | 0 | 0 |  |  | 1007 |  |
| 151 | audit result 4 | 0 | 0 |  |  | 1011 |  |
| 152 | audit result 5 | 0 | 0 |  |  | 1009 |  |
| 153 | audit result 6 | 0 | 0 |  |  | 1008 |  |
| 154 | audit result 7 | 0 | 0 |  |  | 1012 |  |
| 155 | audit result 8 | 0 | 0 |  |  | 1010 |  |
| 156 | audit result 9 | 0 | 0 |  |  | 1013 |  |
| 157 | audit result 10 | 0 | 0 |  |  | 1011 |  |
| 158 | audit result 11 | 0 | 0 |  |  | 1011 |  |
| 159 | audit result 12 | 0 | 0 |  |  | 1014 |  |
| 160 | about for debug log | 14 | -5128 | 14/33 | 61 | 1024 |  |
| 161 | debug log screen | 15 | -11 | 96/221 | 53 | 1026 |  |
| 162 | debug log uploaded | 0 | 0 | 28/31 | 85 | 1169 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20709): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8532 for commandId: blur
```

## Errors

### 1 open app
```
12-12 01:59:19.868 E/australianrates(16456): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 02:04:59.788 E/australianrates(20709): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 02:06:34.691 E/FrameTracker(20709): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	... 19 more
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at B3.h.doFrame(SourceFile:1)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.os.Looper.loop(Looper.java:294)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 02:06:45.332 E/unknown:MountItemDispatcher(20709): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 02:07:30.444 E/australianrates(22931): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 02:10:45.907 E/FrameTracker(22931): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-12 02:11:28.357 E/australianrates(26029): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-12 02:12:14.908 E/australianrates(26643): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-12 02:13:54.974 E/australianrates(27968): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-12 02:14:11.106 E/australianrates(28298): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-12 02:16:32.367 E/australianrates(30274): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 1 min
```
12-12 02:17:39.655 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10148.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":223.7,"liveStage:revision:verified:ms":64.1,"liveStage:Core asset:downloaded:ms":375.5,"liveStage:Core asset:hash-verified:ms":7.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":272.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":176.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":522,"liveStage:Details asset:downloaded:ms":966.8,"liveStage:Details asset:hash-verified:ms":23.5,"liveStage:Details asset:native-inflated-and-te…
12-12 02:17:39.657 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:17:39.657 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:17:39.657 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:17:39.657 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:17:39.657 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:17:39.657 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:17:39.657 E/unknown:ReactNative(30274): _next@1:596471
```

### 135 audit 3 min
```
12-12 02:18:47.233 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3023.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2256.1,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2256.1,"firstReadyFrameObserved":true,"firstReadyFrameMs":2198.744252999779,"backgroundSettleMs":487.7,"destinationReadinessMs":2198.7,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":34.9,"firstBackMs":34.9,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/perform…
12-12 02:18:47.235 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:18:47.235 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:18:47.235 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:18:47.235 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:18:47.235 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:18:47.235 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:18:47.235 E/unknown:ReactNative(30274): _next@1:596471
```

### 136 audit 4 min
```
12-12 02:20:29.209 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3199.2,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":120.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2423.8,"forwardWorkMs":2423.8,"navigationCommitMs":0,"firstReadyFrameMs":2423.7,"firstReadyFrameObserved":true,"readinessMs":2423.7,"backgroundSett…
12-12 02:20:29.210 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:20:29.210 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:20:29.210 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:20:29.210 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:20:29.210 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:20:29.210 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:20:29.210 E/unknown:ReactNative(30274): _next@1:596471
```

### 137 audit 5 min
```
12-12 02:22:09.943 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-first-pass.route.moves.moves.open","label":"route.moves: moves.open (first-pass)","kind":"journey","status":"fail","durationMs":1276.4,"metrics":{"journeyId":"route.moves.moves.open","journeyLabel":"route.moves: moves.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.open","depth":0,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":385.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":261.5,"forwardWorkMs":261.5,"navigationCommitMs":0.1,"firstReadyFrameMs":261.4,"firstReadyFrameObserved":true,"readinessMs":261.4,"backgroun…
12-12 02:22:09.944 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:22:09.944 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:22:09.944 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:22:09.944 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:22:09.944 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:22:09.944 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:22:09.944 E/unknown:ReactNative(30274): _next@1:596471
```

### 138 audit 7 min
```
12-12 02:22:59.614 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":10014.8,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionMs":0.1,"preActionWaitMs":109.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":…
12-12 02:22:59.615 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:22:59.615 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:22:59.615 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:22:59.615 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:22:59.615 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:22:59.615 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:22:59.615 E/unknown:ReactNative(30274): _next@1:596471
```

### 139 audit 8 min
```
12-12 02:24:56.777 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-first-pass.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (first-pass)","kind":"journey","status":"fail","durationMs":8066.7,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"…
12-12 02:24:56.778 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:24:56.778 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:24:56.778 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:24:56.778 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:24:56.778 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:24:56.778 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:24:56.778 E/unknown:ReactNative(30274): _next@1:596471
```

### 140 audit 10 min
```
12-12 02:26:03.243 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":3206.2,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":142.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2401.3,"forwardWorkMs":2401.3,"navigationCommitMs":0,"firstReadyFrameMs":2401.3,"firstReadyFrameObserved":true,"readinessMs":2401.3,"backgroundSettleMs":661.3,…
12-12 02:26:03.244 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:26:03.244 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:26:03.244 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:26:03.244 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:26:03.244 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:26:03.244 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:26:03.244 E/unknown:ReactNative(30274): _next@1:596471
```

### 141 audit 11 min
```
12-12 02:27:33.727 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1250.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Beyond%20Bank%20Australia%7C32%7CTRANS_AND_SAVINGS_ACCOUNTS%7CPurple%20Bonus%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionB…
12-12 02:27:33.728 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:27:33.728 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:27:33.728 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:27:33.728 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:27:33.728 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:27:33.728 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:27:33.728 E/unknown:ReactNative(30274): _next@1:596471
```

### 142 audit 12 min
```
12-12 02:28:25.995 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1618.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Beyond%20Bank%20Australia%7C32%7CTRANS_AND_SAVINGS_ACCOUNTS%7CPurple%20Bonus%20Saver","expectedPath":"/product/Beyond%20Bank%20Australia%7C32%7CTRANS_AND_SAVINGS_ACCOUNTS%7CPurple%20Bonus%20Saver","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0…
12-12 02:28:25.999 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:28:25.999 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:28:25.999 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:28:25.999 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:28:25.999 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:28:25.999 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:28:25.999 E/unknown:ReactNative(30274): _next@1:596471
```

### 143 audit 13 min
```
12-12 02:29:24.959 E/ReactNativeJS(30274): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjsbg46-4406010ae9c1502a","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":8847.4,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":8179.5,"preActionWaitMs":4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedAction…
12-12 02:29:24.960 E/unknown:ReactNative(30274): ?anon_0_@1:3832596
12-12 02:29:24.960 E/unknown:ReactNative(30274): ?anon_0_@1:3838401
12-12 02:29:24.960 E/unknown:ReactNative(30274): SyntheticError@1:164560
12-12 02:29:24.960 E/unknown:ReactNative(30274): Wrapper@1:165075
12-12 02:29:24.960 E/unknown:ReactNative(30274): _callSuper@1:149948
12-12 02:29:24.960 E/unknown:ReactNative(30274): _construct@1:165423
12-12 02:29:24.960 E/unknown:ReactNative(30274): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 8 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 336, bank response unavailable 9
CDR values within rate type and published term: value present 4927, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

