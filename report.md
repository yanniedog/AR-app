# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 6 friction, 5 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.8 s after "leave savings profile"
- Slower: Dropped frames 70% to 89% on "return from bank behaviour"
- Slower: Dropped frames 57% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 53% to 86% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 62% to 85% on "scroll market"
- Slower: "start category switch" content 0.1 s to 2.8 s

**Initial Rates readiness:** 28.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #126 /node: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #110 /bank-rates: 19.7 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 164 steps | crashes 0 | step failures 3 | settle timeouts 3 | steps with JS/native errors 22
Baseline 1.0.598
**Audit live: outcome unverified | runner: result upload uncertain | 1110 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12371 | -2528 | 135/226 | 81 | 622 | 1 errors; start 2270ms |
| 2 | open Rates from Market | 3177 | -29106 | 66/106 | 77 | 673 |  |
| 3 | open product | 38 | -16 | 14/26 | 65 | 696 | boot js-start 994442, layout-mounted 995016, cache-read 995173, hydrated 995414, splash-hide 995414, manifest 996507, resolved 996570, core-fetched 1001136, core-saved 1001995, browse-ready 1002054, market-core 1002120, details-start 1004999, rows-prepared 1017132, search-index-idle 1017132, detail-filters-idle 1017132, leading-requested 1017132, last-intent 1017132, last-pricing 1017277, leading-scoped 1020311, leading-page 1020311, pricing-ready 1022091, last-rows 1022091, rates-ready 1023212, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4440, filter-runs 2, filter-rows 36294, filter-yields 20, filter-ms 722, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 230 |
| 4 | scroll product | 773 | -13 | 30/55 | 73 | 697 |  |
| 5 | scroll open fees and features | 7866 | +7098 | 46/93 | 65 | 795 |  |
| 6 | scroll open eligibility and constraints | 4075 | +774 | 46/74 | 73 | 891 |  |
| 7 | scroll product sources | 789 | +81 | 39/70 | 73 | 619 |  |
| 8 | scroll past attributes to history | 738 | -86 | 13/28 | 53 | 613 |  |
| 9 | back to rates | 36 | -9 | 34/58 | 65 | 629 |  |
| 10 | scroll rates 1 | 726 | -29 | 34/48 | 77 | 671 |  |
| 11 | scroll rates 2 | 729 | -53 | 23/35 | 85 | 751 |  |
| 12 | scroll rates back | 705 | -4 |  |  | 762 |  |
| 13 | restore rates list after scrolls | 18 | -9 | 24/45 | 61 | 783 |  |
| 14 | open lenders | 51 | -9786 | 21/22 | 200 | 763 |  |
| 15 | scroll lenders | 849 | -11 | 22/24 | 150 | 771 |  |
| 16 | back from lenders | 38 | -9 | 8/11 | 117 | 769 |  |
| 17 | switch to savings and see a priced account | 48 | -24 | 27/45 | 69 | 780 |  |
| 18 | open savings published catalogue from rates | 42 | -6700 | 22/38 | 93 | 779 |  |
| 19 | back from savings catalogue | 45 | +5 | 20/32 | 81 | 796 |  |
| 20 | switch to term deposits and see a priced offer | 3011 | -286 | 44/82 | 69 | 838 |  |
| 21 | open td published catalogue from rates | 39 | -5 | 22/35 | 93 | 818 |  |
| 22 | back from td catalogue | 38 | -2 | 23/33 | 85 | 853 |  |
| 23 | switch to home loans | 58 | -3 | 5/11 | 129 | 884 |  |
| 24 | open filters | 38 | -30 | 24/28 | 150 | 861 |  |
| 25 | close filters | 37 | -29 | 9/10 | 117 | 867 |  |
| 26 | open market from rates changes | 67 | +8 | 30/57 | 65 | 834 |  |
| 27 | return to rates after changes | 41 | +2 | 15/21 | 97 | 846 |  |
| 28 | open market | 46 | -2 | 21/27 | 93 | 850 |  |
| 29 | open bank behaviour | 37 | -22 | 23/31 | 109 | 867 |  |
| 30 | compare responses to cuts | 38 | -20 | 5/15 | 44 | 873 |  |
| 31 | return from bank behaviour | 40 | -7 | 25/28 | 89 | 857 |  |
| 32 | open bank response fact sheet | 41 | -75 | 28/47 | 85 | 864 |  |
| 33 | verify and dismiss native bank response share | 13 | -4 | 10/21 | 150 | 857 |  |
| 34 | return from bank response fact sheet | 38 | -2 | 15/20 | 77 | 860 |  |
| 35 | open rba | 2695 | +101 | 84/111 | 57 | 874 |  |
| 36 | scroll rba | 739 | +14 | 30/56 | 61 | 867 |  |
| 37 | back from rba | 37 | -10 | 11/16 | 81 | 869 |  |
| 38 | collapse market movers before sharing | 61 | -4 | 8/10 | 97 | 866 |  |
| 39 | open customer benefit ranks | 40 | -32 | 9/10 | 113 | 868 |  |
| 40 | collapse customer benefit before sharing | 37 | -12 | 9/11 | 81 | 867 |  |
| 41 | verify and dismiss native Market changes share | 13 | -3 | 38/44 | 101 | 869 |  |
| 42 | scroll market | 781 | +2 | 17/20 | 85 | 867 |  |
| 43 | open saved | 41 | 0 | 21/39 | 65 | 869 |  |
| 44 | open saved bonus planner | 47 | 0 | 8/13 | 48 | 868 |  |
| 45 | inspect savings switch costs | 42 | -11 | 8/12 | 48 | 869 |  |
| 46 | collapse savings switch costs | 37 | -6 | 8/13 | 65 | 870 |  |
| 47 | return to rates | 41 | -11 | 16/20 | 105 | 889 |  |
| 48 | verify Income Plus rate history | 112 | -2709 | 21/32 | 150 | 466 | 1 errors |
| 49 | start category switch | 15 | -108 | 60/113 | 77 | 463 | boot js-start 1475040, layout-mounted 1475474, hydrated 1476639, splash-hide 1476639, cache-read 1478147, core-ready 1478166, manifest 1481989, resolved 1482004, rows-prepared 1484709, search-index-idle 1484709, detail-filters-idle 1484709, leading-requested 1484709, last-intent 1484709, last-pricing 1485543, leading-scoped 1486986, leading-page 1486986, pricing-ready 1488139, last-rows 1488139, rates-ready 1488519, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2157, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 242, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 79 |
| 50 | open term deposits | 6340 | +2074 | 136/230 | 69 | 498 |  |
| 51 | verify term deposit rates | 735 | -112 | 34/48 | 73 | 510 |  |
| 52 | inspect term deposit quote | 46 | -6 | 19/28 | 85 | 521 |  |
| 53 | return from term deposit quote | 42 | 0 | 15/20 | 61 | 527 |  |
| 54 | restore home loans | 41 | -23057 | 22/31 | 61 | 573 |  |
| 55 | start search from rates | 18 | 0 | 15/20 | 69 | 598 |  |
| 56 | open savings search | 41 | -6467 | 64/116 | 73 | 654 |  |
| 57 | inspect savings quote | 8865 | +8815 | 15/28 | 81 | 537 |  |
| 58 | return from savings quote | 37 | -12 | 11/21 | 85 | 539 |  |
| 59 | search Macquarie | 75 | +37 | 55/62 | 150 | 571 |  |
| 60 | verify Macquarie result | 17 | -4546 | 10/15 | 16 | 560 | 2 errors |
| 61 | clear query and restore results | 38 | -14775 | 22/36 | 69 | 578 |  |
| 62 | return from savings search | 44 | -3314 | 39/68 | 69 | 668 |  |
| 63 | start filter rollback | 16 | -1 | 18/28 | 53 | 665 | 29 errors |
| 64 | open mortgage filter draft | 22322 | -34 | 25/26 | 133 | 673 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4807 | -66 |  |  |  |  |
| 66 | start save from rates | 20 | +1 | 17/20 | 105 | 672 |  |
| 67 | open unsaved rate | 48 | -13 | 16/28 | 85 | 687 |  |
| 68 | save a rate | 46 | -16 | 25/28 | 200 | 679 |  |
| 69 | keep alerts off | 47 | -2 | 6/7 | 117 | 678 |  |
| 70 | leave saved product | 38 | -3 | 17/22 | 85 | 657 |  |
| 71 | restart with a saved rate | 8508 | -1783 | 130/237 | 77 | 332 | 1 errors; start 2392ms |
| 72 | verify saved rate after restart | 42 | -4460 | 30/62 | 77 | 333 |  |
| 73 | dismiss update before saved product | 14 | -3 |  |  | 321 |  |
| 74 | open product from saved rates | 34 | -9 | 14/26 | 61 | 649 |  |
| 75 | remove saved rate | 45 | -5 | 7/13 | 53 | 652 |  |
| 76 | leave removed product | 43 | -1 | 15/24 | 81 | 653 |  |
| 77 | follow browse rates recovery | 3636 | -19757 | 89/155 | 73 | 679 |  |
| 78 | start compare from rates | 17 | -7014 | 17/28 | 48 | 696 | boot js-start 1685411, layout-mounted 1685905, hydrated 1686084, splash-hide 1686084, cache-read 1691498, core-ready 1691531, market-core 1691661, manifest 1693044, resolved 1693108, post-refresh-wait 1693757, rows-prepared 1750207, search-index-idle 1750207, detail-filters-idle 1750207, leading-requested 1750207, last-intent 1750207, last-pricing 1751127, leading-scoped 1754558, leading-page 1754558, pricing-ready 1756296, last-rows 1756296, rates-ready 1757423, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4505, filter-runs 2, filter-rows 36294, filter-yields 20, filter-ms 735, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 261 |
| 79 | enter selection mode | 47 | +2 | 10/16 | 73 | 702 |  |
| 80 | select first comparison rate | 37 | -4 | 11/15 | 57 | 707 |  |
| 81 | select second comparison rate | 37 | -24 | 10/15 | 48 | 713 |  |
| 82 | open two-rate comparison | 41 | -3 | 22/32 | 101 | 653 |  |
| 83 | return from two-rate comparison | 43 | +3 | 30/46 | 81 | 710 |  |
| 84 | open savings profile | 14 | -8 | 11/25 | 48 | 596 |  |
| 85 | open savings features | 38 | -8822 | 21/24 | 150 | 598 |  |
| 86 | require Card access | 38 | -16 | 11/13 | 97 | 592 |  |
| 87 | require PayID | 4445 | -4571 | 11/15 | 69 | 600 |  |
| 88 | require Unlimited transactions | 6641 | -2272 | 13/16 | 81 | 684 |  |
| 89 | require Bill payment | 4489 | -4384 | 14/17 | 81 | 735 |  |
| 90 | save four savings features | 6709 | -2241 | 9/15 | 77 | 738 |  |
| 91 | open savings rate kinds | 38 | -2 | 20/24 | 150 | 717 |  |
| 92 | choose ongoing savings | 42 | 0 | 14/19 | 93 | 723 |  |
| 93 | reconcile saved savings matches | 13 | -6678 | 25/48 | 69 | 732 |  |
| 94 | narrow saved accounts to an empty search | 2291 | -2318 | 51/64 | 105 | 737 |  |
| 95 | reset empty savings view | 47 | -1 | 12/19 | 77 | 724 | 1 errors |
| 96 | open a priced matching account | 56 | +5 | 22/35 | 69 | 727 |  |
| 97 | restore audit profile | 14 | -1 | 10/24 | 61 | 732 |  |
| 98 | clear audit requirements | 40 | -5 | 23/60 | 61 | 731 |  |
| 99 | leave savings profile | 8982 | -2161 | 12/24 | 65 | 746 |  |
| 100 | restore home loans rates | 14 | -3774 | 52/78 | 81 | 767 |  |
| 101 | cold start | 4134 | -951 | 31/50 | 150 | 332 | 1 errors; start 1188ms |
| 102 | /browse | 20 | -3304 | 17/23 | 101 | 665 | boot js-start 1959337, layout-mounted 1959512, hydrated 1959590, splash-hide 1959590, cache-read 1961470, core-ready 1961483, market-core 1961540, manifest 1962754, resolved 1962773, post-refresh-wait 1963141, rows-prepared 1973568, search-index-idle 1973568, detail-filters-idle 1973568, leading-requested 1973568, last-intent 1973568, last-pricing 1973841, leading-scoped 1974380, leading-page 1974380, pricing-ready 1974787, last-rows 1974787, rates-ready 1974966, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 649, filter-runs 2, filter-rows 36294, filter-yields 17, filter-ms 88, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 31 |
| 103 | /watchlist | 14 | -4 | 10/18 | 73 | 666 |  |
| 104 | /market | 17 | -1 | 11/18 | 57 | 670 |  |
| 105 | /tools | 2663 | +2646 | 19/28 | 300 | 267 | 1 errors |
| 106 | /trends | 14 | -2 | 18/34 | 69 | 240 |  |
| 107 | /search | 16 | -1 | 32/40 | 150 | 566 | boot js-start 2000215, layout-mounted 2000370, hydrated 2000397, splash-hide 2000397, cache-read 2002434, core-ready 2002455, rows-prepared 2002669, search-index-idle 2002670, detail-filters-idle 2002670, last-intent 2002670, manifest 2005745, resolved 2005790, post-refresh-wait 2006158, leading-requested 2025989, last-pricing 2026119, leading-scoped 2027058, leading-page 2027058, pricing-ready 2027353, last-rows 2027353, rates-ready 2027538, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 684, pricing-yields 9, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 78, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 18 |
| 108 | /banks | 17 | -12 | 24/37 | 125 | 589 |  |
| 109 | /bank-behaviour | 16 | 0 | 25/34 | 101 | 598 |  |
| 110 | /bank-rates | 21889 | +19674 | 15/26 | 57 | 666 | no settle |
| 111 | /categories | 15 | -4453 | 30/46 | 85 | 728 |  |
| 112 | /catalogue | 14 | -1 | 27/47 | 89 | 533 |  |
| 113 | /compare | 4544 | +4528 | 11/17 | 105 | 539 |  |
| 114 | /matches | 13 | -2349 | 28/53 | 73 | 533 |  |
| 115 | /calculator | 2707 | +2686 | 18/28 | 200 | 268 | 1 errors |
| 116 | /projections | 7081 | +7064 | 15/26 | 250 | 267 | 2 errors |
| 117 | /profile | 14 | -1 | 13/25 | 57 | 264 |  |
| 118 | /research | 2271 | +2255 | 16/29 | 77 | 328 |  |
| 119 | /rba | 14 | -2 | 13/25 | 97 | 336 |  |
| 120 | /rba-response | 14 | -1 | 18/36 | 57 | 335 |  |
| 121 | /settings | 14 | -2 | 12/24 | 61 | 350 |  |
| 122 | /about | 15 | 0 | 10/26 | 48 | 349 |  |
| 123 | /terms | 14 | -2 | 10/25 | 57 | 352 |  |
| 124 | /privacy | 14 | -3 |  |  | 353 |  |
| 125 | /third-party-notices | 13 | -3 | 11/26 | 57 | 358 |  |
| 126 | /node | 22342 | +22325 | 31/48 | 97 | 675 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 14 | -3 | 42/56 | 93 | 680 |  |
| 128 | /calculation-receipt | 17 | 0 | 10/24 | 65 | 686 |  |
| 129 | /rate-receipt | 21 | +6 | 6/11 | 57 | 697 |  |
| 130 | warm resume | 633 | -203 | 5/5 | 101 | 691 | start 286ms |
| 131 | cold relaunch | 4306 | -2743 | 29/44 | 200 | 333 | 1 errors; start 1320ms |
| 132 | about | 13 | -2246 | 11/22 | 65 | 332 |  |
| 133 | audit screen | 37 | -14 | 90/230 | 48 | 337 |  |
| 134 | audit 0 min | 0 | 0 | 18/24 | 81 | 742 |  |
| 135 | audit 1 min | 0 | 0 | 466/550 | 101 | 1132 | 80 errors |
| 136 | audit 2 min | 0 |  | 831/993 | 97 | 1074 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 777/905 | 101 | 1213 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 580/714 | 89 | 1262 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 478/584 | 97 | 1175 | 80 errors |
| 140 | audit 9 min | 0 |  | 397/468 | 105 | 1203 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 597/684 | 101 | 1263 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 700/880 | 93 | 1368 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 38/45 | 101 | 1266 | 19 errors |
| 144 | audit 14 min | 0 |  | 502/597 | 97 | 1316 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 328/399 | 101 | 1285 | 80 errors |
| 146 | audit 16 min | 0 | 0 | 195/257 | 38 | 1319 |  |
| 147 | audit 17 min | 0 | 0 | 24/34 | 69 | 1389 |  |
| 148 | audit 18 min | 0 |  | 46/122 | 57 | 1371 |  |
| 149 | audit finished | 0 | 0 | 23/62 | 53 | 1361 | no uploaded log URL (result upload uncertain) |
| 150 | audit result 1 | 0 | 0 | 71/180 | 61 | 1366 |  |
| 151 | audit result 2 | 0 | 0 | 25/57 | 57 | 1362 |  |
| 152 | audit result 3 | 0 | 0 | 26/60 | 53 | 1363 |  |
| 153 | audit result 4 | 0 | 0 | 24/59 | 61 | 1364 |  |
| 154 | audit result 5 | 0 | 0 | 24/60 | 61 | 1363 |  |
| 155 | audit result 6 | 0 | 0 | 12/38 | 53 | 1366 |  |
| 156 | audit result 7 | 0 | 0 | 10/30 | 48 | 1363 |  |
| 157 | audit result 8 | 0 | 0 | 14/28 | 53 | 1363 |  |
| 158 | audit result 9 | 0 | 0 | 12/29 | 53 | 1367 |  |
| 159 | audit result 10 | 0 | 0 | 13/28 | 57 | 1365 |  |
| 160 | audit result 11 | 0 | 0 | 10/28 | 48 | 1369 |  |
| 161 | audit result 12 | 0 | 0 | 13/28 | 65 | 1370 |  |
| 162 | about for debug log | 14 | -21430 | 24/55 | 53 | 1387 |  |
| 163 | debug log screen | 18 | -1 | 89/236 | 46 | 1391 |  |
| 164 | debug log uploaded | 0 | 0 | 20/26 | 101 | 1394 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23385): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-26 03:29:05.280 E/australianrates(17570): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 03:37:05.697 E/australianrates(23385): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 03:38:57.186 E/FrameTracker(23385): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-26 03:39:00.215 E/FrameTracker(23385): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	... 19 more
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at B3.h.doFrame(SourceFile:1)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.os.Looper.loop(Looper.java:294)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 03:39:19.687 E/unknown:MountItemDispatcher(23385): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-26 03:40:36.234 E/australianrates(26112): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-26 03:44:16.525 E/FrameTracker(26112): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-26 03:45:10.771 E/australianrates(29778): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-26 03:45:51.555 E/australianrates(30383): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-26 03:47:56.843 E/australianrates(31951): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-26 03:48:13.827 E/australianrates(32243): Not starting debugger since process cannot load the jdwp agent.
12-26 03:48:14.949 E/unknown:StateWrapperImpl(32243): Race between StateWrapperImpl destruction and updateState
```

### 131 cold relaunch
```
12-26 03:51:31.619 E/australianrates( 3349): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-26 03:52:45.395 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9918.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":172.9,"liveStage:revision:verified:ms":50.5,"liveStage:Core asset:downloaded:ms":273.8,"liveStage:Core asset:hash-verified:ms":9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":372.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":180.1,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":587.3,"liveStage:Details asset:downloaded:ms":1318.7,"liveStage:Details asset:hash-verified:ms":61.2,"liveStage:Details asset:native-inflated-and-te…
12-26 03:52:45.396 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 03:52:45.396 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 03:52:45.396 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 03:52:45.396 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 03:52:45.396 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 03:52:45.396 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 03:52:45.396 E/unknown:ReactNative( 3349): _next@1:598318
```

### 136 audit 2 min
```
12-26 03:54:10.965 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"journey-projections-cold","label":"Lifecycle projections (cold)","kind":"journey","status":"fail","durationMs":1284.4,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":542.7,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"projections","journeyLabel":"Lifecycle projections","iteration":"cold","expectedPath":"/calculator","expectedSurface":"projections.lifecycle-chart","navigationKind":"stack","forwardMs":542.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":426.278207000345,"backgroundSettleMs":548.7,"destinationReadinessMs":426.3,"backMs":34.7,"firstBackMs":34.7,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/performanc…
12-26 03:54:10.970 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 03:54:10.970 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 03:54:10.970 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 03:54:10.970 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 03:54:10.970 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 03:54:10.970 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 03:54:10.970 E/unknown:ReactNative( 3349): _next@1:598318
```

### 137 audit 4 min
```
12-26 03:55:51.999 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-first-pass.route.rates.search.sort.next","label":"route.rates: search.sort.next (first-pass)","kind":"journey","status":"fail","durationMs":9490,"metrics":{"journeyId":"route.rates.search.sort.next","journeyLabel":"route.rates: search.sort.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.sort.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-15","actionMs":65.8,"preActionWaitMs":658.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeated…
12-26 03:55:52.000 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 03:55:52.000 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 03:55:52.000 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 03:55:52.000 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 03:55:52.000 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 03:55:52.000 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 03:55:52.000 E/unknown:ReactNative( 3349): _next@1:598318
```

### 138 audit 6 min
```
12-26 03:57:26.639 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1810.1,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Bank%20Australia","expectedPath":"/bank/Bank%20Australia","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"Bank Australia|8105f838-63ca-458e-ba36-6233c6d517ac|RESIDENTIAL_MORTGAGES|Clean Energy Investment Fixed:1:settled:history-deferred","renderRevisionAfter":"Bank Australia|810…
12-26 03:57:26.644 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 03:57:26.644 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 03:57:26.644 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 03:57:26.644 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 03:57:26.644 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 03:57:26.644 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 03:57:26.644 E/unknown:ReactNative( 3349): _next@1:598318
```

### 139 audit 7 min
```
12-26 03:58:45.998 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":6551.1,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":207.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":106.2,"forwardWorkMs":106.2,"navigationCommitMs":0,"firstReadyFrameMs":106.2,"firstReadyFrameObserved":true,"readinessMs":106.2,"backgroundSettleMs":6234.5,…
12-26 03:58:46.000 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 03:58:46.000 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 03:58:46.000 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 03:58:46.000 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 03:58:46.000 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 03:58:46.000 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 03:58:46.000 E/unknown:ReactNative( 3349): _next@1:598318
```

### 140 audit 9 min
```
12-26 04:00:22.599 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-first-pass.redirect.banks.redirect.banks.verify","label":"redirect.banks: redirect.banks.verify (first-pass)","kind":"journey","status":"fail","durationMs":10005.6,"metrics":{"journeyId":"redirect.banks.redirect.banks.verify","journeyLabel":"redirect.banks: redirect.banks.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.banks","semanticActionId":"redirect.banks.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":140.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":893.7,"firstReadyFrameObserved":false,"readinessMs":8956.4,"backgroundSettleMs"…
12-26 04:00:22.600 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:00:22.600 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:00:22.600 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:00:22.600 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:00:22.600 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:00:22.600 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:00:22.600 E/unknown:ReactNative( 3349): _next@1:598318
```

### 141 audit 10 min
```
12-26 04:01:43.486 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10021.9,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":26,"actionRevisionAfter":27,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-17","actionMs":0.2,"preActionWaitMs":700.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-26 04:01:43.487 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:01:43.487 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:01:43.487 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:01:43.487 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:01:43.487 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:01:43.487 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:01:43.487 E/unknown:ReactNative( 3349): _next@1:598318
```

### 142 audit 11 min
```
12-26 04:03:26.014 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-repeat.route.product-calculation.product.open","label":"route.product-calculation: product.open (repeat)","kind":"journey","status":"fail","durationMs":1549.8,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Bank%20Australia%7C8105f838-63ca-458e-ba36-6233c6d517ac%7CRESIDENTIAL_MORTGAGES%7CClean%20Energy%20Investment%20Fixed","expectedPath":"/product/Bank%20Australia%7C8105f838-63ca-458e-ba36-6233c6d517ac%7CRESIDENTIAL_MORTGAGES%7CClean%20Energy%20Investment%20Fixed","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":497.9,"avoidableWaitMs":0,"minimumJustifiedActi…
12-26 04:03:26.015 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:03:26.015 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:03:26.015 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:03:26.015 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:03:26.015 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:03:26.015 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:03:26.015 E/unknown:ReactNative( 3349): _next@1:598318
```

### 143 audit 13 min
```
12-26 04:04:56.843 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-repeat.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (repeat)","kind":"journey","status":"fail","durationMs":10079,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"warm","passId":"repeat","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-26:Savings:race:All:2026-12-25","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":125.3,"preActionWaitMs":2,"preActionQuietWindowReused":false,"preActionQuietWindo…
12-26 04:04:56.844 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:04:56.844 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:04:56.844 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:04:56.844 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:04:56.844 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:04:56.844 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:04:56.844 E/unknown:ReactNative( 3349): _next@1:598318
```

### 144 audit 14 min
```
12-26 04:05:12.414 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1425,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bank%20Australia%7C8105f838-63ca-458e-ba36-6233c6d517ac%7CRESIDENTIAL_MORTGAGES%7CClean%20Energy%20Investment%20Fixed","expectedPath":"/product/Bank%20Australia%7C8105f838-63ca-458e-ba36-6233c6d517ac%7CRESIDENTIAL_MORTGAGES%7CClean%20Energy%20Investment%20Fixed","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisio…
12-26 04:05:12.416 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:05:12.416 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:05:12.416 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:05:12.416 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:05:12.416 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:05:12.416 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:05:12.416 E/unknown:ReactNative( 3349): _next@1:598318
```

### 145 audit 15 min
```
12-26 04:06:52.121 E/ReactNativeJS( 3349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3vvo94-620e29d84b92988a","check":{"id":"deep-repeat.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (repeat)","kind":"journey","status":"fail","durationMs":10020.3,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":33.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":800,"firstReadyFrameObserved":false,"readinessMs":9183.2,"backgroundSett…
12-26 04:06:52.122 E/unknown:ReactNative( 3349): ?anon_0_@1:3965723
12-26 04:06:52.122 E/unknown:ReactNative( 3349): ?anon_0_@1:3971528
12-26 04:06:52.122 E/unknown:ReactNative( 3349): SyntheticError@1:166315
12-26 04:06:52.122 E/unknown:ReactNative( 3349): Wrapper@1:166830
12-26 04:06:52.122 E/unknown:ReactNative( 3349): _callSuper@1:151694
12-26 04:06:52.122 E/unknown:ReactNative( 3349): _construct@1:167178
12-26 04:06:52.122 E/unknown:ReactNative( 3349): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 9 / 73 | 9 / 560 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

