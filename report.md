# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.575: 2 broken, 10 friction, 16 slower**

- Broken: 15.6 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.8 s after "scroll lenders"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 6.8 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 4.7 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.1 s after "leave savings profile"
- Slower: Dropped frames 57% to 76% on "scroll open eligibility and constraints"
- Slower: "back to rates" content 2.5 s to 5.6 s
- Slower: Dropped frames 70% to 88% on "return from bank behaviour"
- Slower: Dropped frames 63% to 84% on "open saved"
- Slower: "clear query and restore results" content 3.6 s to 8.8 s
- Slower: Dropped frames 67% to 92% on "return from savings search"
- Slower: Dropped frames 64% to 85% on "leave saved product"
- Slower: Dropped frames 63% to 78% on "verify saved rate after restart"
- Slower: "verify saved rate after restart" content 3.4 s to 6.8 s
- Slower: "open savings features" content 2.6 s to 5.2 s
- Slower: "choose ongoing savings" content 2.9 s to 8.8 s
- Slower: "reconcile saved savings matches" content 2.3 s to 9.9 s
- Slower: "narrow saved accounts to an empty search" content 2.1 s to 4.0 s
- Slower: Dropped frames 68% to 86% on "reset empty savings view"
- Slower: Dropped frames 53% to 81% on "open a priced matching account"
- Slower: Dropped frames 54% to 82% on "restore audit profile"

**Initial Rates readiness:** 51.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 24.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #116 /catalogue: 15.7 s loading capture window · loading samples at least 13.6 s apart · 20.3 s without confirming that loading cleared
- #130 /node: 15.8 s loading capture window · loading samples at least 13.7 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 167 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 21
Baseline 1.0.575
**Audit live: outcome failed | 1026 s | audit log 893578 bytes (audit-log.txt) https://paste.c-net.org/e4eaa4ff-4e71-c1c3-03b8-a73b24c6bd7c | debug log 6004967 bytes read from host https://paste.c-net.org/f3520974-e7a3-e256-46b7-6dfee071ddcc**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16047 | -3463 | 232/291 | 101 | 654 | 1 errors; start 2648ms |
| 2 | open Rates from Market | 21274 | +14981 | 453/558 | 93 | 706 |  |
| 3 | open product | 56 | +10 | 19/25 | 81 | 734 | boot js-start 854912, layout-mounted 855469, cache-read 855640, hydrated 855738, splash-hide 855738, manifest 856654, resolved 856751, core-fetched 863842, core-saved 865433, browse-ready 865558, market-core 865970, details-start 870395, rows-prepared 880685, search-index-idle 880685, detail-filters-idle 880685, leading-requested 880685, last-intent 880685, last-pricing 881126, leading-scoped 902150, leading-page 902150, pricing-ready 903944, last-rows 903944, rates-ready 905864, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 70, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21675, filter-runs 2, filter-rows 37409, filter-yields 30, filter-ms 1419, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 351 |
| 4 | scroll product | 778 | -38 | 16/23 | 73 | 728 |  |
| 5 | scroll open fees and features | 766 | +16 | 33/46 | 93 | 768 |  |
| 6 | scroll open eligibility and constraints | 851 | +99 | 47/62 | 85 | 834 |  |
| 7 | scroll product sources | 838 | +50 | 25/33 | 93 | 844 |  |
| 8 | scroll past attributes to history | 3313 | +2575 | 39/54 | 89 | 890 |  |
| 9 | back to rates | 2463 | +2420 | 64/82 | 85 | 656 |  |
| 10 | scroll rates 1 | 781 | +23 | 37/48 | 89 | 666 |  |
| 11 | scroll rates 2 | 798 | +43 | 24/28 | 85 | 698 |  |
| 12 | scroll rates back | 707 | +11 |  |  | 814 |  |
| 13 | restore rates list after scrolls | 19 | -1 | 31/40 | 89 | 816 |  |
| 14 | open lenders | 3523 | +3474 | 19/21 | 200 | 786 |  |
| 15 | scroll lenders | 858 | -32 | 17/18 | 150 | 796 |  |
| 16 | back from lenders | 61 | +19 | 9/10 | 129 | 778 |  |
| 17 | switch to savings and see a priced account | 3252 | +3197 | 48/60 | 93 | 788 |  |
| 18 | open savings published catalogue from rates | 53 | -9 | 23/32 | 101 | 786 |  |
| 19 | back from savings catalogue | 53 | +5 | 20/24 | 150 | 803 |  |
| 20 | switch to term deposits and see a priced offer | 3306 | +3245 | 79/109 | 97 | 841 |  |
| 21 | open td published catalogue from rates | 49 | -1 | 27/36 | 105 | 829 |  |
| 22 | back from td catalogue | 53 | +8 | 19/26 | 117 | 861 |  |
| 23 | switch to home loans | 51 | -2334 | 7/8 | 150 | 917 |  |
| 24 | open filters | 54 | +4 | 23/24 | 150 | 894 |  |
| 25 | close filters | 47 | -2 | 6/8 | 250 | 865 |  |
| 26 | open market from rates changes | 63 | -1 | 34/48 | 85 | 871 |  |
| 27 | return to rates after changes | 52 | +7 | 20/23 | 129 | 884 |  |
| 28 | open market | 65 | +18 | 23/33 | 113 | 887 |  |
| 29 | open bank behaviour | 51 | -6 | 21/29 | 125 | 897 |  |
| 30 | compare responses to cuts | 72 | +24 | 10/13 | 85 | 893 |  |
| 31 | return from bank behaviour | 57 | +6 | 22/25 | 93 | 908 |  |
| 32 | open bank response fact sheet | 2542 | +2482 | 41/55 | 77 | 909 |  |
| 33 | verify and dismiss native bank response share | 17 | +1 | 13/18 | 300 | 899 |  |
| 34 | return from bank response fact sheet | 53 | +7 | 12/22 | 81 | 897 |  |
| 35 | open rba | 2873 | +41 | 69/77 | 69 | 911 |  |
| 36 | scroll rba | 866 | +30 | 34/48 | 81 | 904 |  |
| 37 | back from rba | 47 | +2 | 14/19 | 77 | 906 |  |
| 38 | collapse market movers before sharing | 51 | -23 | 13/13 | 69 | 902 |  |
| 39 | open customer benefit ranks | 80 | +21 | 9/14 | 85 | 905 |  |
| 40 | collapse customer benefit before sharing | 47 | -2 | 10/12 | 69 | 903 |  |
| 41 | verify and dismiss native Market changes share | 17 | -3 | 39/51 | 89 | 906 |  |
| 42 | scroll market | 922 | +117 | 30/39 | 117 | 904 |  |
| 43 | open saved | 50 | +3 | 26/31 | 113 | 907 |  |
| 44 | open saved bonus planner | 59 | -23 | 10/12 | 125 | 905 |  |
| 45 | inspect savings switch costs | 51 | -73 | 7/12 | 77 | 906 |  |
| 46 | collapse savings switch costs | 51 | -61 | 9/11 | 69 | 906 |  |
| 47 | return to rates | 49 | -1 | 19/22 | 129 | 884 |  |
| 48 | verify Income Plus rate history | 116 | +6 | 23/28 | 400 | 559 | 1 errors |
| 49 | start category switch | 48 | -40 | 193/249 | 89 | 597 |  |
| 50 | open term deposits | 15755 | +9484 | 327/411 | 93 | 651 | boot js-start 1387232, layout-mounted 1387778, hydrated 1388890, splash-hide 1388890, cache-read 1390730, core-ready 1390754, manifest 1394511, resolved 1394543, rows-prepared 1399568, search-index-idle 1399568, detail-filters-idle 1399568, leading-requested 1399568, last-intent 1399568, last-pricing 1401409, leading-scoped 1408994, leading-page 1408994, pricing-ready 1409954, last-rows 1409954, rates-ready 1410601, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7859, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 394, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 102 |
| 51 | verify term deposit rates | 762 | -25 | 32/43 | 81 | 649 |  |
| 52 | inspect term deposit quote | 54 | -2328 | 25/33 | 97 | 660 |  |
| 53 | return from term deposit quote | 49 | -2 | 16/20 | 93 | 665 |  |
| 54 | restore home loans | 61 | -4013 | 19/27 | 81 | 708 |  |
| 55 | start search from rates | 28 | +12 | 21/28 | 97 | 598 |  |
| 56 | open savings search | 4612 | +4561 | 90/116 | 89 | 576 |  |
| 57 | inspect savings quote | 57 | +2 | 14/29 | 85 | 572 |  |
| 58 | return from savings quote | 46 | -8 | 17/21 | 97 | 571 |  |
| 59 | search Macquarie | 110 | -14 | 122/147 | 150 | 726 |  |
| 60 | verify Macquarie result | 19 | -1 | 33/42 | 89 | 568 | 1 errors |
| 61 | clear query and restore results | 4662 | +4613 | 65/83 | 89 | 568 |  |
| 62 | return from savings search | 3774 | +3720 | 69/75 | 97 | 652 |  |
| 63 | start filter rollback | 19 | +1 | 14/23 | 69 | 698 | 29 errors |
| 64 | open mortgage filter draft | 22399 | +22340 | 21/24 | 300 | 675 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 4810 |  | 6/6 | 42 | 687 |  |
| 66 | select fixed in draft | 80 | +38 | 12/13 | 105 | 692 |  |
| 67 | discard unsaved filter draft | 60 | +15 | 6/8 | 150 | 700 |  |
| 68 | verify fixed was not applied | 56 | +6 | 21/24 | 250 | 706 |  |
| 69 | close verified filter draft | 51 | -1 | 6/9 | 150 | 712 |  |
| 70 | start save from rates | 21 | +3 | 0/1 | 15 | 692 |  |
| 71 | open unsaved rate | 57 | +1 | 17/24 | 121 | 701 |  |
| 72 | save a rate | 60 | +7 | 20/24 | 250 | 692 |  |
| 73 | keep alerts off | 49 | -1 | 5/5 | 121 | 692 |  |
| 74 | leave saved product | 53 | -4 | 17/20 | 81 | 709 |  |
| 75 | restart with a saved rate | 10227 | -609 | 156/206 | 93 | 316 | 1 errors; start 2777ms |
| 76 | verify saved rate after restart | 4648 | +4598 | 18/23 | 150 | 329 |  |
| 77 | dismiss update before saved product | 20 | +3 |  |  | 323 |  |
| 78 | open product from saved rates | 49 | -8 | 20/26 | 97 | 524 |  |
| 79 | remove saved rate | 57 | +9 | 9/13 | 77 | 528 |  |
| 80 | leave removed product | 55 | -6869 | 16/21 | 77 | 528 |  |
| 81 | follow browse rates recovery | 23514 | +18571 | 478/595 | 93 | 553 | no settle; 1 UI dump failures |
| 82 | start compare from rates | 21 | +1 | 17/23 | 97 | 577 | boot js-start 1667196, layout-mounted 1667835, hydrated 1668081, splash-hide 1668081, cache-read 1673594, core-ready 1673624, market-core 1674033, manifest 1676124, resolved 1676153, post-refresh-wait 1677151, rows-prepared 1738916, search-index-idle 1738916, detail-filters-idle 1738916, leading-requested 1738916, last-intent 1738916, last-pricing 1740188, leading-scoped 1761022, leading-page 1761022, pricing-ready 1762947, last-rows 1762947, rates-ready 1764655, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 72, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 21963, filter-runs 2, filter-rows 37409, filter-yields 24, filter-ms 1104, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 443 |
| 83 | enter selection mode | 60 | +20 | 12/16 | 61 | 578 |  |
| 84 | select first comparison rate | 52 | -2423 | 12/15 | 57 | 582 |  |
| 85 | select second comparison rate | 56 | +13 | 9/14 | 61 | 588 |  |
| 86 | open two-rate comparison | 52 | +6 | 22/30 | 133 | 607 |  |
| 87 | return from two-rate comparison | 53 | +6 | 22/25 | 105 | 613 |  |
| 88 | open savings profile | 26 | +9 | 16/24 | 73 | 536 |  |
| 89 | open savings features | 2306 | +2229 | 18/21 | 150 | 533 |  |
| 90 | require Card access | 52 | -32 | 11/12 | 113 | 556 |  |
| 91 | require PayID | 6827 | +159 | 13/15 | 113 | 669 |  |
| 92 | require Unlimited transactions | 9189 | -2057 | 11/13 | 109 | 708 |  |
| 93 | require Bill payment | 9339 | -1995 | 12/15 | 93 | 717 |  |
| 94 | save four savings features | 6920 | -4281 | 10/13 | 105 | 708 |  |
| 95 | open savings rate kinds | 60 | +11 | 17/24 | 200 | 683 |  |
| 96 | choose ongoing savings | 4674 | +4587 | 22/22 | 89 | 693 |  |
| 97 | reconcile saved savings matches | 7735 | +7719 | 45/59 | 93 | 719 |  |
| 98 | narrow saved accounts to an empty search | 220 | -6544 | 119/134 | 150 | 709 |  |
| 99 | reset empty savings view | 52 | -5 | 24/28 | 81 | 710 |  |
| 100 | open a priced matching account | 61 | +12 | 26/32 | 85 | 720 | 1 errors |
| 101 | restore audit profile | 18 | +2 | 18/22 | 85 | 719 |  |
| 102 | clear audit requirements | 61 | +19 | 35/53 | 77 | 719 |  |
| 103 | leave savings profile | 11360 | +201 | 16/22 | 69 | 713 |  |
| 104 | restore home loans rates | 61 | -35 | 96/118 | 97 | 721 |  |
| 105 | cold start | 4800 | +141 | 34/49 | 250 | 328 | 1 errors; start 1540ms |
| 106 | /browse | 21 | +1 | 16/22 | 117 | 692 | boot js-start 2010032, layout-mounted 2010253, hydrated 2010373, splash-hide 2010373, cache-read 2012652, core-ready 2012698, market-core 2012772, manifest 2014659, resolved 2014927, post-refresh-wait 2015349, rows-prepared 2026123, search-index-idle 2026123, detail-filters-idle 2026123, leading-requested 2026123, last-intent 2026123, last-pricing 2026547, leading-scoped 2027379, leading-page 2027379, pricing-ready 2027927, last-rows 2027927, rates-ready 2028466, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 927, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 150, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 91 |
| 107 | /watchlist | 25 | +8 | 12/17 | 81 | 698 |  |
| 108 | /market | 19 | -2194 | 14/14 | 77 | 700 |  |
| 109 | /tools | 2796 | +27 | 21/25 | 350 | 277 | 1 errors |
| 110 | /trends | 18 | +3 | 23/31 | 150 | 246 |  |
| 111 | /search | 25 | -2 | 31/36 | 200 | 542 | boot js-start 2055308, layout-mounted 2055491, hydrated 2055672, splash-hide 2055672, cache-read 2058029, core-ready 2058049, rows-prepared 2058356, search-index-idle 2058356, detail-filters-idle 2058356, last-intent 2058356, manifest 2061495, resolved 2061527, post-refresh-wait 2062215, leading-requested 2083043, last-pricing 2083366, leading-scoped 2084817, leading-page 2084817, pricing-ready 2085833, last-rows 2085833, rates-ready 2086169, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1660, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 193, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 36 |
| 112 | /banks | 20 | +1 | 35/40 | 117 | 520 |  |
| 113 | /bank-behaviour | 20 | +4 | 24/30 | 113 | 528 |  |
| 114 | /bank-rates | 2330 | +2295 | 21/31 | 73 | 549 |  |
| 115 | /categories | 20 | 0 | 34/43 | 105 | 583 |  |
| 116 | /catalogue | 22459 | +22443 | 28/36 | 117 | 610 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 19 | -2302 | 16/16 | 121 | 520 |  |
| 118 | /matches | 2289 | +2271 | 34/46 | 97 | 534 |  |
| 119 | /calculator | 2716 | +2529 | 21/26 | 350 | 276 | 1 errors |
| 120 | /projections | 8118 | +84 | 19/25 | 450 | 255 | 1 errors |
| 121 | /profile | 18 | +2 | 14/18 | 150 | 275 |  |
| 122 | /research | 2261 | -10 | 19/27 | 89 | 326 |  |
| 123 | /rba | 19 | +5 | 16/22 | 117 | 339 |  |
| 124 | /rba-response | 19 | +4 | 22/28 | 101 | 346 |  |
| 125 | /settings | 20 | +3 | 19/29 | 77 | 356 |  |
| 126 | /about | 18 | 0 | 12/20 | 81 | 351 |  |
| 127 | /terms | 18 | 0 | 13/21 | 101 | 353 |  |
| 128 | /privacy | 20 | +2 |  |  | 352 |  |
| 129 | /third-party-notices | 20 | +4 | 13/22 | 73 | 357 |  |
| 130 | /node | 22444 | +20169 | 20/29 | 200 | 702 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 23 | 0 | 30/39 | 97 | 716 |  |
| 132 | /calculation-receipt | 20 | +1 | 15/19 | 73 | 716 |  |
| 133 | /rate-receipt | 21 | +4 | 9/11 | 69 | 719 |  |
| 134 | warm resume | 1522 | +1196 | 5/5 | 250 | 722 | start 797ms |
| 135 | cold relaunch | 4892 | +161 | 30/38 | 350 | 328 | 1 errors; start 1713ms |
| 136 | about | 20 | +2 | 13/22 | 105 | 330 |  |
| 137 | audit screen | 82 | +43 | 123/204 | 73 | 315 |  |
| 138 | audit 0 min | 0 | 0 | 26/27 | 85 | 783 |  |
| 139 | audit 1 min | 0 |  | 445/470 | 121 | 1149 | 80 errors |
| 140 | audit 3 min | 0 |  | 916/1023 | 125 | 1098 | 80 errors |
| 141 | audit 4 min | 0 | 0 | 700/770 | 129 | 1319 | 80 errors |
| 142 | audit 6 min | 0 |  | 345/389 | 121 | 1204 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 392/443 | 117 | 1324 | 80 errors |
| 144 | audit 8 min | 0 | 0 | 926/1030 | 129 | 1419 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 723/801 | 125 | 1288 | 80 errors |
| 146 | audit 11 min | 0 |  | 176/195 | 121 | 1339 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 352/393 | 121 | 1465 | 80 errors |
| 148 | audit 13 min | 0 | 0 | 765/849 | 133 | 1413 | 80 errors |
| 149 | audit 15 min | 0 | 0 | 215/255 | 42 | 1450 |  |
| 150 | audit 16 min | 0 | 0 | 64/72 | 81 | 1456 |  |
| 151 | audit 17 min | 0 |  | 74/110 | 81 | 1458 |  |
| 152 | audit finished | 0 | 0 | 33/49 | 77 | 1449 |  |
| 153 | audit result 1 | 0 | 0 | 81/116 | 81 | 1459 |  |
| 154 | audit result 2 | 0 | 0 | 35/49 | 73 | 1451 |  |
| 155 | audit result 3 | 0 | 0 | 15/25 | 69 | 1451 |  |
| 156 | audit result 4 | 0 | 0 | 31/46 | 77 | 1454 |  |
| 157 | audit result 5 | 0 | 0 | 33/48 | 73 | 1453 |  |
| 158 | audit result 6 | 0 | 0 | 30/47 | 89 | 1455 |  |
| 159 | audit result 7 | 0 | 0 | 15/23 | 65 | 1456 |  |
| 160 | audit result 8 | 0 | 0 | 15/21 | 65 | 1455 |  |
| 161 | audit result 9 | 0 | 0 | 15/24 | 69 | 1457 |  |
| 162 | audit result 10 | 0 | 0 | 18/25 | 73 | 1458 |  |
| 163 | audit result 11 | 0 | 0 | 16/26 | 69 | 1457 |  |
| 164 | audit result 12 | 0 | 0 | 14/24 | 73 | 1458 |  |
| 165 | about for debug log | 19 | +2 | 30/50 | 81 | 1477 |  |
| 166 | debug log screen | 21 | -2 | 116/199 | 69 | 1472 |  |
| 167 | debug log uploaded | 0 | 0 | 25/30 | 133 | 1509 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21509): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 07:40:53.166 E/australianrates(15535): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 07:49:45.483 E/australianrates(21509): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 07:51:54.164 E/FrameTracker(21509): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	... 19 more
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at B3.h.doFrame(SourceFile:1)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.os.Looper.loop(Looper.java:294)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 07:52:25.703 E/unknown:MountItemDispatcher(21509): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 07:54:25.397 E/australianrates(24765): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-19 07:59:10.142 E/FrameTracker(24765): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-19 08:00:09.353 E/australianrates(28793): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-19 08:00:54.635 E/australianrates(29396): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-19 08:03:13.393 E/australianrates(31007): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-19 08:03:32.184 E/australianrates(31277): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-19 08:07:03.822 E/australianrates( 2349): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-19 08:08:27.517 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14218.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":241.2,"liveStage:revision:verified:ms":71,"liveStage:Core asset:downloaded:ms":214.9,"liveStage:Core asset:hash-verified:ms":13.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":501.2,"liveStage:Core asset:inflated:ms":1.2,"liveStage:Core asset:text-decoded:ms":1.3,"liveStage:Core asset:decoded:ms":220.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":750.5,"liveStage:Details asset:downloaded:ms":2021.2,"liveStage:Details asset:hash-verified:ms":59.3,"liveStage:Details asset:native-inflated-…
12-19 08:08:27.520 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:08:27.520 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:08:27.520 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:08:27.520 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:08:27.520 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:08:27.520 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:08:27.520 E/unknown:ReactNative( 2349): _next@1:598254
```

### 140 audit 3 min
```
12-19 08:10:04.261 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"journey-rates-td-cold","label":"Rates: Term deposits (cold)","kind":"journey","status":"fail","durationMs":8487.1,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":7205,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-td","journeyLabel":"Rates: Term deposits","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":7205,"firstReadyFrameObserved":true,"firstReadyFrameMs":6212.899624999613,"backgroundSettleMs":732.1,"destinationReadinessMs":6212.9,"backgroundTasks":"Product details, Search index availability","backMs":372.7,"firstBackMs":229,"firstBackDestin…
12-19 08:10:04.265 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:10:04.265 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:10:04.265 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:10:04.265 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:10:04.265 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:10:04.265 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:10:04.265 E/unknown:ReactNative( 2349): _next@1:598254
```

### 141 audit 4 min
```
12-19 08:11:44.325 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-first-pass.route.rates.search.compare.page.1","label":"route.rates: search.compare.page.1 (first-pass)","kind":"journey","status":"fail","durationMs":2000.1,"metrics":{"journeyId":"route.rates.search.compare.page.1","journeyLabel":"route.rates: search.compare.page.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.1","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-55","renderRevisionAfter":"state-63","actionResultEvidence":"{\"selectionToken\":\"1#Australian Military Bank|3c42c73d-8632-4304-9f0e-132ad5f1ab42|TRANS_AND_SAVINGS_ACCOUNTS|DIY Super Saver\",\"resultIndex\":111,\"pageSize\…
12-19 08:11:44.328 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:11:44.328 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:11:44.328 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:11:44.328 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:11:44.328 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:11:44.328 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:11:44.328 E/unknown:ReactNative( 2349): _next@1:598254
```

### 142 audit 6 min
```
12-19 08:13:28.262 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1595.5,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Tyro%20Payments%7C93efba95-f852-4455-a965-807c0de3812c%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTyro%20Bank%20Account","expectedPath":"/product/Tyro%20Payments%7C93efba95-f852-4455-a965-807c0de3812c%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTyro%20Bank%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":519,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-19 08:13:28.264 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:13:28.264 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:13:28.264 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:13:28.264 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:13:28.264 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:13:28.264 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:13:28.264 E/unknown:ReactNative( 2349): _next@1:598254
```

### 143 audit 7 min
```
12-19 08:14:06.938 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1299.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Tyro%20Payments%7C93efba95-f852-4455-a965-807c0de3812c%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTyro%20Bank%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"action…
12-19 08:14:06.939 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:14:06.939 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:14:06.939 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:14:06.939 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:14:06.939 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:14:06.939 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:14:06.939 E/unknown:ReactNative( 2349): _next@1:598254
```

### 144 audit 8 min
```
12-19 08:15:12.772 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-19 08:15:12.777 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:15:12.777 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:15:12.777 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:15:12.777 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:15:12.777 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:15:12.777 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:15:12.777 E/unknown:ReactNative( 2349): _next@1:598254
```

### 145 audit 10 min
```
12-19 08:17:11.741 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10027.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":886.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":767.2,"firstReadyFrameObserved":false,"readinessMs":8369.8,"backgroundSettleMs":0…
12-19 08:17:11.743 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:17:11.743 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:17:11.743 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:17:11.743 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:17:11.743 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:17:11.743 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:17:11.743 E/unknown:ReactNative( 2349): _next@1:598254
```

### 146 audit 11 min
```
12-19 08:18:44.196 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-repeat.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (repeat)","kind":"journey","status":"fail","durationMs":1616.8,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Greater%20Bank%7C3005%7CTERM_DEPOSITS%7CTerm%20Investment%20-%20Interest%206%20Monthly","expectedPath":"/product/Greater%20Bank%7C3005%7CTERM_DEPOSITS%7CTerm%20Investment%20-%20Interest%206%20Monthly","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":445.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-19 08:18:44.197 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:18:44.197 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:18:44.197 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:18:44.197 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:18:44.197 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:18:44.197 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:18:44.197 E/unknown:ReactNative( 2349): _next@1:598254
```

### 147 audit 12 min
```
12-19 08:19:13.604 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1467.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Tyro%20Payments%7C93efba95-f852-4455-a965-807c0de3812c%7CTRANS_AND_SAVINGS_ACCOUNTS%7CTyro%20Bank%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAft…
12-19 08:19:13.606 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:19:13.606 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:19:13.606 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:19:13.606 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:19:13.606 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:19:13.606 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:19:13.606 E/unknown:ReactNative( 2349): _next@1:598254
```

### 148 audit 13 min
```
12-19 08:20:10.182 E/ReactNativeJS( 2349): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu4xfz0-ddd1bd82be04e63a","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":3.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 08:20:10.186 E/unknown:ReactNative( 2349): ?anon_0_@1:3956718
12-19 08:20:10.186 E/unknown:ReactNative( 2349): ?anon_0_@1:3962523
12-19 08:20:10.186 E/unknown:ReactNative( 2349): SyntheticError@1:166251
12-19 08:20:10.186 E/unknown:ReactNative( 2349): Wrapper@1:166766
12-19 08:20:10.186 E/unknown:ReactNative( 2349): _callSuper@1:151630
12-19 08:20:10.186 E/unknown:ReactNative( 2349): _construct@1:167114
12-19 08:20:10.186 E/unknown:ReactNative( 2349): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 66, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 341, bank response unavailable 3
CDR values within rate type and published term: value present 5187, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

