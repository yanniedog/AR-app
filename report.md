# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 5 broken, 12 friction, 17 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: 19.4 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: Settle budget exceeded on "open mortgage filter draft again" · destination verified afterwards
- Friction: No reaction for at least 13.4 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 8.8 s after "require Card access"
- Friction: No reaction for at least 6.7 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 58% to 80% on "open product"
- Slower: Dropped frames 52% to 74% on "scroll open eligibility and constraints"
- Slower: "scroll lenders" content 0.8 s to 3.4 s
- Slower: Dropped frames 62% to 78% on "switch to term deposits and see a priced offer"
- Slower: "return from bank behaviour" content 2.3 s to 5.4 s
- Slower: "start category switch" content 2.1 s to 4.0 s
- Slower: Dropped frames 57% to 81% on "return from term deposit quote"
- Slower: Dropped frames 65% to 81% on "leave saved product"
- Slower: "verify saved rate after restart" content 3.2 s to 7.7 s
- Slower: Dropped frames 48% to 74% on "open product from saved rates"
- Slower: Dropped frames 63% to 78% on "follow browse rates recovery"
- Slower: "require Card access" content 2.6 s to 13.8 s
- Slower: "require Card access" reaction from 2.6 s to at least 8.8 s
- Slower: "reconcile saved savings matches" content 0.0 s to 9.4 s
- Slower: Dropped frames 48% to 68% on "restore audit profile"
- Slower: "leave savings profile" content 2.2 s to 14.6 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 8.9 s

**Initial Rates readiness:** 41.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #110 /catalogue: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #124 /node: 17.7 s loading capture window · loading samples at least 15.7 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #110 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #124 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 161 steps | crashes 0 | step failures 4 | settle timeouts 5 | steps with JS/native errors 18
Baseline 1.0.604
**Audit live: outcome unverified | runner: result export not found | 1061 s | audit log not uploaded | debug log 5754430 bytes read from host https://paste.c-net.org/d2de2d14-cc2a-1f90-22a1-1472dcacfd58**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14467 | +2932 | 204/284 | 93 | 571 | 1 errors; start 2465ms |
| 2 | open Rates from Market | 9927 | +6656 | 219/294 | 81 | 612 |  |
| 3 | open product | 42 | +7 | 20/25 | 93 | 642 | boot js-start 1068404, layout-mounted 1068977, cache-read 1069231, hydrated 1069472, splash-hide 1069472, manifest 1070655, resolved 1070766, core-fetched 1077101, core-saved 1078483, browse-ready 1078662, market-core 1078908, details-start 1083332, rows-prepared 1093627, search-index-idle 1093627, detail-filters-idle 1093627, leading-requested 1093627, last-intent 1093627, last-pricing 1094115, leading-scoped 1103779, leading-page 1103779, pricing-ready 1108059, last-rows 1108059, rates-ready 1110043, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 55, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13423, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1396, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 409 |
| 4 | scroll product | 713 | -18 | 16/25 | 69 | 640 |  |
| 5 | scroll open fees and features | 866 | +141 | 34/49 | 77 | 671 |  |
| 6 | scroll open eligibility and constraints | 3367 | +2617 | 54/73 | 85 | 732 |  |
| 7 | scroll product sources | 775 | +25 | 31/52 | 81 | 751 |  |
| 8 | scroll past attributes to history | 5666 | +2440 | 35/50 | 97 | 795 |  |
| 9 | back to rates | 4676 | +2320 | 64/84 | 89 | 610 |  |
| 10 | scroll rates 1 | 765 | -37 | 31/47 | 89 | 615 |  |
| 11 | scroll rates 2 | 784 | +59 | 24/33 | 89 | 662 |  |
| 12 | scroll rates back | 700 | -4 |  |  | 696 |  |
| 13 | restore rates list after scrolls | 23 | +8 | 13/19 | 81 | 731 |  |
| 14 | open lenders | 7433 | +7395 | 28/30 | 200 | 721 |  |
| 15 | scroll lenders | 728 | -22 | 23/23 | 150 | 728 |  |
| 16 | back from lenders | 40 | +1 | 6/7 | 117 | 733 |  |
| 17 | switch to savings and see a priced account | 47 | +8 | 43/58 | 93 | 745 |  |
| 18 | open savings published catalogue from rates | 49 | +15 | 23/33 | 121 | 737 |  |
| 19 | back from savings catalogue | 41 | 0 | 21/26 | 93 | 757 |  |
| 20 | switch to term deposits and see a priced offer | 3389 | +3352 | 52/67 | 85 | 799 |  |
| 21 | open td published catalogue from rates | 57 | +20 | 21/32 | 105 | 781 |  |
| 22 | back from td catalogue | 48 | +14 | 21/30 | 117 | 751 |  |
| 23 | switch to home loans | 44 | +10 | 6/8 | 150 | 793 |  |
| 24 | open filters | 58 | +21 | 22/26 | 150 | 800 |  |
| 25 | close filters | 41 | +8 | 7/8 | 150 | 809 |  |
| 26 | open market from rates changes | 70 | +30 | 30/43 | 89 | 762 |  |
| 27 | return to rates after changes | 54 | +21 | 18/24 | 105 | 772 |  |
| 28 | open market | 57 | +15 | 18/28 | 109 | 775 |  |
| 29 | open bank behaviour | 43 | +11 | 23/32 | 109 | 777 |  |
| 30 | compare responses to other RBA direction | 844 |  | 26/32 | 77 | 783 |  |
| 31 | return from bank behaviour | 2246 | +2209 | 20/31 | 89 | 790 |  |
| 32 | open bank response fact sheet | 87 | +52 | 35/52 | 85 | 788 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 7/12 | 200 | 781 |  |
| 34 | return from bank response fact sheet | 43 | +7 | 13/23 | 65 | 783 |  |
| 35 | open rba | 2670 | -48 | 60/70 | 77 | 798 |  |
| 36 | scroll rba | 769 | -16 | 33/51 | 77 | 791 |  |
| 37 | back from rba | 45 | +2 | 12/19 | 85 | 793 |  |
| 38 | collapse market movers before sharing | 50 | +17 | 9/14 | 69 | 790 |  |
| 39 | open customer benefit ranks | 47 | +17 | 8/12 | 57 | 792 |  |
| 40 | collapse customer benefit before sharing | 51 | +18 | 7/13 | 69 | 790 |  |
| 41 | verify and dismiss native Market changes share | 17 | +4 | 33/53 | 73 | 793 |  |
| 42 | scroll market | 741 | +37 | 26/38 | 77 | 791 |  |
| 43 | open saved | 41 | +7 | 28/42 | 81 | 793 |  |
| 44 | open saved bonus planner | 47 | +14 | 8/13 | 65 | 792 |  |
| 45 | inspect savings switch costs | 43 | +6 | 9/11 | 57 | 793 |  |
| 46 | collapse savings switch costs | 45 | +14 | 7/13 | 53 | 794 |  |
| 47 | return to rates | 39 | +7 | 17/23 | 93 | 810 |  |
| 48 | verify Income Plus rate history | 2774 | -179 | 19/24 | 300 | 589 | 1 errors |
| 49 | start category switch | 62 | +40 | 142/183 | 89 | 399 | boot js-start 1565373, layout-mounted 1565869, hydrated 1566978, splash-hide 1566978, cache-read 1568918, core-ready 1568941, manifest 1573306, resolved 1573471, rows-prepared 1578494, search-index-idle 1578494, detail-filters-idle 1578494, leading-requested 1578494, last-intent 1578494, last-pricing 1579950, leading-scoped 1584510, leading-page 1584510, pricing-ready 1585970, last-rows 1585970, rates-ready 1586787, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4653, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 522, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 118 |
| 50 | open term deposits | 13770 | +7505 | 268/367 | 85 | 443 |  |
| 51 | verify term deposit rates | 789 | +52 | 31/46 | 77 | 439 |  |
| 52 | inspect term deposit quote | 50 | +11 | 22/29 | 93 | 450 |  |
| 53 | return from term deposit quote | 48 | +12 | 17/21 | 81 | 455 |  |
| 54 | restore home loans | 43 | +11 | 16/26 | 77 | 497 |  |
| 55 | start search from rates | 17 | +4 | 17/24 | 77 | 501 |  |
| 56 | open savings search | 4077 | +1134 | 127/171 | 85 | 592 |  |
| 57 | inspect savings quote | 50 | +14 | 23/33 | 65 | 607 |  |
| 58 | return from savings quote | 41 | +5 | 15/21 | 81 | 617 |  |
| 59 | search Macquarie | 117 | -8797 | 81/95 | 150 | 643 |  |
| 60 | verify Macquarie result | 25 | +11 | 13/16 | 17 | 479 |  |
| 61 | clear query and restore results | 73 | +24 | 34/46 | 81 | 488 |  |
| 62 | return from savings search | 3240 | +240 | 98/127 | 89 | 516 |  |
| 63 | start filter rollback | 25 | +10 | 18/27 | 81 | 590 | 29 errors |
| 64 | open mortgage filter draft | 22395 | +90 | 20/22 | 250 | 641 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 21665 |  | 6/6 | 48 | 615 | no settle |
| 66 | close leftover temporary filters | 4791 | +208 |  |  |  |  |
| 67 | start save from rates | 22 | +5 | 8/12 | 105 | 634 |  |
| 68 | open unsaved rate | 49 | -9 | 17/25 | 93 | 647 |  |
| 69 | save a rate | 42 | +7 | 27/34 | 150 | 638 |  |
| 70 | keep alerts off | 40 | +10 | 5/5 | 200 | 637 |  |
| 71 | leave saved product | 41 | +9 | 17/21 | 89 | 653 |  |
| 72 | restart with a saved rate | 11276 | +1921 | 144/206 | 97 | 320 | 1 errors; start 2622ms |
| 73 | verify saved rate after restart | 4513 | +4478 | 19/30 | 150 | 323 |  |
| 74 | dismiss update before saved product | 15 | +3 |  |  | 315 |  |
| 75 | open product from saved rates | 48 | +17 | 20/27 | 85 | 611 |  |
| 76 | remove saved rate | 52 | +19 | 7/14 | 53 | 606 |  |
| 77 | leave removed product | 53 | +20 | 14/21 | 73 | 606 |  |
| 78 | follow browse rates recovery | 9079 | +4288 | 214/273 | 85 | 627 |  |
| 79 | start compare from rates | 18 | +6 | 14/23 | 61 | 656 | boot js-start 1825134, layout-mounted 1825846, hydrated 1826303, splash-hide 1826303, cache-read 1831484, core-ready 1831516, market-core 1831809, manifest 1834016, resolved 1834043, post-refresh-wait 1834898, rows-prepared 1896445, search-index-idle 1896445, detail-filters-idle 1896445, leading-requested 1896445, last-intent 1896445, last-pricing 1898006, leading-scoped 1905686, leading-page 1905686, pricing-ready 1909889, last-rows 1909889, rates-ready 1912661, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10952, filter-runs 2, filter-rows 34851, filter-yields 27, filter-ms 1528, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 1151 |
| 80 | enter selection mode | 43 | +7 | 9/15 | 61 | 652 |  |
| 81 | select first comparison rate | 50 | +17 | 9/12 | 61 | 655 |  |
| 82 | select second comparison rate | 45 | +14 | 11/15 | 77 | 662 |  |
| 83 | open two-rate comparison | 54 | +14 | 19/30 | 105 | 675 |  |
| 84 | return from two-rate comparison | 46 | +10 | 22/29 | 101 | 680 |  |
| 85 | open savings profile | 17 | +1 | 16/25 | 69 | 603 |  |
| 86 | open savings features | 51 | -6497 | 19/21 | 200 | 569 |  |
| 87 | require Card access | 11126 | +11095 | 11/14 | 101 | 698 |  |
| 88 | require PayID | 8869 | +2306 | 15/17 | 109 | 568 |  |
| 89 | require Unlimited transactions | 6598 | +14 | 11/15 | 105 | 589 |  |
| 90 | require Bill payment | 8875 | +2415 | 11/15 | 73 | 683 |  |
| 91 | save four savings features | 8936 | +2421 | 12/14 | 109 | 679 |  |
| 92 | open savings rate kinds | 42 | +10 | 18/21 | 200 | 674 |  |
| 93 | choose ongoing savings | 94 | +55 | 18/22 | 105 | 669 |  |
| 94 | reconcile saved savings matches | 22350 | +22328 | 40/58 | 77 | 675 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 16 | +4 | 17/25 | 77 | 658 |  |
| 96 | clear audit requirements | 43 | +13 |  |  | 657 |  |
| 97 | leave savings profile | 11092 | +11058 | 42/54 | 85 | 676 |  |
| 98 | restore home loans rates | 55 | -7743 | 83/118 | 81 | 709 |  |
| 99 | cold start | 4456 | -13612 | 28/41 | 350 | 314 | 1 errors; start 1649ms |
| 100 | /browse | 18 | +5 | 19/23 | 73 | 622 | boot js-start 2158004, layout-mounted 2158230, hydrated 2158255, splash-hide 2158255, cache-read 2160480, core-ready 2160495, market-core 2160547, manifest 2162228, resolved 2162262, post-refresh-wait 2162997, rows-prepared 2175170, search-index-idle 2175170, detail-filters-idle 2175170, leading-requested 2175170, last-intent 2175170, last-pricing 2175496, leading-scoped 2176093, leading-page 2176093, pricing-ready 2176851, last-rows 2176851, rates-ready 2177112, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1130, filter-runs 2, filter-rows 34851, filter-yields 22, filter-ms 139, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 49 |
| 101 | /watchlist | 16 | 0 | 10/17 | 85 | 624 |  |
| 102 | /market | 16 | +3 | 11/16 | 73 | 626 |  |
| 103 | /tools | 2526 | +2513 | 20/26 | 400 | 240 | 1 errors |
| 104 | /trends | 15 | 0 | 19/33 | 150 | 228 |  |
| 105 | /search | 24 | +8 | 37/47 | 150 | 574 | boot js-start 2202849, layout-mounted 2203021, hydrated 2203199, splash-hide 2203199, cache-read 2205163, core-ready 2205179, rows-prepared 2205516, search-index-idle 2205516, detail-filters-idle 2205516, last-intent 2205516, manifest 2208699, resolved 2208748, post-refresh-wait 2209363, leading-requested 2229590, last-pricing 2229797, leading-scoped 2231225, leading-page 2231225, pricing-ready 2232400, last-rows 2232400, rates-ready 2232670, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1603, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 157, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 27 |
| 106 | /banks | 17 | +5 | 33/40 | 117 | 594 |  |
| 107 | /bank-behaviour | 22 | +8 | 22/31 | 97 | 592 |  |
| 108 | /bank-rates | 4658 | +4646 | 18/24 | 81 | 617 |  |
| 109 | /categories | 17 | +1 | 33/44 | 113 | 648 |  |
| 110 | /catalogue | 22369 | +22357 | 33/41 | 109 | 673 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 111 | /compare | 16 | +3 | 14/19 | 109 | 653 |  |
| 112 | /matches | 4442 | +4429 | 36/47 | 89 | 687 |  |
| 113 | /calculator | 275 | +263 | 18/27 | 300 | 215 | 1 errors |
| 114 | /projections | 7771 | +7758 | 19/27 | 600 | 276 | 1 errors |
| 115 | /profile | 16 | +4 | 13/24 | 65 | 247 |  |
| 116 | /research | 4420 | +4378 | 18/28 | 81 | 317 |  |
| 117 | /rba | 16 | +4 | 15/23 | 101 | 327 |  |
| 118 | /rba-response | 16 | +3 | 18/31 | 77 | 335 |  |
| 119 | /settings | 18 | +5 | 13/24 | 69 | 345 |  |
| 120 | /about | 15 | +3 | 14/24 | 65 | 341 |  |
| 121 | /terms | 15 | +3 | 13/23 | 61 | 342 |  |
| 122 | /privacy | 17 | +5 |  |  | 342 |  |
| 123 | /third-party-notices | 15 | +3 | 13/23 | 65 | 345 |  |
| 124 | /node | 22349 | +22336 | 24/33 | 150 | 495 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 125 | /passthrough | 17 | +5 | 36/51 | 109 | 502 |  |
| 126 | /calculation-receipt | 16 | +4 | 15/22 | 69 | 506 |  |
| 127 | /rate-receipt | 20 | +8 | 10/12 | 73 | 509 |  |
| 128 | warm resume | 1117 | +169 | 4/5 | 109 | 559 |  |
| 129 | cold relaunch | 4667 | +504 | 33/43 | 300 | 308 | 1 errors; start 1471ms |
| 130 | about | 16 | +3 | 13/22 | 81 | 304 |  |
| 131 | audit screen | 41 | +7 | 115/215 | 65 | 306 |  |
| 132 | audit 0 min | 0 | 0 | 25/27 | 101 | 683 |  |
| 133 | audit 2 min | 0 |  | 745/848 | 117 | 751 | 80 errors |
| 134 | audit 3 min | 0 | 0 | 813/905 | 109 | 1040 | 80 errors |
| 135 | audit 5 min | 0 |  | 883/1007 | 113 | 1208 | 80 errors |
| 136 | audit 6 min | 0 | 0 | 351/407 | 105 | 1288 | 80 errors |
| 137 | audit 8 min | 0 |  | 990/1112 | 117 | 1161 | 80 errors |
| 138 | audit 9 min | 0 | 0 | 741/830 | 121 | 1196 | 80 errors |
| 139 | audit 11 min | 0 |  | 255/295 | 105 | 1222 | 80 errors |
| 140 | audit 12 min | 0 | 0 | 343/405 | 105 | 1305 | 80 errors |
| 141 | audit 13 min | 0 | 0 | 831/949 | 117 | 1279 | 80 errors |
| 142 | audit 15 min | 0 | 0 | 191/250 | 46 | 1313 |  |
| 143 | audit 16 min | 0 |  | 20/29 | 97 | 1335 |  |
| 144 | audit 17 min | 0 |  | 167/269 | 73 | 1321 |  |
| 145 | audit 18 min | 0 |  | 106/216 | 61 | 1334 |  |
| 146 | audit finished | 0 | 0 |  |  | 1333 | no uploaded log URL (result export not found) |
| 147 | audit result 1 | 0 | 0 | 149/258 | 69 | 1348 |  |
| 148 | audit result 2 | 0 | 0 | 27/52 | 77 | 1341 |  |
| 149 | audit result 3 | 0 | 0 | 28/52 | 65 | 1342 |  |
| 150 | audit result 4 | 0 | 0 | 34/50 | 73 | 1340 |  |
| 151 | audit result 5 | 0 | 0 | 33/55 | 77 | 1343 |  |
| 152 | audit result 6 | 0 | 0 | 21/37 | 61 | 1343 |  |
| 153 | audit result 7 | 0 | 0 | 15/27 | 69 | 1344 |  |
| 154 | audit result 8 | 0 | 0 | 12/26 | 69 | 1347 |  |
| 155 | audit result 9 | 0 | 0 | 15/25 | 57 | 1345 |  |
| 156 | audit result 10 | 0 | 0 | 16/27 | 69 | 1345 |  |
| 157 | audit result 11 | 0 | 0 | 14/26 | 69 | 1348 |  |
| 158 | audit result 12 | 0 | 0 | 15/25 | 69 | 1346 |  |
| 159 | about for debug log | 14 | -1 | 34/53 | 73 | 1369 |  |
| 160 | debug log screen | 20 | +6 | 109/214 | 57 | 1364 |  |
| 161 | debug log uploaded | 0 | 0 | 26/30 | 117 | 1404 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23612): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-01 23:42:19.517 E/australianrates(17855): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 23:50:36.595 E/australianrates(23612): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	... 19 more
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.os.Looper.loop(Looper.java:294)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 23:53:09.740 E/unknown:MountItemDispatcher(23612): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 72 restart with a saved rate
```
01-01 23:54:56.261 E/australianrates(26740): Not starting debugger since process cannot load the jdwp agent.
```

### 99 cold start
```
01-02 00:00:29.627 E/australianrates(30691): Not starting debugger since process cannot load the jdwp agent.
```

### 103 /tools
```
01-02 00:01:14.607 E/australianrates(31290): Not starting debugger since process cannot load the jdwp agent.
```

### 113 /calculator
```
01-02 00:03:32.431 E/australianrates(  713): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /projections
```
01-02 00:03:50.271 E/australianrates( 1202): Not starting debugger since process cannot load the jdwp agent.
```

### 129 cold relaunch
```
01-02 00:07:16.074 E/australianrates( 4249): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 2 min
```
01-02 00:08:35.316 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12769.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":236.4,"liveStage:revision:verified:ms":52.4,"liveStage:Core asset:downloaded:ms":267.2,"liveStage:Core asset:hash-verified:ms":9.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":329.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":222.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":593.5,"liveStage:Details asset:downloaded:ms":2190.6,"liveStage:Details asset:hash-verified:ms":53.4,"liveStage:Details asset:native-inflated…
01-02 00:08:35.318 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:08:35.318 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:08:35.318 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:08:35.318 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:08:35.318 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:08:35.318 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:08:35.318 E/unknown:ReactNative( 4249): _next@1:597059
```

### 134 audit 3 min
```
01-02 00:10:40.172 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":3128.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1756.7,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1756.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":382.62017200002447,"backgroundSettleMs":787.1,"destinationReadinessMs":382.6,"backgroundTasks":"Product details, Search index availability","backMs":344,"firstBackMs":242,"firstBackDestination":"/market","originReadinessM…
01-02 00:10:40.182 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:10:40.182 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:10:40.182 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:10:40.182 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:10:40.182 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:10:40.182 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:10:40.182 E/unknown:ReactNative( 4249): _next@1:597059
```

### 135 audit 5 min
```
01-02 00:12:30.398 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10061.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-9","actionMs":92.3,"preActionWaitMs":665.6,"preActionQuietWindowReused":fal…
01-02 00:12:30.399 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:12:30.399 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:12:30.399 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:12:30.399 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:12:30.399 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:12:30.399 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:12:30.399 E/unknown:ReactNative( 4249): _next@1:597059
```

### 136 audit 6 min
```
01-02 00:14:06.845 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1347.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7Ccc36cf83-266d-4537-8c71-325313bf07c4%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCapital%20Guaranteed%20Pension%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,…
01-02 00:14:06.846 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:14:06.846 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:14:06.846 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:14:06.846 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:14:06.846 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:14:06.846 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:14:06.846 E/unknown:ReactNative( 4249): _next@1:597059
```

### 137 audit 8 min
```
01-02 00:14:58.820 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":14260.6,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":342.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":367.2,"forwardWorkMs":367.2,"navigationCommitMs":0,"firstReadyFrameMs":367.2,"firstReadyFrameObserved":true,"readinessMs":367.2,"backgroundSettleMs":13550.…
01-02 00:14:58.821 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:14:58.821 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:14:58.821 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:14:58.821 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:14:58.821 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:14:58.821 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:14:58.821 E/unknown:ReactNative( 4249): _next@1:597059
```

### 138 audit 9 min
```
01-02 00:16:56.027 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":2150.3,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-26","renderRevisionAfter":"state-32","actionMs":151.8,"preActionWaitMs":2.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"val…
01-02 00:16:56.029 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:16:56.029 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:16:56.029 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:16:56.029 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:16:56.029 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:16:56.029 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:16:56.029 E/unknown:ReactNative( 4249): _next@1:597059
```

### 139 audit 11 min
```
01-02 00:18:35.670 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-repeat.sample.catalogue.1.product.lender.open","label":"sample.catalogue.1: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2804.2,"metrics":{"journeyId":"sample.catalogue.1.product.lender.open","journeyLabel":"sample.catalogue.1: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Summerland%20Bank","expectedPath":"/bank/Summerland%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"Summerland Bank|2|TRANS_AND_SAVINGS_ACCOUNTS|Bonus Saver:1:settled:history-deferred","renderRevisionAfter":"Summerland Bank|2|TRANS_AND_SAVINGS_ACCOUNTS|Bonus Saver:1:settled:histor…
01-02 00:18:35.673 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:18:35.673 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:18:35.673 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:18:35.673 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:18:35.673 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:18:35.673 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:18:35.673 E/unknown:ReactNative( 4249): _next@1:597059
```

### 140 audit 12 min
```
01-02 00:19:11.217 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1350,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7Ccc36cf83-266d-4537-8c71-325313bf07c4%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCapital%20Guaranteed%20Pension%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisio…
01-02 00:19:11.218 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:19:11.218 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:19:11.218 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:19:11.218 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:19:11.218 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:19:11.218 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:19:11.218 E/unknown:ReactNative( 4249): _next@1:597059
```

### 141 audit 13 min
```
01-02 00:20:02.867 E/ReactNativeJS( 4249): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydnya9l-7882d1045f2b4438","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":14604.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":181.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":184.6,"forwardWorkMs":184.6,"navigationCommitMs":6.2,"firstReadyFrameMs":178.4,"firstReadyFrameObserved":true,"readinessMs":178.4,"backgroundSettleMs":14237,"readiness…
01-02 00:20:02.868 E/unknown:ReactNative( 4249): ?anon_0_@1:3903588
01-02 00:20:02.868 E/unknown:ReactNative( 4249): ?anon_0_@1:3909393
01-02 00:20:02.868 E/unknown:ReactNative( 4249): SyntheticError@1:165012
01-02 00:20:02.868 E/unknown:ReactNative( 4249): Wrapper@1:165527
01-02 00:20:02.868 E/unknown:ReactNative( 4249): _callSuper@1:150393
01-02 00:20:02.868 E/unknown:ReactNative( 4249): _construct@1:165875
01-02 00:20:02.868 E/unknown:ReactNative( 4249): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4630, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

