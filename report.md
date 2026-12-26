# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 10 friction, 2 slower**

- Broken: 15.5 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "open savings features"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: "start category switch" content 0.1 s to 3.5 s
- Slower: "reset empty savings view" content 3.0 s to 7.3 s

**Initial Rates readiness:** 33.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #130 /node: 17.5 s loading capture window · loading samples at least 15.4 s apart · 20.3 s without confirming that loading cleared
- #114 /bank-rates: 19.7 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 165 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.598
**Audit live: outcome failed | 958 s | audit log 851890 bytes (audit-log.txt) https://paste.c-net.org/5e70be60-0ce5-eaf3-b6bf-2ce9a13ca0a8 | debug log 5828208 bytes read from host https://paste.c-net.org/07e6c829-8109-7a74-a596-784933d86949**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12911 | -1988 | 188/291 | 77 | 616 | 1 errors; start 2627ms |
| 2 | open Rates from Market | 6037 | -26246 | 101/145 | 81 | 665 |  |
| 3 | open product | 52 | -2 | 16/24 | 85 | 687 | boot js-start 1015344, layout-mounted 1016152, cache-read 1016459, hydrated 1016635, splash-hide 1016635, manifest 1017533, resolved 1017637, core-fetched 1023597, core-saved 1024975, browse-ready 1025046, market-core 1025144, details-start 1029488, rows-prepared 1039665, search-index-idle 1039665, detail-filters-idle 1039665, leading-requested 1039665, last-intent 1039665, last-pricing 1039957, leading-scoped 1044489, leading-page 1044489, pricing-ready 1047496, last-rows 1047496, rates-ready 1049161, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7039, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1252, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 267 |
| 4 | scroll product | 765 | -21 | 31/55 | 69 | 684 |  |
| 5 | scroll open fees and features | 12498 | +11730 | 46/85 | 69 | 779 |  |
| 6 | scroll open eligibility and constraints | 804 | -2497 | 34/54 | 77 | 782 |  |
| 7 | scroll product sources | 5499 | +4791 | 34/49 | 81 | 854 |  |
| 8 | scroll past attributes to history | 716 | -108 | 36/51 | 77 | 884 |  |
| 9 | back to rates | 42 | -3 | 45/66 | 81 | 643 |  |
| 10 | scroll rates 1 | 752 | -3 | 35/52 | 69 | 643 |  |
| 11 | scroll rates 2 | 773 | -9 | 28/37 | 81 | 673 |  |
| 12 | scroll rates back | 695 | -14 |  |  | 776 |  |
| 13 | restore rates list after scrolls | 17 | -10 | 12/26 | 65 | 770 |  |
| 14 | open lenders | 3420 | -6417 | 28/33 | 250 | 798 |  |
| 15 | scroll lenders | 814 | -46 | 14/19 | 150 | 763 |  |
| 16 | back from lenders | 46 | -1 | 5/8 | 101 | 765 |  |
| 17 | switch to savings and see a priced account | 49 | -23 | 36/58 | 77 | 775 |  |
| 18 | open savings published catalogue from rates | 48 | -6694 | 21/31 | 93 | 772 |  |
| 19 | back from savings catalogue | 51 | +11 | 21/28 | 101 | 787 |  |
| 20 | switch to term deposits and see a priced offer | 3161 | -136 | 79/125 | 73 | 835 |  |
| 21 | open td published catalogue from rates | 92 | +48 | 24/35 | 93 | 815 |  |
| 22 | back from td catalogue | 41 | +1 | 22/32 | 81 | 849 |  |
| 23 | switch to home loans | 56 | -5 | 10/12 | 109 | 904 |  |
| 24 | open filters | 44 | -24 | 23/27 | 150 | 882 |  |
| 25 | close filters | 43 | -23 | 6/6 | 150 | 882 |  |
| 26 | open market from rates changes | 43 | -16 | 30/58 | 73 | 860 |  |
| 27 | return to rates after changes | 42 | +3 | 20/28 | 97 | 870 |  |
| 28 | open market | 51 | +3 | 18/28 | 129 | 874 |  |
| 29 | open bank behaviour | 37 | -22 | 23/31 | 133 | 886 |  |
| 30 | compare responses to cuts | 39 | -19 | 8/14 | 38 | 879 |  |
| 31 | return from bank behaviour | 39 | -8 | 19/30 | 81 | 880 |  |
| 32 | open bank response fact sheet | 40 | -76 | 29/47 | 85 | 880 |  |
| 33 | verify and dismiss native bank response share | 14 | -3 | 13/21 | 97 | 851 |  |
| 34 | return from bank response fact sheet | 39 | -1 | 14/25 | 69 | 830 |  |
| 35 | open rba | 2562 | -32 | 63/80 | 61 | 844 |  |
| 36 | scroll rba | 794 | +69 | 32/52 | 65 | 837 |  |
| 37 | back from rba | 43 | -4 | 11/19 | 77 | 839 |  |
| 38 | collapse market movers before sharing | 55 | -10 | 10/14 | 65 | 836 |  |
| 39 | open customer benefit ranks | 43 | -29 | 9/14 | 48 | 837 |  |
| 40 | collapse customer benefit before sharing | 81 | +32 | 9/14 | 53 | 836 |  |
| 41 | verify and dismiss native Market changes share | 15 | -1 | 31/56 | 73 | 839 |  |
| 42 | scroll market | 808 | +29 | 26/44 | 81 | 837 |  |
| 43 | open saved | 43 | +2 | 17/29 | 85 | 839 |  |
| 44 | open saved bonus planner | 41 | -6 | 9/14 | 65 | 837 |  |
| 45 | inspect savings switch costs | 41 | -12 | 9/12 | 81 | 838 |  |
| 46 | collapse savings switch costs | 40 | -3 | 8/13 | 48 | 838 |  |
| 47 | return to rates | 45 | -7 | 15/22 | 117 | 854 |  |
| 48 | verify Income Plus rate history | 2553 | -268 | 16/26 | 300 | 482 | 1 errors |
| 49 | start category switch | 86 | -37 | 127/192 | 73 | 451 | boot js-start 1491686, layout-mounted 1492178, hydrated 1492466, splash-hide 1492466, cache-read 1495015, core-ready 1495036, manifest 1499124, resolved 1499406, rows-prepared 1504402, search-index-idle 1504402, detail-filters-idle 1504402, leading-requested 1504402, last-intent 1504402, last-pricing 1505857, leading-scoped 1509957, leading-page 1509957, pricing-ready 1511117, last-rows 1511117, rates-ready 1511734, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4188, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 309, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 157 |
| 50 | open term deposits | 9322 | +5056 | 211/316 | 77 | 504 |  |
| 51 | verify term deposit rates | 751 | -96 | 31/47 | 81 | 503 |  |
| 52 | inspect term deposit quote | 42 | -10 | 21/29 | 85 | 514 |  |
| 53 | return from term deposit quote | 47 | +5 | 15/20 | 85 | 520 |  |
| 54 | restore home loans | 53 | -23045 | 21/29 | 73 | 564 |  |
| 55 | start search from rates | 17 | -1 | 17/25 | 65 | 593 |  |
| 56 | open savings search | 3322 | -3186 | 78/109 | 77 | 605 |  |
| 57 | inspect savings quote | 54 | +4 | 25/29 | 93 | 571 |  |
| 58 | return from savings quote | 48 | -1 | 16/23 | 65 | 568 |  |
| 59 | search Macquarie | 150 | +112 | 113/154 | 150 | 470 |  |
| 60 | verify Macquarie result | 18 | -4545 | 13/16 | 27 | 525 | 1 errors |
| 61 | clear query and restore results | 41 | -14772 | 17/28 | 73 | 545 |  |
| 62 | return from savings search | 3104 | -254 | 78/118 | 77 | 618 |  |
| 63 | start filter rollback | 16 | -1 | 20/33 | 65 | 657 | 29 errors |
| 64 | open mortgage filter draft | 22346 | -10 | 21/24 | 150 | 642 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 4512 | -16218 | 5/6 | 32 | 655 |  |
| 66 | select fixed in draft | 53 |  | 10/13 | 105 | 662 |  |
| 67 | discard unsaved filter draft | 40 |  | 7/8 | 150 | 670 |  |
| 68 | verify fixed was not applied | 44 |  | 24/27 | 150 | 642 |  |
| 69 | close verified filter draft | 50 |  | 9/11 | 105 | 646 |  |
| 70 | start save from rates | 17 | -2 | 1/1 | 17 | 658 |  |
| 71 | open unsaved rate | 53 | -8 | 17/29 | 73 | 672 |  |
| 72 | save a rate | 45 | -17 | 21/28 | 200 | 663 |  |
| 73 | keep alerts off | 42 | -7 | 4/4 | 150 | 664 |  |
| 74 | leave saved product | 37 | -4 | 13/21 | 101 | 679 |  |
| 75 | restart with a saved rate | 9486 | -805 | 102/165 | 81 | 332 | 1 errors; start 3033ms |
| 76 | verify saved rate after restart | 45 | -4457 | 30/41 | 113 | 332 |  |
| 77 | dismiss update before saved product | 16 | -1 |  |  | 317 |  |
| 78 | open product from saved rates | 44 | +1 | 17/28 | 93 | 654 |  |
| 79 | remove saved rate | 45 | -5 | 8/16 | 65 | 655 |  |
| 80 | leave removed product | 41 | -3 | 15/24 | 65 | 655 |  |
| 81 | follow browse rates recovery | 6489 | -16904 | 116/177 | 77 | 680 |  |
| 82 | start compare from rates | 17 | -7014 | 16/25 | 69 | 703 | boot js-start 1746470, layout-mounted 1747131, hydrated 1747718, splash-hide 1747718, cache-read 1751542, core-ready 1751582, market-core 1751719, manifest 1753279, resolved 1753297, post-refresh-wait 1754004, rows-prepared 1810547, search-index-idle 1810547, detail-filters-idle 1810547, leading-requested 1810547, last-intent 1810547, last-pricing 1811650, leading-scoped 1815893, leading-page 1815893, pricing-ready 1818754, last-rows 1818754, rates-ready 1820385, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5940, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 1154, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 267 |
| 83 | enter selection mode | 42 | -3 | 10/15 | 53 | 703 |  |
| 84 | select first comparison rate | 35 | -6 | 9/16 | 57 | 707 |  |
| 85 | select second comparison rate | 43 | -18 | 8/16 | 57 | 713 |  |
| 86 | open two-rate comparison | 44 | 0 | 24/32 | 109 | 725 |  |
| 87 | return from two-rate comparison | 37 | -3 | 17/30 | 85 | 727 |  |
| 88 | open savings profile | 14 | -8 | 15/26 | 69 | 669 |  |
| 89 | open savings features | 6626 | -2234 | 23/26 | 150 | 713 |  |
| 90 | require Card access | 36 | -18 | 11/13 | 93 | 724 |  |
| 91 | require PayID | 6513 | -2503 | 13/17 | 77 | 588 |  |
| 92 | require Unlimited transactions | 6504 | -2409 | 9/14 | 81 | 610 |  |
| 93 | require Bill payment | 6614 | -2259 | 13/15 | 77 | 719 |  |
| 94 | save four savings features | 6583 | -2367 | 12/15 | 89 | 711 |  |
| 95 | open savings rate kinds | 37 | -3 | 22/25 | 150 | 707 |  |
| 96 | choose ongoing savings | 37 | -5 | 17/21 | 97 | 712 |  |
| 97 | reconcile saved savings matches | 13 | -6678 | 41/67 | 69 | 725 |  |
| 98 | narrow saved accounts to an empty search | 4470 | -139 | 55/70 | 105 | 717 |  |
| 99 | reset empty savings view | 4393 | +4345 | 22/32 | 57 | 726 | 1 errors |
| 100 | open a priced matching account | 59 | +8 | 23/32 | 73 | 741 |  |
| 101 | restore audit profile | 13 | -2 | 14/26 | 73 | 738 |  |
| 102 | clear audit requirements | 44 | -1 | 30/58 | 73 | 738 |  |
| 103 | leave savings profile | 10937 | -206 | 13/25 | 53 | 718 |  |
| 104 | restore home loans rates | 60 | -3728 | 96/145 | 81 | 748 |  |
| 105 | cold start | 4661 | -424 | 30/45 | 300 | 327 | 1 errors; start 1338ms |
| 106 | /browse | 22 | -3302 | 15/23 | 69 | 677 | boot js-start 2044925, layout-mounted 2045134, hydrated 2045135, splash-hide 2045135, cache-read 2047281, core-ready 2047296, market-core 2047347, manifest 2048949, resolved 2049320, post-refresh-wait 2049499, rows-prepared 2060083, search-index-idle 2060083, detail-filters-idle 2060083, leading-requested 2060083, last-intent 2060083, last-pricing 2060388, leading-scoped 2061046, leading-page 2061046, pricing-ready 2061531, last-rows 2061531, rates-ready 2061778, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 738, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 124, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 46 |
| 107 | /watchlist | 16 | -2 | 11/18 | 69 | 676 |  |
| 108 | /market | 15 | -3 | 9/16 | 65 | 679 |  |
| 109 | /tools | 2512 | +2495 | 18/27 | 300 | 246 | 1 errors |
| 110 | /trends | 14 | -2 | 19/32 | 150 | 217 |  |
| 111 | /search | 18 | +1 | 31/43 | 150 | 436 | boot js-start 2086884, layout-mounted 2087035, hydrated 2087145, splash-hide 2087145, cache-read 2088810, core-ready 2088826, rows-prepared 2089085, search-index-idle 2089085, detail-filters-idle 2089085, last-intent 2089085, manifest 2092157, resolved 2092185, post-refresh-wait 2092740, leading-requested 2112504, last-pricing 2112670, leading-scoped 2113839, leading-page 2113839, pricing-ready 2114325, last-rows 2114325, rates-ready 2114486, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 929, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 71, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 21 |
| 112 | /banks | 14 | -15 | 28/40 | 93 | 456 |  |
| 113 | /bank-behaviour | 15 | -1 | 24/32 | 105 | 462 |  |
| 114 | /bank-rates | 21898 | +19683 | 19/27 | 53 | 470 | no settle |
| 115 | /categories | 17 | -4451 | 28/38 | 117 | 566 |  |
| 116 | /catalogue | 8705 | +8690 | 31/42 | 97 | 635 |  |
| 117 | /compare | 16 | 0 | 13/17 | 101 | 483 |  |
| 118 | /matches | 15 | -2347 | 34/49 | 93 | 480 |  |
| 119 | /calculator | 6168 | +6147 | 17/26 | 250 | 285 | 1 errors |
| 120 | /projections | 8046 | +8029 | 19/24 | 350 | 234 | 1 errors |
| 121 | /profile | 14 | -1 | 11/22 | 69 | 252 |  |
| 122 | /research | 16 | 0 | 19/33 | 61 | 340 |  |
| 123 | /rba | 16 | 0 | 14/19 | 133 | 344 |  |
| 124 | /rba-response | 14 | -1 | 19/35 | 69 | 352 |  |
| 125 | /settings | 15 | -1 | 16/29 | 73 | 361 |  |
| 126 | /about | 16 | +1 | 12/25 | 69 | 357 |  |
| 127 | /terms | 17 | +1 | 12/24 | 65 | 358 |  |
| 128 | /privacy | 15 | -2 |  |  | 357 |  |
| 129 | /third-party-notices | 15 | -1 | 12/24 | 42 | 361 |  |
| 130 | /node | 22329 | +22312 | 22/34 | 150 | 681 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 15 | -2 | 35/49 | 89 | 679 |  |
| 132 | /calculation-receipt | 22 | +5 | 17/25 | 73 | 684 |  |
| 133 | /rate-receipt | 20 | +5 | 4/9 | 73 | 688 |  |
| 134 | warm resume | 1005 | +169 | 3/3 | 53 | 693 | start 504ms |
| 135 | cold relaunch | 4586 | -2463 | 28/42 | 250 | 335 | 1 errors; start 1390ms |
| 136 | about | 16 | -2243 | 11/22 | 61 | 335 |  |
| 137 | audit screen | 39 | -12 | 103/228 | 61 | 336 |  |
| 138 | audit 0 min | 0 | 0 | 19/25 | 89 | 616 |  |
| 139 | audit 1 min | 0 | 0 | 337/396 | 105 | 1020 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 1175/1382 | 101 | 1152 | 80 errors |
| 141 | audit 5 min | 0 |  | 742/885 | 101 | 1266 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 351/426 | 89 | 1396 | 57 errors |
| 143 | audit 7 min | 0 | 0 | 879/1040 | 113 | 1237 | 80 errors |
| 144 | audit 9 min | 0 |  | 631/748 | 109 | 1353 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 298/347 | 101 | 1271 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 338/422 | 97 | 1368 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 783/956 | 109 | 1360 | 80 errors |
| 148 | audit 14 min | 0 |  | 186/251 | 36 | 1403 |  |
| 149 | audit 15 min | 0 | 0 | 32/41 | 89 | 1377 |  |
| 150 | audit finished | 0 | 0 | 86/157 | 65 | 1397 |  |
| 151 | audit result 1 | 0 | 0 | 73/147 | 61 | 1399 |  |
| 152 | audit result 2 | 0 | 0 | 25/56 | 73 | 1395 |  |
| 153 | audit result 3 | 0 | 0 | 27/55 | 61 | 1395 |  |
| 154 | audit result 4 | 0 | 0 | 30/52 | 65 | 1398 |  |
| 155 | audit result 5 | 0 | 0 | 29/53 | 69 | 1396 |  |
| 156 | audit result 6 | 0 | 0 | 18/38 | 61 | 1398 |  |
| 157 | audit result 7 | 0 | 0 | 14/28 | 57 | 1400 |  |
| 158 | audit result 8 | 0 | 0 | 13/27 | 57 | 1398 |  |
| 159 | audit result 9 | 0 | 0 | 14/28 | 65 | 1401 |  |
| 160 | audit result 10 | 0 | 0 | 13/29 | 61 | 1403 |  |
| 161 | audit result 11 | 0 | 0 | 13/26 | 61 | 1401 |  |
| 162 | audit result 12 | 0 | 0 | 13/26 | 48 | 1404 |  |
| 163 | about for debug log | 18 | -21426 | 28/57 | 57 | 1415 |  |
| 164 | debug log screen | 22 | +3 | 102/223 | 57 | 1416 |  |
| 165 | debug log uploaded | 0 | 0 | 26/31 | 93 | 1410 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23628): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 10:32:39.367 E/australianrates(17889): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 10:40:35.545 E/australianrates(23628): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 10:42:32.372 E/FrameTracker(23628): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	... 19 more
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at B3.h.doFrame(SourceFile:1)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.os.Looper.loop(Looper.java:294)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 10:42:55.291 E/unknown:MountItemDispatcher(23628): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-26 10:44:50.061 E/australianrates(26890): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-26 10:48:45.089 E/FrameTracker(26890): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-26 10:49:49.579 E/australianrates(30750): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-26 10:50:31.594 E/australianrates(31364): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-26 10:52:41.470 E/australianrates(  876): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-26 10:53:01.552 E/australianrates( 1508): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-26 10:56:18.946 E/australianrates( 4501): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-26 10:57:34.599 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11001,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":150.4,"liveStage:revision:verified:ms":50.4,"liveStage:Core asset:downloaded:ms":367.7,"liveStage:Core asset:hash-verified:ms":14.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":293.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":191.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":583.4,"liveStage:Details asset:downloaded:ms":1669.4,"liveStage:Details asset:hash-verified:ms":84.7,"liveStage:Details asset:native-inflated-and-…
12-26 10:57:34.601 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 10:57:34.601 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 10:57:34.601 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 10:57:34.601 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 10:57:34.601 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 10:57:34.601 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 10:57:34.601 E/unknown:ReactNative( 4501): _next@1:598318
```

### 140 audit 3 min
```
12-26 10:58:54.722 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":11433.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2125.2,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2125.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":1415.39969499968,"backgroundSettleMs":8498.1,"destinationReadinessMs":1415.4,"backgroundTasks":"Product details, Search index availability","backMs":220.7,"firstBackMs"…
12-26 10:58:54.725 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 10:58:54.725 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 10:58:54.725 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 10:58:54.725 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 10:58:54.725 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 10:58:54.725 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 10:58:54.725 E/unknown:ReactNative( 4501): _next@1:598318
```

### 141 audit 5 min
```
12-26 11:01:26.281 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-first-pass.route.market.changes.favourability.toggle","label":"route.market: changes.favourability.toggle (first-pass)","kind":"journey","status":"fail","durationMs":929.4,"metrics":{"journeyId":"route.market.changes.favourability.toggle","journeyLabel":"route.market: changes.favourability.toggle","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"changes.favourability.toggle","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionMs":0.1,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedAct…
12-26 11:01:26.282 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:01:26.282 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:01:26.282 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:01:26.282 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:01:26.282 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:01:26.282 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:01:26.282 E/unknown:ReactNative( 4501): _next@1:598318
```

### 142 audit 6 min
```
12-26 11:02:44.181 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":997.6,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":283.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":52.1,"forwardWorkMs":52.1,"navigationCommitMs":0,"firstReadyFrameMs":52.1,"firstReadyFr…
12-26 11:02:44.182 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:02:44.182 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:02:44.182 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:02:44.182 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:02:44.182 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:02:44.182 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:02:44.182 E/unknown:ReactNative( 4501): _next@1:598318
```

### 143 audit 7 min
```
12-26 11:03:26.186 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":7994,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":200.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":123.1,"forwardWorkMs":123.1,"navigationCommitMs":0,"firstReadyFrameMs":123.1,"firstReadyFrameObserved":true,"readinessMs":123.1,"backgroundSettleMs":7669.5,"r…
12-26 11:03:26.188 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:03:26.188 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:03:26.188 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:03:26.188 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:03:26.188 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:03:26.188 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:03:26.188 E/unknown:ReactNative( 4501): _next@1:598318
```

### 144 audit 9 min
```
12-26 11:05:26.281 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-repeat.route.rates-sheets.search.sort.open","label":"route.rates-sheets: search.sort.open (repeat)","kind":"journey","status":"fail","durationMs":1077.6,"metrics":{"journeyId":"route.rates-sheets.search.sort.open","journeyLabel":"route.rates-sheets: search.sort.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.sort.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":32,"actionRevisionAfter":33,"renderRevisionBefore":"state-17","renderRevisionAfter":"state-20","actionMs":3.7,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,…
12-26 11:05:26.282 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:05:26.282 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:05:26.282 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:05:26.282 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:05:26.282 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:05:26.282 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:05:26.282 E/unknown:ReactNative( 4501): _next@1:598318
```

### 145 audit 10 min
```
12-26 11:07:06.097 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-repeat.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2117,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/SWSbank","expectedPath":"/bank/SWSbank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"SWSbank|I2_TD_6Months|TERM_DEPOSITS|6 Month Term Deposit:2:settled:history-deferred","renderRevisionAfter":"SWSbank|I2_TD_6Months|TERM_DEPOSITS|6 Month Term Deposit:2:settled:history-deferred","actionRes…
12-26 11:07:06.099 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:07:06.099 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:07:06.099 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:07:06.099 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:07:06.099 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:07:06.099 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:07:06.099 E/unknown:ReactNative( 4501): _next@1:598318
```

### 146 audit 11 min
```
12-26 11:07:42.948 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1310.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/SWSbank%7CI2_TD_6Months%7CTERM_DEPOSITS%7C6%20Month%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-…
12-26 11:07:42.949 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:07:42.949 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:07:42.949 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:07:42.949 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:07:42.949 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:07:42.949 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:07:42.949 E/unknown:ReactNative( 4501): _next@1:598318
```

### 147 audit 12 min
```
12-26 11:08:35.781 E/ReactNativeJS( 4501): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my4b1yvp-01eaa301a7480f16","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-26 11:08:35.783 E/unknown:ReactNative( 4501): ?anon_0_@1:3965723
12-26 11:08:35.783 E/unknown:ReactNative( 4501): ?anon_0_@1:3971528
12-26 11:08:35.783 E/unknown:ReactNative( 4501): SyntheticError@1:166315
12-26 11:08:35.783 E/unknown:ReactNative( 4501): Wrapper@1:166830
12-26 11:08:35.783 E/unknown:ReactNative( 4501): _callSuper@1:151694
12-26 11:08:35.783 E/unknown:ReactNative( 4501): _construct@1:167178
12-26 11:08:35.783 E/unknown:ReactNative( 4501): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

