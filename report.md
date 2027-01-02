# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 5 broken, 14 friction, 15 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.7 s loading capture window · loading samples at least 13.6 s apart on "open mortgage filter draft"
- Broken: 17.2 s loading capture window · loading samples at least 11.3 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "clear query and restore results"
- Friction: Settle budget exceeded on "open mortgage filter draft again" · destination verified afterwards
- Friction: No reaction for at least 11.2 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 8.8 s after "open savings features"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 52% to 76% on "scroll open eligibility and constraints"
- Slower: "scroll lenders" content 0.8 s to 3.3 s
- Slower: Dropped frames 44% to 60% on "verify and dismiss native bank response share"
- Slower: Dropped frames 59% to 78% on "open saved"
- Slower: "start category switch" content 2.1 s to 4.3 s
- Slower: "clear query and restore results" content 2.8 s to 9.5 s
- Slower: "clear query and restore results" reaction from 2.8 s to at least 4.5 s
- Slower: "verify saved rate after restart" content 3.2 s to 8.3 s
- Slower: Dropped frames 48% to 71% on "open product from saved rates"
- Slower: "open savings features" content 9.1 s to 13.9 s
- Slower: "choose ongoing savings" content 3.0 s to 7.8 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.4 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 13.6 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 8.9 s

**Initial Rates readiness:** 39.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #124 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #110 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #110 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #124 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 161 steps | crashes 0 | step failures 3 | settle timeouts 5 | steps with JS/native errors 20
Baseline 1.0.604
**Audit live: outcome failed | 967 s | audit log 828638 bytes (audit-log.txt) https://paste.c-net.org/a0a1a3fb-55c0-2ef0-ea60-3923618aed81 | debug log 5698978 bytes read from host https://paste.c-net.org/1d3323ff-6d11-5dcf-abb0-f37fbd6e3974**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14305 | +2770 | 208/291 | 85 | 568 | 1 errors; start 2562ms |
| 2 | open Rates from Market | 7595 | +4324 | 200/258 | 89 | 605 |  |
| 3 | open product | 39 | +4 | 19/27 | 81 | 639 | boot js-start 1086713, layout-mounted 1087403, cache-read 1087685, hydrated 1087862, splash-hide 1087862, manifest 1089069, resolved 1089122, core-fetched 1095381, core-saved 1096758, browse-ready 1096818, market-core 1097041, details-start 1101585, rows-prepared 1111644, search-index-idle 1111644, detail-filters-idle 1111644, leading-requested 1111644, last-intent 1111644, last-pricing 1112354, leading-scoped 1120636, leading-page 1120636, pricing-ready 1124723, last-rows 1124723, rates-ready 1126640, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11292, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1333, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 405 |
| 4 | scroll product | 745 | +14 | 32/53 | 69 | 636 |  |
| 5 | scroll open fees and features | 14832 | +14107 | 55/79 | 81 | 727 |  |
| 6 | scroll open eligibility and constraints | 802 | +52 | 34/45 | 93 | 744 |  |
| 7 | scroll product sources | 7791 | +7041 | 34/51 | 73 | 799 |  |
| 8 | scroll past attributes to history | 778 | -2448 | 33/48 | 85 | 807 |  |
| 9 | back to rates | 45 | -2311 | 51/62 | 85 | 605 |  |
| 10 | scroll rates 1 | 717 | -85 | 19/28 | 81 | 611 |  |
| 11 | scroll rates 2 | 788 | +63 | 22/29 | 81 | 640 |  |
| 12 | scroll rates back | 695 | -9 |  |  | 733 |  |
| 13 | restore rates list after scrolls | 18 | +3 | 16/23 | 73 | 721 |  |
| 14 | open lenders | 3790 | +3752 | 23/28 | 200 | 716 |  |
| 15 | scroll lenders | 776 | +26 | 21/21 | 125 | 723 |  |
| 16 | back from lenders | 44 | +5 | 6/7 | 200 | 729 |  |
| 17 | switch to savings and see a priced account | 87 | +48 | 41/52 | 81 | 739 |  |
| 18 | open savings published catalogue from rates | 37 | +3 | 23/32 | 121 | 734 |  |
| 19 | back from savings catalogue | 50 | +9 | 21/29 | 129 | 756 |  |
| 20 | switch to term deposits and see a priced offer | 3694 | +3657 | 76/101 | 81 | 799 |  |
| 21 | open td published catalogue from rates | 46 | +9 | 25/34 | 109 | 779 |  |
| 22 | back from td catalogue | 45 | +11 | 21/26 | 105 | 814 |  |
| 23 | switch to home loans | 43 | +9 | 6/9 | 150 | 829 |  |
| 24 | open filters | 43 | +6 | 23/25 | 121 | 812 |  |
| 25 | close filters | 41 | +8 | 6/7 | 150 | 820 |  |
| 26 | open market from rates changes | 44 | +4 | 27/36 | 85 | 827 |  |
| 27 | return to rates after changes | 40 | +7 | 17/25 | 93 | 794 |  |
| 28 | open market | 55 | +13 | 16/27 | 113 | 783 |  |
| 29 | open bank behaviour | 46 | +14 | 20/31 | 150 | 784 |  |
| 30 | compare responses to other RBA direction | 812 |  | 25/32 | 93 | 802 |  |
| 31 | return from bank behaviour | 40 | +3 | 18/28 | 93 | 787 |  |
| 32 | open bank response fact sheet | 40 | +5 | 30/48 | 85 | 811 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 12/20 | 200 | 806 |  |
| 34 | return from bank response fact sheet | 44 | +8 | 15/24 | 81 | 792 |  |
| 35 | open rba | 2864 | +146 | 64/75 | 77 | 804 |  |
| 36 | scroll rba | 700 | -85 | 16/26 | 69 | 798 |  |
| 37 | back from rba | 47 | +4 | 11/19 | 73 | 800 |  |
| 38 | collapse market movers before sharing | 38 | +5 | 9/14 | 77 | 797 |  |
| 39 | open customer benefit ranks | 39 | +9 | 11/14 | 101 | 799 |  |
| 40 | collapse customer benefit before sharing | 42 | +9 | 9/15 | 69 | 798 |  |
| 41 | verify and dismiss native Market changes share | 18 | +5 | 30/54 | 65 | 800 |  |
| 42 | scroll market | 789 | +85 | 24/38 | 89 | 798 |  |
| 43 | open saved | 49 | +15 | 25/32 | 85 | 801 |  |
| 44 | open saved bonus planner | 42 | +9 | 8/11 | 53 | 799 |  |
| 45 | inspect savings switch costs | 45 | +8 | 11/13 | 93 | 800 |  |
| 46 | collapse savings switch costs | 45 | +14 | 8/13 | 61 | 800 |  |
| 47 | return to rates | 41 | +9 | 17/24 | 117 | 817 |  |
| 48 | verify Income Plus rate history | 34 | -2919 | 18/25 | 250 | 434 | 1 errors |
| 49 | start category switch | 111 | +89 | 149/202 | 85 | 415 | boot js-start 1588692, layout-mounted 1589302, hydrated 1589972, splash-hide 1589972, cache-read 1591570, core-ready 1591593, manifest 1596149, resolved 1596173, rows-prepared 1598176, search-index-idle 1598176, detail-filters-idle 1598176, leading-requested 1598176, last-intent 1598176, last-pricing 1599787, leading-scoped 1604696, leading-page 1604696, pricing-ready 1606121, last-rows 1606121, rates-ready 1606936, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5269, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 526, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 123 |
| 50 | open term deposits | 13941 | +7676 | 294/383 | 81 | 466 |  |
| 51 | verify term deposit rates | 788 | +51 | 15/24 | 85 | 463 |  |
| 52 | inspect term deposit quote | 52 | +13 | 23/31 | 77 | 475 |  |
| 53 | return from term deposit quote | 42 | +6 | 14/22 | 89 | 480 |  |
| 54 | restore home loans | 87 | +55 | 20/27 | 73 | 521 |  |
| 55 | start search from rates | 20 | +7 | 18/26 | 73 | 528 |  |
| 56 | open savings search | 4427 | +1484 | 100/135 | 85 | 619 |  |
| 57 | inspect savings quote | 47 | +11 | 20/29 | 77 | 531 |  |
| 58 | return from savings quote | 43 | +7 | 16/21 | 97 | 528 |  |
| 59 | search Macquarie | 66 | -8848 | 132/172 | 113 | 578 |  |
| 60 | verify Macquarie result | 126 | +112 | 44/55 | 85 | 473 |  |
| 61 | clear query and restore results | 6744 | +6695 | 44/66 | 77 | 481 |  |
| 62 | return from savings search | 3048 | +48 | 74/95 | 81 | 548 |  |
| 63 | start filter rollback | 18 | +3 | 20/30 | 69 | 627 | 29 errors |
| 64 | open mortgage filter draft | 22317 | +12 | 25/28 | 300 | 646 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 21664 |  | 5/6 | 32 | 621 | no settle |
| 66 | close leftover temporary filters | 4910 | +327 |  |  |  |  |
| 67 | start save from rates | 16 | -1 | 15/16 | 121 | 640 |  |
| 68 | open unsaved rate | 73 | +15 | 16/26 | 73 | 652 |  |
| 69 | save a rate | 55 | +20 | 23/25 | 200 | 644 |  |
| 70 | keep alerts off | 44 | +14 | 5/5 | 200 | 644 |  |
| 71 | leave saved product | 46 | +14 | 14/19 | 105 | 620 |  |
| 72 | restart with a saved rate | 13002 | +3647 | 194/271 | 85 | 327 | 1 errors; start 2918ms |
| 73 | verify saved rate after restart | 4481 | +4446 | 24/37 | 150 | 313 |  |
| 74 | dismiss update before saved product | 15 | +3 |  |  | 307 |  |
| 75 | open product from saved rates | 46 | +15 | 17/24 | 73 | 602 |  |
| 76 | remove saved rate | 50 | +17 | 9/16 | 53 | 604 |  |
| 77 | leave removed product | 47 | +14 | 13/23 | 69 | 604 |  |
| 78 | follow browse rates recovery | 10348 | +5557 | 263/345 | 81 | 624 |  |
| 79 | start compare from rates | 17 | +5 | 15/23 | 81 | 651 | boot js-start 1846782, layout-mounted 1847757, hydrated 1847853, splash-hide 1847853, cache-read 1854937, core-ready 1855040, market-core 1855490, manifest 1857719, resolved 1857813, post-refresh-wait 1858608, rows-prepared 1921270, search-index-idle 1921270, detail-filters-idle 1921270, leading-requested 1921270, last-intent 1921270, last-pricing 1922577, leading-scoped 1932739, leading-page 1932739, pricing-ready 1936616, last-rows 1936616, rates-ready 1938990, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12811, filter-runs 2, filter-rows 34851, filter-yields 26, filter-ms 1557, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 426 |
| 80 | enter selection mode | 48 | +12 | 8/15 | 65 | 650 |  |
| 81 | select first comparison rate | 48 | +15 | 10/13 | 73 | 652 |  |
| 82 | select second comparison rate | 42 | +11 | 10/15 | 61 | 658 |  |
| 83 | open two-rate comparison | 45 | +5 | 20/29 | 133 | 671 |  |
| 84 | return from two-rate comparison | 39 | +3 | 19/28 | 81 | 675 |  |
| 85 | open savings profile | 18 | +2 | 17/24 | 77 | 604 |  |
| 86 | open savings features | 11052 | +4504 | 23/25 | 150 | 672 |  |
| 87 | require Card access | 47 | +16 | 13/16 | 93 | 688 |  |
| 88 | require PayID | 8813 | +2250 | 12/16 | 93 | 549 |  |
| 89 | require Unlimited transactions | 6744 | +160 | 12/15 | 77 | 598 |  |
| 90 | require Bill payment | 8883 | +2423 | 12/14 | 89 | 672 |  |
| 91 | save four savings features | 8899 | +2384 | 11/13 | 121 | 673 |  |
| 92 | open savings rate kinds | 42 | +10 | 21/23 | 150 | 667 |  |
| 93 | choose ongoing savings | 4456 | +4417 | 17/20 | 101 | 662 |  |
| 94 | reconcile saved savings matches | 22361 | +22339 | 48/76 | 73 | 679 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 15 | +3 | 13/23 | 73 | 661 |  |
| 96 | clear audit requirements | 40 | +10 | 33/57 | 85 | 653 |  |
| 97 | leave savings profile | 11123 | +11089 | 42/57 | 89 | 681 |  |
| 98 | restore home loans rates | 18 | -7780 | 83/108 | 85 | 707 |  |
| 99 | cold start | 5030 | -13038 | 37/49 | 200 | 347 | 1 errors; start 1552ms |
| 100 | /browse | 19 | +6 | 16/23 | 117 | 631 | boot js-start 2189231, layout-mounted 2189435, hydrated 2189557, splash-hide 2189557, cache-read 2191752, core-ready 2191766, market-core 2191815, manifest 2193959, resolved 2193981, post-refresh-wait 2195102, rows-prepared 2207234, search-index-idle 2207234, detail-filters-idle 2207234, leading-requested 2207234, last-intent 2207234, last-pricing 2207613, leading-scoped 2208256, leading-page 2208256, pricing-ready 2208957, last-rows 2208957, rates-ready 2209226, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1059, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 149, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 49 |
| 101 | /watchlist | 16 | 0 | 11/18 | 81 | 627 |  |
| 102 | /market | 22 | +9 | 7/16 | 69 | 629 |  |
| 103 | /tools | 2586 | +2573 | 18/25 | 450 | 231 | 1 errors |
| 104 | /trends | 15 | 0 | 21/32 | 150 | 233 |  |
| 105 | /search | 18 | +2 | 35/43 | 150 | 566 | boot js-start 2232968, layout-mounted 2233160, hydrated 2233278, splash-hide 2233278, cache-read 2235515, core-ready 2235532, rows-prepared 2235780, search-index-idle 2235780, detail-filters-idle 2235780, last-intent 2235780, manifest 2239080, resolved 2239101, post-refresh-wait 2239536, leading-requested 2259886, last-pricing 2260087, leading-scoped 2261299, leading-page 2261299, pricing-ready 2262865, last-rows 2262865, rates-ready 2263297, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2417, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 328, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 26 |
| 106 | /banks | 17 | +5 | 29/36 | 133 | 586 |  |
| 107 | /bank-behaviour | 17 | +3 | 17/26 | 101 | 586 |  |
| 108 | /bank-rates | 4401 | +4389 | 22/32 | 73 | 615 |  |
| 109 | /categories | 21 | +5 | 38/46 | 101 | 647 |  |
| 110 | /catalogue | 22388 | +22376 | 33/39 | 121 | 577 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 111 | /compare | 16 | +3 | 13/16 | 105 | 651 |  |
| 112 | /matches | 4470 | +4457 | 33/49 | 97 | 706 |  |
| 113 | /calculator | 196 | +184 | 23/28 | 200 | 251 | 1 errors |
| 114 | /projections | 8032 | +8019 | 20/26 | 450 | 259 | 1 errors |
| 115 | /profile | 16 | +4 | 10/21 | 65 | 272 |  |
| 116 | /research | 4409 | +4367 | 20/28 | 73 | 314 |  |
| 117 | /rba | 16 | +4 | 13/23 | 93 | 328 |  |
| 118 | /rba-response | 16 | +3 | 17/31 | 81 | 333 |  |
| 119 | /settings | 15 | +2 | 15/25 | 81 | 348 |  |
| 120 | /about | 16 | +4 | 13/25 | 61 | 348 |  |
| 121 | /terms | 16 | +4 | 14/24 | 73 | 341 |  |
| 122 | /privacy | 16 | +4 |  |  | 337 |  |
| 123 | /third-party-notices | 19 | +7 | 13/22 | 61 | 339 |  |
| 124 | /node | 22390 | +22377 | 25/35 | 150 | 629 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 125 | /passthrough | 17 | +5 | 31/42 | 113 | 630 |  |
| 126 | /calculation-receipt | 20 | +8 | 16/24 | 69 | 634 |  |
| 127 | /rate-receipt | 23 | +11 | 8/12 | 65 | 637 |  |
| 128 | warm resume | 484 | -464 | 2/4 | 65 | 683 |  |
| 129 | cold relaunch | 4628 | +465 | 33/47 | 200 | 311 | 1 errors; start 1600ms |
| 130 | about | 16 | +3 | 13/22 | 69 | 320 |  |
| 131 | audit screen | 69 | +35 | 117/216 | 69 | 321 |  |
| 132 | audit 0 min | 0 | 0 | 25/28 | 105 | 695 |  |
| 133 | audit 1 min | 0 | 0 | 329/364 | 109 | 797 | 80 errors |
| 134 | audit 2 min | 0 |  | 990/1127 | 109 | 996 | 80 errors |
| 135 | audit 4 min | 0 | 0 | 690/771 | 121 | 1102 | 80 errors |
| 136 | audit 6 min | 0 | 0 | 441/502 | 109 | 1201 | 80 errors |
| 137 | audit 7 min | 0 | 0 | 392/460 | 105 | 1101 | 80 errors |
| 138 | audit 8 min | 0 |  | 927/1041 | 121 | 1189 | 80 errors |
| 139 | audit 9 min | 0 | 0 | 711/798 | 117 | 1183 | 80 errors |
| 140 | audit 10 min | 0 | 0 | 208/238 | 105 | 1185 | 80 errors |
| 141 | audit 12 min | 0 | 0 | 377/433 | 109 | 1291 | 80 errors |
| 142 | audit 13 min | 0 | 0 | 691/800 | 117 | 1271 | 80 errors |
| 143 | audit 14 min | 0 | 0 | 229/292 | 46 | 1328 | 80 errors |
| 144 | audit 15 min | 0 | 0 | 23/28 | 93 | 1341 |  |
| 145 | audit 16 min | 0 |  | 96/171 | 73 | 1338 |  |
| 146 | audit finished | 0 | 0 |  |  | 1325 |  |
| 147 | audit result 1 | 0 | 0 | 95/158 | 73 | 1332 |  |
| 148 | audit result 2 | 0 | 0 | 31/51 | 69 | 1329 |  |
| 149 | audit result 3 | 0 | 0 | 32/51 | 65 | 1327 |  |
| 150 | audit result 4 | 0 | 0 | 36/54 | 69 | 1327 |  |
| 151 | audit result 5 | 0 | 0 | 32/53 | 69 | 1330 |  |
| 152 | audit result 6 | 0 | 0 | 22/37 | 61 | 1328 |  |
| 153 | audit result 7 | 0 | 0 | 15/26 | 57 | 1327 |  |
| 154 | audit result 8 | 0 | 0 | 15/26 | 65 | 1331 |  |
| 155 | audit result 9 | 0 | 0 | 13/25 | 69 | 1329 |  |
| 156 | audit result 10 | 0 | 0 | 16/27 | 65 | 1329 |  |
| 157 | audit result 11 | 0 | 0 | 15/27 | 73 | 1332 |  |
| 158 | audit result 12 | 0 | 0 | 16/26 | 77 | 1330 |  |
| 159 | about for debug log | 16 | +1 | 28/50 | 65 | 1345 |  |
| 160 | debug log screen | 24 | +10 | 112/212 | 65 | 1352 |  |
| 161 | debug log uploaded | 0 | 0 | 26/31 | 117 | 1372 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23764): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8428 for commandId: blur
```

## Errors

### 1 open app
```
01-02 06:59:59.024 E/australianrates(17934): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 07:08:20.533 E/australianrates(23764): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	... 19 more
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.os.Looper.loop(Looper.java:294)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 07:10:52.223 E/unknown:MountItemDispatcher(23764): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 72 restart with a saved rate
```
01-02 07:12:38.651 E/australianrates(26858): Not starting debugger since process cannot load the jdwp agent.
```

### 99 cold start
```
01-02 07:18:22.269 E/australianrates(30850): Not starting debugger since process cannot load the jdwp agent.
```

### 103 /tools
```
01-02 07:19:06.035 E/australianrates(31448): Not starting debugger since process cannot load the jdwp agent.
```

### 113 /calculator
```
01-02 07:21:23.921 E/australianrates( 1142): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /projections
```
01-02 07:21:40.054 E/australianrates( 1547): Not starting debugger since process cannot load the jdwp agent.
```

### 129 cold relaunch
```
01-02 07:25:05.346 E/australianrates( 4528): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 1 min
```
01-02 07:26:24.873 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12921.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":288,"liveStage:revision:verified:ms":50.5,"liveStage:Core asset:downloaded:ms":268.9,"liveStage:Core asset:hash-verified:ms":12.7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":336.3,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":229.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":604.2,"liveStage:Details asset:downloaded:ms":2155.7,"liveStage:Details asset:hash-verified:ms":55.2,"liveStage:Details asset:native-inflated-an…
01-02 07:26:24.875 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:26:24.875 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:26:24.875 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:26:24.875 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:26:24.875 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:26:24.875 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:26:24.875 E/unknown:ReactNative( 4528): _next@1:597059
```

### 134 audit 2 min
```
01-02 07:27:51.644 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":15780,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3038.9,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":3038.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":2071.2037209998816,"backgroundSettleMs":11910.9,"destinationReadinessMs":2071.2,"backgroundTasks":"Product details, Search index availability","backMs":291,"firstBackMs":…
01-02 07:27:51.646 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:27:51.646 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:27:51.646 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:27:51.646 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:27:51.646 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:27:51.646 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:27:51.646 E/unknown:ReactNative( 4528): _next@1:597059
```

### 135 audit 4 min
```
01-02 07:29:26.804 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-first-pass.route.rates.search.filters.clear","label":"route.rates: search.filters.clear (first-pass)","kind":"journey","status":"fail","durationMs":1183.3,"metrics":{"journeyId":"route.rates.search.filters.clear","journeyLabel":"route.rates: search.filters.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.clear","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-38","renderRevisionAfter":"state-42","actionMs":325.7,"preActionWaitMs":1.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"…
01-02 07:29:26.805 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:29:26.805 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:29:26.805 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:29:26.805 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:29:26.805 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:29:26.805 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:29:26.805 E/unknown:ReactNative( 4528): _next@1:597059
```

### 136 audit 6 min
```
01-02 07:31:07.970 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-first-pass.route.lender.product.open","label":"route.lender: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1865.6,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/gmcu%7CMy_Connect%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMy%20Connect","expectedPath":"/product/gmcu%7CMy_Connect%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMy%20Connect","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":742.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":479.1,"forwardWo…
01-02 07:31:07.972 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:31:07.972 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:31:07.972 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:31:07.972 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:31:07.972 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:31:07.972 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:31:07.972 E/unknown:ReactNative( 4528): _next@1:597059
```

### 137 audit 7 min
```
01-02 07:31:54.071 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1366.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/gmcu%7CMy_Connect%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMy%20Connect","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2027-…
01-02 07:31:54.072 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:31:54.072 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:31:54.072 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:31:54.072 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:31:54.072 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:31:54.072 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:31:54.072 E/unknown:ReactNative( 4528): _next@1:597059
```

### 138 audit 8 min
```
01-02 07:32:54.780 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
01-02 07:32:54.782 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:32:54.782 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:32:54.782 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:32:54.782 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:32:54.782 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:32:54.782 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:32:54.782 E/unknown:ReactNative( 4528): _next@1:597059
```

### 139 audit 9 min
```
01-02 07:34:38.987 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":2167,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-31","actionMs":122.6,"preActionWaitMs":1.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
01-02 07:34:38.989 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:34:38.989 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:34:38.989 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:34:38.989 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:34:38.989 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:34:38.989 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:34:38.989 E/unknown:ReactNative( 4528): _next@1:597059
```

### 140 audit 10 min
```
01-02 07:36:20.025 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-repeat.sample.catalogue.2.product.lender.open","label":"sample.catalogue.2: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2187.8,"metrics":{"journeyId":"sample.catalogue.2.product.lender.open","journeyLabel":"sample.catalogue.2: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.2","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Abacus%20Home%20Loans","expectedPath":"/bank/Abacus%20Home%20Loans","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"Abacus Home Loans|Prime_Easy_Refinance|RESIDENTIAL_MORTGAGES|Prime Easy Refinance:8:settled:history-deferred","renderRevisionAfter":"Abacus Home Loans|Prime_Easy_Refinance|R…
01-02 07:36:20.027 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:36:20.027 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:36:20.027 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:36:20.027 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:36:20.027 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:36:20.027 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:36:20.027 E/unknown:ReactNative( 4528): _next@1:597059
```

### 141 audit 12 min
```
01-02 07:36:50.121 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1362.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/gmcu%7CMy_Connect%7CTRANS_AND_SAVINGS_ACCOUNTS%7CMy%20Connect","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2027-01-01:7ff6…
01-02 07:36:50.122 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:36:50.122 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:36:50.122 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:36:50.122 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:36:50.122 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:36:50.122 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:36:50.122 E/unknown:ReactNative( 4528): _next@1:597059
```

### 142 audit 13 min
```
01-02 07:37:49.971 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout"…
01-02 07:37:49.973 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:37:49.973 E/unknown:ReactNative( 4528): ?anon_0_@1:3909393
01-02 07:37:49.973 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:37:49.973 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:37:49.973 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:37:49.973 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:37:49.973 E/unknown:ReactNative( 4528): _next@1:597059
```

### 143 audit 14 min
```
01-02 07:39:26.177 E/ReactNativeJS( 4528): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye3lbtp-3d5bf20b8d44428d","check":{"id":"external-link-256","kind":"network","status":"fail","durationMs":0.5290890000760555,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.bhccu.com.au","destinationPath":"/access"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
01-02 07:39:26.178 E/unknown:ReactNative( 4528): ?anon_0_@1:3903588
01-02 07:39:26.178 E/unknown:ReactNative( 4528): ?anon_0_@1:3913010
01-02 07:39:26.178 E/unknown:ReactNative( 4528): SyntheticError@1:165012
01-02 07:39:26.178 E/unknown:ReactNative( 4528): Wrapper@1:165527
01-02 07:39:26.178 E/unknown:ReactNative( 4528): _callSuper@1:150393
01-02 07:39:26.178 E/unknown:ReactNative( 4528): _construct@1:165875
01-02 07:39:26.178 E/unknown:ReactNative( 4528): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 258, bank response unavailable 19
CDR values within rate type and published term: value present 4661, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

