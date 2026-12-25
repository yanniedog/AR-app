# App explorer: 1.0.600 (656)

**Real-use session FAIL vs 1.0.594: 1 broken, 7 friction, 33 slower**

- Broken: 15.7 s loading capture window · loading samples at least 13.7 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.8 s after "leave savings profile"
- Slower: Dropped frames 43% to 68% on "open product"
- Slower: Dropped frames 38% to 65% on "scroll product sources"
- Slower: "scroll product sources" content 3.1 s to 4.7 s
- Slower: Dropped frames 43% to 60% on "scroll past attributes to history"
- Slower: Dropped frames 53% to 74% on "back to rates"
- Slower: Dropped frames 53% to 75% on "scroll rates 1"
- Slower: Dropped frames 52% to 71% on "scroll rates 2"
- Slower: Dropped frames 47% to 70% on "open savings published catalogue from rates"
- Slower: Dropped frames 54% to 70% on "back from savings catalogue"
- Slower: Dropped frames 52% to 75% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 46% to 67% on "open td published catalogue from rates"
- Slower: Dropped frames 45% to 62% on "open market from rates changes"
- Slower: Dropped frames 59% to 95% on "return to rates after changes"
- Slower: Dropped frames 47% to 69% on "open market"
- Slower: Dropped frames 50% to 68% on "open bank behaviour"
- Slower: "return from bank behaviour" content 2.2 s to 4.4 s
- Slower: Dropped frames 41% to 59% on "open bank response fact sheet"
- Slower: Dropped frames 48% to 71% on "return from bank response fact sheet"
- Slower: Dropped frames 58% to 83% on "open rba"
- Slower: Dropped frames 42% to 59% on "scroll rba"
- Slower: Dropped frames 41% to 67% on "open saved"
- Slower: Dropped frames 52% to 69% on "open term deposits"
- Slower: Dropped frames 50% to 69% on "open savings search"
- Slower: Dropped frames 48% to 72% on "inspect savings quote"
- Slower: Dropped frames 51% to 67% on "restart with a saved rate"
- Slower: Dropped frames 50% to 66% on "follow browse rates recovery"
- Slower: Dropped frames 56% to 71% on "open two-rate comparison"
- Slower: Dropped frames 56% to 77% on "return from two-rate comparison"
- Slower: Dropped frames 38% to 54% on "open savings profile"
- Slower: Dropped frames 48% to 67% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 0.0 s to 7.7 s
- Slower: Dropped frames 42% to 66% on "reset empty savings view"
- Slower: Dropped frames 35% to 52% on "clear audit requirements"

**Initial Rates readiness:** 39.1 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 15.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #126 /node: 15.8 s loading capture window · loading samples at least 13.6 s apart · 20.2 s without confirming that loading cleared
- #110 /bank-rates: 17.8 s loading capture window · loading samples at least 15.7 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 161 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.594
**Audit live: outcome failed | 934 s | audit log 857478 bytes (audit-log.txt) https://paste.c-net.org/d2769c9f-3fd3-b42b-4240-cb7aa2308e09 | debug log 5832662 bytes read from host https://paste.c-net.org/be8edc8e-cfe6-8e76-f8ed-2170b6e1d0ff**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13810 | +2653 | 188/291 | 81 | 619 | 1 errors; start 2505ms |
| 2 | open Rates from Market | 13596 | +1674 | 268/398 | 81 | 674 | boot js-start 1039761, layout-mounted 1040152, cache-read 1040207, hydrated 1040301, splash-hide 1040301, manifest 1041320, resolved 1041405, core-fetched 1047378, core-saved 1048888, browse-ready 1048943, market-core 1049147, details-start 1052918, rows-prepared 1063765, search-index-idle 1063765, detail-filters-idle 1063765, leading-requested 1063765, last-intent 1063765, last-pricing 1064161, leading-scoped 1076319, leading-page 1076319, pricing-ready 1077628, last-rows 1077628, rates-ready 1078870, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12751, filter-runs 2, filter-rows 36323, filter-yields 21, filter-ms 861, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 238 |
| 3 | open product | 45 | -11 | 17/25 | 77 | 699 |  |
| 4 | scroll product | 765 | -16 | 30/51 | 69 | 700 |  |
| 5 | scroll open fees and features | 742 | +39 | 14/27 | 57 | 772 |  |
| 6 | scroll open eligibility and constraints | 836 | +72 | 29/55 | 77 | 873 |  |
| 7 | scroll product sources | 892 | +125 | 44/68 | 85 | 871 |  |
| 8 | scroll past attributes to history | 841 | +76 | 30/50 | 85 | 621 |  |
| 9 | back to rates | 48 | +4 | 52/70 | 77 | 634 |  |
| 10 | scroll rates 1 | 815 | +30 | 36/48 | 101 | 661 |  |
| 11 | scroll rates 2 | 745 | -4 | 22/31 | 89 | 785 |  |
| 12 | scroll rates back | 717 | +16 |  |  | 761 |  |
| 13 | restore rates list after scrolls | 17 | -2 | 19/34 | 85 | 783 |  |
| 14 | open lenders | 78 | +36 | 24/26 | 150 | 800 |  |
| 15 | scroll lenders | 895 | +117 | 22/22 | 129 | 775 |  |
| 16 | back from lenders | 51 | +15 | 6/6 | 200 | 774 |  |
| 17 | switch to savings and see a priced account | 51 | +7 | 36/55 | 77 | 784 |  |
| 18 | open savings published catalogue from rates | 53 | +20 | 21/30 | 150 | 780 |  |
| 19 | back from savings catalogue | 53 | +17 | 21/30 | 105 | 797 |  |
| 20 | switch to term deposits and see a priced offer | 3332 | +464 | 70/93 | 81 | 842 |  |
| 21 | open td published catalogue from rates | 51 | -4596 | 24/36 | 93 | 823 |  |
| 22 | back from td catalogue | 43 | +3 | 22/27 | 101 | 857 |  |
| 23 | switch to home loans | 52 | -2273 | 7/10 | 150 | 913 |  |
| 24 | open filters | 54 | +17 | 26/30 | 150 | 889 |  |
| 25 | close filters | 48 | +15 | 9/9 | 150 | 860 |  |
| 26 | open market from rates changes | 52 | +14 | 32/52 | 73 | 866 |  |
| 27 | return to rates after changes | 50 | +15 | 19/20 | 150 | 839 |  |
| 28 | open market | 63 | +28 | 22/32 | 97 | 836 |  |
| 29 | open bank behaviour | 52 | +17 | 23/34 | 125 | 844 |  |
| 30 | compare responses to cuts | 83 | +43 | 8/14 | 57 | 848 |  |
| 31 | return from bank behaviour | 2342 | +2313 | 17/29 | 89 | 855 |  |
| 32 | open bank response fact sheet | 64 | +26 | 30/51 | 81 | 847 |  |
| 33 | verify and dismiss native bank response share | 18 | +5 | 13/19 | 117 | 840 |  |
| 34 | return from bank response fact sheet | 54 | +17 | 15/21 | 73 | 842 |  |
| 35 | open rba | 2687 | -2360 | 54/65 | 85 | 855 |  |
| 36 | scroll rba | 776 | +48 | 33/56 | 69 | 849 |  |
| 37 | back from rba | 51 | -20 | 10/18 | 69 | 851 |  |
| 38 | collapse market movers before sharing | 48 | +13 | 8/13 | 61 | 847 |  |
| 39 | open customer benefit ranks | 48 | +10 | 7/13 | 61 | 849 |  |
| 40 | collapse customer benefit before sharing | 49 | +14 | 7/14 | 57 | 848 |  |
| 41 | verify and dismiss native Market changes share | 15 | +2 | 31/53 | 85 | 851 |  |
| 42 | scroll market | 771 | +24 | 22/41 | 77 | 849 |  |
| 43 | open saved | 53 | +16 | 22/33 | 85 | 851 |  |
| 44 | open saved bonus planner | 50 | +8 | 10/14 | 57 | 850 |  |
| 45 | inspect savings switch costs | 58 | +23 | 8/11 | 73 | 851 |  |
| 46 | collapse savings switch costs | 51 | +4 | 8/14 | 61 | 851 |  |
| 47 | return to rates | 61 | +23 | 17/19 | 97 | 869 |  |
| 48 | verify Income Plus rate history | 126 | +80 | 16/28 | 200 | 536 | 1 errors |
| 49 | start category switch | 83 | +34 | 155/244 | 81 | 568 |  |
| 50 | open term deposits | 6440 | +770 | 185/270 | 77 | 622 | boot js-start 1546537, layout-mounted 1547056, hydrated 1548307, splash-hide 1548307, cache-read 1549806, core-ready 1549829, manifest 1553784, resolved 1553823, rows-prepared 1556793, search-index-idle 1556793, detail-filters-idle 1556793, leading-requested 1556793, last-intent 1556793, last-pricing 1558142, leading-scoped 1564023, leading-page 1564023, pricing-ready 1564720, last-rows 1564720, rates-ready 1565332, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5967, filter-runs 2, filter-rows 36323, filter-yields 5, filter-ms 380, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 96 |
| 51 | verify term deposit rates | 730 | -17 | 35/47 | 81 | 622 |  |
| 52 | inspect term deposit quote | 66 | +23 | 23/32 | 93 | 634 |  |
| 53 | return from term deposit quote | 53 | +16 | 14/18 | 105 | 640 |  |
| 54 | restore home loans | 49 | +5 | 18/27 | 89 | 689 |  |
| 55 | start search from rates | 20 | +4 | 14/23 | 65 | 714 |  |
| 56 | open savings search | 3031 | -552 | 53/77 | 77 | 538 |  |
| 57 | inspect savings quote | 46 | -23 | 23/32 | 73 | 476 |  |
| 58 | return from savings quote | 9075 | +4706 | 18/32 | 85 | 522 |  |
| 59 | search Macquarie | 60 | -103 | 68/82 | 150 | 555 |  |
| 60 | verify Macquarie result | 18 | +4 | 9/16 | 16 | 545 | 1 errors |
| 61 | clear query and restore results | 47 | +8 | 21/31 | 65 | 565 |  |
| 62 | return from savings search | 4020 | +1227 | 69/98 | 81 | 665 |  |
| 63 | start filter rollback | 19 | +6 | 12/21 | 65 | 689 | 29 errors |
| 64 | open mortgage filter draft | 22401 | +18952 | 22/25 | 200 | 670 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 5048 |  |  |  |  |  |
| 66 | start save from rates | 20 | +3 | 22/23 | 125 | 685 |  |
| 67 | open unsaved rate | 58 | +22 | 15/28 | 77 | 687 |  |
| 68 | save a rate | 49 | +1 | 25/27 | 200 | 681 |  |
| 69 | keep alerts off | 50 | +16 | 3/5 | 129 | 681 |  |
| 70 | leave saved product | 43 | +6 | 13/20 | 93 | 659 |  |
| 71 | restart with a saved rate | 8987 | -396 | 149/223 | 93 | 325 | 1 errors; start 2204ms |
| 72 | verify saved rate after restart | 53 | +19 | 21/36 | 150 | 316 |  |
| 73 | dismiss update before saved product | 16 | +4 |  |  | 317 |  |
| 74 | open product from saved rates | 48 | +15 | 16/26 | 85 | 545 |  |
| 75 | remove saved rate | 48 | +14 | 9/14 | 65 | 506 |  |
| 76 | leave removed product | 47 | +7 | 14/19 | 77 | 506 |  |
| 77 | follow browse rates recovery | 16043 | +3635 | 326/493 | 77 | 540 |  |
| 78 | start compare from rates | 19 | -3088 | 15/25 | 69 | 552 | boot js-start 1772459, layout-mounted 1772971, hydrated 1773304, splash-hide 1773304, cache-read 1778758, core-ready 1778853, market-core 1779105, manifest 1780711, resolved 1780763, post-refresh-wait 1781590, rows-prepared 1839242, search-index-idle 1839242, detail-filters-idle 1839242, leading-requested 1839242, last-intent 1839242, last-pricing 1840342, leading-scoped 1854766, leading-page 1854766, pricing-ready 1856179, last-rows 1856179, rates-ready 1857731, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 61, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15012, filter-runs 2, filter-rows 36323, filter-yields 26, filter-ms 955, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 408 |
| 79 | enter selection mode | 50 | +11 | 11/17 | 48 | 557 |  |
| 80 | select first comparison rate | 45 | +3 | 10/15 | 57 | 562 |  |
| 81 | select second comparison rate | 43 | +11 | 10/14 | 53 | 569 |  |
| 82 | open two-rate comparison | 46 | +6 | 22/31 | 113 | 691 |  |
| 83 | return from two-rate comparison | 42 | -4399 | 46/60 | 89 | 689 |  |
| 84 | open savings profile | 17 | +4 | 13/24 | 73 | 812 |  |
| 85 | open savings features | 52 | +18 | 23/25 | 150 | 805 |  |
| 86 | require Card access | 46 | +7 | 12/15 | 73 | 585 |  |
| 87 | require PayID | 4530 | -4275 | 14/16 | 85 | 608 |  |
| 88 | require Unlimited transactions | 6996 | -1891 | 13/16 | 105 | 665 |  |
| 89 | require Bill payment | 6891 | -1821 | 11/15 | 93 | 729 |  |
| 90 | save four savings features | 6798 | -1840 | 11/14 | 93 | 742 |  |
| 91 | open savings rate kinds | 50 | 0 | 18/21 | 150 | 722 |  |
| 92 | choose ongoing savings | 59 | +22 | 14/19 | 129 | 727 |  |
| 93 | reconcile saved savings matches | 5538 | +5521 | 38/57 | 81 | 753 |  |
| 94 | narrow saved accounts to an empty search | 2350 | +2278 | 46/62 | 105 | 744 |  |
| 95 | reset empty savings view | 43 | +6 | 21/32 | 73 | 732 | 1 errors |
| 96 | open a priced matching account | 50 | +16 | 20/32 | 65 | 726 |  |
| 97 | restore audit profile | 17 | +4 | 11/22 | 69 | 725 |  |
| 98 | clear audit requirements | 69 | +27 | 29/56 | 81 | 725 |  |
| 99 | leave savings profile | 9051 | +377 | 12/24 | 69 | 732 |  |
| 100 | restore home loans rates | 67 | +8 | 72/110 | 81 | 761 |  |
| 101 | cold start | 4463 | +2900 | 35/47 | 200 | 324 | 1 errors; start 1397ms |
| 102 | /browse | 23 | +7 | 19/22 | 73 | 663 | boot js-start 2073421, layout-mounted 2073596, hydrated 2073681, splash-hide 2073681, cache-read 2075837, core-ready 2075851, market-core 2075916, manifest 2077429, resolved 2077498, post-refresh-wait 2078224, rows-prepared 2088413, search-index-idle 2088413, detail-filters-idle 2088413, leading-requested 2088413, last-intent 2088413, last-pricing 2088725, leading-scoped 2089460, leading-page 2089460, pricing-ready 2089904, last-rows 2089904, rates-ready 2090158, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 795, filter-runs 2, filter-rows 36323, filter-yields 22, filter-ms 138, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 37 |
| 103 | /watchlist | 17 | +3 | 10/16 | 93 | 671 |  |
| 104 | /market | 20 | +5 | 11/15 | 65 | 674 |  |
| 105 | /tools | 145 | +129 | 18/25 | 250 | 277 | 1 errors |
| 106 | /trends | 17 | +4 | 16/29 | 150 | 227 |  |
| 107 | /search | 26 | +12 | 31/45 | 150 | 580 | boot js-start 2116322, layout-mounted 2116474, hydrated 2117129, splash-hide 2117129, cache-read 2118692, core-ready 2118708, rows-prepared 2118953, search-index-idle 2118953, detail-filters-idle 2118953, last-intent 2118953, manifest 2122062, resolved 2122082, post-refresh-wait 2122493, leading-requested 2140520, last-pricing 2140642, leading-scoped 2141853, leading-page 2141853, pricing-ready 2142439, last-rows 2142439, rates-ready 2142701, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1231, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 67, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 23 |
| 108 | /banks | 19 | +2 | 24/33 | 105 | 600 |  |
| 109 | /bank-behaviour | 19 | +5 | 23/30 | 101 | 607 |  |
| 110 | /bank-rates | 20017 | +20003 | 17/23 | 73 | 616 | no settle |
| 111 | /categories | 18 | 0 | 36/47 | 89 | 603 |  |
| 112 | /catalogue | 17 | +4 | 35/44 | 101 | 674 |  |
| 113 | /compare | 4524 | +4508 | 12/16 | 97 | 488 |  |
| 114 | /matches | 17 | +3 | 38/51 | 77 | 484 |  |
| 115 | /calculator | 130 | +116 | 18/27 | 200 | 302 | 1 errors |
| 116 | /projections | 7732 | +7717 | 19/25 | 400 | 267 | 1 errors |
| 117 | /profile | 15 | +1 | 10/19 | 113 | 261 |  |
| 118 | /research | 2252 | +2237 | 19/32 | 73 | 325 |  |
| 119 | /rba | 18 | +3 | 14/24 | 117 | 345 |  |
| 120 | /rba-response | 16 | +1 | 24/34 | 81 | 343 |  |
| 121 | /settings | 17 | +4 | 12/23 | 73 | 351 |  |
| 122 | /about | 17 | +3 | 12/25 | 65 | 348 |  |
| 123 | /terms | 16 | +4 | 11/23 | 69 | 347 |  |
| 124 | /privacy | 17 | +4 |  |  | 346 |  |
| 125 | /third-party-notices | 16 | +3 | 10/21 | 65 | 350 |  |
| 126 | /node | 22368 | +22354 | 25/34 | 133 | 676 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 16 | +4 | 39/50 | 109 | 677 |  |
| 128 | /calculation-receipt | 18 | +5 | 13/23 | 77 | 684 |  |
| 129 | /rate-receipt | 17 | +5 | 8/11 | 69 | 602 |  |
| 130 | warm resume | 461 | -546 | 2/4 | 57 | 703 |  |
| 131 | cold relaunch | 4479 | +3002 | 34/46 | 200 | 325 | 1 errors; start 1485ms |
| 132 | about | 17 | +3 | 10/23 | 77 | 324 |  |
| 133 | audit screen | 50 | +13 | 106/210 | 61 | 315 |  |
| 134 | audit 0 min | 0 | 0 | 23/26 | 81 | 770 |  |
| 135 | audit 1 min | 0 | 0 | 674/794 | 105 | 752 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 772/884 | 109 | 1080 | 80 errors |
| 137 | audit 4 min | 0 |  | 818/950 | 109 | 1295 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 365/429 | 101 | 1407 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 926/1084 | 113 | 1248 | 80 errors |
| 140 | audit 9 min | 0 |  | 754/877 | 109 | 1268 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 437/528 | 97 | 1337 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 72/80 | 113 | 1342 | 57 errors |
| 143 | audit 13 min | 0 |  | 797/929 | 113 | 1328 | 80 errors |
| 144 | audit 14 min | 0 | 0 | 129/155 | 48 | 1351 |  |
| 145 | audit 15 min | 0 | 0 | 83/149 | 69 | 1406 |  |
| 146 | audit finished | 0 | 0 | 31/57 | 69 | 1369 |  |
| 147 | audit result 1 | 0 | 0 | 94/187 | 65 | 1376 |  |
| 148 | audit result 2 | 0 | 0 | 28/58 | 69 | 1367 |  |
| 149 | audit result 3 | 0 | 0 | 28/55 | 57 | 1371 |  |
| 150 | audit result 4 | 0 | 0 | 30/55 | 69 | 1372 |  |
| 151 | audit result 5 | 0 | 0 | 28/52 | 65 | 1369 |  |
| 152 | audit result 6 | 0 | 0 | 13/25 | 61 | 1372 |  |
| 153 | audit result 7 | 0 | 0 | 14/28 | 69 | 1374 |  |
| 154 | audit result 8 | 0 | 0 | 13/28 | 57 | 1371 |  |
| 155 | audit result 9 | 0 | 0 | 15/28 | 69 | 1375 |  |
| 156 | audit result 10 | 0 | 0 | 13/26 | 69 | 1375 |  |
| 157 | audit result 11 | 0 | 0 | 13/27 | 57 | 1373 |  |
| 158 | audit result 12 | 0 | 0 | 12/27 | 57 | 1377 |  |
| 159 | about for debug log | 18 | +1 | 27/52 | 57 | 1408 |  |
| 160 | debug log screen | 18 | +2 | 101/225 | 57 | 1401 |  |
| 161 | debug log uploaded | 0 | 0 | 24/31 | 81 | 1398 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23611): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 13:07:54.882 E/australianrates(17808): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 13:16:22.210 E/australianrates(23611): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 13:18:23.006 E/FrameTracker(23611): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	... 19 more
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at B3.h.doFrame(SourceFile:1)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.os.Looper.loop(Looper.java:294)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 13:18:46.551 E/unknown:MountItemDispatcher(23611): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-25 13:20:08.223 E/australianrates(26361): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-25 13:24:12.943 E/FrameTracker(26361): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-25 13:25:09.620 E/australianrates(30152): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-25 13:25:52.542 E/australianrates(30770): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-25 13:27:57.934 E/australianrates(32314): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-25 13:28:16.062 E/australianrates(32575): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-25 13:31:39.951 E/australianrates( 3707): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-25 13:32:57.461 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11029.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":165.5,"liveStage:revision:verified:ms":49.6,"liveStage:Core asset:downloaded:ms":176.1,"liveStage:Core asset:hash-verified:ms":7.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":454.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":195.4,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":633.5,"liveStage:Details asset:downloaded:ms":1550.9,"liveStage:Details asset:hash-verified:ms":41.2,"liveStage:Details asset:native-inflated-and-t…
12-25 13:32:57.463 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:32:57.463 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:32:57.463 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:32:57.463 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:32:57.463 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:32:57.463 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:32:57.463 E/unknown:ReactNative( 3707): _next@1:598318
```

### 136 audit 3 min
```
12-25 13:34:47.097 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":2736.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1407.2,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1407.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":265.363596000243,"backgroundSettleMs":831.4,"destinationReadinessMs":265.4,"backgroundTasks":"Product details, Search index availability","backMs":320.4,"firstBackMs":228,"firstBackDestination":"/market","originReadinessM…
12-25 13:34:47.099 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:34:47.099 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:34:47.099 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:34:47.099 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:34:47.099 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:34:47.099 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:34:47.099 E/unknown:ReactNative( 3707): _next@1:598318
```

### 137 audit 4 min
```
12-25 13:36:30.252 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10016.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-9","actionMs":93.4,"preActionWaitMs":709.4,"preActionQuietWindowReused":fal…
12-25 13:36:30.253 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:36:30.253 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:36:30.253 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:36:30.253 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:36:30.253 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:36:30.253 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:36:30.253 E/unknown:ReactNative( 3707): _next@1:598318
```

### 138 audit 6 min
```
12-25 13:38:04.362 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1018.7,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":309.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":47.9,"forwardWorkMs":47.9,"navigationCommitMs":0.1,"firstReadyFrameMs":47.8,"firstRead…
12-25 13:38:04.363 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:38:04.363 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:38:04.363 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:38:04.363 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:38:04.363 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:38:04.363 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:38:04.363 E/unknown:ReactNative( 3707): _next@1:598318
```

### 139 audit 7 min
```
12-25 13:38:52.277 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":1.2,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-25 13:38:52.279 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:38:52.279 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:38:52.279 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:38:52.279 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:38:52.279 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:38:52.279 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:38:52.279 E/unknown:ReactNative( 3707): _next@1:598318
```

### 140 audit 9 min
```
12-25 13:40:48.146 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10011.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":723,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":586,"firstReadyFrameObserved":false,"readinessMs":8696.3,"backgroundSettleMs":0,"ba…
12-25 13:40:48.147 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:40:48.147 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:40:48.147 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:40:48.147 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:40:48.147 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:40:48.147 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:40:48.147 E/unknown:ReactNative( 3707): _next@1:598318
```

### 141 audit 10 min
```
12-25 13:42:26.228 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-repeat.sample.catalogue.4.product.lender.open","label":"sample.catalogue.4: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2199.4,"metrics":{"journeyId":"sample.catalogue.4.product.lender.open","journeyLabel":"sample.catalogue.4: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Maitland%20Mutual%20Limited","expectedPath":"/bank/Maitland%20Mutual%20Limited","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"Maitland Mutual Limited|Farm_Management_Deposit|TERM_DEPOSITS|Farm Management Deposit:1:settled:history-deferred","renderRevisionAfter":"Maitland Mutual Limited|…
12-25 13:42:26.230 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:42:26.230 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:42:26.230 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:42:26.230 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:42:26.230 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:42:26.230 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:42:26.230 E/unknown:ReactNative( 3707): _next@1:598318
```

### 142 audit 11 min
```
12-25 13:43:35.691 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":13172.8,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":340.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":28.2,"forwardWorkMs":28.2,"navigationCommitMs":0,"firstReadyFrameMs":28.1,"firstReadyFrameObserved":true,"readinessMs":28.1,"backgroundSettleMs":12803,"readinessQuietW…
12-25 13:43:35.693 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:43:35.693 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:43:35.693 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:43:35.693 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:43:35.693 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:43:35.693 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:43:35.693 E/unknown:ReactNative( 3707): _next@1:598318
```

### 143 audit 13 min
```
12-25 13:44:01.263 E/ReactNativeJS( 3707): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my315xs7-882aca574897cef1","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":10011.8,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeou…
12-25 13:44:01.265 E/unknown:ReactNative( 3707): ?anon_0_@1:3964962
12-25 13:44:01.265 E/unknown:ReactNative( 3707): ?anon_0_@1:3970767
12-25 13:44:01.265 E/unknown:ReactNative( 3707): SyntheticError@1:166315
12-25 13:44:01.265 E/unknown:ReactNative( 3707): Wrapper@1:166830
12-25 13:44:01.265 E/unknown:ReactNative( 3707): _callSuper@1:151694
12-25 13:44:01.265 E/unknown:ReactNative( 3707): _construct@1:167178
12-25 13:44:01.265 E/unknown:ReactNative( 3707): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 127 | 9 / 1670 |
| Savings | 6 / 88 | 6 / 630 |
| TD | 9 / 74 | 9 / 568 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 294, bank response unavailable 19
CDR values within rate type and published term: value present 3920, retail scope differs 9, retail scope unverified 15, source payment conflict 11, retail payment corroborated 24, source payment unverified 663, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

