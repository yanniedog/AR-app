# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.575: 5 broken, 15 friction, 25 slower**

- Broken: Screen never settled on "restore home loans"
- Broken: 16.1 s loading capture window · loading samples at least 13.9 s apart on "open mortgage filter draft"
- Broken: 18.5 s loading capture window · loading samples at least 16.3 s apart on "open mortgage filter draft again"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.8 s after "open savings published catalogue from rates"
- Friction: "restore home loans again" needed a second tap
- Friction: No reaction for at least 4.7 s after "clear query and restore results"
- Friction: No reaction for at least 18.5 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 20.2 s after "start save from rates"
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 9.5 s after "require PayID"
- Friction: No reaction for at least 9.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 9.3 s after "require Bill payment"
- Friction: No reaction for at least 9.3 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.3 s after "leave savings profile"
- Slower: Dropped frames 64% to 83% on "open product"
- Slower: Dropped frames 63% to 80% on "scroll open fees and features"
- Slower: Dropped frames 57% to 75% on "scroll open eligibility and constraints"
- Slower: "scroll lenders" content 0.9 s to 3.4 s
- Slower: Dropped frames 69% to 85% on "switch to savings and see a priced account"
- Slower: "open savings published catalogue from rates" content 3.3 s to 11.1 s
- Slower: "open term deposits" content 3.0 s to 5.7 s
- Slower: Dropped frames 68% to 83% on "verify term deposit rates"
- Slower: Dropped frames 67% to 84% on "inspect savings quote"
- Slower: "search Macquarie" content 3.1 s to 4.9 s
- Slower: "verify Macquarie result" content 2.1 s to 3.8 s
- Slower: "clear query and restore results" content 3.6 s to 10.5 s
- Slower: Dropped frames 67% to 84% on "return from savings search"
- Slower: Dropped frames 84% to 100% on "open mortgage filter draft"
- Slower: "start save from rates" content 0.0 s to 22.6 s
- Slower: "start save from rates" reaction from 2.1 s to at least 20.2 s
- Slower: Dropped frames 62% to 90% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 22.5 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.2 s
- Slower: "require PayID" content 9.7 s to 14.8 s
- Slower: "reconcile saved savings matches" content 2.3 s to 9.8 s
- Slower: Dropped frames 68% to 87% on "reset empty savings view"
- Slower: Dropped frames 53% to 75% on "open a priced matching account"
- Slower: Dropped frames 54% to 78% on "restore audit profile"
- Slower: Dropped frames 65% to 81% on "leave savings profile"

**Initial Rates readiness:** 66.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 36.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #111 /node: 16.0 s loading capture window · loading samples at least 13.9 s apart · 20.3 s without confirming that loading cleared
- #97 /catalogue: 16.2 s loading capture window · loading samples at least 14.0 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #97 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #111 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 147 steps | crashes 0 | step failures 6 | settle timeouts 7 | steps with JS/native errors 21
Baseline 1.0.575
**Audit live: outcome unverified | runner: stalled at 2,853 / 2,854 | 1750 s | audit log not uploaded | debug log 6077577 bytes read from host https://paste.c-net.org/01edea3b-8610-3105-89c7-0a6830fb3a0e**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 19070 | -440 | 282/341 | 101 | 652 | 1 errors; start 3113ms |
| 2 | open Rates from Market | 34500 | +28207 | 692/849 | 93 | 706 |  |
| 3 | open product | 54 | +8 | 19/23 | 105 | 732 | boot js-start 978116, layout-mounted 978701, cache-read 978782, hydrated 978899, splash-hide 978899, manifest 980152, resolved 980361, core-fetched 989865, core-saved 991466, browse-ready 991557, market-core 991694, details-start 996864, rows-prepared 1006995, search-index-idle 1006995, detail-filters-idle 1006995, leading-requested 1006995, last-intent 1006995, last-pricing 1007721, leading-scoped 1040103, leading-page 1040103, pricing-ready 1042344, last-rows 1042344, rates-ready 1044876, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 85, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 33887, filter-runs 2, filter-rows 37409, filter-yields 33, filter-ms 1954, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 403 |
| 4 | scroll product | 757 | -59 | 17/24 | 77 | 728 |  |
| 5 | scroll open fees and features | 766 | +16 | 36/45 | 81 | 762 |  |
| 6 | scroll open eligibility and constraints | 3577 | +2825 | 48/64 | 93 | 812 |  |
| 7 | scroll product sources | 803 | +15 | 32/46 | 93 | 835 |  |
| 8 | scroll past attributes to history | 750 | +12 | 25/34 | 97 | 736 |  |
| 9 | back to rates | 67 | +24 | 99/119 | 93 | 746 |  |
| 10 | scroll rates 1 | 772 | +14 | 41/51 | 85 | 872 |  |
| 11 | scroll rates 2 | 733 | -22 | 21/26 | 117 | 641 |  |
| 12 | scroll rates back | 722 | +26 |  |  | 648 |  |
| 13 | restore rates list after scrolls | 23 | +3 | 16/23 | 61 | 767 |  |
| 14 | open lenders | 4001 | +3952 | 23/27 | 250 | 800 |  |
| 15 | scroll lenders | 796 | -94 | 18/18 | 150 | 810 |  |
| 16 | back from lenders | 58 | +16 | 6/7 | 200 | 814 |  |
| 17 | switch to savings and see a priced account | 107 | +52 | 56/66 | 101 | 829 |  |
| 18 | open savings published catalogue from rates | 7073 | +7011 | 24/31 | 129 | 794 |  |
| 19 | back from savings catalogue | 58 | +10 | 20/24 | 117 | 801 |  |
| 20 | switch to term deposits and see a priced offer | 3774 | +3713 | 119/141 | 97 | 844 |  |
| 21 | open td published catalogue from rates | 54 | +4 | 23/34 | 109 | 825 |  |
| 22 | back from td catalogue | 53 | +8 | 20/25 | 129 | 859 |  |
| 23 | switch to home loans | 72 | -2313 | 6/7 | 150 | 904 |  |
| 24 | open filters | 55 | +5 | 21/23 | 200 | 911 |  |
| 25 | close filters | 66 | +17 | 8/9 | 133 | 862 |  |
| 26 | open market from rates changes | 52 | -12 | 31/41 | 117 | 868 |  |
| 27 | return to rates after changes | 98 | +53 | 20/25 | 93 | 878 |  |
| 28 | open market | 81 | +34 | 23/28 | 109 | 879 |  |
| 29 | open bank behaviour | 52 | -5 | 20/29 | 150 | 890 |  |
| 30 | compare responses to cuts | 76 | +28 | 10/13 | 61 | 884 |  |
| 31 | return from bank behaviour | 52 | +1 | 20/27 | 101 | 885 |  |
| 32 | open bank response fact sheet | 3174 | +3114 | 61/76 | 97 | 889 |  |
| 33 | verify and dismiss native bank response share | 18 | +2 | 12/17 | 200 | 901 |  |
| 34 | return from bank response fact sheet | 59 | +13 | 13/20 | 101 | 889 |  |
| 35 | open rba | 3063 | +231 | 79/85 | 81 | 902 |  |
| 36 | scroll rba | 779 | -57 | 35/46 | 89 | 896 |  |
| 37 | back from rba | 56 | +11 | 11/18 | 85 | 899 |  |
| 38 | collapse market movers before sharing | 53 | -21 | 9/13 | 61 | 895 |  |
| 39 | open customer benefit ranks | 48 | -11 | 8/12 | 81 | 897 |  |
| 40 | collapse customer benefit before sharing | 52 | +3 | 8/12 | 61 | 896 |  |
| 41 | verify and dismiss native Market changes share | 20 | 0 | 31/49 | 93 | 899 |  |
| 42 | scroll market | 779 | -26 | 27/35 | 77 | 897 |  |
| 43 | open saved | 97 | +50 | 23/31 | 101 | 899 |  |
| 44 | open saved bonus planner | 65 | -17 | 8/12 | 57 | 898 |  |
| 45 | inspect savings switch costs | 72 | -52 | 7/11 | 69 | 899 |  |
| 46 | collapse savings switch costs | 51 | -61 | 9/12 | 81 | 899 |  |
| 47 | return to rates | 59 | +9 | 17/21 | 129 | 918 |  |
| 48 | verify Income Plus rate history | 3160 | +3050 | 23/29 | 350 | 568 | 1 errors |
| 49 | start category switch | 59 | -29 | 219/271 | 93 | 582 |  |
| 50 | open term deposits | 12461 | +6190 | 281/347 | 93 | 609 | boot js-start 1532045, layout-mounted 1533046, hydrated 1533816, splash-hide 1533816, cache-read 1536130, core-ready 1536159, manifest 1539879, resolved 1539918, rows-prepared 1545208, search-index-idle 1545208, detail-filters-idle 1545208, leading-requested 1545208, last-intent 1545208, last-pricing 1547040, pricing-ready 1564627, last-rows 1564627, rates-ready 1574489, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, filter-runs 1, filter-rows 6333, filter-yields 5, pricing-scope-ms 17150, filter-ms 3007, sort-runs 1, sort-rows 3186, sort-yields 10, sort-ms 5691 |
| 51 | verify term deposit rates | 877 | +90 | 20/24 | 97 | 614 |  |
| 52 | inspect term deposit quote | 60 | -2322 | 19/23 | 101 | 626 |  |
| 53 | return from term deposit quote | 55 | +4 | 12/16 | 150 | 631 |  |
| 54 | restore home loans | 25157 | +21083 | 576/690 | 97 | 645 | no settle; 1 UI dump failures |
| 55 | restore home loans again | 269 |  | 313/368 | 97 | 535 |  |
| 56 | start search from rates | 24 | +8 | 17/25 | 73 | 544 |  |
| 57 | open savings search | 7783 | +7732 | 145/184 | 89 | 572 |  |
| 58 | inspect savings quote | 60 | +5 | 21/25 | 97 | 572 |  |
| 59 | return from savings quote | 51 | -3 | 17/20 | 93 | 573 |  |
| 60 | search Macquarie | 52 | -72 | 202/225 | 150 | 631 |  |
| 61 | verify Macquarie result | 23 | +3 | 45/55 | 97 | 548 | 1 errors |
| 62 | clear query and restore results | 10643 | +10594 | 58/71 | 89 | 573 |  |
| 63 | return from savings search | 4363 | +4309 | 114/136 | 93 | 641 |  |
| 64 | start filter rollback | 23 | +5 | 19/27 | 77 | 691 | 29 errors |
| 65 | open mortgage filter draft | 22501 | +22442 | 22/22 | 250 | 707 | no settle; 1 UI dump failures |
| 66 | open mortgage filter draft again | 20866 |  | 2/2 | 32 | 717 | no settle |
| 67 | start save from rates | 22590 | +22572 | 2/2 | 48 | 686 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []; 1 errors |
| 68 | start compare from rates | 22471 | +22451 | 46/51 | 200 | 696 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []; 1 errors |
| 69 | open savings profile | 22 | +5 | 20/26 | 150 | 697 |  |
| 70 | open savings features | 56 | -21 | 20/23 | 250 | 689 |  |
| 71 | require Card access | 53 | -31 | 13/13 | 129 | 696 |  |
| 72 | require PayID | 11745 | +5077 | 13/15 | 133 | 694 |  |
| 73 | require Unlimited transactions | 11744 | +498 | 13/15 | 89 | 690 |  |
| 74 | require Bill payment | 11620 | +286 | 10/14 | 97 | 697 |  |
| 75 | save four savings features | 11511 | +310 | 12/15 | 129 | 698 |  |
| 76 | open savings rate kinds | 57 | +8 | 19/24 | 150 | 687 |  |
| 77 | choose ongoing savings | 84 | -3 | 15/17 | 129 | 690 |  |
| 78 | reconcile saved savings matches | 7622 | +7606 | 37/50 | 89 | 704 |  |
| 79 | narrow saved accounts to an empty search | 42 | -6722 | 87/94 | 150 | 705 |  |
| 80 | reset empty savings view | 65 | +8 | 26/30 | 113 | 707 |  |
| 81 | open a priced matching account | 63 | +14 | 24/32 | 101 | 716 | 1 errors |
| 82 | restore audit profile | 20 | +4 | 18/23 | 77 | 715 |  |
| 83 | clear audit requirements | 65 | +23 | 31/47 | 81 | 717 |  |
| 84 | leave savings profile | 11628 | +469 | 17/21 | 85 | 721 |  |
| 85 | restore home loans rates | 3220 | +3124 | 153/188 | 93 | 717 |  |
| 86 | cold start | 7973 | +3314 | 37/46 | 350 | 338 | 1 errors; start 2235ms |
| 87 | /browse | 29 | +9 | 14/23 | 117 | 702 | boot js-start 2117262, layout-mounted 2117487, hydrated 2118229, splash-hide 2118229, cache-read 2120581, core-ready 2120621, market-core 2120746, manifest 2122870, resolved 2123289, post-refresh-wait 2123719, rows-prepared 2136568, search-index-idle 2136568, detail-filters-idle 2136568, leading-requested 2136568, last-intent 2136568, last-pricing 2136983, leading-scoped 2137849, leading-page 2137849, pricing-ready 2138434, last-rows 2138434, rates-ready 2139165, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 52, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1055, filter-runs 2, filter-rows 37409, filter-yields 47, filter-ms 531, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 81 |
| 88 | /watchlist | 22 | +5 | 13/16 | 93 | 703 |  |
| 89 | /market | 23 | -2190 | 10/16 | 81 | 704 |  |
| 90 | /tools | 3124 | +355 | 19/24 | 500 | 270 | 1 errors |
| 91 | /trends | 22 | +7 | 21/29 | 200 | 261 |  |
| 92 | /search | 34 | +7 | 37/42 | 150 | 677 | boot js-start 2168017, layout-mounted 2168209, hydrated 2169023, splash-hide 2169023, cache-read 2170944, core-ready 2170966, rows-prepared 2171318, search-index-idle 2171318, detail-filters-idle 2171318, last-intent 2171318, manifest 2174661, resolved 2174683, post-refresh-wait 2175320, leading-requested 2197087, last-pricing 2197649, leading-scoped 2199139, leading-page 2199139, pricing-ready 2200435, last-rows 2200435, rates-ready 2200730, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 2027, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 139, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 56 |
| 93 | /banks | 23 | +4 | 32/37 | 117 | 675 |  |
| 94 | /bank-behaviour | 26 | +10 | 26/30 | 117 | 684 |  |
| 95 | /bank-rates | 5309 | +5274 | 22/30 | 93 | 702 |  |
| 96 | /categories | 24 | +4 | 35/40 | 117 | 734 |  |
| 97 | /catalogue | 22438 | +22422 | 27/34 | 125 | 735 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 98 | /compare | 24 | -2297 | 15/17 | 109 | 609 |  |
| 99 | /matches | 22 | +4 | 32/43 | 101 | 671 |  |
| 100 | /calculator | 23 | -164 |  |  | 776 |  |
| 101 | /projections | 8449 | +415 | 17/19 | 450 | 253 | 1 errors |
| 102 | /profile | 22 | +6 | 14/22 | 57 | 268 |  |
| 103 | /research | 4742 | +2471 | 24/28 | 109 | 329 |  |
| 104 | /rba | 22 | +8 | 13/19 | 150 | 340 |  |
| 105 | /rba-response | 22 | +7 | 23/31 | 81 | 346 |  |
| 106 | /settings | 21 | +4 | 16/24 | 89 | 354 |  |
| 107 | /about | 20 | +2 | 15/21 | 65 | 353 |  |
| 108 | /terms | 22 | +4 | 15/21 | 69 | 352 |  |
| 109 | /privacy | 21 | +3 |  |  | 352 |  |
| 110 | /third-party-notices | 21 | +5 | 15/21 | 73 | 356 |  |
| 111 | /node | 22460 | +20185 | 24/34 | 150 | 709 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 112 | /passthrough | 24 | +1 | 35/42 | 150 | 712 |  |
| 113 | /calculation-receipt | 29 | +10 | 15/22 | 77 | 712 |  |
| 114 | /rate-receipt | 24 | +7 | 8/11 | 69 | 715 |  |
| 115 | warm resume | 1298 | +972 | 4/4 | 200 | 717 |  |
| 116 | cold relaunch | 7222 | +2491 | 40/48 | 350 | 336 | 1 errors; start 1597ms |
| 117 | about | 23 | +5 | 10/17 | 200 | 334 |  |
| 118 | audit screen | 51 | +12 | 127/201 | 81 | 337 |  |
| 119 | audit 0 min | 0 | 0 | 26/29 | 125 | 805 |  |
| 120 | audit 1 min | 0 |  | 273/291 | 129 | 877 | 80 errors |
| 121 | audit 3 min | 0 |  | 1106/1196 | 133 | 1125 | 80 errors |
| 122 | audit 5 min | 0 | 0 | 674/723 | 129 | 1300 | 80 errors |
| 123 | audit 6 min | 0 |  | 474/527 | 117 | 1228 | 80 errors |
| 124 | audit 7 min | 0 | 0 | 361/408 | 117 | 1351 | 80 errors |
| 125 | audit 9 min | 0 | 0 | 990/1094 | 133 | 1475 | 80 errors |
| 126 | audit 10 min | 0 | 0 | 446/478 | 133 | 1328 | 80 errors |
| 127 | audit 12 min | 0 | 0 | 592/642 | 121 | 1463 | 80 errors |
| 128 | audit 13 min | 0 | 0 | 373/417 | 117 | 1568 | 80 errors |
| 129 | audit 14 min | 0 |  | 818/923 | 129 | 1493 | 80 errors |
| 130 | audit 16 min | 0 | 0 | 217/262 | 46 | 1342 |  |
| 131 | audit 17 min | 0 |  | 39/47 | 89 | 1349 |  |
| 132 | audit 18 min | 0 |  | 38/52 | 65 | 1529 |  |
| 133 | audit 19 min | 0 |  |  |  | 1532 |  |
| 134 | audit 20 min | 0 |  |  |  | 1544 |  |
| 135 | audit 21 min | 0 |  |  |  | 1355 |  |
| 136 | audit 22 min | 0 |  |  |  | 1365 |  |
| 137 | audit 23 min | 0 |  |  |  | 1380 |  |
| 138 | audit 24 min | 0 |  |  |  | 1393 |  |
| 139 | audit 25 min | 0 |  |  |  | 1403 |  |
| 140 | audit 26 min | 0 |  |  |  | 1404 |  |
| 141 | audit 27 min | 0 |  |  |  | 1421 |  |
| 142 | audit 28 min | 0 |  |  |  | 1451 |  |
| 143 | audit stalled | 0 |  |  |  | 1455 | stalled at 2,853 / 2,854 |
| 144 | audit finished | 0 | 0 |  |  | 1461 | no uploaded log URL (stalled at 2,853 / 2,854) |
| 145 | about for debug log | 29 | +12 | 22/27 | 89 | 1479 |  |
| 146 | debug log screen | 23 | 0 | 122/200 | 73 | 1479 |  |
| 147 | debug log uploaded | 0 | 0 | 24/29 | 133 | 1470 |  |

## Fatal lines
```
64 E/unknown:MountItemDispatcher(22353): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6580 for commandId: blur
```

## Errors

### 1 open app
```
12-19 01:32:37.345 E/australianrates(16236): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 01:41:51.021 E/australianrates(22353): Not starting debugger since process cannot load the jdwp agent.
```

### 61 verify Macquarie result
```
12-19 01:44:57.350 E/FrameTracker(22353): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 64 start filter rollback
```
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	... 19 more
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at B3.h.doFrame(SourceFile:1)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.os.Looper.loop(Looper.java:294)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 01:45:38.467 E/unknown:MountItemDispatcher(22353): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 67 start save from rates
```
12-19 01:47:15.729 E/IPCThreadState(22353): Binder transaction failure: 1482649/29189/-22
```

### 68 start compare from rates
```
12-19 01:47:55.040 E/IPCThreadState(22353): Binder transaction failure: 1500106/29189/-3
```

### 81 open a priced matching account
```
12-19 01:50:33.903 E/FrameTracker(22353): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 86 cold start
```
12-19 01:51:37.914 E/australianrates(28261): Not starting debugger since process cannot load the jdwp agent.
```

### 90 /tools
```
12-19 01:52:28.618 E/australianrates(28880): Not starting debugger since process cannot load the jdwp agent.
```

### 101 /projections
```
12-19 01:55:05.790 E/australianrates(30643): Not starting debugger since process cannot load the jdwp agent.
```

### 116 cold relaunch
```
12-19 01:58:42.858 E/australianrates( 1151): Not starting debugger since process cannot load the jdwp agent.
```

### 120 audit 1 min
```
12-19 02:00:09.319 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":15746.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":267.7,"liveStage:revision:verified:ms":50.3,"liveStage:Core asset:downloaded:ms":240.1,"liveStage:Core asset:hash-verified:ms":8.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":500.5,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":280.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":785.7,"liveStage:Details asset:downloaded:ms":2206.7,"liveStage:Details asset:hash-verified:ms":84.2,"liveStage:Details asset:native-inflated-and…
12-19 02:00:09.322 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:00:09.322 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:00:09.322 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:00:09.322 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:00:09.322 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:00:09.322 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:00:09.322 E/unknown:ReactNative( 1151): _next@1:598254
```

### 121 audit 3 min
```
12-19 02:01:19.807 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"journey-rates-mortgage-cold","label":"Rates: Home loans (cold)","kind":"journey","status":"fail","durationMs":11306,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":9246.4,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":9246.4,"firstReadyFrameObserved":false,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimitMs":10000,"destinationReadinessMs":9246.4,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeErro…
12-19 02:01:19.809 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:01:19.809 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:01:19.809 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:01:19.809 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:01:19.809 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:01:19.809 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:01:19.809 E/unknown:ReactNative( 1151): _next@1:598254
```

### 122 audit 5 min
```
12-19 02:03:38.726 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-first-pass.route.rates.search.compare.page.0","label":"route.rates: search.compare.page.0 (first-pass)","kind":"journey","status":"fail","durationMs":1721.2,"metrics":{"journeyId":"route.rates.search.compare.page.0","journeyLabel":"route.rates: search.compare.page.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-41","renderRevisionAfter":"state-44","actionResultEvidence":"{\"selectionToken\":\"1#Hume Bank|6M|TERM_DEPOSITS|Term Deposit 6M (Interest at Maturity)\",\"resultIndex\":2899,\"pageSize\":20,\"pageBefore\":1,\"requestedPage\":…
12-19 02:03:38.728 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:03:38.728 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:03:38.728 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:03:38.728 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:03:38.728 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:03:38.728 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:03:38.728 E/unknown:ReactNative( 1151): _next@1:598254
```

### 123 audit 6 min
```
12-19 02:05:19.872 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-first-pass.route.lender.product.open","label":"route.lender: product.open (first-pass)","kind":"journey","status":"fail","durationMs":2127.5,"metrics":{"journeyId":"route.lender.product.open","journeyLabel":"route.lender: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.lender","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Hume%20Bank%7C6M%7CTERM_DEPOSITS%7CTerm%20Deposit%206M%20(Interest%20at%20Maturity)","expectedPath":"/product/Hume%20Bank%7C6M%7CTERM_DEPOSITS%7CTerm%20Deposit%206M%20(Interest%20at%20Maturity)","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":954.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalI…
12-19 02:05:19.875 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:05:19.875 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:05:19.875 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:05:19.875 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:05:19.875 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:05:19.875 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:05:19.875 E/unknown:ReactNative( 1151): _next@1:598254
```

### 124 audit 7 min
```
12-19 02:06:10.856 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1350.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Hume%20Bank%7C6M%7CTERM_DEPOSITS%7CTerm%20Deposit%206M%20(Interest%20at%20Maturity)","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"render…
12-19 02:06:10.857 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:06:10.857 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:06:10.857 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:06:10.857 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:06:10.857 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:06:10.857 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:06:10.857 E/unknown:ReactNative( 1151): _next@1:598254
```

### 125 audit 9 min
```
12-19 02:07:09.844 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":19143.4,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":401.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":49.1,"forwardWorkMs":49.1,"navigationCommitMs":0,"firstReadyFrameMs":49.1,"firstReadyFrameObserved":true,"readinessMs":49.1,"backgroundSettleMs":18692,"rea…
12-19 02:07:09.846 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:07:09.846 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:07:09.846 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:07:09.846 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:07:09.846 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:07:09.846 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:07:09.846 E/unknown:ReactNative( 1151): _next@1:598254
```

### 126 audit 10 min
```
12-19 02:09:18.889 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-repeat.route.rates-sheets.search.sort.open","label":"route.rates-sheets: search.sort.open (repeat)","kind":"journey","status":"fail","durationMs":1567.7,"metrics":{"journeyId":"route.rates-sheets.search.sort.open","journeyLabel":"route.rates-sheets: search.sort.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.sort.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-17","renderRevisionAfter":"state-20","actionMs":0.1,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":…
12-19 02:09:18.890 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:09:18.890 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:09:18.890 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:09:18.890 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:09:18.890 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:09:18.890 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:09:18.890 E/unknown:ReactNative( 1151): _next@1:598254
```

### 127 audit 12 min
```
12-19 02:10:46.755 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":1461.9,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"actionMs":318.8,"preActionWaitMs":4.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0…
12-19 02:10:46.764 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:10:46.764 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:10:46.764 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:10:46.764 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:10:46.764 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:10:46.764 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:10:46.764 E/unknown:ReactNative( 1151): _next@1:598254
```

### 128 audit 13 min
```
12-19 02:11:50.405 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1579.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Hume%20Bank%7C6M%7CTERM_DEPOSITS%7CTerm%20Deposit%206M%20(Interest%20at%20Maturity)","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBe…
12-19 02:11:50.406 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:11:50.406 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:11:50.406 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:11:50.406 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:11:50.406 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:11:50.406 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:11:50.406 E/unknown:ReactNative( 1151): _next@1:598254
```

### 129 audit 14 min
```
12-19 02:12:41.623 E/ReactNativeJS( 1151): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtrrrmg-c2df541ce476c9f3","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":11021.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":363.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":96.9,"forwardWorkMs":96.9,"navigationCommitMs":0,"firstReadyFrameMs":96.8,"firstReadyFrameObserved":true,"readinessMs":96.8,"backgroundSettleMs":10557,"readinessQuietW…
12-19 02:12:41.624 E/unknown:ReactNative( 1151): ?anon_0_@1:3956718
12-19 02:12:41.624 E/unknown:ReactNative( 1151): ?anon_0_@1:3962523
12-19 02:12:41.624 E/unknown:ReactNative( 1151): SyntheticError@1:166251
12-19 02:12:41.624 E/unknown:ReactNative( 1151): Wrapper@1:166766
12-19 02:12:41.624 E/unknown:ReactNative( 1151): _callSuper@1:151630
12-19 02:12:41.624 E/unknown:ReactNative( 1151): _construct@1:167114
12-19 02:12:41.624 E/unknown:ReactNative( 1151): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 10 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 6 / 84 | 6 / 593 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 343
CDR values within rate type and published term: value present 5169, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 343, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- restore home loans: No visible product rows
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

