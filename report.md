# App explorer: 1.0.566 (622)

**Real-use session ATTENTION vs 1.0.564: 0 broken, 8 friction, 7 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "open lenders" content 2.5 s to 6.9 s
- Slower: Dropped frames 59% to 77% on "back from savings catalogue"
- Slower: "open saved bonus planner" content 0.0 s to 2.4 s
- Slower: "start category switch" content 0.0 s to 2.8 s
- Slower: "start search from rates" content 0.0 s to 2.5 s
- Slower: "start compare from rates" content 0.0 s to 2.2 s
- Slower: "open two-rate comparison" content 2.7 s to 5.0 s

**Initial Rates readiness:** 39.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 162 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 19
Baseline 1.0.564
**Audit live: outcome failed | 794 s | audit log 882069 bytes (audit-log.txt) https://paste.c-net.org/86fd319d-c4d6-e263-121d-44c177ca9df9 | debug log 5941556 bytes read from host https://paste.c-net.org/a090e202-abe2-6647-20f2-16a25d4e0600**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18582 | +423 | 178/266 | 81 | 495 | 1 errors; start 2457ms |
| 2 | open Rates from Market | 8236 | -1341 | 56/89 | 77 | 528 |  |
| 3 | open product | 48 | +5 | 17/29 | 73 | 552 | boot js-start 660757, layout-mounted 661195, cache-read 661430, hydrated 661753, splash-hide 661753, manifest 662659, resolved 662769, core-fetched 668471, core-saved 669289, market-core 669382, details-start 669504, details-fetched 675897, suitability-built 677052, details-saved 677224, post-refresh-wait 679671, refresh-done 680370, rows-prepared 691660, search-index-idle 691660, detail-filters-idle 691660, leading-requested 691660, last-intent 691660, last-pricing 691995, leading-scoped 694223, leading-page 694223, pricing-ready 699496, last-rows 699496, rates-ready 699782, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 347, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7135, filter-runs 2, filter-rows 37739, filter-yields 22, filter-ms 114, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 46 |
| 4 | scroll product | 736 | +15 | 29/58 | 65 | 544 |  |
| 5 | scroll open fees and features | 767 | +14 | 30/59 | 65 | 541 |  |
| 6 | scroll open eligibility and constraints | 794 | +22 | 52/89 | 81 | 649 |  |
| 7 | scroll product sources | 733 | -7 | 34/74 | 65 | 654 |  |
| 8 | scroll past attributes to history | 763 | +11 | 28/55 | 81 | 679 |  |
| 9 | back to rates | 35 | -8 | 15/23 | 69 | 657 |  |
| 10 | scroll rates 1 | 756 | -36 | 34/57 | 73 | 661 |  |
| 11 | scroll rates 2 | 830 | +78 | 30/46 | 97 | 662 |  |
| 12 | scroll rates back | 695 | +12 |  |  | 660 |  |
| 13 | restore rates list after scrolls | 13 | +1 | 14/27 | 57 | 684 |  |
| 14 | open lenders | 4488 | -666 | 19/24 | 150 | 677 |  |
| 15 | scroll lenders | 901 | +41 | 24/25 | 150 | 681 |  |
| 16 | back from lenders | 38 | +7 | 6/7 | 200 | 681 |  |
| 17 | switch to savings and see a priced account | 40 | -4 | 39/57 | 73 | 699 |  |
| 18 | open savings published catalogue from rates | 38 | +4 | 19/32 | 101 | 697 |  |
| 19 | back from savings catalogue | 40 | +6 | 23/30 | 101 | 717 |  |
| 20 | switch to term deposits and see a priced offer | 42 | -1 | 54/72 | 77 | 741 |  |
| 21 | open td published catalogue from rates | 39 | +10 | 26/38 | 105 | 729 |  |
| 22 | back from td catalogue | 35 | -3 | 22/30 | 97 | 750 |  |
| 23 | switch to home loans | 50 | +14 | 9/13 | 57 | 779 |  |
| 24 | open filters | 35 | -7 | 24/27 | 150 | 774 |  |
| 25 | close filters | 34 | -4 | 6/8 | 81 | 774 |  |
| 26 | open market from rates changes | 32 | -12 | 29/52 | 69 | 788 |  |
| 27 | return to rates after changes | 34 | 0 | 19/26 | 105 | 797 |  |
| 28 | open market | 33 | -4 | 21/30 | 97 | 800 |  |
| 29 | open bank behaviour | 31 | -1 | 20/32 | 101 | 819 |  |
| 30 | compare responses to cuts | 32 | -4322 | 8/13 | 61 | 817 |  |
| 31 | return from bank behaviour | 30 | -5 | 19/33 | 81 | 815 |  |
| 32 | open bank response fact sheet | 31 | 0 | 22/41 | 69 | 823 |  |
| 33 | verify and dismiss native bank response share | 12 | 0 | 7/11 | 150 | 814 |  |
| 34 | return from bank response fact sheet | 36 | -1 | 13/24 | 69 | 752 |  |
| 35 | open rba | 2577 | +5 | 83/104 | 53 | 762 |  |
| 36 | scroll rba | 781 | +33 | 29/53 | 73 | 754 |  |
| 37 | back from rba | 41 | +11 | 9/19 | 69 | 757 |  |
| 38 | collapse market movers before sharing | 37 | +3 | 8/13 | 69 | 753 |  |
| 39 | open customer benefit ranks | 34 | -2 | 9/15 | 69 | 755 |  |
| 40 | collapse customer benefit before sharing | 36 | +6 | 7/11 | 61 | 754 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 30/56 | 81 | 756 |  |
| 42 | scroll market | 742 | -67 | 27/42 | 81 | 754 |  |
| 43 | open saved | 36 | +5 | 24/40 | 69 | 756 |  |
| 44 | open saved bonus planner | 50 | +19 | 10/14 | 69 | 756 |  |
| 45 | inspect savings switch costs | 41 | +6 | 10/11 | 65 | 757 |  |
| 46 | collapse savings switch costs | 39 | 0 | 9/12 | 48 | 757 |  |
| 47 | return to rates | 36 | +3 | 20/23 | 85 | 761 |  |
| 48 | verify Income Plus rate history | 2797 | +2760 | 23/34 | 150 | 247 | 1 errors |
| 49 | start category switch | 96 | +84 | 82/125 | 81 | 368 | boot js-start 1026359, layout-mounted 1026904, hydrated 1027528, splash-hide 1027528, cache-read 1030069, core-ready 1030090, manifest 1033640, resolved 1033749, rows-prepared 1034662, search-index-idle 1034662, detail-filters-idle 1034662, leading-requested 1034662, last-intent 1034662, last-pricing 1035607, leading-scoped 1038143, leading-page 1038143, pricing-ready 1038757, last-rows 1038757, rates-ready 1038933, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2485, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 77, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 27 |
| 50 | open term deposits | 5940 | +1897 | 96/142 | 81 | 464 |  |
| 51 | verify term deposit rates | 780 | 0 | 32/51 | 73 | 530 |  |
| 52 | inspect term deposit quote | 38 | -3 | 26/41 | 81 | 548 |  |
| 53 | return from term deposit quote | 38 | +1 | 12/20 | 109 | 546 |  |
| 54 | restore home loans | 3086 | +314 | 54/74 | 81 | 581 |  |
| 55 | start search from rates | 15 | +1 | 15/26 | 65 | 586 |  |
| 56 | open savings search | 42 | -19 | 42/63 | 77 | 593 |  |
| 57 | inspect savings quote | 36 | +4 | 19/32 | 81 | 598 |  |
| 58 | return from savings quote | 40 | +3 | 12/24 | 73 | 595 |  |
| 59 | search Macquarie | 121 | +20 | 65/73 | 150 | 615 |  |
| 60 | verify Macquarie result | 15 | +2 | 13/15 | 16 | 605 | 1 errors |
| 61 | clear query and restore results | 44 | +4 | 22/34 | 73 | 619 |  |
| 62 | return from savings search | 37 | -3332 | 11/18 | 53 | 636 |  |
| 63 | start filter rollback | 14 | -3 | 14/29 | 61 | 686 | 29 errors |
| 64 | open mortgage filter draft | 33 | -22139 | 18/20 | 150 | 670 |  |
| 65 | select fixed in draft | 35 | -3 | 13/13 | 101 | 636 |  |
| 66 | discard unsaved filter draft | 36 | +2 | 5/7 | 150 | 637 |  |
| 67 | verify fixed was not applied | 47 | +11 | 23/27 | 150 | 637 |  |
| 68 | close verified filter draft | 38 | +6 | 8/9 | 200 | 634 |  |
| 69 | start save from rates | 14 | -2 | 1/1 | 32 | 631 |  |
| 70 | open unsaved rate | 38 | -4 | 15/27 | 73 | 647 |  |
| 71 | save a rate | 40 | +4 | 19/21 | 200 | 640 |  |
| 72 | keep alerts off | 34 | -2 | 3/4 | 150 | 639 |  |
| 73 | leave saved product | 35 | -3 | 12/23 | 69 | 644 |  |
| 74 | restart with a saved rate | 8475 | -3238 | 118/184 | 105 | 318 | 1 errors; start 2172ms |
| 75 | verify saved rate after restart | 34 | -3 | 21/37 | 129 | 322 |  |
| 76 | dismiss update before saved product | 12 | 0 |  |  | 319 |  |
| 77 | open product from saved rates | 35 | -5 | 17/24 | 117 | 387 |  |
| 78 | remove saved rate | 62 | +14 | 10/13 | 93 | 447 |  |
| 79 | leave removed product | 34 | -4 | 15/22 | 73 | 462 |  |
| 80 | follow browse rates recovery | 10913 | -1607 | 74/109 | 73 | 540 |  |
| 81 | start compare from rates | 14 | 0 | 16/26 | 48 | 579 | boot js-start 1169731, layout-mounted 1170236, hydrated 1170344, splash-hide 1170344, cache-read 1175509, core-ready 1175537, market-core 1175616, manifest 1177049, resolved 1177067, post-refresh-wait 1177633, details-cache-read 1214190, suitability-built 1214190, rows-prepared 1227052, search-index-idle 1227052, detail-filters-idle 1227052, leading-requested 1227052, last-intent 1227052, last-pricing 1228235, leading-scoped 1229999, leading-page 1229999, pricing-ready 1236227, last-rows 1236227, rates-ready 1236557, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 370, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7474, filter-runs 2, filter-rows 37739, filter-yields 22, filter-ms 125, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 48 |
| 82 | enter selection mode | 62 | +28 | 6/12 | 73 | 567 |  |
| 83 | select first comparison rate | 35 | -3 | 9/14 | 61 | 570 |  |
| 84 | select second comparison rate | 34 | -4 | 8/15 | 61 | 573 |  |
| 85 | open two-rate comparison | 2296 | +2264 | 19/32 | 125 | 589 |  |
| 86 | return from two-rate comparison | 31 | -1 | 20/32 | 81 | 593 |  |
| 87 | open savings profile | 12 | 0 | 11/26 | 61 | 596 |  |
| 88 | open savings features | 38 | -6540 | 19/21 | 150 | 587 |  |
| 89 | require Card access | 37 | +5 | 11/16 | 81 | 619 |  |
| 90 | require PayID | 8952 | +295 | 11/16 | 85 | 622 |  |
| 91 | require Unlimited transactions | 34 | +4 | 13/15 | 85 | 617 |  |
| 92 | require Bill payment | 8738 | -2186 | 13/15 | 85 | 643 |  |
| 93 | save four savings features | 32 | +1 | 12/15 | 97 | 636 |  |
| 94 | open savings rate kinds | 8761 | -2170 | 20/23 | 150 | 671 |  |
| 95 | choose ongoing savings | 41 | +10 | 20/26 | 81 | 666 |  |
| 96 | reconcile saved savings matches | 4433 | +113 | 51/88 | 69 | 678 |  |
| 97 | narrow saved accounts to an empty search | 83 | +38 | 91/111 | 129 | 681 |  |
| 98 | reset empty savings view | 40 | +6 | 19/27 | 73 | 680 | 1 errors |
| 99 | open a priced matching account | 39 | +8 | 20/34 | 69 | 688 | 1 errors |
| 100 | restore audit profile | 14 | +1 | 11/24 | 57 | 687 |  |
| 101 | clear audit requirements | 44 | +12 | 29/56 | 73 | 693 |  |
| 102 | leave savings profile | 8722 | -2176 | 12/25 | 77 | 691 |  |
| 103 | restore home loans rates | 103 | +87 | 103/147 | 81 | 710 |  |
| 104 | cold start | 4317 | -157 | 29/44 | 200 | 301 | 1 errors; start 1528ms |
| 105 | /browse | 40 | +24 | 20/28 | 129 | 434 | boot js-start 1390539, layout-mounted 1390700, hydrated 1390794, splash-hide 1390794, cache-read 1392911, core-ready 1392926, market-core 1392962, manifest 1394317, resolved 1394339, post-refresh-wait 1394825, rows-prepared 1404551, search-index-idle 1404551, detail-filters-idle 1404551, leading-requested 1404551, last-intent 1404551, last-pricing 1404869, leading-scoped 1405670, leading-page 1405670, pricing-ready 1406216, last-rows 1406216, rates-ready 1406441, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1048, filter-runs 2, filter-rows 37739, filter-yields 21, filter-ms 115, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 43 |
| 106 | /watchlist | 13 | +1 | 11/19 | 48 | 481 |  |
| 107 | /market | 2203 | -2137 | 21/36 | 65 | 545 |  |
| 108 | /tools | 2783 | +65 | 21/29 | 450 | 279 | 1 errors |
| 109 | /trends | 13 | +1 | 22/34 | 77 | 244 |  |
| 110 | /search | 49 | +30 | 32/45 | 150 | 402 | boot js-start 1431780, layout-mounted 1431947, hydrated 1431977, splash-hide 1431977, cache-read 1434168, core-ready 1434182, rows-prepared 1434454, search-index-idle 1434454, detail-filters-idle 1434454, last-intent 1434454, manifest 1437622, resolved 1437642, post-refresh-wait 1438133, leading-requested 1453534, last-pricing 1453730, leading-scoped 1455487, leading-page 1455487, pricing-ready 1456272, last-rows 1456272, rates-ready 1456532, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1980, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37739, filter-yields 6, filter-ms 144, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 24 |
| 111 | /banks | 18 | +5 | 35/45 | 93 | 463 |  |
| 112 | /bank-behaviour | 14 | +2 | 21/30 | 109 | 515 |  |
| 113 | /bank-rates | 2176 | -2199 | 17/28 | 77 | 562 |  |
| 114 | /categories | 14 | 0 | 29/43 | 113 | 576 |  |
| 115 | /catalogue | 13 | +1 | 29/45 | 89 | 586 |  |
| 116 | /compare | 13 | +2 | 12/16 | 97 | 572 |  |
| 117 | /matches | 13 | -126 | 32/52 | 85 | 577 |  |
| 118 | /calculator | 78 | -2408 | 20/27 | 300 | 291 | 1 errors |
| 119 | /projections | 7382 | -129 | 19/27 | 350 | 302 | 1 errors |
| 120 | /profile | 13 | +2 | 12/22 | 69 | 254 |  |
| 121 | /research | 19 | -3 | 16/30 | 65 | 320 |  |
| 122 | /rba | 13 | -3 | 12/23 | 81 | 360 |  |
| 123 | /rba-response | 12 | 0 | 19/35 | 69 | 350 |  |
| 124 | /settings | 13 | +2 | 15/24 | 65 | 355 |  |
| 125 | /about | 15 | +3 | 14/25 | 73 | 355 |  |
| 126 | /terms | 13 | +2 | 13/24 | 65 | 362 |  |
| 127 | /privacy | 13 | +1 |  |  | 357 |  |
| 128 | /third-party-notices | 12 | 0 | 12/26 | 61 | 360 |  |
| 129 | /node | 2187 | +9 | 26/45 | 129 | 498 | boot js-start 1539960, layout-mounted 1540130, hydrated 1540309, splash-hide 1540309, cache-read 1542586, core-ready 1542616, manifest 1545288, resolved 1545816, post-refresh-wait 1546276, rows-prepared 1637856, search-index-idle 1637856, detail-filters-idle 1637856, leading-requested 1637856, last-intent 1637856, pricing-ready 1638692, last-catalogue 1638692, details-cache-read 1643259, suitability-built 1643260, rates-ready 1643362, pricing-starts 1 |
| 130 | /passthrough | 2174 | -2221 | 31/50 | 109 | 520 |  |
| 131 | /calculation-receipt | 12 | +1 | 13/26 | 65 | 522 |  |
| 132 | /rate-receipt | 12 | -1 | 4/10 | 81 | 527 |  |
| 133 | warm resume | 1133 | +128 | 3/4 | 150 | 531 |  |
| 134 | cold relaunch | 4152 | +20 | 25/41 | 200 | 317 | 1 errors; start 1342ms |
| 135 | about | 13 | -1 | 11/23 | 69 | 317 |  |
| 136 | audit screen | 37 | +5 | 99/224 | 57 | 324 |  |
| 137 | audit 0 min | 0 | 0 | 21/26 | 93 | 638 |  |
| 138 | audit 1 min | 0 |  | 1133/1356 | 105 | 985 | 80 errors |
| 139 | audit 2 min | 0 | 0 | 599/699 | 113 | 1121 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 776/941 | 97 | 1183 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 893/1054 | 105 | 1195 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 760/942 | 97 | 1378 | 80 errors |
| 143 | audit 8 min | 0 |  | 716/893 | 97 | 1404 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 422/511 | 101 | 1459 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 104/141 | 34 | 1468 |  |
| 146 | audit 12 min | 0 |  | 98/125 | 48 | 1493 |  |
| 147 | audit finished | 0 | 0 | 121/213 | 69 | 1486 |  |
| 148 | audit result 1 | 0 | 0 |  |  | 1482 |  |
| 149 | audit result 2 | 0 | 0 |  |  | 1479 |  |
| 150 | audit result 3 | 0 | 0 |  |  | 1479 |  |
| 151 | audit result 4 | 0 | 0 |  |  | 1483 |  |
| 152 | audit result 5 | 0 | 0 |  |  | 1481 |  |
| 153 | audit result 6 | 0 | 0 |  |  | 1485 |  |
| 154 | audit result 7 | 0 | 0 |  |  | 1482 |  |
| 155 | audit result 8 | 0 | 0 |  |  | 1486 |  |
| 156 | audit result 9 | 0 | 0 |  |  | 1484 |  |
| 157 | audit result 10 | 0 | 0 |  |  | 1484 |  |
| 158 | audit result 11 | 0 | 0 |  |  | 1487 |  |
| 159 | audit result 12 | 0 | 0 |  |  | 1485 |  |
| 160 | about for debug log | 16 | -11762 | 11/26 | 57 | 1496 |  |
| 161 | debug log screen | 21 | +5 | 88/229 | 48 | 1511 |  |
| 162 | debug log uploaded | 0 | 0 | 24/32 | 93 | 1454 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19699): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9106 for commandId: blur
```

## Errors

### 1 open app
```
12-17 07:28:09.541 E/australianrates(14940): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 07:34:15.026 E/australianrates(19699): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 07:35:43.140 E/FrameTracker(19699): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	... 19 more
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at B3.h.doFrame(SourceFile:1)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.os.Looper.loop(Looper.java:294)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 07:35:52.886 E/unknown:MountItemDispatcher(19699): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 07:36:38.715 E/australianrates(21900): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-17 07:39:37.619 E/FrameTracker(21900): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 99 open a priced matching account
```
12-17 07:39:42.642 E/FrameTracker(21900): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 07:40:19.836 E/australianrates(24994): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 07:41:01.220 E/australianrates(25641): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 07:42:36.661 E/australianrates(26954): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 07:42:49.508 E/australianrates(27192): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-17 07:45:17.621 E/australianrates(29201): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 1 min
```
12-17 07:46:26.606 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11118.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":125.9,"liveStage:revision:verified:ms":64.7,"liveStage:Core asset:downloaded:ms":214.9,"liveStage:Core asset:hash-verified:ms":18,"liveStage:Core asset:native-inflated-and-text-decoded:ms":335.9,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":181.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":750.7,"liveStage:Details asset:downloaded:ms":1635,"liveStage:Details asset:hash-verified:ms":60.7,"liveStage:Details asset:native-inflated-and-…
12-17 07:46:26.608 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:46:26.608 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:46:26.608 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:46:26.608 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:46:26.608 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:46:26.608 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:46:26.608 E/unknown:ReactNative(29201): _next@1:598190
```

### 139 audit 2 min
```
12-17 07:48:12.150 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-first-pass.route.rates.search.query.clear","label":"route.rates: search.query.clear (first-pass)","kind":"journey","status":"fail","durationMs":1300.5,"metrics":{"journeyId":"route.rates.search.query.clear","journeyLabel":"route.rates: search.query.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-15","actionMs":34.4,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks"…
12-17 07:48:12.151 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:48:12.151 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:48:12.151 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:48:12.151 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:48:12.151 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:48:12.151 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:48:12.151 E/unknown:ReactNative(29201): _next@1:598190
```

### 140 audit 4 min
```
12-17 07:49:23.044 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-first-pass.route.lender.product.open","label":"route.lender: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1750,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7CBus_TD_01%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7CBus_TD_01%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":679.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scro…
12-17 07:49:23.045 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:49:23.045 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:49:23.045 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:49:23.045 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:49:23.045 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:49:23.045 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:49:23.045 E/unknown:ReactNative(29201): _next@1:598190
```

### 141 audit 5 min
```
12-17 07:50:43.130 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-17 07:50:43.132 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:50:43.132 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:50:43.132 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:50:43.132 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:50:43.132 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:50:43.132 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:50:43.132 E/unknown:ReactNative(29201): _next@1:598190
```

### 142 audit 7 min
```
12-17 07:52:24.948 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":5867.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":401.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":4811,"forwardWorkMs":4811,"navigationCommitMs":608.9,"firstReadyFrameMs":4202.1,"firstReady…
12-17 07:52:24.949 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:52:24.949 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:52:24.949 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:52:24.949 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:52:24.949 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:52:24.949 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:52:24.949 E/unknown:ReactNative(29201): _next@1:598190
```

### 143 audit 8 min
```
12-17 07:53:53.177 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1250.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7CBus_TD_01%7CTERM_DEPOSITS%7CBusiness%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"rende…
12-17 07:53:53.179 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:53:53.179 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:53:53.179 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:53:53.179 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:53:53.179 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:53:53.179 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:53:53.179 E/unknown:ReactNative(29201): _next@1:598190
```

### 144 audit 10 min
```
12-17 07:55:20.560 E/ReactNativeJS(29201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxr99i3m-8094c7a114eb71c5","check":{"id":"deep-repeat.redirect.banks.redirect.banks.verify","label":"redirect.banks: redirect.banks.verify (repeat)","kind":"journey","status":"fail","durationMs":2459.2,"metrics":{"journeyId":"redirect.banks.redirect.banks.verify","journeyLabel":"redirect.banks: redirect.banks.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.banks","semanticActionId":"redirect.banks.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":133.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1628.7,"forwardWorkMs":1628.7,"navigationCommitMs":1429.6,"firstReadyFrameMs":199.2,"firstReadyFrameO…
12-17 07:55:20.561 E/unknown:ReactNative(29201): ?anon_0_@1:3955265
12-17 07:55:20.561 E/unknown:ReactNative(29201): ?anon_0_@1:3961070
12-17 07:55:20.561 E/unknown:ReactNative(29201): SyntheticError@1:166187
12-17 07:55:20.561 E/unknown:ReactNative(29201): Wrapper@1:166702
12-17 07:55:20.561 E/unknown:ReactNative(29201): _callSuper@1:151566
12-17 07:55:20.561 E/unknown:ReactNative(29201): _construct@1:167050
12-17 07:55:20.561 E/unknown:ReactNative(29201): _next@1:598190
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 9 / 85 | 10 / 634 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 350
CDR values within rate type and published term: value present 4946, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

