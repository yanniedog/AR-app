# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 10 friction, 27 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 16.0 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 6.9 s after "leave savings profile"
- Slower: Dropped frames 66% to 83% on "open app"
- Slower: Dropped frames 58% to 76% on "open product"
- Slower: Dropped frames 52% to 72% on "scroll open eligibility and constraints"
- Slower: Dropped frames 57% to 74% on "scroll rates 1"
- Slower: Dropped frames 62% to 80% on "scroll rates 2"
- Slower: Dropped frames 62% to 79% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 62% to 82% on "open td published catalogue from rates"
- Slower: Dropped frames 59% to 79% on "open market"
- Slower: "return from bank behaviour" content 2.3 s to 5.5 s
- Slower: Dropped frames 44% to 67% on "verify and dismiss native bank response share"
- Slower: Dropped frames 50% to 81% on "return from bank response fact sheet"
- Slower: Dropped frames 75% to 91% on "open rba"
- Slower: Dropped frames 53% to 69% on "scroll rba"
- Slower: Dropped frames 59% to 79% on "open saved"
- Slower: Dropped frames 60% to 85% on "verify term deposit rates"
- Slower: Dropped frames 63% to 79% on "inspect term deposit quote"
- Slower: Dropped frames 65% to 81% on "start filter rollback"
- Slower: Dropped frames 63% to 81% on "restart with a saved rate"
- Slower: Dropped frames 56% to 79% on "verify saved rate after restart"
- Slower: Dropped frames 48% to 73% on "open product from saved rates"
- Slower: Dropped frames 64% to 81% on "open two-rate comparison"
- Slower: "choose ongoing savings" content 3.0 s to 7.6 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.4 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: Dropped frames 48% to 82% on "restore audit profile"
- Slower: "leave savings profile" content 2.2 s to 13.3 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.9 s

**Initial Rates readiness:** 38.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #127 /node: 16.0 s loading capture window · loading samples at least 13.8 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 162 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 19
Baseline 1.0.604
**Audit live: outcome failed | 965 s | audit log 825466 bytes (audit-log.txt) https://paste.c-net.org/3d41051f-26c1-b0f9-2348-0b69a23a67d0 | debug log 5646794 bytes read from host https://paste.c-net.org/dc8d4395-a7b2-fc8e-cd22-ba2d74eec4f9**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16071 | +4536 | 244/293 | 101 | 574 | 1 errors; start 2660ms |
| 2 | open Rates from Market | 7185 | +3914 | 161/201 | 97 | 622 |  |
| 3 | open product | 50 | +15 | 19/25 | 105 | 648 | boot js-start 1128160, layout-mounted 1128822, cache-read 1129012, hydrated 1129096, splash-hide 1129096, manifest 1130123, resolved 1130374, core-fetched 1137896, core-saved 1138755, browse-ready 1138980, market-core 1139653, details-start 1143793, rows-prepared 1154477, search-index-idle 1154477, detail-filters-idle 1154477, leading-requested 1154477, last-intent 1154477, last-pricing 1154995, leading-scoped 1162054, leading-page 1162054, pricing-ready 1165102, last-rows 1165102, rates-ready 1166795, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9256, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1151, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 383 |
| 4 | scroll product | 783 | +52 | 34/47 | 85 | 644 |  |
| 5 | scroll open fees and features | 773 | +48 | 34/46 | 73 | 683 |  |
| 6 | scroll open eligibility and constraints | 826 | +76 | 38/53 | 85 | 742 |  |
| 7 | scroll product sources | 5764 | +5014 | 41/54 | 93 | 852 |  |
| 8 | scroll past attributes to history | 784 | -2442 | 34/46 | 81 | 860 |  |
| 9 | back to rates | 54 | -2302 | 41/55 | 101 | 637 |  |
| 10 | scroll rates 1 | 793 | -9 | 20/27 | 89 | 641 |  |
| 11 | scroll rates 2 | 751 | +26 | 32/40 | 113 | 677 |  |
| 12 | scroll rates back | 707 | +3 |  |  | 712 |  |
| 13 | restore rates list after scrolls | 21 | +6 | 28/42 | 89 | 762 |  |
| 14 | open lenders | 55 | +17 | 21/24 | 150 | 736 |  |
| 15 | scroll lenders | 856 | +106 | 17/17 | 150 | 743 |  |
| 16 | back from lenders | 58 | +19 | 8/8 | 150 | 734 |  |
| 17 | switch to savings and see a priced account | 88 | +49 | 51/67 | 85 | 742 |  |
| 18 | open savings published catalogue from rates | 57 | +23 | 24/33 | 117 | 737 |  |
| 19 | back from savings catalogue | 49 | +8 | 19/25 | 133 | 756 |  |
| 20 | switch to term deposits and see a priced offer | 3507 | +3470 | 84/106 | 93 | 800 |  |
| 21 | open td published catalogue from rates | 51 | +14 | 27/33 | 117 | 781 |  |
| 22 | back from td catalogue | 58 | +24 | 19/27 | 150 | 815 |  |
| 23 | switch to home loans | 83 | +49 | 4/10 | 150 | 871 |  |
| 24 | open filters | 51 | +14 | 20/24 | 200 | 844 |  |
| 25 | close filters | 47 | +14 | 8/9 | 150 | 814 |  |
| 26 | open market from rates changes | 48 | +8 | 27/38 | 93 | 817 |  |
| 27 | return to rates after changes | 52 | +19 | 19/27 | 89 | 830 |  |
| 28 | open market | 70 | +28 | 23/29 | 93 | 801 |  |
| 29 | open bank behaviour | 47 | +15 | 21/30 | 150 | 808 |  |
| 30 | compare responses to other RBA direction | 870 |  | 25/32 | 97 | 789 |  |
| 31 | return from bank behaviour | 2303 | +2266 | 21/27 | 101 | 807 |  |
| 32 | open bank response fact sheet | 80 | +45 | 37/52 | 85 | 796 |  |
| 33 | verify and dismiss native bank response share | 19 | +6 | 14/21 | 77 | 787 |  |
| 34 | return from bank response fact sheet | 54 | +18 | 17/21 | 109 | 790 |  |
| 35 | open rba | 2864 | +146 | 60/66 | 81 | 807 |  |
| 36 | scroll rba | 813 | +28 | 33/48 | 89 | 796 |  |
| 37 | back from rba | 58 | +15 | 11/17 | 97 | 798 |  |
| 38 | collapse market movers before sharing | 54 | +21 | 9/13 | 77 | 795 |  |
| 39 | open customer benefit ranks | 51 | +21 | 7/12 | 69 | 797 |  |
| 40 | collapse customer benefit before sharing | 71 | +38 | 9/14 | 77 | 796 |  |
| 41 | verify and dismiss native Market changes share | 19 | +6 | 33/52 | 77 | 798 |  |
| 42 | scroll market | 837 | +133 | 27/38 | 97 | 796 |  |
| 43 | open saved | 53 | +19 | 26/33 | 89 | 798 |  |
| 44 | open saved bonus planner | 55 | +22 | 6/11 | 69 | 797 |  |
| 45 | inspect savings switch costs | 62 | +25 | 8/11 | 69 | 798 |  |
| 46 | collapse savings switch costs | 48 | +17 | 8/12 | 65 | 798 |  |
| 47 | return to rates | 56 | +24 | 13/18 | 150 | 814 |  |
| 48 | verify Income Plus rate history | 221 | -2732 | 21/30 | 250 | 497 | 1 errors |
| 49 | start category switch | 64 | +42 | 84/108 | 97 | 524 | boot js-start 1650363, layout-mounted 1651077, hydrated 1651874, splash-hide 1651874, cache-read 1653827, core-ready 1653851, manifest 1657633, resolved 1657675, rows-prepared 1662836, search-index-idle 1662836, detail-filters-idle 1662836, leading-requested 1662836, last-intent 1662836, last-pricing 1663604, leading-scoped 1666798, leading-page 1666798, pricing-ready 1668148, last-rows 1668148, rates-ready 1668868, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3587, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 475, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 97 |
| 50 | open term deposits | 10396 | +4131 | 208/260 | 89 | 575 |  |
| 51 | verify term deposit rates | 773 | +36 | 33/39 | 105 | 573 |  |
| 52 | inspect term deposit quote | 61 | +22 | 22/28 | 133 | 584 |  |
| 53 | return from term deposit quote | 56 | +20 | 14/17 | 150 | 590 |  |
| 54 | restore home loans | 59 | +27 | 20/25 | 101 | 635 |  |
| 55 | start search from rates | 27 | +14 | 16/21 | 69 | 641 |  |
| 56 | open savings search | 7555 | +4612 | 154/199 | 93 | 519 |  |
| 57 | inspect savings quote | 64 | +28 | 23/29 | 101 | 438 |  |
| 58 | return from savings quote | 9375 | +9339 | 53/67 | 97 | 523 |  |
| 59 | search Macquarie | 75 | -8839 | 66/75 | 150 | 549 |  |
| 60 | verify Macquarie result | 21 | +7 | 12/16 | 18 | 539 | 1 errors |
| 61 | clear query and restore results | 57 | +8 | 29/32 | 105 | 558 |  |
| 62 | return from savings search | 4382 | +1382 | 76/100 | 93 | 628 |  |
| 63 | start filter rollback | 20 | +5 | 21/26 | 85 | 625 | 29 errors |
| 64 | open mortgage filter draft | 22427 | +122 | 20/23 | 200 | 619 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 7787 |  | 7/7 | 125 | 637 |  |
| 66 | select fixed in draft | 59 |  | 12/12 | 117 | 641 |  |
| 67 | discard unsaved filter draft | 61 |  | 10/10 | 250 | 612 |  |
| 68 | verify fixed was not applied | 54 |  | 21/25 | 150 | 615 |  |
| 69 | close verified filter draft | 54 |  | 8/9 | 300 | 620 |  |
| 70 | start save from rates | 22 | +5 | 1/1 | 17 | 632 |  |
| 71 | open unsaved rate | 63 | +5 | 17/25 | 105 | 619 |  |
| 72 | save a rate | 72 | +37 | 20/20 | 300 | 611 |  |
| 73 | keep alerts off | 52 | +22 | 5/5 | 150 | 612 |  |
| 74 | leave saved product | 55 | +23 | 17/19 | 101 | 625 |  |
| 75 | restart with a saved rate | 10292 | +937 | 140/172 | 117 | 327 | 1 errors; start 2876ms |
| 76 | verify saved rate after restart | 56 | +21 | 27/34 | 150 | 327 |  |
| 77 | dismiss update before saved product | 19 | +7 |  |  | 311 |  |
| 78 | open product from saved rates | 97 | +66 | 19/26 | 101 | 617 |  |
| 79 | remove saved rate | 56 | +23 | 10/10 | 81 | 611 |  |
| 80 | leave removed product | 60 | +27 | 19/21 | 77 | 611 |  |
| 81 | follow browse rates recovery | 8274 | +3483 | 147/189 | 101 | 637 |  |
| 82 | start compare from rates | 25 | +13 | 18/26 | 89 | 657 | boot js-start 1933977, layout-mounted 1934659, hydrated 1935070, splash-hide 1935070, cache-read 1940476, core-ready 1940586, market-core 1940774, manifest 1942721, resolved 1942792, post-refresh-wait 1943804, rows-prepared 2002314, search-index-idle 2002314, detail-filters-idle 2002314, leading-requested 2002314, last-intent 2002314, last-pricing 2003530, leading-scoped 2009312, leading-page 2009312, pricing-ready 2012492, last-rows 2012492, rates-ready 2014253, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8177, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 1176, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 353 |
| 83 | enter selection mode | 54 | +18 | 11/14 | 73 | 661 |  |
| 84 | select first comparison rate | 53 | +20 | 11/14 | 69 | 664 |  |
| 85 | select second comparison rate | 48 | +17 | 15/16 | 57 | 670 |  |
| 86 | open two-rate comparison | 57 | +17 | 26/32 | 109 | 683 |  |
| 87 | return from two-rate comparison | 60 | +24 | 58/69 | 93 | 614 |  |
| 88 | open savings profile | 20 | +4 | 14/22 | 81 | 725 |  |
| 89 | open savings features | 2455 | -4093 | 16/20 | 250 | 714 |  |
| 90 | require Card access | 64 | +33 | 11/14 | 93 | 566 |  |
| 91 | require PayID | 7018 | +455 | 12/15 | 97 | 568 |  |
| 92 | require Unlimited transactions | 6798 | +214 | 11/13 | 105 | 609 |  |
| 93 | require Bill payment | 7012 | +552 | 14/15 | 125 | 687 |  |
| 94 | save four savings features | 6879 | +364 | 12/13 | 150 | 689 |  |
| 95 | open savings rate kinds | 58 | +26 | 20/22 | 200 | 682 |  |
| 96 | choose ongoing savings | 4519 | +4480 | 17/21 | 105 | 679 |  |
| 97 | reconcile saved savings matches | 22412 | +22390 | 47/64 | 89 | 689 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 19 | +7 | 18/22 | 109 | 675 |  |
| 99 | clear audit requirements | 51 | +21 | 33/50 | 89 | 668 |  |
| 100 | leave savings profile | 9168 | +9134 | 45/58 | 101 | 697 |  |
| 101 | restore home loans rates | 26 | -7772 | 65/87 | 85 | 730 |  |
| 102 | cold start | 4939 | -13129 | 26/33 | 250 | 320 | 1 errors; start 1766ms |
| 103 | /browse | 22 | +9 | 16/22 | 113 | 610 | boot js-start 2258274, layout-mounted 2258478, hydrated 2258579, splash-hide 2258579, cache-read 2260934, core-ready 2260957, market-core 2261014, manifest 2262530, resolved 2262552, post-refresh-wait 2263223, rows-prepared 2274184, search-index-idle 2274184, detail-filters-idle 2274184, leading-requested 2274184, last-intent 2274184, last-pricing 2274561, leading-scoped 2275210, leading-page 2275210, pricing-ready 2275890, last-rows 2275890, rates-ready 2276157, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 968, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 136, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 49 |
| 104 | /watchlist | 21 | +5 | 12/16 | 77 | 618 |  |
| 105 | /market | 21 | +8 | 13/17 | 77 | 621 |  |
| 106 | /tools | 2705 | +2692 | 18/24 | 350 | 270 | 1 errors |
| 107 | /trends | 18 | +3 | 18/27 | 150 | 238 |  |
| 108 | /search | 23 | +7 | 29/35 | 133 | 580 | boot js-start 2302988, layout-mounted 2303163, hydrated 2303348, splash-hide 2303348, cache-read 2305431, core-ready 2305449, rows-prepared 2305744, search-index-idle 2305744, detail-filters-idle 2305744, last-intent 2305744, manifest 2308899, resolved 2308920, post-refresh-wait 2309483, leading-requested 2330332, last-pricing 2330530, leading-scoped 2332098, leading-page 2332098, pricing-ready 2332991, last-rows 2332991, rates-ready 2333209, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1422, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 72, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 27 |
| 109 | /banks | 21 | +9 | 28/34 | 150 | 601 |  |
| 110 | /bank-behaviour | 20 | +6 | 21/25 | 117 | 600 |  |
| 111 | /bank-rates | 3449 | +3437 | 21/26 | 101 | 619 |  |
| 112 | /categories | 22 | +6 | 31/37 | 150 | 652 |  |
| 113 | /catalogue | 11367 | +11355 | 29/35 | 109 | 593 |  |
| 114 | /compare | 20 | +7 |  |  | 704 |  |
| 115 | /matches | 19 | +6 | 35/45 | 97 | 695 |  |
| 116 | /calculator | 118 | +106 | 16/26 | 250 | 274 | 1 errors |
| 117 | /projections | 7675 | +7662 | 10/15 | 550 | 277 | 1 errors |
| 118 | /profile | 18 | +6 | 13/19 | 109 | 268 |  |
| 119 | /research | 2328 | +2286 | 21/28 | 97 | 317 |  |
| 120 | /rba | 17 | +5 | 17/22 | 133 | 330 |  |
| 121 | /rba-response | 18 | +5 | 22/28 | 81 | 336 |  |
| 122 | /settings | 18 | +5 | 16/25 | 73 | 347 |  |
| 123 | /about | 18 | +6 | 15/22 | 65 | 342 |  |
| 124 | /terms | 21 | +9 | 15/21 | 73 | 344 |  |
| 125 | /privacy | 19 | +7 |  |  | 343 |  |
| 126 | /third-party-notices | 21 | +9 | 12/20 | 113 | 348 |  |
| 127 | /node | 22414 | +22401 | 24/30 | 150 | 648 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 25 | +13 | 37/44 | 101 | 639 |  |
| 129 | /calculation-receipt | 20 | +8 | 17/21 | 77 | 640 |  |
| 130 | /rate-receipt | 26 | +14 | 8/10 | 93 | 689 |  |
| 131 | warm resume | 1137 | +189 | 4/4 | 129 | 656 |  |
| 132 | cold relaunch | 4889 | +726 | 30/37 | 350 | 324 | 1 errors; start 1761ms |
| 133 | about | 19 | +6 | 13/19 | 150 | 326 |  |
| 134 | audit screen | 47 | +13 | 120/197 | 69 | 313 |  |
| 135 | audit 0 min | 0 | 0 | 26/29 | 85 | 569 |  |
| 136 | audit 1 min | 0 | 0 | 769/851 | 125 | 734 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 673/750 | 125 | 1024 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 837/921 | 125 | 1181 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 413/465 | 121 | 1315 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 71/76 | 150 | 1100 | 57 errors |
| 141 | audit 8 min | 0 |  | 899/973 | 133 | 1166 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 915/1006 | 125 | 1205 | 80 errors |
| 143 | audit 11 min | 0 |  | 372/414 | 113 | 1268 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 783/875 | 133 | 1223 | 80 errors |
| 145 | audit 14 min | 0 | 0 | 208/249 | 53 | 1253 |  |
| 146 | audit 15 min | 0 | 0 | 22/29 | 89 | 1373 |  |
| 147 | audit finished | 0 | 0 | 103/155 | 81 | 1275 |  |
| 148 | audit result 1 | 0 | 0 | 89/138 | 81 | 1282 |  |
| 149 | audit result 2 | 0 | 0 | 30/49 | 73 | 1275 |  |
| 150 | audit result 3 | 0 | 0 | 34/49 | 73 | 1275 |  |
| 151 | audit result 4 | 0 | 0 | 34/47 | 81 | 1278 |  |
| 152 | audit result 5 | 0 | 0 | 34/49 | 77 | 1277 |  |
| 153 | audit result 6 | 0 | 0 | 20/32 | 77 | 1278 |  |
| 154 | audit result 7 | 0 | 0 | 17/24 | 77 | 1280 |  |
| 155 | audit result 8 | 0 | 0 | 13/24 | 61 | 1279 |  |
| 156 | audit result 9 | 0 | 0 | 14/23 | 61 | 1281 |  |
| 157 | audit result 10 | 0 | 0 | 15/25 | 77 | 1283 |  |
| 158 | audit result 11 | 0 | 0 | 16/23 | 77 | 1281 |  |
| 159 | audit result 12 | 0 | 0 | 15/24 | 69 | 1283 |  |
| 160 | about for debug log | 21 | +6 | 31/50 | 77 | 1300 |  |
| 161 | debug log screen | 21 | +7 | 120/204 | 77 | 1297 |  |
| 162 | debug log uploaded | 0 | 0 | 24/31 | 150 | 1360 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23860): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-01 14:39:28.683 E/australianrates(18131): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 14:48:10.807 E/australianrates(23860): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 14:50:24.613 E/FrameTracker(23860): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	... 19 more
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.os.Looper.loop(Looper.java:294)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 14:50:50.007 E/unknown:MountItemDispatcher(23860): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-01 14:52:54.457 E/australianrates(27167): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-01 14:58:19.428 E/australianrates(30914): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-01 14:59:04.532 E/australianrates(31515): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-01 15:01:11.793 E/australianrates(  936): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-01 15:01:30.496 E/australianrates( 1419): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-01 15:05:00.252 E/australianrates( 4374): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-01 15:06:21.182 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12296.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":259.5,"liveStage:revision:verified:ms":83.9,"liveStage:Core asset:downloaded:ms":241.1,"liveStage:Core asset:hash-verified:ms":7.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":395.2,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":298.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":665.9,"liveStage:Details asset:downloaded:ms":1757.8,"liveStage:Details asset:hash-verified:ms":76.6,"liveStage:Details asset:native-inflated-and…
01-01 15:06:21.185 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:06:21.185 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:06:21.185 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:06:21.185 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:06:21.185 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:06:21.185 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:06:21.185 E/unknown:ReactNative( 4374): _next@1:597059
```

### 137 audit 3 min
```
01-01 15:08:26.585 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":2507,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1236.2,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1236.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":230.1175040001981,"backgroundSettleMs":768.7,"destinationReadinessMs":230.1,"backgroundTasks":"Product details, Search index availability","backMs":320.3,"firstBackMs":217.8,"firstB…
01-01 15:08:26.588 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:08:26.588 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:08:26.588 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:08:26.588 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:08:26.588 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:08:26.588 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:08:26.588 E/unknown:ReactNative( 4374): _next@1:597059
```

### 138 audit 4 min
```
01-01 15:09:52.180 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10013.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":338.3,"preActionWaitMs":687.5,"preActionQuietWindowReused":fa…
01-01 15:09:52.182 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:09:52.182 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:09:52.182 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:09:52.182 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:09:52.182 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:09:52.182 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:09:52.182 E/unknown:ReactNative( 4374): _next@1:597059
```

### 139 audit 6 min
```
01-01 15:11:27.145 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-first-pass.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2258.9,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Bank%20of%20Melbourne","expectedPath":"/bank/Bank%20of%20Melbourne","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":11,"actionRevisionAfter":12,"renderRevisionBefore":"Bank of Melbourne|BOMTDTermDeposit|TERM_DEPOSITS|Term Deposit:13:settled:history-deferred","renderRevisionAfter":"Bank of Melbourne|BOMTDTermDeposit|TERM_DEPOSIT…
01-01 15:11:27.147 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:11:27.147 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:11:27.147 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:11:27.147 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:11:27.147 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:11:27.147 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:11:27.147 E/unknown:ReactNative( 4374): _next@1:597059
```

### 140 audit 7 min
```
01-01 15:12:35.180 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":13938.9,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":324,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":44.5,"forwardWorkMs":44.5,"navigationCommitMs":0.1,"firstReadyFrameMs":44.4,"firstReadyFrameObserved":true,"readinessMs":44.4,"backgroundSettleMs":13569.6,"r…
01-01 15:12:35.181 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:12:35.181 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:12:35.181 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:12:35.181 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:12:35.181 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:12:35.181 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:12:35.181 E/unknown:ReactNative( 4374): _next@1:597059
```

### 141 audit 8 min
```
01-01 15:12:54.261 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10016.6,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRea…
01-01 15:12:54.263 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:12:54.263 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:12:54.263 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:12:54.263 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:12:54.263 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:12:54.263 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:12:54.263 E/unknown:ReactNative( 4374): _next@1:597059
```

### 142 audit 10 min
```
01-01 15:14:37.653 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10020.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":405.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":562,"firstReadyFrameObserved":false,"readinessMs":9049.3,"backgroundSettleMs":0,"…
01-01 15:14:37.654 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:14:37.654 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:14:37.654 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:14:37.654 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:14:37.654 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:14:37.654 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:14:37.654 E/unknown:ReactNative( 4374): _next@1:597059
```

### 143 audit 11 min
```
01-01 15:16:43.411 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1709.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/MoveBank%7C4bb8798f-6059-4dea-89f9-db5015a30c89%7CTRANS_AND_SAVINGS_ACCOUNTS%7CBonus%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderR…
01-01 15:16:43.413 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:16:43.413 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:16:43.413 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:16:43.413 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:16:43.413 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:16:43.413 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:16:43.413 E/unknown:ReactNative( 4374): _next@1:597059
```

### 144 audit 13 min
```
01-01 15:17:36.000 E/ReactNativeJS( 4374): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd4kyzl-157343c79cbfef6e","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":13833.6,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":275.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":30.1,"forwardWorkMs":30.1,"navigationCommitMs":0.1,"firstReadyFrameMs":30.1,"firstReadyFrameObserved":true,"readinessMs":30.1,"backgroundSettleMs":13527.1,"readinessQu…
01-01 15:17:36.001 E/unknown:ReactNative( 4374): ?anon_0_@1:3903588
01-01 15:17:36.001 E/unknown:ReactNative( 4374): ?anon_0_@1:3909393
01-01 15:17:36.001 E/unknown:ReactNative( 4374): SyntheticError@1:165012
01-01 15:17:36.001 E/unknown:ReactNative( 4374): Wrapper@1:165527
01-01 15:17:36.001 E/unknown:ReactNative( 4374): _callSuper@1:150393
01-01 15:17:36.001 E/unknown:ReactNative( 4374): _construct@1:165875
01-01 15:17:36.001 E/unknown:ReactNative( 4374): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 116 | 7 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 262, bank response unavailable 19
CDR values within rate type and published term: value present 4629, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

