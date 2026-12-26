# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 12 friction, 6 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "clear query and restore results"
- Friction: No reaction for at least 6.6 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 7.6 s after "verify saved rate after restart"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 9.0 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 62% to 79% on "open product"
- Slower: Dropped frames 50% to 67% on "scroll rba"
- Slower: "start category switch" content 0.1 s to 3.1 s
- Slower: "verify saved rate after restart" content 8.2 s to 13.7 s
- Slower: "reset empty savings view" content 3.0 s to 7.0 s
- Slower: "open a priced matching account" content 2.8 s to 6.8 s

**Initial Rates readiness:** 40.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #130 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #116 /catalogue: 17.7 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 166 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.598
**Audit live: outcome failed | 998 s | audit log 855718 bytes (audit-log.txt) https://paste.c-net.org/b54691a2-1f8c-5791-f7c3-2d112081ee02 | debug log 5823044 bytes read from host https://paste.c-net.org/54a0aeec-b80b-8fd7-3c14-6f5e4196fa85**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16417 | +1518 | 248/350 | 81 | 471 | 1 errors; start 2513ms |
| 2 | open Rates from Market | 7560 | -24723 | 165/218 | 89 | 513 |  |
| 3 | open product | 50 | -4 | 22/28 | 97 | 544 | boot js-start 1069792, layout-mounted 1070321, cache-read 1070486, hydrated 1070636, splash-hide 1070636, manifest 1071464, resolved 1071513, core-fetched 1079863, core-saved 1080883, browse-ready 1080982, market-core 1081233, details-start 1086196, rows-prepared 1095961, search-index-idle 1095961, detail-filters-idle 1095961, leading-requested 1095961, last-intent 1095961, last-pricing 1096272, leading-scoped 1103406, leading-page 1103406, pricing-ready 1107576, last-rows 1107576, rates-ready 1109803, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10468, filter-runs 2, filter-rows 36294, filter-yields 28, filter-ms 1644, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 407 |
| 4 | scroll product | 792 | +6 | 32/49 | 81 | 541 |  |
| 5 | scroll open fees and features | 815 | +47 | 35/52 | 69 | 573 |  |
| 6 | scroll open eligibility and constraints | 3364 | +63 | 38/55 | 81 | 633 |  |
| 7 | scroll product sources | 760 | +52 | 20/33 | 77 | 646 |  |
| 8 | scroll past attributes to history | 860 | +36 | 35/44 | 85 | 653 |  |
| 9 | back to rates | 50 | +5 | 18/22 | 73 | 687 |  |
| 10 | scroll rates 1 | 4011 | +3256 | 112/160 | 81 | 814 |  |
| 11 | scroll rates 2 | 780 | -2 | 38/51 | 81 | 570 |  |
| 12 | scroll rates back | 695 | -14 |  |  | 610 |  |
| 13 | restore rates list after scrolls | 16 | -11 | 16/25 | 77 | 718 |  |
| 14 | open lenders | 7195 | -2642 | 24/28 | 200 | 752 |  |
| 15 | scroll lenders | 831 | -29 | 23/24 | 150 | 723 |  |
| 16 | back from lenders | 46 | -1 | 5/5 | 200 | 724 |  |
| 17 | switch to savings and see a priced account | 54 | -18 | 50/69 | 81 | 741 |  |
| 18 | open savings published catalogue from rates | 6892 | +150 | 23/36 | 97 | 748 |  |
| 19 | back from savings catalogue | 39 | -1 | 22/27 | 150 | 767 |  |
| 20 | switch to term deposits and see a priced offer | 3378 | +81 | 87/120 | 97 | 806 |  |
| 21 | open td published catalogue from rates | 45 | +1 | 26/36 | 93 | 792 |  |
| 22 | back from td catalogue | 43 | +3 | 20/28 | 101 | 781 |  |
| 23 | switch to home loans | 48 | -13 | 8/10 | 150 | 824 |  |
| 24 | open filters | 46 | -22 | 23/25 | 200 | 830 |  |
| 25 | close filters | 42 | -24 | 9/10 | 250 | 838 |  |
| 26 | open market from rates changes | 44 | -15 | 35/54 | 77 | 847 |  |
| 27 | return to rates after changes | 56 | +17 | 20/26 | 117 | 803 |  |
| 28 | open market | 44 | -4 | 22/30 | 89 | 806 |  |
| 29 | open bank behaviour | 44 | -15 | 18/31 | 150 | 814 |  |
| 30 | compare responses to cuts | 57 | -1 | 10/14 | 69 | 810 |  |
| 31 | return from bank behaviour | 43 | -4 | 22/29 | 101 | 810 |  |
| 32 | open bank response fact sheet | 55 | -61 | 33/53 | 81 | 814 |  |
| 33 | verify and dismiss native bank response share | 16 | -1 | 15/20 | 150 | 813 |  |
| 34 | return from bank response fact sheet | 41 | +1 | 12/24 | 73 | 815 |  |
| 35 | open rba | 2641 | +47 | 96/111 | 65 | 835 |  |
| 36 | scroll rba | 789 | +64 | 34/51 | 77 | 825 |  |
| 37 | back from rba | 45 | -2 | 11/19 | 81 | 828 |  |
| 38 | collapse market movers before sharing | 48 | -17 | 10/13 | 61 | 824 |  |
| 39 | open customer benefit ranks | 52 | -20 | 8/13 | 61 | 826 |  |
| 40 | collapse customer benefit before sharing | 59 | +10 | 8/13 | 69 | 825 |  |
| 41 | verify and dismiss native Market changes share | 16 | 0 | 34/57 | 85 | 828 |  |
| 42 | scroll market | 730 | -49 | 27/40 | 89 | 826 |  |
| 43 | open saved | 43 | +2 | 22/35 | 77 | 828 |  |
| 44 | open saved bonus planner | 48 | +1 | 10/14 | 89 | 826 |  |
| 45 | inspect savings switch costs | 59 | +6 | 10/10 | 81 | 828 |  |
| 46 | collapse savings switch costs | 50 | +7 | 8/12 | 61 | 828 |  |
| 47 | return to rates | 48 | -4 | 19/25 | 105 | 845 |  |
| 48 | verify Income Plus rate history | 83 | -2738 | 22/29 | 300 | 392 | 1 errors |
| 49 | start category switch | 47 | -76 | 97/132 | 81 | 421 | boot js-start 1567736, layout-mounted 1568193, hydrated 1569298, splash-hide 1569298, cache-read 1571299, core-ready 1571324, manifest 1575303, resolved 1575329, rows-prepared 1580446, search-index-idle 1580446, detail-filters-idle 1580446, leading-requested 1580446, last-intent 1580446, last-pricing 1581684, leading-scoped 1584777, leading-page 1584777, pricing-ready 1586342, last-rows 1586342, rates-ready 1587134, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3531, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 511, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 117 |
| 50 | open term deposits | 15988 | +11722 | 358/462 | 85 | 474 |  |
| 51 | verify term deposit rates | 807 | -40 | 32/42 | 85 | 474 |  |
| 52 | inspect term deposit quote | 47 | -5 | 21/30 | 89 | 485 |  |
| 53 | return from term deposit quote | 42 | 0 | 14/21 | 97 | 490 |  |
| 54 | restore home loans | 44 | -23054 | 17/28 | 69 | 532 |  |
| 55 | start search from rates | 21 | +3 | 19/25 | 77 | 567 |  |
| 56 | open savings search | 3562 | -2946 | 91/126 | 85 | 535 |  |
| 57 | inspect savings quote | 50 | 0 | 25/31 | 77 | 533 |  |
| 58 | return from savings quote | 39 | -10 | 15/21 | 77 | 534 |  |
| 59 | search Macquarie | 70 | +32 | 119/148 | 117 | 549 |  |
| 60 | verify Macquarie result | 4474 | -89 | 51/68 | 73 | 718 | 1 errors |
| 61 | clear query and restore results | 6815 | -7998 | 47/64 | 69 | 752 |  |
| 62 | return from savings search | 3048 | -310 | 55/73 | 93 | 623 |  |
| 63 | start filter rollback | 23 | +6 | 18/28 | 85 | 624 | 29 errors |
| 64 | open mortgage filter draft | 22339 | -17 | 22/24 | 150 | 725 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 11656 | -9074 | 6/6 | 32 | 687 |  |
| 66 | select fixed in draft | 47 |  | 11/14 | 85 | 695 |  |
| 67 | discard unsaved filter draft | 42 |  | 7/7 | 150 | 703 |  |
| 68 | verify fixed was not applied | 44 |  | 22/26 | 150 | 710 |  |
| 69 | close verified filter draft | 42 |  | 7/8 | 200 | 712 |  |
| 70 | start save from rates | 23 | +4 | 0/1 | 15 | 685 |  |
| 71 | open unsaved rate | 55 | -6 | 17/27 | 81 | 695 |  |
| 72 | save a rate | 45 | -17 | 24/28 | 200 | 687 |  |
| 73 | keep alerts off | 55 | +6 | 5/5 | 150 | 686 |  |
| 74 | leave saved product | 50 | +9 | 15/21 | 81 | 700 |  |
| 75 | restart with a saved rate | 10781 | +490 | 135/185 | 93 | 355 | 1 errors; start 3081ms |
| 76 | verify saved rate after restart | 10123 | +5621 | 33/49 | 97 | 316 |  |
| 77 | dismiss update before saved product | 15 | -2 |  |  | 304 |  |
| 78 | open product from saved rates | 73 | +30 | 17/27 | 89 | 499 |  |
| 79 | remove saved rate | 55 | +5 | 11/14 | 81 | 501 |  |
| 80 | leave removed product | 54 | +10 | 12/22 | 81 | 501 |  |
| 81 | follow browse rates recovery | 7269 | -16124 | 171/225 | 85 | 523 |  |
| 82 | start compare from rates | 18 | -7013 | 13/20 | 81 | 549 | boot js-start 1853500, layout-mounted 1854270, hydrated 1854399, splash-hide 1854399, cache-read 1859467, core-ready 1859502, market-core 1859705, manifest 1861932, resolved 1861960, post-refresh-wait 1863161, rows-prepared 1931757, search-index-idle 1931757, detail-filters-idle 1931757, leading-requested 1931757, last-intent 1931757, last-pricing 1933231, leading-scoped 1939354, leading-page 1939354, pricing-ready 1943403, last-rows 1943403, rates-ready 1945598, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9384, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 1516, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 430 |
| 83 | enter selection mode | 47 | +2 | 10/17 | 61 | 549 |  |
| 84 | select first comparison rate | 47 | +6 | 10/15 | 61 | 550 |  |
| 85 | select second comparison rate | 53 | -8 | 10/12 | 53 | 556 |  |
| 86 | open two-rate comparison | 52 | +8 | 22/30 | 150 | 572 |  |
| 87 | return from two-rate comparison | 46 | +6 | 24/29 | 93 | 577 |  |
| 88 | open savings profile | 17 | -5 | 16/26 | 77 | 586 |  |
| 89 | open savings features | 42 | -8818 | 24/26 | 150 | 599 |  |
| 90 | require Card access | 66 | +12 | 12/15 | 89 | 662 |  |
| 91 | require PayID | 11178 | +2162 | 10/15 | 77 | 734 |  |
| 92 | require Unlimited transactions | 8975 | +62 | 13/15 | 89 | 604 |  |
| 93 | require Bill payment | 8852 | -21 | 11/15 | 85 | 607 |  |
| 94 | save four savings features | 8909 | -41 | 12/15 | 125 | 709 |  |
| 95 | open savings rate kinds | 41 | +1 | 19/22 | 200 | 691 |  |
| 96 | choose ongoing savings | 42 | 0 | 23/27 | 97 | 699 |  |
| 97 | reconcile saved savings matches | 30 | -6661 | 67/93 | 81 | 722 |  |
| 98 | narrow saved accounts to an empty search | 127 | -4482 | 96/107 | 150 | 710 |  |
| 99 | reset empty savings view | 4640 | +4592 | 29/35 | 81 | 711 | 1 errors |
| 100 | open a priced matching account | 4578 | +4527 | 27/41 | 73 | 718 |  |
| 101 | restore audit profile | 16 | +1 | 17/25 | 65 | 719 |  |
| 102 | clear audit requirements | 51 | +6 | 32/59 | 73 | 719 |  |
| 103 | leave savings profile | 11074 | -69 | 14/25 | 61 | 737 |  |
| 104 | restore home loans rates | 19 | -3769 | 85/101 | 85 | 746 |  |
| 105 | cold start | 4866 | -219 | 38/53 | 150 | 321 | 1 errors; start 1564ms |
| 106 | /browse | 29 | -3295 | 18/20 | 200 | 660 | boot js-start 2177079, layout-mounted 2177294, hydrated 2177369, splash-hide 2177369, cache-read 2179500, core-ready 2179517, market-core 2179576, manifest 2181662, resolved 2181753, post-refresh-wait 2182285, rows-prepared 2194441, search-index-idle 2194441, detail-filters-idle 2194441, leading-requested 2194441, last-intent 2194441, last-pricing 2194798, leading-scoped 2195454, leading-page 2195454, pricing-ready 2196117, last-rows 2196117, rates-ready 2196403, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 969, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 157, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 53 |
| 107 | /watchlist | 17 | -1 | 12/17 | 69 | 662 |  |
| 108 | /market | 22 | +4 | 10/14 | 61 | 665 |  |
| 109 | /tools | 2583 | +2566 | 16/25 | 350 | 263 | 1 errors |
| 110 | /trends | 17 | +1 | 20/32 | 121 | 234 |  |
| 111 | /search | 19 | +2 | 38/46 | 150 | 525 | boot js-start 2222277, layout-mounted 2222465, hydrated 2222652, splash-hide 2222652, cache-read 2224633, core-ready 2224651, rows-prepared 2225055, search-index-idle 2225055, detail-filters-idle 2225055, last-intent 2225055, manifest 2228145, resolved 2228181, post-refresh-wait 2228785, leading-requested 2248946, last-pricing 2249476, leading-scoped 2250552, leading-page 2250552, pricing-ready 2251684, last-rows 2251684, rates-ready 2252000, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1758, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 182, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 60 |
| 112 | /banks | 17 | -12 | 30/39 | 121 | 496 |  |
| 113 | /bank-behaviour | 19 | +3 | 24/31 | 109 | 503 |  |
| 114 | /bank-rates | 4573 | +2358 | 23/30 | 81 | 524 |  |
| 115 | /categories | 19 | -4449 | 35/45 | 81 | 557 |  |
| 116 | /catalogue | 22355 | +22340 | 33/42 | 109 | 556 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 16 | 0 | 11/17 | 129 | 622 |  |
| 118 | /matches | 8805 | +6443 | 31/50 | 85 | 731 |  |
| 119 | /calculator | 138 | +117 | 20/26 | 300 | 282 | 1 errors |
| 120 | /projections | 8174 | +8157 | 20/26 | 450 | 263 | 1 errors |
| 121 | /profile | 15 | 0 | 12/22 | 73 | 244 |  |
| 122 | /research | 4426 | +4410 | 18/27 | 73 | 329 |  |
| 123 | /rba | 16 | 0 | 9/17 | 125 | 341 |  |
| 124 | /rba-response | 15 | 0 | 22/33 | 77 | 348 |  |
| 125 | /settings | 19 | +3 | 16/27 | 81 | 357 |  |
| 126 | /about | 17 | +2 | 13/23 | 65 | 357 |  |
| 127 | /terms | 15 | -1 | 14/24 | 65 | 357 |  |
| 128 | /privacy | 15 | -2 |  |  | 357 |  |
| 129 | /third-party-notices | 16 | 0 | 14/22 | 65 | 360 |  |
| 130 | /node | 22404 | +22387 | 25/29 | 150 | 693 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 17 | 0 | 34/46 | 109 | 671 |  |
| 132 | /calculation-receipt | 21 | +4 | 14/23 | 65 | 675 |  |
| 133 | /rate-receipt | 22 | +7 | 8/10 | 105 | 678 |  |
| 134 | warm resume | 1159 | +323 | 4/5 | 200 | 679 |  |
| 135 | cold relaunch | 7143 | +94 | 31/45 | 300 | 318 | 1 errors; start 1556ms |
| 136 | about | 16 | -2243 | 12/22 | 81 | 313 |  |
| 137 | audit screen | 41 | -10 | 112/217 | 65 | 314 |  |
| 138 | audit 0 min | 0 | 0 | 27/29 | 129 | 738 |  |
| 139 | audit 1 min | 0 | 0 | 715/796 | 105 | 1006 | 80 errors |
| 140 | audit 3 min | 0 | 0 | 865/979 | 113 | 1170 | 80 errors |
| 141 | audit 5 min | 0 |  | 866/991 | 117 | 1166 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 385/445 | 105 | 1264 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 916/1037 | 117 | 1203 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 794/912 | 117 | 1312 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 153/172 | 93 | 1192 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 368/435 | 109 | 1285 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 762/891 | 117 | 1256 | 80 errors |
| 148 | audit 14 min | 0 |  | 168/203 | 44 | 1285 |  |
| 149 | audit 15 min | 0 | 0 | 44/51 | 77 | 1288 |  |
| 150 | audit 16 min | 0 | 0 | 86/140 | 69 | 1314 |  |
| 151 | audit finished | 0 | 0 | 34/48 | 77 | 1274 |  |
| 152 | audit result 1 | 0 | 0 | 89/152 | 73 | 1278 |  |
| 153 | audit result 2 | 0 | 0 | 31/52 | 77 | 1275 |  |
| 154 | audit result 3 | 0 | 0 | 28/54 | 69 | 1273 |  |
| 155 | audit result 4 | 0 | 0 | 31/50 | 73 | 1272 |  |
| 156 | audit result 5 | 0 | 0 | 29/53 | 73 | 1275 |  |
| 157 | audit result 6 | 0 | 0 | 22/40 | 73 | 1273 |  |
| 158 | audit result 7 | 0 | 0 | 15/26 | 65 | 1273 |  |
| 159 | audit result 8 | 0 | 0 | 15/24 | 69 | 1276 |  |
| 160 | audit result 9 | 0 | 0 | 16/26 | 65 | 1274 |  |
| 161 | audit result 10 | 0 | 0 | 13/25 | 48 | 1274 |  |
| 162 | audit result 11 | 0 | 0 | 13/24 | 61 | 1277 |  |
| 163 | audit result 12 | 0 | 0 | 17/27 | 69 | 1275 |  |
| 164 | about for debug log | 18 | -21426 | 30/50 | 69 | 1293 |  |
| 165 | debug log screen | 20 | +1 | 109/210 | 61 | 1286 |  |
| 166 | debug log uploaded | 0 | 0 | 27/31 | 89 | 1312 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23982): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-26 08:52:15.475 E/australianrates(18172): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 09:00:33.325 E/australianrates(23982): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 09:02:35.507 E/FrameTracker(23982): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	... 19 more
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at B3.h.doFrame(SourceFile:1)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.os.Looper.loop(Looper.java:294)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 09:03:13.328 E/unknown:MountItemDispatcher(23982): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-26 09:05:18.751 E/australianrates(27362): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-26 09:09:38.455 E/FrameTracker(27362): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-26 09:10:43.351 E/australianrates(31502): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-26 09:11:28.711 E/australianrates(32106): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-26 09:13:53.472 E/australianrates( 2157): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-26 09:14:11.442 E/australianrates( 2490): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-26 09:17:37.217 E/australianrates( 5270): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-26 09:18:58.857 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14069.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":263.3,"liveStage:revision:verified:ms":50.6,"liveStage:Core asset:downloaded:ms":268.5,"liveStage:Core asset:hash-verified:ms":13.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":333.8,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":255.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":635.4,"liveStage:Details asset:downloaded:ms":2465.8,"liveStage:Details asset:hash-verified:ms":58.1,"liveStage:Details asset:native-inflated-…
12-26 09:18:58.859 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:18:58.859 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:18:58.859 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:18:58.859 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:18:58.859 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:18:58.859 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:18:58.859 E/unknown:ReactNative( 5270): _next@1:598318
```

### 140 audit 3 min
```
12-26 09:21:01.635 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"journey-lender-cold","label":"Lender details (cold)","kind":"journey","status":"fail","durationMs":2084.7,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":719.1,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"cold","expectedPath":"/bank/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":719.1,"firstReadyFrameObserved":true,"firstReadyFrameMs":377.1237849998288,"backgroundSettleMs":899.3,"destinationReadinessMs":377.1,"backgroundTasks":"Bank response analysis","backMs":132.6,"firstBackMs":132.6,"firstBackDestination":"/pe…
12-26 09:21:01.637 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:21:01.637 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:21:01.637 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:21:01.637 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:21:01.637 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:21:01.637 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:21:01.637 E/unknown:ReactNative( 5270): _next@1:598318
```

### 141 audit 5 min
```
12-26 09:22:46.374 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10006.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":128.9,"preActionWaitMs":670,"preActionQuietWindowReused":fals…
12-26 09:22:46.375 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:22:46.375 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:22:46.375 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:22:46.375 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:22:46.375 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:22:46.375 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:22:46.375 E/unknown:ReactNative( 5270): _next@1:598318
```

### 142 audit 7 min
```
12-26 09:24:32.915 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1382.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CTMD_GLCM%7CTERM_DEPOSITS%7CTerm%20Deposit%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBef…
12-26 09:24:32.917 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:24:32.917 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:24:32.917 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:24:32.917 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:24:32.917 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:24:32.917 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:24:32.917 E/unknown:ReactNative( 5270): _next@1:598318
```

### 143 audit 8 min
```
12-26 09:25:28.919 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.8,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-26 09:25:28.922 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:25:28.922 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:25:28.922 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:25:28.922 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:25:28.922 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:25:28.922 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:25:28.922 E/unknown:ReactNative( 5270): _next@1:598318
```

### 144 audit 10 min
```
12-26 09:27:29.027 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10028.2,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":253.5,"preActionWaitMs":1.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-26 09:27:29.028 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:27:29.028 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:27:29.028 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:27:29.028 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:27:29.028 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:27:29.028 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:27:29.028 E/unknown:ReactNative( 5270): _next@1:598318
```

### 145 audit 11 min
```
12-26 09:29:14.401 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":2091.5,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Australian%20Mutual%20Bank%20LTD%7C1b095694-1e71-11f1-b05f-325096b39f47%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Fixed%20Rate%20Interest%20Only%20Home%20Loan%20Investor","expectedPath":"/product/Australian%20Mutual%20Bank%20LTD%7C1b095694-1e71-11f1-b05f-325096b39f47%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Fixed%20Rate%20Interest%20Only%20Home%20Loan%20Investor","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":…
12-26 09:29:14.403 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:29:14.403 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:29:14.403 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:29:14.403 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:29:14.403 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:29:14.403 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:29:14.403 E/unknown:ReactNative( 5270): _next@1:598318
```

### 146 audit 12 min
```
12-26 09:29:40.015 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1425.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CTMD_GLCM%7CTERM_DEPOSITS%7CTerm%20Deposit%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"act…
12-26 09:29:40.016 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:29:40.016 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:29:40.016 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:29:40.016 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:29:40.016 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:29:40.016 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:29:40.016 E/unknown:ReactNative( 5270): _next@1:598318
```

### 147 audit 13 min
```
12-26 09:30:43.708 E/ReactNativeJS( 5270): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my47j3ml-97c636e0935f2f1c","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout"…
12-26 09:30:43.711 E/unknown:ReactNative( 5270): ?anon_0_@1:3965723
12-26 09:30:43.711 E/unknown:ReactNative( 5270): ?anon_0_@1:3971528
12-26 09:30:43.711 E/unknown:ReactNative( 5270): SyntheticError@1:166315
12-26 09:30:43.711 E/unknown:ReactNative( 5270): Wrapper@1:166830
12-26 09:30:43.711 E/unknown:ReactNative( 5270): _callSuper@1:151694
12-26 09:30:43.711 E/unknown:ReactNative( 5270): _construct@1:167178
12-26 09:30:43.711 E/unknown:ReactNative( 5270): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 126 | 6 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 291, bank response unavailable 17
CDR values within rate type and published term: value present 4072, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

