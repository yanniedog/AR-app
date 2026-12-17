# App explorer: 1.0.568 (624)

**Real-use session ATTENTION vs 1.0.566: 0 broken, 7 friction, 5 slower**

- Friction: No reaction for at least 4.9 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: Layout moved 3 times after content showed on "restore home loans rates"
- Slower: "leave removed product" content 2.3 s to 6.9 s
- Slower: "require Unlimited transactions" content 2.7 s to 11.3 s
- Slower: "require Unlimited transactions" reaction from 2.7 s to at least 6.5 s
- Slower: "save four savings features" content 2.5 s to 11.4 s
- Slower: "save four savings features" reaction from 2.5 s to at least 6.5 s

**Initial Rates readiness:** 32.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 161 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 17
Baseline 1.0.566
**Audit live: outcome failed | 764 s | audit log 888501 bytes (audit-log.txt) https://paste.c-net.org/0a19bb43-cff0-49fd-37f8-63962f3da46a | debug log 6107061 bytes read from host https://paste.c-net.org/2410c89d-2c66-0910-c996-612e80490098**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14430 | -4152 | 139/270 | 73 | 587 | 1 errors; start 2078ms |
| 2 | open Rates from Market | 3162 | -5074 | 44/84 | 77 | 532 |  |
| 3 | open product | 36 | -12 | 14/28 | 77 | 556 | boot js-start 747196, layout-mounted 747699, cache-read 747859, hydrated 748077, splash-hide 748077, manifest 749228, resolved 749312, core-fetched 754137, core-saved 754797, market-core 754943, details-start 755040, details-fetched 760277, suitability-built 761287, details-saved 761379, post-refresh-wait 762792, refresh-done 763807, rows-prepared 772337, search-index-idle 772338, detail-filters-idle 772338, leading-requested 772338, last-intent 772338, last-pricing 772826, leading-scoped 774302, leading-page 774302, pricing-ready 779291, last-rows 779291, rates-ready 779548, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 307, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6195, filter-runs 2, filter-rows 37739, filter-yields 21, filter-ms 110, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 4 | scroll product | 717 | -19 | 23/63 | 48 | 547 |  |
| 5 | scroll open fees and features | 728 | -39 | 22/65 | 48 | 548 |  |
| 6 | scroll open eligibility and constraints | 819 | +25 | 51/112 | 65 | 662 |  |
| 7 | scroll product sources | 717 | -16 | 29/75 | 61 | 671 |  |
| 8 | scroll past attributes to history | 730 | -33 | 23/61 | 69 | 686 |  |
| 9 | back to rates | 39 | +4 | 12/25 | 69 | 653 |  |
| 10 | scroll rates 1 | 736 | -20 | 30/60 | 65 | 663 |  |
| 11 | scroll rates 2 | 747 | -83 | 28/60 | 61 | 668 |  |
| 12 | scroll rates back | 691 | -4 |  |  | 665 |  |
| 13 | restore rates list after scrolls | 11 | -2 | 12/27 | 46 | 682 |  |
| 14 | open lenders | 33 | -4455 | 21/28 | 133 | 675 |  |
| 15 | scroll lenders | 808 | -93 | 22/24 | 101 | 673 |  |
| 16 | back from lenders | 45 | +7 | 8/9 | 150 | 677 |  |
| 17 | switch to savings and see a priced account | 37 | -3 | 26/50 | 65 | 696 |  |
| 18 | open savings published catalogue from rates | 33 | -5 | 19/36 | 85 | 692 |  |
| 19 | back from savings catalogue | 41 | +1 | 20/33 | 77 | 714 |  |
| 20 | switch to term deposits and see a priced offer | 2945 | +2903 | 42/86 | 69 | 754 |  |
| 21 | open td published catalogue from rates | 34 | -5 | 22/39 | 89 | 736 |  |
| 22 | back from td catalogue | 32 | -3 | 20/36 | 73 | 774 |  |
| 23 | switch to home loans | 2606 | +2556 | 8/12 | 81 | 845 |  |
| 24 | open filters | 37 | +2 | 25/30 | 93 | 830 |  |
| 25 | close filters | 34 | 0 | 8/10 | 150 | 829 |  |
| 26 | open market from rates changes | 39 | +7 | 22/58 | 65 | 842 |  |
| 27 | return to rates after changes | 36 | +2 | 18/25 | 101 | 851 |  |
| 28 | open market | 33 | 0 | 17/36 | 77 | 853 |  |
| 29 | open bank behaviour | 35 | +4 | 19/38 | 77 | 871 |  |
| 30 | compare responses to cuts | 57 | +25 | 6/14 | 48 | 868 |  |
| 31 | return from bank behaviour | 36 | +6 | 17/33 | 77 | 866 |  |
| 32 | open bank response fact sheet | 48 | +17 | 28/59 | 65 | 874 |  |
| 33 | verify and dismiss native bank response share | 12 | 0 | 10/20 | 150 | 873 |  |
| 34 | return from bank response fact sheet | 42 | +6 | 10/26 | 53 | 876 |  |
| 35 | open rba | 2571 | -6 | 49/90 | 57 | 901 |  |
| 36 | scroll rba | 749 | -32 | 25/64 | 61 | 894 |  |
| 37 | back from rba | 40 | -1 | 8/20 | 65 | 819 |  |
| 38 | collapse market movers before sharing | 34 | -3 | 6/15 | 38 | 815 |  |
| 39 | open customer benefit ranks | 28 | -6 | 5/16 | 48 | 817 |  |
| 40 | collapse customer benefit before sharing | 30 | -6 | 6/14 | 44 | 816 |  |
| 41 | verify and dismiss native Market changes share | 12 | -2 | 23/63 | 65 | 819 |  |
| 42 | scroll market | 773 | +31 | 25/52 | 69 | 817 |  |
| 43 | open saved | 36 | 0 | 14/34 | 61 | 821 |  |
| 44 | open saved bonus planner | 38 | -12 | 8/15 | 48 | 819 |  |
| 45 | inspect savings switch costs | 32 | -9 | 5/14 | 65 | 820 |  |
| 46 | collapse savings switch costs | 36 | -3 | 7/15 | 46 | 820 |  |
| 47 | return to rates | 34 | -2 | 17/27 | 85 | 828 |  |
| 48 | verify Income Plus rate history | 2867 | +70 | 17/30 | 250 | 321 | 1 errors |
| 49 | start category switch | 38 | -58 | 65/122 | 73 | 412 |  |
| 50 | open term deposits | 2845 | -3095 | 57/109 | 65 | 534 | boot js-start 1197801, layout-mounted 1198093, hydrated 1198346, splash-hide 1198346, cache-read 1200811, core-ready 1200828, manifest 1204303, resolved 1204334, details-cache-read 1206707, suitability-built 1206708, post-refresh-wait 1206802, rows-prepared 1209689, search-index-idle 1209690, detail-filters-idle 1209690, leading-requested 1209690, last-intent 1209690, last-pricing 1210116, leading-scoped 1212991, leading-page 1212991, pricing-ready 1217984, last-rows 1217984, rates-ready 1218209, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 145, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7084, filter-runs 2, filter-rows 37739, filter-yields 5, filter-ms 89, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 23 |
| 51 | verify term deposit rates | 757 | -23 | 38/70 | 61 | 515 |  |
| 52 | inspect term deposit quote | 38 | 0 | 19/29 | 81 | 516 |  |
| 53 | return from term deposit quote | 36 | -2 | 14/23 | 69 | 515 |  |
| 54 | restore home loans | 36 | -3050 | 16/25 | 69 | 607 |  |
| 55 | start search from rates | 13 | -2 | 12/28 | 44 | 620 |  |
| 56 | open savings search | 41 | -1 | 28/50 | 69 | 624 |  |
| 57 | inspect savings quote | 75 | +39 | 15/33 | 77 | 593 |  |
| 58 | return from savings quote | 36 | -4 | 11/24 | 61 | 591 |  |
| 59 | search Macquarie | 160 | +39 | 54/73 | 133 | 604 |  |
| 60 | verify Macquarie result | 14 | -1 | 10/15 | 16 | 593 | 1 errors |
| 61 | clear query and restore results | 36 | -8 | 19/35 | 65 | 606 |  |
| 62 | return from savings search | 32 | -5 | 14/20 | 61 | 613 |  |
| 63 | start filter rollback | 14 | 0 | 15/29 | 48 | 629 | 29 errors |
| 64 | open mortgage filter draft | 35 | +2 | 22/25 | 150 | 623 |  |
| 65 | select fixed in draft | 44 | +9 | 10/13 | 69 | 620 |  |
| 66 | discard unsaved filter draft | 35 | -1 | 8/9 | 121 | 622 |  |
| 67 | verify fixed was not applied | 35 | -12 | 22/27 | 150 | 627 |  |
| 68 | close verified filter draft | 36 | -2 | 8/10 | 121 | 626 |  |
| 69 | start save from rates | 14 | 0 | 1/1 | 16 | 623 |  |
| 70 | open unsaved rate | 39 | +1 | 16/29 | 73 | 637 |  |
| 71 | save a rate | 80 | +40 | 25/28 | 150 | 632 |  |
| 72 | keep alerts off | 34 | 0 | 5/5 | 200 | 632 |  |
| 73 | leave saved product | 33 | -2 | 13/26 | 48 | 637 |  |
| 74 | restart with a saved rate | 6177 | -2298 | 101/201 | 73 | 331 | 1 errors; start 1897ms |
| 75 | verify saved rate after restart | 33 | -1 | 22/46 | 85 | 333 |  |
| 76 | dismiss update before saved product | 12 | 0 |  |  | 333 |  |
| 77 | open product from saved rates | 35 | 0 | 16/27 | 113 | 453 |  |
| 78 | remove saved rate | 34 | -28 | 6/15 | 46 | 474 |  |
| 79 | leave removed product | 4398 | +4364 | 13/26 | 57 | 488 |  |
| 80 | follow browse rates recovery | 3908 | -7005 | 64/120 | 65 | 559 |  |
| 81 | start compare from rates | 15 | +1 | 16/31 | 57 | 580 | boot js-start 1382947, layout-mounted 1383406, hydrated 1383625, splash-hide 1383625, cache-read 1388182, core-ready 1388209, market-core 1388348, manifest 1389467, resolved 1389493, post-refresh-wait 1390152, details-cache-read 1431842, suitability-built 1431843, rows-prepared 1449300, search-index-idle 1449300, detail-filters-idle 1449300, leading-requested 1449300, last-intent 1449300, last-pricing 1450431, leading-scoped 1452470, leading-page 1452470, pricing-ready 1457326, last-rows 1457326, rates-ready 1457657, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 327, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6457, filter-runs 2, filter-rows 37739, filter-yields 22, filter-ms 134, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 38 |
| 82 | enter selection mode | 35 | -27 | 9/14 | 48 | 585 |  |
| 83 | select first comparison rate | 42 | +7 | 9/15 | 53 | 583 |  |
| 84 | select second comparison rate | 37 | +3 | 8/14 | 57 | 582 |  |
| 85 | open two-rate comparison | 34 | -2262 | 20/32 | 97 | 604 |  |
| 86 | return from two-rate comparison | 41 | +10 | 19/33 | 65 | 605 |  |
| 87 | open savings profile | 13 | +1 | 9/26 | 57 | 602 |  |
| 88 | open savings features | 38 | 0 | 19/24 | 200 | 598 |  |
| 89 | require Card access | 34 | -3 | 11/16 | 77 | 637 |  |
| 90 | require PayID | 4346 | -4606 | 11/16 | 69 | 643 |  |
| 91 | require Unlimited transactions | 8664 | +8630 | 11/16 | 61 | 644 |  |
| 92 | require Bill payment | 8581 | -157 | 12/16 | 93 | 673 |  |
| 93 | save four savings features | 8652 | +8620 | 11/17 | 85 | 677 |  |
| 94 | open savings rate kinds | 38 | -8723 | 21/24 | 133 | 666 |  |
| 95 | choose ongoing savings | 50 | +9 | 14/20 | 105 | 671 |  |
| 96 | reconcile saved savings matches | 16 | -4417 | 32/69 | 65 | 684 |  |
| 97 | narrow saved accounts to an empty search | 4488 | +4405 | 51/69 | 93 | 692 |  |
| 98 | reset empty savings view | 39 | -1 | 22/30 | 69 | 685 | 1 errors |
| 99 | open a priced matching account | 37 | -2 | 20/32 | 65 | 697 |  |
| 100 | restore audit profile | 13 | -1 | 11/27 | 53 | 692 |  |
| 101 | clear audit requirements | 35 | -9 | 24/62 | 57 | 691 |  |
| 102 | leave savings profile | 40 | -8682 | 12/25 | 61 | 711 |  |
| 103 | restore home loans rates | 13105 | +13002 | 236/463 | 69 | 371 | 1 errors; boot js-start 1648559, layout-mounted 1648848, hydrated 1649109, splash-hide 1649109, cache-read 1654588, core-ready 1654681, rows-prepared 1655469, search-index-idle 1655469, detail-filters-idle 1655469, leading-requested 1655469, last-pricing 1655469, leading-scoped 1659362, leading-page 1659362, manifest 1660023, resolved 1660123, pricing-ready 1660187, last-rows 1660187, rates-ready 1660594, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4061, filter-runs 2, filter-rows 37739, filter-yields 8, filter-ms 158, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 74 |
| 104 | cold start | 4024 | -293 | 30/50 | 250 | 318 | 1 errors; start 1275ms |
| 105 | /browse | 22 | -18 | 19/32 | 77 | 444 | boot js-start 1672237, layout-mounted 1672377, hydrated 1672458, splash-hide 1672458, cache-read 1674308, core-ready 1674320, market-core 1674361, manifest 1675034, resolved 1675061, post-refresh-wait 1676574, rows-prepared 1686118, search-index-idle 1686118, detail-filters-idle 1686118, leading-requested 1686118, last-intent 1686118, last-pricing 1686388, leading-scoped 1687004, leading-page 1687004, pricing-ready 1687403, last-rows 1687403, rates-ready 1687595, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 741, filter-runs 2, filter-rows 37739, filter-yields 15, filter-ms 82, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 39 |
| 106 | /watchlist | 13 | 0 | 9/21 | 53 | 512 |  |
| 107 | /market | 2186 | -17 | 15/40 | 46 | 552 |  |
| 108 | /tools | 2648 | -135 | 16/32 | 250 | 294 | 1 errors |
| 109 | /trends | 13 | 0 | 16/33 | 53 | 226 |  |
| 110 | /search | 14 | -35 | 31/48 | 133 | 450 | boot js-start 1714106, layout-mounted 1714261, hydrated 1714261, splash-hide 1714261, cache-read 1716157, core-ready 1716169, rows-prepared 1716381, search-index-idle 1716381, detail-filters-idle 1716381, last-intent 1716381, manifest 1719550, resolved 1719572, post-refresh-wait 1719932, leading-requested 1739267, last-pricing 1739407, leading-scoped 1740477, leading-page 1740477, pricing-ready 1740906, last-rows 1740906, rates-ready 1741183, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 777, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 96, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 68 |
| 111 | /banks | 17 | -1 | 26/34 | 150 | 548 |  |
| 112 | /bank-behaviour | 13 | -1 | 21/36 | 81 | 590 |  |
| 113 | /bank-rates | 13 | -2163 | 14/29 | 65 | 612 |  |
| 114 | /categories | 12 | -2 | 33/51 | 85 | 628 |  |
| 115 | /catalogue | 16 | +3 | 24/47 | 101 | 627 |  |
| 116 | /compare | 26 | +13 | 15/18 | 105 | 626 |  |
| 117 | /matches | 14 | +1 | 20/41 | 77 | 627 |  |
| 118 | /calculator | 3422 | +3344 | 21/38 | 200 | 213 | 1 errors |
| 119 | /projections | 12 | -7370 | 12/27 | 125 | 290 |  |
| 120 | /profile | 12 | -1 | 10/26 | 46 | 314 |  |
| 121 | /research | 12 | -7 | 15/34 | 61 | 347 |  |
| 122 | /rba | 11 | -2 | 12/27 | 65 | 343 |  |
| 123 | /rba-response | 12 | 0 | 18/37 | 65 | 355 |  |
| 124 | /settings | 12 | -1 | 22/48 | 48 | 385 |  |
| 125 | /about | 12 | -3 | 12/27 | 57 | 391 |  |
| 126 | /terms | 12 | -1 | 10/26 | 57 | 387 |  |
| 127 | /privacy | 12 | -1 | 1/2 | 16 | 397 |  |
| 128 | /third-party-notices | 12 | 0 | 11/27 | 57 | 383 |  |
| 129 | /node | 2603 | +416 | 31/50 | 117 | 487 | boot js-start 1818247, layout-mounted 1818401, hydrated 1818495, splash-hide 1818495, cache-read 1820184, core-ready 1820197, manifest 1823452, resolved 1823491, post-refresh-wait 1824343, rows-prepared 1955799, search-index-idle 1955799, detail-filters-idle 1955799, leading-requested 1955799, last-intent 1955799, pricing-ready 1956533, last-catalogue 1956533, details-cache-read 1961239, suitability-built 1961239, rates-ready 1961353, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 0 |
| 130 | /passthrough | 2228 | +54 | 34/58 | 89 | 506 |  |
| 131 | /calculation-receipt | 12 | 0 | 11/29 | 69 | 504 |  |
| 132 | /rate-receipt | 16 | +4 | 6/12 | 61 | 526 |  |
| 133 | warm resume | 722 | -411 | 4/6 | 97 | 509 |  |
| 134 | cold relaunch | 3998 | -154 | 27/48 | 200 | 321 | 1 errors; start 1111ms |
| 135 | about | 13 | 0 | 11/25 | 57 | 317 |  |
| 136 | audit screen | 31 | -6 | 74/249 | 48 | 319 |  |
| 137 | audit 0 min | 0 | 0 | 23/29 | 77 | 632 |  |
| 138 | audit 2 min | 0 | 0 | 1356/1697 | 93 | 1052 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 729/906 | 97 | 1118 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 1242/1563 | 93 | 1284 | 80 errors |
| 141 | audit 7 min | 0 | 0 | 815/1030 | 93 | 1309 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 828/1059 | 89 | 1498 | 80 errors |
| 143 | audit 10 min | 0 | 0 | 317/418 | 85 | 1555 | 80 errors |
| 144 | audit 11 min | 0 | 0 | 49/65 | 34 | 1328 |  |
| 145 | audit 12 min | 0 | 0 | 120/175 | 48 | 1459 |  |
| 146 | audit finished | 0 | 0 | 86/198 | 61 | 1491 |  |
| 147 | audit result 1 | 0 | 0 |  |  | 1489 |  |
| 148 | audit result 2 | 0 | 0 |  |  | 1489 |  |
| 149 | audit result 3 | 0 | 0 |  |  | 1492 |  |
| 150 | audit result 4 | 0 | 0 |  |  | 1490 |  |
| 151 | audit result 5 | 0 | 0 |  |  | 1493 |  |
| 152 | audit result 6 | 0 | 0 |  |  | 1491 |  |
| 153 | audit result 7 | 0 | 0 |  |  | 1491 |  |
| 154 | audit result 8 | 0 | 0 |  |  | 1494 |  |
| 155 | audit result 9 | 0 | 0 |  |  | 1492 |  |
| 156 | audit result 10 | 0 | 0 |  |  | 1495 |  |
| 157 | audit result 11 | 0 | 0 |  |  | 1492 |  |
| 158 | audit result 12 | 0 | 0 |  |  | 1493 |  |
| 159 | about for debug log | 17 | +1 | 9/27 | 46 | 1520 |  |
| 160 | debug log screen | 19 | -2 | 78/246 | 46 | 1369 |  |
| 161 | debug log uploaded | 0 | 0 | 27/34 | 89 | 1555 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21465): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9360 for commandId: blur
```

## Errors

### 1 open app
```
12-17 08:37:15.461 E/australianrates(15792): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 08:44:46.058 E/australianrates(21465): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 08:46:24.981 E/FrameTracker(21465): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	... 19 more
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at B3.h.doFrame(SourceFile:1)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.os.Looper.loop(Looper.java:294)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 08:46:43.470 E/unknown:MountItemDispatcher(21465): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 08:47:51.199 E/australianrates(24290): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-17 08:51:36.497 E/FrameTracker(24290): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-17 08:52:16.563 E/australianrates(27889): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold start
```
12-17 08:52:40.974 E/australianrates(28199): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 08:53:22.952 E/australianrates(28821): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 08:55:07.004 E/australianrates(30215): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-17 08:58:23.636 E/australianrates(32684): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 08:59:36.158 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9961.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":299.5,"liveStage:revision:verified:ms":49.9,"liveStage:Core asset:downloaded:ms":294,"liveStage:Core asset:hash-verified:ms":5.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":283.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":161.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":702,"liveStage:Details asset:downloaded:ms":1386.4,"liveStage:Details asset:hash-verified:ms":41.3,"liveStage:Details asset:native-inflated-and-text…
12-17 08:59:36.159 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 08:59:36.159 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 08:59:36.159 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 08:59:36.159 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 08:59:36.159 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 08:59:36.159 E/unknown:ReactNative(32684): _construct@1:167050
12-17 08:59:36.159 E/unknown:ReactNative(32684): _next@1:598190
```

### 139 audit 4 min
```
12-17 09:02:12.062 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":2109.8,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":375.8,"preActionWaitMs":154.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"r…
12-17 09:02:12.063 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 09:02:12.063 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 09:02:12.063 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 09:02:12.063 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 09:02:12.063 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 09:02:12.063 E/unknown:ReactNative(32684): _construct@1:167050
12-17 09:02:12.063 E/unknown:ReactNative(32684): _next@1:598190
```

### 140 audit 5 min
```
12-17 09:03:22.361 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1029.9,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":204.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":166.8,"forwardWorkMs":166.8,"navigationCommitMs":0,"firstReadyFrameMs":166.7,"firstRea…
12-17 09:03:22.363 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 09:03:22.363 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 09:03:22.363 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 09:03:22.363 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 09:03:22.363 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 09:03:22.363 E/unknown:ReactNative(32684): _construct@1:167050
12-17 09:03:22.363 E/unknown:ReactNative(32684): _next@1:598190
```

### 141 audit 7 min
```
12-17 09:05:37.197 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":3461.2,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-30","actionMs":167.9,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-17 09:05:37.199 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 09:05:37.199 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 09:05:37.199 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 09:05:37.199 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 09:05:37.199 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 09:05:37.199 E/unknown:ReactNative(32684): _construct@1:167050
12-17 09:05:37.199 E/unknown:ReactNative(32684): _next@1:598190
```

### 142 audit 8 min
```
12-17 09:07:08.113 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1294.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7C4f86dc3e-4af2-40a4-adcf-210d341f538f%7CTERM_DEPOSITS%7CTeen%20Plus","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"re…
12-17 09:07:08.115 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 09:07:08.115 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 09:07:08.115 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 09:07:08.115 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 09:07:08.115 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 09:07:08.115 E/unknown:ReactNative(32684): _construct@1:167050
12-17 09:07:08.115 E/unknown:ReactNative(32684): _next@1:598190
```

### 143 audit 10 min
```
12-17 09:08:36.945 E/ReactNativeJS(32684): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxrbvm0t-5bd0fce3ba851ef3","check":{"id":"deep-repeat.redirect.onboarding.redirect.onboarding.verify","label":"redirect.onboarding: redirect.onboarding.verify (repeat)","kind":"journey","status":"fail","durationMs":1233.3,"metrics":{"journeyId":"redirect.onboarding.redirect.onboarding.verify","journeyLabel":"redirect.onboarding: redirect.onboarding.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.onboarding","semanticActionId":"redirect.onboarding.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":101.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":436.1,"forwardWorkMs":436.1,"navigationCommitMs":33…
12-17 09:08:36.946 E/unknown:ReactNative(32684): ?anon_0_@1:3955505
12-17 09:08:36.946 E/unknown:ReactNative(32684): ?anon_0_@1:3961310
12-17 09:08:36.946 E/unknown:ReactNative(32684): SyntheticError@1:166187
12-17 09:08:36.946 E/unknown:ReactNative(32684): Wrapper@1:166702
12-17 09:08:36.946 E/unknown:ReactNative(32684): _callSuper@1:151566
12-17 09:08:36.946 E/unknown:ReactNative(32684): _construct@1:167050
12-17 09:08:36.946 E/unknown:ReactNative(32684): _next@1:598190
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 9 / 85 | 10 / 634 |

Visible tier observations: matched 56
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 350
CDR values within rate type and published term: value present 4946, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

