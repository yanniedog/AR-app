# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 10 friction, 7 slower**

- Broken: 19.4 s loading capture window · loading samples at least 17.4 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: Layout moved 2 times after content showed on "restore home loans rates"
- Slower: "back to rates" content 2.7 s to 5.6 s
- Slower: "scroll lenders" reaction from 3.3 s to at least 5.5 s
- Slower: Dropped frames 57% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 53% to 75% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 62% to 86% on "scroll market"
- Slower: "start category switch" content 0.1 s to 2.9 s
- Slower: "open a priced matching account" content 2.8 s to 5.0 s

**Initial Rates readiness:** 30.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #126 /node: 17.2 s loading capture window · loading samples at least 15.2 s apart · 20.3 s without confirming that loading cleared
- #110 /bank-rates: 19.4 s loading capture window · loading samples at least 17.4 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 164 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 26
Baseline 1.0.598
**Audit live: outcome failed | 1191 s | audit log 835270 bytes (audit-log.txt) https://paste.c-net.org/69439fea-be88-3d45-5e50-9027bea89501 | debug log 5111756 bytes read from host https://paste.c-net.org/7e1fe22c-5b89-4973-817a-5a557c7313ad**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12237 | -2662 | 161/241 | 81 | 614 | 1 errors; start 2200ms |
| 2 | open Rates from Market | 3955 | -28328 | 83/129 | 77 | 662 |  |
| 3 | open product | 35 | -19 | 17/27 | 89 | 690 | boot js-start 999792, layout-mounted 1000313, cache-read 1000426, hydrated 1000741, splash-hide 1000741, manifest 1001910, resolved 1001952, core-fetched 1006678, core-saved 1007523, browse-ready 1007587, market-core 1007887, details-start 1011706, rows-prepared 1022032, search-index-idle 1022032, detail-filters-idle 1022032, leading-requested 1022032, last-intent 1022032, last-pricing 1022463, leading-scoped 1025889, leading-page 1025889, pricing-ready 1028720, last-rows 1028720, rates-ready 1030319, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5663, filter-runs 2, filter-rows 36323, filter-yields 25, filter-ms 1182, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 266 |
| 4 | scroll product | 774 | -12 | 32/54 | 69 | 683 |  |
| 5 | scroll open fees and features | 741 | -27 | 35/55 | 73 | 728 |  |
| 6 | scroll open eligibility and constraints | 727 | -2574 | 48/80 | 77 | 751 |  |
| 7 | scroll product sources | 703 | -5 | 14/30 | 61 | 800 |  |
| 8 | scroll past attributes to history | 3256 | +2432 | 27/43 | 69 | 855 |  |
| 9 | back to rates | 2268 | +2223 | 47/73 | 73 | 640 |  |
| 10 | scroll rates 1 | 774 | +19 | 31/51 | 73 | 647 |  |
| 11 | scroll rates 2 | 736 | -46 | 23/38 | 77 | 742 |  |
| 12 | scroll rates back | 687 | -22 |  |  | 746 |  |
| 13 | restore rates list after scrolls | 18 | -9 | 23/39 | 73 | 764 |  |
| 14 | open lenders | 35 | -9802 | 23/28 | 150 | 780 |  |
| 15 | scroll lenders | 755 | -105 | 21/23 | 121 | 757 |  |
| 16 | back from lenders | 32 | -15 | 8/8 | 150 | 749 |  |
| 17 | switch to savings and see a priced account | 39 | -33 | 30/54 | 73 | 749 |  |
| 18 | open savings published catalogue from rates | 34 | -6708 | 19/31 | 113 | 745 |  |
| 19 | back from savings catalogue | 39 | -1 | 20/30 | 105 | 760 |  |
| 20 | switch to term deposits and see a priced offer | 2973 | -324 | 48/79 | 69 | 796 |  |
| 21 | open td published catalogue from rates | 44 | 0 | 22/38 | 93 | 784 |  |
| 22 | back from td catalogue | 32 | -8 | 21/29 | 89 | 818 |  |
| 23 | switch to home loans | 34 | -27 | 6/11 | 93 | 875 |  |
| 24 | open filters | 37 | -31 | 23/28 | 150 | 860 |  |
| 25 | close filters | 42 | -24 | 8/9 | 150 | 828 |  |
| 26 | open market from rates changes | 35 | -24 | 31/56 | 65 | 835 |  |
| 27 | return to rates after changes | 44 | +5 | 16/25 | 93 | 847 |  |
| 28 | open market | 41 | -7 | 20/26 | 97 | 851 |  |
| 29 | open bank behaviour | 33 | -26 | 20/31 | 117 | 863 |  |
| 30 | compare responses to cuts | 34 | -24 | 7/15 | 44 | 856 |  |
| 31 | return from bank behaviour | 36 | -11 | 21/28 | 81 | 857 |  |
| 32 | open bank response fact sheet | 34 | -82 | 26/42 | 93 | 861 |  |
| 33 | verify and dismiss native bank response share | 14 | -3 | 14/22 | 65 | 865 |  |
| 34 | return from bank response fact sheet | 33 | -7 | 15/20 | 81 | 862 |  |
| 35 | open rba | 2638 | +44 | 45/64 | 77 | 876 |  |
| 36 | scroll rba | 797 | +72 | 32/57 | 65 | 869 |  |
| 37 | back from rba | 37 | -10 | 12/16 | 85 | 872 |  |
| 38 | collapse market movers before sharing | 41 | -24 | 9/11 | 85 | 867 |  |
| 39 | open customer benefit ranks | 34 | -38 | 9/11 | 85 | 870 |  |
| 40 | collapse customer benefit before sharing | 37 | -12 | 8/10 | 117 | 868 |  |
| 41 | verify and dismiss native Market changes share | 14 | -2 | 24/32 | 117 | 871 |  |
| 42 | scroll market | 730 | -49 | 32/37 | 97 | 869 |  |
| 43 | open saved | 41 | 0 | 20/37 | 73 | 871 |  |
| 44 | open saved bonus planner | 32 | -15 | 8/14 | 57 | 870 |  |
| 45 | inspect savings switch costs | 37 | -16 | 8/13 | 73 | 871 |  |
| 46 | collapse savings switch costs | 37 | -6 | 8/14 | 48 | 871 |  |
| 47 | return to rates | 33 | -19 | 13/19 | 105 | 852 |  |
| 48 | verify Income Plus rate history | 99 | -2722 | 17/30 | 200 | 492 | 1 errors |
| 49 | start category switch | 13 | -110 | 84/126 | 73 | 494 | boot js-start 1475869, layout-mounted 1476227, hydrated 1477474, splash-hide 1477474, cache-read 1478897, core-ready 1478918, manifest 1482781, resolved 1482899, rows-prepared 1485179, search-index-idle 1485179, detail-filters-idle 1485179, leading-requested 1485179, last-intent 1485179, last-pricing 1486454, leading-scoped 1488429, leading-page 1488429, pricing-ready 1489788, last-rows 1489788, rates-ready 1490327, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2424, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 300, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 99 |
| 50 | open term deposits | 11793 | +7527 | 236/363 | 73 | 543 |  |
| 51 | verify term deposit rates | 798 | -49 | 30/51 | 73 | 539 |  |
| 52 | inspect term deposit quote | 36 | -16 | 20/30 | 93 | 551 |  |
| 53 | return from term deposit quote | 41 | -1 | 13/21 | 93 | 556 |  |
| 54 | restore home loans | 36 | -23062 | 23/28 | 73 | 603 |  |
| 55 | start search from rates | 13 | -5 | 15/25 | 69 | 629 |  |
| 56 | open savings search | 3073 | -3435 | 63/93 | 69 | 560 |  |
| 57 | inspect savings quote | 35 | -15 | 17/31 | 65 | 561 |  |
| 58 | return from savings quote | 40 | -9 | 14/21 | 73 | 633 |  |
| 59 | search Macquarie | 149 | +111 | 61/74 | 150 | 718 |  |
| 60 | verify Macquarie result | 19 | -4544 | 10/15 | 16 | 761 | 1 errors |
| 61 | clear query and restore results | 35 | -14778 | 22/29 | 61 | 783 |  |
| 62 | return from savings search | 2851 | -507 | 49/67 | 69 | 639 |  |
| 63 | start filter rollback | 14 | -3 | 14/20 | 69 | 641 | 29 errors |
| 64 | open mortgage filter draft | 22207 | -149 | 22/24 | 200 | 698 | no settle |
| 65 | close leftover temporary filters | 4704 | -169 |  |  |  |  |
| 66 | start save from rates | 15 | -4 | 17/22 | 125 | 706 |  |
| 67 | open unsaved rate | 37 | -24 | 16/29 | 69 | 713 |  |
| 68 | save a rate | 46 | -16 | 22/22 | 200 | 704 |  |
| 69 | keep alerts off | 41 | -8 | 4/5 | 97 | 704 |  |
| 70 | leave saved product | 33 | -8 | 15/21 | 77 | 721 |  |
| 71 | restart with a saved rate | 9478 | -813 | 120/196 | 81 | 328 | 1 errors; start 2226ms |
| 72 | verify saved rate after restart | 48 | -4454 | 27/46 | 93 | 322 |  |
| 73 | dismiss update before saved product | 12 | -5 |  |  | 321 |  |
| 74 | open product from saved rates | 33 | -10 | 15/28 | 81 | 638 |  |
| 75 | remove saved rate | 41 | -9 | 8/13 | 65 | 641 |  |
| 76 | leave removed product | 33 | -11 | 15/23 | 65 | 641 |  |
| 77 | follow browse rates recovery | 6947 | -16446 | 130/190 | 77 | 669 |  |
| 78 | start compare from rates | 16 | -7015 | 16/28 | 69 | 684 | boot js-start 1685940, layout-mounted 1686529, hydrated 1686673, splash-hide 1686673, cache-read 1691019, core-ready 1691142, market-core 1691474, manifest 1692999, resolved 1693086, post-refresh-wait 1693729, rows-prepared 1749464, search-index-idle 1749464, detail-filters-idle 1749464, leading-requested 1749464, last-intent 1749464, last-pricing 1750658, leading-scoped 1755342, leading-page 1755342, pricing-ready 1757876, last-rows 1757876, rates-ready 1759481, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6626, filter-runs 2, filter-rows 36323, filter-yields 22, filter-ms 1111, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 350 |
| 79 | enter selection mode | 40 | -5 | 10/15 | 57 | 689 |  |
| 80 | select first comparison rate | 37 | -4 | 7/16 | 48 | 693 |  |
| 81 | select second comparison rate | 32 | -29 | 11/16 | 53 | 699 |  |
| 82 | open two-rate comparison | 35 | -9 | 22/34 | 101 | 717 |  |
| 83 | return from two-rate comparison | 34 | -6 | 21/31 | 81 | 723 |  |
| 84 | open savings profile | 12 | -10 | 13/26 | 65 | 643 |  |
| 85 | open savings features | 6589 | -2271 | 17/19 | 200 | 716 |  |
| 86 | require Card access | 36 | -18 | 9/14 | 73 | 748 |  |
| 87 | require PayID | 6572 | -2444 | 12/15 | 97 | 860 |  |
| 88 | require Unlimited transactions | 6537 | -2376 | 11/15 | 81 | 637 |  |
| 89 | require Bill payment | 6535 | -2338 | 13/16 | 81 | 644 |  |
| 90 | save four savings features | 6553 | -2397 | 9/14 | 89 | 746 |  |
| 91 | open savings rate kinds | 42 | +2 | 19/27 | 150 | 726 |  |
| 92 | choose ongoing savings | 43 | +1 | 19/23 | 73 | 733 |  |
| 93 | reconcile saved savings matches | 13 | -6678 | 35/63 | 65 | 744 |  |
| 94 | narrow saved accounts to an empty search | 4399 | -210 | 63/79 | 117 | 743 |  |
| 95 | reset empty savings view | 49 | +1 | 12/19 | 73 | 748 | 1 errors |
| 96 | open a priced matching account | 2257 | +2206 | 26/39 | 81 | 753 |  |
| 97 | restore audit profile | 14 | -1 | 11/24 | 77 | 759 |  |
| 98 | clear audit requirements | 33 | -12 | 31/60 | 69 | 755 |  |
| 99 | leave savings profile | 36 | -11107 | 15/26 | 69 | 768 |  |
| 100 | restore home loans rates | 10505 | +6717 | 197/301 | 81 | 565 | 1 errors; boot js-start 1960283, layout-mounted 1960909, hydrated 1961364, splash-hide 1961364, cache-read 1965905, core-ready 1966071, rows-prepared 1967050, search-index-idle 1967050, detail-filters-idle 1967050, leading-requested 1967050, last-pricing 1967050, leading-scoped 1968806, leading-page 1968806, pricing-ready 1969635, last-rows 1969635, manifest 1969657, resolved 1969679, rates-ready 1969918, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2091, filter-runs 1, filter-rows 12184, filter-yields 4, filter-ms 188, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 30 |
| 101 | cold start | 4007 | -1078 | 31/48 | 200 | 334 | 1 errors; start 1100ms |
| 102 | /browse | 18 | -3306 | 17/23 | 97 | 662 | boot js-start 1979632, layout-mounted 1979812, hydrated 1979812, splash-hide 1979812, cache-read 1981838, core-ready 1981851, market-core 1981891, manifest 1983279, resolved 1983297, post-refresh-wait 1984129, rows-prepared 1994046, search-index-idle 1994046, detail-filters-idle 1994046, leading-requested 1994046, last-intent 1994046, last-pricing 1994335, leading-scoped 1994929, leading-page 1994929, pricing-ready 1995436, last-rows 1995436, rates-ready 1995649, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 755, filter-runs 2, filter-rows 36323, filter-yields 21, filter-ms 111, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 48 |
| 103 | /watchlist | 16 | -2 | 12/17 | 89 | 664 |  |
| 104 | /market | 12 | -6 | 10/17 | 61 | 667 |  |
| 105 | /tools | 87 | +70 | 18/30 | 400 | 266 | 1 errors |
| 106 | /trends | 11 | -5 | 20/35 | 81 | 237 |  |
| 107 | /search | 15 | -2 | 33/47 | 121 | 438 | boot js-start 2020150, layout-mounted 2020317, hydrated 2020317, splash-hide 2020317, cache-read 2022436, core-ready 2022450, rows-prepared 2022680, search-index-idle 2022680, detail-filters-idle 2022680, last-intent 2022680, manifest 2025680, resolved 2025700, post-refresh-wait 2026113, leading-requested 2045632, last-pricing 2045802, leading-scoped 2046856, leading-page 2046856, pricing-ready 2047349, last-rows 2047349, rates-ready 2047494, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1010, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 67, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 25 |
| 108 | /banks | 16 | -13 | 26/33 | 129 | 448 |  |
| 109 | /bank-behaviour | 13 | -3 | 22/34 | 89 | 455 |  |
| 110 | /bank-rates | 21634 | +19419 | 15/26 | 69 | 462 | no settle |
| 111 | /categories | 13 | -4455 | 31/48 | 81 | 508 |  |
| 112 | /catalogue | 8722 | +8707 | 38/55 | 85 | 591 |  |
| 113 | /compare | 13 | -3 | 7/8 | 117 | 484 |  |
| 114 | /matches | 12 | -2350 | 31/46 | 81 | 488 |  |
| 115 | /calculator | 185 | +164 | 18/27 | 200 | 264 | 1 errors |
| 116 | /projections | 7182 | +7165 | 22/30 | 400 | 264 | 2 errors |
| 117 | /profile | 12 | -3 | 12/26 | 53 | 244 |  |
| 118 | /research | 4358 | +4342 | 17/31 | 65 | 321 |  |
| 119 | /rba | 12 | -4 | 12/24 | 113 | 337 |  |
| 120 | /rba-response | 12 | -3 | 15/34 | 69 | 336 |  |
| 121 | /settings | 12 | -4 | 14/28 | 61 | 347 |  |
| 122 | /about | 12 | -3 | 10/25 | 57 | 342 |  |
| 123 | /terms | 12 | -4 | 12/25 | 61 | 343 |  |
| 124 | /privacy | 12 | -5 |  |  | 343 |  |
| 125 | /third-party-notices | 12 | -4 | 10/25 | 61 | 347 |  |
| 126 | /node | 22298 | +22281 | 21/34 | 125 | 673 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 14 | -3 | 32/51 | 81 | 671 |  |
| 128 | /calculation-receipt | 17 | 0 | 12/25 | 61 | 675 |  |
| 129 | /rate-receipt | 13 | -2 | 7/12 | 61 | 679 |  |
| 130 | warm resume | 661 | -175 | 3/5 | 133 | 695 | start 349ms |
| 131 | cold relaunch | 5255 | -1794 | 33/49 | 200 | 333 | 1 errors; start 1367ms |
| 132 | about | 12 | -2247 | 10/23 | 61 | 333 |  |
| 133 | audit screen | 39 | -12 | 106/232 | 61 | 334 |  |
| 134 | audit 1 min | 0 | 0 | 262/324 | 101 | 716 | 80 errors |
| 135 | audit 2 min | 0 |  | 998/1208 | 97 | 864 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 147/162 | 85 | 809 | 80 errors |
| 137 | audit 5 min | 0 |  | 99/106 | 117 | 795 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 852/1021 | 101 | 824 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 321/407 | 93 | 852 | 57 errors |
| 140 | audit 9 min | 0 |  | 653/789 | 101 | 875 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 220/261 | 105 | 887 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 146/160 | 97 | 897 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 652/765 | 105 | 949 | 80 errors |
| 144 | audit 14 min | 0 |  | 246/300 | 97 | 946 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 336/423 | 89 | 957 | 80 errors |
| 146 | audit 17 min | 0 | 0 | 583/717 | 101 | 948 | 80 errors |
| 147 | audit 18 min | 0 |  | 399/497 | 85 | 995 | 80 errors |
| 148 | audit 19 min | 0 |  | 45/61 | 81 | 998 |  |
| 149 | audit finished | 0 | 0 | 76/150 | 61 | 1006 |  |
| 150 | audit result 1 | 0 | 0 | 63/142 | 61 | 1007 |  |
| 151 | audit result 2 | 0 | 0 | 28/57 | 69 | 1005 |  |
| 152 | audit result 3 | 0 | 0 | 29/60 | 61 | 1003 |  |
| 153 | audit result 4 | 0 | 0 | 30/56 | 69 | 1005 |  |
| 154 | audit result 5 | 0 | 0 | 29/58 | 61 | 1006 |  |
| 155 | audit result 6 | 0 | 0 | 16/33 | 57 | 1003 |  |
| 156 | audit result 7 | 0 | 0 | 13/28 | 57 | 1006 |  |
| 157 | audit result 8 | 0 | 0 | 15/27 | 69 | 1007 |  |
| 158 | audit result 9 | 0 | 0 | 11/28 | 57 | 1005 |  |
| 159 | audit result 10 | 0 | 0 | 13/28 | 48 | 1007 |  |
| 160 | audit result 11 | 0 | 0 | 10/28 | 48 | 1005 |  |
| 161 | audit result 12 | 0 | 0 | 12/29 | 57 | 1005 |  |
| 162 | about for debug log | 13 | -21431 | 28/57 | 61 | 967 |  |
| 163 | debug log screen | 14 | -5 | 94/229 | 53 | 958 |  |
| 164 | debug log uploaded | 0 | 0 | 24/33 | 89 | 1164 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23337): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
134 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":91.7,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:4003344)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _next (address at index.android.bundle:1:598318)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3896711)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _throw (address at index.android.bundle:1:598365)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…
134 E/unknown:ReactNative( 3692): console.error: [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":91.7,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:4003344)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _next (address at index.android.bundle:1:598318)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3896711)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _throw (address at index.android.bundle:1:598365)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…, stack:
```

## Errors

### 1 open app
```
12-25 14:13:48.492 E/australianrates(17565): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 14:21:44.305 E/australianrates(23337): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 14:23:35.043 E/FrameTracker(23337): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	... 19 more
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at B3.h.doFrame(SourceFile:1)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.os.Looper.loop(Looper.java:294)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 14:23:55.098 E/unknown:MountItemDispatcher(23337): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-25 14:25:14.477 E/australianrates(26194): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-25 14:29:05.464 E/FrameTracker(26194): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 restore home loans rates
```
12-25 14:29:48.798 E/australianrates(29834): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
12-25 14:30:08.704 E/australianrates(30118): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-25 14:30:49.322 E/australianrates(30712): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-25 14:32:56.634 E/australianrates(32321): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-25 14:33:13.306 E/australianrates(32578): Not starting debugger since process cannot load the jdwp agent.
12-25 14:33:14.509 E/unknown:StateWrapperImpl(32578): Race between StateWrapperImpl destruction and updateState
```

### 131 cold relaunch
```
12-25 14:36:28.960 E/australianrates( 3692): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 1 min
```
12-25 14:37:32.894 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":91.7,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:4003344)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _next (address at index.android.bundle:1:598318)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3896711)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:598060)\\n    at _throw (address at index.android.bundle:1:598365)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.…
12-25 14:37:32.896 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:37:32.896 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:37:32.896 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:37:32.896 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:37:32.896 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:37:32.896 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:37:32.896 E/unknown:ReactNative( 3692): _next@1:598318
```

### 135 audit 2 min
```
12-25 14:38:40.429 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"journey-rates-mortgage-cold","label":"Rates: Home loans (cold)","kind":"journey","status":"fail","durationMs":11021.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":9266.7,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":9266.7,"firstReadyFrameObserved":false,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimitMs":10000,"destinationReadinessMs":9266.7,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeEr…
12-25 14:38:40.430 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:38:40.430 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:38:40.430 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:38:40.430 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:38:40.430 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:38:40.430 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:38:40.430 E/unknown:ReactNative( 3692): _next@1:598318
```

### 136 audit 3 min
```
12-25 14:40:30.904 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.route.rates.search.query.product","label":"route.rates: search.query.product (first-pass)","kind":"journey","status":"fail","durationMs":10020.3,"metrics":{"journeyId":"route.rates.search.query.product","journeyLabel":"route.rates: search.query.product","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.product","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":36.9,"preActionWaitMs":668.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"b…
12-25 14:40:30.905 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:40:30.905 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:40:30.905 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:40:30.905 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:40:30.905 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:40:30.905 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:40:30.905 E/unknown:ReactNative( 3692): _next@1:598318
```

### 137 audit 5 min
```
12-25 14:41:36.295 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10016.6,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":164.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":510.5,"firstReadyFrameObserved":false,"readinessMs":9338.7,"backgroundSettleMs":0,"backgroundUnsettled":true,…
12-25 14:41:36.296 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:41:36.296 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:41:36.296 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:41:36.296 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:41:36.296 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:41:36.296 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:41:36.296 E/unknown:ReactNative( 3692): _next@1:598318
```

### 138 audit 6 min
```
12-25 14:42:16.944 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1476,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":14,"actionRevisionAfter":15,"renderRevisionBefore":"state-22","renderRevisionAfter":"state-28","actionMs":86.2,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-25 14:42:16.945 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:42:16.945 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:42:16.945 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:42:16.945 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:42:16.945 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:42:16.945 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:42:16.945 E/unknown:ReactNative( 3692): _next@1:598318
```

### 139 audit 8 min
```
12-25 14:44:15.593 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":995,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":305.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":25.8,"forwardWorkMs":25.8,"navigationCommitMs":0,"firstReadyFrameMs":25.8,"firstReadyFram…
12-25 14:44:15.595 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:44:15.595 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:44:15.595 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:44:15.595 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:44:15.595 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:44:15.595 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:44:15.595 E/unknown:ReactNative( 3692): _next@1:598318
```

### 140 audit 9 min
```
12-25 14:45:08.678 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":12907.5,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":219.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":38.6,"forwardWorkMs":38.6,"navigationCommitMs":0.1,"firstReadyFrameMs":38.5,"firstReadyFrameObserved":true,"readinessMs":38.5,"backgroundSettleMs":12648.7,…
12-25 14:45:08.679 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:45:08.679 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:45:08.679 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:45:08.679 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:45:08.679 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:45:08.679 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:45:08.679 E/unknown:ReactNative( 3692): _next@1:598318
```

### 141 audit 10 min
```
12-25 14:47:02.977 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-first-pass.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (first-pass)","kind":"journey","status":"fail","durationMs":1487.3,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":239.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":587.2,"forwardWorkMs":587.2,"navigationCommitMs":0,"firstReadyFrameMs":…
12-25 14:47:02.978 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:47:02.978 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:47:02.978 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:47:02.978 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:47:02.978 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:47:02.978 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:47:02.978 E/unknown:ReactNative( 3692): _next@1:598318
```

### 142 audit 11 min
```
12-25 14:48:02.247 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10011.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":671.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-25 14:48:02.249 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:48:02.249 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:48:02.249 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:48:02.249 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:48:02.249 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:48:02.249 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:48:02.249 E/unknown:ReactNative( 3692): _next@1:598318
```

### 143 audit 13 min
```
12-25 14:49:09.482 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":10016.4,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":28,"actionRevisionAfter":29,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.1,"preActionWaitMs":658.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActi…
12-25 14:49:09.483 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:49:09.483 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:49:09.483 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:49:09.483 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:49:09.483 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:49:09.483 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:49:09.483 E/unknown:ReactNative( 3692): _next@1:598318
```

### 144 audit 14 min
```
12-25 14:50:58.111 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (repeat)","kind":"journey","status":"fail","durationMs":1518.8,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Arab%20Bank%20Australia%20Limited%7CESS02%7CRESIDENTIAL_MORTGAGES%7CEssentials%20Home%20Loan%20Special%20Offer","expectedPath":"/product/Arab%20Bank%20Australia%20Limited%7CESS02%7CRESIDENTIAL_MORTGAGES%7CEssentials%20Home%20Loan%20Special%20Offer","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":568.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validatio…
12-25 14:50:58.112 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:50:58.112 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:50:58.112 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:50:58.112 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:50:58.112 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:50:58.112 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:50:58.112 E/unknown:ReactNative( 3692): _next@1:598318
```

### 145 audit 15 min
```
12-25 14:51:31.977 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":981.8,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-25:8557c3076e47…:state-12","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":192.4,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"…
12-25 14:51:31.979 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:51:31.979 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:51:31.979 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:51:31.979 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:51:31.979 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:51:31.979 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:51:31.979 E/unknown:ReactNative( 3692): _next@1:598318
```

### 146 audit 17 min
```
12-25 14:52:28.910 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1317.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Liberty%20Financial%7C7a0122b1-3f9c-4872-87c9-50e886aeff3b%7CRESIDENTIAL_MORTGAGES%7CLow%20doc%20home%20loan","expectedPath":"/product/Liberty%20Financial%7C7a0122b1-3f9c-4872-87c9-50e886aeff3b%7CRESIDENTIAL_MORTGAGES%7CLow%20doc%20home%20loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3…
12-25 14:52:28.912 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:52:28.912 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:52:28.912 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:52:28.912 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:52:28.912 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:52:28.912 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:52:28.912 E/unknown:ReactNative( 3692): _next@1:598318
```

### 147 audit 18 min
```
12-25 14:54:18.360 E/ReactNativeJS( 3692): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my33h8hd-fa5192cf0d47c7be","check":{"id":"deep-repeat.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (repeat)","kind":"journey","status":"fail","durationMs":1435.3,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":563.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":88.6,"forwardWorkMs":88.6,"n…
12-25 14:54:18.361 E/unknown:ReactNative( 3692): ?anon_0_@1:3965723
12-25 14:54:18.361 E/unknown:ReactNative( 3692): ?anon_0_@1:3971528
12-25 14:54:18.361 E/unknown:ReactNative( 3692): SyntheticError@1:166315
12-25 14:54:18.361 E/unknown:ReactNative( 3692): Wrapper@1:166830
12-25 14:54:18.361 E/unknown:ReactNative( 3692): _callSuper@1:151694
12-25 14:54:18.361 E/unknown:ReactNative( 3692): _construct@1:167178
12-25 14:54:18.361 E/unknown:ReactNative( 3692): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 127 | 10 / 1670 |
| Savings | 6 / 88 | 6 / 630 |
| TD | 8 / 74 | 8 / 568 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 294, bank response unavailable 19
CDR values within rate type and published term: value present 4078, retail scope differs 9, retail scope unverified 15, source payment unverified 663, source payment conflict 11, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

