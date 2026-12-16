# App explorer: 1.0.544 (600)

**Real-use session FAIL vs 1.0.538: 1 broken, 12 friction, 38 slower**

- Broken: 96% dropped frames on "narrow saved accounts to an empty search"
- Friction: Spinner 19.1 s on "open app"
- Friction: Nothing to read for 10.0 s on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 6.8 s after "follow browse rates recovery"
- Friction: No reaction for at least 7.0 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 9.0 s after "require PayID"
- Friction: No reaction for at least 11.2 s after "require Bill payment"
- Friction: No reaction for at least 11.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 11.2 s after "leave savings profile"
- Slower: Dropped frames 62% to 80% on "open app"
- Slower: Dropped frames 68% to 83% on "open Rates from Market"
- Slower: Dropped frames 48% to 69% on "scroll product"
- Slower: Dropped frames 52% to 67% on "scroll open fees and features"
- Slower: Dropped frames 49% to 68% on "scroll open eligibility and constraints"
- Slower: Dropped frames 50% to 75% on "scroll product sources"
- Slower: Dropped frames 54% to 70% on "scroll past attributes to history"
- Slower: Dropped frames 59% to 80% on "scroll rates 1"
- Slower: Dropped frames 45% to 67% on "restore rates list after scrolls"
- Slower: Dropped frames 72% to 91% on "open lenders"
- Slower: Dropped frames 66% to 84% on "switch to savings and see a priced account"
- Slower: Dropped frames 59% to 76% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 61% to 81% on "open td published catalogue from rates"
- Slower: Dropped frames 59% to 78% on "return to rates after changes"
- Slower: Dropped frames 43% to 79% on "open market"
- Slower: Dropped frames 69% to 86% on "return from bank behaviour"
- Slower: Dropped frames 52% to 77% on "return from bank response fact sheet"
- Slower: Dropped frames 52% to 71% on "scroll rba"
- Slower: Dropped frames 46% to 64% on "scroll market"
- Slower: Dropped frames 48% to 63% on "open saved"
- Slower: Dropped frames 50% to 84% on "return to rates"
- Slower: Dropped frames 62% to 82% on "start category switch"
- Slower: Dropped frames 58% to 78% on "verify term deposit rates"
- Slower: Dropped frames 56% to 76% on "inspect term deposit quote"
- Slower: Dropped frames 58% to 74% on "return from savings quote"
- Slower: Dropped frames 68% to 87% on "open mortgage filter draft"
- Slower: Dropped frames 56% to 79% on "verify saved rate after restart"
- Slower: "dismiss update before saved product" content 0.0 s to 2.2 s
- Slower: "follow browse rates recovery" content 6.0 s to 13.6 s
- Slower: Dropped frames 58% to 78% on "start compare from rates"
- Slower: Dropped frames 69% to 92% on "return from two-rate comparison"
- Slower: "return from two-rate comparison" content 2.3 s to 11.5 s
- Slower: "return from two-rate comparison" reaction from 2.3 s to at least 7.0 s
- Slower: Dropped frames 54% to 73% on "open savings profile"
- Slower: Dropped frames 78% to 95% on "choose ongoing savings"
- Slower: Dropped frames 47% to 81% on "reconcile saved savings matches"
- Slower: Dropped frames 56% to 74% on "restore audit profile"
- Slower: "restore home loans rates" content 0.0 s to 5.1 s

**Initial Rates readiness:** 113.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode full | 167 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 22
Baseline 1.0.538
**Audit live: outcome failed | 1153 s | audit log 895633 bytes (audit-log.txt) https://paste.c-net.org/97c109a0-2ed7-f0d0-182e-5c332a72add6 | debug log 6001220 bytes read from host https://paste.c-net.org/af5b9416-ec3d-31ec-ff5f-e7b3b5e37b7c**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 25031 | +11586 | 260/326 | 97 | 458 | 1 errors; start 2832ms |
| 2 | open Rates from Market | 8697 | +8662 | 158/190 | 101 | 460 |  |
| 3 | open product | 51 | +17 | 16/25 | 105 | 560 |  |
| 4 | scroll product | 840 | +103 | 41/59 | 85 | 530 |  |
| 5 | scroll open fees and features | 767 | -23 | 33/49 | 77 | 511 |  |
| 6 | scroll open eligibility and constraints | 783 | -15 | 34/50 | 73 | 511 |  |
| 7 | scroll product sources | 3587 | +2843 | 56/75 | 81 | 557 |  |
| 8 | scroll past attributes to history | 765 | -21 | 30/43 | 89 | 627 |  |
| 9 | back to rates | 51 | +18 | 16/22 | 81 | 627 |  |
| 10 | scroll rates 1 | 3634 | +2883 | 49/61 | 93 | 624 | boot js-start 999019, layout-mounted 999660, cache-read 999736, hydrated 999885, splash-hide 999885, manifest 1001244, resolved 1001661, core-fetched 1010411, core-saved 1011432, details-start 1011777, details-fetched 1019960, suitability-built 1021380, post-refresh-wait 1022477, rows-prepared 1031088, search-index-idle 1031088, detail-filters-idle 1031088, leading-requested 1031088, last-intent 1031088, last-pricing 1031869, leading-scoped 1038231, leading-page 1038231, details-saved 1041720, refresh-done 1046278, pricing-ready 1112614, last-rows 1112614, rates-ready 1112890, pricing-starts 2, pricing-cand-ms 2, pricing-resolve-ms 0, pricing-yields 322, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 22575, filter-runs 1, filter-rows 12748, filter-yields 3, filter-ms 85, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 34 |
| 11 | scroll rates 2 | 844 | -4696 | 28/38 | 89 | 626 |  |
| 12 | scroll rates back | 706 | +14 |  |  | 620 |  |
| 13 | restore rates list after scrolls | 19 | +7 | 32/48 | 77 | 650 |  |
| 14 | open lenders | 100 | +66 | 21/23 | 150 | 643 |  |
| 15 | scroll lenders | 875 | -12 | 19/20 | 150 | 639 |  |
| 16 | back from lenders | 53 | -6582 | 8/8 | 150 | 651 |  |
| 17 | switch to savings and see a priced account | 82 | +50 | 37/44 | 101 | 662 |  |
| 18 | open savings published catalogue from rates | 70 | +33 | 22/33 | 113 | 657 |  |
| 19 | back from savings catalogue | 53 | +12 | 19/27 | 150 | 677 |  |
| 20 | switch to term deposits and see a priced offer | 57 | +18 | 58/76 | 93 | 701 |  |
| 21 | open td published catalogue from rates | 55 | +16 | 26/32 | 105 | 689 |  |
| 22 | back from td catalogue | 46 | +4 | 21/27 | 133 | 707 |  |
| 23 | switch to home loans | 2767 | +416 | 11/14 | 81 | 755 |  |
| 24 | open filters | 80 | +42 | 20/22 | 150 | 751 |  |
| 25 | close filters | 49 | +14 | 8/10 | 200 | 750 |  |
| 26 | open market from rates changes | 48 | +11 | 28/43 | 89 | 760 |  |
| 27 | return to rates after changes | 55 | +23 | 18/23 | 89 | 771 |  |
| 28 | open market | 63 | +17 | 27/34 | 105 | 775 |  |
| 29 | open bank behaviour | 51 | +10 | 22/32 | 101 | 780 |  |
| 30 | compare responses to cuts | 50 | +13 | 8/14 | 44 | 723 |  |
| 31 | return from bank behaviour | 51 | +10 | 24/28 | 117 | 720 |  |
| 32 | open bank response fact sheet | 53 | +10 | 40/54 | 101 | 723 |  |
| 33 | verify and dismiss native bank response share | 8406 | +8393 | 24/34 | 77 | 753 |  |
| 34 | return from bank response fact sheet | 47 | +14 | 17/22 | 85 | 727 |  |
| 35 | open rba | 56 | -2512 | 17/23 | 77 | 759 |  |
| 36 | scroll rba | 860 | +156 | 36/51 | 85 | 737 |  |
| 37 | back from rba | 57 | +17 | 12/18 | 65 | 738 |  |
| 38 | collapse market movers before sharing | 52 | +13 | 10/12 | 65 | 735 |  |
| 39 | open customer benefit ranks | 48 |  | 32/53 | 73 | 737 |  |
| 40 | collapse customer benefit before sharing | 49 | -2 | 6/12 | 53 | 736 |  |
| 41 | verify and dismiss native Market changes share | 20 | +8 | 8/8 | 300 | 751 |  |
| 42 | scroll market | 773 | +28 | 14/22 | 73 | 736 |  |
| 43 | open saved | 44 | +9 | 19/30 | 101 | 737 |  |
| 44 | open saved bonus planner | 58 |  | 9/13 | 61 | 737 |  |
| 45 | inspect savings switch costs | 69 |  | 9/11 | 81 | 738 |  |
| 46 | collapse savings switch costs | 49 |  | 11/13 | 81 | 739 |  |
| 47 | return to rates | 61 | +28 | 21/25 | 125 | 744 |  |
| 48 | verify Income Plus rate history | 19 | -36 | 16/22 | 85 | 759 |  |
| 49 | start category switch | 19 | +5 | 41/50 | 97 | 768 |  |
| 50 | open term deposits | 52 | +14 | 8/11 | 65 | 777 |  |
| 51 | verify term deposit rates | 765 | +74 | 39/50 | 89 | 774 |  |
| 52 | inspect term deposit quote | 53 | -6589 | 19/25 | 69 | 786 |  |
| 53 | return from term deposit quote | 55 | +13 | 13/22 | 73 | 787 |  |
| 54 | restore home loans | 2762 | +2720 | 18/26 | 69 | 812 |  |
| 55 | start search from rates | 18 | -1 | 24/35 | 89 | 819 |  |
| 56 | open savings search | 54 | +17 | 10/13 | 69 | 824 |  |
| 57 | inspect savings quote | 64 | +27 | 21/28 | 73 | 829 |  |
| 58 | return from savings quote | 44 | +10 | 17/23 | 65 | 832 |  |
| 59 | search Macquarie | 83 | -16 | 83/94 | 150 | 857 |  |
| 60 | verify Macquarie result | 17 | +4 | 13/16 | 16 | 844 | 2 errors |
| 61 | clear query and restore results | 2850 | +2790 | 48/59 | 93 | 868 |  |
| 62 | return from savings search | 2479 | +2440 | 15/21 | 61 | 899 |  |
| 63 | start filter rollback | 19 | +5 | 33/48 | 81 | 945 | 29 errors |
| 64 | open mortgage filter draft | 59 | +17 | 20/23 | 125 | 922 |  |
| 65 | select fixed in draft | 45 | +11 | 10/12 | 121 | 923 |  |
| 66 | discard unsaved filter draft | 46 | +9 | 8/8 | 250 | 927 |  |
| 67 | verify fixed was not applied | 48 | +14 | 20/22 | 150 | 937 |  |
| 68 | close verified filter draft | 44 | +11 | 8/9 | 200 | 929 |  |
| 69 | start save from rates | 18 | +5 | 3/3 | 17 | 803 |  |
| 70 | open unsaved rate | 61 | +3 | 17/25 | 81 | 807 |  |
| 71 | save a rate | 48 | +9 | 25/28 | 250 | 804 |  |
| 72 | keep alerts off | 46 | +15 | 5/5 | 133 | 802 |  |
| 73 | leave saved product | 48 | +9 | 15/22 | 77 | 810 |  |
| 74 | restart with a saved rate | 7120 | +1965 | 63/87 | 105 | 255 | 1 errors; start 6363ms |
| 75 | verify saved rate after restart | 97 | -30 | 41/52 | 105 | 263 |  |
| 76 | dismiss update before saved product | 57 | +44 | 3/3 | 42 | 269 |  |
| 77 | open product from saved rates | 4557 | +4520 | 18/24 | 117 | 369 |  |
| 78 | remove saved rate | 61 | -4406 | 8/10 | 53 | 404 |  |
| 79 | leave removed product | 45 | +6 | 11/22 | 73 | 421 |  |
| 80 | follow browse rates recovery | 13700 | +13665 | 106/132 | 89 | 490 |  |
| 81 | start compare from rates | 21 | +7 | 18/23 | 89 | 555 | boot js-start 1546752, layout-mounted 1547262, hydrated 1548216, cache-read 1549297, core-ready 1550134, splash-hide 1550196, manifest 1552317, resolved 1553311, post-refresh-wait 1553649, details-cache-read 1590474, suitability-built 1590474, rows-prepared 1603178, search-index-idle 1603178, detail-filters-idle 1603178, leading-requested 1603178, last-intent 1603178, last-pricing 1605064, leading-scoped 1607862, leading-page 1607862, pricing-ready 1615846, last-rows 1615846, rates-ready 1616179, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 175, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9954, filter-runs 1, filter-rows 12748, filter-yields 4, filter-ms 89, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 25 |
| 82 | enter selection mode | 51 | +16 | 11/14 | 73 | 566 |  |
| 83 | select first comparison rate | 64 | +28 | 11/15 | 77 | 573 |  |
| 84 | select second comparison rate | 46 | +16 | 10/15 | 81 | 563 |  |
| 85 | open two-rate comparison | 53 | -4392 | 22/30 | 133 | 576 |  |
| 86 | return from two-rate comparison | 9406 | +9374 | 24/26 | 97 | 582 |  |
| 87 | open savings profile | 19 | +6 | 16/22 | 77 | 572 |  |
| 88 | open savings features | 75 | +37 | 16/17 | 300 | 569 |  |
| 89 | require Card access | 56 | +18 | 13/13 | 121 | 581 |  |
| 90 | require PayID | 11292 | +241 | 12/14 | 109 | 638 |  |
| 91 | require Unlimited transactions | 59 | +24 | 12/14 | 93 | 638 |  |
| 92 | require Bill payment | 13477 | +2421 | 11/15 | 101 | 621 |  |
| 93 | save four savings features | 47 | +14 | 11/16 | 133 | 610 |  |
| 94 | open savings rate kinds | 13795 | +2822 | 20/23 | 150 | 641 |  |
| 95 | choose ongoing savings | 59 | +19 | 20/21 | 109 | 638 |  |
| 96 | reconcile saved savings matches | 7320 | +2950 | 43/53 | 85 | 656 |  |
| 97 | narrow saved accounts to an empty search | 27 | -64 | 86/90 | 150 | 654 |  |
| 98 | reset empty savings view | 69 | +21 | 26/32 | 81 | 658 |  |
| 99 | open a priced matching account | 47 | +9 | 22/33 | 73 | 671 | 1 errors |
| 100 | restore audit profile | 18 | +5 | 17/23 | 77 | 677 |  |
| 101 | clear audit requirements | 47 | +15 | 31/54 | 81 | 673 |  |
| 102 | leave savings profile | 13496 | +2584 | 13/23 | 85 | 671 |  |
| 103 | restore home loans rates | 2870 | +2855 | 115/151 | 93 | 691 |  |
| 104 | cold start | 5147 | +1120 | 31/43 | 81 | 258 | 1 errors; start 4491ms |
| 105 | /browse | 23 | -7 | 23/28 | 117 | 376 | boot js-start 1805505, layout-mounted 1805690, hydrated 1806378, cache-read 1807393, core-ready 1808182, splash-hide 1808244, manifest 1809804, resolved 1810488, post-refresh-wait 1810621, rows-prepared 1818880, search-index-idle 1818880, detail-filters-idle 1818880, leading-requested 1818880, last-intent 1818880, last-pricing 1819338, leading-scoped 1820310, leading-page 1820310, pricing-ready 1821054, last-rows 1821054, rates-ready 1821590, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1092, filter-runs 2, filter-rows 37629, filter-yields 9, filter-ms 249, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 54 |
| 106 | /watchlist | 30 | +17 | 13/18 | 81 | 448 |  |
| 107 | /market | 6783 | +315 | 23/31 | 77 | 544 |  |
| 108 | /tools | 102 | -17 | 18/27 | 400 | 214 | 1 errors |
| 109 | /trends | 20 | +8 | 19/29 | 150 | 232 |  |
| 110 | /search | 17 | -11 | 39/48 | 109 | 373 | boot js-start 1855110, layout-mounted 1855295, hydrated 1855435, cache-read 1857054, core-ready 1857846, rows-prepared 1858164, search-index-idle 1858164, detail-filters-idle 1858164, last-intent 1858164, splash-hide 1858170, manifest 1860567, resolved 1860932, post-refresh-wait 1861636, leading-requested 1879794, last-pricing 1880357, leading-scoped 1881558, leading-page 1881558, pricing-ready 1882502, last-rows 1882502, rates-ready 1882675, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1421, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12748, filter-yields 3, filter-ms 73, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 24 |
| 111 | /banks | 30 | +16 | 27/36 | 125 | 482 |  |
| 112 | /bank-behaviour | 19 | +7 | 24/30 | 121 | 492 |  |
| 113 | /bank-rates | 4584 | +201 | 21/29 | 77 | 568 |  |
| 114 | /categories | 29 | +16 | 27/33 | 105 | 556 |  |
| 115 | /catalogue | 18 | +6 | 32/44 | 105 | 575 |  |
| 116 | /compare | 19 | +7 | 12/14 | 129 | 561 |  |
| 117 | /matches | 19 | +6 | 35/42 | 113 | 564 |  |
| 118 | /calculator | 77 | -25 | 26/30 | 150 | 250 | 2 errors |
| 119 | /projections | 3646 | +199 | 10/15 | 450 | 248 | 1 errors |
| 120 | /profile | 18 | +6 | 16/19 | 150 | 214 |  |
| 121 | /research | 23 | +8 | 25/28 | 93 | 318 |  |
| 122 | /rba | 57 | +41 | 14/22 | 117 | 321 |  |
| 123 | /rba-response | 20 | +7 | 24/32 | 81 | 357 |  |
| 124 | /settings | 20 | +6 | 29/40 | 77 | 357 |  |
| 125 | /about | 19 | +7 | 15/20 | 77 | 351 |  |
| 126 | /terms | 19 | +7 | 18/22 | 89 | 352 |  |
| 127 | /privacy | 17 | +5 |  |  | 346 |  |
| 128 | /third-party-notices | 18 | +7 | 15/20 | 77 | 375 |  |
| 129 | /node | 4546 | +4532 | 30/43 | 133 | 446 | boot js-start 1980052, layout-mounted 1980261, hydrated 1980552, cache-read 1982107, core-ready 1982904, splash-hide 1982989, manifest 1984570, resolved 1984733, post-refresh-wait 1984968, rows-prepared 2085243, search-index-idle 2085243, detail-filters-idle 2085243, leading-requested 2085243, last-intent 2085243, pricing-ready 2086252, last-catalogue 2086252, details-cache-read 2093513, suitability-built 2093513, rates-ready 2093637, pricing-starts 1 |
| 130 | /passthrough | 23 | +9 |  |  | 465 |  |
| 131 | /calculation-receipt | 90 | +78 | 38/48 | 113 | 456 |  |
| 132 | /rate-receipt | 18 | +5 | 4/8 | 85 | 476 |  |
| 133 | warm resume | 648 | -364 | 5/5 | 133 | 466 |  |
| 134 | cold relaunch | 4878 | +1090 | 34/41 | 200 | 222 | 1 errors; start 4486ms |
| 135 | about | 19 | +6 | 15/19 | 200 | 209 |  |
| 136 | audit screen | 50 | +18 | 125/196 | 73 | 326 |  |
| 137 | audit 0 min | 0 | 0 | 27/29 | 113 | 783 |  |
| 138 | audit 2 min | 0 | 0 | 1184/1306 | 125 | 988 | 80 errors |
| 139 | audit 3 min | 0 |  | 459/492 | 121 | 1083 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 728/817 | 117 | 1131 | 80 errors |
| 141 | audit 6 min | 0 | 0 | 405/451 | 109 | 1238 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 175/197 | 121 | 1158 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 861/935 | 129 | 1170 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 260/282 | 117 | 1201 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 757/842 | 121 | 1413 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 543/619 | 117 | 1336 | 80 errors |
| 147 | audit 14 min | 0 |  | 136/143 | 125 | 1391 | 80 errors |
| 148 | audit 15 min | 0 | 0 | 523/584 | 129 | 1354 | 80 errors |
| 149 | audit 16 min | 0 | 0 | 417/464 | 121 | 1397 | 80 errors |
| 150 | audit 18 min | 0 | 0 | 171/201 | 53 | 1282 |  |
| 151 | audit 19 min | 0 |  | 32/42 | 89 | 1444 |  |
| 152 | audit finished | 0 | 0 | 91/133 | 81 | 1427 |  |
| 153 | audit result 1 | 0 | 0 |  |  | 1424 |  |
| 154 | audit result 2 | 0 | 0 |  |  | 1422 |  |
| 155 | audit result 3 | 0 | 0 |  |  | 1430 |  |
| 156 | audit result 4 | 0 | 0 |  |  | 1423 |  |
| 157 | audit result 5 | 0 | 0 |  |  | 1423 |  |
| 158 | audit result 6 | 0 | 0 |  |  | 1427 |  |
| 159 | audit result 7 | 0 | 0 |  |  | 1425 |  |
| 160 | audit result 8 | 0 | 0 |  |  | 1425 |  |
| 161 | audit result 9 | 0 | 0 |  |  | 1428 |  |
| 162 | audit result 10 | 0 | 0 |  |  | 1425 |  |
| 163 | audit result 11 | 0 | 0 |  |  | 1425 |  |
| 164 | audit result 12 | 0 | 0 |  |  | 1428 |  |
| 165 | about for debug log | 20 | +6 | 22/35 | 61 | 1275 |  |
| 166 | debug log screen | 23 | +6 | 124/200 | 69 | 1280 |  |
| 167 | debug log uploaded | 0 | 0 | 25/32 | 121 | 1526 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(16401): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 31996 for commandId: blur
```

## Errors

### 1 open app
```
12-16 12:18:25.560 E/australianrates(16401): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-16 12:26:22.054 E/FrameTracker(16401): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-16 12:26:25.163 E/FrameTracker(16401): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	... 19 more
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at B3.h.doFrame(SourceFile:1)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.os.Looper.loop(Looper.java:294)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 12:26:40.414 E/unknown:MountItemDispatcher(16401): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-16 12:27:32.929 E/australianrates(23234): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-16 12:31:07.130 E/FrameTracker(23234): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-16 12:31:53.132 E/australianrates(26504): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-16 12:32:42.853 E/australianrates(27117): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-16 12:34:29.880 E/australianrates(28404): Not starting debugger since process cannot load the jdwp agent.
12-16 12:34:34.399 E/SurfaceSyncGroup(28404): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 119 /projections
```
12-16 12:34:47.580 E/australianrates(28633): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-16 12:37:25.788 E/australianrates(30625): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-16 12:38:39.881 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12331.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":346.6,"liveStage:revision:verified:ms":50,"liveStage:Core asset:downloaded:ms":298.7,"liveStage:Core asset:hash-verified:ms":17.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":529.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":242.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":726.8,"liveStage:Details asset:downloaded:ms":2107.3,"liveStage:Details asset:hash-verified:ms":71.8,"liveStage:Details asset:native-inflated-…
12-16 12:38:39.883 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:38:39.883 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:38:39.883 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:38:39.883 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:38:39.883 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:38:39.883 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:38:39.883 E/unknown:ReactNative(30625): _next@1:597090
```

### 139 audit 3 min
```
12-16 12:40:57.175 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6917.1,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-29","actionMs":0.3,"preActionWaitMs":1.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-16 12:40:57.177 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:40:57.177 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:40:57.177 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:40:57.177 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:40:57.177 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:40:57.177 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:40:57.177 E/unknown:ReactNative(30625): _next@1:597090
```

### 140 audit 5 min
```
12-16 12:42:13.894 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-first-pass.route.market.market.response.open","label":"route.market: market.response.open (first-pass)","kind":"journey","status":"fail","durationMs":1996.1,"metrics":{"journeyId":"route.market.market.response.open","journeyLabel":"route.market: market.response.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.response.open","depth":1,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-1","actionMs":505.4,"preActionWaitMs":277.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-16 12:42:13.896 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:42:13.896 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:42:13.896 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:42:13.896 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:42:13.896 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:42:13.896 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:42:13.896 E/unknown:ReactNative(30625): _next@1:597090
```

### 141 audit 6 min
```
12-16 12:43:34.546 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1318.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Queensland%20Country%20Bank%7C81%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Package%20Fixed%20Rate","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter"…
12-16 12:43:34.547 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:43:34.547 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:43:34.547 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:43:34.547 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:43:34.547 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:43:34.547 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:43:34.547 E/unknown:ReactNative(30625): _next@1:597090
```

### 142 audit 7 min
```
12-16 12:44:42.749 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1715.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Queensland%20Country%20Bank%7C81%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Package%20Fixed%20Rate","expectedPath":"/product/Queensland%20Country%20Bank%7C81%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Package%20Fixed%20Rate","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter"…
12-16 12:44:42.751 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:44:42.751 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:44:42.751 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:44:42.751 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:44:42.751 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:44:42.751 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:44:42.751 E/unknown:ReactNative(30625): _next@1:597090
```

### 143 audit 8 min
```
12-16 12:45:46.578 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10077.6,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter":"2026-12-16:d1dc12611c2b…:3:0:0:0:0","actionMs":9413.9,"preActionWaitMs":1.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":…
12-16 12:45:46.580 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:45:46.580 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:45:46.580 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:45:46.580 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:45:46.580 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:45:46.580 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:45:46.580 E/unknown:ReactNative(30625): _next@1:597090
```

### 144 audit 10 min
```
12-16 12:47:24.566 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":6986.5,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":26,"actionRevisionAfter":27,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":0.2,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-16 12:47:24.568 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:47:24.568 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:47:24.568 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:47:24.568 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:47:24.568 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:47:24.568 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:47:24.568 E/unknown:ReactNative(30625): _next@1:597090
```

### 145 audit 11 min
```
12-16 12:48:30.543 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (repeat)","kind":"journey","status":"fail","durationMs":9899.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":45,"actionRevisionAfter":46,"renderRevisionBefore":"state-20","renderRevisionAfter":"state-26","actionMs":110,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQuietWindowA…
12-16 12:48:30.545 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:48:30.545 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:48:30.545 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:48:30.545 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:48:30.545 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:48:30.545 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:48:30.545 E/unknown:ReactNative(30625): _next@1:597090
```

### 146 audit 13 min
```
12-16 12:49:45.223 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.sample.catalogue.3.product.lender.open","label":"sample.catalogue.3: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":3028.2,"metrics":{"journeyId":"sample.catalogue.3.product.lender.open","journeyLabel":"sample.catalogue.3: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Bankwest","expectedPath":"/bank/Bankwest","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"Bankwest|d10438974ab8…|TRANS_AND_SAVINGS_ACCOUNTS|Bankwest Easy Saver:9:settled:history-deferred","renderRevisionAfter":"Bankwest|d10438974ab8…|TRANS_AND_SAVINGS_ACCOUNTS|Bankwest Easy Saver:9:settle…
12-16 12:49:45.251 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:49:45.251 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:49:45.251 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:49:45.251 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:49:45.251 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:49:45.251 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:49:45.251 E/unknown:ReactNative(30625): _next@1:597090
```

### 147 audit 14 min
```
12-16 12:51:17.527 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1760.7,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Queensland%20Country%20Bank%7C81%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Package%20Fixed%20Rate","expectedPath":"/product/Queensland%20Country%20Bank%7C81%7CRESIDENTIAL_MORTGAGES%7CHome%20Loan-Package%20Fixed%20Rate","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter":"2026-12-16…
12-16 12:51:17.529 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:51:17.529 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:51:17.529 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:51:17.529 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:51:17.529 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:51:17.529 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:51:17.529 E/unknown:ReactNative(30625): _next@1:597090
```

### 148 audit 15 min
```
12-16 12:52:01.784 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":9988,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSafe…
12-16 12:52:01.792 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:52:01.792 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:52:01.792 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:52:01.792 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:52:01.792 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:52:01.792 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:52:01.792 E/unknown:ReactNative(30625): _next@1:597090
```

### 149 audit 16 min
```
12-16 12:53:24.512 E/ReactNativeJS(30625): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq49erv-b281557e060f2426","check":{"id":"deep-repeat.redirect.catalogue.redirect.catalogue.verify","label":"redirect.catalogue: redirect.catalogue.verify (repeat)","kind":"journey","status":"fail","durationMs":3044.2,"metrics":{"journeyId":"redirect.catalogue.redirect.catalogue.verify","journeyLabel":"redirect.catalogue: redirect.catalogue.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.catalogue","semanticActionId":"redirect.catalogue.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":107.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2229.6,"forwardWorkMs":2229.6,"navigationCommitMs":1986.7,"fi…
12-16 12:53:24.514 E/unknown:ReactNative(30625): ?anon_0_@1:3887883
12-16 12:53:24.514 E/unknown:ReactNative(30625): ?anon_0_@1:3893688
12-16 12:53:24.514 E/unknown:ReactNative(30625): SyntheticError@1:165123
12-16 12:53:24.514 E/unknown:ReactNative(30625): Wrapper@1:165638
12-16 12:53:24.514 E/unknown:ReactNative(30625): _callSuper@1:150511
12-16 12:53:24.514 E/unknown:ReactNative(30625): _construct@1:165986
12-16 12:53:24.514 E/unknown:ReactNative(30625): _next@1:597090
```
**Rate evidence: findings** · Published edition app-payload-2026-12-16-r000002 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 136 | 8 / 1850 |
| Savings | 6 / 96 | 6 / 708 |
| TD | 6 / 82 | 6 / 592 |

Visible tier observations: matched 49
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 7
Direct bank CDR product checks: read 340
CDR values within rate type and published term: value present 5493, value absent 27, retail scope differs 9, retail scope unverified 15, source payment conflict 3, source payment unverified 318, unmatched scope 6
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

