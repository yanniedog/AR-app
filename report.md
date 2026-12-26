# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 7 friction, 5 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.2 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.7 s after "leave savings profile"
- Slower: "scroll lenders" reaction from 3.3 s to at least 5.5 s
- Slower: "compare responses to cuts" content 2.3 s to 4.4 s
- Slower: "start category switch" content 0.1 s to 3.1 s
- Slower: "inspect savings quote" content 3.1 s to 7.6 s
- Slower: "open a priced matching account" content 2.8 s to 5.3 s

**Initial Rates readiness:** 30.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #126 /node: 17.7 s loading capture window · loading samples at least 15.7 s apart · 20.2 s without confirming that loading cleared
- #110 /bank-rates: 19.9 s loading capture window · loading samples at least 17.9 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 163 steps | crashes 0 | step failures 3 | settle timeouts 3 | steps with JS/native errors 21
Baseline 1.0.598
**Audit live: outcome unverified | runner: result upload uncertain | 1109 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12730 | -2169 | 174/301 | 73 | 615 | 1 errors; start 2289ms |
| 2 | open Rates from Market | 3264 | -29019 | 68/124 | 77 | 668 |  |
| 3 | open product | 47 | -7 | 15/26 | 73 | 692 | boot js-start 1002623, layout-mounted 1003126, cache-read 1003386, hydrated 1003803, splash-hide 1003803, manifest 1004802, resolved 1004843, core-fetched 1010501, core-saved 1011379, browse-ready 1011423, market-core 1011618, details-start 1015196, rows-prepared 1026009, search-index-idle 1026009, detail-filters-idle 1026009, leading-requested 1026009, last-intent 1026009, last-pricing 1026390, leading-scoped 1029497, leading-page 1029497, pricing-ready 1031383, last-rows 1031383, rates-ready 1032603, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4375, filter-runs 2, filter-rows 36294, filter-yields 21, filter-ms 837, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 262 |
| 4 | scroll product | 745 | -41 | 25/56 | 61 | 693 |  |
| 5 | scroll open fees and features | 771 | +3 | 29/59 | 65 | 773 |  |
| 6 | scroll open eligibility and constraints | 744 | -2557 | 30/53 | 73 | 678 |  |
| 7 | scroll product sources | 771 | +63 | 30/60 | 77 | 867 |  |
| 8 | scroll past attributes to history | 743 | -81 | 29/58 | 69 | 891 |  |
| 9 | back to rates | 46 | +1 | 36/67 | 77 | 636 |  |
| 10 | scroll rates 1 | 723 | -32 | 20/29 | 69 | 649 |  |
| 11 | scroll rates 2 | 767 | -15 | 31/52 | 69 | 790 |  |
| 12 | scroll rates back | 707 | -2 |  |  | 756 |  |
| 13 | restore rates list after scrolls | 14 | -13 | 22/38 | 57 | 763 |  |
| 14 | open lenders | 34 | -9803 | 28/29 | 150 | 747 |  |
| 15 | scroll lenders | 822 | -38 | 22/24 | 125 | 759 |  |
| 16 | back from lenders | 35 | -12 | 7/8 | 133 | 757 |  |
| 17 | switch to savings and see a priced account | 39 | -33 | 26/42 | 77 | 770 |  |
| 18 | open savings published catalogue from rates | 38 | -6704 | 18/33 | 81 | 766 |  |
| 19 | back from savings catalogue | 40 | 0 | 20/30 | 101 | 783 |  |
| 20 | switch to term deposits and see a priced offer | 2892 | -405 | 38/74 | 69 | 829 |  |
| 21 | open td published catalogue from rates | 40 | -4 | 22/38 | 85 | 809 |  |
| 22 | back from td catalogue | 37 | -3 | 21/33 | 93 | 842 |  |
| 23 | switch to home loans | 36 | -25 | 7/11 | 133 | 874 |  |
| 24 | open filters | 47 | -21 | 24/30 | 150 | 850 |  |
| 25 | close filters | 46 | -20 | 9/11 | 101 | 855 |  |
| 26 | open market from rates changes | 40 | -19 | 29/59 | 69 | 820 |  |
| 27 | return to rates after changes | 46 | +7 | 17/24 | 121 | 833 |  |
| 28 | open market | 48 | 0 | 22/33 | 77 | 838 |  |
| 29 | open bank behaviour | 42 | -17 | 22/34 | 101 | 853 |  |
| 30 | compare responses to cuts | 2229 | +2171 | 6/14 | 48 | 862 |  |
| 31 | return from bank behaviour | 37 | -10 | 19/32 | 69 | 850 |  |
| 32 | open bank response fact sheet | 44 | -72 | 30/55 | 73 | 849 |  |
| 33 | verify and dismiss native bank response share | 13 | -4 | 12/18 | 150 | 847 |  |
| 34 | return from bank response fact sheet | 38 | -2 | 13/24 | 69 | 850 |  |
| 35 | open rba | 2570 | -24 | 62/84 | 53 | 863 |  |
| 36 | scroll rba | 747 | +22 | 26/58 | 65 | 857 |  |
| 37 | back from rba | 47 | 0 | 8/21 | 53 | 860 |  |
| 38 | collapse market movers before sharing | 41 | -24 | 10/14 | 69 | 856 |  |
| 39 | open customer benefit ranks | 55 | -17 | 9/15 | 69 | 859 |  |
| 40 | collapse customer benefit before sharing | 37 | -12 | 8/14 | 48 | 857 |  |
| 41 | verify and dismiss native Market changes share | 14 | -2 | 30/60 | 81 | 860 |  |
| 42 | scroll market | 771 | -8 | 24/47 | 65 | 858 |  |
| 43 | open saved | 48 | +7 | 18/33 | 77 | 860 |  |
| 44 | open saved bonus planner | 47 | 0 | 8/14 | 53 | 859 |  |
| 45 | inspect savings switch costs | 43 | -10 | 8/13 | 65 | 860 |  |
| 46 | collapse savings switch costs | 50 | +7 | 8/15 | 48 | 860 |  |
| 47 | return to rates | 46 | -6 | 22/29 | 89 | 880 |  |
| 48 | verify Income Plus rate history | 72 | -2749 | 20/32 | 200 | 481 | 1 errors |
| 49 | start category switch | 21 | -102 | 74/136 | 73 | 462 | boot js-start 1476018, layout-mounted 1476492, hydrated 1477739, splash-hide 1477739, cache-read 1479269, core-ready 1479288, manifest 1483060, resolved 1483162, rows-prepared 1488136, search-index-idle 1488136, detail-filters-idle 1488136, leading-requested 1488136, last-intent 1488136, last-pricing 1488899, leading-scoped 1491800, leading-page 1491800, pricing-ready 1492680, last-rows 1492680, rates-ready 1493114, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2903, filter-runs 2, filter-rows 36294, filter-yields 4, filter-ms 243, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 78 |
| 50 | open term deposits | 9765 | +5499 | 182/317 | 69 | 497 |  |
| 51 | verify term deposit rates | 800 | -47 | 31/51 | 65 | 507 |  |
| 52 | inspect term deposit quote | 41 | -11 | 18/32 | 65 | 519 |  |
| 53 | return from term deposit quote | 42 | 0 | 13/20 | 77 | 525 |  |
| 54 | restore home loans | 44 | -23054 | 16/26 | 85 | 568 |  |
| 55 | start search from rates | 17 | -1 | 16/28 | 73 | 601 |  |
| 56 | open savings search | 45 | -6463 | 54/95 | 69 | 477 |  |
| 57 | inspect savings quote | 4467 | +4417 | 17/28 | 77 | 554 |  |
| 58 | return from savings quote | 40 | -9 | 13/24 | 69 | 553 |  |
| 59 | search Macquarie | 109 | +71 | 48/53 | 150 | 578 |  |
| 60 | verify Macquarie result | 16 | -4547 | 12/15 | 17 | 568 |  |
| 61 | clear query and restore results | 38 | -14775 | 21/36 | 69 | 588 |  |
| 62 | return from savings search | 39 | -3319 | 33/56 | 61 | 672 |  |
| 63 | start filter rollback | 15 | -2 | 15/23 | 65 | 668 | 29 errors |
| 64 | open mortgage filter draft | 22319 | -37 | 20/25 | 150 | 677 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4893 | +20 |  |  |  |  |
| 66 | start save from rates | 15 | -4 | 14/17 | 117 | 682 |  |
| 67 | open unsaved rate | 52 | -9 | 17/30 | 69 | 660 |  |
| 68 | save a rate | 42 | -20 | 26/36 | 150 | 639 |  |
| 69 | keep alerts off | 37 | -12 | 3/4 | 150 | 639 |  |
| 70 | leave saved product | 45 | +4 | 14/19 | 93 | 655 |  |
| 71 | restart with a saved rate | 7029 | -3262 | 77/133 | 85 | 331 | 1 errors; start 2959ms |
| 72 | verify saved rate after restart | 40 | -4462 | 27/47 | 101 | 321 |  |
| 73 | dismiss update before saved product | 13 | -4 |  |  | 321 |  |
| 74 | open product from saved rates | 37 | -6 | 15/24 | 73 | 667 |  |
| 75 | remove saved rate | 38 | -12 | 7/16 | 57 | 654 |  |
| 76 | leave removed product | 44 | 0 | 15/24 | 65 | 654 |  |
| 77 | follow browse rates recovery | 3671 | -19722 | 72/120 | 73 | 680 |  |
| 78 | start compare from rates | 16 | -7015 | 14/24 | 65 | 698 | boot js-start 1687289, layout-mounted 1687845, hydrated 1688753, splash-hide 1688753, cache-read 1691438, core-ready 1691496, market-core 1691797, manifest 1693203, resolved 1693244, post-refresh-wait 1693828, rows-prepared 1749722, search-index-idle 1749722, detail-filters-idle 1749722, leading-requested 1749722, last-intent 1749722, last-pricing 1750697, leading-scoped 1752913, leading-page 1752913, pricing-ready 1754664, last-rows 1754664, rates-ready 1755688, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3306, filter-runs 2, filter-rows 36294, filter-yields 18, filter-ms 653, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 248 |
| 79 | enter selection mode | 42 | -3 | 10/17 | 57 | 704 |  |
| 80 | select first comparison rate | 43 | +2 | 8/18 | 57 | 709 |  |
| 81 | select second comparison rate | 42 | -19 | 10/16 | 48 | 715 |  |
| 82 | open two-rate comparison | 41 | -3 | 22/34 | 85 | 651 |  |
| 83 | return from two-rate comparison | 38 | -2 | 37/59 | 81 | 708 |  |
| 84 | open savings profile | 14 | -8 | 12/26 | 53 | 602 |  |
| 85 | open savings features | 36 | -8824 | 22/25 | 150 | 602 |  |
| 86 | require Card access | 37 | -17 | 11/13 | 85 | 601 |  |
| 87 | require PayID | 4420 | -4596 | 11/15 | 97 | 622 |  |
| 88 | require Unlimited transactions | 6677 | -2236 | 13/16 | 81 | 673 |  |
| 89 | require Bill payment | 6669 | -2204 | 11/16 | 85 | 735 |  |
| 90 | save four savings features | 4421 | -4529 | 12/15 | 109 | 725 |  |
| 91 | open savings rate kinds | 41 | +1 | 23/24 | 150 | 719 |  |
| 92 | choose ongoing savings | 42 | 0 | 12/19 | 101 | 725 |  |
| 93 | reconcile saved savings matches | 14 | -6677 | 32/52 | 73 | 735 |  |
| 94 | narrow saved accounts to an empty search | 2389 | -2220 | 51/66 | 93 | 753 |  |
| 95 | reset empty savings view | 43 | -5 | 20/29 | 81 | 738 | 1 errors |
| 96 | open a priced matching account | 2282 | +2231 | 23/38 | 61 | 720 |  |
| 97 | restore audit profile | 14 | -1 | 11/24 | 69 | 728 |  |
| 98 | clear audit requirements | 38 | -7 | 32/64 | 53 | 727 |  |
| 99 | leave savings profile | 8923 | -2220 | 15/24 | 61 | 735 |  |
| 100 | restore home loans rates | 19 | -3769 | 54/88 | 73 | 757 |  |
| 101 | cold start | 4253 | -832 | 30/47 | 200 | 319 | 1 errors; start 1214ms |
| 102 | /browse | 20 | -3304 | 17/26 | 101 | 667 | boot js-start 1960964, layout-mounted 1961138, hydrated 1961162, splash-hide 1961162, cache-read 1963161, core-ready 1963174, market-core 1963222, manifest 1964375, resolved 1964408, post-refresh-wait 1964872, rows-prepared 1975388, search-index-idle 1975388, detail-filters-idle 1975388, leading-requested 1975388, last-intent 1975388, last-pricing 1975696, leading-scoped 1976332, leading-page 1976332, pricing-ready 1976789, last-rows 1976789, rates-ready 1976970, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 675, filter-runs 2, filter-rows 36294, filter-yields 17, filter-ms 91, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 34 |
| 103 | /watchlist | 17 | -1 | 12/19 | 57 | 671 |  |
| 104 | /market | 18 | 0 | 9/16 | 61 | 675 |  |
| 105 | /tools | 2676 | +2659 | 17/28 | 300 | 265 | 1 errors |
| 106 | /trends | 15 | -1 | 19/30 | 81 | 238 |  |
| 107 | /search | 18 | +1 | 30/46 | 117 | 570 | boot js-start 2002134, layout-mounted 2002317, hydrated 2002317, splash-hide 2002317, cache-read 2004362, core-ready 2004387, rows-prepared 2004600, search-index-idle 2004600, detail-filters-idle 2004600, last-intent 2004600, manifest 2007746, resolved 2007789, post-refresh-wait 2008188, leading-requested 2028075, last-pricing 2028235, leading-scoped 2029124, leading-page 2029124, pricing-ready 2029645, last-rows 2029645, rates-ready 2029780, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 726, pricing-yields 6, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 59, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 19 |
| 108 | /banks | 16 | -13 | 24/32 | 133 | 589 |  |
| 109 | /bank-behaviour | 18 | +2 | 21/32 | 81 | 596 |  |
| 110 | /bank-rates | 22138 | +19923 | 14/26 | 65 | 615 | no settle |
| 111 | /categories | 19 | -4449 | 24/36 | 101 | 716 |  |
| 112 | /catalogue | 15 | 0 | 22/36 | 113 | 529 |  |
| 113 | /compare | 4519 | +4503 | 13/17 | 101 | 514 |  |
| 114 | /matches | 15 | -2347 | 33/50 | 81 | 524 |  |
| 115 | /calculator | 75 | +54 | 16/28 | 150 | 282 | 1 errors |
| 116 | /projections | 7496 | +7479 | 19/29 | 200 | 282 | 1 errors |
| 117 | /profile | 15 | 0 | 9/23 | 65 | 260 |  |
| 118 | /research | 2221 | +2205 | 12/27 | 77 | 325 |  |
| 119 | /rba | 13 | -3 | 13/24 | 101 | 335 |  |
| 120 | /rba-response | 15 | 0 | 24/34 | 77 | 335 |  |
| 121 | /settings | 14 | -2 | 13/26 | 65 | 350 |  |
| 122 | /about | 14 | -1 | 11/25 | 57 | 348 |  |
| 123 | /terms | 14 | -2 | 12/23 | 57 | 351 |  |
| 124 | /privacy | 15 | -2 |  |  | 351 |  |
| 125 | /third-party-notices | 15 | -1 | 12/25 | 61 | 357 |  |
| 126 | /node | 22347 | +22330 | 23/36 | 121 | 674 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 17 | 0 | 31/51 | 93 | 680 |  |
| 128 | /calculation-receipt | 18 | +1 | 11/23 | 77 | 685 |  |
| 129 | /rate-receipt | 14 | -1 | 5/9 | 65 | 702 |  |
| 130 | warm resume | 290 | -546 | 3/4 | 34 | 689 |  |
| 131 | cold relaunch | 3925 | -3124 | 30/45 | 200 | 332 | 1 errors; start 1260ms |
| 132 | about | 15 | -2244 | 11/23 | 65 | 331 |  |
| 133 | audit screen | 33 | -18 | 92/231 | 48 | 336 |  |
| 134 | audit 0 min | 0 | 0 | 22/25 | 77 | 740 |  |
| 135 | audit 1 min | 0 | 0 | 768/953 | 93 | 798 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 676/791 | 93 | 1105 | 80 errors |
| 137 | audit 5 min | 0 |  | 896/1085 | 97 | 1185 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 361/438 | 89 | 1146 | 76 errors |
| 139 | audit 7 min | 0 | 0 | 701/837 | 101 | 1188 | 80 errors |
| 140 | audit 9 min | 0 |  | 251/274 | 97 | 1213 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 496/558 | 101 | 1269 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 849/1040 | 93 | 1404 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 86/102 | 105 | 1280 | 19 errors |
| 144 | audit 14 min | 0 |  | 412/510 | 97 | 1357 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 512/615 | 101 | 1332 | 80 errors |
| 146 | audit 17 min | 0 | 0 | 170/216 | 44 | 1360 |  |
| 147 | audit 18 min | 0 |  | 24/36 | 85 | 1403 |  |
| 148 | audit finished | 0 | 0 | 75/183 | 61 | 1418 | no uploaded log URL (result upload uncertain) |
| 149 | audit result 1 | 0 | 0 | 78/175 | 65 | 1417 |  |
| 150 | audit result 2 | 0 | 0 | 25/61 | 57 | 1415 |  |
| 151 | audit result 3 | 0 | 0 | 23/63 | 53 | 1412 |  |
| 152 | audit result 4 | 0 | 0 | 27/57 | 61 | 1415 |  |
| 153 | audit result 5 | 0 | 0 | 13/29 | 53 | 1417 |  |
| 154 | audit result 6 | 0 | 0 | 25/58 | 61 | 1415 |  |
| 155 | audit result 7 | 0 | 0 | 11/27 | 48 | 1414 |  |
| 156 | audit result 8 | 0 | 0 | 12/25 | 61 | 1418 |  |
| 157 | audit result 9 | 0 | 0 | 10/28 | 44 | 1416 |  |
| 158 | audit result 10 | 0 | 0 | 12/28 | 57 | 1419 |  |
| 159 | audit result 11 | 0 | 0 | 10/26 | 61 | 1420 |  |
| 160 | audit result 12 | 0 | 0 | 12/30 | 48 | 1418 |  |
| 161 | about for debug log | 15 | -21429 | 25/57 | 53 | 1430 |  |
| 162 | debug log screen | 20 | +1 | 89/227 | 48 | 1442 |  |
| 163 | debug log uploaded | 0 | 0 | 18/27 | 85 | 1527 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23332): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 01:47:41.409 E/australianrates(17592): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 01:55:34.119 E/australianrates(23332): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	... 19 more
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at B3.h.doFrame(SourceFile:1)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.os.Looper.loop(Looper.java:294)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 01:57:50.122 E/unknown:MountItemDispatcher(23332): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-26 01:59:05.634 E/australianrates(26005): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-26 02:02:42.687 E/FrameTracker(26005): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-26 02:03:39.946 E/australianrates(29694): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-26 02:04:21.224 E/australianrates(30294): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-26 02:06:26.585 E/australianrates(31867): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-26 02:06:43.543 E/australianrates(32137): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-26 02:10:02.549 E/australianrates( 3141): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-26 02:11:16.730 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9945.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":228.2,"liveStage:revision:verified:ms":31.2,"liveStage:Core asset:downloaded:ms":287,"liveStage:Core asset:hash-verified:ms":12.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":397.6,"liveStage:Core asset:inflated:ms":0.2,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":204.4,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":556.4,"liveStage:Details asset:downloaded:ms":1298.4,"liveStage:Details asset:hash-verified:ms":65.1,"liveStage:Details asset:native-inflated-and-t…
12-26 02:11:16.732 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:11:16.732 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:11:16.732 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:11:16.732 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:11:16.732 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:11:16.732 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:11:16.732 E/unknown:ReactNative( 3141): _next@1:598318
```

### 136 audit 3 min
```
12-26 02:13:06.540 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":2348.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1132.1,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1132.1,"firstReadyFrameObserved":true,"firstReadyFrameMs":182.90113899996504,"backgroundSettleMs":876.2,"destinationReadinessMs":182.9,"backgroundTasks":"Product details, Search index availability","backMs":171.4,"firstBackMs":124.6,"fir…
12-26 02:13:06.550 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:13:06.550 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:13:06.550 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:13:06.550 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:13:06.550 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:13:06.550 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:13:06.550 E/unknown:ReactNative( 3141): _next@1:598318
```

### 137 audit 5 min
```
12-26 02:14:51.897 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10513.5,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":582.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":9264.3,"forwardWorkMs":9264.3,"navigationCommitMs":470.8,"firstReadyFrameMs":8793.5,"firstReadyFrameObserved":true,"re…
12-26 02:14:51.899 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:14:51.899 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:14:51.899 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:14:51.899 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:14:51.899 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:14:51.899 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:14:51.899 E/unknown:ReactNative( 3141): _next@1:598318
```

### 138 audit 6 min
```
12-26 02:16:40.975 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-first-pass.route.bank-behaviour.bank-behaviour.open","label":"route.bank-behaviour: bank-behaviour.open (first-pass)","kind":"journey","status":"fail","durationMs":941.7,"metrics":{"journeyId":"route.bank-behaviour.bank-behaviour.open","journeyLabel":"route.bank-behaviour: bank-behaviour.open","iteration":"cold","passId":"first-pass","scenarioId":"route.bank-behaviour","semanticActionId":"bank-behaviour.open","depth":0,"plannedExpectedPath":"/bank-behaviour","expectedPath":"/bank-behaviour","expectedSurface":"bank-behaviour.rankings","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":225.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":50.5,"forwardWorkMs":50.5,"navigationCommitM…
12-26 02:16:40.976 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:16:40.976 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:16:40.976 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:16:40.976 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:16:40.976 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:16:40.976 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:16:40.976 E/unknown:ReactNative( 3141): _next@1:598318
```

### 139 audit 7 min
```
12-26 02:17:26.892 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1443.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Queensland%20Country%20Bank%7C30%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Fixed","expectedPath":"/product/Queensland%20Country%20Bank%7C30%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Fixed","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/produ…
12-26 02:17:26.893 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:17:26.893 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:17:26.893 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:17:26.893 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:17:26.893 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:17:26.893 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:17:26.893 E/unknown:ReactNative( 3141): _next@1:598318
```

### 140 audit 9 min
```
12-26 02:19:18.308 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-first-pass.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (first-pass)","kind":"journey","status":"fail","durationMs":1543.9,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":209.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":669.2,"forwardWorkMs":669.2,"navigationCommitMs":0.1,"firstReadyFrameMs…
12-26 02:19:18.309 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:19:18.309 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:19:18.309 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:19:18.309 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:19:18.309 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:19:18.309 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:19:18.309 E/unknown:ReactNative( 3141): _next@1:598318
```

### 141 audit 10 min
```
12-26 02:20:17.416 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10018.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":26,"actionRevisionAfter":27,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":663.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-26 02:20:17.417 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:20:17.417 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:20:17.417 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:20:17.417 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:20:17.417 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:20:17.417 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:20:17.417 E/unknown:ReactNative( 3141): _next@1:598318
```

### 142 audit 12 min
```
12-26 02:21:50.746 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":10007.1,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":90.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":938.5,"firstReadyFrameObserved":false,"readinessMs":8974.2,"backgroundSettleMs":0,"backgroundUnsettled…
12-26 02:21:50.747 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:21:50.747 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:21:50.747 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:21:50.747 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:21:50.747 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:21:50.747 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:21:50.747 E/unknown:ReactNative( 3141): _next@1:598318
```

### 143 audit 13 min
```
12-26 02:23:41.430 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-repeat.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (repeat)","kind":"journey","status":"fail","durationMs":10008.9,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"warm","passId":"repeat","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-26:Savings:race:All:2026-12-25","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":132.5,"preActionWaitMs":1.3,"preActionQuietWindowReused":false,"preActionQuietW…
12-26 02:23:41.431 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:23:41.431 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:23:41.431 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:23:41.431 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:23:41.431 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:23:41.431 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:23:41.431 E/unknown:ReactNative( 3141): _next@1:598318
```

### 144 audit 14 min
```
12-26 02:23:56.608 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1405.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Queensland%20Country%20Bank%7C30%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Fixed","expectedPath":"/product/Queensland%20Country%20Bank%7C30%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Fixed","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/product/Queenslan…
12-26 02:23:56.609 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:23:56.609 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:23:56.609 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:23:56.609 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:23:56.609 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:23:56.609 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:23:56.609 E/unknown:ReactNative( 3141): _next@1:598318
```

### 145 audit 15 min
```
12-26 02:25:14.544 E/ReactNativeJS( 3141): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3s9688-d83c0ac92cdfb614","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10007,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":66.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":603.8,"firstReadyFrameObserved":false,"readi…
12-26 02:25:14.545 E/unknown:ReactNative( 3141): ?anon_0_@1:3965723
12-26 02:25:14.545 E/unknown:ReactNative( 3141): ?anon_0_@1:3971528
12-26 02:25:14.545 E/unknown:ReactNative( 3141): SyntheticError@1:166315
12-26 02:25:14.545 E/unknown:ReactNative( 3141): Wrapper@1:166830
12-26 02:25:14.545 E/unknown:ReactNative( 3141): _callSuper@1:151694
12-26 02:25:14.545 E/unknown:ReactNative( 3141): _construct@1:167178
12-26 02:25:14.545 E/unknown:ReactNative( 3141): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

