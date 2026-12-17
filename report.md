# App explorer: 1.0.575 (631)

**Real-use session ATTENTION vs 1.0.570: 0 broken, 11 friction, 17 slower**

- Friction: 15.7 s loading capture window · loading samples at least 10.3 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "leave removed product"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 9.0 s after "require Unlimited transactions"
- Friction: No reaction for at least 9.1 s after "require Bill payment"
- Friction: No reaction for at least 9.0 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 60% to 77% on "scroll past attributes to history"
- Slower: Dropped frames 56% to 81% on "open savings published catalogue from rates"
- Slower: "switch to term deposits and see a priced offer" content 3.1 s to 4.7 s
- Slower: Dropped frames 63% to 82% on "return to rates after changes"
- Slower: Dropped frames 55% to 70% on "return from bank behaviour"
- Slower: Dropped frames 60% to 78% on "open bank response fact sheet"
- Slower: Dropped frames 50% to 68% on "verify and dismiss native bank response share"
- Slower: Dropped frames 68% to 83% on "start category switch"
- Slower: Dropped frames 62% to 79% on "inspect term deposit quote"
- Slower: Dropped frames 54% to 80% on "return from term deposit quote"
- Slower: Dropped frames 60% to 84% on "open savings search"
- Slower: Dropped frames 52% to 67% on "inspect savings quote"
- Slower: Dropped frames 76% to 100% on "save a rate"
- Slower: Dropped frames 60% to 82% on "leave removed product"
- Slower: Dropped frames 66% to 86% on "return from two-rate comparison"
- Slower: "reconcile saved savings matches" content 0.0 s to 2.3 s
- Slower: Dropped frames 48% to 65% on "leave savings profile"

**Initial Rates readiness:** 42.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 164 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.570
**Audit live: outcome failed | 934 s | audit log 901013 bytes (audit-log.txt) https://paste.c-net.org/9b07f54c-50aa-7685-b8d2-10ee215bb249 | debug log 6083522 bytes read from host https://paste.c-net.org/0fd961da-8f57-8162-e123-682871f2b209**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 19510 | +1352 | 211/284 | 93 | 543 | 1 errors; start 2677ms |
| 2 | open Rates from Market | 6293 | -132 | 61/82 | 81 | 538 |  |
| 3 | open product | 46 | +8 | 18/28 | 89 | 552 | boot js-start 796529, layout-mounted 797214, cache-read 797383, hydrated 797722, splash-hide 797722, manifest 798568, resolved 798855, core-fetched 806018, core-saved 806531, market-core 806720, details-start 806886, details-fetched 813701, suitability-built 815010, details-saved 815065, post-refresh-wait 817984, refresh-done 818632, rows-prepared 829623, search-index-idle 829623, detail-filters-idle 829623, leading-requested 829623, last-intent 829623, last-pricing 829843, leading-scoped 832386, leading-page 832386, pricing-ready 838605, last-rows 838605, rates-ready 838945, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 376, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8416, filter-runs 2, filter-rows 37739, filter-yields 27, filter-ms 153, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 48 |
| 4 | scroll product | 816 | +51 | 31/51 | 77 | 549 |  |
| 5 | scroll open fees and features | 750 | -57 | 34/54 | 77 | 550 |  |
| 6 | scroll open eligibility and constraints | 752 | -48 | 16/28 | 77 | 551 |  |
| 7 | scroll product sources | 788 | -4955 | 57/84 | 97 | 622 |  |
| 8 | scroll past attributes to history | 738 | +3 | 36/47 | 89 | 679 |  |
| 9 | back to rates | 43 | +6 | 14/20 | 81 | 667 |  |
| 10 | scroll rates 1 | 758 | +23 | 23/28 | 85 | 656 |  |
| 11 | scroll rates 2 | 755 | -58 | 36/46 | 97 | 667 |  |
| 12 | scroll rates back | 696 | -8 |  |  | 662 |  |
| 13 | restore rates list after scrolls | 20 | +6 | 18/27 | 69 | 688 |  |
| 14 | open lenders | 49 | +16 | 20/22 | 150 | 682 |  |
| 15 | scroll lenders | 890 | +32 | 17/20 | 125 | 678 |  |
| 16 | back from lenders | 42 | +11 | 5/7 | 150 | 682 |  |
| 17 | switch to savings and see a priced account | 55 | +14 | 35/51 | 93 | 700 |  |
| 18 | open savings published catalogue from rates | 62 | +30 | 25/31 | 101 | 698 |  |
| 19 | back from savings catalogue | 48 | +14 | 20/27 | 101 | 720 |  |
| 20 | switch to term deposits and see a priced offer | 61 | -3191 | 78/97 | 85 | 759 |  |
| 21 | open td published catalogue from rates | 50 | +14 | 26/35 | 101 | 745 |  |
| 22 | back from td catalogue | 45 | +7 | 22/28 | 105 | 781 |  |
| 23 | switch to home loans | 2385 | +81 | 6/8 | 133 | 840 |  |
| 24 | open filters | 50 | +19 | 23/25 | 150 | 828 |  |
| 25 | close filters | 49 | +15 | 7/8 | 150 | 827 |  |
| 26 | open market from rates changes | 64 | +32 | 32/50 | 81 | 839 |  |
| 27 | return to rates after changes | 45 | +13 | 23/28 | 121 | 850 |  |
| 28 | open market | 47 | +12 | 24/33 | 89 | 782 |  |
| 29 | open bank behaviour | 57 | +18 | 23/32 | 101 | 788 |  |
| 30 | compare responses to cuts | 48 | +13 | 8/12 | 65 | 783 |  |
| 31 | return from bank behaviour | 51 | +9 | 19/27 | 101 | 784 |  |
| 32 | open bank response fact sheet | 60 | +25 | 50/64 | 85 | 788 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 15/22 | 93 | 785 |  |
| 34 | return from bank response fact sheet | 46 | +10 | 12/22 | 73 | 788 |  |
| 35 | open rba | 2832 | -35 | 77/85 | 65 | 802 |  |
| 36 | scroll rba | 836 | -26 | 34/50 | 81 | 795 |  |
| 37 | back from rba | 45 | +8 | 12/20 | 73 | 797 |  |
| 38 | collapse market movers before sharing | 74 | +37 | 7/11 | 69 | 794 |  |
| 39 | open customer benefit ranks | 59 | +20 | 8/13 | 65 | 797 |  |
| 40 | collapse customer benefit before sharing | 49 | +10 | 9/12 | 89 | 794 |  |
| 41 | verify and dismiss native Market changes share | 20 | +7 | 30/48 | 77 | 799 |  |
| 42 | scroll market | 805 | +83 | 27/39 | 85 | 796 |  |
| 43 | open saved | 47 | +10 | 24/38 | 89 | 800 |  |
| 44 | open saved bonus planner | 82 | +31 | 10/12 | 57 | 797 |  |
| 45 | inspect savings switch costs | 124 | +82 | 8/12 | 89 | 798 |  |
| 46 | collapse savings switch costs | 112 | +72 | 10/11 | 97 | 798 |  |
| 47 | return to rates | 50 | +11 | 18/24 | 117 | 805 |  |
| 48 | verify Income Plus rate history | 110 | -2641 | 17/24 | 200 | 330 | 1 errors |
| 49 | start category switch | 88 | +68 | 101/121 | 97 | 392 |  |
| 50 | open term deposits | 6271 | +6183 | 153/199 | 89 | 475 | boot js-start 1287959, layout-mounted 1288508, hydrated 1289319, splash-hide 1289319, cache-read 1291298, core-ready 1291319, manifest 1295279, resolved 1295311, details-cache-read 1298676, suitability-built 1298677, post-refresh-wait 1298842, rows-prepared 1300246, search-index-idle 1300246, detail-filters-idle 1300246, leading-requested 1300246, last-intent 1300246, last-pricing 1301608, leading-scoped 1304802, leading-page 1304802, pricing-ready 1311041, last-rows 1311041, rates-ready 1318131, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 152, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6376, filter-yields 7, pricing-scope-ms 9399, filter-ms 4295, sort-runs 1, sort-rows 3203, sort-yields 10, sort-ms 432 |
| 51 | verify term deposit rates | 787 | -16 | 15/22 | 85 | 536 |  |
| 52 | inspect term deposit quote | 2382 | +98 | 19/24 | 113 | 540 |  |
| 53 | return from term deposit quote | 51 | +7 | 16/20 | 117 | 534 |  |
| 54 | restore home loans | 4074 | +1217 | 61/78 | 97 | 571 |  |
| 55 | start search from rates | 16 | 0 | 22/31 | 73 | 612 |  |
| 56 | open savings search | 51 | 0 | 46/55 | 93 | 626 |  |
| 57 | inspect savings quote | 55 | +12 | 20/30 | 81 | 615 |  |
| 58 | return from savings quote | 54 | +12 | 14/19 | 117 | 603 |  |
| 59 | search Macquarie | 124 | -32 | 79/90 | 150 | 617 |  |
| 60 | verify Macquarie result | 20 | -9 | 8/16 | 16 | 606 | 1 errors |
| 61 | clear query and restore results | 49 | +7 | 37/43 | 89 | 619 |  |
| 62 | return from savings search | 54 | 0 | 14/21 | 57 | 625 |  |
| 63 | start filter rollback | 18 | +2 | 20/29 | 89 | 637 | 29 errors |
| 64 | open mortgage filter draft | 59 | +20 | 21/25 | 150 | 631 |  |
| 65 | select fixed in draft | 42 | 0 | 13/13 | 89 | 630 |  |
| 66 | discard unsaved filter draft | 45 | +4 | 8/9 | 150 | 632 |  |
| 67 | verify fixed was not applied | 50 | +9 | 20/26 | 150 | 635 |  |
| 68 | close verified filter draft | 52 | +11 | 7/8 | 150 | 635 |  |
| 69 | start save from rates | 18 | -5839 | 1/1 | 27 | 632 |  |
| 70 | open unsaved rate | 56 | +13 | 18/26 | 101 | 648 |  |
| 71 | save a rate | 53 | +13 | 23/23 | 250 | 641 |  |
| 72 | keep alerts off | 50 | +5 | 5/6 | 150 | 641 |  |
| 73 | leave saved product | 57 | +13 | 14/22 | 81 | 647 |  |
| 74 | restart with a saved rate | 10836 | -1360 | 143/188 | 97 | 331 | 1 errors; start 3174ms |
| 75 | verify saved rate after restart | 50 | -4443 | 34/54 | 77 | 333 |  |
| 76 | dismiss update before saved product | 17 | -24 |  |  | 332 |  |
| 77 | open product from saved rates | 57 | +5 | 19/26 | 93 | 447 |  |
| 78 | remove saved rate | 48 | 0 | 11/14 | 81 | 509 |  |
| 79 | leave removed product | 6924 | +232 | 18/22 | 89 | 499 |  |
| 80 | follow browse rates recovery | 4943 | +418 | 86/116 | 89 | 518 |  |
| 81 | start compare from rates | 20 | +3 | 26/42 | 73 | 593 | boot js-start 1499455, layout-mounted 1500326, hydrated 1500438, splash-hide 1500438, cache-read 1506239, core-ready 1506274, market-core 1506418, manifest 1508102, resolved 1508336, post-refresh-wait 1509048, details-cache-read 1554276, suitability-built 1554277, rows-prepared 1573301, search-index-idle 1573301, detail-filters-idle 1573301, leading-requested 1573301, last-intent 1573301, last-pricing 1574551, leading-scoped 1577241, leading-page 1577241, pricing-ready 1583545, last-rows 1583545, rates-ready 1583914, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 394, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8472, filter-runs 2, filter-rows 37739, filter-yields 25, filter-ms 142, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 47 |
| 82 | enter selection mode | 40 | -8 | 13/16 | 77 | 602 |  |
| 83 | select first comparison rate | 2475 | +2432 | 10/13 | 77 | 600 |  |
| 84 | select second comparison rate | 43 | -8 | 8/14 | 57 | 607 |  |
| 85 | open two-rate comparison | 46 | -6 | 23/29 | 109 | 636 |  |
| 86 | return from two-rate comparison | 47 | -6 | 24/28 | 105 | 628 |  |
| 87 | open savings profile | 17 | +1 | 18/25 | 69 | 601 |  |
| 88 | open savings features | 77 | +36 | 17/19 | 200 | 595 |  |
| 89 | require Card access | 84 | +45 | 14/17 | 121 | 609 |  |
| 90 | require PayID | 6668 | +125 | 13/14 | 97 | 605 |  |
| 91 | require Unlimited transactions | 11246 | +237 | 10/13 | 97 | 667 |  |
| 92 | require Bill payment | 11334 | +361 | 12/14 | 77 | 673 |  |
| 93 | save four savings features | 11201 | +324 | 11/12 | 150 | 678 |  |
| 94 | open savings rate kinds | 49 | +6 | 20/23 | 150 | 673 |  |
| 95 | choose ongoing savings | 87 | +33 | 13/18 | 109 | 676 |  |
| 96 | reconcile saved savings matches | 16 | -10 | 51/71 | 81 | 689 |  |
| 97 | narrow saved accounts to an empty search | 6764 | +41 | 60/72 | 101 | 704 |  |
| 98 | reset empty savings view | 57 | +14 | 15/22 | 57 | 695 | 1 errors |
| 99 | open a priced matching account | 49 | +4 | 17/32 | 81 | 702 |  |
| 100 | restore audit profile | 16 | +1 | 13/24 | 73 | 702 |  |
| 101 | clear audit requirements | 42 | +3 | 36/54 | 77 | 703 |  |
| 102 | leave savings profile | 11159 | +287 | 15/23 | 69 | 709 |  |
| 103 | restore home loans rates | 96 | +61 | 106/141 | 85 | 722 |  |
| 104 | cold start | 4659 | +212 | 26/38 | 200 | 341 | 1 errors; start 1806ms |
| 105 | /browse | 20 | 0 | 19/28 | 97 | 487 | boot js-start 1816085, layout-mounted 1816278, hydrated 1816362, splash-hide 1816362, cache-read 1818667, core-ready 1818681, market-core 1818729, manifest 1820119, resolved 1820189, post-refresh-wait 1820913, rows-prepared 1831037, search-index-idle 1831037, detail-filters-idle 1831037, leading-requested 1831037, last-intent 1831037, last-pricing 1831453, leading-scoped 1832132, leading-page 1832132, pricing-ready 1832644, last-rows 1832644, rates-ready 1832908, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 958, filter-runs 2, filter-rows 37739, filter-yields 25, filter-ms 138, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 45 |
| 106 | /watchlist | 17 | +1 | 10/18 | 81 | 524 |  |
| 107 | /market | 2213 | -2164 | 21/32 | 65 | 567 |  |
| 108 | /tools | 2769 | -89 | 18/26 | 450 | 278 | 1 errors |
| 109 | /trends | 15 | 0 | 25/34 | 93 | 249 |  |
| 110 | /search | 27 | +6 | 33/44 | 150 | 430 | boot js-start 1862948, layout-mounted 1863153, hydrated 1863153, splash-hide 1863153, cache-read 1865417, core-ready 1865436, rows-prepared 1865672, search-index-idle 1865672, detail-filters-idle 1865672, last-intent 1865672, manifest 1868944, resolved 1868966, post-refresh-wait 1869409, leading-requested 1889550, last-pricing 1889692, leading-scoped 1890968, leading-page 1890968, pricing-ready 1891523, last-rows 1891523, rates-ready 1892067, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1138, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37739, filter-yields 12, filter-ms 392, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 35 |
| 111 | /banks | 19 | +4 | 27/36 | 150 | 470 |  |
| 112 | /bank-behaviour | 16 | +1 | 22/32 | 97 | 594 |  |
| 113 | /bank-rates | 35 | +19 | 16/29 | 85 | 599 |  |
| 114 | /categories | 20 | -1 | 36/52 | 85 | 604 |  |
| 115 | /catalogue | 16 | 0 | 28/46 | 101 | 597 |  |
| 116 | /compare | 2321 | +2300 | 11/15 | 105 | 606 |  |
| 117 | /matches | 18 | +5 | 31/50 | 89 | 610 |  |
| 118 | /calculator | 187 | -2339 | 21/27 | 200 | 268 | 1 errors |
| 119 | /projections | 8034 | +273 | 21/27 | 550 | 282 | 1 errors |
| 120 | /profile | 16 | +2 | 13/25 | 65 | 276 |  |
| 121 | /research | 2271 | +72 | 19/29 | 69 | 319 |  |
| 122 | /rba | 14 | -1 | 14/23 | 105 | 337 |  |
| 123 | /rba-response | 15 | -2 | 17/30 | 101 | 336 |  |
| 124 | /settings | 17 | +2 | 15/27 | 77 | 346 |  |
| 125 | /about | 18 | +3 | 13/24 | 65 | 341 |  |
| 126 | /terms | 18 | +3 | 16/24 | 73 | 343 |  |
| 127 | /privacy | 18 | +3 |  |  | 342 |  |
| 128 | /third-party-notices | 16 | +3 | 12/23 | 57 | 346 |  |
| 129 | /node | 2275 | -2112 | 24/39 | 150 | 448 | boot js-start 1988686, layout-mounted 1988892, hydrated 1988928, splash-hide 1988928, cache-read 1991874, core-ready 1991904, manifest 1994528, resolved 1994563, post-refresh-wait 1995725, rows-prepared 2116177, search-index-idle 2116177, detail-filters-idle 2116177, leading-requested 2116177, last-intent 2116177, pricing-ready 2117002, last-catalogue 2117002, details-cache-read 2122404, suitability-built 2122405, rates-ready 2122525, pricing-starts 1 |
| 130 | /passthrough | 23 | +1 |  |  | 494 |  |
| 131 | /calculation-receipt | 19 | +5 | 14/23 | 81 | 488 |  |
| 132 | /rate-receipt | 17 | +2 | 6/10 | 77 | 494 |  |
| 133 | warm resume | 326 | -894 | 7/9 | 250 | 491 |  |
| 134 | cold relaunch | 4731 | +253 | 29/43 | 250 | 333 | 1 errors; start 1747ms |
| 135 | about | 18 | +1 | 9/22 | 65 | 335 |  |
| 136 | audit screen | 39 | -1 | 104/212 | 69 | 328 |  |
| 137 | audit 0 min | 0 | 0 | 28/31 | 65 | 782 |  |
| 138 | audit 2 min | 0 | 0 | 1391/1573 | 117 | 1037 | 80 errors |
| 139 | audit 4 min | 0 |  | 927/1052 | 117 | 1251 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 746/870 | 109 | 1337 | 80 errors |
| 141 | audit 7 min | 0 | 0 | 708/783 | 125 | 1257 | 80 errors |
| 142 | audit 8 min | 0 |  | 931/1035 | 113 | 1431 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 159/179 | 101 | 1463 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 787/921 | 105 | 1469 | 80 errors |
| 145 | audit 12 min | 0 |  | 543/602 | 121 | 1495 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 264/315 | 46 | 1545 | 38 errors |
| 147 | audit 15 min | 0 |  | 43/47 | 85 | 1396 |  |
| 148 | audit 16 min | 0 |  | 120/192 | 73 | 1489 |  |
| 149 | audit finished | 0 | 0 |  |  | 1476 |  |
| 150 | audit result 1 | 0 | 0 | 101/188 | 65 | 1487 |  |
| 151 | audit result 2 | 0 | 0 | 29/54 | 65 | 1479 |  |
| 152 | audit result 3 | 0 | 0 | 14/27 | 65 | 1478 |  |
| 153 | audit result 4 | 0 | 0 | 34/56 | 69 | 1481 |  |
| 154 | audit result 5 | 0 | 0 | 36/52 | 73 | 1479 |  |
| 155 | audit result 6 | 0 | 0 | 32/53 | 65 | 1479 |  |
| 156 | audit result 7 | 0 | 0 | 12/26 | 73 | 1482 |  |
| 157 | audit result 8 | 0 | 0 | 13/28 | 53 | 1480 |  |
| 158 | audit result 9 | 0 | 0 | 13/25 | 77 | 1480 |  |
| 159 | audit result 10 | 0 | 0 | 15/26 | 73 | 1484 |  |
| 160 | audit result 11 | 0 | 0 | 16/27 | 81 | 1482 |  |
| 161 | audit result 12 | 0 | 0 | 16/27 | 65 | 1482 |  |
| 162 | about for debug log | 17 | +3 | 30/53 | 73 | 1504 |  |
| 163 | debug log screen | 23 | +8 | 110/214 | 65 | 1502 |  |
| 164 | debug log uploaded | 0 | 0 | 23/30 | 113 | 1557 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21469): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8570 for commandId: blur
```

## Errors

### 1 open app
```
12-17 12:51:29.259 E/australianrates(15514): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 12:59:39.837 E/australianrates(21469): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 13:01:38.244 E/FrameTracker(21469): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	... 19 more
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at B3.h.doFrame(SourceFile:1)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.os.Looper.loop(Looper.java:294)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 13:01:58.832 E/unknown:MountItemDispatcher(21469): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 13:03:11.431 E/australianrates(24245): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-17 13:07:25.559 E/FrameTracker(24245): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 13:08:29.228 E/australianrates(28267): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 13:09:16.185 E/australianrates(28890): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 13:11:06.184 E/australianrates(30312): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 13:11:21.983 E/australianrates(30572): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-17 13:14:28.589 E/australianrates(  690): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 13:15:47.469 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12428,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":348.9,"liveStage:revision:verified:ms":50.1,"liveStage:Core asset:downloaded:ms":290.6,"liveStage:Core asset:hash-verified:ms":8.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":328,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":193.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":812.4,"liveStage:Details asset:downloaded:ms":1903.6,"liveStage:Details asset:hash-verified:ms":62.9,"liveStage:Details asset:native-inflated-and-t…
12-17 13:15:47.471 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:15:47.471 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:15:47.471 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:15:47.471 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:15:47.471 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:15:47.471 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:15:47.471 E/unknown:ReactNative(  690): _next@1:598190
```

### 139 audit 4 min
```
12-17 13:18:22.008 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10019.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":1061,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":374.5,"firstReadyFrameObserved":false,"readinessMs":8562.6,"background…
12-17 13:18:22.017 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:18:22.017 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:18:22.017 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:18:22.017 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:18:22.017 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:18:22.017 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:18:22.017 E/unknown:ReactNative(  690): _next@1:598190
```

### 140 audit 5 min
```
12-17 13:20:01.422 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1466.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BankVic%7CI3_TermDeposit_12mthIncome%7CTERM_DEPOSITS%7C12%20Month%20Regular%20Income","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"rende…
12-17 13:20:01.423 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:20:01.423 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:20:01.423 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:20:01.423 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:20:01.423 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:20:01.423 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:20:01.423 E/unknown:ReactNative(  690): _next@1:598190
```

### 141 audit 7 min
```
12-17 13:21:32.355 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":3556.1,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":174.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2679.2,"forwardWorkMs":2679.2,"navigationCommitMs":2423.1,"firstReadyFrameMs":2…
12-17 13:21:32.356 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:21:32.356 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:21:32.356 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:21:32.356 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:21:32.356 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:21:32.356 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:21:32.356 E/unknown:ReactNative(  690): _next@1:598190
```

### 142 audit 8 min
```
12-17 13:22:49.760 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":6719.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":547.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":5507.4,"forwardWorkMs":5507.4,"navigationCommitMs":593,"firstReadyFrameMs":4914.4,"firstRea…
12-17 13:22:49.761 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:22:49.761 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:22:49.761 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:22:49.761 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:22:49.761 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:22:49.761 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:22:49.761 E/unknown:ReactNative(  690): _next@1:598190
```

### 143 audit 9 min
```
12-17 13:24:24.587 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":2472.3,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Defence%20Bank%7C845%7CRESIDENTIAL_MORTGAGES%7CPremier%20Investor%20Low%20Rate","expectedPath":"/product/Defence%20Bank%7C845%7CRESIDENTIAL_MORTGAGES%7CPremier%20Investor%20Low%20Rate","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":1075.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":…
12-17 13:24:24.595 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:24:24.595 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:24:24.595 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:24:24.595 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:24:24.595 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:24:24.595 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:24:24.595 E/unknown:ReactNative(  690): _next@1:598190
```

### 144 audit 10 min
```
12-17 13:24:54.171 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1516.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BankVic%7CI3_TermDeposit_12mthIncome%7CTERM_DEPOSITS%7C12%20Month%20Regular%20Income","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionB…
12-17 13:24:54.173 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:24:54.173 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:24:54.173 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:24:54.173 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:24:54.173 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:24:54.173 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:24:54.173 E/unknown:ReactNative(  690): _next@1:598190
```

### 145 audit 12 min
```
12-17 13:26:28.755 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"deep-repeat.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (repeat)","kind":"journey","status":"fail","durationMs":3710.3,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":191.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2789.8,"forwardWorkMs":2789.8,"navigationCommitMs":2545.8,"firstReadyFrameMs":244.1,"firstR…
12-17 13:26:28.756 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:26:28.756 E/unknown:ReactNative(  690): ?anon_0_@1:3961298
12-17 13:26:28.756 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:26:28.756 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:26:28.756 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:26:28.756 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:26:28.756 E/unknown:ReactNative(  690): _next@1:598190
```

### 146 audit 13 min
```
12-17 13:27:29.184 E/ReactNativeJS(  690): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrl10cf-8b4a0fa2290fc609","check":{"id":"external-link-330","kind":"network","status":"fail","durationMs":0.44658099999651313,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.communityfirst.com.au","destinationPath":"/applying-for-a-loan"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-17 13:27:29.185 E/unknown:ReactNative(  690): ?anon_0_@1:3955493
12-17 13:27:29.185 E/unknown:ReactNative(  690): ?anon_0_@1:3964915
12-17 13:27:29.185 E/unknown:ReactNative(  690): SyntheticError@1:166187
12-17 13:27:29.185 E/unknown:ReactNative(  690): Wrapper@1:166702
12-17 13:27:29.185 E/unknown:ReactNative(  690): _callSuper@1:151566
12-17 13:27:29.185 E/unknown:ReactNative(  690): _construct@1:167050
12-17 13:27:29.185 E/unknown:ReactNative(  690): _next@1:598190
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 9 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 6 / 85 | 6 / 634 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 345, bank response unavailable 2
CDR values within rate type and published term: value present 5069, retail scope differs 9, retail scope unverified 15, source payment conflict 27, retail payment corroborated 24, source payment unverified 439, unmatched scope 5, value absent 9
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

