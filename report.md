# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 11 friction, 5 slower**

- Broken: 15.2 s loading capture window · loading samples at least 13.2 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: "scroll lenders" reaction from 3.3 s to at least 5.6 s
- Slower: Dropped frames 53% to 79% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 62% to 80% on "scroll market"
- Slower: "start category switch" content 0.1 s to 3.4 s
- Slower: "open a priced matching account" content 2.8 s to 6.6 s

**Initial Rates readiness:** 32.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #116 /catalogue: 17.3 s loading capture window · loading samples at least 15.3 s apart · 20.4 s without confirming that loading cleared
- #130 /node: 17.4 s loading capture window · loading samples at least 15.4 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 165 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 20
Baseline 1.0.598
**Audit live: outcome failed | 923 s | audit log 851754 bytes (audit-log.txt) https://paste.c-net.org/34c5c8e7-9df8-5b1f-a71e-c0c1851fdab0 | debug log 5826893 bytes read from host https://paste.c-net.org/fcad1382-72f4-7a86-12ac-dbb22fafcc7a**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12579 | -2320 | 176/272 | 77 | 617 | 1 errors; start 2527ms |
| 2 | open Rates from Market | 5816 | -26467 | 106/158 | 81 | 664 |  |
| 3 | open product | 37 | -17 | 14/24 | 77 | 693 | boot js-start 1031122, layout-mounted 1031511, cache-read 1031628, hydrated 1032094, splash-hide 1032094, manifest 1033176, resolved 1033225, core-fetched 1038491, core-saved 1039353, browse-ready 1039441, market-core 1039647, details-start 1043609, rows-prepared 1053906, search-index-idle 1053906, detail-filters-idle 1053906, leading-requested 1053906, last-intent 1053906, last-pricing 1054069, leading-scoped 1059051, leading-page 1059051, pricing-ready 1061993, last-rows 1061993, rates-ready 1063475, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6718, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 1082, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 264 |
| 4 | scroll product | 726 | -60 | 12/25 | 53 | 687 |  |
| 5 | scroll open fees and features | 767 | -1 | 30/54 | 69 | 729 |  |
| 6 | scroll open eligibility and constraints | 833 | -2468 | 47/89 | 77 | 754 |  |
| 7 | scroll product sources | 736 | +28 | 29/55 | 69 | 787 |  |
| 8 | scroll past attributes to history | 3385 | +2561 | 31/44 | 73 | 880 |  |
| 9 | back to rates | 36 | -9 | 31/50 | 73 | 648 |  |
| 10 | scroll rates 1 | 755 | 0 | 36/52 | 73 | 644 |  |
| 11 | scroll rates 2 | 784 | +2 | 28/36 | 81 | 750 |  |
| 12 | scroll rates back | 702 | -7 |  |  | 748 |  |
| 13 | restore rates list after scrolls | 14 | -13 | 31/52 | 65 | 792 |  |
| 14 | open lenders | 48 | -9789 | 23/25 | 150 | 764 |  |
| 15 | scroll lenders | 831 | -29 | 23/23 | 125 | 776 |  |
| 16 | back from lenders | 33 | -14 | 6/9 | 150 | 761 |  |
| 17 | switch to savings and see a priced account | 39 | -33 | 29/40 | 73 | 773 |  |
| 18 | open savings published catalogue from rates | 42 | -6700 | 19/33 | 93 | 771 |  |
| 19 | back from savings catalogue | 31 | -9 | 21/30 | 93 | 789 |  |
| 20 | switch to term deposits and see a priced offer | 2940 | -357 | 56/93 | 77 | 832 |  |
| 21 | open td published catalogue from rates | 33 | -11 | 22/38 | 93 | 814 |  |
| 22 | back from td catalogue | 35 | -5 | 21/31 | 85 | 847 |  |
| 23 | switch to home loans | 39 | -22 | 8/10 | 105 | 877 |  |
| 24 | open filters | 38 | -30 | 20/24 | 150 | 845 |  |
| 25 | close filters | 42 | -24 | 7/10 | 85 | 851 |  |
| 26 | open market from rates changes | 42 | -17 | 29/55 | 69 | 860 |  |
| 27 | return to rates after changes | 34 | -5 | 17/24 | 109 | 833 |  |
| 28 | open market | 57 | +9 | 22/28 | 97 | 831 |  |
| 29 | open bank behaviour | 39 | -20 | 19/32 | 121 | 838 |  |
| 30 | compare responses to cuts | 34 | -24 | 6/13 | 48 | 833 |  |
| 31 | return from bank behaviour | 33 | -14 | 20/28 | 89 | 839 |  |
| 32 | open bank response fact sheet | 2361 | +2245 | 26/50 | 81 | 835 |  |
| 33 | verify and dismiss native bank response share | 12 | -5 | 10/19 | 150 | 836 |  |
| 34 | return from bank response fact sheet | 33 | -7 | 14/21 | 85 | 838 |  |
| 35 | open rba | 2610 | +16 | 46/63 | 77 | 852 |  |
| 36 | scroll rba | 776 | +51 | 31/56 | 65 | 845 |  |
| 37 | back from rba | 36 | -11 | 12/16 | 81 | 848 |  |
| 38 | collapse market movers before sharing | 33 | -32 | 10/10 | 105 | 844 |  |
| 39 | open customer benefit ranks | 33 | -39 | 8/10 | 129 | 846 |  |
| 40 | collapse customer benefit before sharing | 33 | -16 | 9/10 | 125 | 845 |  |
| 41 | verify and dismiss native Market changes share | 13 | -3 | 23/29 | 125 | 847 |  |
| 42 | scroll market | 809 | +30 | 33/41 | 93 | 846 |  |
| 43 | open saved | 37 | -4 | 17/28 | 73 | 848 |  |
| 44 | open saved bonus planner | 38 | -9 | 9/13 | 57 | 847 |  |
| 45 | inspect savings switch costs | 39 | -14 | 8/12 | 65 | 848 |  |
| 46 | collapse savings switch costs | 34 | -9 | 9/14 | 65 | 847 |  |
| 47 | return to rates | 39 | -13 | 13/19 | 101 | 865 |  |
| 48 | verify Income Plus rate history | 122 | -2699 | 25/34 | 150 | 482 | 1 errors |
| 49 | start category switch | 45 | -78 | 110/167 | 69 | 494 | boot js-start 1500500, layout-mounted 1501392, hydrated 1502426, splash-hide 1502426, cache-read 1503977, core-ready 1503998, manifest 1507911, resolved 1508205, rows-prepared 1510192, search-index-idle 1510192, detail-filters-idle 1510192, leading-requested 1510192, last-intent 1510192, last-pricing 1511183, leading-scoped 1514743, leading-page 1514743, pricing-ready 1515933, last-rows 1515933, rates-ready 1516506, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4070, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 314, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 128 |
| 50 | open term deposits | 8574 | +4308 | 189/304 | 77 | 545 |  |
| 51 | verify term deposit rates | 729 | -118 | 33/49 | 81 | 544 |  |
| 52 | inspect term deposit quote | 39 | -13 | 22/32 | 65 | 555 |  |
| 53 | return from term deposit quote | 35 | -7 | 14/22 | 65 | 561 |  |
| 54 | restore home loans | 37 | -23061 | 18/29 | 69 | 608 |  |
| 55 | start search from rates | 13 | -5 | 15/26 | 57 | 634 |  |
| 56 | open savings search | 3114 | -3394 | 62/95 | 69 | 564 |  |
| 57 | inspect savings quote | 34 | -16 | 18/31 | 73 | 566 |  |
| 58 | return from savings quote | 38 | -11 | 14/23 | 69 | 567 |  |
| 59 | search Macquarie | 67 | +29 | 135/187 | 93 | 467 |  |
| 60 | verify Macquarie result | 18 | -4545 | 11/16 | 17 | 541 | 1 errors |
| 61 | clear query and restore results | 33 | -14780 | 31/45 | 73 | 563 |  |
| 62 | return from savings search | 2854 | -504 | 54/79 | 69 | 645 |  |
| 63 | start filter rollback | 17 | 0 | 13/23 | 65 | 656 | 29 errors |
| 64 | open mortgage filter draft | 22299 | -57 | 23/28 | 300 | 657 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 40 | -20690 | 6/6 | 32 | 659 |  |
| 66 | select fixed in draft | 35 |  | 9/12 | 105 | 664 |  |
| 67 | discard unsaved filter draft | 34 |  | 5/7 | 300 | 633 |  |
| 68 | verify fixed was not applied | 53 |  | 24/27 | 133 | 642 |  |
| 69 | close verified filter draft | 39 |  | 7/10 | 150 | 652 |  |
| 70 | start save from rates | 13 | -6 | 1/1 | 16 | 634 |  |
| 71 | open unsaved rate | 38 | -23 | 14/28 | 81 | 645 |  |
| 72 | save a rate | 31 | -31 | 25/27 | 250 | 637 |  |
| 73 | keep alerts off | 35 | -14 | 3/3 | 150 | 637 |  |
| 74 | leave saved product | 35 | -6 | 13/22 | 69 | 654 |  |
| 75 | restart with a saved rate | 9760 | -531 | 114/177 | 73 | 333 | 1 errors; start 2814ms |
| 76 | verify saved rate after restart | 68 | -4434 | 36/53 | 101 | 332 |  |
| 77 | dismiss update before saved product | 13 | -4 |  |  | 330 |  |
| 78 | open product from saved rates | 51 | +8 | 18/25 | 81 | 666 |  |
| 79 | remove saved rate | 39 | -11 | 7/16 | 44 | 651 |  |
| 80 | leave removed product | 33 | -11 | 12/21 | 77 | 651 |  |
| 81 | follow browse rates recovery | 4156 | -19237 | 101/151 | 81 | 676 |  |
| 82 | start compare from rates | 17 | -7014 | 20/31 | 77 | 699 | boot js-start 1742734, layout-mounted 1743130, hydrated 1743500, splash-hide 1743500, cache-read 1747660, core-ready 1747777, market-core 1747992, manifest 1749548, resolved 1749595, post-refresh-wait 1750236, rows-prepared 1807720, search-index-idle 1807720, detail-filters-idle 1807720, leading-requested 1807720, last-intent 1807720, last-pricing 1808920, leading-scoped 1812393, leading-page 1812393, pricing-ready 1815087, last-rows 1815087, rates-ready 1816658, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5259, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1164, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 264 |
| 83 | enter selection mode | 36 | -9 | 15/16 | 65 | 700 |  |
| 84 | select first comparison rate | 39 | -2 | 10/17 | 57 | 704 |  |
| 85 | select second comparison rate | 32 | -29 | 7/15 | 40 | 710 |  |
| 86 | open two-rate comparison | 35 | -9 | 19/30 | 109 | 721 |  |
| 87 | return from two-rate comparison | 38 | -2 | 20/29 | 77 | 725 |  |
| 88 | open savings profile | 13 | -9 | 17/28 | 61 | 649 |  |
| 89 | open savings features | 6626 | -2234 | 22/26 | 150 | 719 |  |
| 90 | require Card access | 37 | -17 | 12/16 | 81 | 730 |  |
| 91 | require PayID | 6543 | -2473 | 12/16 | 81 | 598 |  |
| 92 | require Unlimited transactions | 6556 | -2357 | 9/15 | 89 | 605 |  |
| 93 | require Bill payment | 6523 | -2350 | 12/16 | 89 | 722 |  |
| 94 | save four savings features | 6514 | -2436 | 11/15 | 101 | 723 |  |
| 95 | open savings rate kinds | 35 | -5 | 21/24 | 150 | 704 |  |
| 96 | choose ongoing savings | 37 | -5 | 17/22 | 97 | 709 |  |
| 97 | reconcile saved savings matches | 15 | -6676 | 36/59 | 69 | 721 |  |
| 98 | narrow saved accounts to an empty search | 4480 | -129 | 53/65 | 105 | 739 |  |
| 99 | reset empty savings view | 38 | -10 | 20/28 | 65 | 724 | 1 errors |
| 100 | open a priced matching account | 4527 | +4476 | 27/40 | 65 | 735 |  |
| 101 | restore audit profile | 13 | -2 | 11/24 | 48 | 734 |  |
| 102 | clear audit requirements | 43 | -2 | 29/62 | 73 | 732 |  |
| 103 | leave savings profile | 46 | -11097 | 14/21 | 77 | 714 |  |
| 104 | restore home loans rates | 9090 | +5302 | 209/316 | 77 | 569 | 1 errors; boot js-start 2019363, layout-mounted 2019858, hydrated 2019990, splash-hide 2019990, cache-read 2025336, core-ready 2025391, rows-prepared 2026382, search-index-idle 2026385, detail-filters-idle 2026385, leading-requested 2026385, last-pricing 2026385, leading-scoped 2029051, leading-page 2029051, pricing-ready 2029807, last-rows 2029807, rates-ready 2030658, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2694, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 674, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 100 |
| 105 | cold start | 4143 | -942 | 30/48 | 200 | 328 | 1 errors; start 1252ms |
| 106 | /browse | 15 | -3309 | 18/27 | 101 | 657 | boot js-start 2039656, layout-mounted 2039811, hydrated 2039893, splash-hide 2039893, cache-read 2041829, core-ready 2041843, market-core 2041938, manifest 2043274, resolved 2043378, post-refresh-wait 2043971, rows-prepared 2054243, search-index-idle 2054243, detail-filters-idle 2054243, leading-requested 2054243, last-intent 2054243, pricing-ready 2054639, last-rows 2054639, rates-ready 2054981, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 2, filter-ms 129, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 6 |
| 107 | /watchlist | 15 | -3 | 13/17 | 81 | 659 |  |
| 108 | /market | 17 | -1 | 9/17 | 57 | 663 |  |
| 109 | /tools | 7225 | +7208 | 18/28 | 450 | 282 | 1 errors |
| 110 | /trends | 12 | -4 | 13/27 | 81 | 279 |  |
| 111 | /search | 2200 | +2183 | 26/33 | 150 | 657 | boot js-start 2080133, layout-mounted 2080304, hydrated 2080304, splash-hide 2080304, cache-read 2082229, core-ready 2082244, rows-prepared 2082550, search-index-idle 2082550, detail-filters-idle 2082550, last-intent 2082550, manifest 2085546, resolved 2085580, post-refresh-wait 2085870, leading-requested 2114519, pricing-ready 2114647, last-rows 2114647, rates-ready 2114888, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 42, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 4 |
| 112 | /banks | 17 | -12 | 28/38 | 101 | 673 |  |
| 113 | /bank-behaviour | 16 | 0 | 20/34 | 89 | 683 |  |
| 114 | /bank-rates | 2174 | -41 | 21/30 | 77 | 699 |  |
| 115 | /categories | 13 | -4455 | 26/36 | 113 | 717 |  |
| 116 | /catalogue | 20152 | +20137 | 36/53 | 89 | 630 | 1 UI dump failures |
| 117 | /compare | 4628 | +4612 | 11/17 | 89 | 693 |  |
| 118 | /matches | 13 | -2349 | 31/49 | 85 | 703 |  |
| 119 | /calculator | 6831 | +6810 | 18/28 | 150 | 256 | 1 errors |
| 120 | /projections | 5590 | +5573 | 20/28 | 350 | 265 | 2 errors |
| 121 | /profile | 12 | -3 | 12/25 | 73 | 256 |  |
| 122 | /research | 12 | -4 | 16/31 | 53 | 334 |  |
| 123 | /rba | 13 | -3 | 13/24 | 81 | 346 |  |
| 124 | /rba-response | 13 | -2 | 21/32 | 65 | 351 |  |
| 125 | /settings | 12 | -4 | 14/26 | 61 | 357 |  |
| 126 | /about | 13 | -2 | 11/25 | 53 | 354 |  |
| 127 | /terms | 12 | -4 | 13/25 | 61 | 354 |  |
| 128 | /privacy | 14 | -3 |  |  | 353 |  |
| 129 | /third-party-notices | 12 | -4 | 11/24 | 48 | 357 |  |
| 130 | /node | 22316 | +22299 | 22/36 | 133 | 675 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 17 | 0 | 31/53 | 89 | 681 |  |
| 132 | /calculation-receipt | 12 | -5 | 12/25 | 61 | 685 |  |
| 133 | /rate-receipt | 13 | -2 | 6/9 | 61 | 688 |  |
| 134 | warm resume | 963 | +127 | 3/4 | 69 | 700 |  |
| 135 | cold relaunch | 5198 | -1851 | 30/46 | 150 | 334 | 1 errors; start 1234ms |
| 136 | about | 12 | -2247 | 12/22 | 65 | 322 |  |
| 137 | audit screen | 34 | -17 | 99/228 | 53 | 323 |  |
| 138 | audit 0 min | 0 | 0 | 25/29 | 101 | 756 |  |
| 139 | audit 2 min | 0 |  | 868/1026 | 101 | 825 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 652/751 | 97 | 1177 | 80 errors |
| 141 | audit 5 min | 0 |  | 752/912 | 101 | 1323 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 342/423 | 89 | 1206 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 899/1061 | 105 | 1287 | 80 errors |
| 144 | audit 9 min | 0 |  | 837/991 | 101 | 1288 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 339/415 | 93 | 1371 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 772/936 | 105 | 1359 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 127/169 | 36 | 1385 |  |
| 148 | audit 14 min | 0 |  | 77/91 | 53 | 1400 |  |
| 149 | audit 15 min | 0 | 0 | 97/177 | 65 | 1426 |  |
| 150 | audit finished | 0 | 0 |  |  | 1387 |  |
| 151 | audit result 1 | 0 | 0 | 68/135 | 65 | 1397 |  |
| 152 | audit result 2 | 0 | 0 | 29/56 | 57 | 1389 |  |
| 153 | audit result 3 | 0 | 0 | 27/56 | 65 | 1392 |  |
| 154 | audit result 4 | 0 | 0 | 29/56 | 65 | 1392 |  |
| 155 | audit result 5 | 0 | 0 | 28/58 | 65 | 1392 |  |
| 156 | audit result 6 | 0 | 0 | 16/40 | 53 | 1394 |  |
| 157 | audit result 7 | 0 | 0 | 11/29 | 48 | 1392 |  |
| 158 | audit result 8 | 0 | 0 | 13/28 | 61 | 1392 |  |
| 159 | audit result 9 | 0 | 0 | 11/29 | 48 | 1395 |  |
| 160 | audit result 10 | 0 | 0 | 13/29 | 61 | 1393 |  |
| 161 | audit result 11 | 0 | 0 | 12/29 | 48 | 1396 |  |
| 162 | audit result 12 | 0 | 0 | 13/29 | 61 | 1397 |  |
| 163 | about for debug log | 13 | -21431 | 26/55 | 53 | 1420 |  |
| 164 | debug log screen | 16 | -3 | 99/235 | 53 | 1420 |  |
| 165 | debug log uploaded | 0 | 0 | 27/32 | 89 | 1409 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23865): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8428 for commandId: blur
```

## Errors

### 1 open app
```
12-26 06:10:35.480 E/australianrates(18191): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 06:18:24.866 E/australianrates(23865): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 06:20:13.479 E/FrameTracker(23865): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	... 19 more
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at B3.h.doFrame(SourceFile:1)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.os.Looper.loop(Looper.java:294)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 06:20:36.940 E/unknown:MountItemDispatcher(23865): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-26 06:22:27.089 E/australianrates(27063): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-26 06:26:18.995 E/FrameTracker(27063): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 restore home loans rates
```
12-26 06:27:03.855 E/australianrates(30816): Not starting debugger since process cannot load the jdwp agent.
```

### 105 cold start
```
12-26 06:27:24.880 E/australianrates(31099): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-26 06:28:05.434 E/australianrates(31702): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-26 06:30:22.661 E/australianrates( 1603): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-26 06:30:42.802 E/australianrates( 2050): Not starting debugger since process cannot load the jdwp agent.
12-26 06:30:43.989 E/unknown:StateWrapperImpl( 2050): Race between StateWrapperImpl destruction and updateState
```

### 135 cold relaunch
```
12-26 06:33:54.959 E/australianrates( 4787): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-26 06:35:09.897 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10727.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":199.1,"liveStage:revision:verified:ms":68.7,"liveStage:Core asset:downloaded:ms":236.5,"liveStage:Core asset:hash-verified:ms":10.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":293,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":204.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":539.8,"liveStage:Details asset:downloaded:ms":1842.6,"liveStage:Details asset:hash-verified:ms":78.5,"liveStage:Details asset:native-inflated-and-…
12-26 06:35:09.899 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:35:09.899 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:35:09.899 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:35:09.899 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:35:09.899 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:35:09.899 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:35:09.899 E/unknown:ReactNative( 4787): _next@1:598318
```

### 140 audit 3 min
```
12-26 06:37:25.058 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":10273.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":9124.7,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":9124.7,"firstReadyFrameObserved":false,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimitMs":10000,"destinationReadinessMs":9124.7,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeEr…
12-26 06:37:25.060 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:37:25.060 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:37:25.060 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:37:25.060 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:37:25.060 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:37:25.060 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:37:25.060 E/unknown:ReactNative( 4787): _next@1:598318
```

### 141 audit 5 min
```
12-26 06:39:05.489 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10020.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":78.2,"preActionWaitMs":655.7,"preActionQuietWindowReused":false,"preAc…
12-26 06:39:05.490 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:39:05.490 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:39:05.490 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:39:05.490 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:39:05.490 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:39:05.490 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:39:05.490 E/unknown:ReactNative( 4787): _next@1:598318
```

### 142 audit 6 min
```
12-26 06:40:22.234 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1248.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_142%7CTRANS_AND_SAVINGS_ACCOUNTS%7CNetsave%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":…
12-26 06:40:22.235 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:40:22.235 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:40:22.235 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:40:22.235 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:40:22.235 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:40:22.235 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:40:22.235 E/unknown:ReactNative( 4787): _next@1:598318
```

### 143 audit 7 min
```
12-26 06:41:13.101 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-26 06:41:13.106 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:41:13.106 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:41:13.106 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:41:13.106 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:41:13.106 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:41:13.106 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:41:13.106 E/unknown:ReactNative( 4787): _next@1:598318
```

### 144 audit 9 min
```
12-26 06:43:14.530 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10020.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":105.9,"preActionWaitMs":673.5,"preActionQuietWindowReused":false,"preActi…
12-26 06:43:14.531 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:43:14.531 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:43:14.531 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:43:14.531 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:43:14.531 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:43:14.531 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:43:14.531 E/unknown:ReactNative( 4787): _next@1:598318
```

### 145 audit 11 min
```
12-26 06:44:56.734 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1244.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_142%7CTRANS_AND_SAVINGS_ACCOUNTS%7CNetsave%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderR…
12-26 06:44:56.735 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:44:56.735 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:44:56.735 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:44:56.735 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:44:56.735 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:44:56.735 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:44:56.735 E/unknown:ReactNative( 4787): _next@1:598318
```

### 146 audit 12 min
```
12-26 06:45:45.952 E/ReactNativeJS( 4787): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my41oibm-efddcab911d0877b","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-26 06:45:45.954 E/unknown:ReactNative( 4787): ?anon_0_@1:3965723
12-26 06:45:45.954 E/unknown:ReactNative( 4787): ?anon_0_@1:3971528
12-26 06:45:45.954 E/unknown:ReactNative( 4787): SyntheticError@1:166315
12-26 06:45:45.954 E/unknown:ReactNative( 4787): Wrapper@1:166830
12-26 06:45:45.954 E/unknown:ReactNative( 4787): _callSuper@1:151694
12-26 06:45:45.954 E/unknown:ReactNative( 4787): _construct@1:167178
12-26 06:45:45.954 E/unknown:ReactNative( 4787): _next@1:598318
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
CDR values within rate type and published term: value present 4124, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

