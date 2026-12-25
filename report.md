# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 3 broken, 11 friction, 3 slower**

- Broken: "verify Macquarie result" failed: UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []
- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 8.8 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: "back to rates" content 2.7 s to 5.5 s
- Slower: "open bank response fact sheet" content 3.2 s to 4.9 s
- Slower: "start category switch" content 0.1 s to 3.0 s

**Initial Rates readiness:** 29.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 5 passed, 1 failed, 2 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #125 /node: 17.4 s loading capture window · loading samples at least 15.3 s apart · 20.3 s without confirming that loading cleared
- #109 /bank-rates: 19.6 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #125 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 165 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 24
Baseline 1.0.598
**Audit live: outcome failed | 1247 s | audit log 863250 bytes (audit-log.txt) https://paste.c-net.org/cfe3fd79-1498-04dd-2c61-8c62ad0d9393 | debug log 5803583 bytes read from host https://paste.c-net.org/0e203ef8-8c85-6f22-692b-19b25b9eaadc**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11655 | -3244 | 151/225 | 81 | 615 | 1 errors; start 2210ms |
| 2 | open Rates from Market | 3944 | -28339 | 82/122 | 77 | 662 |  |
| 3 | open product | 33 | -21 | 16/27 | 81 | 689 | boot js-start 1013290, layout-mounted 1013734, cache-read 1013879, hydrated 1014158, splash-hide 1014158, manifest 1015314, resolved 1015419, core-fetched 1019391, core-saved 1020388, browse-ready 1020436, market-core 1020635, details-start 1024489, rows-prepared 1034855, search-index-idle 1034855, detail-filters-idle 1034855, leading-requested 1034855, last-intent 1034855, last-pricing 1035199, leading-scoped 1038904, leading-page 1038904, pricing-ready 1041809, last-rows 1041809, rates-ready 1043229, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6108, filter-runs 2, filter-rows 36294, filter-yields 21, filter-ms 1021, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 263 |
| 4 | scroll product | 870 | +84 | 30/56 | 61 | 684 |  |
| 5 | scroll open fees and features | 770 | +2 | 29/51 | 69 | 726 |  |
| 6 | scroll open eligibility and constraints | 831 | -2470 | 46/75 | 77 | 753 |  |
| 7 | scroll product sources | 800 | +92 | 20/37 | 81 | 803 |  |
| 8 | scroll past attributes to history | 3436 | +2612 | 29/48 | 77 | 859 |  |
| 9 | back to rates | 2376 | +2331 | 39/62 | 77 | 646 |  |
| 10 | scroll rates 1 | 786 | +31 | 35/53 | 73 | 643 |  |
| 11 | scroll rates 2 | 746 | -36 | 22/29 | 77 | 735 |  |
| 12 | scroll rates back | 686 | -23 |  |  | 747 |  |
| 13 | restore rates list after scrolls | 16 | -11 | 27/42 | 81 | 751 |  |
| 14 | open lenders | 36 | -9801 | 22/24 | 150 | 757 |  |
| 15 | scroll lenders | 737 | -123 | 19/22 | 150 | 774 |  |
| 16 | back from lenders | 35 | -12 | 8/8 | 200 | 763 |  |
| 17 | switch to savings and see a priced account | 44 | -28 | 29/42 | 81 | 777 |  |
| 18 | open savings published catalogue from rates | 36 | -6706 | 23/36 | 97 | 773 |  |
| 19 | back from savings catalogue | 34 | -6 | 23/32 | 101 | 791 |  |
| 20 | switch to term deposits and see a priced offer | 3315 | +18 | 49/80 | 81 | 836 |  |
| 21 | open td published catalogue from rates | 34 | -10 | 20/33 | 93 | 818 |  |
| 22 | back from td catalogue | 35 | -5 | 24/30 | 81 | 852 |  |
| 23 | switch to home loans | 37 | -24 | 14/23 | 69 | 877 |  |
| 24 | open filters | 38 | -30 | 18/23 | 150 | 849 |  |
| 25 | close filters | 38 | -28 | 8/10 | 85 | 855 |  |
| 26 | open market from rates changes | 45 | -14 | 35/57 | 69 | 865 |  |
| 27 | return to rates after changes | 43 | +4 | 14/20 | 133 | 828 |  |
| 28 | open market | 42 | -6 | 19/33 | 85 | 832 |  |
| 29 | open bank behaviour | 44 | -15 | 23/37 | 113 | 840 |  |
| 30 | compare responses to cuts | 38 | -20 | 8/13 | 48 | 836 |  |
| 31 | return from bank behaviour | 42 | -5 | 18/30 | 85 | 838 |  |
| 32 | open bank response fact sheet | 2375 | +2259 | 30/52 | 81 | 838 |  |
| 33 | verify and dismiss native bank response share | 16 | -1 | 13/23 | 77 | 839 |  |
| 34 | return from bank response fact sheet | 38 | -2 | 15/23 | 61 | 841 |  |
| 35 | open rba | 2592 | -2 | 86/111 | 57 | 854 |  |
| 36 | scroll rba | 725 | 0 | 31/56 | 65 | 848 |  |
| 37 | back from rba | 44 | -3 | 10/20 | 89 | 851 |  |
| 38 | collapse market movers before sharing | 52 | -13 | 9/13 | 53 | 847 |  |
| 39 | open customer benefit ranks | 41 | -31 | 6/15 | 48 | 850 |  |
| 40 | collapse customer benefit before sharing | 32 | -17 | 7/13 | 48 | 848 |  |
| 41 | verify and dismiss native Market changes share | 14 | -2 | 26/56 | 69 | 851 |  |
| 42 | scroll market | 756 | -23 | 28/46 | 73 | 849 |  |
| 43 | open saved | 37 | -4 | 21/31 | 65 | 851 |  |
| 44 | open saved bonus planner | 40 | -7 | 9/14 | 69 | 850 |  |
| 45 | inspect savings switch costs | 37 | -16 | 8/14 | 53 | 851 |  |
| 46 | collapse savings switch costs | 40 | -3 | 10/13 | 65 | 851 |  |
| 47 | return to rates | 37 | -15 | 15/17 | 93 | 867 |  |
| 48 | verify Income Plus rate history | 2784 | -37 | 21/31 | 350 | 480 | 1 errors |
| 49 | start category switch | 19 | -104 | 70/109 | 77 | 453 | boot js-start 1491365, layout-mounted 1491976, hydrated 1492326, splash-hide 1492326, cache-read 1494960, core-ready 1494981, manifest 1498950, resolved 1498967, rows-prepared 1504222, search-index-idle 1504222, detail-filters-idle 1504222, leading-requested 1504222, last-intent 1504222, last-pricing 1505417, leading-scoped 1507160, leading-page 1507160, pricing-ready 1508571, last-rows 1508571, rates-ready 1509112, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2290, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 306, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 97 |
| 50 | open term deposits | 6868 | +2602 | 184/272 | 73 | 504 |  |
| 51 | verify term deposit rates | 746 | -101 | 30/47 | 77 | 500 |  |
| 52 | inspect term deposit quote | 35 | -17 | 20/27 | 89 | 512 |  |
| 53 | return from term deposit quote | 40 | -2 | 15/22 | 65 | 518 |  |
| 54 | restore home loans | 43 | -23055 | 19/27 | 65 | 561 |  |
| 55 | start search from rates | 14 | -4 | 16/23 | 65 | 589 |  |
| 56 | open savings search | 2999 | -3509 | 79/129 | 73 | 584 |  |
| 57 | inspect savings quote | 37 | -13 | 21/32 | 69 | 552 |  |
| 58 | return from savings quote | 37 | -12 | 13/23 | 81 | 648 |  |
| 59 | search Macquarie | 128 | +90 | 138/202 | 105 | 459 |  |
| 60 | verify Macquarie result | 75 | -4488 | 266/405 | 73 | 503 | UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []; 2 errors |
| 61 | start filter rollback | 55 | +38 | 370/594 | 73 | 521 |  |
| 62 | open mortgage filter draft | 22342 | -14 | 48/65 | 93 | 651 | no settle; 1 UI dump failures; 29 errors |
| 63 | open mortgage filter draft again | 14184 | -6546 | 6/6 | 36 | 641 |  |
| 64 | select fixed in draft | 38 |  | 11/12 | 97 | 646 |  |
| 65 | discard unsaved filter draft | 38 |  | 7/9 | 150 | 654 |  |
| 66 | verify fixed was not applied | 39 |  | 17/21 | 150 | 661 |  |
| 67 | close verified filter draft | 37 |  | 7/11 | 150 | 643 |  |
| 68 | start save from rates | 18 | -1 |  |  | 650 |  |
| 69 | open unsaved rate | 44 | -17 | 16/30 | 69 | 668 |  |
| 70 | save a rate | 39 | -23 | 18/21 | 250 | 660 |  |
| 71 | keep alerts off | 35 | -14 | 4/5 | 113 | 659 |  |
| 72 | leave saved product | 37 | -4 | 17/22 | 65 | 675 |  |
| 73 | restart with a saved rate | 9617 | -674 | 125/192 | 77 | 330 | 1 errors; start 2162ms |
| 74 | verify saved rate after restart | 43 | -4459 | 30/48 | 97 | 317 |  |
| 75 | dismiss update before saved product | 13 | -4 |  |  | 315 |  |
| 76 | open product from saved rates | 33 | -10 | 17/28 | 77 | 645 |  |
| 77 | remove saved rate | 41 | -9 | 8/13 | 57 | 648 |  |
| 78 | leave removed product | 38 | -6 | 13/20 | 85 | 648 |  |
| 79 | follow browse rates recovery | 3851 | -19542 | 90/159 | 73 | 672 |  |
| 80 | start compare from rates | 15 | -7016 | 15/30 | 57 | 695 | boot js-start 1758235, layout-mounted 1758724, hydrated 1758940, splash-hide 1758940, cache-read 1763450, core-ready 1763512, market-core 1763744, manifest 1765441, resolved 1765497, post-refresh-wait 1766550, rows-prepared 1822849, search-index-idle 1822849, detail-filters-idle 1822849, leading-requested 1822849, last-intent 1822849, last-pricing 1823723, leading-scoped 1827416, leading-page 1827416, pricing-ready 1830162, last-rows 1830162, rates-ready 1831750, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5652, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1084, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 354 |
| 81 | enter selection mode | 37 | -8 | 10/18 | 42 | 696 |  |
| 82 | select first comparison rate | 34 | -7 | 10/18 | 61 | 700 |  |
| 83 | select second comparison rate | 39 | -22 | 10/15 | 53 | 706 |  |
| 84 | open two-rate comparison | 40 | -4 | 21/32 | 105 | 718 |  |
| 85 | return from two-rate comparison | 40 | 0 | 21/30 | 77 | 721 |  |
| 86 | open savings profile | 19 | -3 | 15/27 | 53 | 642 |  |
| 87 | open savings features | 6658 | -2202 | 21/22 | 150 | 720 |  |
| 88 | require Card access | 38 | -16 | 12/15 | 65 | 735 |  |
| 89 | require PayID | 6598 | -2418 | 7/12 | 113 | 609 |  |
| 90 | require Unlimited transactions | 6603 | -2310 | 13/16 | 97 | 602 |  |
| 91 | require Bill payment | 8821 | -52 | 11/15 | 89 | 711 |  |
| 92 | save four savings features | 6581 | -2369 | 13/15 | 117 | 735 |  |
| 93 | open savings rate kinds | 37 | -3 | 19/22 | 150 | 714 |  |
| 94 | choose ongoing savings | 37 | -5 | 18/21 | 129 | 730 |  |
| 95 | reconcile saved savings matches | 22304 | +15613 | 50/79 | 65 | 722 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 96 | restore audit profile | 14 | -1 | 15/28 | 61 | 728 |  |
| 97 | clear audit requirements | 38 | -7 | 31/62 | 65 | 729 |  |
| 98 | leave savings profile | 11040 | -103 | 15/24 | 77 | 739 |  |
| 99 | restore home loans rates | 64 | -3724 | 85/123 | 73 | 757 |  |
| 100 | cold start | 4686 | -399 | 30/45 | 200 | 334 | 1 errors; start 1640ms |
| 101 | /browse | 27 | -3297 | 16/24 | 101 | 663 | boot js-start 2063874, layout-mounted 2064035, hydrated 2064138, splash-hide 2064138, cache-read 2066203, core-ready 2066217, market-core 2066264, manifest 2067621, resolved 2067649, post-refresh-wait 2068468, rows-prepared 2079292, search-index-idle 2079292, detail-filters-idle 2079292, leading-requested 2079292, last-intent 2079292, last-pricing 2079842, leading-scoped 2080836, leading-page 2080836, pricing-ready 2081912, last-rows 2081912, rates-ready 2082214, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1648, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 164, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 52 |
| 102 | /watchlist | 24 | +6 | 9/17 | 77 | 666 |  |
| 103 | /market | 15 | -3 | 12/17 | 69 | 669 |  |
| 104 | /tools | 117 | +100 | 19/26 | 300 | 260 | 1 errors |
| 105 | /trends | 12 | -4 | 17/30 | 129 | 238 |  |
| 106 | /search | 21 | +4 | 36/48 | 150 | 563 | boot js-start 2108895, layout-mounted 2109032, hydrated 2109548, splash-hide 2109548, cache-read 2110923, core-ready 2110947, rows-prepared 2111183, search-index-idle 2111183, detail-filters-idle 2111183, last-intent 2111183, manifest 2114303, resolved 2114341, post-refresh-wait 2114721, leading-requested 2134331, last-pricing 2134529, leading-scoped 2135606, leading-page 2135606, pricing-ready 2136218, last-rows 2136218, rates-ready 2136382, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1251, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 71, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 24 |
| 107 | /banks | 17 | -12 | 23/37 | 85 | 588 |  |
| 108 | /bank-behaviour | 14 | -2 | 24/32 | 93 | 594 |  |
| 109 | /bank-rates | 21816 | +19601 | 16/29 | 65 | 603 | no settle |
| 110 | /categories | 32 | -4436 | 29/41 | 97 | 701 |  |
| 111 | /catalogue | 8748 | +8733 | 25/42 | 85 | 649 |  |
| 112 | /compare | 14 | -2 | 14/17 | 105 | 528 |  |
| 113 | /matches | 13 | -2349 | 32/49 | 81 | 530 |  |
| 114 | /calculator | 110 | +89 | 20/28 | 150 | 283 | 1 errors |
| 115 | /projections | 7198 | +7181 | 18/26 | 350 | 243 | 2 errors |
| 116 | /profile | 12 | -3 | 10/25 | 48 | 251 |  |
| 117 | /research | 4405 | +4389 | 19/31 | 65 | 332 |  |
| 118 | /rba | 12 | -4 | 12/22 | 81 | 337 |  |
| 119 | /rba-response | 14 | -1 | 18/31 | 65 | 344 |  |
| 120 | /settings | 13 | -3 | 14/25 | 53 | 355 |  |
| 121 | /about | 13 | -2 | 12/26 | 69 | 351 |  |
| 122 | /terms | 13 | -3 | 12/25 | 57 | 352 |  |
| 123 | /privacy | 14 | -3 |  |  | 352 |  |
| 124 | /third-party-notices | 13 | -3 | 12/25 | 57 | 355 |  |
| 125 | /node | 22302 | +22285 | 28/41 | 93 | 529 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 126 | /passthrough | 15 | -2 | 32/48 | 93 | 528 |  |
| 127 | /calculation-receipt | 14 | -3 | 12/23 | 77 | 533 |  |
| 128 | /rate-receipt | 16 | +1 | 7/10 | 81 | 536 |  |
| 129 | warm resume | 828 | -8 | 4/4 | 97 | 477 | start 147ms |
| 130 | cold relaunch | 4293 | -2756 | 30/51 | 101 | 335 | 1 errors; start 1385ms |
| 131 | about | 14 | -2245 | 11/23 | 65 | 334 |  |
| 132 | audit screen | 34 | -17 | 100/229 | 57 | 336 |  |
| 133 | audit 0 min | 0 | 0 | 24/28 | 93 | 744 |  |
| 134 | audit 2 min | 0 |  | 928/1096 | 101 | 821 | 80 errors |
| 135 | audit 3 min | 0 | 0 | 392/462 | 97 | 1064 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 138/153 | 93 | 1019 | 80 errors |
| 137 | audit 6 min | 0 | 0 | 315/361 | 105 | 1038 | 80 errors |
| 138 | audit 7 min | 0 | 0 | 582/715 | 97 | 1091 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 333/414 | 85 | 1208 | 57 errors |
| 140 | audit 9 min | 0 |  | 509/612 | 101 | 1164 | 80 errors |
| 141 | audit 11 min | 0 | 0 | 376/439 | 101 | 1136 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 144/160 | 85 | 1195 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 539/638 | 101 | 1197 | 80 errors |
| 144 | audit 14 min | 0 |  | 393/475 | 101 | 1307 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 341/419 | 93 | 1265 | 76 errors |
| 146 | audit 17 min | 0 | 0 | 615/721 | 105 | 1248 | 80 errors |
| 147 | audit 18 min | 0 |  | 333/403 | 97 | 1293 | 80 errors |
| 148 | audit 20 min | 0 |  | 125/156 | 48 | 1303 |  |
| 149 | audit 21 min | 0 |  | 73/121 | 65 | 1406 |  |
| 150 | audit finished | 0 | 0 | 30/58 | 65 | 1396 |  |
| 151 | audit result 1 | 0 | 0 | 74/142 | 65 | 1399 |  |
| 152 | audit result 2 | 0 | 0 | 13/26 | 53 | 1397 |  |
| 153 | audit result 3 | 0 | 0 | 28/56 | 61 | 1398 |  |
| 154 | audit result 4 | 0 | 0 | 26/59 | 69 | 1396 |  |
| 155 | audit result 5 | 0 | 0 | 28/55 | 61 | 1396 |  |
| 156 | audit result 6 | 0 | 0 | 28/56 | 61 | 1398 |  |
| 157 | audit result 7 | 0 | 0 | 13/28 | 61 | 1396 |  |
| 158 | audit result 8 | 0 | 0 | 12/26 | 53 | 1396 |  |
| 159 | audit result 9 | 0 | 0 | 13/27 | 53 | 1399 |  |
| 160 | audit result 10 | 0 | 0 | 12/28 | 61 | 1397 |  |
| 161 | audit result 11 | 0 | 0 | 13/28 | 73 | 1399 |  |
| 162 | audit result 12 | 0 | 0 | 11/27 | 57 | 1400 |  |
| 163 | about for debug log | 14 | -21430 | 26/53 | 61 | 1410 |  |
| 164 | debug log screen | 16 | -3 | 97/226 | 53 | 1412 |  |
| 165 | debug log uploaded | 0 | 0 | 24/30 | 93 | 1457 |  |

## Fatal lines
```
62 E/unknown:MountItemDispatcher(23630): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 21:52:17.747 E/australianrates(17895): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 22:00:15.748 E/australianrates(23630): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 22:02:05.066 E/FrameTracker(23630): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-25 22:02:07.011 E/FrameTracker(23630): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 62 open mortgage filter draft
```
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	... 19 more
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at B3.h.doFrame(SourceFile:1)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.os.Looper.loop(Looper.java:294)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 22:02:42.484 E/unknown:MountItemDispatcher(23630): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 73 restart with a saved rate
```
12-25 22:04:42.657 E/australianrates(26748): Not starting debugger since process cannot load the jdwp agent.
```

### 100 cold start
```
12-25 22:09:48.823 E/australianrates(30551): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-25 22:10:34.088 E/australianrates(31314): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-25 22:12:42.889 E/australianrates(  673): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-25 22:13:00.011 E/australianrates( 1233): Not starting debugger since process cannot load the jdwp agent.
12-25 22:13:01.271 E/unknown:StateWrapperImpl( 1233): Race between StateWrapperImpl destruction and updateState
```

### 130 cold relaunch
```
12-25 22:16:17.241 E/australianrates( 4261): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 2 min
```
12-25 22:17:31.616 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10735.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":196.1,"liveStage:revision:verified:ms":69.7,"liveStage:Core asset:downloaded:ms":195.3,"liveStage:Core asset:hash-verified:ms":17.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":301.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":194,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":554,"liveStage:Details asset:downloaded:ms":1874.2,"liveStage:Details asset:hash-verified:ms":46.8,"liveStage:Details asset:native-inflated-and-te…
12-25 22:17:31.617 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:17:31.617 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:17:31.617 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:17:31.617 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:17:31.617 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:17:31.617 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:17:31.617 E/unknown:ReactNative( 4261): _next@1:598318
```

### 135 audit 3 min
```
12-25 22:19:42.369 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"journey-rates-td-warm","label":"Rates: Term deposits (warm)","kind":"journey","status":"fail","durationMs":2861.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1498,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-td","journeyLabel":"Rates: Term deposits","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1498,"firstReadyFrameObserved":true,"firstReadyFrameMs":1020.7965679997578,"backgroundSettleMs":843.6,"destinationReadinessMs":1020.8,"backgroundTasks":"Product details, Search index availability","backMs":349.8,"firstBackMs":253.6,"firstBackDes…
12-25 22:19:42.374 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:19:42.374 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:19:42.374 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:19:42.374 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:19:42.374 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:19:42.374 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:19:42.374 E/unknown:ReactNative( 4261): _next@1:598318
```

### 136 audit 4 min
```
12-25 22:21:00.571 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":8338.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-18","actionMs":0.2,"preActionWaitMs":660.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtr…
12-25 22:21:00.572 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:21:00.572 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:21:00.572 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:21:00.572 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:21:00.572 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:21:00.572 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:21:00.572 E/unknown:ReactNative( 4261): _next@1:598318
```

### 137 audit 6 min
```
12-25 22:21:50.369 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10024.6,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":655.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-25 22:21:50.370 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:21:50.370 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:21:50.370 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:21:50.370 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:21:50.370 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:21:50.370 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:21:50.370 E/unknown:ReactNative( 4261): _next@1:598318
```

### 138 audit 7 min
```
12-25 22:23:06.194 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":10015.4,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":120,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":940.5,"firstReadyFrameObserved":false,"readinessMs":8949.9,"backgroundSettleMs":0,"backgrou…
12-25 22:23:06.195 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:23:06.195 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:23:06.195 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:23:06.195 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:23:06.195 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:23:06.195 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:23:06.195 E/unknown:ReactNative( 4261): _next@1:598318
```

### 139 audit 8 min
```
12-25 22:24:17.608 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1041.4,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":351.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":32.3,"forwardWorkMs":32.3,"navigationCommitMs":0,"firstReadyFrameMs":32.2,"firstReadyF…
12-25 22:24:17.609 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:24:17.609 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:24:17.609 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:24:17.609 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:24:17.609 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:24:17.609 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:24:17.609 E/unknown:ReactNative( 4261): _next@1:598318
```

### 140 audit 9 min
```
12-25 22:25:23.176 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":7884.7,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":196.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimum…
12-25 22:25:23.180 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:25:23.180 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:25:23.180 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:25:23.180 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:25:23.180 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:25:23.180 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:25:23.180 E/unknown:ReactNative( 4261): _next@1:598318
```

### 141 audit 11 min
```
12-25 22:26:55.235 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-first-pass.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (first-pass)","kind":"journey","status":"fail","durationMs":10068.7,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":30.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":659.6,"firstReadyFrameObserved":false,"readinessMs":9370.1,"…
12-25 22:26:55.236 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:26:55.236 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:26:55.236 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:26:55.236 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:26:55.236 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:26:55.236 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:26:55.236 E/unknown:ReactNative( 4261): _next@1:598318
```

### 142 audit 12 min
```
12-25 22:28:07.448 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10023.4,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":665.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-25 22:28:07.450 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:28:07.450 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:28:07.450 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:28:07.450 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:28:07.450 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:28:07.450 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:28:07.450 E/unknown:ReactNative( 4261): _next@1:598318
```

### 143 audit 13 min
```
12-25 22:29:07.558 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10045.4,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":663.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-25 22:29:07.559 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:29:07.559 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:29:07.559 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:29:07.559 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:29:07.559 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:29:07.559 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:29:07.559 E/unknown:ReactNative( 4261): _next@1:598318
```

### 144 audit 14 min
```
12-25 22:30:56.291 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.route.lender.product.open","label":"route.lender: product.open (repeat)","kind":"journey","status":"fail","durationMs":1494.2,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/gmcu%7CHome_Loan_Essential_OO%7CRESIDENTIAL_MORTGAGES%7CEssential%20Home%20Loan","expectedPath":"/product/gmcu%7CHome_Loan_Essential_OO%7CRESIDENTIAL_MORTGAGES%7CEssential%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":438.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"for…
12-25 22:30:56.292 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:30:56.292 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:30:56.292 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:30:56.292 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:30:56.292 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:30:56.292 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:30:56.292 E/unknown:ReactNative( 4261): _next@1:598318
```

### 145 audit 15 min
```
12-25 22:31:44.224 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1265.8,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":373.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":75.1,"forwardWorkMs":75.1,"navigationCommitMs":0,"firstReadyFrameMs":75,"firstReadyFrameObserved":…
12-25 22:31:44.226 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:31:44.226 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:31:44.226 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:31:44.226 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:31:44.226 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:31:44.226 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:31:44.226 E/unknown:ReactNative( 4261): _next@1:598318
```

### 146 audit 17 min
```
12-25 22:32:41.825 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1351.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/gmcu%7CHome_Loan_Essential_OO%7CRESIDENTIAL_MORTGAGES%7CEssential%20Home%20Loan","expectedPath":"/product/gmcu%7CHome_Loan_Essential_OO%7CRESIDENTIAL_MORTGAGES%7CEssential%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedPath\":\"/product/gmc…
12-25 22:32:41.826 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:32:41.826 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:32:41.826 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:32:41.826 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:32:41.826 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:32:41.826 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:32:41.826 E/unknown:ReactNative( 4261): _next@1:598318
```

### 147 audit 18 min
```
12-25 22:34:31.143 E/ReactNativeJS( 4261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3jwjcy-d50ca82d9466e232","check":{"id":"deep-repeat.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (repeat)","kind":"journey","status":"fail","durationMs":3441.7,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":104,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1088.9,"forwardWorkMs":1088.9,"navigationCommitMs":1088.6,"firstReadyFrameMs":0.3,"firstRe…
12-25 22:34:31.145 E/unknown:ReactNative( 4261): ?anon_0_@1:3965723
12-25 22:34:31.145 E/unknown:ReactNative( 4261): ?anon_0_@1:3971528
12-25 22:34:31.145 E/unknown:ReactNative( 4261): SyntheticError@1:166315
12-25 22:34:31.145 E/unknown:ReactNative( 4261): Wrapper@1:166830
12-25 22:34:31.145 E/unknown:ReactNative( 4261): _callSuper@1:151694
12-25 22:34:31.145 E/unknown:ReactNative( 4261): _construct@1:167178
12-25 22:34:31.145 E/unknown:ReactNative( 4261): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 5 / 87 | 5 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4088, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify Macquarie result: No visible product rows, UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []
- clear query and restore results: Checkpoint missing
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

