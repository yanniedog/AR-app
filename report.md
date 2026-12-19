# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.575: 4 broken, 12 friction, 12 slower**

- Broken: 15.4 s loading capture window · loading samples at least 9.2 s apart on "open lenders"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.5 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 6.7 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 9.1 s after "return from savings search"
- Friction: No reaction for at least 8.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "reset empty savings view"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.1 s after "leave savings profile"
- Slower: "back to rates" content 2.5 s to 4.4 s
- Slower: "scroll lenders" content 0.9 s to 3.4 s
- Slower: "open savings published catalogue from rates" content 3.3 s to 11.3 s
- Slower: "open savings published catalogue from rates" reaction from 3.3 s to at least 6.7 s
- Slower: "open term deposits" content 3.0 s to 5.3 s
- Slower: "return from savings search" content 3.0 s to 14.8 s
- Slower: "return from savings search" reaction from 3.0 s to at least 9.1 s
- Slower: Dropped frames 77% to 92% on "verify fixed was not applied"
- Slower: "verify saved rate after restart" content 3.4 s to 8.7 s
- Slower: "reset empty savings view" content 2.9 s to 9.1 s
- Slower: "reset empty savings view" reaction from 2.9 s to at least 4.5 s
- Slower: Dropped frames 53% to 74% on "open a priced matching account"

**Initial Rates readiness:** 64.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 36.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #130 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #116 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #116 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 167 steps | crashes 0 | step failures 2 | settle timeouts 6 | steps with JS/native errors 21
Baseline 1.0.575
**Audit live: outcome failed | 1059 s | audit log 892198 bytes (audit-log.txt) https://paste.c-net.org/aff01a0b-f481-5a61-161d-ca2abfdcd499 | debug log 6047010 bytes read from host https://paste.c-net.org/60ad220d-0aee-7552-074b-878f9b3254ee**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14825 | -4685 | 228/318 | 89 | 496 | 1 errors; start 2699ms |
| 2 | open Rates from Market | 34317 | +28024 | 696/950 | 85 | 540 |  |
| 3 | open product | 48 | +2 | 18/26 | 97 | 572 | boot js-start 916148, layout-mounted 916875, cache-read 916982, hydrated 917132, splash-hide 917132, manifest 918264, resolved 918398, core-fetched 926039, core-saved 926942, browse-ready 927155, market-core 927541, details-start 932421, rows-prepared 942633, search-index-idle 942633, detail-filters-idle 942633, leading-requested 942633, last-intent 942633, last-pricing 943076, leading-scoped 975510, leading-page 975510, pricing-ready 977763, last-rows 977763, rates-ready 980492, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 93, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 33937, filter-runs 2, filter-rows 37409, filter-yields 34, filter-ms 1975, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 510 |
| 4 | scroll product | 785 | -31 | 32/50 | 81 | 568 |  |
| 5 | scroll open fees and features | 821 | +71 | 31/50 | 81 | 599 |  |
| 6 | scroll open eligibility and constraints | 5596 | +4844 | 37/55 | 85 | 659 |  |
| 7 | scroll product sources | 781 | -7 | 23/32 | 93 | 672 |  |
| 8 | scroll past attributes to history | 822 | +84 | 25/35 | 89 | 678 |  |
| 9 | back to rates | 2303 | +2260 | 15/22 | 81 | 763 |  |
| 10 | scroll rates 1 | 935 | +177 | 95/122 | 77 | 837 |  |
| 11 | scroll rates 2 | 760 | +5 | 22/28 | 73 | 927 |  |
| 12 | scroll rates back | 700 | +4 |  |  | 643 |  |
| 13 | restore rates list after scrolls | 27 | +7 | 17/24 | 69 | 709 |  |
| 14 | open lenders | 20479 | +20430 | 27/30 | 200 | 788 | no settle |
| 15 | scroll lenders | 890 | 0 | 22/24 | 150 | 802 |  |
| 16 | back from lenders | 45 | +3 | 7/8 | 150 | 810 |  |
| 17 | switch to savings and see a priced account | 61 | +6 | 43/60 | 93 | 783 |  |
| 18 | open savings published catalogue from rates | 8984 | +8922 | 23/33 | 121 | 776 |  |
| 19 | back from savings catalogue | 47 | -1 | 21/28 | 105 | 790 |  |
| 20 | switch to term deposits and see a priced offer | 3523 | +3462 | 75/94 | 89 | 834 |  |
| 21 | open td published catalogue from rates | 53 | +3 | 26/35 | 133 | 815 |  |
| 22 | back from td catalogue | 46 | +1 | 23/30 | 113 | 849 |  |
| 23 | switch to home loans | 49 | -2336 | 7/10 | 150 | 903 |  |
| 24 | open filters | 59 | +9 | 27/30 | 150 | 885 |  |
| 25 | close filters | 48 | -1 | 5/5 | 200 | 864 |  |
| 26 | open market from rates changes | 61 | -3 | 29/40 | 69 | 869 |  |
| 27 | return to rates after changes | 50 | +5 | 23/32 | 85 | 881 |  |
| 28 | open market | 60 | +13 | 21/32 | 81 | 883 |  |
| 29 | open bank behaviour | 50 | -7 | 21/31 | 101 | 893 |  |
| 30 | compare responses to cuts | 45 | -3 | 7/14 | 57 | 890 |  |
| 31 | return from bank behaviour | 40 | -11 | 19/30 | 85 | 889 |  |
| 32 | open bank response fact sheet | 51 | -9 | 43/62 | 77 | 892 |  |
| 33 | verify and dismiss native bank response share | 16 | 0 | 13/20 | 121 | 897 |  |
| 34 | return from bank response fact sheet | 50 | +4 | 15/22 | 65 | 892 |  |
| 35 | open rba | 5569 | +2737 | 110/133 | 65 | 909 |  |
| 36 | scroll rba | 767 | -69 | 30/51 | 65 | 902 |  |
| 37 | back from rba | 54 | +9 | 11/19 | 69 | 905 |  |
| 38 | collapse market movers before sharing | 45 | -29 | 9/13 | 65 | 901 |  |
| 39 | open customer benefit ranks | 39 | -20 | 9/15 | 69 | 904 |  |
| 40 | collapse customer benefit before sharing | 37 | -12 | 8/13 | 48 | 902 |  |
| 41 | verify and dismiss native Market changes share | 15 | -5 | 30/54 | 101 | 905 |  |
| 42 | scroll market | 875 | +70 | 29/41 | 89 | 902 |  |
| 43 | open saved | 41 | -6 | 26/43 | 81 | 905 |  |
| 44 | open saved bonus planner | 40 | -42 | 10/13 | 61 | 904 |  |
| 45 | inspect savings switch costs | 50 | -74 | 9/12 | 73 | 905 |  |
| 46 | collapse savings switch costs | 44 | -68 | 8/14 | 65 | 905 |  |
| 47 | return to rates | 46 | -4 | 19/26 | 105 | 923 |  |
| 48 | verify Income Plus rate history | 2791 | +2681 | 26/33 | 300 | 562 | 1 errors |
| 49 | start category switch | 85 | -3 | 195/261 | 93 | 576 |  |
| 50 | open term deposits | 5427 | -844 | 199/261 | 81 | 604 | boot js-start 1449048, layout-mounted 1449920, hydrated 1450608, splash-hide 1450608, cache-read 1452807, core-ready 1452833, manifest 1456395, resolved 1456429, rows-prepared 1461649, search-index-idle 1461649, detail-filters-idle 1461649, leading-requested 1461649, last-intent 1461649, last-pricing 1462933, pricing-ready 1477843, last-rows 1477843, rates-ready 1483348, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6333, filter-yields 6, pricing-scope-ms 13993, filter-ms 2436, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 2008 |
| 51 | verify term deposit rates | 721 | -66 | 22/27 | 101 | 607 |  |
| 52 | inspect term deposit quote | 43 | -2339 | 20/31 | 73 | 620 |  |
| 53 | return from term deposit quote | 39 | -12 | 15/20 | 150 | 624 |  |
| 54 | restore home loans | 23195 | +19121 | 539/720 | 81 | 640 | no settle; 1 UI dump failures |
| 55 | start search from rates | 18 | +2 | 85/111 | 81 | 532 |  |
| 56 | open savings search | 3838 | +3787 | 95/130 | 81 | 544 |  |
| 57 | inspect savings quote | 43 | -12 | 20/28 | 69 | 550 |  |
| 58 | return from savings quote | 45 | -9 | 15/20 | 85 | 553 |  |
| 59 | search Macquarie | 102 | -22 | 81/99 | 150 | 577 |  |
| 60 | verify Macquarie result | 19 | -1 | 8/16 | 16 | 571 | 1 errors |
| 61 | clear query and restore results | 3629 | +3580 | 55/74 | 73 | 543 |  |
| 62 | return from savings search | 14987 | +14933 | 89/120 | 77 | 581 |  |
| 63 | start filter rollback | 17 | -1 | 14/24 | 69 | 668 | 29 errors |
| 64 | open mortgage filter draft | 22426 | +22367 | 21/25 | 250 | 693 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 13357 |  | 6/6 | 61 | 672 |  |
| 66 | select fixed in draft | 50 | +8 | 8/11 | 89 | 669 |  |
| 67 | discard unsaved filter draft | 50 | +5 | 6/9 | 250 | 679 |  |
| 68 | verify fixed was not applied | 49 | -1 | 23/25 | 150 | 687 |  |
| 69 | close verified filter draft | 40 | -12 | 8/10 | 101 | 689 |  |
| 70 | start save from rates | 16 | -2 | 1/1 | 16 | 666 |  |
| 71 | open unsaved rate | 50 | -6 | 19/28 | 85 | 675 |  |
| 72 | save a rate | 56 | +3 | 21/23 | 200 | 667 |  |
| 73 | keep alerts off | 50 | 0 | 3/5 | 150 | 667 |  |
| 74 | leave saved product | 44 | -13 | 14/20 | 77 | 683 |  |
| 75 | restart with a saved rate | 10626 | -210 | 144/204 | 89 | 320 | 1 errors; start 3430ms |
| 76 | verify saved rate after restart | 4490 | +4440 | 35/50 | 113 | 329 |  |
| 77 | dismiss update before saved product | 20 | +3 |  |  | 315 |  |
| 78 | open product from saved rates | 68 | +11 | 18/25 | 93 | 681 |  |
| 79 | remove saved rate | 52 | +4 | 9/14 | 65 | 683 |  |
| 80 | leave removed product | 59 | -6865 | 18/23 | 85 | 683 |  |
| 81 | follow browse rates recovery | 23119 | +18176 | 548/723 | 81 | 695 | no settle; 1 UI dump failures |
| 82 | start compare from rates | 21 | +1 | 71/97 | 81 | 729 | boot js-start 1760875, layout-mounted 1761457, hydrated 1762342, splash-hide 1762342, cache-read 1767761, core-ready 1767793, market-core 1768089, manifest 1770453, resolved 1770481, post-refresh-wait 1771429, rows-prepared 1833718, search-index-idle 1833718, detail-filters-idle 1833718, leading-requested 1833718, last-intent 1833718, last-pricing 1835364, leading-scoped 1864238, leading-page 1864238, pricing-ready 1866422, last-rows 1866422, rates-ready 1868898, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 82, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 29471, filter-runs 2, filter-rows 37409, filter-yields 30, filter-ms 1892, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 410 |
| 83 | enter selection mode | 41 | +1 | 10/16 | 65 | 729 |  |
| 84 | select first comparison rate | 53 | -2422 | 11/14 | 65 | 733 |  |
| 85 | select second comparison rate | 57 | +14 | 9/14 | 42 | 739 |  |
| 86 | open two-rate comparison | 43 | -3 | 22/31 | 125 | 751 |  |
| 87 | return from two-rate comparison | 44 | -3 | 24/30 | 101 | 756 |  |
| 88 | open savings profile | 16 | -1 | 14/22 | 65 | 764 |  |
| 89 | open savings features | 46 | -31 | 25/27 | 150 | 764 |  |
| 90 | require Card access | 52 | -32 | 12/13 | 97 | 672 |  |
| 91 | require PayID | 39 | -6629 | 12/16 | 81 | 735 |  |
| 92 | require Unlimited transactions | 8883 | -2363 | 13/15 | 97 | 762 |  |
| 93 | require Bill payment | 8836 | -2498 | 14/16 | 81 | 611 |  |
| 94 | save four savings features | 8848 | -2353 | 12/14 | 150 | 604 |  |
| 95 | open savings rate kinds | 43 | -6 | 19/23 | 150 | 594 |  |
| 96 | choose ongoing savings | 44 | -43 | 18/21 | 97 | 604 |  |
| 97 | reconcile saved savings matches | 16 | 0 | 65/87 | 77 | 624 |  |
| 98 | narrow saved accounts to an empty search | 9089 | +2325 | 65/81 | 109 | 737 | 1 errors |
| 99 | reset empty savings view | 6747 | +6690 | 25/35 | 65 | 747 |  |
| 100 | open a priced matching account | 51 | +2 | 23/31 | 69 | 764 |  |
| 101 | restore audit profile | 17 | +1 | 17/25 | 57 | 762 |  |
| 102 | clear audit requirements | 50 | +8 | 32/54 | 65 | 761 |  |
| 103 | leave savings profile | 13364 | +2205 | 13/24 | 73 | 760 |  |
| 104 | restore home loans rates | 48 | -48 | 98/125 | 89 | 772 |  |
| 105 | cold start | 7246 | +2587 | 31/47 | 300 | 320 | 1 errors; start 1809ms |
| 106 | /browse | 25 | +5 | 19/23 | 101 | 693 | boot js-start 2098984, layout-mounted 2099178, hydrated 2099293, splash-hide 2099293, cache-read 2101884, core-ready 2101902, market-core 2101969, manifest 2104236, resolved 2104258, post-refresh-wait 2104878, rows-prepared 2117290, search-index-idle 2117290, detail-filters-idle 2117290, leading-requested 2117290, last-intent 2117290, last-pricing 2117710, leading-scoped 2118640, leading-page 2118640, pricing-ready 2119248, last-rows 2119248, rates-ready 2119973, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 59, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1244, filter-runs 2, filter-rows 37409, filter-yields 43, filter-ms 558, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 68 |
| 107 | /watchlist | 18 | +1 | 11/18 | 81 | 697 |  |
| 108 | /market | 18 | -2195 | 11/17 | 93 | 700 |  |
| 109 | /tools | 116 | -2653 | 19/27 | 400 | 290 | 1 errors |
| 110 | /trends | 16 | +1 | 21/33 | 133 | 272 |  |
| 111 | /search | 22 | -5 | 37/45 | 150 | 636 | boot js-start 2144043, layout-mounted 2144212, hydrated 2144905, splash-hide 2144905, cache-read 2146539, core-ready 2146563, rows-prepared 2146907, search-index-idle 2146907, detail-filters-idle 2146907, last-intent 2146907, manifest 2150126, resolved 2150149, post-refresh-wait 2150691, leading-requested 2171070, last-pricing 2171735, leading-scoped 2172990, leading-page 2172990, pricing-ready 2173771, last-rows 2173771, rates-ready 2174478, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1411, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 5, filter-ms 226, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 34 |
| 112 | /banks | 15 | -4 | 26/32 | 133 | 659 |  |
| 113 | /bank-behaviour | 20 | +4 | 27/33 | 101 | 668 |  |
| 114 | /bank-rates | 5403 | +5368 | 23/29 | 77 | 699 |  |
| 115 | /categories | 22 | +2 | 33/46 | 97 | 732 |  |
| 116 | /catalogue | 22339 | +22323 | 31/36 | 121 | 731 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 117 | /compare | 18 | -2303 | 13/17 | 97 | 777 |  |
| 118 | /matches | 19 | +1 | 38/51 | 89 | 659 |  |
| 119 | /calculator | 18 | -169 |  |  | 772 |  |
| 120 | /projections | 8594 | +560 | 18/25 | 450 | 290 | 3 errors |
| 121 | /profile | 19 | +3 | 17/24 | 69 | 255 |  |
| 122 | /research | 4426 | +2155 | 18/29 | 81 | 325 |  |
| 123 | /rba | 21 | +7 | 9/17 | 150 | 336 |  |
| 124 | /rba-response | 16 | +1 | 18/28 | 97 | 341 |  |
| 125 | /settings | 15 | -2 | 16/26 | 69 | 349 |  |
| 126 | /about | 15 | -3 | 13/24 | 65 | 349 |  |
| 127 | /terms | 16 | -2 | 13/23 | 57 | 349 |  |
| 128 | /privacy | 16 | -2 |  |  | 349 |  |
| 129 | /third-party-notices | 16 | 0 | 11/21 | 65 | 352 |  |
| 130 | /node | 22379 | +20104 | 20/30 | 200 | 704 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 17 | -6 | 33/48 | 117 | 702 |  |
| 132 | /calculation-receipt | 16 | -3 | 14/21 | 81 | 706 |  |
| 133 | /rate-receipt | 23 | +6 | 6/11 | 53 | 709 |  |
| 134 | warm resume | 1431 | +1105 | 4/4 | 101 | 711 | start 701ms |
| 135 | cold relaunch | 6960 | +2229 | 33/46 | 250 | 391 | 1 errors; start 1384ms |
| 136 | about | 16 | -2 | 10/22 | 65 | 331 |  |
| 137 | audit screen | 50 | +11 | 107/214 | 61 | 330 |  |
| 138 | audit 0 min | 0 | 0 | 28/29 | 85 | 810 |  |
| 139 | audit 1 min | 0 |  | 274/305 | 109 | 711 | 80 errors |
| 140 | audit 3 min | 0 |  | 1110/1286 | 113 | 1079 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 710/788 | 117 | 1166 | 80 errors |
| 142 | audit 6 min | 0 |  | 374/442 | 105 | 1260 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 385/444 | 109 | 1382 | 80 errors |
| 144 | audit 8 min | 0 | 0 | 925/1031 | 117 | 1240 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 626/696 | 113 | 1378 | 80 errors |
| 146 | audit 11 min | 0 |  | 371/421 | 109 | 1293 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 355/425 | 105 | 1379 | 80 errors |
| 148 | audit 14 min | 0 |  | 805/913 | 117 | 1326 | 80 errors |
| 149 | audit 15 min | 0 | 0 | 185/226 | 36 | 1353 | 80 errors |
| 150 | audit 16 min | 0 | 0 | 109/138 | 42 | 1385 |  |
| 151 | audit 17 min | 0 |  | 39/62 | 69 | 1356 |  |
| 152 | audit finished | 0 | 0 | 65/104 | 73 | 1354 |  |
| 153 | audit result 1 | 0 | 0 | 74/132 | 73 | 1352 |  |
| 154 | audit result 2 | 0 | 0 | 31/54 | 69 | 1346 |  |
| 155 | audit result 3 | 0 | 0 | 14/27 | 65 | 1346 |  |
| 156 | audit result 4 | 0 | 0 | 30/54 | 65 | 1349 |  |
| 157 | audit result 5 | 0 | 0 | 34/53 | 69 | 1347 |  |
| 158 | audit result 6 | 0 | 0 | 15/27 | 69 | 1347 |  |
| 159 | audit result 7 | 0 | 0 | 19/34 | 61 | 1350 |  |
| 160 | audit result 8 | 0 | 0 | 14/28 | 57 | 1348 |  |
| 161 | audit result 9 | 0 | 0 | 11/25 | 61 | 1348 |  |
| 162 | audit result 10 | 0 | 0 | 15/26 | 65 | 1351 |  |
| 163 | audit result 11 | 0 | 0 | 13/25 | 61 | 1349 |  |
| 164 | audit result 12 | 0 | 0 | 16/27 | 69 | 1349 |  |
| 165 | about for debug log | 17 | 0 | 27/53 | 61 | 1358 |  |
| 166 | debug log screen | 20 | -3 | 119/219 | 65 | 1368 |  |
| 167 | debug log uploaded | 0 | 0 | 22/31 | 101 | 1412 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22151): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6606 for commandId: blur
```

## Errors

### 1 open app
```
12-19 05:59:49.756 E/australianrates(16117): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 06:08:42.620 E/australianrates(22151): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 06:11:10.130 E/FrameTracker(22151): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	... 19 more
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at B3.h.doFrame(SourceFile:1)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.os.Looper.loop(Looper.java:294)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 06:11:47.247 E/unknown:MountItemDispatcher(22151): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 06:13:54.228 E/australianrates(25703): Not starting debugger since process cannot load the jdwp agent.
```

### 98 narrow saved accounts to an empty search
```
12-19 06:18:19.105 E/FrameTracker(25703): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 105 cold start
```
12-19 06:19:33.120 E/australianrates(29729): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-19 06:20:18.488 E/australianrates(30351): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-19 06:22:48.839 E/australianrates(32107): Not starting debugger since process cannot load the jdwp agent.
12-19 06:22:50.613 E/unknown:StateWrapperImpl(32107): Race between StateWrapperImpl destruction and updateState
12-19 06:22:50.614 E/unknown:StateWrapperImpl(32107): Race between StateWrapperImpl destruction and updateState
```

### 135 cold relaunch
```
12-19 06:26:16.750 E/australianrates( 3346): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 1 min
```
12-19 06:27:39.451 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":15302.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":210.5,"liveStage:revision:verified:ms":66.9,"liveStage:Core asset:downloaded:ms":255.5,"liveStage:Core asset:hash-verified:ms":9.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":368.9,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":258.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":714.5,"liveStage:Details asset:downloaded:ms":2600.4,"liveStage:Details asset:hash-verified:ms":110.6,"liveStage:Details asset:native-inflated-…
12-19 06:27:39.453 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:27:39.453 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:27:39.453 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:27:39.453 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:27:39.453 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:27:39.453 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:27:39.453 E/unknown:ReactNative( 3346): _next@1:598254
```

### 140 audit 3 min
```
12-19 06:28:49.457 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"journey-rates-mortgage-cold","label":"Rates: Home loans (cold)","kind":"journey","status":"fail","durationMs":11210.2,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":9287.1,"minimumJustifiedActions":2,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":9287.1,"firstReadyFrameObserved":false,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimitMs":10000,"destinationReadinessMs":9287.1,"backChangedPath":false,"backReturnedToAudit":false,"returnNavigationKind":"none","runtimeEr…
12-19 06:28:49.458 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:28:49.458 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:28:49.458 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:28:49.458 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:28:49.458 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:28:49.458 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:28:49.458 E/unknown:ReactNative( 3346): _next@1:598254
```

### 141 audit 5 min
```
12-19 06:31:05.424 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-first-pass.route.rates.search.compare.page.1","label":"route.rates: search.compare.page.1 (first-pass)","kind":"journey","status":"fail","durationMs":1434.5,"metrics":{"journeyId":"route.rates.search.compare.page.1","journeyLabel":"route.rates: search.compare.page.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.1","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-47","renderRevisionAfter":"state-50","actionResultEvidence":"{\"selectionToken\":\"3#Arab Bank Australia Limited|USDTD01|TERM_DEPOSITS|USD Term Deposit (Monthly)\",\"resultIndex\":254,\"pageSize\":20,\"pageBefore\":176,\"re…
12-19 06:31:05.425 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:31:05.425 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:31:05.425 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:31:05.425 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:31:05.425 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:31:05.425 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:31:05.425 E/unknown:ReactNative( 3346): _next@1:598254
```

### 142 audit 6 min
```
12-19 06:32:50.059 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1707.1,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":633.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions…
12-19 06:32:50.061 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:32:50.061 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:32:50.061 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:32:50.061 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:32:50.061 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:32:50.061 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:32:50.061 E/unknown:ReactNative( 3346): _next@1:598254
```

### 143 audit 7 min
```
12-19 06:33:27.974 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1382.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2026…
12-19 06:33:27.976 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:33:27.976 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:33:27.976 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:33:27.976 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:33:27.976 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:33:27.976 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:33:27.976 E/unknown:ReactNative( 3346): _next@1:598254
```

### 144 audit 8 min
```
12-19 06:34:34.878 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.8,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-19 06:34:34.881 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:34:34.881 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:34:34.881 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:34:34.881 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:34:34.881 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:34:34.881 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:34:34.881 E/unknown:ReactNative( 3346): _next@1:598254
```

### 145 audit 10 min
```
12-19 06:36:19.590 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-repeat.route.rates-sheets.search.sort.open","label":"route.rates-sheets: search.sort.open (repeat)","kind":"journey","status":"fail","durationMs":1326.6,"metrics":{"journeyId":"route.rates-sheets.search.sort.open","journeyLabel":"route.rates-sheets: search.sort.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.sort.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-17","renderRevisionAfter":"state-20","actionMs":0.2,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":…
12-19 06:36:19.591 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:36:19.591 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:36:19.591 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:36:19.591 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:36:19.591 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:36:19.591 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:36:19.591 E/unknown:ReactNative( 3346): _next@1:598254
```

### 146 audit 11 min
```
12-19 06:38:01.057 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-repeat.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (repeat)","kind":"journey","status":"fail","durationMs":1669.8,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":541,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs…
12-19 06:38:01.058 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:38:01.058 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:38:01.058 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:38:01.058 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:38:01.058 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:38:01.058 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:38:01.058 E/unknown:ReactNative( 3346): _next@1:598254
```

### 147 audit 12 min
```
12-19 06:38:44.090 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1444.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/P%26N%20Bank%7C25%7CTERM_DEPOSITS%7C5%20Month%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-19:d38…
12-19 06:38:44.092 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:38:44.092 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:38:44.092 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:38:44.092 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:38:44.092 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:38:44.092 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:38:44.092 E/unknown:ReactNative( 3346): _next@1:598254
```

### 148 audit 14 min
```
12-19 06:39:41.904 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":19497,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":381.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":121.3,"forwardWorkMs":121.3,"navigationCommitMs":0,"firstReadyFrameMs":121.2,"firstReadyFrameObserved":true,"readinessMs":121.2,"backgroundSettleMs":18993.9,"readinessQu…
12-19 06:39:41.910 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:39:41.910 E/unknown:ReactNative( 3346): ?anon_0_@1:3962523
12-19 06:39:41.910 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:39:41.910 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:39:41.910 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:39:41.910 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:39:41.910 E/unknown:ReactNative( 3346): _next@1:598254
```

### 149 audit 15 min
```
12-19 06:41:15.258 E/ReactNativeJS( 3346): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxu1bscf-1128d3b85e5a552a","check":{"id":"external-link-47","kind":"network","status":"fail","durationMs":0.5536530003882945,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.homeloans.amp.com.au","destinationPath":"/apply"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-19 06:41:15.273 E/unknown:ReactNative( 3346): ?anon_0_@1:3956718
12-19 06:41:15.273 E/unknown:ReactNative( 3346): ?anon_0_@1:3966140
12-19 06:41:15.273 E/unknown:ReactNative( 3346): SyntheticError@1:166251
12-19 06:41:15.273 E/unknown:ReactNative( 3346): Wrapper@1:166766
12-19 06:41:15.273 E/unknown:ReactNative( 3346): _callSuper@1:151630
12-19 06:41:15.273 E/unknown:ReactNative( 3346): _construct@1:167114
12-19 06:41:15.273 E/unknown:ReactNative( 3346): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 8 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 340, bank response unavailable 3
CDR values within rate type and published term: value present 5010, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 331, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

