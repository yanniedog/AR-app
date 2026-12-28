# App explorer: 1.0.604 (660)

**Real-use session FAIL vs 1.0.602: 1 broken, 9 friction, 16 slower**

- Broken: 15.0 s loading capture window · loading samples at least 13.0 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: Dropped frames 48% to 63% on "scroll open fees and features"
- Slower: "back to rates" content 2.3 s to 5.4 s
- Slower: "switch to term deposits and see a priced offer" content 2.9 s to 4.4 s
- Slower: Dropped frames 63% to 82% on "return to rates after changes"
- Slower: Dropped frames 50% to 69% on "open bank behaviour"
- Slower: Dropped frames 55% to 70% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 3.2 s to 5.0 s
- Slower: Dropped frames 59% to 77% on "restore home loans"
- Slower: Dropped frames 54% to 73% on "start search from rates"
- Slower: Dropped frames 49% to 66% on "open savings search"
- Slower: Dropped frames 35% to 69% on "open savings profile"
- Slower: "open savings features" content 2.4 s to 9.1 s
- Slower: "open savings features" reaction from 2.4 s to at least 4.4 s
- Slower: Dropped frames 45% to 64% on "reconcile saved savings matches"
- Slower: Dropped frames 48% to 71% on "leave savings profile"
- Slower: "restore home loans rates" content 2.0 s to 3.8 s

**Initial Rates readiness:** 30.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #101 cold start: 16.5 s loading capture window · loading samples at least 12.0 s apart

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode full | 161 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 17
Baseline 1.0.602
**Audit live: outcome failed | 918 s | audit log 850118 bytes (audit-log.txt) https://paste.c-net.org/62442b73-630b-9fa8-b474-9a43076f21c2 | debug log 5882006 bytes read from host https://paste.c-net.org/b28c5d9c-d6a6-d3c4-9060-ba926d46a239**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11535 | -267 | 160/242 | 81 | 609 | 1 errors; start 2181ms |
| 2 | open Rates from Market | 3271 | -195 | 97/146 | 85 | 657 |  |
| 3 | open product | 35 | -5 | 15/26 | 89 | 685 | boot js-start 1032630, layout-mounted 1032991, cache-read 1033204, hydrated 1033546, splash-hide 1033546, manifest 1034775, resolved 1034813, core-fetched 1039418, core-saved 1040346, browse-ready 1040380, market-core 1040520, details-start 1044391, rows-prepared 1054716, search-index-idle 1054716, detail-filters-idle 1054716, leading-requested 1054716, last-intent 1054716, last-pricing 1054910, leading-scoped 1059287, leading-page 1059287, pricing-ready 1061893, last-rows 1061893, rates-ready 1063422, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6437, filter-runs 2, filter-rows 36294, filter-yields 22, filter-ms 993, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 394 |
| 4 | scroll product | 731 | -40 | 31/52 | 65 | 679 |  |
| 5 | scroll open fees and features | 725 | -6799 | 33/52 | 69 | 724 |  |
| 6 | scroll open eligibility and constraints | 750 | -13 | 45/87 | 69 | 749 |  |
| 7 | scroll product sources | 750 | -38 | 19/31 | 73 | 795 |  |
| 8 | scroll past attributes to history | 3226 | +2488 | 31/45 | 73 | 852 |  |
| 9 | back to rates | 2356 | +2314 | 44/64 | 73 | 632 |  |
| 10 | scroll rates 1 | 802 | +31 | 31/54 | 69 | 642 |  |
| 11 | scroll rates 2 | 725 | -11 | 18/29 | 73 | 749 |  |
| 12 | scroll rates back | 704 | +16 |  |  | 750 |  |
| 13 | restore rates list after scrolls | 15 | -4 | 25/38 | 65 | 765 |  |
| 14 | open lenders | 38 | -5 | 24/27 | 150 | 782 |  |
| 15 | scroll lenders | 750 | -37 | 21/22 | 121 | 759 |  |
| 16 | back from lenders | 39 | +2 | 6/8 | 129 | 748 |  |
| 17 | switch to savings and see a priced account | 39 | +1 | 45/65 | 77 | 758 |  |
| 18 | open savings published catalogue from rates | 34 | -2 | 21/33 | 89 | 754 |  |
| 19 | back from savings catalogue | 41 | +9 | 22/30 | 85 | 771 |  |
| 20 | switch to term deposits and see a priced offer | 37 | -2974 | 47/76 | 73 | 813 |  |
| 21 | open td published catalogue from rates | 37 | -11 | 23/37 | 93 | 795 |  |
| 22 | back from td catalogue | 34 | -5 | 21/30 | 93 | 829 |  |
| 23 | switch to home loans | 34 | -5 | 6/9 | 117 | 867 |  |
| 24 | open filters | 37 | -12 | 24/28 | 150 | 858 |  |
| 25 | close filters | 33 | -1 | 8/10 | 133 | 829 |  |
| 26 | open market from rates changes | 40 | -10 | 35/55 | 61 | 835 |  |
| 27 | return to rates after changes | 33 | -20 | 18/22 | 113 | 847 |  |
| 28 | open market | 42 | +8 | 16/27 | 77 | 852 |  |
| 29 | open bank behaviour | 32 | -2186 | 25/36 | 109 | 862 |  |
| 30 | compare responses to cuts | 35 | -5 | 8/14 | 57 | 857 |  |
| 31 | return from bank behaviour | 37 | +3 | 22/33 | 73 | 858 |  |
| 32 | open bank response fact sheet | 35 | -6 | 32/54 | 69 | 872 |  |
| 33 | verify and dismiss native bank response share | 13 | -1 | 11/25 | 85 | 880 |  |
| 34 | return from bank response fact sheet | 36 | -4 | 13/26 | 65 | 864 |  |
| 35 | open rba | 2718 | +177 | 59/79 | 65 | 877 |  |
| 36 | scroll rba | 785 | -12 | 31/58 | 61 | 822 |  |
| 37 | back from rba | 43 | +10 | 9/19 | 85 | 821 |  |
| 38 | collapse market movers before sharing | 33 | -6 | 7/11 | 77 | 817 |  |
| 39 | open customer benefit ranks | 30 | -6 | 10/16 | 69 | 819 |  |
| 40 | collapse customer benefit before sharing | 33 | -25 | 6/14 | 53 | 818 |  |
| 41 | verify and dismiss native Market changes share | 13 | -3 | 30/61 | 65 | 820 |  |
| 42 | scroll market | 704 | -45 | 15/26 | 77 | 818 |  |
| 43 | open saved | 34 | -9 | 20/34 | 85 | 820 |  |
| 44 | open saved bonus planner | 33 | -10 | 5/13 | 53 | 819 |  |
| 45 | inspect savings switch costs | 37 | -6 | 7/13 | 65 | 820 |  |
| 46 | collapse savings switch costs | 31 | -6 | 8/13 | 48 | 820 |  |
| 47 | return to rates | 32 | -18 | 17/24 | 113 | 837 |  |
| 48 | verify Income Plus rate history | 2953 | +2852 | 21/30 | 300 | 612 | 1 errors |
| 49 | start category switch | 22 | +4 | 75/113 | 73 | 422 | boot js-start 1508859, layout-mounted 1509161, hydrated 1509381, splash-hide 1509381, cache-read 1511925, core-ready 1511944, manifest 1515865, resolved 1515880, rows-prepared 1520945, search-index-idle 1520945, detail-filters-idle 1520945, leading-requested 1520945, last-intent 1520945, last-pricing 1522100, leading-scoped 1524295, leading-page 1524295, pricing-ready 1525612, last-rows 1525612, rates-ready 1526183, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2722, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 337, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 99 |
| 50 | open term deposits | 6265 | -218 | 172/258 | 77 | 467 |  |
| 51 | verify term deposit rates | 737 | -35 | 18/30 | 77 | 464 |  |
| 52 | inspect term deposit quote | 39 | -1 | 20/32 | 61 | 476 |  |
| 53 | return from term deposit quote | 36 | -7 | 12/21 | 85 | 481 |  |
| 54 | restore home loans | 32 | -18 | 23/30 | 77 | 526 |  |
| 55 | start search from rates | 13 | -8 | 16/22 | 69 | 553 |  |
| 56 | open savings search | 2943 | +2898 | 56/85 | 73 | 570 |  |
| 57 | inspect savings quote | 36 | -4403 | 22/32 | 65 | 630 |  |
| 58 | return from savings quote | 36 | -2 | 15/22 | 81 | 632 |  |
| 59 | search Macquarie | 8914 | +8780 | 53/65 | 125 | 527 | 1 errors |
| 60 | verify Macquarie result | 14 | -3 | 13/15 | 16 | 514 |  |
| 61 | clear query and restore results | 49 | -8 | 21/27 | 85 | 526 |  |
| 62 | return from savings search | 3000 | -127 | 52/72 | 77 | 565 |  |
| 63 | start filter rollback | 15 | -5 | 15/23 | 69 | 666 | 29 errors |
| 64 | open mortgage filter draft | 22305 | +1 | 20/24 | 250 | 650 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4583 | -51 |  |  |  |  |
| 66 | start save from rates | 17 | -1 | 16/19 | 121 | 660 |  |
| 67 | open unsaved rate | 58 | 0 | 16/25 | 77 | 666 |  |
| 68 | save a rate | 35 | -17 | 22/23 | 150 | 657 |  |
| 69 | keep alerts off | 30 | -13 | 5/5 | 150 | 656 |  |
| 70 | leave saved product | 32 | -6 | 13/20 | 93 | 671 |  |
| 71 | restart with a saved rate | 9355 | +2295 | 119/190 | 85 | 326 | 1 errors; start 2354ms |
| 72 | verify saved rate after restart | 35 | -10 | 29/52 | 77 | 325 |  |
| 73 | dismiss update before saved product | 12 | -4 |  |  | 324 |  |
| 74 | open product from saved rates | 31 | -51 | 14/29 | 69 | 638 |  |
| 75 | remove saved rate | 33 | -6 | 7/15 | 53 | 642 |  |
| 76 | leave removed product | 33 | -10 | 12/19 | 85 | 642 |  |
| 77 | follow browse rates recovery | 4791 | +389 | 92/146 | 73 | 667 |  |
| 78 | start compare from rates | 12 | -7 | 16/25 | 73 | 690 | boot js-start 1724914, layout-mounted 1725526, hydrated 1725589, splash-hide 1725589, cache-read 1730266, core-ready 1730443, market-core 1730727, manifest 1732295, resolved 1732417, post-refresh-wait 1733401, rows-prepared 1788821, search-index-idle 1788821, detail-filters-idle 1788821, leading-requested 1788821, last-intent 1788821, last-pricing 1789806, leading-scoped 1793116, leading-page 1793116, pricing-ready 1795686, last-rows 1795686, rates-ready 1797218, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5066, filter-runs 2, filter-rows 36294, filter-yields 22, filter-ms 987, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 378 |
| 79 | enter selection mode | 36 | -7 | 12/17 | 53 | 691 |  |
| 80 | select first comparison rate | 33 | -10 | 12/17 | 65 | 695 |  |
| 81 | select second comparison rate | 31 | -11 | 9/15 | 65 | 700 |  |
| 82 | open two-rate comparison | 40 | -44 | 21/33 | 121 | 714 |  |
| 83 | return from two-rate comparison | 36 | -4421 | 21/29 | 81 | 720 |  |
| 84 | open savings profile | 16 | +2 | 18/26 | 77 | 636 |  |
| 85 | open savings features | 6548 | +6516 | 22/25 | 150 | 717 |  |
| 86 | require Card access | 31 | -4 | 11/14 | 81 | 719 |  |
| 87 | require PayID | 6563 | -2148 | 13/16 | 85 | 582 |  |
| 88 | require Unlimited transactions | 6584 | +115 | 13/15 | 85 | 608 |  |
| 89 | require Bill payment | 6460 | -2213 | 11/16 | 77 | 725 |  |
| 90 | save four savings features | 6515 | -2107 | 9/14 | 105 | 713 |  |
| 91 | open savings rate kinds | 32 | -5 | 22/26 | 150 | 706 |  |
| 92 | choose ongoing savings | 39 | +5 | 18/21 | 101 | 702 |  |
| 93 | reconcile saved savings matches | 22 | -4 | 37/58 | 69 | 714 |  |
| 94 | narrow saved accounts to an empty search | 4574 | +13 | 53/67 | 105 | 732 |  |
| 95 | reset empty savings view | 33 | -12 | 18/26 | 69 | 723 | 2 errors |
| 96 | open a priced matching account | 33 | -8 | 19/34 | 65 | 726 |  |
| 97 | restore audit profile | 12 | -3 | 13/27 | 69 | 728 |  |
| 98 | clear audit requirements | 30 | -5 | 31/60 | 69 | 727 |  |
| 99 | leave savings profile | 34 | -8731 | 17/24 | 77 | 707 |  |
| 100 | restore home loans rates | 7798 | +7781 | 180/271 | 73 | 434 | 1 errors; boot js-start 1994159, layout-mounted 1994606, hydrated 1995017, splash-hide 1995017, cache-read 1998976, core-ready 1999069, rows-prepared 2000319, search-index-idle 2000319, detail-filters-idle 2000319, leading-requested 2000319, last-pricing 2000319, leading-scoped 2002422, leading-page 2002422, pricing-ready 2004002, last-rows 2004002, manifest 2004114, resolved 2004147, rates-ready 2006372, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3843, filter-runs 2, filter-rows 24356, filter-yields 7, filter-ms 228, sort-runs 2, sort-rows 3994, sort-yields 3, sort-cancels 1, sort-ms 514 |
| 101 | cold start | 18068 | +16429 | 40/54 | 150 | 330 | 1 errors; start 1147ms |
| 102 | /browse | 13 | -4 | 19/26 | 93 | 664 | boot js-start 2012096, layout-mounted 2012256, hydrated 2012312, splash-hide 2012312, cache-read 2014178, core-ready 2014191, market-core 2014231, manifest 2015531, resolved 2015673, post-refresh-wait 2016197, rows-prepared 2038649, search-index-idle 2038649, detail-filters-idle 2038649, leading-requested 2038649, last-intent 2038649, last-pricing 2038956, leading-scoped 2039622, leading-page 2039622, pricing-ready 2040101, last-rows 2040101, rates-ready 2040354, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 768, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 135, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 44 |
| 103 | /watchlist | 16 | 0 | 15/21 | 69 | 685 |  |
| 104 | /market | 13 | -2 | 11/17 | 61 | 667 |  |
| 105 | /tools | 13 | -3513 | 15/25 | 121 | 682 |  |
| 106 | /trends | 15 | +1 | 24/35 | 65 | 725 |  |
| 107 | /search | 16 | -7 | 27/38 | 150 | 721 |  |
| 108 | /banks | 12 | -4 | 26/43 | 89 | 718 |  |
| 109 | /bank-behaviour | 14 | 0 | 24/34 | 93 | 727 |  |
| 110 | /bank-rates | 12 | -3 | 18/28 | 65 | 747 |  |
| 111 | /categories | 16 | -2 | 25/37 | 85 | 638 |  |
| 112 | /catalogue | 12 | -2 | 28/37 | 109 | 619 |  |
| 113 | /compare | 13 | -4 | 13/17 | 113 | 618 |  |
| 114 | /matches | 13 | -1 | 32/46 | 73 | 629 |  |
| 115 | /calculator | 12 | -1 | 10/24 | 53 | 623 |  |
| 116 | /projections | 13 | -1 | 24/37 | 73 | 632 |  |
| 117 | /profile | 12 | -1 | 11/25 | 65 | 626 |  |
| 118 | /research | 42 | +28 | 268/434 | 73 | 683 |  |
| 119 | /rba | 12 | -2 | 25/45 | 53 | 661 |  |
| 120 | /rba-response | 13 | -2 | 18/34 | 57 | 658 |  |
| 121 | /settings | 13 | -2 | 22/36 | 48 | 661 |  |
| 122 | /about | 12 | -1 | 14/26 | 61 | 681 |  |
| 123 | /terms | 12 | -3 | 14/25 | 57 | 672 |  |
| 124 | /privacy | 12 | -2 | 2/2 | 16 | 682 |  |
| 125 | /third-party-notices | 12 | -3 | 16/27 | 57 | 701 |  |
| 126 | /node | 13 | -3 | 35/46 | 89 | 678 |  |
| 127 | /passthrough | 12 | -2 | 39/60 | 85 | 693 |  |
| 128 | /calculation-receipt | 12 | -2 | 12/27 | 61 | 682 |  |
| 129 | /rate-receipt | 12 | -3 | 7/12 | 65 | 673 |  |
| 130 | warm resume | 948 | +132 | 6/7 | 250 | 673 |  |
| 131 | cold relaunch | 4163 | +2280 | 28/44 | 200 | 329 | 1 errors; start 1156ms |
| 132 | about | 13 | 0 | 14/24 | 89 | 311 |  |
| 133 | audit screen | 34 | -10 | 92/229 | 57 | 317 |  |
| 134 | audit 0 min | 0 | 0 | 23/26 | 85 | 758 |  |
| 135 | audit 1 min | 0 |  | 632/760 | 97 | 1008 | 80 errors |
| 136 | audit 3 min | 0 |  | 839/974 | 101 | 1061 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 734/911 | 101 | 1215 | 80 errors |
| 138 | audit 6 min | 0 |  | 353/430 | 93 | 1156 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 902/1054 | 105 | 1241 | 80 errors |
| 140 | audit 9 min | 0 |  | 788/940 | 101 | 1234 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 333/400 | 89 | 1343 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 751/881 | 105 | 1336 | 80 errors |
| 143 | audit 13 min | 0 |  | 139/172 | 34 | 1358 |  |
| 144 | audit 14 min | 0 | 0 | 94/118 | 73 | 1377 |  |
| 145 | audit 15 min | 0 |  | 121/247 | 61 | 1381 |  |
| 146 | audit finished | 0 | 0 |  |  | 1380 |  |
| 147 | audit result 1 | 0 | 0 | 97/218 | 61 | 1391 |  |
| 148 | audit result 2 | 0 | 0 | 28/53 | 61 | 1387 |  |
| 149 | audit result 3 | 0 | 0 | 26/54 | 61 | 1384 |  |
| 150 | audit result 4 | 0 | 0 | 25/54 | 61 | 1384 |  |
| 151 | audit result 5 | 0 | 0 | 26/53 | 65 | 1387 |  |
| 152 | audit result 6 | 0 | 0 | 31/53 | 69 | 1385 |  |
| 153 | audit result 7 | 0 | 0 | 24/55 | 69 | 1385 |  |
| 154 | audit result 8 | 0 | 0 | 12/27 | 65 | 1388 |  |
| 155 | audit result 9 | 0 | 0 | 14/27 | 53 | 1386 |  |
| 156 | audit result 10 | 0 | 0 | 12/27 | 61 | 1390 |  |
| 157 | audit result 11 | 0 | 0 | 13/28 | 53 | 1390 |  |
| 158 | audit result 12 | 0 | 0 | 14/28 | 57 | 1388 |  |
| 159 | about for debug log | 15 | -2 | 28/58 | 57 | 1426 |  |
| 160 | debug log screen | 14 | -3 | 98/229 | 53 | 1424 |  |
| 161 | debug log uploaded | 0 | 0 | 21/28 | 81 | 1443 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23766): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-28 18:20:29.477 E/australianrates(18047): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-28 18:28:25.610 E/australianrates(23766): Not starting debugger since process cannot load the jdwp agent.
```

### 59 search Macquarie
```
12-28 18:30:13.329 E/FrameTracker(23766): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	... 19 more
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.os.Handler.handleCallback(Handler.java:958)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.os.Looper.loop(Looper.java:294)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.os.Looper.loopOnce(Looper.java:205)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
12-28 18:30:43.044 E/unknown:MountItemDispatcher(23766): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
12-28 18:32:01.970 E/australianrates(26495): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-28 18:35:47.946 E/FrameTracker(26495): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-28 18:35:50.344 E/FrameTracker(26495): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 restore home loans rates
```
12-28 18:36:30.873 E/australianrates(30087): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
12-28 18:36:49.728 E/australianrates(30329): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-28 18:42:43.553 E/australianrates( 3362): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-28 18:43:58.617 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10735.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":223.8,"liveStage:revision:verified:ms":83.8,"liveStage:Core asset:downloaded:ms":302.4,"liveStage:Core asset:hash-verified:ms":14.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":339.2,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":193.6,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":543.2,"liveStage:Details asset:downloaded:ms":1732.5,"liveStage:Details asset:hash-verified:ms":67.3,"liveStage:Details asset:native-inflated-an…
12-28 18:43:58.619 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:43:58.619 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:43:58.619 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:43:58.619 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:43:58.619 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:43:58.619 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:43:58.619 E/unknown:ReactNative( 3362): _next@1:596975
```

### 136 audit 3 min
```
12-28 18:45:46.978 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"journey-compare-cold","label":"Product comparison (cold)","kind":"journey","status":"fail","durationMs":1440.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":695.8,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"compare","journeyLabel":"Product comparison","iteration":"cold","expectedPath":"/compare","expectedSurface":"compare.table","navigationKind":"stack","forwardMs":695.8,"firstReadyFrameObserved":true,"firstReadyFrameMs":348.16514900000766,"backgroundSettleMs":452.3,"destinationReadinessMs":348.2,"backMs":37.5,"firstBackMs":37.5,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/performance-audit","backChangedPath":tr…
12-28 18:45:46.981 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:45:46.981 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:45:46.981 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:45:46.981 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:45:46.981 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:45:46.981 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:45:46.981 E/unknown:ReactNative( 3362): _next@1:596975
```

### 137 audit 4 min
```
12-28 18:47:33.275 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10014.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-9","actionMs":61.7,"preActionWaitMs":659.7,"preActionQuietWindowReused":fal…
12-28 18:47:33.276 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:47:33.276 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:47:33.276 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:47:33.276 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:47:33.276 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:47:33.276 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:47:33.276 E/unknown:ReactNative( 3362): _next@1:596975
```

### 138 audit 6 min
```
12-28 18:49:00.970 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1069.9,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":340,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":76.1,"forwardWorkMs":76.1,"navigationCommitMs":0,"firstReadyFrameMs":76.1,"firstReadyFra…
12-28 18:49:00.972 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:49:00.972 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:49:00.972 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:49:00.972 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:49:00.972 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:49:00.972 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:49:00.972 E/unknown:ReactNative( 3362): _next@1:596975
```

### 139 audit 7 min
```
12-28 18:49:46.704 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-28 18:49:46.705 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:49:46.705 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:49:46.705 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:49:46.705 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:49:46.705 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:49:46.705 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:49:46.705 E/unknown:ReactNative( 3362): _next@1:596975
```

### 140 audit 9 min
```
12-28 18:51:37.755 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10015.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":423.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":506.9,"firstReadyFrameObserved":false,"readinessMs":9063.5,"backgroundSettleMs":0…
12-28 18:51:37.756 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:51:37.756 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:51:37.756 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:51:37.756 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:51:37.756 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:51:37.756 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:51:37.756 E/unknown:ReactNative( 3362): _next@1:596975
```

### 141 audit 10 min
```
12-28 18:53:27.088 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1334.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisi…
12-28 18:53:27.089 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:53:27.089 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:53:27.089 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:53:27.089 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:53:27.089 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:53:27.089 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:53:27.089 E/unknown:ReactNative( 3362): _next@1:596975
```

### 142 audit 12 min
```
12-28 18:54:13.889 E/ReactNativeJS( 3362): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7mlh4o-95a1ada59c0586ec","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-28 18:54:13.892 E/unknown:ReactNative( 3362): ?anon_0_@1:3903514
12-28 18:54:13.892 E/unknown:ReactNative( 3362): ?anon_0_@1:3909319
12-28 18:54:13.892 E/unknown:ReactNative( 3362): SyntheticError@1:164922
12-28 18:54:13.892 E/unknown:ReactNative( 3362): Wrapper@1:165437
12-28 18:54:13.892 E/unknown:ReactNative( 3362): _callSuper@1:150301
12-28 18:54:13.892 E/unknown:ReactNative( 3362): _construct@1:165785
12-28 18:54:13.892 E/unknown:ReactNative( 3362): _next@1:596975
```
**Rate evidence: findings** · Published edition app-payload-2026-12-29-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 622 |
| TD | 7 / 72 | 7 / 557 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 294, bank response unavailable 16
CDR values within rate type and published term: value present 4076, retail scope differs 9, retail scope unverified 15, source payment conflict 17, retail payment corroborated 24, source payment unverified 462, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

