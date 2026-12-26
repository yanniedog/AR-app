# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 11 friction, 6 slower**

- Broken: 19.6 s loading capture window · loading samples at least 17.6 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "back to rates" content 2.7 s to 5.7 s
- Slower: "restore rates list after scrolls" content 0.0 s to 2.8 s
- Slower: "scroll lenders" reaction from 3.3 s to at least 5.6 s
- Slower: "open bank response fact sheet" content 3.2 s to 5.3 s
- Slower: "start category switch" content 0.1 s to 2.5 s
- Slower: "choose ongoing savings" content 3.2 s to 7.3 s

**Initial Rates readiness:** 32.1 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #130 /node: 17.4 s loading capture window · loading samples at least 15.3 s apart · 20.3 s without confirming that loading cleared
- #114 /bank-rates: 19.7 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 165 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.598
**Audit live: outcome failed | 948 s | audit log 850834 bytes (audit-log.txt) https://paste.c-net.org/a5ccfb23-c924-63f1-9e7f-893667db1130 | debug log 5819802 bytes read from host https://paste.c-net.org/221c6763-6a0b-1bc0-18a2-e3584765f7e2**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12520 | -2379 | 166/254 | 81 | 614 | 1 errors; start 2372ms |
| 2 | open Rates from Market | 3448 | -28835 | 95/144 | 77 | 661 |  |
| 3 | open product | 41 | -13 | 14/26 | 77 | 689 | boot js-start 1007836, layout-mounted 1008351, cache-read 1008537, hydrated 1008885, splash-hide 1008885, manifest 1010120, resolved 1010197, core-fetched 1015449, core-saved 1016455, browse-ready 1016491, market-core 1016571, details-start 1020271, rows-prepared 1030882, search-index-idle 1030882, detail-filters-idle 1030882, leading-requested 1030882, last-intent 1030882, last-pricing 1031135, leading-scoped 1035514, leading-page 1035514, pricing-ready 1038303, last-rows 1038303, rates-ready 1039935, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6572, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1110, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 352 |
| 4 | scroll product | 787 | +1 | 33/52 | 69 | 683 |  |
| 5 | scroll open fees and features | 727 | -41 | 32/53 | 65 | 722 |  |
| 6 | scroll open eligibility and constraints | 761 | -2540 | 35/59 | 81 | 788 |  |
| 7 | scroll product sources | 728 | +20 | 16/31 | 65 | 790 |  |
| 8 | scroll past attributes to history | 5566 | +4742 | 40/55 | 81 | 862 |  |
| 9 | back to rates | 2498 | +2453 | 43/67 | 81 | 634 |  |
| 10 | scroll rates 1 | 785 | +30 | 37/53 | 81 | 644 |  |
| 11 | scroll rates 2 | 778 | -4 | 28/37 | 89 | 721 |  |
| 12 | scroll rates back | 695 | -14 |  |  | 743 |  |
| 13 | restore rates list after scrolls | 19 | -8 | 14/24 | 57 | 781 |  |
| 14 | open lenders | 44 | -9793 | 20/23 | 150 | 752 |  |
| 15 | scroll lenders | 791 | -69 | 22/22 | 150 | 763 |  |
| 16 | back from lenders | 41 | -6 | 7/9 | 150 | 748 |  |
| 17 | switch to savings and see a priced account | 52 | -20 | 23/31 | 65 | 758 |  |
| 18 | open savings published catalogue from rates | 39 | -6703 | 23/37 | 105 | 754 |  |
| 19 | back from savings catalogue | 44 | +4 | 20/30 | 85 | 771 |  |
| 20 | switch to term deposits and see a priced offer | 3374 | +77 | 55/87 | 73 | 813 |  |
| 21 | open td published catalogue from rates | 42 | -2 | 23/36 | 85 | 795 |  |
| 22 | back from td catalogue | 40 | 0 | 23/30 | 93 | 828 |  |
| 23 | switch to home loans | 46 | -15 | 7/10 | 125 | 883 |  |
| 24 | open filters | 54 | -14 | 23/27 | 150 | 860 |  |
| 25 | close filters | 38 | -28 | 5/8 | 200 | 834 |  |
| 26 | open market from rates changes | 42 | -17 | 31/52 | 69 | 838 |  |
| 27 | return to rates after changes | 38 | -1 | 16/23 | 109 | 849 |  |
| 28 | open market | 47 | -1 | 18/30 | 89 | 853 |  |
| 29 | open bank behaviour | 46 | -13 | 22/34 | 125 | 862 |  |
| 30 | compare responses to cuts | 51 | -7 | 9/13 | 53 | 857 |  |
| 31 | return from bank behaviour | 41 | -6 | 19/30 | 77 | 857 |  |
| 32 | open bank response fact sheet | 2266 | +2150 | 37/58 | 73 | 859 |  |
| 33 | verify and dismiss native bank response share | 15 | -2 | 14/22 | 150 | 863 |  |
| 34 | return from bank response fact sheet | 40 | 0 | 13/24 | 77 | 861 |  |
| 35 | open rba | 2668 | +74 | 77/101 | 65 | 874 |  |
| 36 | scroll rba | 757 | +32 | 33/56 | 73 | 868 |  |
| 37 | back from rba | 49 | +2 | 11/19 | 65 | 871 |  |
| 38 | collapse market movers before sharing | 41 | -24 | 8/12 | 48 | 867 |  |
| 39 | open customer benefit ranks | 51 | -21 | 9/14 | 85 | 869 |  |
| 40 | collapse customer benefit before sharing | 45 | -4 | 6/14 | 77 | 868 |  |
| 41 | verify and dismiss native Market changes share | 17 | +1 | 19/39 | 93 | 870 |  |
| 42 | scroll market | 726 | -53 | 28/47 | 81 | 868 |  |
| 43 | open saved | 44 | +3 | 24/40 | 77 | 870 |  |
| 44 | open saved bonus planner | 38 | -9 | 9/12 | 89 | 869 |  |
| 45 | inspect savings switch costs | 47 | -6 | 10/12 | 69 | 870 |  |
| 46 | collapse savings switch costs | 51 | +8 | 7/14 | 65 | 870 |  |
| 47 | return to rates | 41 | -11 | 18/22 | 129 | 851 |  |
| 48 | verify Income Plus rate history | 2967 | +146 | 18/29 | 350 | 463 | 1 errors |
| 49 | start category switch | 55 | -68 | 91/147 | 77 | 451 | boot js-start 1486734, layout-mounted 1487199, hydrated 1487754, splash-hide 1487754, cache-read 1490198, core-ready 1490218, manifest 1494221, resolved 1494237, rows-prepared 1499430, search-index-idle 1499430, detail-filters-idle 1499430, leading-requested 1499430, last-intent 1499430, last-pricing 1500609, leading-scoped 1503776, leading-page 1503776, pricing-ready 1504960, last-rows 1504960, rates-ready 1505561, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3606, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 313, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 145 |
| 50 | open term deposits | 10330 | +6064 | 194/311 | 77 | 500 |  |
| 51 | verify term deposit rates | 786 | -61 | 17/26 | 89 | 499 |  |
| 52 | inspect term deposit quote | 42 | -10 | 21/33 | 61 | 511 |  |
| 53 | return from term deposit quote | 35 | -7 | 14/21 | 69 | 516 |  |
| 54 | restore home loans | 39 | -23059 | 20/29 | 81 | 562 |  |
| 55 | start search from rates | 15 | -3 | 14/24 | 57 | 588 |  |
| 56 | open savings search | 3178 | -3330 | 51/85 | 77 | 588 |  |
| 57 | inspect savings quote | 42 | -8 | 21/30 | 77 | 554 |  |
| 58 | return from savings quote | 46 | -3 | 15/20 | 69 | 484 |  |
| 59 | search Macquarie | 8989 | +8951 | 47/65 | 125 | 520 | 2 errors |
| 60 | verify Macquarie result | 14 | -4549 | 14/15 | 16 | 512 |  |
| 61 | clear query and restore results | 35 | -14778 | 20/34 | 77 | 532 |  |
| 62 | return from savings search | 2905 | -453 | 55/79 | 81 | 618 |  |
| 63 | start filter rollback | 18 | +1 | 15/22 | 61 | 662 | 29 errors |
| 64 | open mortgage filter draft | 22250 | -106 | 23/27 | 150 | 649 | no settle |
| 65 | open mortgage filter draft again | 34 | -20696 | 5/6 | 32 | 653 |  |
| 66 | select fixed in draft | 39 |  | 10/11 | 81 | 658 |  |
| 67 | discard unsaved filter draft | 50 |  | 6/8 | 150 | 667 |  |
| 68 | verify fixed was not applied | 41 |  | 23/27 | 150 | 673 |  |
| 69 | close verified filter draft | 42 |  | 7/9 | 150 | 646 |  |
| 70 | start save from rates | 17 | -2 | 1/1 | 16 | 654 |  |
| 71 | open unsaved rate | 42 | -19 | 17/29 | 77 | 670 |  |
| 72 | save a rate | 43 | -19 | 23/28 | 200 | 661 |  |
| 73 | keep alerts off | 40 | -9 | 4/6 | 113 | 661 |  |
| 74 | leave saved product | 43 | +2 | 14/21 | 77 | 677 |  |
| 75 | restart with a saved rate | 9746 | -545 | 108/165 | 81 | 328 | 1 errors; start 3154ms |
| 76 | verify saved rate after restart | 75 | -4427 | 30/45 | 121 | 315 |  |
| 77 | dismiss update before saved product | 15 | -2 |  |  | 313 |  |
| 78 | open product from saved rates | 45 | +2 | 15/26 | 69 | 645 |  |
| 79 | remove saved rate | 40 | -10 | 8/13 | 61 | 648 |  |
| 80 | leave removed product | 41 | -3 | 14/23 | 77 | 648 |  |
| 81 | follow browse rates recovery | 4764 | -18629 | 122/192 | 73 | 672 |  |
| 82 | start compare from rates | 17 | -7014 | 14/24 | 61 | 695 | boot js-start 1742114, layout-mounted 1742650, hydrated 1743324, splash-hide 1743324, cache-read 1746657, core-ready 1746925, market-core 1747317, manifest 1749237, resolved 1749270, post-refresh-wait 1750050, rows-prepared 1806938, search-index-idle 1806938, detail-filters-idle 1806938, leading-requested 1806938, last-intent 1806938, last-pricing 1807989, leading-scoped 1812769, leading-page 1812769, pricing-ready 1815509, last-rows 1815509, rates-ready 1817275, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6562, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 1222, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 356 |
| 83 | enter selection mode | 53 | +8 | 9/16 | 48 | 696 |  |
| 84 | select first comparison rate | 45 | +4 | 9/18 | 53 | 700 |  |
| 85 | select second comparison rate | 42 | -19 | 10/16 | 61 | 706 |  |
| 86 | open two-rate comparison | 45 | +1 | 23/31 | 109 | 718 |  |
| 87 | return from two-rate comparison | 48 | +8 | 22/28 | 101 | 721 |  |
| 88 | open savings profile | 21 | -1 | 15/25 | 77 | 650 |  |
| 89 | open savings features | 6715 | -2145 | 22/25 | 150 | 715 |  |
| 90 | require Card access | 43 | -11 | 13/17 | 77 | 735 |  |
| 91 | require PayID | 6628 | -2388 | 12/16 | 89 | 584 |  |
| 92 | require Unlimited transactions | 6635 | -2278 | 12/15 | 77 | 605 |  |
| 93 | require Bill payment | 8949 | +76 | 10/15 | 77 | 720 |  |
| 94 | save four savings features | 8752 | -198 | 12/13 | 150 | 725 |  |
| 95 | open savings rate kinds | 44 | +4 | 23/24 | 150 | 705 |  |
| 96 | choose ongoing savings | 4399 | +4357 | 19/21 | 101 | 708 |  |
| 97 | reconcile saved savings matches | 16 | -6675 | 39/78 | 73 | 723 |  |
| 98 | narrow saved accounts to an empty search | 6656 | +2047 | 57/74 | 97 | 721 |  |
| 99 | reset empty savings view | 50 | +2 | 23/29 | 81 | 729 | 1 errors |
| 100 | open a priced matching account | 48 | -3 | 17/33 | 69 | 735 |  |
| 101 | restore audit profile | 17 | +2 | 13/25 | 73 | 734 |  |
| 102 | clear audit requirements | 48 | +3 | 31/62 | 69 | 735 |  |
| 103 | leave savings profile | 11098 | -45 | 13/24 | 53 | 722 |  |
| 104 | restore home loans rates | 17 | -3771 | 70/93 | 81 | 739 |  |
| 105 | cold start | 8877 | +3792 | 37/57 | 250 | 324 | 20 errors; start 1643ms |
| 106 | /browse | 23 | -3301 | 17/26 | 61 | 660 | boot js-start 2044780, layout-mounted 2044964, hydrated 2045071, splash-hide 2045071, cache-read 2046835, core-ready 2046848, market-core 2046905, rows-prepared 2061759, search-index-idle 2061759, detail-filters-idle 2061759, leading-requested 2061759, last-intent 2061759, last-pricing 2062071, leading-scoped 2062797, leading-page 2062797, pricing-ready 2063383, last-rows 2063383, rates-ready 2063638, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 887, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 141, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 47 |
| 107 | /watchlist | 17 | -1 | 11/18 | 101 | 663 |  |
| 108 | /market | 21 | +3 | 9/18 | 69 | 666 |  |
| 109 | /tools | 2525 | +2508 | 18/27 | 350 | 281 | 1 errors |
| 110 | /trends | 17 | +1 | 20/33 | 150 | 237 |  |
| 111 | /search | 20 | +3 | 32/41 | 150 | 562 | boot js-start 2088902, layout-mounted 2089075, hydrated 2089223, splash-hide 2089223, cache-read 2091007, core-ready 2091023, rows-prepared 2091339, search-index-idle 2091339, detail-filters-idle 2091339, last-intent 2091339, manifest 2094376, resolved 2094410, post-refresh-wait 2094978, leading-requested 2114931, last-pricing 2115321, leading-scoped 2116366, leading-page 2116366, pricing-ready 2116862, last-rows 2116862, rates-ready 2117025, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 864, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 75, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 25 |
| 112 | /banks | 18 | -11 | 27/36 | 133 | 586 |  |
| 113 | /bank-behaviour | 20 | +4 | 25/33 | 105 | 592 |  |
| 114 | /bank-rates | 21903 | +19688 | 18/26 | 61 | 601 | no settle |
| 115 | /categories | 18 | -4450 | 31/45 | 85 | 700 |  |
| 116 | /catalogue | 8809 | +8794 | 37/54 | 101 | 632 |  |
| 117 | /compare | 18 | +2 |  |  | 521 |  |
| 118 | /matches | 16 | -2346 | 31/51 | 77 | 522 |  |
| 119 | /calculator | 79 | +58 | 15/27 | 200 | 283 | 1 errors |
| 120 | /projections | 7337 | +7320 | 20/28 | 400 | 286 | 1 errors |
| 121 | /profile | 15 | 0 | 11/22 | 89 | 267 |  |
| 122 | /research | 4452 | +4436 | 16/29 | 65 | 322 |  |
| 123 | /rba | 15 | -1 | 13/24 | 97 | 332 |  |
| 124 | /rba-response | 15 | 0 | 20/34 | 69 | 338 |  |
| 125 | /settings | 16 | 0 | 15/29 | 65 | 349 |  |
| 126 | /about | 15 | 0 | 10/25 | 65 | 344 |  |
| 127 | /terms | 16 | 0 | 10/24 | 57 | 347 |  |
| 128 | /privacy | 17 | 0 |  |  | 348 |  |
| 129 | /third-party-notices | 16 | 0 | 14/26 | 61 | 353 |  |
| 130 | /node | 22372 | +22355 | 22/36 | 129 | 659 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 17 | 0 | 38/47 | 81 | 668 |  |
| 132 | /calculation-receipt | 18 | +1 | 15/23 | 73 | 671 |  |
| 133 | /rate-receipt | 17 | +2 | 7/10 | 81 | 675 |  |
| 134 | warm resume | 523 | -313 | 5/5 | 150 | 737 |  |
| 135 | cold relaunch | 4540 | -2509 | 33/47 | 200 | 332 | 1 errors; start 1430ms |
| 136 | about | 15 | -2244 | 12/23 | 73 | 333 |  |
| 137 | audit screen | 38 | -13 | 102/226 | 61 | 334 |  |
| 138 | audit 0 min | 0 | 0 | 21/27 | 97 | 605 |  |
| 139 | audit 1 min | 0 | 0 | 356/415 | 97 | 1009 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 1173/1386 | 101 | 1150 | 80 errors |
| 141 | audit 5 min | 0 |  | 745/893 | 101 | 1315 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 350/431 | 89 | 1406 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 901/1073 | 105 | 1264 | 80 errors |
| 144 | audit 9 min | 0 |  | 748/871 | 109 | 1299 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 187/229 | 101 | 1299 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 354/426 | 97 | 1386 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 804/956 | 109 | 1388 | 80 errors |
| 148 | audit 14 min | 0 |  | 201/260 | 40 | 1435 |  |
| 149 | audit 15 min | 0 | 0 | 35/42 | 81 | 1422 |  |
| 150 | audit finished | 0 | 0 | 86/156 | 65 | 1428 |  |
| 151 | audit result 1 | 0 | 0 | 67/130 | 65 | 1427 |  |
| 152 | audit result 2 | 0 | 0 | 30/52 | 65 | 1422 |  |
| 153 | audit result 3 | 0 | 0 | 29/57 | 65 | 1423 |  |
| 154 | audit result 4 | 0 | 0 | 28/56 | 65 | 1425 |  |
| 155 | audit result 5 | 0 | 0 | 31/54 | 65 | 1424 |  |
| 156 | audit result 6 | 0 | 0 | 13/25 | 65 | 1426 |  |
| 157 | audit result 7 | 0 | 0 | 14/28 | 57 | 1428 |  |
| 158 | audit result 8 | 0 | 0 | 13/26 | 65 | 1425 |  |
| 159 | audit result 9 | 0 | 0 | 12/27 | 61 | 1425 |  |
| 160 | audit result 10 | 0 | 0 | 15/26 | 61 | 1429 |  |
| 161 | audit result 11 | 0 | 0 | 14/28 | 57 | 1427 |  |
| 162 | audit result 12 | 0 | 0 | 11/28 | 57 | 1427 |  |
| 163 | about for debug log | 15 | -21429 | 27/56 | 61 | 1447 |  |
| 164 | debug log screen | 20 | +1 | 100/229 | 53 | 1441 |  |
| 165 | debug log uploaded | 0 | 0 | 25/31 | 105 | 1438 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23502): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 00:02:54.971 E/australianrates(17841): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 00:10:53.658 E/australianrates(23502): Not starting debugger since process cannot load the jdwp agent.
```

### 59 search Macquarie
```
12-26 00:12:44.611 E/FrameTracker(23502): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-26 00:12:46.433 E/FrameTracker(23502): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	... 19 more
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at B3.h.doFrame(SourceFile:1)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.os.Looper.loop(Looper.java:294)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 00:13:16.466 E/unknown:MountItemDispatcher(23502): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-26 00:15:08.692 E/australianrates(26792): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-26 00:19:11.081 E/FrameTracker(26792): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-26 00:20:12.410 E/australianrates(30821): Not starting debugger since process cannot load the jdwp agent.
12-26 00:20:15.875 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 00:20:16.705 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 00:20:18.065 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 00:20:18.153 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 00:20:18.621 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 00:20:19.801 W/ReactNativeJS(30821): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 00:20:19.802 E/ReactNativeJS(30821): [AR error] store: refresh failed: asset HTTP 502
```

### 109 /tools
```
12-26 00:20:56.536 E/australianrates(31451): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-26 00:23:07.729 E/australianrates( 1005): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-26 00:23:25.320 E/australianrates( 1472): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-26 00:26:45.834 E/australianrates( 4433): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-26 00:28:01.939 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11421,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":224.5,"liveStage:revision:verified:ms":82.6,"liveStage:Core asset:downloaded:ms":249.8,"liveStage:Core asset:hash-verified:ms":15.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":325.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":208.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":574,"liveStage:Details asset:downloaded:ms":1865.3,"liveStage:Details asset:hash-verified:ms":54.2,"liveStage:Details asset:native-inflated-and-te…
12-26 00:28:01.941 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:28:01.941 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:28:01.941 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:28:01.941 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:28:01.941 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:28:01.941 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:28:01.941 E/unknown:ReactNative( 4433): _next@1:598318
```

### 140 audit 3 min
```
12-26 00:29:22.253 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":11046.7,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2046.9,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2046.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":1390.3623930001631,"backgroundSettleMs":8076.5,"destinationReadinessMs":1390.4,"backgroundTasks":"Product details, Search index availability","backMs":264.9,"firstBackM…
12-26 00:29:22.265 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:29:22.265 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:29:22.265 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:29:22.265 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:29:22.265 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:29:22.265 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:29:22.265 E/unknown:ReactNative( 4433): _next@1:598318
```

### 141 audit 5 min
```
12-26 00:31:57.782 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":1884.3,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":555.9,"preActionWaitMs":150.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"r…
12-26 00:31:57.784 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:31:57.784 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:31:57.784 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:31:57.784 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:31:57.784 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:31:57.784 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:31:57.784 E/unknown:ReactNative( 4433): _next@1:598318
```

### 142 audit 6 min
```
12-26 00:33:09.239 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1371.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Broken%20Hill%20Bank%7C8%7CTERM_DEPOSITS%7CFTD%20-%202%20to%205%20Months","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBef…
12-26 00:33:09.241 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:33:09.241 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:33:09.241 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:33:09.241 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:33:09.241 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:33:09.241 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:33:09.241 E/unknown:ReactNative( 4433): _next@1:598318
```

### 143 audit 7 min
```
12-26 00:34:00.573 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-26 00:34:00.575 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:34:00.575 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:34:00.575 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:34:00.575 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:34:00.575 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:34:00.575 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:34:00.575 E/unknown:ReactNative( 4433): _next@1:598318
```

### 144 audit 9 min
```
12-26 00:35:53.692 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10019,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":200.5,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-26 00:35:53.693 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:35:53.693 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:35:53.693 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:35:53.693 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:35:53.693 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:35:53.693 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:35:53.693 E/unknown:ReactNative( 4433): _next@1:598318
```

### 145 audit 10 min
```
12-26 00:37:33.689 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-repeat.sample.catalogue.2.product.lender.open","label":"sample.catalogue.2: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1894.1,"metrics":{"journeyId":"sample.catalogue.2.product.lender.open","journeyLabel":"sample.catalogue.2: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.2","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Dnister","expectedPath":"/bank/Dnister","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"Dnister|21|RESIDENTIAL_MORTGAGES|Premier Home Loan:1:settled:history-deferred","renderRevisionAfter":"Dnister|21|RESIDENTIAL_MORTGAGES|Premier Home Loan:1:settled:history-deferred","actionResultEvidenc…
12-26 00:37:33.698 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:37:33.698 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:37:33.698 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:37:33.698 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:37:33.698 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:37:33.698 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:37:33.698 E/unknown:ReactNative( 4433): _next@1:598318
```

### 146 audit 11 min
```
12-26 00:38:02.922 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1300.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Broken%20Hill%20Bank%7C8%7CTERM_DEPOSITS%7CFTD%20-%202%20to%205%20Months","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026…
12-26 00:38:02.924 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:38:02.924 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:38:02.924 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:38:02.924 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:38:02.924 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:38:02.924 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:38:02.924 E/unknown:ReactNative( 4433): _next@1:598318
```

### 147 audit 12 min
```
12-26 00:38:55.992 E/ReactNativeJS( 4433): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3okcv3-ec8f0bd189225f36","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-26 00:38:55.997 E/unknown:ReactNative( 4433): ?anon_0_@1:3965723
12-26 00:38:55.997 E/unknown:ReactNative( 4433): ?anon_0_@1:3971528
12-26 00:38:55.997 E/unknown:ReactNative( 4433): SyntheticError@1:166315
12-26 00:38:55.997 E/unknown:ReactNative( 4433): Wrapper@1:166830
12-26 00:38:55.997 E/unknown:ReactNative( 4433): _callSuper@1:151694
12-26 00:38:55.997 E/unknown:ReactNative( 4433): _construct@1:167178
12-26 00:38:55.997 E/unknown:ReactNative( 4433): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 7 / 73 | 7 / 560 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4105, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 433, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

