# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.575: 5 broken, 8 friction, 15 slower**

- Broken: Screen never settled on "scroll open fees and features"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.6 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft"
- Broken: 15.3 s loading capture window · loading samples at least 9.0 s apart on "open mortgage filter draft again"
- Broken: 232.7 s loading capture window · loading samples at least 230.6 s apart on "restart with a saved rate"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 8.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.8 s after "save a rate"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 3.0 s after "reconcile saved savings matches"
- Friction: No reaction for at least 24.7 s after "restore home loans rates"
- Slower: Dropped frames 57% to 75% on "scroll open eligibility and constraints"
- Slower: "scroll lenders" content 0.9 s to 3.3 s
- Slower: Dropped frames 69% to 84% on "switch to savings and see a priced account"
- Slower: "open savings published catalogue from rates" content 3.3 s to 9.5 s
- Slower: Dropped frames 55% to 73% on "return from bank response fact sheet"
- Slower: "open term deposits" content 3.0 s to 6.0 s
- Slower: "save a rate" content 0.1 s to 9.0 s
- Slower: "save a rate" reaction from 2.9 s to at least 6.8 s
- Slower: Dropped frames 62% to 86% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 5.0 s
- Slower: "reconcile saved savings matches" content 2.3 s to 7.9 s
- Slower: Dropped frames 68% to 90% on "reset empty savings view"
- Slower: "restore audit profile" content 0.0 s to 2.8 s
- Slower: "restore home loans rates" content 2.8 s to 31.0 s
- Slower: "restore home loans rates" reaction from 2.8 s to at least 24.7 s

**Initial Rates readiness:** 66.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 37.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 5 passed, 1 failed, 6 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #110 /catalogue: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #124 /node: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #110 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #124 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 161 steps | crashes 0 | step failures 2 | settle timeouts 6 | steps with JS/native errors 21
Baseline 1.0.575
**Audit live: outcome failed | 1071 s | audit log 893446 bytes (audit-log.txt) https://paste.c-net.org/2744c0d5-d89a-9e7b-e04e-8dd2c7af68fb | debug log 6053691 bytes read from host https://paste.c-net.org/7991cba1-f2b3-9afb-77d2-1b1e7acf0a7e**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15049 | -4461 | 238/286 | 97 | 496 | 1 errors; start 2742ms |
| 2 | open Rates from Market | 34518 | +28225 | 750/923 | 93 | 539 |  |
| 3 | open product | 54 | +8 | 17/22 | 93 | 574 | boot js-start 927753, layout-mounted 928404, cache-read 928518, hydrated 928676, splash-hide 928676, manifest 929727, resolved 929812, core-fetched 937865, core-saved 938919, browse-ready 938963, market-core 939380, details-start 943991, rows-prepared 953936, search-index-idle 953936, detail-filters-idle 953936, leading-requested 953936, last-intent 953936, last-pricing 954590, leading-scoped 989129, leading-page 989129, pricing-ready 991348, last-rows 991348, rates-ready 994065, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 86, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 35908, filter-runs 2, filter-rows 37409, filter-yields 32, filter-ms 1968, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 551 |
| 4 | scroll product | 859 | +43 | 30/45 | 89 | 571 |  |
| 5 | scroll open fees and features | 20298 | +19548 | 54/71 | 89 | 654 | no settle |
| 6 | scroll open eligibility and constraints | 855 | +103 | 33/44 | 93 | 658 |  |
| 7 | scroll product sources | 876 | +88 | 25/37 | 93 | 688 |  |
| 8 | scroll past attributes to history | 805 | +67 | 25/31 | 89 | 675 |  |
| 9 | back to rates | 47 | +4 | 17/21 | 85 | 763 |  |
| 10 | scroll rates 1 | 864 | +106 | 108/125 | 89 | 849 |  |
| 11 | scroll rates 2 | 885 | +130 | 37/46 | 93 | 630 |  |
| 12 | scroll rates back | 711 | +15 |  |  | 635 |  |
| 13 | restore rates list after scrolls | 16 | -4 | 19/24 | 73 | 768 |  |
| 14 | open lenders | 8608 | +8559 | 28/32 | 200 | 790 |  |
| 15 | scroll lenders | 766 | -124 | 17/20 | 150 | 805 |  |
| 16 | back from lenders | 44 | +2 | 6/8 | 250 | 810 |  |
| 17 | switch to savings and see a priced account | 2907 | +2852 | 49/58 | 93 | 775 |  |
| 18 | open savings published catalogue from rates | 6891 | +6829 | 27/35 | 129 | 784 |  |
| 19 | back from savings catalogue | 42 | -6 | 22/27 | 105 | 791 |  |
| 20 | switch to term deposits and see a priced offer | 3264 | +3203 | 81/107 | 97 | 820 |  |
| 21 | open td published catalogue from rates | 50 | 0 | 25/33 | 93 | 813 |  |
| 22 | back from td catalogue | 42 | -3 | 24/28 | 105 | 846 |  |
| 23 | switch to home loans | 44 | -2341 | 6/9 | 150 | 902 |  |
| 24 | open filters | 49 | -1 | 24/25 | 150 | 889 |  |
| 25 | close filters | 45 | -4 | 7/9 | 150 | 871 |  |
| 26 | open market from rates changes | 49 | -15 | 37/47 | 85 | 876 |  |
| 27 | return to rates after changes | 42 | -3 | 20/26 | 113 | 888 |  |
| 28 | open market | 45 | -2 | 24/32 | 121 | 890 |  |
| 29 | open bank behaviour | 50 | -7 | 23/32 | 133 | 901 |  |
| 30 | compare responses to cuts | 56 | +8 | 10/12 | 93 | 897 |  |
| 31 | return from bank behaviour | 40 | -11 | 21/28 | 89 | 896 |  |
| 32 | open bank response fact sheet | 49 | -11 | 47/62 | 89 | 900 |  |
| 33 | verify and dismiss native bank response share | 16 | 0 | 13/18 | 300 | 903 |  |
| 34 | return from bank response fact sheet | 41 | -5 | 16/22 | 85 | 899 |  |
| 35 | open rba | 2795 | -37 | 90/96 | 77 | 915 |  |
| 36 | scroll rba | 775 | -61 | 33/46 | 89 | 907 |  |
| 37 | back from rba | 48 | +3 | 13/18 | 101 | 910 |  |
| 38 | collapse market movers before sharing | 41 | -33 | 11/13 | 85 | 906 |  |
| 39 | open customer benefit ranks | 57 | -2 | 11/14 | 73 | 909 |  |
| 40 | collapse customer benefit before sharing | 43 | -6 | 9/12 | 77 | 907 |  |
| 41 | verify and dismiss native Market changes share | 16 | -4 | 33/48 | 89 | 910 |  |
| 42 | scroll market | 802 | -3 | 33/40 | 93 | 908 |  |
| 43 | open saved | 43 | -4 | 23/31 | 93 | 911 |  |
| 44 | open saved bonus planner | 44 | -38 | 8/11 | 77 | 909 |  |
| 45 | inspect savings switch costs | 46 | -78 | 7/10 | 69 | 910 |  |
| 46 | collapse savings switch costs | 42 | -70 | 10/13 | 85 | 911 |  |
| 47 | return to rates | 47 | -3 | 16/21 | 150 | 886 |  |
| 48 | verify Income Plus rate history | 2828 | +2718 | 20/26 | 300 | 565 | 1 errors |
| 49 | start category switch | 91 | +3 | 201/243 | 93 | 581 |  |
| 50 | open term deposits | 9203 | +2932 | 265/316 | 97 | 607 | boot js-start 1463586, layout-mounted 1464182, hydrated 1464807, splash-hide 1464807, cache-read 1467551, core-ready 1467577, manifest 1471139, resolved 1471278, rows-prepared 1476647, search-index-idle 1476647, detail-filters-idle 1476647, leading-requested 1476647, last-intent 1476647, last-pricing 1478620, pricing-ready 1493164, last-rows 1493164, rates-ready 1501427, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 17, pricing-tier-scan 1, filter-runs 1, filter-rows 6333, filter-yields 9, pricing-scope-ms 13921, filter-ms 4992, sort-runs 1, sort-rows 3186, sort-yields 5, sort-ms 2056 |
| 51 | verify term deposit rates | 858 | +71 | 28/42 | 89 | 612 |  |
| 52 | inspect term deposit quote | 42 | -2340 | 21/30 | 101 | 624 |  |
| 53 | return from term deposit quote | 48 | -3 | 14/19 | 105 | 630 |  |
| 54 | restore home loans | 23562 | +19488 | 529/650 | 93 | 646 | no settle; 1 UI dump failures |
| 55 | start search from rates | 18 | +2 | 40/55 | 81 | 545 |  |
| 56 | open savings search | 3704 | +3653 | 104/127 | 97 | 552 |  |
| 57 | inspect savings quote | 46 | -9 | 23/29 | 81 | 550 |  |
| 58 | return from savings quote | 40 | -14 | 17/23 | 85 | 551 |  |
| 59 | search Macquarie | 67 | -57 | 126/144 | 113 | 574 |  |
| 60 | verify Macquarie result | 19 | -1 | 14/16 | 17 | 570 | 2 errors |
| 61 | clear query and restore results | 2557 | +2508 | 35/45 | 93 | 618 |  |
| 62 | return from savings search | 3614 | +3560 | 95/118 | 97 | 556 |  |
| 63 | start filter rollback | 21 | +3 | 17/24 | 69 | 545 | 29 errors |
| 64 | open mortgage filter draft | 22338 | +22279 | 18/23 | 450 | 652 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 14290 |  | 6/6 | 42 | 677 |  |
| 66 | select fixed in draft | 47 | +5 | 11/11 | 129 | 679 |  |
| 67 | discard unsaved filter draft | 47 | +2 | 8/9 | 105 | 688 |  |
| 68 | verify fixed was not applied | 42 | -8 | 20/23 | 150 | 698 |  |
| 69 | close verified filter draft | 46 | -6 | 8/9 | 200 | 660 |  |
| 70 | start save from rates | 18 | 0 | 1/1 | 16 | 663 |  |
| 71 | open unsaved rate | 71 | +15 | 18/24 | 89 | 680 |  |
| 72 | save a rate | 9016 | +8963 | 23/24 | 200 | 662 |  |
| 73 | keep alerts off | 44 | -6 | 4/4 | 150 | 654 |  |
| 74 | leave saved product | 48 | -9 | 15/18 | 101 | 668 |  |
| 75 | restart with a saved rate | 240790 | +229954 | 105/123 | 121 | 334 | no settle; 1 errors; start 3463ms |
| 76 | start compare from rates | 2781 | +2761 | 126/147 | 101 | 701 | boot js-start 1780698, layout-mounted 1781289, hydrated 1782288, splash-hide 1782288, cache-read 1785529, core-ready 1785568, market-core 1785817, manifest 1788181, resolved 1788217, post-refresh-wait 1789141, rows-prepared 2023211, search-index-idle 2023211, detail-filters-idle 2023211, leading-requested 2023211, last-intent 2023211, last-pricing 2024563, leading-scoped 2028983, leading-page 2028983, pricing-ready 2029562, last-rows 2029562, rates-ready 2029892, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 89, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3620, filter-runs 2, filter-rows 37409, filter-yields 29, filter-ms 200, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 55 |
| 77 | enter selection mode | 52 | +12 | 10/16 | 65 | 707 |  |
| 78 | select first comparison rate | 52 | -2423 | 9/14 | 48 | 710 |  |
| 79 | select second comparison rate | 57 | +14 | 11/14 | 53 | 715 |  |
| 80 | open two-rate comparison | 43 | -3 | 22/26 | 150 | 729 |  |
| 81 | return from two-rate comparison | 45 | -2 | 22/27 | 109 | 732 |  |
| 82 | open savings profile | 20 | +3 | 18/25 | 81 | 738 |  |
| 83 | open savings features | 46 | -31 | 20/24 | 200 | 737 |  |
| 84 | require Card access | 39 | -45 | 12/14 | 77 | 743 |  |
| 85 | require PayID | 51 | -6617 | 13/15 | 113 | 740 |  |
| 86 | require Unlimited transactions | 43 | -11203 | 10/13 | 57 | 744 |  |
| 87 | require Bill payment | 41 | -11293 | 12/15 | 93 | 749 |  |
| 88 | save four savings features | 42 | -11159 | 16/19 | 150 | 749 |  |
| 89 | open savings rate kinds | 50 | +1 | 24/25 | 200 | 750 |  |
| 90 | choose ongoing savings | 49 | -38 | 19/23 | 150 | 755 |  |
| 91 | reconcile saved savings matches | 5829 | +5813 | 232/272 | 93 | 693 |  |
| 92 | narrow saved accounts to an empty search | 11259 | +4495 | 70/83 | 121 | 757 | 1 errors |
| 93 | reset empty savings view | 44 | -13 | 26/29 | 93 | 759 |  |
| 94 | open a priced matching account | 74 | +25 | 19/29 | 77 | 773 |  |
| 95 | restore audit profile | 2961 | +2945 | 29/43 | 300 | 654 | 1 errors |
| 96 | clear audit requirements | 39 | -3 | 35/48 | 81 | 606 |  |
| 97 | leave savings profile | 3169 | -7990 | 34/44 | 93 | 628 |  |
| 98 | restore home loans rates | 27927 | +27831 | 681/846 | 93 | 460 |  |
| 99 | cold start | 7189 | +2530 | 34/45 | 250 | 330 | 1 errors; start 1515ms |
| 100 | /browse | 58 | +38 | 19/23 | 133 | 709 | boot js-start 2263000, layout-mounted 2263187, hydrated 2263287, splash-hide 2263287, cache-read 2265612, core-ready 2265629, market-core 2265699, manifest 2267807, resolved 2267841, post-refresh-wait 2268909, rows-prepared 2280809, search-index-idle 2280809, detail-filters-idle 2280809, leading-requested 2280809, last-intent 2280809, last-pricing 2281183, leading-scoped 2282150, leading-page 2282150, pricing-ready 2282654, last-rows 2282654, rates-ready 2283263, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1015, filter-runs 2, filter-rows 37409, filter-yields 40, filter-ms 347, sort-runs 1, sort-rows 2125, sort-yields 8, sort-ms 185 |
| 101 | /watchlist | 21 | +4 | 14/20 | 97 | 713 |  |
| 102 | /market | 16 | -2197 | 12/16 | 81 | 715 |  |
| 103 | /tools | 2517 | -252 | 24/26 | 350 | 263 | 1 errors |
| 104 | /trends | 15 | 0 | 19/30 | 150 | 233 |  |
| 105 | /search | 16 | -11 | 30/35 | 150 | 667 | boot js-start 2307035, layout-mounted 2307203, hydrated 2307820, splash-hide 2307820, cache-read 2309608, core-ready 2309626, rows-prepared 2310004, search-index-idle 2310004, detail-filters-idle 2310004, last-intent 2310004, manifest 2313121, resolved 2313148, post-refresh-wait 2313827, leading-requested 2333944, last-pricing 2334379, leading-scoped 2335714, leading-page 2335714, pricing-ready 2336570, last-rows 2336570, rates-ready 2337025, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1541, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 4, filter-ms 213, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 116 |
| 106 | /banks | 17 | -2 | 29/38 | 117 | 520 |  |
| 107 | /bank-behaviour | 17 | +1 | 23/28 | 121 | 525 |  |
| 108 | /bank-rates | 5280 | +5245 | 22/29 | 81 | 548 |  |
| 109 | /categories | 17 | -3 | 40/46 | 113 | 581 |  |
| 110 | /catalogue | 22410 | +22394 | 27/31 | 121 | 580 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 111 | /compare | 20 | -2301 | 13/17 | 117 | 573 |  |
| 112 | /matches | 4440 | +4422 | 42/55 | 97 | 489 |  |
| 113 | /calculator | 17 | -170 |  |  | 558 |  |
| 114 | /projections | 8693 | +659 | 24/26 | 550 | 292 | 1 errors |
| 115 | /profile | 16 | 0 | 16/22 | 65 | 260 |  |
| 116 | /research | 4443 | +2172 | 23/29 | 85 | 329 |  |
| 117 | /rba | 16 | +2 | 15/21 | 101 | 340 |  |
| 118 | /rba-response | 16 | +1 | 19/29 | 81 | 346 |  |
| 119 | /settings | 16 | -1 | 21/29 | 77 | 357 |  |
| 120 | /about | 15 | -3 | 16/23 | 77 | 354 |  |
| 121 | /terms | 17 | -1 | 16/22 | 65 | 355 |  |
| 122 | /privacy | 16 | -2 |  |  | 354 |  |
| 123 | /third-party-notices | 15 | -1 | 14/22 | 69 | 358 |  |
| 124 | /node | 22343 | +20068 | 23/31 | 150 | 549 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 125 | /passthrough | 17 | -6 | 37/49 | 113 | 545 |  |
| 126 | /calculation-receipt | 21 | +2 | 19/23 | 77 | 549 |  |
| 127 | /rate-receipt | 17 | 0 | 7/11 | 73 | 552 |  |
| 128 | warm resume | 1275 | +949 | 5/5 | 250 | 554 | start 419ms |
| 129 | cold relaunch | 7129 | +2398 | 34/42 | 200 | 315 | 1 errors; start 1496ms |
| 130 | about | 16 | -2 | 13/20 | 250 | 316 |  |
| 131 | audit screen | 43 | +4 | 117/204 | 77 | 317 |  |
| 132 | audit 0 min | 0 | 0 | 24/27 | 109 | 789 |  |
| 133 | audit 1 min | 0 |  | 225/244 | 121 | 863 | 76 errors |
| 134 | audit 3 min | 0 |  | 1178/1311 | 125 | 1149 | 80 errors |
| 135 | audit 5 min | 0 | 0 | 674/739 | 125 | 1311 | 80 errors |
| 136 | audit 6 min | 0 |  | 292/331 | 113 | 1194 | 80 errors |
| 137 | audit 7 min | 0 | 0 | 388/423 | 113 | 1319 | 80 errors |
| 138 | audit 8 min | 0 | 0 | 956/1054 | 129 | 1456 | 80 errors |
| 139 | audit 10 min | 0 | 0 | 666/737 | 125 | 1335 | 80 errors |
| 140 | audit 11 min | 0 |  | 244/279 | 117 | 1419 | 80 errors |
| 141 | audit 12 min | 0 | 0 | 354/397 | 113 | 1353 | 80 errors |
| 142 | audit 14 min | 0 |  | 838/936 | 129 | 1469 | 80 errors |
| 143 | audit 15 min | 0 | 0 | 180/217 | 44 | 1505 |  |
| 144 | audit 17 min | 0 |  | 80/93 | 65 | 1312 |  |
| 145 | audit 18 min | 0 |  | 92/134 | 81 | 1461 |  |
| 146 | audit finished | 0 | 0 | 32/49 | 81 | 1474 |  |
| 147 | audit result 1 | 0 | 0 | 100/142 | 81 | 1469 |  |
| 148 | audit result 2 | 0 | 0 | 33/46 | 73 | 1466 |  |
| 149 | audit result 3 | 0 | 0 | 33/50 | 77 | 1464 |  |
| 150 | audit result 4 | 0 | 0 | 34/47 | 77 | 1467 |  |
| 151 | audit result 5 | 0 | 0 | 15/24 | 81 | 1468 |  |
| 152 | audit result 6 | 0 | 0 | 16/24 | 65 | 1466 |  |
| 153 | audit result 7 | 0 | 0 | 22/30 | 73 | 1466 |  |
| 154 | audit result 8 | 0 | 0 | 18/26 | 69 | 1468 |  |
| 155 | audit result 9 | 0 | 0 | 15/25 | 73 | 1466 |  |
| 156 | audit result 10 | 0 | 0 | 17/25 | 69 | 1469 |  |
| 157 | audit result 11 | 0 | 0 | 16/24 | 69 | 1471 |  |
| 158 | audit result 12 | 0 | 0 | 13/24 | 65 | 1469 |  |
| 159 | about for debug log | 16 | -1 | 33/51 | 73 | 1304 |  |
| 160 | debug log screen | 25 | +2 | 119/202 | 73 | 1313 |  |
| 161 | debug log uploaded | 0 | 0 | 25/30 | 150 | 1563 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22520): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6452 for commandId: blur
```

## Errors

### 1 open app
```
12-18 22:01:57.491 E/australianrates(16455): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-18 22:10:53.655 E/australianrates(22520): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-18 22:13:22.535 E/FrameTracker(22520): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-18 22:13:24.844 E/FrameTracker(22520): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	... 19 more
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at B3.h.doFrame(SourceFile:1)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.os.Handler.handleCallback(Handler.java:958)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.os.Looper.loop(Looper.java:294)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.os.Looper.loopOnce(Looper.java:205)
12-18 22:13:52.554 E/unknown:MountItemDispatcher(22520): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-18 22:16:10.876 E/australianrates(26035): Not starting debugger since process cannot load the jdwp agent.
```

### 92 narrow saved accounts to an empty search
```
12-18 22:22:34.242 E/FrameTracker(26035): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 95 restore audit profile
```
12-18 22:22:57.001 E/australianrates(30323): Not starting debugger since process cannot load the jdwp agent.
```

### 99 cold start
```
12-18 22:24:13.643 E/australianrates(31115): Not starting debugger since process cannot load the jdwp agent.
```

### 103 /tools
```
12-18 22:24:57.656 E/australianrates(31736): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /projections
```
12-18 22:27:31.819 E/australianrates( 1822): Not starting debugger since process cannot load the jdwp agent.
```

### 129 cold relaunch
```
12-18 22:30:58.149 E/australianrates( 4656): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 1 min
```
12-18 22:32:20.039 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14459.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":293,"liveStage:revision:verified:ms":67.5,"liveStage:Core asset:downloaded:ms":263.5,"liveStage:Core asset:hash-verified:ms":18.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":366.3,"liveStage:Core asset:inflated:ms":1.7,"liveStage:Core asset:text-decoded:ms":1.4,"liveStage:Core asset:decoded:ms":225.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":711.2,"liveStage:Details asset:downloaded:ms":2492.3,"liveStage:Details asset:hash-verified:ms":70.1,"liveStage:Details asset:native-inflated-…
12-18 22:32:20.041 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:32:20.041 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:32:20.041 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:32:20.041 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:32:20.041 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:32:20.041 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:32:20.041 E/unknown:ReactNative( 4656): _next@1:598254
```

### 134 audit 3 min
```
12-18 22:33:18.827 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"journey-bank-behaviour-cold","label":"Bank behaviour (cold)","kind":"journey","status":"fail","durationMs":12238.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":494.6,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"bank-behaviour","journeyLabel":"Bank behaviour","iteration":"cold","expectedPath":"/bank-behaviour","expectedSurface":"bank-behaviour.rankings","navigationKind":"stack","forwardMs":494.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":436.3431730000302,"backgroundSettleMs":10685.1,"destinationReadinessMs":436.3,"backgroundTasks":"Product details","backMs":314,"firstBackMs":314,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,…
12-18 22:33:18.829 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:33:18.829 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:33:18.829 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:33:18.829 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:33:18.829 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:33:18.829 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:33:18.829 E/unknown:ReactNative( 4656): _next@1:598254
```

### 135 audit 5 min
```
12-18 22:35:50.871 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":1467.4,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-12","actionMs":0.2,"preActionWaitMs":1.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-18 22:35:50.872 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:35:50.872 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:35:50.872 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:35:50.872 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:35:50.872 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:35:50.872 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:35:50.872 E/unknown:ReactNative( 4656): _next@1:598254
```

### 136 audit 6 min
```
12-18 22:37:29.871 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1595,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Alex.Bank","expectedPath":"/bank/Alex.Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"Alex.Bank|7a857ad5-1dc8-4968-b9db-a9bb9808b84c|TERM_DEPOSITS|Term Deposit - Partners:3:settled:history-deferred","renderRevisionAfter":"Alex.Bank|7a857ad5-1dc8-4968-b9db-a9bb9808b84c|TERM_D…
12-18 22:37:29.872 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:37:29.872 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:37:29.872 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:37:29.872 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:37:29.872 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:37:29.872 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:37:29.872 E/unknown:ReactNative( 4656): _next@1:598254
```

### 137 audit 7 min
```
12-18 22:38:06.554 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1345,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C7a857ad5-1dc8-4968-b9db-a9bb9808b84c%7CTERM_DEPOSITS%7CTerm%20Deposit%20-%20Partners","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter…
12-18 22:38:06.556 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:38:06.556 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:38:06.556 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:38:06.556 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:38:06.556 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:38:06.556 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:38:06.556 E/unknown:ReactNative( 4656): _next@1:598254
```

### 138 audit 8 min
```
12-18 22:39:08.030 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":18727.5,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":199.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":9638.7,"forwardWorkMs":9638.7,"navigationCommitMs":0,"firstReadyFrameMs":9638.7,"firstReadyFrameObserved":true,"readinessMs":9638.7,"backgroundSettleMs":88…
12-18 22:39:08.031 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:39:08.031 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:39:08.031 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:39:08.031 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:39:08.031 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:39:08.031 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:39:08.031 E/unknown:ReactNative( 4656): _next@1:598254
```

### 139 audit 10 min
```
12-18 22:41:18.431 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10027.1,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":34,"actionRevisionAfter":35,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-27","actionMs":260.4,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-18 22:41:18.432 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:41:18.432 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:41:18.432 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:41:18.432 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:41:18.432 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:41:18.432 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:41:18.432 E/unknown:ReactNative( 4656): _next@1:598254
```

### 140 audit 11 min
```
12-18 22:42:56.974 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-repeat.sample.catalogue.1.product.lender.open","label":"sample.catalogue.1: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2319,"metrics":{"journeyId":"sample.catalogue.1.product.lender.open","journeyLabel":"sample.catalogue.1: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Police%20Bank","expectedPath":"/bank/Police%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"Police Bank|934b3b27-224e-41b9-a827-2032ec619780|TERM_DEPOSITS|Term Deposit:13:settled:history-deferred","renderRevisionAfter":"Police Bank|934b3b27-224e-41b9-a827-2032ec619780|TERM_DEPOSITS|…
12-18 22:42:56.976 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:42:56.976 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:42:56.976 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:42:56.976 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:42:56.976 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:42:56.976 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:42:56.976 E/unknown:ReactNative( 4656): _next@1:598254
```

### 141 audit 12 min
```
12-18 22:43:33.388 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1400.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C7a857ad5-1dc8-4968-b9db-a9bb9808b84c%7CTERM_DEPOSITS%7CTerm%20Deposit%20-%20Partners","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"ren…
12-18 22:43:33.389 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:43:33.389 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:43:33.389 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:43:33.389 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:43:33.389 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:43:33.389 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:43:33.389 E/unknown:ReactNative( 4656): _next@1:598254
```

### 142 audit 14 min
```
12-18 22:44:29.876 E/ReactNativeJS( 4656): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtkcjdv-de6f8abb248e7f6d","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":18825.5,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":80.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":9687.9,"forwardWorkMs":9687.9,"navigationCommitMs":0,"firstReadyFrameMs":9687.9,"firstReadyFrameObserved":true,"readinessMs":9687.9,"backgroundSettleMs":9056.4,"readine…
12-18 22:44:29.878 E/unknown:ReactNative( 4656): ?anon_0_@1:3956718
12-18 22:44:29.878 E/unknown:ReactNative( 4656): ?anon_0_@1:3962523
12-18 22:44:29.878 E/unknown:ReactNative( 4656): SyntheticError@1:166251
12-18 22:44:29.878 E/unknown:ReactNative( 4656): Wrapper@1:166766
12-18 22:44:29.878 E/unknown:ReactNative( 4656): _callSuper@1:151630
12-18 22:44:29.878 E/unknown:ReactNative( 4656): _construct@1:167114
12-18 22:44:29.878 E/unknown:ReactNative( 4656): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 6 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 60, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 340
CDR values within rate type and published term: value present 5184, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

