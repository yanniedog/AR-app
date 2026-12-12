# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 7 friction, 9 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "back to rates" content 2.4 s to 7.3 s
- Slower: "verify Income Plus rate history" content 2.4 s to 9.0 s
- Slower: "open term deposits" content 2.7 s to 5.6 s
- Slower: "open unsaved rate" content 0.0 s to 2.4 s
- Slower: "select second comparison rate" content 2.5 s to 7.2 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.3 s
- Slower: "require PayID" content 0.0 s to 11.6 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.3 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 27.9 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 5.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode full | 160 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 22
Baseline 1.0.511
**Audit live: outcome failed | 959 s | audit log 890957 bytes (audit-log.txt) https://paste.c-net.org/49265a33-3b99-d961-53ba-9e2df6dfbb19 | debug log 5873220 bytes read from host https://paste.c-net.org/669248f0-0b85-dadf-9c3d-860702da0f24**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12423 | -42269 | 123/219 | 81 | 355 | 1 errors; start 2365ms |
| 2 | open Rates from Market | 32 |  | 63/112 | 73 | 375 |  |
| 3 | open product | 32 | -23 | 17/26 | 150 | 434 | boot js-start 923286, layout-mounted 923711, cache-read 924085, hydrated 924384, splash-hide 924384, manifest 925459, resolved 925768, core-fetched 929668, core-saved 930391, details-start 930713, details-fetched 933561, suitability-built 934459, post-refresh-wait 935317, rows-prepared 943573, search-index-idle 943573, detail-filters-idle 943573, leading-requested 943573, last-intent 943573, last-pricing 944177, leading-scoped 946283, leading-page 946283, pricing-ready 950771, last-rows 950771, rates-ready 951183, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 134, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6199, filter-runs 2, filter-rows 37601, filter-yields 6, filter-ms 187, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 24 |
| 4 | scroll product | 764 | +40 | 31/67 | 61 | 539 |  |
| 5 | scroll open fees and features | 779 |  | 28/59 | 61 | 505 |  |
| 6 | scroll open eligibility and constraints | 708 |  | 24/59 | 61 | 504 |  |
| 7 | scroll product sources | 796 | -29 | 27/60 | 61 | 503 |  |
| 8 | scroll past attributes to history | 3344 |  | 51/90 | 69 | 503 |  |
| 9 | back to rates | 4426 | +4368 | 13/22 | 65 | 557 |  |
| 10 | scroll rates 1 | 754 | -95 | 36/55 | 73 | 523 |  |
| 11 | scroll rates 2 | 717 | -83 | 15/32 | 57 | 519 |  |
| 12 | scroll rates back | 689 | -10 |  |  | 517 |  |
| 13 | restore rates list after scrolls | 11 |  | 12/22 | 53 | 545 |  |
| 14 | open lenders | 34 | -7 | 22/25 | 150 | 550 |  |
| 15 | scroll lenders | 800 | -83 | 21/22 | 133 | 535 |  |
| 16 | back from lenders | 33 | -9 | 5/8 | 101 | 540 |  |
| 17 | switch to savings and see a priced account | 32 | -19 | 38/57 | 73 | 554 |  |
| 18 | open savings published catalogue from rates | 35 |  | 21/35 | 93 | 558 |  |
| 19 | back from savings catalogue | 30 |  | 20/32 | 89 | 575 |  |
| 20 | switch to term deposits and see a priced offer | 30 | -18 | 56/98 | 69 | 587 |  |
| 21 | open td published catalogue from rates | 31 |  | 25/36 | 85 | 593 |  |
| 22 | back from td catalogue | 39 |  | 20/34 | 81 | 605 |  |
| 23 | switch to home loans | 37 | -18 | 9/13 | 65 | 639 |  |
| 24 | open filters | 33 | -53 | 22/27 | 150 | 642 |  |
| 25 | close filters | 31 | -40 | 10/10 | 150 | 645 |  |
| 26 | open market from rates changes | 31 |  | 17/30 | 65 | 647 |  |
| 27 | return to rates after changes | 35 |  | 18/39 | 61 | 697 |  |
| 28 | open market | 34 | -10 | 15/29 | 57 | 691 |  |
| 29 | open bank behaviour | 35 |  | 23/39 | 105 | 689 |  |
| 30 | compare responses to cuts | 31 |  | 6/16 | 48 | 682 |  |
| 31 | return from bank behaviour | 39 |  | 20/32 | 69 | 641 |  |
| 32 | open bank response fact sheet | 31 |  | 29/70 | 65 | 612 |  |
| 33 | verify and dismiss native bank response share | 11 |  | 10/17 | 150 | 623 |  |
| 34 | return from bank response fact sheet | 31 |  | 14/25 | 61 | 645 |  |
| 35 | open rba | 2436 | -213 | 72/103 | 57 | 628 |  |
| 36 | scroll rba | 771 | -39 | 28/54 | 65 | 629 |  |
| 37 | back from rba | 36 | -16 | 8/17 | 57 | 650 |  |
| 38 | collapse market movers before sharing | 39 |  | 8/14 | 48 | 639 |  |
| 39 | collapse customer benefit before sharing | 32 |  | 6/14 | 44 | 638 |  |
| 40 | verify and dismiss native Market changes share | 11 |  | 28/60 | 57 | 629 |  |
| 41 | scroll market | 769 | +12 | 22/44 | 69 | 628 |  |
| 42 | open saved | 31 | -23 | 11/22 | 57 | 633 |  |
| 43 | return to rates | 32 | -18 | 18/31 | 61 | 657 |  |
| 44 | verify Income Plus rate history | 47 | -15 | 134/255 | 69 | 259 | 1 errors |
| 45 | start category switch | 17 | -35 | 63/109 | 81 | 309 |  |
| 46 | open term deposits | 49 | +4 | 81/130 | 69 | 383 | boot js-start 1266566, layout-mounted 1267009, hydrated 1267219, cache-read 1268768, core-ready 1269280, splash-hide 1269442, manifest 1271139, resolved 1271668, details-cache-read 1276780, suitability-built 1276781, post-refresh-wait 1277081, rows-prepared 1280285, search-index-idle 1280285, detail-filters-idle 1280285, leading-requested 1280285, last-intent 1280285, last-pricing 1280796, leading-scoped 1283381, leading-page 1283381, pricing-ready 1287959, last-rows 1287959, rates-ready 1288311, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 144, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6324, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 130, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 47 | verify term deposit rates | 756 | +34 | 30/55 | 69 | 402 |  |
| 48 | inspect term deposit quote | 34 | -21 | 31/52 | 65 | 411 |  |
| 49 | return from term deposit quote | 36 | -14 | 15/24 | 69 | 407 |  |
| 50 | restore home loans | 37 | -6 | 16/27 | 65 | 451 |  |
| 51 | start search from rates | 12 | -36 | 15/27 | 61 | 463 |  |
| 52 | open savings search | 29 | -23 | 29/59 | 77 | 456 |  |
| 53 | inspect savings quote | 34 | -47 | 28/53 | 61 | 470 |  |
| 54 | return from savings quote | 28 | -17 | 13/25 | 57 | 466 |  |
| 55 | search Macquarie | 81 | -3515 | 64/81 | 133 | 485 |  |
| 56 | verify Macquarie result | 13 | -3 | 14/15 | 16 | 474 | 1 errors |
| 57 | clear query and restore results | 44 | 0 | 23/30 | 65 | 490 |  |
| 58 | return from savings search | 34 | -12 | 12/19 | 48 | 494 |  |
| 59 | start filter rollback | 11 | -36 | 15/32 | 48 | 512 | 29 errors |
| 60 | open mortgage filter draft | 30 | -8 | 17/24 | 150 | 505 |  |
| 61 | select fixed in draft | 28 | -13 | 9/11 | 113 | 502 |  |
| 62 | discard unsaved filter draft | 27 | -16 | 7/8 | 97 | 503 |  |
| 63 | verify fixed was not applied | 30 | -15 | 23/28 | 150 | 507 |  |
| 64 | close verified filter draft | 27 | -13 | 7/10 | 150 | 507 |  |
| 65 | start save from rates | 12 | -39 | 1/1 | 16 | 503 |  |
| 66 | open unsaved rate | 30 | -9 | 14/29 | 69 | 519 |  |
| 67 | save a rate | 33 |  | 23/23 | 250 | 513 |  |
| 68 | keep alerts off | 31 |  | 5/5 | 101 | 513 |  |
| 69 | leave saved product | 30 |  | 12/23 | 73 | 520 |  |
| 70 | restart with a saved rate | 4557 |  | 44/73 | 81 | 250 | 1 errors; start 4376ms |
| 71 | verify saved rate after restart | 32 |  | 15/32 | 133 | 209 |  |
| 72 | dismiss update before saved product | 16 |  |  |  | 312 |  |
| 73 | open product from saved rates | 36 |  | 135/233 | 77 | 402 |  |
| 74 | remove saved rate | 4387 |  | 6/15 | 32 | 411 |  |
| 75 | leave removed product | 30 |  | 8/11 | 65 | 405 |  |
| 76 | follow browse rates recovery | 34 |  | 59/100 | 77 | 434 |  |
| 77 | start compare from rates | 30 | -26 | 14/25 | 53 | 456 | boot js-start 1406400, layout-mounted 1407004, hydrated 1407469, cache-read 1408568, core-ready 1409110, splash-hide 1409152, manifest 1410840, resolved 1411547, post-refresh-wait 1411686, details-cache-read 1449004, suitability-built 1449005, rows-prepared 1463861, search-index-idle 1463862, detail-filters-idle 1463862, leading-requested 1463862, last-intent 1463862, last-pricing 1464484, leading-scoped 1466254, leading-page 1466254, pricing-ready 1471579, last-rows 1471579, rates-ready 1472195, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 138, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6630, filter-runs 2, filter-rows 37601, filter-yields 14, filter-ms 306, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 41 |
| 78 | enter selection mode | 35 | -5 | 6/14 | 61 | 462 |  |
| 79 | select first comparison rate | 37 | -14 | 8/13 | 48 | 492 |  |
| 80 | select second comparison rate | 4388 | +4342 | 10/16 | 48 | 481 |  |
| 81 | open two-rate comparison | 35 | -13 | 19/32 | 109 | 494 |  |
| 82 | return from two-rate comparison | 38 | -8 | 20/31 | 81 | 491 |  |
| 83 | open savings profile | 13 | -44 | 11/23 | 65 | 494 |  |
| 84 | open savings features | 37 | -8 | 18/23 | 150 | 486 |  |
| 85 | require Card access | 40 | -55 | 12/15 | 85 | 493 |  |
| 86 | require PayID | 8790 | +8743 | 13/16 | 77 | 548 |  |
| 87 | require Unlimited transactions | 36 |  | 13/15 | 81 | 530 |  |
| 88 | require Bill payment | 8865 |  | 11/15 | 73 | 530 |  |
| 89 | save four savings features | 32 |  | 11/15 | 105 | 524 |  |
| 90 | open savings rate kinds | 10867 |  | 21/25 | 150 | 546 |  |
| 91 | choose ongoing savings | 36 |  | 21/23 | 81 | 537 |  |
| 92 | reconcile saved savings matches | 4469 |  | 39/66 | 73 | 548 |  |
| 93 | narrow saved accounts to an empty search | 55 |  | 81/89 | 150 | 558 |  |
| 94 | reset empty savings view | 46 |  | 24/38 | 85 | 570 |  |
| 95 | open a priced matching account | 36 |  | 20/33 | 69 | 552 | 2 errors |
| 96 | restore audit profile | 12 | -38 | 12/24 | 65 | 549 |  |
| 97 | clear audit requirements | 43 | +27 | 26/58 | 77 | 550 |  |
| 98 | leave savings profile | 8787 |  | 14/25 | 61 | 568 |  |
| 99 | restore home loans rates | 18 |  | 71/110 | 81 | 581 |  |
| 100 | cold start | 3417 | -6418 | 20/31 | 93 | 246 | 1 errors; start 3227ms |
| 101 | /browse | 21 | -2345 | 20/29 | 150 | 387 | boot js-start 1631352, layout-mounted 1631532, hydrated 1631532, cache-read 1632563, core-ready 1633103, splash-hide 1633148, manifest 1634421, resolved 1634728, post-refresh-wait 1634800, rows-prepared 1642798, search-index-idle 1642798, detail-filters-idle 1642798, leading-requested 1642798, last-intent 1642798, last-pricing 1642979, leading-scoped 1643675, leading-page 1643675, pricing-ready 1644196, last-rows 1644196, rates-ready 1644464, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 22, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 998, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 145, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 42 |
| 102 | /watchlist | 12 | -42 | 2/4 | 34 | 375 |  |
| 103 | /market | 4320 | +4278 | 12/20 | 48 | 445 |  |
| 104 | /tools | 100 | +41 | 16/31 | 250 | 230 | 1 errors |
| 105 | /trends | 11 | -6276 | 17/31 | 101 | 229 |  |
| 106 | /search | 15 | -30 | 33/42 | 150 | 394 | boot js-start 1675281, layout-mounted 1675413, hydrated 1675526, cache-read 1676484, core-ready 1677020, rows-prepared 1677147, search-index-idle 1677147, detail-filters-idle 1677147, last-intent 1677147, splash-hide 1677153, manifest 1678729, resolved 1679107, post-refresh-wait 1679602, leading-requested 1696811, last-pricing 1696964, leading-scoped 1698049, leading-page 1698049, pricing-ready 1698573, last-rows 1698573, rates-ready 1699025, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 875, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 128, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 71 |
| 107 | /banks | 12 | -27 | 24/34 | 109 | 404 |  |
| 108 | /bank-behaviour | 11 |  | 20/33 | 89 | 474 |  |
| 109 | /bank-rates | 2198 | +2153 | 16/33 | 61 | 474 |  |
| 110 | /categories | 15 | -50 | 31/54 | 73 | 508 |  |
| 111 | /catalogue | 11 | -47 | 28/47 | 85 | 498 |  |
| 112 | /compare | 11 | -54 | 11/16 | 105 | 491 |  |
| 113 | /matches | 12 | -48 | 30/51 | 69 | 500 |  |
| 114 | /calculator | 32 | -29 | 17/23 | 150 | 261 | 1 errors |
| 115 | /projections | 3123 | +3073 | 9/12 | 300 | 234 | 1 errors |
| 116 | /profile | 12 | -34 | 9/23 | 57 | 209 |  |
| 117 | /research | 14 | -33 | 15/32 | 57 | 313 |  |
| 118 | /rba | 11 | -64 | 13/23 | 85 | 338 |  |
| 119 | /rba-response | 13 | -39 | 19/32 | 69 | 336 |  |
| 120 | /settings | 12 | -45 | 14/27 | 81 | 345 |  |
| 121 | /about | 11 | -32 | 10/26 | 48 | 343 |  |
| 122 | /terms | 14 | -39 | 15/33 | 65 | 369 |  |
| 123 | /privacy | 12 | -36 | 2/2 | 16 | 366 |  |
| 124 | /third-party-notices | 14 | -31 | 15/24 | 57 | 384 |  |
| 125 | /node | 23 | -19 | 27/46 | 121 | 403 | boot js-start 1786986, layout-mounted 1787141, hydrated 1787165, cache-read 1788257, core-ready 1788819, splash-hide 1788869, manifest 1790069, resolved 1790170, post-refresh-wait 1790331, rows-prepared 1882875, search-index-idle 1882875, detail-filters-idle 1882875, leading-requested 1882875, last-intent 1882875, pricing-ready 1883471, last-catalogue 1883471, details-cache-read 1886454, suitability-built 1886454, rates-ready 1886525, pricing-starts 1 |
| 126 | /passthrough | 4339 | +4286 | 29/41 | 77 | 411 |  |
| 127 | /calculation-receipt | 13 | -37 | 13/26 | 57 | 408 |  |
| 128 | /rate-receipt | 13 | -31 | 7/12 | 48 | 426 |  |
| 129 | warm resume | 398 | -734 | 5/6 | 133 | 424 |  |
| 130 | cold relaunch | 3936 | -998 | 26/38 | 200 | 219 | 1 errors; start 3454ms |
| 131 | about | 12 | -43 | 14/23 | 150 | 209 |  |
| 132 | audit screen | 42 | +1 | 111/218 | 61 | 309 |  |
| 133 | audit 0 min | 0 | 0 | 24/32 | 69 | 538 | 19 errors |
| 134 | audit 1 min | 0 | 0 | 619/744 | 101 | 613 | 80 errors |
| 135 | audit 3 min | 0 |  | 744/888 | 101 | 768 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 807/986 | 101 | 901 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 337/420 | 93 | 977 | 80 errors |
| 138 | audit 7 min | 0 | 0 | 812/993 | 105 | 973 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 343/389 | 105 | 974 | 80 errors |
| 140 | audit 10 min | 0 |  | 802/960 | 101 | 1026 | 80 errors |
| 141 | audit 11 min | 0 | 0 | 329/414 | 93 | 1089 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 753/913 | 105 | 1064 | 80 errors |
| 143 | audit 14 min | 0 | 0 | 157/197 | 77 | 1087 | 80 errors |
| 144 | audit 15 min | 0 |  | 171/222 | 48 | 1023 |  |
| 145 | audit finished | 0 | 0 | 115/224 | 65 | 1188 |  |
| 146 | audit result 1 | 0 | 0 |  |  | 1173 |  |
| 147 | audit result 2 | 0 | 0 |  |  | 1174 |  |
| 148 | audit result 3 | 0 | 0 |  |  | 1175 |  |
| 149 | audit result 4 | 0 | 0 |  |  | 1167 |  |
| 150 | audit result 5 | 0 | 0 |  |  | 1167 |  |
| 151 | audit result 6 | 0 | 0 |  |  | 1171 |  |
| 152 | audit result 7 | 0 | 0 |  |  | 1169 |  |
| 153 | audit result 8 | 0 | 0 |  |  | 1173 |  |
| 154 | audit result 9 | 0 | 0 |  |  | 1171 |  |
| 155 | audit result 10 | 0 | 0 |  |  | 1174 |  |
| 156 | audit result 11 | 0 | 0 |  |  | 1172 |  |
| 157 | audit result 12 | 0 | 0 |  |  | 1172 |  |
| 158 | about for debug log | 14 | -5128 | 21/36 | 53 | 1024 |  |
| 159 | debug log screen | 16 | -10 | 96/232 | 48 | 1040 |  |
| 160 | debug log uploaded | 0 | 0 | 26/30 | 109 | 1163 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20745): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8776 for commandId: blur
```

## Errors

### 1 open app
```
12-12 04:01:53.865 E/australianrates(16369): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 04:07:37.260 E/australianrates(20745): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 04:09:03.794 E/FrameTracker(20745): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	... 19 more
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at B3.h.doFrame(SourceFile:1)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.os.Looper.loop(Looper.java:294)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 04:09:13.142 E/unknown:MountItemDispatcher(20745): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 04:09:57.171 E/australianrates(22864): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 04:13:00.024 E/FrameTracker(22864): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 04:13:04.398 E/FrameTracker(22864): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-12 04:13:42.372 E/australianrates(25992): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-12 04:14:26.495 E/australianrates(26589): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-12 04:16:03.663 E/australianrates(27857): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-12 04:16:18.297 E/australianrates(28095): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-12 04:18:47.080 E/australianrates(30088): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 0 min
```
12-12 04:19:51.940 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6725.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":324.6,"liveStage:revision:verified:ms":77.2,"liveStage:Core asset:downloaded:ms":295.9,"liveStage:Core asset:hash-verified:ms":7.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":247.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":159.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":468.3,"liveStage:Details asset:downloaded:ms":663.8,"liveStage:Details asset:hash-verified:ms":18.7,"liveStage:Details asset:native-inflated-and-t…
12-12 04:19:51.942 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:19:51.942 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:19:51.942 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:19:51.942 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:19:51.942 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:19:51.942 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:19:51.942 E/unknown:ReactNative(30088): _next@1:596471
```

### 134 audit 1 min
```
12-12 04:19:59.662 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"journey-rates-cold","label":"Rates (cold)","kind":"journey","status":"fail","durationMs":5806.7,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3560.7,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":3560.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":3030.4352510001045,"backgroundSettleMs":1946.8,"destinationReadinessMs":3030.4,"backgroundTasks":"Product details, Search index availability","backMs":125.2,"firstBackMs":67.4,"firstBackDestination":"/market","originReadi…
12-12 04:19:59.664 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:19:59.664 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:19:59.664 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:19:59.664 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:19:59.664 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:19:59.664 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:19:59.664 E/unknown:ReactNative(30088): _next@1:596471
```

### 135 audit 3 min
```
12-12 04:20:56.258 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":2865.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2090,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2090,"firstReadyFrameObserved":true,"firstReadyFrameMs":2011.4444679999724,"backgroundSettleMs":495.7,"destinationReadinessMs":2011.4,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":35.1,"firstBackMs":35.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.7,"backDestination":"/performanc…
12-12 04:20:56.260 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:20:56.260 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:20:56.260 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:20:56.260 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:20:56.260 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:20:56.260 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:20:56.260 E/unknown:ReactNative(30088): _next@1:596471
```

### 136 audit 4 min
```
12-12 04:22:37.418 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":3048.4,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":184.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2199,"forwardWorkMs":2199,"navigationCommitMs":0.1,"firstReadyFrameMs":2198.9,"firstReadyFrameObserved":true,"readinessMs":2198.9,"backgroundSettle…
12-12 04:22:37.419 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:22:37.419 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:22:37.419 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:22:37.419 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:22:37.419 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:22:37.419 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:22:37.419 E/unknown:ReactNative(30088): _next@1:596471
```

### 137 audit 5 min
```
12-12 04:24:02.706 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1270.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,…
12-12 04:24:02.708 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:24:02.708 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:24:02.708 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:24:02.708 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:24:02.708 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:24:02.708 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:24:02.708 E/unknown:ReactNative(30088): _next@1:596471
```

### 138 audit 7 min
```
12-12 04:24:54.985 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1366.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-11:2912…
12-12 04:24:54.986 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:24:54.986 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:24:54.986 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:24:54.986 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:24:54.986 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:24:54.986 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:24:54.986 E/unknown:ReactNative(30088): _next@1:596471
```

### 139 audit 8 min
```
12-12 04:27:02.919 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-first-pass.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (first-pass)","kind":"journey","status":"fail","durationMs":8090.3,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"…
12-12 04:27:02.920 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:27:02.920 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:27:02.920 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:27:02.920 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:27:02.920 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:27:02.920 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:27:02.920 E/unknown:ReactNative(30088): _next@1:596471
```

### 140 audit 10 min
```
12-12 04:28:00.742 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":8236,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":42,"actionRevisionAfter":43,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-21","actionMs":88.6,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQui…
12-12 04:28:00.743 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:28:00.743 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:28:00.743 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:28:00.743 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:28:00.743 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:28:00.743 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:28:00.743 E/unknown:ReactNative(30088): _next@1:596471
```

### 141 audit 11 min
```
12-12 04:29:37.702 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1383.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevi…
12-12 04:29:37.703 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:29:37.703 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:29:37.703 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:29:37.703 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:29:37.703 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:29:37.703 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:29:37.703 E/unknown:ReactNative(30088): _next@1:596471
```

### 142 audit 12 min
```
12-12 04:30:29.435 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1346.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedPath":"/product/Bendigo%20Bank%7Cd85e9c1b-fa75-4493-ae9c-05038cda8b70%7CTERM_DEPOSITS%7CFixed%20Rate%20Farm%20Management%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…:3:…
12-12 04:30:29.436 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:30:29.436 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:30:29.436 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:30:29.436 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:30:29.436 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:30:29.436 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:30:29.436 E/unknown:ReactNative(30088): _next@1:596471
```

### 143 audit 14 min
```
12-12 04:32:34.276 E/ReactNativeJS(30088): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjwoo9v-476125b178379494","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":8074.3,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFai…
12-12 04:32:34.277 E/unknown:ReactNative(30088): ?anon_0_@1:3832596
12-12 04:32:34.277 E/unknown:ReactNative(30088): ?anon_0_@1:3838401
12-12 04:32:34.277 E/unknown:ReactNative(30088): SyntheticError@1:164560
12-12 04:32:34.277 E/unknown:ReactNative(30088): Wrapper@1:165075
12-12 04:32:34.277 E/unknown:ReactNative(30088): _callSuper@1:149948
12-12 04:32:34.277 E/unknown:ReactNative(30088): _construct@1:165423
12-12 04:32:34.277 E/unknown:ReactNative(30088): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 138 | 10 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 334, bank response unavailable 12
CDR values within rate type and published term: value present 5075, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

