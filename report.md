# App explorer: 1.0.597 (653)

**Real-use session FAIL vs 1.0.594: 1 broken, 10 friction, 31 slower**

- Broken: 15.2 s loading capture window · loading samples at least 13.2 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "Refresh failed · Observed: 25 Dec 2026" shown on "start category switch"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: Dropped frames 46% to 62% on "scroll open eligibility and constraints"
- Slower: Dropped frames 38% to 61% on "scroll product sources"
- Slower: "back to rates" content 2.4 s to 5.2 s
- Slower: Dropped frames 53% to 69% on "scroll rates 1"
- Slower: Dropped frames 52% to 72% on "scroll rates 2"
- Slower: Dropped frames 79% to 96% on "open lenders"
- Slower: Dropped frames 46% to 62% on "open td published catalogue from rates"
- Slower: Dropped frames 50% to 72% on "open bank behaviour"
- Slower: Dropped frames 41% to 63% on "open bank response fact sheet"
- Slower: "open bank response fact sheet" content 3.1 s to 5.0 s
- Slower: Dropped frames 58% to 78% on "open rba"
- Slower: Dropped frames 44% to 60% on "scroll market"
- Slower: Dropped frames 58% to 74% on "verify Income Plus rate history"
- Slower: Dropped frames 49% to 69% on "start category switch"
- Slower: Dropped frames 44% to 74% on "return from savings quote"
- Slower: Dropped frames 56% to 74% on "clear query and restore results"
- Slower: Dropped frames 51% to 68% on "restart with a saved rate"
- Slower: Dropped frames 46% to 61% on "verify saved rate after restart"
- Slower: Dropped frames 43% to 70% on "leave removed product"
- Slower: Dropped frames 50% to 65% on "follow browse rates recovery"
- Slower: Dropped frames 56% to 71% on "open two-rate comparison"
- Slower: Dropped frames 56% to 71% on "return from two-rate comparison"
- Slower: Dropped frames 38% to 64% on "open savings profile"
- Slower: "open savings features" content 2.4 s to 4.4 s
- Slower: Dropped frames 62% to 81% on "choose ongoing savings"
- Slower: Dropped frames 48% to 70% on "reconcile saved savings matches"
- Slower: Dropped frames 66% to 85% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 42% to 69% on "reset empty savings view"
- Slower: "open a priced matching account" content 2.6 s to 4.9 s
- Slower: Dropped frames 35% to 52% on "clear audit requirements"
- Slower: Dropped frames 52% to 69% on "restore home loans rates"

**Initial Rates readiness:** 50.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 25.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
- #114 /bank-rates: 19.6 s loading capture window · loading samples at least 17.5 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 165 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 21
Baseline 1.0.594
**Audit live: outcome failed | 918 s | audit log 849942 bytes (audit-log.txt) https://paste.c-net.org/2a559e49-8661-53dd-9203-ca151896639e | debug log 5831310 bytes read from host https://paste.c-net.org/34c1de17-0d5a-84d3-76a3-769e0c954a8d**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13356 | +2199 | 178/290 | 81 | 616 | 1 errors; start 2506ms |
| 2 | open Rates from Market | 22828 | +10906 | 489/770 | 77 | 668 |  |
| 3 | open product | 38 | -18 | 15/27 | 77 | 696 | boot js-start 1001514, layout-mounted 1002165, cache-read 1002382, hydrated 1002591, splash-hide 1002591, manifest 1003441, resolved 1003525, core-fetched 1009661, core-saved 1010626, browse-ready 1010687, market-core 1010900, details-start 1014838, rows-prepared 1025338, search-index-idle 1025338, detail-filters-idle 1025338, leading-requested 1025338, last-intent 1025338, last-pricing 1025512, leading-scoped 1048562, leading-page 1048562, pricing-ready 1050014, last-rows 1050014, rates-ready 1051780, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 74, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 23919, filter-runs 2, filter-rows 36323, filter-yields 26, filter-ms 1189, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 385 |
| 4 | scroll product | 793 | +12 | 29/55 | 65 | 688 |  |
| 5 | scroll open fees and features | 777 | +74 | 32/56 | 65 | 728 |  |
| 6 | scroll open eligibility and constraints | 733 | -31 | 33/53 | 89 | 784 |  |
| 7 | scroll product sources | 753 | -14 | 20/33 | 77 | 702 |  |
| 8 | scroll past attributes to history | 824 | +59 | 32/58 | 81 | 861 |  |
| 9 | back to rates | 2357 | +2313 | 55/83 | 77 | 631 |  |
| 10 | scroll rates 1 | 786 | +1 | 36/52 | 69 | 643 |  |
| 11 | scroll rates 2 | 823 | +74 | 28/39 | 93 | 694 |  |
| 12 | scroll rates back | 698 | -3 |  |  | 730 |  |
| 13 | restore rates list after scrolls | 16 | -3 | 16/22 | 53 | 768 |  |
| 14 | open lenders | 46 | +4 | 22/23 | 200 | 751 |  |
| 15 | scroll lenders | 823 | +45 | 22/24 | 133 | 758 |  |
| 16 | back from lenders | 45 | +9 | 6/7 | 200 | 744 |  |
| 17 | switch to savings and see a priced account | 40 | -4 | 37/57 | 69 | 753 |  |
| 18 | open savings published catalogue from rates | 34 | +1 | 21/36 | 101 | 750 |  |
| 19 | back from savings catalogue | 45 | +9 | 19/31 | 97 | 764 |  |
| 20 | switch to term deposits and see a priced offer | 3015 | +147 | 54/87 | 73 | 810 |  |
| 21 | open td published catalogue from rates | 41 | -4606 | 23/37 | 89 | 792 |  |
| 22 | back from td catalogue | 53 | +13 | 20/30 | 93 | 825 |  |
| 23 | switch to home loans | 38 | -2287 | 6/12 | 109 | 881 |  |
| 24 | open filters | 51 | +14 | 21/24 | 150 | 860 |  |
| 25 | close filters | 37 | +4 | 11/11 | 109 | 833 |  |
| 26 | open market from rates changes | 43 | +5 | 34/57 | 77 | 837 |  |
| 27 | return to rates after changes | 41 | +6 | 16/25 | 97 | 848 |  |
| 28 | open market | 49 | +14 | 21/34 | 77 | 852 |  |
| 29 | open bank behaviour | 41 | +6 | 26/36 | 105 | 861 |  |
| 30 | compare responses to cuts | 36 | -4 | 6/12 | 57 | 856 |  |
| 31 | return from bank behaviour | 40 | +11 | 18/32 | 81 | 856 |  |
| 32 | open bank response fact sheet | 2244 | +2206 | 35/56 | 65 | 861 |  |
| 33 | verify and dismiss native bank response share | 13 | 0 | 15/24 | 133 | 861 |  |
| 34 | return from bank response fact sheet | 38 | +1 | 12/25 | 73 | 862 |  |
| 35 | open rba | 2702 | -2345 | 54/69 | 65 | 877 |  |
| 36 | scroll rba | 797 | +69 | 32/58 | 65 | 869 |  |
| 37 | back from rba | 40 | -31 | 10/19 | 65 | 872 |  |
| 38 | collapse market movers before sharing | 36 | +1 | 8/14 | 48 | 868 |  |
| 39 | open customer benefit ranks | 36 | -2 | 7/14 | 57 | 871 |  |
| 40 | collapse customer benefit before sharing | 43 | +8 | 7/14 | 42 | 869 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 29/59 | 85 | 872 |  |
| 42 | scroll market | 777 | +30 | 25/42 | 81 | 870 |  |
| 43 | open saved | 34 | -3 | 20/37 | 69 | 873 |  |
| 44 | open saved bonus planner | 35 | -7 | 6/13 | 53 | 871 |  |
| 45 | inspect savings switch costs | 41 | +6 | 8/11 | 61 | 872 |  |
| 46 | collapse savings switch costs | 36 | -11 | 7/13 | 46 | 872 |  |
| 47 | return to rates | 35 | -3 | 17/22 | 97 | 850 |  |
| 48 | verify Income Plus rate history | 2645 | +2599 | 20/27 | 300 | 459 | 1 errors |
| 49 | start category switch | 110 | +61 | 192/280 | 81 | 448 | 19 errors |
| 50 | open term deposits | 9313 | +3643 | 211/322 | 77 | 504 | boot js-start 1488330, layout-mounted 1488897, hydrated 1489297, splash-hide 1489297, cache-read 1491508, core-ready 1491532, rows-prepared 1498739, search-index-idle 1498739, detail-filters-idle 1498739, leading-requested 1498739, last-intent 1498739, last-pricing 1499848, leading-scoped 1507337, leading-page 1507337, pricing-ready 1508383, last-rows 1508383, rates-ready 1508937, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7847, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 308, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 101 |
| 51 | verify term deposit rates | 746 | -1 | 27/47 | 81 | 501 |  |
| 52 | inspect term deposit quote | 41 | -2 | 17/28 | 65 | 513 |  |
| 53 | return from term deposit quote | 41 | +4 | 13/22 | 69 | 518 |  |
| 54 | restore home loans | 57 | +13 | 17/27 | 81 | 564 |  |
| 55 | start search from rates | 21 | +5 | 14/26 | 65 | 591 |  |
| 56 | open savings search | 3158 | -425 | 63/98 | 73 | 608 |  |
| 57 | inspect savings quote | 46 | -23 | 17/33 | 73 | 567 |  |
| 58 | return from savings quote | 35 | -4334 | 17/23 | 69 | 567 |  |
| 59 | search Macquarie | 182 | +19 | 60/80 | 97 | 474 |  |
| 60 | verify Macquarie result | 19 | +5 | 13/15 | 16 | 524 | 1 errors |
| 61 | clear query and restore results | 36 | -3 | 31/42 | 93 | 537 |  |
| 62 | return from savings search | 3333 | +540 | 62/95 | 69 | 620 |  |
| 63 | start filter rollback | 18 | +5 | 13/23 | 57 | 658 | 29 errors |
| 64 | open mortgage filter draft | 22313 | +18864 | 23/26 | 350 | 646 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 2882 |  | 4/6 | 34 | 655 |  |
| 66 | select fixed in draft | 50 | +14 | 12/13 | 125 | 661 |  |
| 67 | discard unsaved filter draft | 76 | +35 | 7/9 | 200 | 669 |  |
| 68 | verify fixed was not applied | 50 | +9 | 19/22 | 150 | 643 |  |
| 69 | close verified filter draft | 38 | +4 | 8/9 | 300 | 645 |  |
| 70 | start save from rates | 17 | 0 | 0/1 | 11 | 655 |  |
| 71 | open unsaved rate | 52 | +16 | 13/26 | 85 | 670 |  |
| 72 | save a rate | 49 | +1 | 24/29 | 150 | 662 |  |
| 73 | keep alerts off | 43 | +9 | 5/5 | 150 | 661 |  |
| 74 | leave saved product | 43 | +6 | 15/21 | 73 | 677 |  |
| 75 | restart with a saved rate | 9612 | +229 | 126/186 | 89 | 318 | 1 errors; start 2727ms |
| 76 | verify saved rate after restart | 48 | +14 | 28/46 | 150 | 307 |  |
| 77 | dismiss update before saved product | 14 | +2 |  |  | 306 |  |
| 78 | open product from saved rates | 42 | +9 | 17/27 | 81 | 645 |  |
| 79 | remove saved rate | 46 | +12 | 8/16 | 57 | 644 |  |
| 80 | leave removed product | 45 | +5 | 14/20 | 69 | 644 |  |
| 81 | follow browse rates recovery | 20152 | +7744 | 406/621 | 73 | 674 | 1 UI dump failures; boot js-start 1738490, layout-mounted 1739290, hydrated 1739568, splash-hide 1739568, cache-read 1744723, core-ready 1744750, market-core 1744818, manifest 1746652, resolved 1746692, post-refresh-wait 1747480, rows-prepared 1803835, search-index-idle 1803835, detail-filters-idle 1803835, leading-requested 1803836, last-intent 1803836, last-pricing 1804685, leading-scoped 1822745, leading-page 1822745, pricing-ready 1824292, last-rows 1824292, rates-ready 1825718, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 68, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18896, filter-runs 2, filter-rows 36323, filter-yields 21, filter-ms 1025, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 262 |
| 82 | start compare from rates | 15 | -3092 | 18/32 | 73 | 688 |  |
| 83 | enter selection mode | 50 | +11 | 13/18 | 48 | 693 |  |
| 84 | select first comparison rate | 45 | +3 | 9/15 | 53 | 697 |  |
| 85 | select second comparison rate | 49 | +17 | 9/16 | 48 | 704 |  |
| 86 | open two-rate comparison | 41 | +1 | 25/35 | 89 | 722 |  |
| 87 | return from two-rate comparison | 35 | -4406 | 22/31 | 85 | 728 |  |
| 88 | open savings profile | 23 | +10 | 16/25 | 73 | 736 |  |
| 89 | open savings features | 2204 | +2170 | 22/24 | 150 | 719 |  |
| 90 | require Card access | 50 | +11 | 13/17 | 81 | 755 |  |
| 91 | require PayID | 6563 | -2242 | 13/16 | 81 | 622 |  |
| 92 | require Unlimited transactions | 6609 | -2278 | 13/15 | 73 | 651 |  |
| 93 | require Bill payment | 6522 | -2190 | 13/16 | 73 | 684 |  |
| 94 | save four savings features | 6560 | -2078 | 12/16 | 97 | 743 |  |
| 95 | open savings rate kinds | 40 | -10 | 17/24 | 150 | 720 |  |
| 96 | choose ongoing savings | 45 | +8 | 17/21 | 97 | 726 |  |
| 97 | reconcile saved savings matches | 14 | -3 | 49/70 | 73 | 740 |  |
| 98 | narrow saved accounts to an empty search | 4483 | +4411 | 61/72 | 97 | 733 |  |
| 99 | reset empty savings view | 66 | +29 | 18/26 | 65 | 744 | 1 errors |
| 100 | open a priced matching account | 2208 | +2174 | 23/37 | 65 | 750 |  |
| 101 | restore audit profile | 13 | 0 | 14/28 | 48 | 752 |  |
| 102 | clear audit requirements | 36 | -6 | 31/60 | 81 | 750 |  |
| 103 | leave savings profile | 8691 | +17 | 13/25 | 65 | 752 |  |
| 104 | restore home loans rates | 15 | -44 | 64/93 | 77 | 754 |  |
| 105 | cold start | 4262 | +2699 | 31/45 | 250 | 318 | 1 errors; start 1261ms |
| 106 | /browse | 25 | +9 | 16/25 | 97 | 676 | boot js-start 2039897, layout-mounted 2040054, hydrated 2040151, splash-hide 2040151, cache-read 2042071, core-ready 2042084, market-core 2042154, manifest 2043540, resolved 2043567, post-refresh-wait 2043948, rows-prepared 2054462, search-index-idle 2054462, detail-filters-idle 2054462, leading-requested 2054462, last-intent 2054462, last-pricing 2054767, leading-scoped 2055481, leading-page 2055481, pricing-ready 2055942, last-rows 2055942, rates-ready 2056176, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 813, filter-runs 2, filter-rows 36323, filter-yields 20, filter-ms 126, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 47 |
| 107 | /watchlist | 13 | -1 | 10/19 | 69 | 673 |  |
| 108 | /market | 13 | -2 | 10/18 | 73 | 676 |  |
| 109 | /tools | 2475 | +2459 | 17/28 | 250 | 281 | 1 errors |
| 110 | /trends | 13 | 0 | 16/33 | 113 | 235 |  |
| 111 | /search | 22 | +8 | 34/49 | 129 | 563 | boot js-start 2080942, layout-mounted 2081079, hydrated 2081224, splash-hide 2081224, cache-read 2082835, core-ready 2082850, rows-prepared 2083103, search-index-idle 2083103, detail-filters-idle 2083103, last-intent 2083103, manifest 2086168, resolved 2086199, post-refresh-wait 2086679, leading-requested 2106247, last-pricing 2106432, leading-scoped 2107628, leading-page 2107628, pricing-ready 2108088, last-rows 2108088, rates-ready 2108342, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1099, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12184, filter-yields 5, filter-ms 122, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 27 |
| 112 | /banks | 15 | -2 | 28/39 | 109 | 587 |  |
| 113 | /bank-behaviour | 16 | +2 | 24/34 | 93 | 593 |  |
| 114 | /bank-rates | 21785 | +21771 | 18/29 | 69 | 602 | no settle |
| 115 | /categories | 16 | -2 | 35/50 | 85 | 701 |  |
| 116 | /catalogue | 8752 | +8739 | 34/46 | 85 | 630 |  |
| 117 | /compare | 16 | 0 |  |  | 525 |  |
| 118 | /matches | 14 | 0 | 33/48 | 85 | 523 |  |
| 119 | /calculator | 91 | +77 | 16/24 | 250 | 270 | 1 errors |
| 120 | /projections | 7533 | +7518 | 17/28 | 250 | 265 | 1 errors |
| 121 | /profile | 14 | 0 | 11/22 | 69 | 279 |  |
| 122 | /research | 4355 | +4340 | 16/31 | 69 | 324 |  |
| 123 | /rba | 17 | +2 | 14/23 | 97 | 342 |  |
| 124 | /rba-response | 13 | -2 | 19/33 | 81 | 346 |  |
| 125 | /settings | 14 | +1 | 15/28 | 61 | 360 |  |
| 126 | /about | 15 | +1 | 12/25 | 61 | 359 |  |
| 127 | /terms | 15 | +3 | 13/24 | 65 | 355 |  |
| 128 | /privacy | 16 | +3 |  |  | 349 |  |
| 129 | /third-party-notices | 13 | 0 | 14/25 | 65 | 351 |  |
| 130 | /node | 22362 | +22348 | 22/34 | 125 | 676 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 14 | +2 | 31/48 | 89 | 680 |  |
| 132 | /calculation-receipt | 17 | +4 | 12/24 | 65 | 684 |  |
| 133 | /rate-receipt | 16 | +4 | 8/11 | 57 | 687 |  |
| 134 | warm resume | 1027 | +20 | 4/4 | 69 | 699 |  |
| 135 | cold relaunch | 4606 | +3129 | 32/44 | 250 | 331 | 1 errors; start 1338ms |
| 136 | about | 16 | +2 | 13/20 | 250 | 331 |  |
| 137 | audit screen | 52 | +15 | 103/228 | 57 | 331 |  |
| 138 | audit 0 min | 0 | 0 | 24/25 | 53 | 745 |  |
| 139 | audit 2 min | 0 |  | 1106/1314 | 101 | 846 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 480/548 | 105 | 1047 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 633/754 | 101 | 1237 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 391/477 | 97 | 1162 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 880/1040 | 109 | 1259 | 80 errors |
| 144 | audit 9 min | 0 |  | 729/858 | 105 | 1307 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 140/170 | 85 | 1331 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 356/441 | 97 | 1294 | 80 errors |
| 147 | audit 13 min | 0 |  | 724/869 | 105 | 1412 | 80 errors |
| 148 | audit 14 min | 0 | 0 | 167/215 | 48 | 1266 |  |
| 149 | audit 15 min | 0 | 0 | 92/178 | 61 | 1425 |  |
| 150 | audit finished | 0 | 0 | 29/54 | 65 | 1419 |  |
| 151 | audit result 1 | 0 | 0 | 97/192 | 65 | 1423 |  |
| 152 | audit result 2 | 0 | 0 | 30/58 | 65 | 1421 |  |
| 153 | audit result 3 | 0 | 0 | 27/58 | 61 | 1422 |  |
| 154 | audit result 4 | 0 | 0 | 31/56 | 69 | 1419 |  |
| 155 | audit result 5 | 0 | 0 | 31/56 | 65 | 1423 |  |
| 156 | audit result 6 | 0 | 0 | 17/40 | 57 | 1421 |  |
| 157 | audit result 7 | 0 | 0 | 15/27 | 57 | 1420 |  |
| 158 | audit result 8 | 0 | 0 | 12/27 | 53 | 1424 |  |
| 159 | audit result 9 | 0 | 0 | 11/26 | 65 | 1422 |  |
| 160 | audit result 10 | 0 | 0 | 13/28 | 48 | 1422 |  |
| 161 | audit result 11 | 0 | 0 | 11/28 | 48 | 1426 |  |
| 162 | audit result 12 | 0 | 0 | 14/26 | 57 | 1423 |  |
| 163 | about for debug log | 16 | -1 | 28/55 | 61 | 1264 |  |
| 164 | debug log screen | 17 | +1 | 95/229 | 57 | 1270 |  |
| 165 | debug log uploaded | 0 | 0 | 26/31 | 85 | 1513 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23251): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8382 for commandId: blur
```

## Errors

### 1 open app
```
12-25 10:36:35.148 E/australianrates(17493): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 10:44:42.003 E/australianrates(23251): Not starting debugger since process cannot load the jdwp agent.
```

### 49 start category switch
```
12-25 10:44:49.920 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 10:44:50.785 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 10:44:51.998 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-25 10:44:52.366 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 10:44:52.983 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 10:44:55.666 W/ReactNativeJS(23251): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-25 10:44:55.667 E/ReactNativeJS(23251): [AR error] store: refresh failed: asset HTTP 502
12-25 10:44:55.677 E/unknown:ReactNative(23251): ?anon_0_@1:2144110
```

### 60 verify Macquarie result
```
12-25 10:46:34.245 E/FrameTracker(23251): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	... 19 more
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at B3.h.doFrame(SourceFile:1)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.os.Looper.loop(Looper.java:294)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 10:46:57.385 E/unknown:MountItemDispatcher(23251): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-25 10:48:52.085 E/australianrates(26458): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-25 10:52:55.301 E/FrameTracker(26458): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-25 10:53:54.104 E/australianrates(30350): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-25 10:54:35.418 E/australianrates(30964): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-25 10:56:45.394 E/australianrates(32571): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-25 10:57:02.420 E/australianrates(  512): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-25 11:00:21.945 E/australianrates( 4007): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-25 11:01:38.999 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11563.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":261.7,"liveStage:revision:verified:ms":70.5,"liveStage:Core asset:downloaded:ms":281.2,"liveStage:Core asset:hash-verified:ms":17.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":304.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":193.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":580.4,"liveStage:Details asset:downloaded:ms":1840.5,"liveStage:Details asset:hash-verified:ms":58.1,"liveStage:Details asset:native-inflated-an…
12-25 11:01:39.001 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:01:39.001 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:01:39.001 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:01:39.001 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:01:39.001 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:01:39.001 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:01:39.001 E/unknown:ReactNative( 4007): _next@1:598318
```

### 140 audit 3 min
```
12-25 11:04:11.787 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"journey-lender-warm","label":"Lender details (warm)","kind":"journey","status":"fail","durationMs":1705.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":703.2,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"warm","expectedPath":"/bank/Credit%20Union%20SA","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":703.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":77.04262399999425,"backgroundSettleMs":738.5,"destinationReadinessMs":77,"backgroundTasks":"Bank response analysis","backMs":33.2,"firstBackMs":33.2,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestina…
12-25 11:04:11.789 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:04:11.789 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:04:11.789 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:04:11.789 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:04:11.789 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:04:11.789 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:04:11.789 E/unknown:ReactNative( 4007): _next@1:598318
```

### 141 audit 5 min
```
12-25 11:05:35.366 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-first-pass.route.market.market.rba.open","label":"route.market: market.rba.open (first-pass)","kind":"journey","status":"fail","durationMs":1950.3,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-1","actionMs":721.8,"preActionWaitMs":169.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modal…
12-25 11:05:35.367 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:05:35.367 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:05:35.367 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:05:35.367 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:05:35.367 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:05:35.367 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:05:35.367 E/unknown:ReactNative( 4007): _next@1:598318
```

### 142 audit 6 min
```
12-25 11:06:41.066 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1380.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_INV%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBef…
12-25 11:06:41.067 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:06:41.067 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:06:41.067 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:06:41.067 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:06:41.067 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:06:41.067 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:06:41.067 E/unknown:ReactNative( 4007): _next@1:598318
```

### 143 audit 7 min
```
12-25 11:07:38.070 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-25 11:07:38.071 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:07:38.071 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:07:38.071 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:07:38.071 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:07:38.071 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:07:38.071 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:07:38.071 E/unknown:ReactNative( 4007): _next@1:598318
```

### 144 audit 9 min
```
12-25 11:09:23.039 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10022.8,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":205.5,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-25 11:09:23.040 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:09:23.040 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:09:23.040 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:09:23.040 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:09:23.040 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:09:23.040 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:09:23.040 E/unknown:ReactNative( 4007): _next@1:598318
```

### 145 audit 10 min
```
12-25 11:11:03.316 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":1713.8,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Judo%20Bank%7C63e5a9e5-f73c-434a-9221-f6f1574e45dd%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan","expectedPath":"/product/Judo%20Bank%7C63e5a9e5-f73c-434a-9221-f6f1574e45dd%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":602.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields"…
12-25 11:11:03.317 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:11:03.317 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:11:03.317 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:11:03.317 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:11:03.317 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:11:03.317 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:11:03.317 E/unknown:ReactNative( 4007): _next@1:598318
```

### 146 audit 11 min
```
12-25 11:11:24.966 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1507,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_INV%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-1…
12-25 11:11:24.967 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:11:24.967 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:11:24.967 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:11:24.967 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:11:24.967 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:11:24.967 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:11:24.967 E/unknown:ReactNative( 4007): _next@1:598318
```

### 147 audit 13 min
```
12-25 11:12:32.699 E/ReactNativeJS( 4007): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2vrc8v-9830faf6eed191e3","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":10016.6,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeou…
12-25 11:12:32.701 E/unknown:ReactNative( 4007): ?anon_0_@1:3964962
12-25 11:12:32.701 E/unknown:ReactNative( 4007): ?anon_0_@1:3970767
12-25 11:12:32.701 E/unknown:ReactNative( 4007): SyntheticError@1:166315
12-25 11:12:32.701 E/unknown:ReactNative( 4007): Wrapper@1:166830
12-25 11:12:32.701 E/unknown:ReactNative( 4007): _callSuper@1:151694
12-25 11:12:32.701 E/unknown:ReactNative( 4007): _construct@1:167178
12-25 11:12:32.701 E/unknown:ReactNative( 4007): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 127 | 9 / 1670 |
| Savings | 6 / 88 | 6 / 630 |
| TD | 9 / 74 | 9 / 568 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 294, bank response unavailable 19
CDR values within rate type and published term: value present 3920, retail scope differs 9, retail scope unverified 15, source payment conflict 11, retail payment corroborated 24, source payment unverified 663, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

