# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 5 broken, 9 friction, 7 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.6 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "select second comparison rate"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: Settle budget exceeded on "open mortgage filter draft" · destination verified afterwards
- Friction: "select second comparison rate again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "scroll rates back" content 0.7 s to 5.6 s
- Slower: "inspect savings quote" content 2.7 s to 6.8 s
- Slower: "return from two-rate comparison" content 2.3 s to 4.8 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 10.5 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 4.4 s

**Initial Rates readiness:** 30.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #124 /node: 17.7 s loading capture window · loading samples at least 15.7 s apart · 20.3 s without confirming that loading cleared
- #108 /bank-rates: 20.0 s loading capture window · loading samples at least 15.7 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #124 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 162 steps | crashes 0 | step failures 2 | settle timeouts 5 | steps with JS/native errors 23
Baseline 1.0.604
**Audit live: outcome failed | 1148 s | audit log 829518 bytes (audit-log.txt) https://paste.c-net.org/6510dc85-f11d-3fd4-607e-ac6d77da2794 | debug log 5611029 bytes read from host https://paste.c-net.org/2b9c1f48-88d7-ee02-b00b-a3a697678684**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13944 | +2409 | 149/244 | 85 | 576 | 1 errors; start 2334ms |
| 2 | open Rates from Market | 3319 | +48 | 58/106 | 77 | 623 |  |
| 3 | open product | 41 | +6 | 15/25 | 73 | 647 | boot js-start 1033345, layout-mounted 1033945, cache-read 1034173, hydrated 1034382, splash-hide 1034382, manifest 1034966, resolved 1035189, core-fetched 1039798, core-saved 1041016, browse-ready 1041054, market-core 1041247, details-start 1044367, rows-prepared 1057212, search-index-idle 1057212, detail-filters-idle 1057212, leading-requested 1057212, last-intent 1057212, last-pricing 1057568, leading-scoped 1060170, leading-page 1060170, pricing-ready 1062496, last-rows 1062496, rates-ready 1063711, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4428, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 902, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 197 |
| 4 | scroll product | 779 | +48 | 30/57 | 73 | 648 |  |
| 5 | scroll open fees and features | 803 | +78 | 30/55 | 61 | 681 |  |
| 6 | scroll open eligibility and constraints | 825 | +75 | 47/82 | 77 | 847 |  |
| 7 | scroll product sources | 762 | +12 | 27/58 | 69 | 593 |  |
| 8 | scroll past attributes to history | 725 | -2501 | 25/61 | 69 | 612 |  |
| 9 | back to rates | 43 | -2313 | 26/51 | 57 | 604 |  |
| 10 | scroll rates 1 | 714 | -88 | 31/51 | 77 | 741 |  |
| 11 | scroll rates 2 | 724 | -1 | 17/34 | 53 | 735 |  |
| 12 | scroll rates back | 3020 | +2316 | 9/17 | 65 | 721 |  |
| 13 | restore rates list after scrolls | 14 | -1 | 27/45 | 65 | 760 |  |
| 14 | open lenders | 44 | +6 | 20/27 | 150 | 733 |  |
| 15 | scroll lenders | 782 | +32 | 18/20 | 150 | 748 |  |
| 16 | back from lenders | 42 | +3 | 8/11 | 89 | 742 |  |
| 17 | switch to savings and see a priced account | 53 | +14 | 29/51 | 69 | 754 |  |
| 18 | open savings published catalogue from rates | 44 | +10 | 20/36 | 109 | 748 |  |
| 19 | back from savings catalogue | 51 | +10 | 20/29 | 93 | 767 |  |
| 20 | switch to term deposits and see a priced offer | 2952 | +2915 | 40/73 | 65 | 812 |  |
| 21 | open td published catalogue from rates | 43 | +6 | 24/37 | 97 | 791 |  |
| 22 | back from td catalogue | 45 | +11 | 23/31 | 93 | 765 |  |
| 23 | switch to home loans | 48 | +14 | 6/8 | 117 | 790 |  |
| 24 | open filters | 39 | +2 | 24/27 | 125 | 822 |  |
| 25 | close filters | 48 | +15 | 8/10 | 300 | 778 |  |
| 26 | open market from rates changes | 46 | +6 | 28/49 | 73 | 786 |  |
| 27 | return to rates after changes | 42 | +9 | 18/27 | 73 | 799 |  |
| 28 | open market | 45 | +3 | 21/34 | 101 | 803 |  |
| 29 | open bank behaviour | 56 | +24 | 21/35 | 97 | 818 |  |
| 30 | compare responses to other RBA direction | 790 |  | 27/52 | 69 | 806 |  |
| 31 | return from bank behaviour | 42 | +5 | 20/33 | 69 | 813 |  |
| 32 | open bank response fact sheet | 44 | +9 | 25/53 | 69 | 812 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 10/16 | 150 | 810 |  |
| 34 | return from bank response fact sheet | 38 | +2 | 11/23 | 77 | 813 |  |
| 35 | open rba | 41 | -2677 | 37/63 | 53 | 829 |  |
| 36 | scroll rba | 751 | -34 | 26/55 | 65 | 821 |  |
| 37 | back from rba | 39 | -4 | 9/19 | 69 | 823 |  |
| 38 | collapse market movers before sharing | 42 | +9 | 8/13 | 57 | 819 |  |
| 39 | open customer benefit ranks | 47 | +17 | 8/13 | 73 | 821 |  |
| 40 | collapse customer benefit before sharing | 37 | +4 | 8/14 | 48 | 820 |  |
| 41 | verify and dismiss native Market changes share | 15 | +2 | 23/59 | 48 | 823 |  |
| 42 | scroll market | 724 | +20 | 21/44 | 61 | 821 |  |
| 43 | open saved | 39 | +5 | 18/33 | 65 | 824 |  |
| 44 | open saved bonus planner | 41 | +8 | 8/14 | 57 | 823 |  |
| 45 | inspect savings switch costs | 54 | +17 | 8/12 | 48 | 824 |  |
| 46 | collapse savings switch costs | 48 | +17 | 8/13 | 53 | 824 |  |
| 47 | return to rates | 37 | +5 | 12/19 | 77 | 811 |  |
| 48 | verify Income Plus rate history | 190 | -2763 | 18/28 | 200 | 411 | 1 errors |
| 49 | start category switch | 16 | -6 | 48/94 | 73 | 418 | boot js-start 1501917, layout-mounted 1502285, hydrated 1503394, splash-hide 1503394, cache-read 1505016, core-ready 1505035, manifest 1508662, resolved 1508754, rows-prepared 1514028, search-index-idle 1514028, detail-filters-idle 1514028, leading-requested 1514028, last-intent 1514028, last-pricing 1514949, leading-scoped 1516094, leading-page 1516094, pricing-ready 1517162, last-rows 1517162, rates-ready 1517570, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1740, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 227, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 84 |
| 50 | open term deposits | 3075 | -3190 | 82/145 | 69 | 454 |  |
| 51 | verify term deposit rates | 795 | +58 | 30/54 | 65 | 466 |  |
| 52 | inspect term deposit quote | 45 | +6 | 21/31 | 73 | 478 |  |
| 53 | return from term deposit quote | 42 | +6 | 12/23 | 73 | 483 |  |
| 54 | restore home loans | 43 | +11 | 17/30 | 73 | 620 |  |
| 55 | start search from rates | 16 | +3 | 64/113 | 73 | 535 |  |
| 56 | open savings search | 48 | -2895 | 16/32 | 57 | 511 |  |
| 57 | inspect savings quote | 4587 | +4551 | 18/25 | 97 | 531 |  |
| 58 | return from savings quote | 40 | +4 | 12/23 | 69 | 530 |  |
| 59 | search Macquarie | 51 | -8863 | 58/69 | 133 | 562 |  |
| 60 | verify Macquarie result | 16 | +2 | 14/16 | 32 | 553 | 1 errors |
| 61 | clear query and restore results | 46 | -3 | 22/36 | 65 | 571 |  |
| 62 | return from savings search | 2737 | -263 | 45/71 | 69 | 616 |  |
| 63 | start filter rollback | 18 | +3 | 14/26 | 53 | 615 | 29 errors |
| 64 | open mortgage filter draft | 22342 | +37 | 23/26 | 200 | 614 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4762 | +179 |  |  |  |  |
| 66 | start save from rates | 16 | -1 | 12/15 | 150 | 619 |  |
| 67 | open unsaved rate | 41 | -17 | 16/29 | 77 | 630 |  |
| 68 | save a rate | 41 | +6 | 22/29 | 200 | 622 |  |
| 69 | keep alerts off | 41 | +11 | 3/4 | 121 | 622 |  |
| 70 | leave saved product | 40 | +8 | 14/22 | 69 | 613 |  |
| 71 | restart with a saved rate | 8403 | -952 | 130/213 | 77 | 329 | 1 errors; start 1854ms |
| 72 | verify saved rate after restart | 39 | +4 | 26/53 | 73 | 323 |  |
| 73 | dismiss update before saved product | 14 | +2 |  |  | 326 |  |
| 74 | open product from saved rates | 36 | +5 | 14/27 | 93 | 609 |  |
| 75 | remove saved rate | 43 | +10 | 8/15 | 48 | 613 |  |
| 76 | leave removed product | 43 | +10 | 18/22 | 77 | 613 |  |
| 77 | follow browse rates recovery | 3626 | -1165 | 69/120 | 73 | 645 |  |
| 78 | start compare from rates | 15 | +3 | 15/22 | 65 | 656 | boot js-start 1707770, layout-mounted 1708182, hydrated 1708301, splash-hide 1708301, cache-read 1713281, core-ready 1713306, market-core 1713438, manifest 1714681, resolved 1714913, post-refresh-wait 1716091, rows-prepared 1771939, search-index-idle 1771939, detail-filters-idle 1771939, leading-requested 1771939, last-intent 1771939, last-pricing 1772910, leading-scoped 1775139, leading-page 1775139, pricing-ready 1777042, last-rows 1777042, rates-ready 1778070, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3468, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 634, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 225 |
| 79 | enter selection mode | 39 | +3 | 8/18 | 40 | 663 |  |
| 80 | select first comparison rate | 37 | +4 | 10/18 | 44 | 668 |  |
| 81 | select second comparison rate | 22402 | +22371 | 41/67 | 73 | 577 | no settle; 1 UI dump failures |
| 82 | select second comparison rate again | 44 |  | 11/17 | 69 | 676 |  |
| 83 | open two-rate comparison | 43 | +3 | 20/32 | 101 | 665 |  |
| 84 | return from two-rate comparison | 2341 | +2305 | 20/28 | 93 | 673 |  |
| 85 | open savings profile | 15 | -1 | 13/25 | 61 | 670 |  |
| 86 | open savings features | 41 | -6507 | 18/21 | 150 | 674 |  |
| 87 | require Card access | 43 | +12 | 12/16 | 65 | 672 |  |
| 88 | require PayID | 8908 | +2345 | 10/14 | 150 | 677 |  |
| 89 | require Unlimited transactions | 4560 | -2024 | 10/14 | 85 | 661 |  |
| 90 | require Bill payment | 6719 | +259 | 12/16 | 77 | 671 |  |
| 91 | save four savings features | 4534 | -1981 | 12/16 | 81 | 657 |  |
| 92 | open savings rate kinds | 36 | +4 | 21/26 | 150 | 639 |  |
| 93 | choose ongoing savings | 44 | +5 | 15/20 | 113 | 643 |  |
| 94 | reconcile saved savings matches | 22332 | +22310 | 28/55 | 61 | 675 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 15 | +3 | 10/25 | 48 | 657 |  |
| 96 | clear audit requirements | 45 | +15 | 25/64 | 61 | 647 |  |
| 97 | leave savings profile | 6635 | +6601 | 20/37 | 69 | 664 |  |
| 98 | restore home loans rates | 18 | -7780 | 42/85 | 65 | 689 |  |
| 99 | cold start | 4336 | -13732 | 33/54 | 150 | 313 | 1 errors; start 1260ms |
| 100 | /browse | 16 | +3 | 15/28 | 89 | 616 | boot js-start 2039720, layout-mounted 2039882, hydrated 2039902, splash-hide 2039902, cache-read 2041830, core-ready 2041841, market-core 2041881, manifest 2042591, resolved 2042613, post-refresh-wait 2044062, rows-prepared 2053747, search-index-idle 2053747, detail-filters-idle 2053747, leading-requested 2053747, last-intent 2053747, last-pricing 2053995, leading-scoped 2054534, leading-page 2054534, pricing-ready 2055098, last-rows 2055098, rates-ready 2055299, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 815, filter-runs 2, filter-rows 34851, filter-yields 17, filter-ms 98, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 39 |
| 101 | /watchlist | 16 | 0 | 12/17 | 57 | 623 |  |
| 102 | /market | 16 | +3 | 11/18 | 57 | 626 |  |
| 103 | /tools | 2531 | +2518 | 17/27 | 350 | 250 | 1 errors |
| 104 | /trends | 15 | 0 | 15/29 | 125 | 226 |  |
| 105 | /search | 20 | +4 | 28/42 | 121 | 420 | boot js-start 2080364, layout-mounted 2080504, hydrated 2080636, splash-hide 2080636, cache-read 2082354, core-ready 2082366, rows-prepared 2082584, search-index-idle 2082584, detail-filters-idle 2082584, last-intent 2082584, manifest 2085485, resolved 2085513, post-refresh-wait 2085937, leading-requested 2105675, last-pricing 2105770, leading-scoped 2106669, leading-page 2106669, pricing-ready 2107137, last-rows 2107137, rates-ready 2107254, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1120, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 48, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 15 |
| 106 | /banks | 15 | +3 | 29/43 | 73 | 418 |  |
| 107 | /bank-behaviour | 17 | +3 | 19/30 | 101 | 419 |  |
| 108 | /bank-rates | 22190 | +22178 | 19/32 | 61 | 459 | no settle |
| 109 | /categories | 2212 | +2196 | 22/44 | 77 | 607 |  |
| 110 | /catalogue | 16 | +4 | 31/48 | 93 | 601 |  |
| 111 | /compare | 15 | +2 | 14/16 | 129 | 607 |  |
| 112 | /matches | 32 | +19 | 29/51 | 77 | 589 |  |
| 113 | /calculator | 196 | +184 | 17/28 | 250 | 267 | 1 errors |
| 114 | /projections | 7260 | +7247 | 15/29 | 250 | 269 | 1 errors |
| 115 | /profile | 15 | +3 | 9/23 | 48 | 257 |  |
| 116 | /research | 2211 | +2169 | 15/32 | 53 | 313 |  |
| 117 | /rba | 14 | +2 | 12/24 | 109 | 323 |  |
| 118 | /rba-response | 13 | 0 | 21/39 | 73 | 328 |  |
| 119 | /settings | 17 | +4 | 11/27 | 65 | 343 |  |
| 120 | /about | 15 | +3 | 10/25 | 61 | 341 |  |
| 121 | /terms | 15 | +3 | 12/24 | 65 | 344 |  |
| 122 | /privacy | 14 | +2 |  |  | 343 |  |
| 123 | /third-party-notices | 14 | +2 | 9/25 | 46 | 338 |  |
| 124 | /node | 22352 | +22339 | 15/30 | 150 | 630 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 125 | /passthrough | 17 | +5 | 35/54 | 77 | 635 |  |
| 126 | /calculation-receipt | 18 | +6 | 13/25 | 61 | 399 |  |
| 127 | /rate-receipt | 4479 | +4467 | 5/10 | 61 | 468 |  |
| 128 | warm resume | 907 | -41 | 5/5 | 150 | 471 | start 410ms |
| 129 | cold relaunch | 4340 | +177 | 31/52 | 125 | 324 | 1 errors; start 1214ms |
| 130 | about | 14 | +1 | 7/23 | 44 | 322 |  |
| 131 | audit screen | 44 | +10 | 92/237 | 48 | 327 |  |
| 132 | audit 0 min | 0 | 0 | 23/26 | 97 | 699 |  |
| 133 | audit 2 min | 0 |  | 1154/1436 | 97 | 1073 | 80 errors |
| 134 | audit 4 min | 0 | 0 | 180/201 | 93 | 989 | 80 errors |
| 135 | audit 5 min | 0 |  | 331/378 | 105 | 1000 | 80 errors |
| 136 | audit 6 min | 0 | 0 | 794/985 | 97 | 1209 | 80 errors |
| 137 | audit 7 min | 0 | 0 | 80/98 | 89 | 1069 | 19 errors |
| 138 | audit 8 min | 0 |  | 439/544 | 97 | 1062 | 80 errors |
| 139 | audit 10 min | 0 | 0 | 391/475 | 105 | 1095 | 80 errors |
| 140 | audit 11 min | 0 |  | 131/145 | 93 | 1100 | 80 errors |
| 141 | audit 12 min | 0 | 0 | 325/379 | 109 | 1133 | 80 errors |
| 142 | audit 13 min | 0 | 0 | 801/998 | 97 | 1214 | 80 errors |
| 143 | audit 14 min | 0 | 0 | 99/116 | 89 | 1221 | 19 errors |
| 144 | audit 16 min | 0 |  | 718/861 | 97 | 1184 | 80 errors |
| 145 | audit 17 min | 0 |  | 251/318 | 61 | 1230 | 80 errors |
| 146 | audit 18 min | 0 |  | 59/80 | 69 | 1299 |  |
| 147 | audit finished | 0 | 0 | 78/193 | 53 | 1304 |  |
| 148 | audit result 1 | 0 | 0 | 83/210 | 61 | 1308 |  |
| 149 | audit result 2 | 0 | 0 | 21/63 | 53 | 1302 |  |
| 150 | audit result 3 | 0 | 0 | 25/60 | 57 | 1305 |  |
| 151 | audit result 4 | 0 | 0 | 20/60 | 57 | 1304 |  |
| 152 | audit result 5 | 0 | 0 | 27/57 | 65 | 1303 |  |
| 153 | audit result 6 | 0 | 0 | 16/43 | 53 | 1306 |  |
| 154 | audit result 7 | 0 | 0 | 10/30 | 48 | 1304 |  |
| 155 | audit result 8 | 0 | 0 | 10/27 | 61 | 1303 |  |
| 156 | audit result 9 | 0 | 0 | 12/28 | 48 | 1306 |  |
| 157 | audit result 10 | 0 | 0 | 10/28 | 48 | 1304 |  |
| 158 | audit result 11 | 0 | 0 | 11/29 | 53 | 1307 |  |
| 159 | audit result 12 | 0 | 0 | 11/28 | 46 | 1308 |  |
| 160 | about for debug log | 14 | -1 | 27/58 | 57 | 1327 |  |
| 161 | debug log screen | 27 | +13 | 84/239 | 48 | 1327 |  |
| 162 | debug log uploaded | 0 | 0 | 22/33 | 93 | 1429 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(24232): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8590 for commandId: blur
```

## Errors

### 1 open app
```
01-02 10:09:02.877 E/australianrates(17800): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 10:16:51.866 E/australianrates(24232): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 10:18:40.250 E/FrameTracker(24232): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	... 19 more
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.os.Looper.loop(Looper.java:294)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 10:19:01.224 E/unknown:MountItemDispatcher(24232): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
01-02 10:20:17.300 E/australianrates(26925): Not starting debugger since process cannot load the jdwp agent.
```

### 99 cold start
```
01-02 10:25:49.874 E/australianrates(30983): Not starting debugger since process cannot load the jdwp agent.
```

### 103 /tools
```
01-02 10:26:30.361 E/australianrates(31572): Not starting debugger since process cannot load the jdwp agent.
```

### 113 /calculator
```
01-02 10:28:32.452 E/australianrates( 1095): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /projections
```
01-02 10:28:49.188 E/australianrates( 1494): Not starting debugger since process cannot load the jdwp agent.
```

### 129 cold relaunch
```
01-02 10:32:10.345 E/australianrates( 4350): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 2 min
```
01-02 10:33:23.613 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8742.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":183.7,"liveStage:revision:verified:ms":46.8,"liveStage:Core asset:downloaded:ms":314.9,"liveStage:Core asset:hash-verified:ms":17.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":317.8,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":172.2,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":544.9,"liveStage:Details asset:downloaded:ms":968.4,"liveStage:Details asset:hash-verified:ms":71.1,"liveStage:Details asset:native-inflated-and-…
01-02 10:33:23.615 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:33:23.615 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:33:23.615 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:33:23.615 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:33:23.615 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:33:23.615 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:33:23.615 E/unknown:ReactNative( 4350): _next@1:597059
```

### 134 audit 4 min
```
01-02 10:36:00.219 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.route.rates.search.query.product","label":"route.rates: search.query.product (first-pass)","kind":"journey","status":"fail","durationMs":10018.5,"metrics":{"journeyId":"route.rates.search.query.product","journeyLabel":"route.rates: search.query.product","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.product","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":42.2,"preActionWaitMs":654.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"b…
01-02 10:36:00.220 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:36:00.220 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:36:00.220 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:36:00.220 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:36:00.220 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:36:00.220 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:36:00.220 E/unknown:ReactNative( 4350): _next@1:597059
```

### 135 audit 5 min
```
01-02 10:37:09.510 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10013.9,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":668.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
01-02 10:37:09.511 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:37:09.511 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:37:09.511 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:37:09.511 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:37:09.511 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:37:09.511 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:37:09.511 E/unknown:ReactNative( 4350): _next@1:597059
```

### 136 audit 6 min
```
01-02 10:38:33.289 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":10021.3,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":84.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":750,"firstReadyFrameObserved":false,"readinessMs":9182.3,"backgroundSettleMs":0,"backgroun…
01-02 10:38:33.290 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:38:33.290 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:38:33.290 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:38:33.290 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:38:33.290 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:38:33.290 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:38:33.290 E/unknown:ReactNative( 4350): _next@1:597059
```

### 137 audit 7 min
```
01-02 10:40:21.435 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (first-pass)","kind":"journey","status":"fail","durationMs":10035.5,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"cold","passId":"first-pass","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2027-01-01:Savings:race:All:2026-12-31","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":111.9,"preActionWaitMs":1.2,"preActionQuietWindowReused":false,"preAc…
01-02 10:40:21.436 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:40:21.436 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:40:21.436 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:40:21.436 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:40:21.436 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:40:21.436 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:40:21.436 E/unknown:ReactNative( 4350): _next@1:597059
```

### 138 audit 8 min
```
01-02 10:40:34.366 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1350,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Zank%20Financial%7CNon_Res_Standard_Home_Loan%7CRESIDENTIAL_MORTGAGES%7CNon-Res%20Standard%20Home%20Loan","expectedPath":"/product/Zank%20Financial%7CNon_Res_Standard_Home_Loan%7CRESIDENTIAL_MORTGAGES%7CNon-Res%20Standard%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state…
01-02 10:40:34.368 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:40:34.368 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:40:34.368 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:40:34.368 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:40:34.368 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:40:34.368 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:40:34.368 E/unknown:ReactNative( 4350): _next@1:597059
```

### 139 audit 10 min
```
01-02 10:42:01.522 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-first-pass.redirect.banks.redirect.banks.verify","label":"redirect.banks: redirect.banks.verify (first-pass)","kind":"journey","status":"fail","durationMs":10003.1,"metrics":{"journeyId":"redirect.banks.redirect.banks.verify","journeyLabel":"redirect.banks: redirect.banks.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.banks","semanticActionId":"redirect.banks.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":19.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":620.9,"firstReadyFrameObserved":false,"readinessMs":9358.6,"backgroundSettleMs":…
01-02 10:42:01.524 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:42:01.524 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:42:01.524 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:42:01.524 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:42:01.524 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:42:01.524 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:42:01.524 E/unknown:ReactNative( 4350): _next@1:597059
```

### 140 audit 11 min
```
01-02 10:43:23.615 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10023.3,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-17","actionMs":0.3,"preActionWaitMs":669.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
01-02 10:43:23.617 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:43:23.617 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:43:23.617 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:43:23.617 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:43:23.617 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:43:23.617 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:43:23.617 E/unknown:ReactNative( 4350): _next@1:597059
```

### 141 audit 12 min
```
01-02 10:44:12.820 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10014.3,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":659.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
01-02 10:44:12.822 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:44:12.822 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:44:12.822 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:44:12.822 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:44:12.822 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:44:12.822 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:44:12.822 E/unknown:ReactNative( 4350): _next@1:597059
```

### 142 audit 13 min
```
01-02 10:45:36.910 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":10022.4,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":77.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1231.1,"firstReadyFrameObserved":false,"readinessMs":8709.1,"backgroundSettleMs":0,"backgroundUnsettle…
01-02 10:45:36.911 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:45:36.911 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:45:36.911 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:45:36.911 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:45:36.911 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:45:36.911 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:45:36.911 E/unknown:ReactNative( 4350): _next@1:597059
```

### 143 audit 14 min
```
01-02 10:47:29.853 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (repeat)","kind":"journey","status":"fail","durationMs":10019.9,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"warm","passId":"repeat","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2027-01-01:Savings:race:All:2026-12-31","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":111.2,"preActionWaitMs":1.6,"preActionQuietWindowReused":false,"preActionQuietW…
01-02 10:47:29.854 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:47:29.854 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:47:29.854 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:47:29.854 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:47:29.854 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:47:29.854 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:47:29.854 E/unknown:ReactNative( 4350): _next@1:597059
```

### 144 audit 16 min
```
01-02 10:47:42.983 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1450.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Zank%20Financial%7CNon_Res_Standard_Home_Loan%7CRESIDENTIAL_MORTGAGES%7CNon-Res%20Standard%20Home%20Loan","expectedPath":"/product/Zank%20Financial%7CNon_Res_Standard_Home_Loan%7CRESIDENTIAL_MORTGAGES%7CNon-Res%20Standard%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actio…
01-02 10:47:42.985 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:47:42.985 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:47:42.985 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:47:42.985 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:47:42.985 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:47:42.985 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:47:42.985 E/unknown:ReactNative( 4350): _next@1:597059
```

### 145 audit 17 min
```
01-02 10:49:35.922 E/ReactNativeJS( 4350): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myea9vpb-437f36bbbd64e298","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":1661.6,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":204.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":772.1,"forwardWorkMs":772.1,"navigationCommitMs":203.7,"fir…
01-02 10:49:35.927 E/unknown:ReactNative( 4350): ?anon_0_@1:3903588
01-02 10:49:35.927 E/unknown:ReactNative( 4350): ?anon_0_@1:3909393
01-02 10:49:35.927 E/unknown:ReactNative( 4350): SyntheticError@1:165012
01-02 10:49:35.927 E/unknown:ReactNative( 4350): Wrapper@1:165527
01-02 10:49:35.927 E/unknown:ReactNative( 4350): _callSuper@1:150393
01-02 10:49:35.927 E/unknown:ReactNative( 4350): _construct@1:165875
01-02 10:49:35.927 E/unknown:ReactNative( 4350): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 8 / 495 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 262, bank response unavailable 19
CDR values within rate type and published term: value present 4629, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

