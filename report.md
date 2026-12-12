# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 7 friction, 8 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 6.4 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 2.4 s to 8.2 s
- Slower: "open term deposits" content 2.7 s to 4.7 s
- Slower: "open unsaved rate" content 0.0 s to 2.4 s
- Slower: "select second comparison rate" content 2.5 s to 4.2 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.2 s
- Slower: "require PayID" content 0.0 s to 9.8 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.2 s
- Slower: "clear audit requirements" content 0.0 s to 2.1 s

**Initial Rates readiness:** 26.9 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 5.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 160 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 21
Baseline 1.0.511
**Audit live: outcome failed | 963 s | audit log 883957 bytes (audit-log.txt) https://paste.c-net.org/e0f30a34-6183-6efb-f948-0cfa7a9cdaef | debug log 5857282 bytes read from host https://paste.c-net.org/8a2eaf34-b7e9-1ac8-ea5e-a38c288633ab**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12959 | -41733 | 108/239 | 65 | 369 | 1 errors; start 2334ms |
| 2 | open Rates from Market | 32 |  | 48/102 | 69 | 378 |  |
| 3 | open product | 35 | -20 | 14/28 | 97 | 393 | boot js-start 899113, layout-mounted 899446, cache-read 899772, hydrated 900089, splash-hide 900089, manifest 901480, resolved 901757, core-fetched 905602, core-saved 906057, details-start 906258, details-fetched 909003, suitability-built 909879, post-refresh-wait 910722, rows-prepared 919079, search-index-idle 919079, detail-filters-idle 919079, leading-requested 919079, last-intent 919079, last-pricing 919463, leading-scoped 921587, leading-page 921587, pricing-ready 925680, last-rows 925680, rates-ready 925993, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 133, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5805, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 115, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 4 | scroll product | 716 | -8 | 29/76 | 57 | 448 |  |
| 5 | scroll open fees and features | 705 |  | 21/65 | 57 | 423 |  |
| 6 | scroll open eligibility and constraints | 729 |  | 21/64 | 57 | 411 |  |
| 7 | scroll product sources | 729 | -96 | 44/106 | 65 | 501 |  |
| 8 | scroll past attributes to history | 728 |  | 31/79 | 61 | 500 |  |
| 9 | back to rates | 30 | -28 | 14/23 | 61 | 518 |  |
| 10 | scroll rates 1 | 708 | -141 | 29/60 | 57 | 549 |  |
| 11 | scroll rates 2 | 734 | -66 | 23/50 | 65 | 539 |  |
| 12 | scroll rates back | 695 | -4 |  |  | 537 |  |
| 13 | restore rates list after scrolls | 11 |  | 12/26 | 40 | 558 |  |
| 14 | open lenders | 33 | -8 | 22/26 | 200 | 551 |  |
| 15 | scroll lenders | 804 | -79 | 23/26 | 113 | 557 |  |
| 16 | back from lenders | 28 | -14 | 6/8 | 93 | 556 |  |
| 17 | switch to savings and see a priced account | 37 | -14 | 29/55 | 69 | 573 |  |
| 18 | open savings published catalogue from rates | 32 |  | 22/35 | 81 | 567 |  |
| 19 | back from savings catalogue | 28 |  | 18/35 | 73 | 584 |  |
| 20 | switch to term deposits and see a priced offer | 35 | -13 | 43/88 | 65 | 618 |  |
| 21 | open td published catalogue from rates | 30 |  | 22/41 | 65 | 599 |  |
| 22 | back from td catalogue | 30 |  | 19/36 | 77 | 616 |  |
| 23 | switch to home loans | 31 | -24 | 5/15 | 46 | 643 |  |
| 24 | open filters | 29 | -57 | 23/29 | 117 | 644 |  |
| 25 | close filters | 27 | -44 | 7/10 | 73 | 646 |  |
| 26 | open market from rates changes | 32 |  | 12/31 | 48 | 643 |  |
| 27 | return to rates after changes | 30 |  | 17/39 | 57 | 678 |  |
| 28 | open market | 38 | -6 | 11/31 | 42 | 678 |  |
| 29 | open bank behaviour | 34 |  | 16/36 | 81 | 674 |  |
| 30 | compare responses to cuts | 28 |  | 7/14 | 48 | 670 |  |
| 31 | return from bank behaviour | 30 |  | 19/34 | 69 | 692 |  |
| 32 | open bank response fact sheet | 34 |  | 27/60 | 69 | 679 |  |
| 33 | verify and dismiss native bank response share | 11 |  | 8/11 | 150 | 671 |  |
| 34 | return from bank response fact sheet | 32 |  | 11/24 | 65 | 696 |  |
| 35 | open rba | 2483 | -166 | 47/88 | 57 | 679 |  |
| 36 | scroll rba | 736 | -74 | 22/62 | 53 | 681 |  |
| 37 | back from rba | 35 | -17 | 9/20 | 53 | 708 |  |
| 38 | collapse market movers before sharing | 101 |  | 7/15 | 46 | 704 |  |
| 39 | collapse customer benefit before sharing | 28 |  | 6/16 | 34 | 700 |  |
| 40 | verify and dismiss native Market changes share | 11 |  | 24/63 | 53 | 681 |  |
| 41 | scroll market | 730 | -27 | 21/47 | 65 | 682 |  |
| 42 | open saved | 32 | -22 | 10/20 | 61 | 686 |  |
| 43 | return to rates | 28 | -22 | 16/35 | 61 | 724 |  |
| 44 | verify Income Plus rate history | 33 | -29 | 108/233 | 65 | 259 | 1 errors |
| 45 | start category switch | 13 | -39 | 51/101 | 73 | 310 |  |
| 46 | open term deposits | 44 | -1 | 54/109 | 69 | 382 | boot js-start 1224180, layout-mounted 1224628, hydrated 1225899, cache-read 1226444, core-ready 1226935, splash-hide 1227112, manifest 1228094, resolved 1229145, details-cache-read 1233896, suitability-built 1233897, post-refresh-wait 1234186, rows-prepared 1237417, search-index-idle 1237417, detail-filters-idle 1237417, leading-requested 1237417, last-intent 1237417, last-pricing 1237725, leading-scoped 1240175, leading-page 1240175, pricing-ready 1244485, last-rows 1244485, rates-ready 1244916, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 134, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6292, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 204, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 39 |
| 47 | verify term deposit rates | 785 | +63 | 27/59 | 57 | 398 |  |
| 48 | inspect term deposit quote | 40 | -15 | 35/72 | 65 | 420 |  |
| 49 | return from term deposit quote | 46 | -4 | 12/25 | 61 | 414 |  |
| 50 | restore home loans | 42 | -1 | 16/28 | 65 | 455 |  |
| 51 | start search from rates | 14 | -34 | 13/23 | 48 | 478 |  |
| 52 | open savings search | 35 | -17 | 36/73 | 65 | 463 |  |
| 53 | inspect savings quote | 42 | -39 | 17/46 | 61 | 468 |  |
| 54 | return from savings quote | 36 | -9 | 11/25 | 65 | 463 |  |
| 55 | search Macquarie | 68 | -3528 | 53/67 | 129 | 480 |  |
| 56 | verify Macquarie result | 13 | -3 | 12/15 | 16 | 473 | 1 errors |
| 57 | clear query and restore results | 30 | -14 | 18/32 | 57 | 488 |  |
| 58 | return from savings search | 37 | -9 | 13/21 | 46 | 492 |  |
| 59 | start filter rollback | 11 | -36 | 14/30 | 46 | 510 | 29 errors |
| 60 | open mortgage filter draft | 40 | +2 | 19/28 | 200 | 503 |  |
| 61 | select fixed in draft | 32 | -9 | 11/12 | 150 | 500 |  |
| 62 | discard unsaved filter draft | 31 | -12 | 8/9 | 150 | 502 |  |
| 63 | verify fixed was not applied | 29 | -16 | 23/28 | 125 | 508 |  |
| 64 | close verified filter draft | 28 | -12 | 6/9 | 93 | 508 |  |
| 65 | start save from rates | 10 | -41 | 1/1 | 15 | 506 |  |
| 66 | open unsaved rate | 33 | -6 | 13/31 | 61 | 526 |  |
| 67 | save a rate | 31 |  | 21/23 | 150 | 521 |  |
| 68 | keep alerts off | 26 |  | 5/5 | 150 | 520 |  |
| 69 | leave saved product | 34 |  | 12/24 | 57 | 527 |  |
| 70 | restart with a saved rate | 4418 |  | 31/79 | 69 | 249 | 1 errors; start 4234ms |
| 71 | verify saved rate after restart | 29 |  | 10/34 | 121 | 209 |  |
| 72 | dismiss update before saved product | 13 |  |  |  | 318 |  |
| 73 | open product from saved rates | 33 |  | 90/209 | 61 | 330 |  |
| 74 | remove saved rate | 4430 |  | 4/16 | 30 | 420 |  |
| 75 | leave removed product | 29 |  | 6/11 | 69 | 416 |  |
| 76 | follow browse rates recovery | 59 |  | 54/116 | 69 | 430 |  |
| 77 | start compare from rates | 13 | -43 | 12/23 | 48 | 450 | boot js-start 1361529, layout-mounted 1361863, hydrated 1362156, cache-read 1363573, core-ready 1364043, splash-hide 1364084, manifest 1365406, resolved 1365993, post-refresh-wait 1366258, details-cache-read 1401486, suitability-built 1401487, rows-prepared 1417089, search-index-idle 1417089, detail-filters-idle 1417089, leading-requested 1417089, last-intent 1417089, last-pricing 1417890, leading-scoped 1419501, leading-page 1419501, pricing-ready 1424022, last-rows 1424022, rates-ready 1424354, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 133, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5703, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 115, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 40 |
| 78 | enter selection mode | 33 | -7 | 8/19 | 48 | 504 |  |
| 79 | select first comparison rate | 25 | -26 | 8/17 | 46 | 489 |  |
| 80 | select second comparison rate | 2180 | +2134 | 7/16 | 36 | 485 |  |
| 81 | open two-rate comparison | 26 | -22 | 16/34 | 105 | 497 |  |
| 82 | return from two-rate comparison | 40 | -6 | 15/37 | 65 | 495 |  |
| 83 | open savings profile | 10 | -47 | 10/29 | 46 | 495 |  |
| 84 | open savings features | 60 | +15 | 22/28 | 200 | 489 |  |
| 85 | require Card access | 27 | -68 | 12/17 | 65 | 497 |  |
| 86 | require PayID | 6452 | +6405 | 12/17 | 77 | 543 |  |
| 87 | require Unlimited transactions | 39 |  | 10/16 | 69 | 522 |  |
| 88 | require Bill payment | 8566 |  | 11/14 | 61 | 516 |  |
| 89 | save four savings features | 31 |  | 9/14 | 101 | 523 |  |
| 90 | open savings rate kinds | 8585 |  | 22/26 | 133 | 550 |  |
| 91 | choose ongoing savings | 37 |  | 17/24 | 65 | 548 |  |
| 92 | reconcile saved savings matches | 2142 |  | 14/38 | 65 | 556 |  |
| 93 | narrow saved accounts to an empty search | 85 |  | 84/120 | 117 | 563 |  |
| 94 | reset empty savings view | 27 |  | 17/33 | 65 | 548 |  |
| 95 | open a priced matching account | 27 |  | 16/40 | 57 | 550 | 2 errors |
| 96 | restore audit profile | 11 | -39 | 9/27 | 53 | 546 |  |
| 97 | clear audit requirements | 33 | +17 | 22/65 | 53 | 548 |  |
| 98 | leave savings profile | 8551 |  | 11/28 | 61 | 561 |  |
| 99 | restore home loans rates | 14 |  | 44/85 | 65 | 576 |  |
| 100 | cold start | 3089 | -6746 | 13/28 | 250 | 228 | 1 errors; start 2907ms |
| 101 | /browse | 12 | -2354 | 16/28 | 150 | 363 | boot js-start 1570716, layout-mounted 1570865, hydrated 1570865, cache-read 1571695, core-ready 1572137, splash-hide 1572175, manifest 1572851, resolved 1573344, post-refresh-wait 1573403, rows-prepared 1581155, search-index-idle 1581155, detail-filters-idle 1581155, leading-requested 1581155, last-intent 1581155, last-pricing 1581299, leading-scoped 1581864, leading-page 1581864, pricing-ready 1582278, last-rows 1582278, rates-ready 1582500, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 858, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 112, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 39 |
| 102 | /watchlist | 10 | -44 | 2/3 | 18 | 407 |  |
| 103 | /market | 4296 | +4254 | 8/21 | 44 | 423 |  |
| 104 | /tools | 129 | +70 | 14/29 | 300 | 274 | 1 errors |
| 105 | /trends | 10 | -6277 | 14/34 | 101 | 214 |  |
| 106 | /search | 14 | -31 | 29/43 | 125 | 359 | boot js-start 1610240, layout-mounted 1610378, hydrated 1610378, cache-read 1611275, core-ready 1611721, rows-prepared 1611838, search-index-idle 1611838, detail-filters-idle 1611838, last-intent 1611838, splash-hide 1611846, manifest 1613291, resolved 1613607, post-refresh-wait 1614092, leading-requested 1630931, last-pricing 1631025, leading-scoped 1631987, leading-page 1631987, pricing-ready 1632505, last-rows 1632505, rates-ready 1632787, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1010, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 130, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 40 |
| 107 | /banks | 14 | -25 | 22/35 | 101 | 426 |  |
| 108 | /bank-behaviour | 10 |  | 18/36 | 73 | 485 |  |
| 109 | /bank-rates | 14 | -31 | 11/28 | 73 | 483 |  |
| 110 | /categories | 14 | -51 | 27/47 | 73 | 497 |  |
| 111 | /catalogue | 11 | -47 | 23/44 | 81 | 500 |  |
| 112 | /compare | 10 | -55 | 13/19 | 85 | 494 |  |
| 113 | /matches | 10 | -50 | 20/45 | 73 | 498 |  |
| 114 | /calculator | 40 | -21 | 16/29 | 89 | 275 | 1 errors |
| 115 | /projections | 2857 | +2807 | 10/13 | 500 | 248 | 1 errors |
| 116 | /profile | 11 | -35 | 8/25 | 85 | 207 |  |
| 117 | /research | 14 | -33 | 14/32 | 53 | 314 |  |
| 118 | /rba | 12 | -63 | 10/25 | 65 | 332 |  |
| 119 | /rba-response | 13 | -39 | 16/32 | 65 | 337 |  |
| 120 | /settings | 10 | -47 | 11/27 | 65 | 336 |  |
| 121 | /about | 10 | -33 | 9/28 | 48 | 339 |  |
| 122 | /terms | 11 | -42 | 8/27 | 48 | 348 |  |
| 123 | /privacy | 10 | -38 |  |  | 346 |  |
| 124 | /third-party-notices | 10 | -35 | 9/28 | 48 | 341 |  |
| 125 | /node | 30 | -12 | 23/41 | 133 | 379 | boot js-start 1716077, layout-mounted 1716213, hydrated 1716380, cache-read 1717201, core-ready 1717661, splash-hide 1717710, manifest 1718701, resolved 1718792, post-refresh-wait 1718922, rows-prepared 1808700, search-index-idle 1808700, detail-filters-idle 1808700, leading-requested 1808700, last-intent 1808700, pricing-ready 1808897, last-catalogue 1808897, details-cache-read 1811120, suitability-built 1811120, rates-ready 1811183, pricing-starts 1 |
| 126 | /passthrough | 4321 | +4268 | 22/43 | 65 | 378 |  |
| 127 | /calculation-receipt | 10 | -40 | 8/29 | 48 | 384 |  |
| 128 | /rate-receipt | 10 | -34 | 4/10 | 44 | 388 |  |
| 129 | warm resume | 550 | -582 | 4/5 | 65 | 396 |  |
| 130 | cold relaunch | 2979 | -1955 | 15/28 | 200 | 207 | 1 errors; start 2677ms |
| 131 | about | 11 | -44 | 7/24 | 48 | 204 |  |
| 132 | audit screen | 30 | -11 | 76/252 | 48 | 312 |  |
| 133 | audit 0 min | 0 | 0 | 91/134 | 97 | 501 | 38 errors |
| 134 | audit 2 min | 0 | 0 | 1190/1578 | 85 | 762 | 80 errors |
| 135 | audit 4 min | 0 | 0 | 751/1002 | 89 | 895 | 80 errors |
| 136 | audit 5 min | 0 | 0 | 395/521 | 81 | 901 | 80 errors |
| 137 | audit 6 min | 0 |  | 715/941 | 89 | 951 | 80 errors |
| 138 | audit 8 min | 0 | 0 | 369/438 | 85 | 923 | 80 errors |
| 139 | audit 9 min | 0 | 0 | 740/966 | 89 | 1012 | 80 errors |
| 140 | audit 10 min | 0 |  | 350/449 | 81 | 1092 | 80 errors |
| 141 | audit 12 min | 0 | 0 | 803/1041 | 93 | 1013 | 80 errors |
| 142 | audit 13 min | 0 | 0 | 210/278 | 65 | 1030 | 80 errors |
| 143 | audit 15 min | 0 |  | 115/165 | 36 | 1053 |  |
| 144 | audit 16 min | 0 | 0 | 145/534 | 46 | 1162 |  |
| 145 | audit finished | 0 | 0 | 18/76 | 53 | 1156 |  |
| 146 | audit result 1 | 0 | 0 |  |  | 1150 |  |
| 147 | audit result 2 | 0 | 0 |  |  | 1153 |  |
| 148 | audit result 3 | 0 | 0 |  |  | 1153 |  |
| 149 | audit result 4 | 0 | 0 |  |  | 1151 |  |
| 150 | audit result 5 | 0 | 0 |  |  | 1154 |  |
| 151 | audit result 6 | 0 | 0 |  |  | 1152 |  |
| 152 | audit result 7 | 0 | 0 |  |  | 1155 |  |
| 153 | audit result 8 | 0 | 0 |  |  | 1152 |  |
| 154 | audit result 9 | 0 | 0 |  |  | 1156 |  |
| 155 | audit result 10 | 0 | 0 |  |  | 1154 |  |
| 156 | audit result 11 | 0 | 0 |  |  | 1154 |  |
| 157 | audit result 12 | 0 | 0 |  |  | 1155 |  |
| 158 | about for debug log | 13 | -5129 | 11/34 | 48 | 1006 |  |
| 159 | debug log screen | 12 | -14 | 54/260 | 34 | 1013 |  |
| 160 | debug log uploaded | 0 | 0 | 23/31 | 65 | 1053 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20565): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 04:33:25.950 E/australianrates(16261): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 04:38:50.757 E/australianrates(20565): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 04:40:14.477 E/FrameTracker(20565): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	... 19 more
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at B3.h.doFrame(SourceFile:1)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.os.Looper.loop(Looper.java:294)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 04:40:25.336 E/unknown:MountItemDispatcher(20565): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 04:41:08.045 E/australianrates(22698): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 04:43:59.183 E/FrameTracker(22698): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 04:44:03.119 E/FrameTracker(22698): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-12 04:44:37.803 E/australianrates(25691): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-12 04:45:17.558 E/australianrates(26364): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-12 04:46:49.474 E/australianrates(27607): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-12 04:47:03.388 E/australianrates(27845): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-12 04:49:22.579 E/australianrates(29808): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 0 min
```
12-12 04:50:23.021 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5840.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":291.5,"liveStage:revision:verified:ms":50.3,"liveStage:Core asset:downloaded:ms":306.9,"liveStage:Core asset:hash-verified:ms":9.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":278.3,"liveStage:Core asset:inflated:ms":0.9,"liveStage:Core asset:text-decoded:ms":1.2,"liveStage:Core asset:decoded:ms":132.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":392.5,"liveStage:Details asset:downloaded:ms":737.2,"liveStage:Details asset:hash-verified:ms":20,"liveStage:Details asset:native-inflated-and…
12-12 04:50:23.023 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:50:23.023 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:50:23.023 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:50:23.023 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:50:23.023 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:50:23.023 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:50:23.023 E/unknown:ReactNative(29808): _next@1:596471
```

### 134 audit 2 min
```
12-12 04:50:39.529 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"journey-rates-mortgage-cold","label":"Rates: Home loans (cold)","kind":"journey","status":"fail","durationMs":2791.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":838.7,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":838.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":294.5974469999783,"backgroundSettleMs":1640.7,"destinationReadinessMs":294.6,"backgroundTasks":"Product details, Search index availability","backMs":149.5,"firstBackMs":83.8,"firstB…
12-12 04:50:39.534 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:50:39.534 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:50:39.534 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:50:39.534 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:50:39.534 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:50:39.534 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:50:39.534 E/unknown:ReactNative(29808): _next@1:596471
```

### 135 audit 4 min
```
12-12 04:52:52.089 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-first-pass.route.market.market.open","label":"route.market: market.open (first-pass)","kind":"journey","status":"fail","durationMs":2882,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":177.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2033.6,"forwardWorkMs":2033.6,"navigationCommitMs":0.1,"firstReadyFrameMs":2033.5,"firstReadyFrameObserved":true,"readinessMs":2033.5,"backgroundSett…
12-12 04:52:52.090 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:52:52.090 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:52:52.090 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:52:52.090 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:52:52.090 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:52:52.090 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:52:52.090 E/unknown:ReactNative(29808): _next@1:596471
```

### 136 audit 5 min
```
12-12 04:54:14.873 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1302,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/bankWAW%7CWAW_Christmas_Saver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWAW%20Christmas%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderR…
12-12 04:54:14.875 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:54:14.875 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:54:14.875 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:54:14.875 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:54:14.875 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:54:14.875 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:54:14.875 E/unknown:ReactNative(29808): _next@1:596471
```

### 137 audit 6 min
```
12-12 04:55:15.322 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":10017.4,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionMs":0.1,"preActionWaitMs":215.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":…
12-12 04:55:15.323 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:55:15.323 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:55:15.323 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:55:15.323 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:55:15.323 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:55:15.323 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:55:15.323 E/unknown:ReactNative(29808): _next@1:596471
```

### 138 audit 8 min
```
12-12 04:57:08.538 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-first-pass.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (first-pass)","kind":"journey","status":"fail","durationMs":8056.7,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"…
12-12 04:57:08.539 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:57:08.539 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:57:08.539 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:57:08.539 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:57:08.539 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:57:08.539 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:57:08.539 E/unknown:ReactNative(29808): _next@1:596471
```

### 139 audit 9 min
```
12-12 04:58:10.171 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":1833.2,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-12 04:58:10.173 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:58:10.173 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:58:10.173 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:58:10.173 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:58:10.173 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:58:10.173 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:58:10.173 E/unknown:ReactNative(29808): _next@1:596471
```

### 140 audit 10 min
```
12-12 04:59:31.456 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1250.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/bankWAW%7CWAW_Christmas_Saver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWAW%20Christmas%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionB…
12-12 04:59:31.463 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 04:59:31.463 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 04:59:31.463 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 04:59:31.463 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 04:59:31.463 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 04:59:31.463 E/unknown:ReactNative(29808): _construct@1:165423
12-12 04:59:31.463 E/unknown:ReactNative(29808): _next@1:596471
```

### 141 audit 12 min
```
12-12 05:00:17.974 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":13620.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":202.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":6844.5,"forwardWorkMs":6844.5,"navigationCommitMs":0,"firstReadyFrameMs":6844.5,"firstReadyFrameObserved":true,"readinessMs":6844.5,"backgroundSettleMs":6573.2,"readin…
12-12 05:00:17.975 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 05:00:17.975 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 05:00:17.975 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 05:00:17.975 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 05:00:17.975 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 05:00:17.975 E/unknown:ReactNative(29808): _construct@1:165423
12-12 05:00:17.975 E/unknown:ReactNative(29808): _next@1:596471
```

### 142 audit 13 min
```
12-12 05:02:27.039 E/ReactNativeJS(29808): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxjxry5l-6c92086dbff78374","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":8163.2,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFai…
12-12 05:02:27.040 E/unknown:ReactNative(29808): ?anon_0_@1:3832640
12-12 05:02:27.040 E/unknown:ReactNative(29808): ?anon_0_@1:3838445
12-12 05:02:27.040 E/unknown:ReactNative(29808): SyntheticError@1:164560
12-12 05:02:27.040 E/unknown:ReactNative(29808): Wrapper@1:165075
12-12 05:02:27.040 E/unknown:ReactNative(29808): _callSuper@1:149948
12-12 05:02:27.040 E/unknown:ReactNative(29808): _construct@1:165423
12-12 05:02:27.040 E/unknown:ReactNative(29808): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 333, bank response unavailable 12
CDR values within rate type and published term: value present 4907, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

