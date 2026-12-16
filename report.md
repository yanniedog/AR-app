# App explorer: 1.0.549 (605)

**Real-use session FAIL vs 1.0.547: 1 broken, 11 friction, 16 slower**

- Broken: Screen never settled on "open mortgage filter draft"
- Friction: No reaction for at least 4.4 s after "open Rates from Market"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.4 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "open Rates from Market" content 2.9 s to 9.2 s
- Slower: Dropped frames 35% to 54% on "restore rates list after scrolls"
- Slower: Dropped frames 46% to 63% on "open savings published catalogue from rates"
- Slower: Dropped frames 50% to 68% on "open td published catalogue from rates"
- Slower: Dropped frames 38% to 59% on "open market"
- Slower: Dropped frames 42% to 67% on "open bank behaviour"
- Slower: "compare responses to cuts" content 2.2 s to 6.5 s
- Slower: Dropped frames 41% to 63% on "open bank response fact sheet"
- Slower: Dropped frames 52% to 77% on "return to rates"
- Slower: "open term deposits" content 2.8 s to 4.5 s
- Slower: Dropped frames 41% to 61% on "open savings search"
- Slower: Dropped frames 71% to 90% on "save a rate"
- Slower: Dropped frames 39% to 71% on "leave saved product"
- Slower: Dropped frames 56% to 74% on "open product from saved rates"
- Slower: "open a priced matching account" content 3.1 s to 7.1 s
- Slower: Dropped frames 31% to 46% on "restore audit profile"

**Initial Rates readiness:** 131.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 11.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 164 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 19
Baseline 1.0.547
**Audit live: outcome failed | 925 s | audit log 892637 bytes (audit-log.txt) https://paste.c-net.org/50b4e14d-be13-eee0-ecfb-f6d192b1f4c7 | debug log 6067730 bytes read from host https://paste.c-net.org/7f40ce44-da5b-1835-79b4-8b54b81c8065**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16913 | +1778 | 146/249 | 77 | 506 | 1 errors; start 2336ms |
| 2 | open Rates from Market | 9388 | +6290 | 65/117 | 69 | 525 |  |
| 3 | open product | 53 | +18 | 12/27 | 101 | 536 |  |
| 4 | scroll product | 747 | -14 | 26/59 | 65 | 530 |  |
| 5 | scroll open fees and features | 736 | -2 | 27/62 | 57 | 530 |  |
| 6 | scroll open eligibility and constraints | 737 | -21 | 25/62 | 53 | 530 |  |
| 7 | scroll product sources | 3270 | +2542 | 47/97 | 65 | 637 |  |
| 8 | scroll past attributes to history | 765 | +29 | 27/59 | 77 | 670 |  |
| 9 | back to rates | 32 | -2 | 9/24 | 53 | 636 |  |
| 10 | scroll rates 1 | 701 | -46 | 15/29 | 73 | 656 |  |
| 11 | scroll rates 2 | 760 | +59 | 33/64 | 69 | 659 |  |
| 12 | scroll rates back | 698 | +17 |  |  | 679 |  |
| 13 | restore rates list after scrolls | 13 | +3 | 20/37 | 69 | 680 | boot js-start 678933, layout-mounted 679552, cache-read 679720, hydrated 679966, splash-hide 679966, manifest 681066, resolved 681135, core-fetched 685870, core-saved 686519, market-core 686717, details-start 687012, details-fetched 692968, suitability-built 694005, details-saved 694145, post-refresh-wait 696299, refresh-done 697046, rows-prepared 708655, search-index-idle 708655, detail-filters-idle 708655, leading-requested 708655, last-intent 708655, last-pricing 708783, leading-scoped 711746, leading-page 711746, pricing-ready 810314, last-rows 810314, rates-ready 810553, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 5001, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 47452, filter-runs 2, filter-rows 37741, filter-yields 17, filter-ms 90, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 33 |
| 14 | open lenders | 40 | +9 | 21/24 | 150 | 688 |  |
| 15 | scroll lenders | 898 | +89 | 23/24 | 117 | 707 |  |
| 16 | back from lenders | 34 | +5 | 9/10 | 150 | 708 |  |
| 17 | switch to savings and see a priced account | 36 | +7 | 32/61 | 69 | 726 |  |
| 18 | open savings published catalogue from rates | 38 | +11 | 24/38 | 89 | 721 |  |
| 19 | back from savings catalogue | 36 | +2 | 20/33 | 81 | 744 |  |
| 20 | switch to term deposits and see a priced offer | 37 | +9 | 31/57 | 73 | 740 |  |
| 21 | open td published catalogue from rates | 38 | +6 | 25/37 | 89 | 709 |  |
| 22 | back from td catalogue | 40 | 0 | 19/30 | 93 | 724 |  |
| 23 | switch to home loans | 53 | +23 | 6/13 | 65 | 745 |  |
| 24 | open filters | 43 | +12 | 23/27 | 150 | 763 |  |
| 25 | close filters | 32 | -1 | 9/10 | 150 | 770 |  |
| 26 | open market from rates changes | 42 | +12 | 25/51 | 65 | 726 |  |
| 27 | return to rates after changes | 34 | +2 | 17/26 | 97 | 736 |  |
| 28 | open market | 43 | +11 | 19/32 | 93 | 738 |  |
| 29 | open bank behaviour | 38 | +11 | 24/36 | 97 | 758 |  |
| 30 | compare responses to cuts | 4500 | +4472 | 5/16 | 32 | 747 |  |
| 31 | return from bank behaviour | 41 | +15 | 18/32 | 77 | 745 |  |
| 32 | open bank response fact sheet | 38 | -1 | 24/38 | 81 | 753 |  |
| 33 | verify and dismiss native bank response share | 12 | +1 | 9/21 | 48 | 748 |  |
| 34 | return from bank response fact sheet | 37 | +2 | 11/25 | 61 | 748 |  |
| 35 | open rba | 2578 | +4 | 62/94 | 61 | 763 |  |
| 36 | scroll rba | 811 | +81 | 26/61 | 61 | 757 |  |
| 37 | back from rba | 41 | +9 | 8/21 | 48 | 758 |  |
| 38 | collapse market movers before sharing | 36 | +9 | 7/14 | 57 | 755 |  |
| 39 | open customer benefit ranks | 59 | +27 | 8/14 | 81 | 758 |  |
| 40 | collapse customer benefit before sharing | 36 | +5 | 7/15 | 40 | 756 |  |
| 41 | verify and dismiss native Market changes share | 12 | -9 | 27/61 | 77 | 759 |  |
| 42 | scroll market | 761 | +12 | 20/39 | 73 | 757 |  |
| 43 | open saved | 36 | +9 | 16/30 | 81 | 758 |  |
| 44 | open saved bonus planner | 40 | +7 | 7/15 | 53 | 758 |  |
| 45 | inspect savings switch costs | 50 | +12 | 10/14 | 61 | 759 |  |
| 46 | collapse savings switch costs | 39 | +3 | 7/15 | 53 | 759 |  |
| 47 | return to rates | 36 | +8 | 17/22 | 93 | 773 |  |
| 48 | verify Income Plus rate history | 81 | -3358 | 20/34 | 150 | 234 | 1 errors |
| 49 | start category switch | 34 | +16 | 82/138 | 73 | 343 | boot js-start 1054984, layout-mounted 1055401, hydrated 1056698, splash-hide 1056698, cache-read 1058246, core-ready 1058266, rows-prepared 1061865, search-index-idle 1061865, detail-filters-idle 1061865, leading-requested 1061865, last-intent 1061865, last-pricing 1062450, manifest 1063311, resolved 1063500, leading-scoped 1065539, leading-page 1065539, pricing-ready 1066264, last-rows 1066264, rates-ready 1066415, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 2, pricing-scope-ms 2903, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 61, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 21 |
| 50 | open term deposits | 63 | +27 | 63/109 | 65 | 424 |  |
| 51 | verify term deposit rates | 775 | -11 | 32/54 | 69 | 496 |  |
| 52 | inspect term deposit quote | 6748 | +2226 | 14/29 | 69 | 520 |  |
| 53 | return from term deposit quote | 40 | +4 | 10/23 | 93 | 525 |  |
| 54 | restore home loans | 2802 | -81 | 49/85 | 69 | 575 |  |
| 55 | start search from rates | 15 | +1 | 11/19 | 97 | 583 |  |
| 56 | open savings search | 48 | +18 | 31/51 | 69 | 589 |  |
| 57 | inspect savings quote | 36 | +7 | 15/34 | 61 | 595 |  |
| 58 | return from savings quote | 40 | +8 | 12/24 | 73 | 593 |  |
| 59 | search Macquarie | 129 | +31 | 46/55 | 150 | 610 |  |
| 60 | verify Macquarie result | 14 | +2 | 11/15 | 17 | 600 | 1 errors |
| 61 | clear query and restore results | 41 | +12 | 14/27 | 69 | 617 |  |
| 62 | return from savings search | 2795 | +2755 | 52/90 | 65 | 641 |  |
| 63 | start filter rollback | 13 | -3 | 13/23 | 46 | 626 | 29 errors |
| 64 | open mortgage filter draft | 22339 | +22304 | 22/25 | 121 | 649 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 38 |  | 5/5 | 32 | 661 |  |
| 66 | select fixed in draft | 49 | +10 | 10/15 | 65 | 646 |  |
| 67 | discard unsaved filter draft | 42 | +12 | 7/9 | 150 | 646 |  |
| 68 | verify fixed was not applied | 41 | +7 | 25/28 | 125 | 652 |  |
| 69 | close verified filter draft | 34 | -3 | 7/11 | 85 | 657 |  |
| 70 | start save from rates | 13 | 0 | 1/1 | 19 | 670 |  |
| 71 | open unsaved rate | 40 | -11 | 11/30 | 65 | 697 |  |
| 72 | save a rate | 41 | 0 | 18/20 | 200 | 689 |  |
| 73 | keep alerts off | 34 | +5 | 5/6 | 133 | 689 |  |
| 74 | leave saved product | 38 | +3 | 15/21 | 53 | 672 |  |
| 75 | restart with a saved rate | 6902 | +2031 | 122/221 | 73 | 329 | 1 errors; start 1311ms |
| 76 | verify saved rate after restart | 41 | +2 | 30/55 | 73 | 324 |  |
| 77 | dismiss update before saved product | 13 | 0 |  |  | 324 |  |
| 78 | open product from saved rates | 33 | -5 | 17/23 | 85 | 359 |  |
| 79 | remove saved rate | 42 | +1 | 10/17 | 53 | 400 |  |
| 80 | leave removed product | 8931 | +4534 | 12/25 | 65 | 489 |  |
| 81 | follow browse rates recovery | 36 | -3228 | 59/111 | 69 | 508 |  |
| 82 | start compare from rates | 14 | 0 | 13/25 | 53 | 548 |  |
| 83 | enter selection mode | 45 | +10 | 7/13 | 48 | 589 |  |
| 84 | select first comparison rate | 39 | 0 | 7/14 | 34 | 569 |  |
| 85 | select second comparison rate | 35 | -4 | 9/16 | 53 | 583 |  |
| 86 | open two-rate comparison | 37 | 0 | 19/33 | 101 | 606 |  |
| 87 | return from two-rate comparison | 36 | 0 | 20/32 | 81 | 607 |  |
| 88 | open savings profile | 13 | +1 | 12/26 | 57 | 596 |  |
| 89 | open savings features | 51 | -4282 | 18/22 | 150 | 595 |  |
| 90 | require Card access | 45 | +13 | 10/13 | 77 | 597 |  |
| 91 | require PayID | 4394 | -4314 | 10/15 | 53 | 604 |  |
| 92 | require Unlimited transactions | 35 | +1 | 11/14 | 85 | 602 |  |
| 93 | require Bill payment | 6585 | -2114 | 11/13 | 81 | 640 |  |
| 94 | save four savings features | 38 | +6 | 10/13 | 97 | 640 |  |
| 95 | open savings rate kinds | 6664 | -2166 | 21/25 | 150 | 647 |  |
| 96 | choose ongoing savings | 38 | 0 | 14/22 | 85 | 646 |  |
| 97 | reconcile saved savings matches | 2203 | +31 | 26/51 | 69 | 645 | boot js-start 1230298, layout-mounted 1230493, hydrated 1230494, splash-hide 1230494, cache-read 1234818, core-ready 1234882, market-core 1235001, manifest 1236203, resolved 1236781, post-refresh-wait 1237282, details-cache-read 1274823, suitability-built 1274824, rows-prepared 1289099, search-index-idle 1289099, detail-filters-idle 1289099, leading-requested 1289099, last-intent 1289099, last-pricing 1290375, leading-scoped 1291657, leading-page 1291657, pricing-ready 1382182, rates-ready 1382182, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2702, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 26996 |
| 98 | narrow saved accounts to an empty search | 44 | -12 | 82/107 | 121 | 648 |  |
| 99 | reset empty savings view | 36 | -1 | 17/28 | 89 | 646 |  |
| 100 | open a priced matching account | 4417 | +4386 | 25/43 | 57 | 663 | 2 errors |
| 101 | restore audit profile | 13 | +2 | 11/24 | 61 | 661 |  |
| 102 | clear audit requirements | 35 | -8 | 25/63 | 73 | 666 |  |
| 103 | leave savings profile | 8815 | +139 | 11/25 | 53 | 680 |  |
| 104 | restore home loans rates | 17 | +4 | 52/83 | 69 | 701 |  |
| 105 | cold start | 4166 | +593 | 34/56 | 150 | 324 | 1 errors; start 1141ms |
| 106 | /browse | 14 | +1 | 21/32 | 101 | 499 | boot js-start 1441133, layout-mounted 1441318, hydrated 1441344, splash-hide 1441344, cache-read 1443404, core-ready 1443419, market-core 1443467, manifest 1444760, resolved 1444784, post-refresh-wait 1445145, rows-prepared 1454322, search-index-idle 1454322, detail-filters-idle 1454322, leading-requested 1454322, last-intent 1454322, last-pricing 1454612, leading-scoped 1455152, leading-page 1455152, pricing-ready 1455648, last-rows 1455648, rates-ready 1455850, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 795, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 100, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 35 |
| 107 | /watchlist | 13 | +2 | 8/21 | 46 | 477 |  |
| 108 | /market | 2204 | -2145 | 17/35 | 61 | 519 |  |
| 109 | /tools | 2572 | +2499 | 16/27 | 200 | 260 | 1 errors |
| 110 | /trends | 12 | +1 | 15/30 | 113 | 225 |  |
| 111 | /search | 25 | +9 | 29/44 | 97 | 402 | boot js-start 1483428, layout-mounted 1483565, hydrated 1483701, splash-hide 1483701, cache-read 1485416, core-ready 1485429, rows-prepared 1485694, search-index-idle 1485694, detail-filters-idle 1485694, last-intent 1485694, manifest 1488771, resolved 1488790, post-refresh-wait 1489217, leading-requested 1504469, last-pricing 1504599, pricing-ready 1506334, leading-scoped 1506334, last-rows 1506334, leading-page 1506334, rates-ready 1507194, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1068, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37741, filter-yields 5, filter-ms 632, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 40 |
| 112 | /banks | 16 | +4 | 28/41 | 77 | 466 |  |
| 113 | /bank-behaviour | 13 | +2 | 21/37 | 81 | 588 |  |
| 114 | /bank-rates | 2247 | +2236 | 16/32 | 69 | 575 |  |
| 115 | /categories | 17 | +3 | 25/38 | 89 | 598 |  |
| 116 | /catalogue | 12 | +2 | 23/39 | 105 | 594 |  |
| 117 | /compare | 13 | -1 | 12/16 | 85 | 595 |  |
| 118 | /matches | 76 | +64 | 29/52 | 77 | 593 |  |
| 119 | /calculator | 123 | +58 | 14/27 | 200 | 266 | 1 errors |
| 120 | /projections | 7409 | +4482 | 18/28 | 250 | 296 | 1 errors |
| 121 | /profile | 12 | +1 | 9/23 | 53 | 249 |  |
| 122 | /research | 13 | -2 | 18/31 | 65 | 331 |  |
| 123 | /rba | 13 | +2 | 9/24 | 93 | 350 |  |
| 124 | /rba-response | 12 | +2 | 14/33 | 65 | 345 |  |
| 125 | /settings | 12 | +1 | 11/23 | 65 | 350 |  |
| 126 | /about | 4002 | +3991 | 17/33 | 46 | 363 |  |
| 127 | /terms | 13 | +3 | 15/26 | 61 | 367 |  |
| 128 | /privacy | 13 | +2 | 2/2 | 16 | 368 |  |
| 129 | /third-party-notices | 13 | 0 | 11/29 | 61 | 391 |  |
| 130 | /node | 2207 | -20 | 25/48 | 109 | 535 | boot js-start 1591380, layout-mounted 1591533, hydrated 1591738, splash-hide 1591738, cache-read 1593890, core-ready 1593918, manifest 1596537, resolved 1596599, post-refresh-wait 1597558, rows-prepared 1697170, search-index-idle 1697170, detail-filters-idle 1697170, leading-requested 1697170, last-intent 1697170, pricing-ready 1697814, last-catalogue 1697814, details-cache-read 1702925, suitability-built 1702925, rates-ready 1703019, pricing-starts 1 |
| 131 | /passthrough | 2229 | +42 | 35/58 | 73 | 513 |  |
| 132 | /calculation-receipt | 12 | +2 | 15/26 | 61 | 532 |  |
| 133 | /rate-receipt | 12 | 0 | 8/12 | 53 | 514 |  |
| 134 | warm resume | 710 | -5 | 5/6 | 150 | 515 |  |
| 135 | cold relaunch | 4144 | +770 | 38/59 | 150 | 319 | 1 errors; start 1232ms |
| 136 | about | 17 | +5 | 12/23 | 65 | 311 |  |
| 137 | audit screen | 32 | -4 | 91/247 | 53 | 318 |  |
| 138 | audit 0 min | 0 | 0 | 25/30 | 77 | 793 |  |
| 139 | audit 2 min | 0 | 0 | 1321/1627 | 97 | 1008 | 80 errors |
| 140 | audit 4 min | 0 |  | 865/1046 | 101 | 1224 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 223/289 | 93 | 1354 | 57 errors |
| 142 | audit 6 min | 0 | 0 | 195/237 | 101 | 1208 | 80 errors |
| 143 | audit 8 min | 0 |  | 1130/1381 | 101 | 1270 | 80 errors |
| 144 | audit 9 min | 0 | 0 | 409/516 | 97 | 1394 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 372/455 | 89 | 1357 | 80 errors |
| 146 | audit 12 min | 0 |  | 778/962 | 105 | 1332 | 80 errors |
| 147 | audit 14 min | 0 | 0 | 193/248 | 36 | 1367 |  |
| 148 | audit 15 min | 0 |  | 34/43 | 65 | 1394 |  |
| 149 | audit finished | 0 | 0 | 106/225 | 61 | 1344 |  |
| 150 | audit result 1 | 0 | 0 |  |  | 1336 |  |
| 151 | audit result 2 | 0 | 0 |  |  | 1332 |  |
| 152 | audit result 3 | 0 | 0 |  |  | 1334 |  |
| 153 | audit result 4 | 0 | 0 |  |  | 1332 |  |
| 154 | audit result 5 | 0 | 0 |  |  | 1332 |  |
| 155 | audit result 6 | 0 | 0 |  |  | 1336 |  |
| 156 | audit result 7 | 0 | 0 |  |  | 1333 |  |
| 157 | audit result 8 | 0 | 0 |  |  | 1337 |  |
| 158 | audit result 9 | 0 | 0 |  |  | 1334 |  |
| 159 | audit result 10 | 0 | 0 |  |  | 1334 |  |
| 160 | audit result 11 | 0 | 0 |  |  | 1337 |  |
| 161 | audit result 12 | 0 | 0 |  |  | 1335 |  |
| 162 | about for debug log | 14 | 0 | 17/29 | 65 | 1368 |  |
| 163 | debug log screen | 20 | +5 | 89/228 | 48 | 1365 |  |
| 164 | debug log uploaded | 0 | 0 | 27/34 | 73 | 1400 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19423): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9134 for commandId: blur
```

## Errors

### 1 open app
```
12-16 19:07:41.482 E/australianrates(14637): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-16 19:13:57.243 E/australianrates(19423): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-16 19:15:19.707 E/FrameTracker(19423): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	... 19 more
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at B3.h.doFrame(SourceFile:1)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.os.Looper.loop(Looper.java:294)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 19:15:30.846 E/unknown:MountItemDispatcher(19423): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-16 19:16:53.200 E/australianrates(21956): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-16 19:19:38.991 E/FrameTracker(21956): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-16 19:19:42.844 E/FrameTracker(21956): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-16 19:20:24.496 E/australianrates(25099): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-16 19:21:06.685 E/australianrates(25691): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-16 19:22:39.828 E/australianrates(26982): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-16 19:22:54.677 E/australianrates(27216): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-16 19:25:34.852 E/australianrates(29323): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-16 19:26:47.258 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12381,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":370.7,"liveStage:revision:verified:ms":154.8,"liveStage:Core asset:downloaded:ms":267.7,"liveStage:Core asset:hash-verified:ms":7.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":332.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0.6,"liveStage:Core asset:decoded:ms":181,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":602.9,"liveStage:Details asset:downloaded:ms":1433.7,"liveStage:Details asset:hash-verified:ms":55.5,"liveStage:Details asset:native-inflated-and-…
12-16 19:26:47.260 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:26:47.260 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:26:47.260 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:26:47.260 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:26:47.260 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:26:47.260 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:26:47.260 E/unknown:ReactNative(29323): _next@1:597235
```

### 140 audit 4 min
```
12-16 19:29:24.261 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":9630.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-12","actionMs":68.6,"preActionWaitMs":669,"preActionQuietWindowReused":false…
12-16 19:29:24.262 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:29:24.262 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:29:24.262 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:29:24.262 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:29:24.262 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:29:24.262 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:29:24.262 E/unknown:ReactNative(29323): _next@1:597235
```

### 141 audit 5 min
```
12-16 19:31:07.210 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-first-pass.route.rba.rba.open","label":"route.rba: rba.open (first-pass)","kind":"journey","status":"fail","durationMs":1128.1,"metrics":{"journeyId":"route.rba.rba.open","journeyLabel":"route.rba: rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rba","semanticActionId":"rba.open","depth":0,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":264.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":171.4,"forwardWorkMs":171.4,"navigationCommitMs":0,"firstReadyFrameMs":171.4,"firstReadyFrameObserved":true,"readinessMs":171.4,"backgroundSettleMs":691.3,"readinessQuietWindowMs":650,"…
12-16 19:31:07.211 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:31:07.211 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:31:07.211 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:31:07.211 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:31:07.211 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:31:07.211 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:31:07.211 E/unknown:ReactNative(29323): _next@1:597235
```

### 142 audit 6 min
```
12-16 19:31:30.743 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":7221,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":292,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":19.9,"forwardWorkMs":19.9,"navigationCommitMs":0,"firstReadyFrameMs":19.8,"firstReadyFrameObserved":true,"readinessMs":19.8,"backgroundSettleMs":6908.6,"readine…
12-16 19:31:30.744 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:31:30.744 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:31:30.744 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:31:30.744 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:31:30.744 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:31:30.744 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:31:30.744 E/unknown:ReactNative(29323): _next@1:597235
```

### 143 audit 8 min
```
12-16 19:32:33.643 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":7176.6,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6514.8,"preActionWaitMs":0.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1…
12-16 19:32:33.645 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:32:33.645 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:32:33.645 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:32:33.645 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:32:33.645 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:32:33.645 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:32:33.645 E/unknown:ReactNative(29323): _next@1:597235
```

### 144 audit 9 min
```
12-16 19:35:03.077 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-repeat.route.product-calculation.product.open","label":"route.product-calculation: product.open (repeat)","kind":"journey","status":"fail","durationMs":1683.2,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"warm","passId":"repeat","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Health%20Professionals%20Bank%7C3ea81fb6-ab26-4044-ab83-8de6fe73ab1d%7CTRANS_AND_SAVINGS_ACCOUNTS%7CPension%20Advantage%20account","expectedPath":"/product/Health%20Professionals%20Bank%7C3ea81fb6-ab26-4044-ab83-8de6fe73ab1d%7CTRANS_AND_SAVINGS_ACCOUNTS%7CPension%20Advantage%20account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":710.1,"avoidableWaitMs"…
12-16 19:35:03.078 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:35:03.078 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:35:03.078 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:35:03.078 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:35:03.078 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:35:03.078 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:35:03.078 E/unknown:ReactNative(29323): _next@1:597235
```

### 145 audit 10 min
```
12-16 19:35:52.677 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":1003.6,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:state-13","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":202,"preActionWaitMs":9.5,"preActionQuietWindowReused":true,"p…
12-16 19:35:52.678 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:35:52.678 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:35:52.678 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:35:52.678 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:35:52.678 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:35:52.678 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:35:52.678 E/unknown:ReactNative(29323): _next@1:597235
```

### 146 audit 12 min
```
12-16 19:36:50.027 E/ReactNativeJS(29323): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqiu9sy-548e36f499ec3570","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":10017.3,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionMs":0.1,"preActionWaitMs":244.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retr…
12-16 19:36:50.028 E/unknown:ReactNative(29323): ?anon_0_@1:3899187
12-16 19:36:50.028 E/unknown:ReactNative(29323): ?anon_0_@1:3904992
12-16 19:36:50.028 E/unknown:ReactNative(29323): SyntheticError@1:165235
12-16 19:36:50.028 E/unknown:ReactNative(29323): Wrapper@1:165750
12-16 19:36:50.028 E/unknown:ReactNative(29323): _callSuper@1:150614
12-16 19:36:50.028 E/unknown:ReactNative(29323): _construct@1:166098
12-16 19:36:50.028 E/unknown:ReactNative(29323): _next@1:597235
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 351
CDR values within rate type and published term: value present 5120, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

