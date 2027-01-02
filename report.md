# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 12 friction, 18 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "clear query and restore results"
- Friction: No reaction for at least 6.7 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 9.1 s after "open savings features"
- Friction: No reaction for at least 4.7 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: Dropped frames 58% to 74% on "open product"
- Slower: "scroll past attributes to history" content 3.1 s to 5.5 s
- Slower: Dropped frames 57% to 74% on "scroll rates 1"
- Slower: "scroll lenders" content 0.8 s to 3.2 s
- Slower: "return from bank behaviour" content 2.3 s to 5.1 s
- Slower: Dropped frames 44% to 65% on "verify and dismiss native bank response share"
- Slower: Dropped frames 59% to 75% on "open saved"
- Slower: Dropped frames 57% to 86% on "return from term deposit quote"
- Slower: "search Macquarie" content 2.2 s to 4.2 s
- Slower: "clear query and restore results" content 2.8 s to 10.2 s
- Slower: "clear query and restore results" reaction from 2.8 s to at least 4.6 s
- Slower: "verify saved rate after restart" content 3.2 s to 7.5 s
- Slower: Dropped frames 48% to 65% on "open product from saved rates"
- Slower: "open savings features" content 9.1 s to 13.7 s
- Slower: "choose ongoing savings" content 3.0 s to 8.2 s
- Slower: "reconcile saved savings matches" content 0.0 s to 2.1 s
- Slower: "leave savings profile" content 2.2 s to 13.8 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 8.8 s

**Initial Rates readiness:** 38.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #127 /node: 17.6 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #113 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #113 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 163 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 20
Baseline 1.0.604
**Audit live: outcome failed | 958 s | audit log 827698 bytes (audit-log.txt) https://paste.c-net.org/6f34d5c9-7066-36de-0ae9-2d54a1093095 | debug log 5693535 bytes read from host https://paste.c-net.org/b1dde920-4576-4b98-96b5-44bfebc46b1c**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14327 | +2792 | 219/289 | 89 | 457 | 1 errors; start 2785ms |
| 2 | open Rates from Market | 8016 | +4745 | 166/236 | 81 | 479 |  |
| 3 | open product | 54 | +19 | 20/27 | 105 | 509 | boot js-start 1088503, layout-mounted 1089099, cache-read 1089177, hydrated 1089262, splash-hide 1089262, manifest 1090297, resolved 1090400, core-fetched 1096755, core-saved 1098095, browse-ready 1098207, market-core 1098436, details-start 1103041, rows-prepared 1113047, search-index-idle 1113047, detail-filters-idle 1113047, leading-requested 1113047, last-intent 1113047, last-pricing 1113567, leading-scoped 1120982, leading-page 1120982, pricing-ready 1125008, last-rows 1125008, rates-ready 1127054, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10917, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1429, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 408 |
| 4 | scroll product | 816 | +85 | 34/53 | 69 | 506 |  |
| 5 | scroll open fees and features | 738 | +13 | 31/52 | 65 | 539 |  |
| 6 | scroll open eligibility and constraints | 3397 | +2647 | 42/63 | 81 | 600 |  |
| 7 | scroll product sources | 884 | +134 | 28/40 | 81 | 610 |  |
| 8 | scroll past attributes to history | 7868 | +4642 | 39/52 | 97 | 803 |  |
| 9 | back to rates | 2294 | -62 | 54/73 | 85 | 602 |  |
| 10 | scroll rates 1 | 817 | +15 | 35/47 | 89 | 599 |  |
| 11 | scroll rates 2 | 752 | +27 | 24/33 | 85 | 652 |  |
| 12 | scroll rates back | 702 | -2 |  |  | 679 |  |
| 13 | restore rates list after scrolls | 21 | +6 | 16/25 | 61 | 712 |  |
| 14 | open lenders | 7593 | +7555 | 28/28 | 250 | 704 |  |
| 15 | scroll lenders | 759 | +9 | 15/19 | 117 | 712 |  |
| 16 | back from lenders | 40 | +1 | 5/7 | 150 | 716 |  |
| 17 | switch to savings and see a priced account | 46 | +7 | 37/53 | 73 | 728 |  |
| 18 | open savings published catalogue from rates | 47 | +13 | 21/31 | 129 | 723 |  |
| 19 | back from savings catalogue | 47 | +6 | 22/30 | 121 | 742 |  |
| 20 | switch to term deposits and see a priced offer | 3801 | +3764 | 90/123 | 85 | 726 |  |
| 21 | open td published catalogue from rates | 53 | +16 | 23/37 | 129 | 717 |  |
| 22 | back from td catalogue | 45 | +11 | 21/28 | 117 | 741 |  |
| 23 | switch to home loans | 52 | +18 | 6/9 | 150 | 795 |  |
| 24 | open filters | 62 | +25 | 22/27 | 150 | 804 |  |
| 25 | close filters | 48 | +15 | 7/7 | 129 | 777 |  |
| 26 | open market from rates changes | 69 | +29 | 25/41 | 85 | 756 |  |
| 27 | return to rates after changes | 53 | +20 | 20/25 | 117 | 768 |  |
| 28 | open market | 51 | +9 | 21/30 | 109 | 771 |  |
| 29 | open bank behaviour | 49 | +17 | 22/31 | 117 | 774 |  |
| 30 | compare responses to other RBA direction | 868 |  | 22/34 | 93 | 784 |  |
| 31 | return from bank behaviour | 2296 | +2259 | 18/31 | 85 | 782 |  |
| 32 | open bank response fact sheet | 74 | +39 | 42/63 | 69 | 782 |  |
| 33 | verify and dismiss native bank response share | 18 | +5 | 15/23 | 101 | 779 |  |
| 34 | return from bank response fact sheet | 43 | +7 | 14/23 | 85 | 781 |  |
| 35 | open rba | 2589 | -129 | 46/59 | 65 | 794 |  |
| 36 | scroll rba | 765 | -20 | 35/52 | 69 | 788 |  |
| 37 | back from rba | 49 | +6 | 14/19 | 81 | 790 |  |
| 38 | collapse market movers before sharing | 44 | +11 | 8/13 | 61 | 787 |  |
| 39 | open customer benefit ranks | 55 | +25 | 10/13 | 61 | 789 |  |
| 40 | collapse customer benefit before sharing | 43 | +10 | 7/14 | 61 | 788 |  |
| 41 | verify and dismiss native Market changes share | 16 | +3 | 33/55 | 69 | 790 |  |
| 42 | scroll market | 825 | +121 | 29/43 | 73 | 789 |  |
| 43 | open saved | 58 | +24 | 21/28 | 89 | 790 |  |
| 44 | open saved bonus planner | 44 | +11 | 10/15 | 81 | 789 |  |
| 45 | inspect savings switch costs | 59 | +22 | 10/11 | 69 | 791 |  |
| 46 | collapse savings switch costs | 44 | +13 | 10/13 | 53 | 791 |  |
| 47 | return to rates | 47 | +15 | 15/20 | 117 | 808 |  |
| 48 | verify Income Plus rate history | 59 | -2894 | 16/25 | 300 | 429 | 1 errors |
| 49 | start category switch | 64 | +42 | 141/189 | 85 | 417 |  |
| 50 | open term deposits | 10740 | +4475 | 237/307 | 85 | 464 | boot js-start 1583778, layout-mounted 1584519, hydrated 1585407, splash-hide 1585407, cache-read 1587153, core-ready 1587176, manifest 1591590, resolved 1591770, rows-prepared 1593830, search-index-idle 1593830, detail-filters-idle 1593830, leading-requested 1593830, last-intent 1593830, last-pricing 1594948, leading-scoped 1599775, leading-page 1599775, pricing-ready 1601480, last-rows 1601480, rates-ready 1602213, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5674, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 453, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 114 |
| 51 | verify term deposit rates | 870 | +133 | 27/45 | 93 | 462 |  |
| 52 | inspect term deposit quote | 43 | +4 | 21/32 | 89 | 474 |  |
| 53 | return from term deposit quote | 42 | +6 | 18/21 | 69 | 479 |  |
| 54 | restore home loans | 45 | +13 | 17/26 | 73 | 521 |  |
| 55 | start search from rates | 20 | +7 | 13/22 | 65 | 551 |  |
| 56 | open savings search | 3697 | +754 | 136/180 | 89 | 598 |  |
| 57 | inspect savings quote | 52 | +16 | 22/29 | 113 | 567 |  |
| 58 | return from savings quote | 49 | +13 | 17/22 | 89 | 526 |  |
| 59 | search Macquarie | 138 | -8776 | 128/160 | 97 | 541 |  |
| 60 | verify Macquarie result | 2334 | +2320 | 52/68 | 81 | 475 | 1 errors |
| 61 | clear query and restore results | 6938 | +6889 | 48/66 | 81 | 485 |  |
| 62 | return from savings search | 4198 | +1198 | 68/100 | 81 | 553 |  |
| 63 | start filter rollback | 17 | +2 | 15/31 | 65 | 635 | 29 errors |
| 64 | open mortgage filter draft | 22519 | +214 | 22/26 | 200 | 652 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 11985 |  | 6/6 | 40 | 627 |  |
| 66 | select fixed in draft | 67 |  | 13/14 | 105 | 632 |  |
| 67 | discard unsaved filter draft | 49 |  | 9/10 | 150 | 642 |  |
| 68 | verify fixed was not applied | 48 |  | 23/24 | 150 | 650 |  |
| 69 | close verified filter draft | 41 |  | 10/10 | 150 | 613 |  |
| 70 | start save from rates | 17 | 0 | 0/1 | 11 | 621 |  |
| 71 | open unsaved rate | 49 | -9 | 20/28 | 89 | 637 |  |
| 72 | save a rate | 60 | +25 | 20/22 | 250 | 627 |  |
| 73 | keep alerts off | 43 | +13 | 5/5 | 150 | 627 |  |
| 74 | leave saved product | 47 | +15 | 13/19 | 85 | 642 |  |
| 75 | restart with a saved rate | 12371 | +3016 | 168/222 | 93 | 325 | 1 errors; start 2341ms |
| 76 | verify saved rate after restart | 4542 | +4507 | 23/38 | 150 | 318 |  |
| 77 | dismiss update before saved product | 16 | +4 |  |  | 313 |  |
| 78 | open product from saved rates | 43 | +12 | 17/26 | 73 | 603 |  |
| 79 | remove saved rate | 43 | +10 | 9/13 | 61 | 606 |  |
| 80 | leave removed product | 46 | +13 | 17/22 | 85 | 606 |  |
| 81 | follow browse rates recovery | 8082 | +3291 | 188/251 | 81 | 627 |  |
| 82 | start compare from rates | 17 | +5 | 19/26 | 81 | 657 | boot js-start 1861857, layout-mounted 1862365, hydrated 1862641, splash-hide 1862641, cache-read 1869260, core-ready 1869321, market-core 1869438, manifest 1871779, resolved 1871850, post-refresh-wait 1872505, rows-prepared 1934815, search-index-idle 1934815, detail-filters-idle 1934815, leading-requested 1934815, last-intent 1934815, last-pricing 1936206, leading-scoped 1942965, leading-page 1942965, pricing-ready 1947089, last-rows 1947089, rates-ready 1949713, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9794, filter-runs 2, filter-rows 34851, filter-yields 26, filter-ms 1503, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 831 |
| 83 | enter selection mode | 50 | +14 | 11/15 | 77 | 652 |  |
| 84 | select first comparison rate | 44 | +11 | 11/15 | 57 | 656 |  |
| 85 | select second comparison rate | 49 | +18 | 10/15 | 65 | 661 |  |
| 86 | open two-rate comparison | 44 | +4 | 25/34 | 105 | 674 |  |
| 87 | return from two-rate comparison | 48 | +12 | 25/29 | 93 | 676 |  |
| 88 | open savings profile | 18 | +2 | 14/25 | 77 | 604 |  |
| 89 | open savings features | 11390 | +4842 | 25/26 | 150 | 690 |  |
| 90 | require Card access | 43 | +12 | 14/14 | 85 | 710 |  |
| 91 | require PayID | 6903 | +340 | 11/16 | 97 | 578 |  |
| 92 | require Unlimited transactions | 6722 | +138 | 11/15 | 89 | 579 |  |
| 93 | require Bill payment | 9098 | +2638 | 12/13 | 65 | 681 |  |
| 94 | save four savings features | 6727 | +212 | 12/15 | 121 | 685 |  |
| 95 | open savings rate kinds | 44 | +12 | 21/24 | 200 | 667 |  |
| 96 | choose ongoing savings | 4601 | +4562 | 20/26 | 81 | 674 |  |
| 97 | reconcile saved savings matches | 22377 | +22355 | 50/75 | 77 | 704 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 16 | +4 | 10/22 | 61 | 687 |  |
| 99 | clear audit requirements | 50 | +20 | 31/53 | 85 | 679 |  |
| 100 | leave savings profile | 11046 | +11012 | 39/60 | 89 | 689 |  |
| 101 | restore home loans rates | 72 | -7726 | 90/117 | 85 | 721 |  |
| 102 | cold start | 4888 | -13180 | 35/48 | 350 | 309 | 1 errors; start 1769ms |
| 103 | /browse | 31 | +18 | 21/24 | 113 | 488 | boot js-start 2198290, layout-mounted 2198486, hydrated 2198599, splash-hide 2198599, cache-read 2200831, core-ready 2200847, market-core 2200974, manifest 2202687, resolved 2202884, post-refresh-wait 2203639, rows-prepared 2215978, search-index-idle 2215978, detail-filters-idle 2215978, leading-requested 2215978, last-intent 2215978, last-pricing 2216324, leading-scoped 2216996, leading-page 2216996, pricing-ready 2217675, last-rows 2217675, rates-ready 2218101, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 999, filter-runs 2, filter-rows 34851, filter-yields 26, filter-ms 172, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 55 |
| 104 | /watchlist | 16 | 0 | 12/18 | 69 | 490 |  |
| 105 | /market | 16 | +3 | 12/17 | 57 | 493 |  |
| 106 | /tools | 2689 | +2676 | 16/26 | 300 | 248 | 1 errors |
| 107 | /trends | 16 | +1 | 19/29 | 150 | 230 |  |
| 108 | /search | 19 | +3 | 34/44 | 150 | 462 | boot js-start 2244595, layout-mounted 2244766, hydrated 2244935, splash-hide 2244935, cache-read 2247138, core-ready 2247155, rows-prepared 2247423, search-index-idle 2247423, detail-filters-idle 2247423, last-intent 2247423, manifest 2250702, resolved 2250725, post-refresh-wait 2251236, leading-requested 2271509, last-pricing 2271732, leading-scoped 2273222, leading-page 2273222, pricing-ready 2274491, last-rows 2274491, rates-ready 2275051, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1787, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 457, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 28 |
| 109 | /banks | 17 | +5 | 29/33 | 121 | 466 |  |
| 110 | /bank-behaviour | 17 | +3 | 21/26 | 105 | 463 |  |
| 111 | /bank-rates | 4601 | +4589 | 19/25 | 89 | 486 |  |
| 112 | /categories | 17 | +1 | 34/40 | 113 | 518 |  |
| 113 | /catalogue | 22338 | +22326 | 35/44 | 109 | 630 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 114 | /compare | 16 | +3 | 10/15 | 125 | 485 |  |
| 115 | /matches | 2247 | +2234 | 33/49 | 81 | 517 |  |
| 116 | /calculator | 309 | +297 | 22/25 | 250 | 232 | 1 errors |
| 117 | /projections | 8147 | +8134 | 21/27 | 400 | 266 | 1 errors |
| 118 | /profile | 16 | +4 | 13/22 | 61 | 262 |  |
| 119 | /research | 4447 | +4405 | 17/30 | 77 | 309 |  |
| 120 | /rba | 17 | +5 | 12/17 | 150 | 335 |  |
| 121 | /rba-response | 16 | +3 | 20/33 | 73 | 334 |  |
| 122 | /settings | 15 | +2 | 19/29 | 73 | 343 |  |
| 123 | /about | 16 | +4 | 10/23 | 57 | 336 |  |
| 124 | /terms | 16 | +4 | 16/23 | 65 | 337 |  |
| 125 | /privacy | 15 | +3 |  |  | 337 |  |
| 126 | /third-party-notices | 17 | +5 | 12/23 | 73 | 341 |  |
| 127 | /node | 22340 | +22327 | 21/32 | 150 | 635 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 22 | +10 | 29/40 | 117 | 639 |  |
| 129 | /calculation-receipt | 16 | +4 | 16/25 | 69 | 639 |  |
| 130 | /rate-receipt | 22 | +10 | 8/12 | 61 | 642 |  |
| 131 | warm resume | 708 | -240 | 4/5 | 105 | 684 | start 384ms |
| 132 | cold relaunch | 5088 | +925 | 34/42 | 300 | 309 | 1 errors; start 1826ms |
| 133 | about | 16 | +3 | 11/21 | 65 | 300 |  |
| 134 | audit screen | 45 | +11 | 107/219 | 69 | 306 |  |
| 135 | audit 0 min | 0 | 0 | 25/28 | 97 | 689 |  |
| 136 | audit 1 min | 0 | 0 | 632/723 | 113 | 1061 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 787/888 | 113 | 1070 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 758/850 | 113 | 1109 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 391/436 | 109 | 1215 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 347/406 | 113 | 1126 | 80 errors |
| 141 | audit 8 min | 0 |  | 934/1050 | 121 | 1171 | 80 errors |
| 142 | audit 9 min | 0 | 0 | 390/447 | 117 | 1232 | 80 errors |
| 143 | audit 11 min | 0 |  | 568/637 | 105 | 1217 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 351/406 | 101 | 1289 | 80 errors |
| 145 | audit 13 min | 0 | 0 | 835/940 | 117 | 1271 | 80 errors |
| 146 | audit 14 min | 0 | 0 | 194/243 | 46 | 1299 |  |
| 147 | audit 15 min | 0 | 0 | 25/34 | 73 | 1336 |  |
| 148 | audit finished | 0 | 0 | 96/165 | 69 | 1311 |  |
| 149 | audit result 1 | 0 | 0 | 100/160 | 69 | 1320 |  |
| 150 | audit result 2 | 0 | 0 | 34/53 | 69 | 1317 |  |
| 151 | audit result 3 | 0 | 0 | 31/54 | 65 | 1315 |  |
| 152 | audit result 4 | 0 | 0 | 33/51 | 77 | 1318 |  |
| 153 | audit result 5 | 0 | 0 | 32/49 | 77 | 1319 |  |
| 154 | audit result 6 | 0 | 0 | 19/36 | 57 | 1317 |  |
| 155 | audit result 7 | 0 | 0 | 13/26 | 73 | 1316 |  |
| 156 | audit result 8 | 0 | 0 | 15/28 | 57 | 1320 |  |
| 157 | audit result 9 | 0 | 0 | 14/27 | 65 | 1318 |  |
| 158 | audit result 10 | 0 | 0 | 14/27 | 53 | 1318 |  |
| 159 | audit result 11 | 0 | 0 | 16/25 | 61 | 1321 |  |
| 160 | audit result 12 | 0 | 0 | 14/26 | 57 | 1319 |  |
| 161 | about for debug log | 17 | +2 | 28/53 | 65 | 1334 |  |
| 162 | debug log screen | 26 | +12 | 111/212 | 61 | 1336 |  |
| 163 | debug log uploaded | 0 | 0 | 23/31 | 117 | 1354 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23687): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8436 for commandId: blur
```

## Errors

### 1 open app
```
01-02 03:14:11.198 E/australianrates(18053): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 03:22:26.485 E/australianrates(23687): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 03:24:23.125 E/FrameTracker(23687): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	... 19 more
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.os.Looper.loop(Looper.java:294)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 03:24:59.163 E/unknown:MountItemDispatcher(23687): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 03:27:04.920 E/australianrates(27021): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-02 03:32:41.894 E/australianrates(30938): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-02 03:33:28.398 E/australianrates(31536): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-02 03:35:45.965 E/australianrates( 1190): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-02 03:36:01.914 E/australianrates( 1610): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-02 03:39:27.848 E/australianrates( 4506): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-02 03:40:47.965 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12993.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":277.2,"liveStage:revision:verified:ms":67,"liveStage:Core asset:downloaded:ms":329.2,"liveStage:Core asset:hash-verified:ms":19.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":339.5,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":261,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":623.1,"liveStage:Details asset:downloaded:ms":2307.9,"liveStage:Details asset:hash-verified:ms":86,"liveStage:Details asset:native-inflated-and-te…
01-02 03:40:47.967 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:40:47.967 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:40:47.967 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:40:47.967 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:40:47.967 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:40:47.967 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:40:47.967 E/unknown:ReactNative( 4506): _next@1:597059
```

### 137 audit 3 min
```
01-02 03:42:42.168 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"journey-lender-cold","label":"Lender details (cold)","kind":"journey","status":"fail","durationMs":2320.5,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1242.2,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"cold","expectedPath":"/bank/Easy%20Street","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":1242.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":408.68235100014135,"backgroundSettleMs":732.9,"destinationReadinessMs":408.7,"backgroundTasks":"Bank response analysis","backMs":41.1,"firstBackMs":41.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestina…
01-02 03:42:42.223 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:42:42.223 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:42:42.223 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:42:42.223 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:42:42.223 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:42:42.223 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:42:42.223 E/unknown:ReactNative( 4506): _next@1:597059
```

### 138 audit 4 min
```
01-02 03:43:58.748 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1835.8,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-62","actionMs":705.7,"preActionWaitMs":4.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
01-02 03:43:58.753 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:43:58.753 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:43:58.753 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:43:58.753 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:43:58.753 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:43:58.753 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:43:58.753 E/unknown:ReactNative( 4506): _next@1:597059
```

### 139 audit 6 min
```
01-02 03:45:41.780 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1770.5,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":629.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInter…
01-02 03:45:41.781 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:45:41.781 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:45:41.781 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:45:41.781 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:45:41.781 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:45:41.781 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:45:41.781 E/unknown:ReactNative( 4506): _next@1:597059
```

### 140 audit 7 min
```
01-02 03:46:19.330 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1638.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"…
01-02 03:46:19.332 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:46:19.332 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:46:19.332 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:46:19.332 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:46:19.332 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:46:19.332 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:46:19.332 E/unknown:ReactNative( 4506): _next@1:597059
```

### 141 audit 8 min
```
01-02 03:47:19.538 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
01-02 03:47:19.539 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:47:19.539 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:47:19.539 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:47:19.539 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:47:19.539 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:47:19.539 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:47:19.539 E/unknown:ReactNative( 4506): _next@1:597059
```

### 142 audit 9 min
```
01-02 03:49:13.591 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10027.8,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":402.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":913.1,"firstReadyFrameObserved":false,"readinessMs":8708.7,"backgroundSettleMs":0…
01-02 03:49:13.593 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:49:13.593 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:49:13.593 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:49:13.593 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:49:13.593 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:49:13.593 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:49:13.593 E/unknown:ReactNative( 4506): _next@1:597059
```

### 143 audit 11 min
```
01-02 03:50:18.796 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-repeat.route.product-calculation.product.open","label":"route.product-calculation: product.open (repeat)","kind":"journey","status":"fail","durationMs":1654.5,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":532,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollD…
01-02 03:50:18.798 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:50:18.798 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:50:18.798 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:50:18.798 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:50:18.798 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:50:18.798 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:50:18.798 E/unknown:ReactNative( 4506): _next@1:597059
```

### 144 audit 12 min
```
01-02 03:51:17.515 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1451.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2027-01-01…
01-02 03:51:17.516 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:51:17.516 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:51:17.516 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:51:17.516 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:51:17.516 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:51:17.516 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:51:17.516 E/unknown:ReactNative( 4506): _next@1:597059
```

### 145 audit 13 min
```
01-02 03:52:09.304 E/ReactNativeJS( 4506): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydvj6kn-2c0460b6b1368c9d","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
01-02 03:52:09.309 E/unknown:ReactNative( 4506): ?anon_0_@1:3903588
01-02 03:52:09.309 E/unknown:ReactNative( 4506): ?anon_0_@1:3909393
01-02 03:52:09.309 E/unknown:ReactNative( 4506): SyntheticError@1:165012
01-02 03:52:09.309 E/unknown:ReactNative( 4506): Wrapper@1:165527
01-02 03:52:09.309 E/unknown:ReactNative( 4506): _callSuper@1:150393
01-02 03:52:09.309 E/unknown:ReactNative( 4506): _construct@1:165875
01-02 03:52:09.309 E/unknown:ReactNative( 4506): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 8 / 495 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 261, bank response unavailable 20
CDR values within rate type and published term: value present 4630, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

