# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 9 friction, 4 slower**

- Broken: 19.5 s loading capture window · loading samples at least 17.5 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "back to rates" content 2.7 s to 5.4 s
- Slower: "scroll lenders" reaction from 3.3 s to at least 5.6 s
- Slower: "start category switch" content 0.1 s to 3.6 s
- Slower: "open a priced matching account" content 2.8 s to 5.7 s

**Initial Rates readiness:** 31.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #126 /node: 17.4 s loading capture window · loading samples at least 15.4 s apart · 20.3 s without confirming that loading cleared
- #110 /bank-rates: 19.5 s loading capture window · loading samples at least 17.5 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 162 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 22
Baseline 1.0.598
**Audit live: outcome failed | 943 s | audit log 863842 bytes (audit-log.txt) https://paste.c-net.org/55e61008-a046-9d7a-b576-7007e58dbef0 | debug log 5920020 bytes read from host https://paste.c-net.org/d0b49d4a-3298-f162-3096-605671844e7d**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13206 | -1693 | 185/272 | 81 | 609 | 1 errors; start 2443ms |
| 2 | open Rates from Market | 3537 | -28746 | 95/147 | 77 | 662 |  |
| 3 | open product | 55 | +1 | 15/25 | 85 | 688 | boot js-start 1009732, layout-mounted 1010052, cache-read 1010204, hydrated 1010638, splash-hide 1010638, manifest 1011848, resolved 1011893, core-fetched 1017304, core-saved 1018061, browse-ready 1018122, market-core 1018408, details-start 1022557, rows-prepared 1032650, search-index-idle 1032650, detail-filters-idle 1032650, leading-requested 1032650, last-intent 1032650, last-pricing 1033075, leading-scoped 1037209, leading-page 1037209, pricing-ready 1039727, last-rows 1039727, rates-ready 1041367, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6109, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1106, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 394 |
| 4 | scroll product | 776 | -10 | 30/54 | 65 | 681 |  |
| 5 | scroll open fees and features | 776 | +8 | 25/53 | 69 | 726 |  |
| 6 | scroll open eligibility and constraints | 747 | -2554 | 50/86 | 77 | 751 |  |
| 7 | scroll product sources | 766 | +58 | 22/35 | 69 | 800 |  |
| 8 | scroll past attributes to history | 3148 | +2324 | 33/44 | 85 | 857 |  |
| 9 | back to rates | 2395 | +2350 | 44/60 | 77 | 653 |  |
| 10 | scroll rates 1 | 755 | 0 | 32/50 | 73 | 652 |  |
| 11 | scroll rates 2 | 776 | -6 | 28/41 | 77 | 726 |  |
| 12 | scroll rates back | 692 | -17 |  |  | 748 |  |
| 13 | restore rates list after scrolls | 17 | -10 | 21/37 | 81 | 776 |  |
| 14 | open lenders | 38 | -9799 | 25/27 | 200 | 784 |  |
| 15 | scroll lenders | 814 | -46 | 21/21 | 125 | 760 |  |
| 16 | back from lenders | 36 | -11 | 8/8 | 129 | 785 |  |
| 17 | switch to savings and see a priced account | 74 | +2 | 32/51 | 77 | 759 |  |
| 18 | open savings published catalogue from rates | 36 | -6706 | 22/35 | 93 | 740 |  |
| 19 | back from savings catalogue | 49 | +9 | 19/31 | 113 | 757 |  |
| 20 | switch to term deposits and see a priced offer | 2960 | -337 | 56/83 | 73 | 798 |  |
| 21 | open td published catalogue from rates | 39 | -5 | 24/38 | 89 | 779 |  |
| 22 | back from td catalogue | 43 | +3 | 21/31 | 101 | 812 |  |
| 23 | switch to home loans | 31 | -30 | 8/12 | 105 | 868 |  |
| 24 | open filters | 39 | -29 | 24/29 | 150 | 880 |  |
| 25 | close filters | 36 | -30 | 7/10 | 133 | 821 |  |
| 26 | open market from rates changes | 45 | -14 | 35/57 | 69 | 828 |  |
| 27 | return to rates after changes | 37 | -2 | 16/26 | 101 | 840 |  |
| 28 | open market | 39 | -9 | 17/30 | 77 | 844 |  |
| 29 | open bank behaviour | 43 | -16 | 20/30 | 105 | 855 |  |
| 30 | compare responses to cuts | 39 | -19 | 5/14 | 57 | 848 |  |
| 31 | return from bank behaviour | 40 | -7 | 18/31 | 85 | 849 |  |
| 32 | open bank response fact sheet | 35 | -81 | 30/55 | 69 | 856 |  |
| 33 | verify and dismiss native bank response share | 13 | -4 | 12/19 | 97 | 855 |  |
| 34 | return from bank response fact sheet | 36 | -4 | 13/25 | 69 | 855 |  |
| 35 | open rba | 2503 | -91 | 48/69 | 65 | 870 |  |
| 36 | scroll rba | 773 | +48 | 28/58 | 69 | 861 |  |
| 37 | back from rba | 42 | -5 | 11/20 | 65 | 864 |  |
| 38 | collapse market movers before sharing | 38 | -27 | 8/14 | 48 | 860 |  |
| 39 | open customer benefit ranks | 45 | -27 | 7/15 | 53 | 863 |  |
| 40 | collapse customer benefit before sharing | 37 | -12 | 7/14 | 65 | 861 |  |
| 41 | verify and dismiss native Market changes share | 14 | -2 | 23/44 | 73 | 864 |  |
| 42 | scroll market | 810 | +31 | 26/42 | 77 | 862 |  |
| 43 | open saved | 33 | -8 | 13/25 | 81 | 864 |  |
| 44 | open saved bonus planner | 34 | -13 | 7/12 | 48 | 863 |  |
| 45 | inspect savings switch costs | 36 | -17 | 8/12 | 53 | 864 |  |
| 46 | collapse savings switch costs | 37 | -6 | 8/14 | 61 | 864 |  |
| 47 | return to rates | 46 | -6 | 19/25 | 89 | 847 |  |
| 48 | verify Income Plus rate history | 46 | -2775 | 18/30 | 200 | 452 | 1 errors |
| 49 | start category switch | 72 | -51 | 113/171 | 77 | 450 | boot js-start 1488325, layout-mounted 1488856, hydrated 1489913, splash-hide 1489913, cache-read 1491479, core-ready 1491498, manifest 1495459, resolved 1495626, rows-prepared 1497580, search-index-idle 1497580, detail-filters-idle 1497580, leading-requested 1497580, last-intent 1497580, last-pricing 1498504, leading-scoped 1502084, leading-page 1502084, pricing-ready 1503316, last-rows 1503316, rates-ready 1503903, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3718, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 345, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 103 |
| 50 | open term deposits | 8834 | +4568 | 205/314 | 73 | 502 |  |
| 51 | verify term deposit rates | 771 | -76 | 32/47 | 73 | 501 |  |
| 52 | inspect term deposit quote | 33 | -19 | 17/30 | 73 | 513 |  |
| 53 | return from term deposit quote | 33 | -9 | 16/23 | 69 | 519 |  |
| 54 | restore home loans | 37 | -23061 | 20/29 | 89 | 563 |  |
| 55 | start search from rates | 14 | -4 | 14/25 | 57 | 592 |  |
| 56 | open savings search | 2990 | -3518 | 63/100 | 81 | 661 |  |
| 57 | inspect savings quote | 36 | -14 | 22/33 | 65 | 673 |  |
| 58 | return from savings quote | 33 | -16 | 16/21 | 97 | 575 |  |
| 59 | search Macquarie | 85 | +47 | 51/73 | 81 | 698 |  |
| 60 | verify Macquarie result | 15 | -4548 | 13/15 | 16 | 508 | 1 errors |
| 61 | clear query and restore results | 31 | -14782 | 31/42 | 73 | 520 |  |
| 62 | return from savings search | 3188 | -170 | 56/85 | 69 | 572 |  |
| 63 | start filter rollback | 13 | -4 | 13/23 | 53 | 673 | 29 errors |
| 64 | open mortgage filter draft | 22168 | -188 | 23/27 | 200 | 656 | no settle |
| 65 | close leftover temporary filters | 4637 | -236 |  |  |  |  |
| 66 | start save from rates | 13 | -6 | 16/19 | 97 | 668 |  |
| 67 | open unsaved rate | 44 | -17 | 14/28 | 93 | 675 |  |
| 68 | save a rate | 34 | -28 | 20/25 | 200 | 665 |  |
| 69 | keep alerts off | 36 | -13 | 4/5 | 125 | 665 |  |
| 70 | leave saved product | 35 | -6 | 15/20 | 85 | 679 |  |
| 71 | restart with a saved rate | 9318 | -973 | 112/171 | 97 | 327 | 1 errors; start 2223ms |
| 72 | verify saved rate after restart | 34 | -4468 | 28/50 | 101 | 317 |  |
| 73 | dismiss update before saved product | 12 | -5 |  |  | 317 |  |
| 74 | open product from saved rates | 31 | -12 | 18/28 | 81 | 646 |  |
| 75 | remove saved rate | 42 | -8 | 9/13 | 48 | 648 |  |
| 76 | leave removed product | 33 | -11 | 12/22 | 81 | 649 |  |
| 77 | follow browse rates recovery | 6591 | -16802 | 139/234 | 73 | 673 |  |
| 78 | start compare from rates | 16 | -7015 | 18/27 | 77 | 695 | boot js-start 1696514, layout-mounted 1696898, hydrated 1697300, splash-hide 1697300, cache-read 1701547, core-ready 1701576, market-core 1701765, manifest 1703174, resolved 1703193, post-refresh-wait 1703864, rows-prepared 1759462, search-index-idle 1759462, detail-filters-idle 1759462, leading-requested 1759462, last-intent 1759462, last-pricing 1760380, leading-scoped 1766215, leading-page 1766215, pricing-ready 1769090, last-rows 1769090, rates-ready 1770660, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7874, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1083, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 342 |
| 79 | enter selection mode | 34 | -11 | 10/16 | 57 | 696 |  |
| 80 | select first comparison rate | 33 | -8 | 9/16 | 61 | 700 |  |
| 81 | select second comparison rate | 36 | -25 | 12/17 | 48 | 706 |  |
| 82 | open two-rate comparison | 33 | -11 | 20/30 | 101 | 717 |  |
| 83 | return from two-rate comparison | 39 | -1 | 21/29 | 81 | 721 |  |
| 84 | open savings profile | 13 | -9 | 16/27 | 65 | 651 |  |
| 85 | open savings features | 6672 | -2188 | 22/26 | 150 | 733 |  |
| 86 | require Card access | 32 | -22 | 13/16 | 81 | 744 |  |
| 87 | require PayID | 6682 | -2334 | 13/16 | 61 | 595 |  |
| 88 | require Unlimited transactions | 6565 | -2348 | 14/17 | 113 | 609 |  |
| 89 | require Bill payment | 6532 | -2341 | 13/16 | 73 | 714 |  |
| 90 | save four savings features | 6665 | -2285 | 10/14 | 117 | 735 |  |
| 91 | open savings rate kinds | 42 | +2 | 21/23 | 150 | 709 |  |
| 92 | choose ongoing savings | 33 | -9 | 23/26 | 89 | 714 |  |
| 93 | reconcile saved savings matches | 16 | -6675 | 42/68 | 65 | 727 |  |
| 94 | narrow saved accounts to an empty search | 4452 | -157 | 51/61 | 113 | 735 |  |
| 95 | reset empty savings view | 36 | -12 | 17/27 | 77 | 733 | 1 errors |
| 96 | open a priced matching account | 2221 | +2170 | 24/37 | 61 | 739 |  |
| 97 | restore audit profile | 13 | -2 | 11/24 | 53 | 744 |  |
| 98 | clear audit requirements | 38 | -7 | 28/58 | 61 | 740 |  |
| 99 | leave savings profile | 36 | -11107 | 13/24 | 73 | 718 |  |
| 100 | restore home loans rates | 7354 | +3566 | 170/264 | 77 | 590 | 1 errors; boot js-start 1969474, layout-mounted 1969889, hydrated 1971168, splash-hide 1971168, cache-read 1974443, core-ready 1974594, rows-prepared 1975724, search-index-idle 1975724, detail-filters-idle 1975724, leading-requested 1975724, last-pricing 1975724, leading-scoped 1978087, leading-page 1978087, pricing-ready 1978870, last-rows 1978870, rates-ready 1979097, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2307, filter-runs 1, filter-rows 12178, filter-yields 5, filter-ms 122, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 24 |
| 101 | cold start | 4340 | -745 | 33/49 | 250 | 319 | 1 errors; start 1407ms |
| 102 | /browse | 18 | -3306 | 16/25 | 97 | 671 | boot js-start 1986863, layout-mounted 1987036, hydrated 1987060, splash-hide 1987060, cache-read 1989001, core-ready 1989014, market-core 1989053, manifest 1990389, resolved 1990477, post-refresh-wait 1991445, rows-prepared 2001383, search-index-idle 2001383, detail-filters-idle 2001383, leading-requested 2001383, last-intent 2001383, last-pricing 2001689, leading-scoped 2002354, leading-page 2002354, pricing-ready 2002885, last-rows 2002885, rates-ready 2003136, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 814, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 150, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 40 |
| 103 | /watchlist | 15 | -3 | 12/20 | 57 | 663 |  |
| 104 | /market | 15 | -3 | 10/16 | 85 | 666 |  |
| 105 | /tools | 2614 | +2597 | 21/29 | 350 | 243 | 1 errors |
| 106 | /trends | 13 | -3 | 17/30 | 150 | 237 |  |
| 107 | /search | 19 | +2 | 34/45 | 150 | 565 | boot js-start 2027866, layout-mounted 2028008, hydrated 2028158, splash-hide 2028158, cache-read 2029984, core-ready 2029999, rows-prepared 2030296, search-index-idle 2030296, detail-filters-idle 2030296, last-intent 2030296, manifest 2033378, resolved 2033415, post-refresh-wait 2033942, leading-requested 2053610, last-pricing 2053765, leading-scoped 2054857, leading-page 2054857, pricing-ready 2055370, last-rows 2055370, rates-ready 2055569, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1078, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 74, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 22 |
| 108 | /banks | 15 | -14 | 24/32 | 125 | 586 |  |
| 109 | /bank-behaviour | 14 | -2 | 25/35 | 93 | 593 |  |
| 110 | /bank-rates | 21766 | +19551 | 18/24 | 73 | 600 | no settle |
| 111 | /categories | 16 | -4452 | 34/47 | 93 | 671 |  |
| 112 | /catalogue | 6459 | +6444 | 27/47 | 89 | 620 |  |
| 113 | /compare | 14 | -2 |  |  | 521 |  |
| 114 | /matches | 14 | -2348 | 33/51 | 89 | 522 |  |
| 115 | /calculator | 144 | +123 | 17/27 | 250 | 264 | 1 errors |
| 116 | /projections | 7185 | +7168 | 18/25 | 400 | 281 | 1 errors |
| 117 | /profile | 14 | -1 | 10/22 | 77 | 248 |  |
| 118 | /research | 4349 | +4333 | 18/31 | 57 | 336 |  |
| 119 | /rba | 14 | -2 | 12/23 | 125 | 349 |  |
| 120 | /rba-response | 14 | -1 | 17/31 | 89 | 348 |  |
| 121 | /settings | 14 | -2 | 12/25 | 69 | 359 |  |
| 122 | /about | 14 | -1 | 10/25 | 48 | 355 |  |
| 123 | /terms | 14 | -2 | 13/25 | 53 | 357 |  |
| 124 | /privacy | 15 | -2 |  |  | 356 |  |
| 125 | /third-party-notices | 15 | -1 | 14/25 | 57 | 360 |  |
| 126 | /node | 22318 | +22301 | 24/35 | 133 | 680 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 19 | +2 | 36/52 | 89 | 677 |  |
| 128 | /calculation-receipt | 14 | -3 | 14/25 | 65 | 682 |  |
| 129 | /rate-receipt | 16 | +1 | 4/10 | 77 | 685 |  |
| 130 | warm resume | 524 | -312 | 4/4 | 85 | 690 |  |
| 131 | cold relaunch | 5204 | -1845 | 32/49 | 200 | 329 | 1 errors; start 1186ms |
| 132 | about | 15 | -2244 | 8/23 | 65 | 316 |  |
| 133 | audit screen | 42 | -9 | 104/225 | 57 | 321 |  |
| 134 | audit 0 min | 0 | 0 | 21/28 | 93 | 602 |  |
| 135 | audit 1 min | 0 | 0 | 346/403 | 105 | 1013 | 80 errors |
| 136 | audit 2 min | 0 |  | 997/1183 | 105 | 1209 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 688/819 | 101 | 1229 | 80 errors |
| 138 | audit 5 min | 0 |  | 213/258 | 97 | 1285 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 381/457 | 93 | 1186 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 897/1059 | 109 | 1284 | 80 errors |
| 141 | audit 9 min | 0 |  | 726/834 | 109 | 1290 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 131/165 | 93 | 1343 | 80 errors |
| 143 | audit 11 min | 0 | 0 | 386/475 | 97 | 1295 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 781/932 | 105 | 1398 | 80 errors |
| 145 | audit 14 min | 0 |  | 195/256 | 46 | 1353 |  |
| 146 | audit 15 min | 0 | 0 | 34/46 | 69 | 1336 |  |
| 147 | audit finished | 0 | 0 | 91/177 | 65 | 1399 |  |
| 148 | audit result 1 | 0 | 0 | 82/169 | 65 | 1404 |  |
| 149 | audit result 2 | 0 | 0 | 29/58 | 61 | 1398 |  |
| 150 | audit result 3 | 0 | 0 | 26/58 | 65 | 1401 |  |
| 151 | audit result 4 | 0 | 0 | 26/57 | 57 | 1402 |  |
| 152 | audit result 5 | 0 | 0 | 31/57 | 61 | 1400 |  |
| 153 | audit result 6 | 0 | 0 | 16/37 | 53 | 1404 |  |
| 154 | audit result 7 | 0 | 0 | 13/26 | 65 | 1402 |  |
| 155 | audit result 8 | 0 | 0 | 13/28 | 61 | 1402 |  |
| 156 | audit result 9 | 0 | 0 | 11/26 | 48 | 1405 |  |
| 157 | audit result 10 | 0 | 0 | 14/29 | 65 | 1403 |  |
| 158 | audit result 11 | 0 | 0 | 12/29 | 61 | 1406 |  |
| 159 | audit result 12 | 0 | 0 | 14/28 | 57 | 1407 |  |
| 160 | about for debug log | 14 | -21430 | 25/54 | 61 | 1256 |  |
| 161 | debug log screen | 15 | -4 | 107/233 | 57 | 1257 |  |
| 162 | debug log uploaded | 0 | 0 | 24/33 | 97 | 1481 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23737): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 18:37:18.634 E/australianrates(17961): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 18:45:17.271 E/australianrates(23737): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 18:47:03.693 E/FrameTracker(23737): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	... 19 more
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at B3.h.doFrame(SourceFile:1)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.os.Looper.loop(Looper.java:294)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 18:47:26.383 E/unknown:MountItemDispatcher(23737): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-25 18:48:45.490 E/australianrates(26429): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-25 18:52:34.672 E/FrameTracker(26429): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 restore home loans rates
```
12-25 18:53:18.374 E/australianrates(30050): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
12-25 18:53:36.435 E/australianrates(30318): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-25 18:54:17.606 E/australianrates(30914): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-25 18:56:26.063 E/australianrates(32522): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-25 18:56:43.084 E/australianrates(  323): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-25 19:00:00.983 E/australianrates( 3896): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-25 19:01:16.355 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11272,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":292,"liveStage:revision:verified:ms":57.2,"liveStage:Core asset:downloaded:ms":301.8,"liveStage:Core asset:hash-verified:ms":13.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":285.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":187.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":553.9,"liveStage:Details asset:downloaded:ms":1774.3,"liveStage:Details asset:hash-verified:ms":53.4,"liveStage:Details asset:native-inflated-and-te…
12-25 19:01:16.357 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:01:16.357 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:01:16.357 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:01:16.357 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:01:16.357 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:01:16.357 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:01:16.357 E/unknown:ReactNative( 3896): _next@1:598318
```

### 136 audit 2 min
```
12-25 19:02:35.808 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":11156.2,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2179.4,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2179.4,"firstReadyFrameObserved":true,"firstReadyFrameMs":1590.8227419997565,"backgroundSettleMs":8187.7,"destinationReadinessMs":1590.8,"backgroundTasks":"Product details, Search index availability","backMs":232.7,"firstBackM…
12-25 19:02:35.846 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:02:35.846 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:02:35.846 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:02:35.846 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:02:35.846 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:02:35.846 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:02:35.846 E/unknown:ReactNative( 3896): _next@1:598318
```

### 137 audit 4 min
```
12-25 19:04:15.763 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2497.6,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":257.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1585.4,"forwardWorkMs":1585.4,"navigationCommitMs":1231.1,"firstReadyFrameMs":354.3,"firstReadyFrameObserved":true,"rea…
12-25 19:04:15.765 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:04:15.765 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:04:15.765 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:04:15.765 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:04:15.765 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:04:15.765 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:04:15.765 E/unknown:ReactNative( 3896): _next@1:598318
```

### 138 audit 5 min
```
12-25 19:05:53.951 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-first-pass.sample.catalogue.1.product.lender.open","label":"sample.catalogue.1: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1719.9,"metrics":{"journeyId":"sample.catalogue.1.product.lender.open","journeyLabel":"sample.catalogue.1: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.1","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/BankVic","expectedPath":"/bank/BankVic","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"BankVic|I20_Term_Deposit_3_months|TERM_DEPOSITS|Term Deposit 3 Months:1:settled:history-deferred","renderRevisionAfter":"BankVic|I20_Term_Deposit_3_months|TERM_DEPOSITS|Term Deposit 3 Months:…
12-25 19:05:53.957 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:05:53.957 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:05:53.957 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:05:53.957 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:05:53.957 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:05:53.957 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:05:53.957 E/unknown:ReactNative( 3896): _next@1:598318
```

### 139 audit 6 min
```
12-25 19:06:21.447 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1267.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Suncorp%20Bank%7CTD%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2026-12-26:9bc…
12-25 19:06:21.448 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:06:21.448 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:06:21.448 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:06:21.448 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:06:21.448 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:06:21.448 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:06:21.448 E/unknown:ReactNative( 3896): _next@1:598318
```

### 140 audit 7 min
```
12-25 19:07:21.779 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":8233.8,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":158.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimum…
12-25 19:07:21.781 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:07:21.781 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:07:21.781 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:07:21.781 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:07:21.781 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:07:21.781 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:07:21.781 E/unknown:ReactNative( 3896): _next@1:598318
```

### 141 audit 9 min
```
12-25 19:09:10.381 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10017,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":198.6,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valida…
12-25 19:09:10.382 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:09:10.382 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:09:10.382 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:09:10.382 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:09:10.382 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:09:10.382 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:09:10.382 E/unknown:ReactNative( 3896): _next@1:598318
```

### 142 audit 10 min
```
12-25 19:10:47.896 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-repeat.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (repeat)","kind":"journey","status":"fail","durationMs":1829.7,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/RSL%20Money%7C4007302f-9762-4f5e-8054-5cb2116e0f37%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSub%20Branch%20Account","expectedPath":"/product/RSL%20Money%7C4007302f-9762-4f5e-8054-5cb2116e0f37%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSub%20Branch%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":767.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0…
12-25 19:10:47.897 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:10:47.897 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:10:47.897 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:10:47.897 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:10:47.897 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:10:47.897 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:10:47.897 E/unknown:ReactNative( 3896): _next@1:598318
```

### 143 audit 11 min
```
12-25 19:11:12.282 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1268.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Suncorp%20Bank%7CTD%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-26:9bce85b6038a……
12-25 19:11:12.314 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:11:12.314 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:11:12.314 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:11:12.314 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:11:12.314 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:11:12.314 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:11:12.314 E/unknown:ReactNative( 3896): _next@1:598318
```

### 144 audit 12 min
```
12-25 19:12:13.263 E/ReactNativeJS( 3896): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3cw56x-1ac23955c17d7f57","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":8532.8,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.2,"preActionWaitMs":179.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
12-25 19:12:13.264 E/unknown:ReactNative( 3896): ?anon_0_@1:3965723
12-25 19:12:13.264 E/unknown:ReactNative( 3896): ?anon_0_@1:3971528
12-25 19:12:13.264 E/unknown:ReactNative( 3896): SyntheticError@1:166315
12-25 19:12:13.264 E/unknown:ReactNative( 3896): Wrapper@1:166830
12-25 19:12:13.264 E/unknown:ReactNative( 3896): _callSuper@1:151694
12-25 19:12:13.264 E/unknown:ReactNative( 3896): _construct@1:167178
12-25 19:12:13.264 E/unknown:ReactNative( 3896): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 9 / 73 | 9 / 560 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

