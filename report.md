# App explorer: 1.0.553 (609)

**Real-use session ATTENTION vs 1.0.550: 0 broken, 6 friction, 3 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.3 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: "start search from rates" content 0.0 s to 2.0 s
- Slower: "start compare from rates" content 0.0 s to 2.1 s
- Slower: "open a priced matching account" content 2.6 s to 5.5 s

**Initial Rates readiness:** 31.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 19
Baseline 1.0.550
**Audit live: outcome failed | 881 s | audit log 887233 bytes (audit-log.txt) https://paste.c-net.org/c85ecf1c-29ea-f43b-dfec-211a58184886 | debug log 5974323 bytes read from host https://paste.c-net.org/e201abe8-8a7b-de3e-261b-6ad8f0f25815**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13350 | -5063 | 103/257 | 61 | 519 | 1 errors; start 2036ms |
| 2 | open Rates from Market | 6088 | -4216 | 39/95 | 61 | 521 |  |
| 3 | open product | 28 | -5 | 13/31 | 48 | 542 | boot js-start 660269, layout-mounted 660828, cache-read 660901, hydrated 661224, splash-hide 661225, manifest 662300, resolved 662331, core-fetched 666203, core-saved 666874, market-core 666974, details-start 667069, details-fetched 671970, suitability-built 672902, details-saved 673018, post-refresh-wait 674636, refresh-done 675405, rows-prepared 683814, search-index-idle 683814, detail-filters-idle 683814, leading-requested 683814, last-intent 683814, last-pricing 684079, leading-scoped 685928, leading-page 685928, pricing-ready 691370, last-rows 691370, rates-ready 691602, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 463, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6793, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 91, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 32 |
| 4 | scroll product | 726 | -39 | 20/64 | 53 | 537 |  |
| 5 | scroll open fees and features | 723 | -60 | 15/66 | 46 | 536 |  |
| 6 | scroll open eligibility and constraints | 730 | +5 | 17/69 | 48 | 537 |  |
| 7 | scroll product sources | 749 | -2541 | 42/105 | 57 | 632 |  |
| 8 | scroll past attributes to history | 757 | -21 | 27/61 | 61 | 656 |  |
| 9 | back to rates | 34 | 0 | 11/26 | 57 | 646 |  |
| 10 | scroll rates 1 | 772 | -47 | 29/68 | 57 | 664 |  |
| 11 | scroll rates 2 | 768 | +41 | 17/33 | 57 | 692 |  |
| 12 | scroll rates back | 688 | -8 |  |  | 682 |  |
| 13 | restore rates list after scrolls | 11 | -5 | 11/24 | 44 | 705 |  |
| 14 | open lenders | 29 | -4856 | 21/27 | 150 | 698 |  |
| 15 | scroll lenders | 897 | -51 | 23/27 | 105 | 704 |  |
| 16 | back from lenders | 25 | -11 | 6/8 | 109 | 708 |  |
| 17 | switch to savings and see a priced account | 26 | -8 | 17/37 | 53 | 713 |  |
| 18 | open savings published catalogue from rates | 26 | -6 | 20/41 | 97 | 711 |  |
| 19 | back from savings catalogue | 30 | -8 | 18/36 | 81 | 731 |  |
| 20 | switch to term deposits and see a priced offer | 25 | -9 | 27/60 | 57 | 754 |  |
| 21 | open td published catalogue from rates | 26 | -4 | 18/42 | 61 | 742 |  |
| 22 | back from td catalogue | 25 | -5 | 17/34 | 73 | 763 |  |
| 23 | switch to home loans | 26 | -5 | 7/16 | 48 | 807 |  |
| 24 | open filters | 27 | -16 | 22/27 | 113 | 734 |  |
| 25 | close filters | 26 | -6 | 9/10 | 105 | 733 |  |
| 26 | open market from rates changes | 35 | -9 | 19/49 | 53 | 733 |  |
| 27 | return to rates after changes | 27 | -2 | 16/28 | 77 | 735 |  |
| 28 | open market | 36 | +3 | 15/34 | 77 | 735 |  |
| 29 | open bank behaviour | 31 | -7 | 18/37 | 77 | 747 |  |
| 30 | compare responses to cuts | 33 | -4354 | 3/15 | 27 | 744 |  |
| 31 | return from bank behaviour | 26 | -16 | 17/36 | 57 | 741 |  |
| 32 | open bank response fact sheet | 26 | -10 | 21/56 | 57 | 746 |  |
| 33 | verify and dismiss native bank response share | 10 | -2 | 8/20 | 150 | 744 |  |
| 34 | return from bank response fact sheet | 32 | -4 | 10/23 | 53 | 744 |  |
| 35 | open rba | 2405 | -158 | 33/80 | 48 | 759 |  |
| 36 | scroll rba | 745 | +19 | 19/67 | 57 | 752 |  |
| 37 | back from rba | 31 | -12 | 7/24 | 40 | 753 |  |
| 38 | collapse market movers before sharing | 27 | -13 | 5/16 | 36 | 751 |  |
| 39 | open customer benefit ranks | 25 | -6 | 7/16 | 32 | 753 |  |
| 40 | collapse customer benefit before sharing | 27 | -18 | 3/15 | 19 | 752 |  |
| 41 | verify and dismiss native Market changes share | 9 | -2 | 17/66 | 65 | 755 |  |
| 42 | scroll market | 716 | -28 | 14/44 | 57 | 753 |  |
| 43 | open saved | 27 | -7 | 10/35 | 57 | 753 |  |
| 44 | open saved bonus planner | 26 | -11 | 7/14 | 57 | 753 |  |
| 45 | inspect savings switch costs | 30 | -2 | 7/15 | 48 | 754 |  |
| 46 | collapse savings switch costs | 28 | -3 | 6/16 | 38 | 755 |  |
| 47 | return to rates | 31 | -2 | 15/25 | 85 | 760 |  |
| 48 | verify Income Plus rate history | 53 | -2871 | 16/32 | 200 | 207 | 1 errors |
| 49 | start category switch | 10 | -74 | 83/183 | 65 | 413 | boot js-start 1007225, layout-mounted 1007756, hydrated 1008073, splash-hide 1008073, cache-read 1010060, core-ready 1010076, rows-prepared 1013564, search-index-idle 1013564, detail-filters-idle 1013564, leading-requested 1013564, last-intent 1013564, last-pricing 1014341, manifest 1014826, resolved 1014875, leading-scoped 1016800, leading-page 1016800, pricing-ready 1017231, last-rows 1017231, rates-ready 1017364, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 2, pricing-scope-ms 2218, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 63, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 24 |
| 50 | open term deposits | 3806 | -1174 | 68/172 | 61 | 462 |  |
| 51 | verify term deposit rates | 708 | -74 | 33/79 | 65 | 515 |  |
| 52 | inspect term deposit quote | 32 | -6641 | 13/33 | 46 | 526 |  |
| 53 | return from term deposit quote | 28 | -10 | 9/25 | 57 | 527 |  |
| 54 | restore home loans | 2783 | -402 | 30/76 | 57 | 577 |  |
| 55 | start search from rates | 11 | -1 | 11/27 | 40 | 590 |  |
| 56 | open savings search | 36 | -4 | 20/57 | 53 | 598 |  |
| 57 | inspect savings quote | 25 | -9 | 14/37 | 48 | 607 |  |
| 58 | return from savings quote | 32 | +1 | 11/26 | 57 | 601 |  |
| 59 | search Macquarie | 123 | +80 | 53/79 | 125 | 619 |  |
| 60 | verify Macquarie result | 15 | +2 | 12/14 | 16 | 609 |  |
| 61 | clear query and restore results | 31 | -3 | 14/30 | 53 | 624 | 1 errors |
| 62 | return from savings search | 35 | -3399 | 11/20 | 61 | 667 |  |
| 63 | start filter rollback | 13 | 0 | 12/29 | 48 | 637 | 29 errors |
| 64 | open mortgage filter draft | 31 | -22283 | 25/29 | 150 | 638 |  |
| 65 | select fixed in draft | 28 | -11 | 11/15 | 105 | 640 |  |
| 66 | discard unsaved filter draft | 34 | +2 | 6/10 | 105 | 657 |  |
| 67 | verify fixed was not applied | 34 | -4 | 24/28 | 150 | 654 |  |
| 68 | close verified filter draft | 29 | -8 | 8/10 | 150 | 648 |  |
| 69 | start save from rates | 9 | -4 | 1/1 | 16 | 639 |  |
| 70 | open unsaved rate | 36 | +1 | 9/33 | 57 | 651 |  |
| 71 | save a rate | 36 | +5 | 20/25 | 150 | 644 |  |
| 72 | keep alerts off | 36 | +2 | 6/7 | 101 | 643 |  |
| 73 | leave saved product | 28 | -4 | 10/27 | 57 | 647 |  |
| 74 | restart with a saved rate | 5841 | -867 | 75/172 | 69 | 325 | 1 errors; start 2517ms |
| 75 | verify saved rate after restart | 38 | +3 | 19/53 | 69 | 327 |  |
| 76 | dismiss update before saved product | 9 | -2 |  |  | 312 |  |
| 77 | open product from saved rates | 26 | -7 | 13/27 | 105 | 373 |  |
| 78 | remove saved rate | 34 | -18 | 7/16 | 44 | 393 |  |
| 79 | leave removed product | 31 | -3 | 11/26 | 61 | 456 |  |
| 80 | follow browse rates recovery | 9273 | -2291 | 51/121 | 65 | 518 |  |
| 81 | start compare from rates | 12 | -1 | 12/26 | 44 | 555 | boot js-start 1136559, layout-mounted 1136828, hydrated 1137869, splash-hide 1137869, cache-read 1140741, core-ready 1140787, market-core 1141006, manifest 1142102, resolved 1142193, post-refresh-wait 1143176, details-cache-read 1177288, suitability-built 1177288, rows-prepared 1189657, search-index-idle 1189657, detail-filters-idle 1189657, leading-requested 1189657, last-intent 1189657, last-pricing 1190658, leading-scoped 1192127, leading-page 1192127, pricing-ready 1198430, last-rows 1198430, rates-ready 1198666, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 490, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7406, filter-runs 2, filter-rows 37741, filter-yields 18, filter-ms 92, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 31 |
| 82 | enter selection mode | 32 | -6 | 8/16 | 53 | 586 |  |
| 83 | select first comparison rate | 29 | -13 | 8/16 | 48 | 578 |  |
| 84 | select second comparison rate | 31 | -6 | 8/16 | 46 | 587 |  |
| 85 | open two-rate comparison | 33 | -10 | 16/37 | 97 | 606 |  |
| 86 | return from two-rate comparison | 35 | +3 | 19/32 | 73 | 634 |  |
| 87 | open savings profile | 12 | 0 | 10/27 | 48 | 640 |  |
| 88 | open savings features | 26 | -6555 | 23/27 | 150 | 637 |  |
| 89 | require Card access | 27 | -8 | 11/16 | 69 | 635 |  |
| 90 | require PayID | 4328 | -4389 | 11/17 | 61 | 626 |  |
| 91 | require Unlimited transactions | 27 | -6 | 12/16 | 69 | 619 |  |
| 92 | require Bill payment | 4273 | -6728 | 13/17 | 73 | 636 |  |
| 93 | save four savings features | 26 | -9 | 8/13 | 93 | 642 |  |
| 94 | open savings rate kinds | 6572 | -4412 | 23/27 | 133 | 640 |  |
| 95 | choose ongoing savings | 26 | -17 | 14/19 | 85 | 635 |  |
| 96 | reconcile saved savings matches | 2122 | -2398 | 22/61 | 57 | 656 |  |
| 97 | narrow saved accounts to an empty search | 119 | +46 | 79/125 | 109 | 655 |  |
| 98 | reset empty savings view | 33 | +1 | 14/28 | 46 | 655 |  |
| 99 | open a priced matching account | 2169 | +2137 | 19/41 | 44 | 645 | 1 errors |
| 100 | restore audit profile | 9 | -4 | 6/29 | 48 | 642 |  |
| 101 | clear audit requirements | 24 | -5 | 21/70 | 48 | 644 |  |
| 102 | leave savings profile | 8604 | -2309 | 9/28 | 48 | 655 |  |
| 103 | restore home loans rates | 14 | -7 | 46/86 | 65 | 676 |  |
| 104 | cold start | 1310 | -3006 | 26/54 | 133 | 320 | 1 errors; start 1075ms |
| 105 | /browse | 14 | -3 | 19/32 | 97 | 476 | boot js-start 1332077, layout-mounted 1332232, hydrated 1332232, splash-hide 1332232, cache-read 1333792, core-ready 1333802, market-core 1333838, manifest 1334852, resolved 1334914, post-refresh-wait 1335170, rows-prepared 1344019, search-index-idle 1344019, detail-filters-idle 1344019, leading-requested 1344019, last-intent 1344019, last-pricing 1344267, leading-scoped 1344777, leading-page 1344777, pricing-ready 1345118, last-rows 1345118, rates-ready 1345313, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 682, filter-runs 2, filter-rows 37741, filter-yields 19, filter-ms 99, sort-runs 1, sort-rows 2167, sort-yields 3, sort-ms 31 |
| 106 | /watchlist | 10 | -2 | 9/19 | 38 | 546 |  |
| 107 | /market | 2150 | -2208 | 11/34 | 48 | 546 |  |
| 108 | /tools | 25 | -2384 | 15/31 | 250 | 238 | 1 errors |
| 109 | /trends | 10 | -2 | 12/35 | 48 | 231 |  |
| 110 | /search | 13 | -26 | 33/50 | 133 | 456 | boot js-start 1370397, layout-mounted 1370521, hydrated 1370521, splash-hide 1370521, cache-read 1372020, core-ready 1372031, rows-prepared 1372201, search-index-idle 1372201, detail-filters-idle 1372201, last-intent 1372201, manifest 1375381, resolved 1375402, post-refresh-wait 1375710, leading-requested 1390513, last-pricing 1390595, leading-scoped 1391621, leading-page 1391621, pricing-ready 1391887, last-rows 1391887, rates-ready 1392063, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1096, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 74, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 20 |
| 111 | /banks | 13 | -1 | 23/38 | 89 | 492 |  |
| 112 | /bank-behaviour | 10 | -2 | 15/36 | 77 | 576 |  |
| 113 | /bank-rates | 10 | -4408 | 12/35 | 36 | 582 |  |
| 114 | /categories | 13 | 0 | 22/43 | 73 | 592 |  |
| 115 | /catalogue | 10 | -2 | 21/43 | 85 | 588 |  |
| 116 | /compare | 10 | -2170 | 12/18 | 81 | 586 |  |
| 117 | /matches | 9 | -10 | 20/50 | 65 | 599 |  |
| 118 | /calculator | 31 | -2404 | 16/29 | 150 | 276 | 1 errors |
| 119 | /projections | 6505 | -1161 | 14/28 | 250 | 295 | 1 errors |
| 120 | /profile | 10 | -2 | 6/26 | 46 | 248 |  |
| 121 | /research | 11 | -1 | 11/35 | 46 | 340 |  |
| 122 | /rba | 10 | -30 | 5/24 | 61 | 349 |  |
| 123 | /rba-response | 10 | -1 | 13/31 | 48 | 344 |  |
| 124 | /settings | 10 | -1 | 10/26 | 53 | 349 |  |
| 125 | /about | 10 | -1 | 10/26 | 44 | 349 |  |
| 126 | /terms | 9 | -2 | 9/27 | 53 | 353 |  |
| 127 | /privacy | 10 | -1 |  |  | 349 |  |
| 128 | /third-party-notices | 10 | -2 | 6/28 | 34 | 353 |  |
| 129 | /node | 2113 | -71 | 18/35 | 89 | 516 | boot js-start 1471433, layout-mounted 1471552, hydrated 1471701, splash-hide 1471701, cache-read 1473185, core-ready 1473209, manifest 1475822, resolved 1475836, post-refresh-wait 1476614, rows-prepared 1565356, search-index-idle 1565356, detail-filters-idle 1565356, leading-requested 1565356, last-intent 1565356, pricing-ready 1565617, last-catalogue 1565617, details-cache-read 1569227, suitability-built 1569227, rates-ready 1569340, pricing-starts 1 |
| 130 | /passthrough | 2150 | -2208 | 26/64 | 73 | 514 |  |
| 131 | /calculation-receipt | 9 | -3 | 7/28 | 42 | 520 |  |
| 132 | /rate-receipt | 10 | -2 | 4/11 | 48 | 531 |  |
| 133 | warm resume | 433 | -515 | 3/4 | 32 | 527 |  |
| 134 | cold relaunch | 1334 | -2812 | 25/51 | 200 | 316 | 1 errors; start 978ms |
| 135 | about | 9 | -3 | 6/25 | 44 | 318 |  |
| 136 | audit screen | 23 | -11 | 54/257 | 34 | 323 |  |
| 137 | audit 0 min | 0 | 0 | 19/27 | 73 | 788 |  |
| 138 | audit 2 min | 0 | 0 | 1192/1587 | 85 | 1037 | 80 errors |
| 139 | audit 3 min | 0 |  | 785/1046 | 81 | 1159 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 209/307 | 77 | 1231 | 57 errors |
| 141 | audit 6 min | 0 | 0 | 989/1288 | 89 | 1207 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 721/952 | 85 | 1319 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 291/409 | 77 | 1431 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 192/249 | 89 | 1324 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 633/851 | 81 | 1427 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 163/224 | 32 | 1298 |  |
| 147 | audit 14 min | 0 |  | 33/62 | 61 | 1470 |  |
| 148 | audit finished | 0 | 0 | 61/214 | 48 | 1445 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1456 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1453 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1440 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1444 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1441 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1441 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1444 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1442 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1445 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1443 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1446 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1444 |  |
| 161 | about for debug log | 12 | -1 | 9/28 | 46 | 1282 |  |
| 162 | debug log screen | 11 | -6 | 53/255 | 34 | 1283 |  |
| 163 | debug log uploaded | 0 | 0 | 22/33 | 69 | 1522 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19275): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7986 for commandId: blur
```

## Errors

### 1 open app
```
12-16 23:08:48.546 E/australianrates(14621): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-16 23:14:35.277 E/australianrates(19275): Not starting debugger since process cannot load the jdwp agent.
```

### 61 clear query and restore results
```
12-16 23:15:52.194 E/FrameTracker(19275): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	... 19 more
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at B3.h.doFrame(SourceFile:1)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.os.Looper.loop(Looper.java:294)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 23:16:00.646 E/unknown:MountItemDispatcher(19275): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-16 23:16:44.674 E/australianrates(21457): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-16 23:19:24.223 E/FrameTracker(21457): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-16 23:20:00.678 E/australianrates(24444): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-16 23:20:39.195 E/australianrates(25012): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-16 23:22:08.531 E/australianrates(26261): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-16 23:22:20.188 E/australianrates(26493): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-16 23:24:40.871 E/australianrates(28495): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-16 23:25:44.878 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9904.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":306.5,"liveStage:revision:verified:ms":66.7,"liveStage:Core asset:downloaded:ms":152,"liveStage:Core asset:hash-verified:ms":14.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":288.1,"liveStage:Core asset:inflated:ms":0.3,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":136.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":428.6,"liveStage:Details asset:downloaded:ms":1456.2,"liveStage:Details asset:hash-verified:ms":29.5,"liveStage:Details asset:native-inflated-and…
12-16 23:25:44.880 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:25:44.880 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:25:44.880 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:25:44.880 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:25:44.880 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:25:44.880 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:25:44.880 E/unknown:ReactNative(28495): _next@1:597275
```

### 139 audit 3 min
```
12-16 23:27:46.436 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":9236.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":648.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":7926.6,"forwardWorkMs":7926.6,"navigationCommitMs":566.1,"firstReadyFrameMs":73…
12-16 23:27:46.437 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:27:46.437 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:27:46.437 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:27:46.437 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:27:46.437 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:27:46.437 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:27:46.437 E/unknown:ReactNative(28495): _next@1:597275
```

### 140 audit 4 min
```
12-16 23:29:30.829 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-first-pass.route.rba.rba.open","label":"route.rba: rba.open (first-pass)","kind":"journey","status":"fail","durationMs":1125.5,"metrics":{"journeyId":"route.rba.rba.open","journeyLabel":"route.rba: rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rba","semanticActionId":"rba.open","depth":0,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":274,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":187.4,"forwardWorkMs":187.4,"navigationCommitMs":0,"firstReadyFrameMs":187.3,"firstReadyFrameObserved":true,"readinessMs":187.3,"backgroundSettleMs":663.6,"readinessQuietWindowMs":650,"st…
12-16 23:29:30.830 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:29:30.830 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:29:30.830 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:29:30.830 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:29:30.830 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:29:30.830 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:29:30.830 E/unknown:ReactNative(28495): _next@1:597275
```

### 141 audit 6 min
```
12-16 23:30:09.096 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":10017.2,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionMs":0.1,"preActionWaitMs":95.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedAction…
12-16 23:30:09.097 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:30:09.097 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:30:09.097 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:30:09.097 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:30:09.097 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:30:09.097 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:30:09.097 E/unknown:ReactNative(28495): _next@1:597275
```

### 142 audit 8 min
```
12-16 23:32:28.013 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10155.1,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":410.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":9097.2,"forwardWorkMs":9097.2,"navigationCommitMs":475.9,"firstReadyFrameMs":8621.3,"first…
12-16 23:32:28.014 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:32:28.014 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:32:28.014 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:32:28.014 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:32:28.014 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:32:28.014 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:32:28.014 E/unknown:ReactNative(28495): _next@1:597275
```

### 143 audit 9 min
```
12-16 23:34:09.529 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":1060.6,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:state-13","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":252.4,"preActionWaitMs":4.2,"preActionQuietWindowReused":true,…
12-16 23:34:09.530 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:34:09.530 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:34:09.530 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:34:09.530 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:34:09.530 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:34:09.530 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:34:09.530 E/unknown:ReactNative(28495): _next@1:597275
```

### 144 audit 10 min
```
12-16 23:34:53.979 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1283.7,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Firefighters%20Mutual%20Bank%7C65387763-08ee-4191-8eaa-ee7582e2ec91%7CTERM_DEPOSITS%7CTerm%20Deposit%20for%20Customers","expectedPath":"/product/Firefighters%20Mutual%20Bank%7C65387763-08ee-4191-8eaa-ee7582e2ec91%7CTERM_DEPOSITS%7CTerm%20Deposit%20for%20Customers","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2…
12-16 23:34:53.980 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:34:53.980 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:34:53.980 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:34:53.980 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:34:53.980 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:34:53.980 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:34:53.980 E/unknown:ReactNative(28495): _next@1:597275
```

### 145 audit 12 min
```
12-16 23:35:48.845 E/ReactNativeJS(28495): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqrdmtn-c8cb1f2b0e408a0b","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":7007.7,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6355.1,"preActionWaitMs":0.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observed…
12-16 23:35:48.846 E/unknown:ReactNative(28495): ?anon_0_@1:3900604
12-16 23:35:48.846 E/unknown:ReactNative(28495): ?anon_0_@1:3906409
12-16 23:35:48.846 E/unknown:ReactNative(28495): SyntheticError@1:165275
12-16 23:35:48.846 E/unknown:ReactNative(28495): Wrapper@1:165790
12-16 23:35:48.846 E/unknown:ReactNative(28495): _callSuper@1:150654
12-16 23:35:48.846 E/unknown:ReactNative(28495): _construct@1:166138
12-16 23:35:48.846 E/unknown:ReactNative(28495): _next@1:597275
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 9 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 350
CDR values within rate type and published term: value present 5119, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

