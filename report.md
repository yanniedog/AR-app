# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 7 friction, 8 slower**

- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 2.4 s to 9.6 s
- Slower: "open term deposits" content 2.7 s to 5.5 s
- Slower: "open unsaved rate" content 0.0 s to 2.4 s
- Slower: "select second comparison rate" content 2.5 s to 4.6 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.2 s
- Slower: "require PayID" content 0.0 s to 9.6 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.2 s
- Slower: "clear audit requirements" content 0.0 s to 2.0 s

**Initial Rates readiness:** 25.3 s from JS start (at or above the 3 s target) · last blocker: rows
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

Mode full | 161 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 23
Baseline 1.0.511
**Audit live: outcome failed | 962 s | audit log 883729 bytes (audit-log.txt) https://paste.c-net.org/256acf39-7e0b-bd6e-a1da-857da506e09c | debug log 5843014 bytes read from host https://paste.c-net.org/befa37d2-9bbb-d976-b766-dbd20250e6a5**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 10502 | -44190 | 97/211 | 65 | 342 | 1 errors; start 2036ms |
| 2 | open Rates from Market | 35 |  | 57/126 | 65 | 379 |  |
| 3 | open product | 41 | -14 | 15/28 | 113 | 490 | boot js-start 898871, layout-mounted 899146, cache-read 899280, hydrated 899522, splash-hide 899522, manifest 901193, resolved 901373, core-fetched 904769, core-saved 905127, details-start 905281, details-fetched 907754, suitability-built 908529, post-refresh-wait 909242, rows-prepared 917090, search-index-idle 917091, detail-filters-idle 917091, leading-requested 917091, last-intent 917091, last-pricing 917680, leading-scoped 920022, leading-page 920022, pricing-ready 923896, last-rows 923896, rates-ready 924157, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 123, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5791, filter-runs 2, filter-rows 37601, filter-yields 5, filter-ms 102, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 18 |
| 4 | scroll product | 717 | -7 | 27/75 | 53 | 416 |  |
| 5 | scroll open fees and features | 727 |  | 19/65 | 48 | 415 |  |
| 6 | scroll open eligibility and constraints | 738 |  | 21/63 | 57 | 402 |  |
| 7 | scroll product sources | 766 | -59 | 39/101 | 57 | 499 |  |
| 8 | scroll past attributes to history | 713 |  | 28/80 | 48 | 508 |  |
| 9 | back to rates | 33 | -25 | 11/24 | 65 | 494 |  |
| 10 | scroll rates 1 | 710 | -139 | 31/61 | 69 | 534 |  |
| 11 | scroll rates 2 | 732 | -68 | 20/51 | 61 | 521 |  |
| 12 | scroll rates back | 685 | -14 |  |  | 518 |  |
| 13 | restore rates list after scrolls | 10 |  | 11/23 | 48 | 538 |  |
| 14 | open lenders | 27 | -14 | 19/25 | 150 | 529 |  |
| 15 | scroll lenders | 767 | -116 | 22/28 | 97 | 525 |  |
| 16 | back from lenders | 25 | -17 | 9/11 | 81 | 537 |  |
| 17 | switch to savings and see a priced account | 29 | -22 | 25/55 | 61 | 547 |  |
| 18 | open savings published catalogue from rates | 27 |  | 18/37 | 81 | 543 |  |
| 19 | back from savings catalogue | 26 |  | 21/35 | 73 | 561 |  |
| 20 | switch to term deposits and see a priced offer | 33 | -15 | 44/105 | 61 | 574 |  |
| 21 | open td published catalogue from rates | 26 |  | 22/42 | 65 | 578 |  |
| 22 | back from td catalogue | 29 |  | 19/36 | 73 | 592 |  |
| 23 | switch to home loans | 28 | -27 | 5/16 | 46 | 619 |  |
| 24 | open filters | 25 | -61 | 22/30 | 105 | 621 |  |
| 25 | close filters | 26 | -45 | 7/10 | 109 | 623 |  |
| 26 | open market from rates changes | 26 |  | 11/35 | 40 | 621 |  |
| 27 | return to rates after changes | 25 |  | 17/33 | 65 | 661 |  |
| 28 | open market | 36 | -8 | 12/31 | 48 | 658 |  |
| 29 | open bank behaviour | 30 |  | 14/36 | 81 | 653 |  |
| 30 | compare responses to cuts | 29 |  | 4/15 | 26 | 651 |  |
| 31 | return from bank behaviour | 28 |  | 18/36 | 65 | 671 |  |
| 32 | open bank response fact sheet | 47 |  | 28/65 | 69 | 642 |  |
| 33 | verify and dismiss native bank response share | 11 |  | 13/18 | 113 | 653 |  |
| 34 | return from bank response fact sheet | 33 |  | 12/26 | 65 | 679 |  |
| 35 | open rba | 2360 | -289 | 67/140 | 48 | 664 |  |
| 36 | scroll rba | 696 | -114 | 17/66 | 53 | 661 |  |
| 37 | back from rba | 27 | -25 | 8/20 | 48 | 685 |  |
| 38 | collapse market movers before sharing | 39 |  | 6/15 | 34 | 680 |  |
| 39 | collapse customer benefit before sharing | 27 |  | 5/16 | 38 | 670 |  |
| 40 | verify and dismiss native Market changes share | 9 |  | 20/65 | 48 | 662 |  |
| 41 | scroll market | 737 | -20 | 17/53 | 61 | 661 |  |
| 42 | open saved | 31 | -23 | 6/19 | 53 | 665 |  |
| 43 | return to rates | 31 | -19 | 12/31 | 48 | 702 |  |
| 44 | verify Income Plus rate history | 42 | -20 | 129/281 | 65 | 252 | 1 errors |
| 45 | start category switch | 11 | -41 | 48/95 | 77 | 322 | boot js-start 1219997, layout-mounted 1220379, hydrated 1221335, cache-read 1222156, core-ready 1222654, splash-hide 1222798, manifest 1224486, resolved 1224721, details-cache-read 1230426, suitability-built 1230427, post-refresh-wait 1230624, rows-prepared 1233811, search-index-idle 1233811, detail-filters-idle 1233811, leading-requested 1233811, last-intent 1233811, last-pricing 1234014, leading-scoped 1236309, leading-page 1236309, pricing-ready 1240376, last-rows 1240376, rates-ready 1240759, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 124, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5802, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 124, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 46 | open term deposits | 35 | -10 | 63/142 | 65 | 382 |  |
| 47 | verify term deposit rates | 809 | +87 | 24/63 | 53 | 408 |  |
| 48 | inspect term deposit quote | 36 | -19 | 26/66 | 57 | 424 |  |
| 49 | return from term deposit quote | 33 | -17 | 12/27 | 57 | 422 |  |
| 50 | restore home loans | 25 | -18 | 16/29 | 61 | 448 |  |
| 51 | start search from rates | 11 | -37 | 13/30 | 57 | 487 |  |
| 52 | open savings search | 32 | -20 | 24/40 | 77 | 469 |  |
| 53 | inspect savings quote | 30 | -51 | 25/49 | 65 | 474 |  |
| 54 | return from savings quote | 30 | -15 | 12/26 | 53 | 470 |  |
| 55 | search Macquarie | 35 | -3561 | 68/99 | 117 | 491 |  |
| 56 | verify Macquarie result | 12 | -4 | 14/14 | 16 | 479 | 2 errors |
| 57 | clear query and restore results | 26 | -18 | 18/30 | 53 | 495 |  |
| 58 | return from savings search | 36 | -10 | 13/22 | 46 | 497 |  |
| 59 | start filter rollback | 11 | -36 | 13/25 | 40 | 512 | 29 errors |
| 60 | open mortgage filter draft | 32 | -6 | 18/26 | 150 | 508 |  |
| 61 | select fixed in draft | 25 | -16 | 11/13 | 105 | 505 |  |
| 62 | discard unsaved filter draft | 29 | -14 | 7/10 | 150 | 507 |  |
| 63 | verify fixed was not applied | 26 | -19 | 22/26 | 150 | 511 |  |
| 64 | close verified filter draft | 30 | -10 | 8/10 | 81 | 510 |  |
| 65 | start save from rates | 13 | -38 | 1/1 | 16 | 507 |  |
| 66 | open unsaved rate | 30 | -9 | 15/30 | 69 | 521 |  |
| 67 | save a rate | 31 |  | 19/23 | 129 | 515 |  |
| 68 | keep alerts off | 25 |  | 6/6 | 125 | 514 |  |
| 69 | leave saved product | 29 |  | 9/26 | 53 | 519 |  |
| 70 | restart with a saved rate | 4241 |  | 31/69 | 150 | 289 | 1 errors; start 4016ms |
| 71 | verify saved rate after restart | 33 |  | 21/54 | 85 | 215 |  |
| 72 | dismiss update before saved product | 12 |  |  |  | 323 |  |
| 73 | open product from saved rates | 28 |  | 109/215 | 61 | 375 |  |
| 74 | remove saved rate | 4416 |  | 4/16 | 32 | 417 |  |
| 75 | leave removed product | 33 |  | 6/11 | 53 | 395 |  |
| 76 | follow browse rates recovery | 30 |  | 44/105 | 65 | 448 |  |
| 77 | start compare from rates | 11 | -45 | 12/27 | 48 | 450 | boot js-start 1354029, layout-mounted 1354245, hydrated 1355423, cache-read 1356046, core-ready 1356535, splash-hide 1356570, manifest 1357576, resolved 1358331, post-refresh-wait 1358521, details-cache-read 1394987, suitability-built 1394988, rows-prepared 1409734, search-index-idle 1409734, detail-filters-idle 1409734, leading-requested 1409734, last-intent 1409734, last-pricing 1410316, leading-scoped 1411677, leading-page 1411677, pricing-ready 1416503, last-rows 1416503, rates-ready 1416896, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 133, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5844, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 155, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 39 |
| 78 | enter selection mode | 27 | -13 | 6/16 | 48 | 462 |  |
| 79 | select first comparison rate | 26 | -25 | 9/16 | 53 | 465 |  |
| 80 | select second comparison rate | 2166 | +2120 | 5/15 | 48 | 470 |  |
| 81 | open two-rate comparison | 27 | -21 | 18/36 | 85 | 495 |  |
| 82 | return from two-rate comparison | 29 | -17 | 18/36 | 61 | 501 |  |
| 83 | open savings profile | 9 | -48 | 8/28 | 53 | 505 |  |
| 84 | open savings features | 29 | -16 | 20/28 | 200 | 497 |  |
| 85 | require Card access | 26 | -69 | 9/15 | 53 | 522 |  |
| 86 | require PayID | 6388 | +6341 | 11/17 | 65 | 497 |  |
| 87 | require Unlimited transactions | 29 |  | 12/15 | 61 | 513 |  |
| 88 | require Bill payment | 6419 |  | 9/16 | 73 | 539 |  |
| 89 | save four savings features | 29 |  | 10/14 | 93 | 541 |  |
| 90 | open savings rate kinds | 8706 |  | 22/28 | 150 | 556 |  |
| 91 | choose ongoing savings | 35 |  | 20/26 | 77 | 538 |  |
| 92 | reconcile saved savings matches | 2115 |  | 26/73 | 61 | 552 |  |
| 93 | narrow saved accounts to an empty search | 35 |  | 90/124 | 105 | 569 |  |
| 94 | reset empty savings view | 28 |  | 14/28 | 53 | 563 |  |
| 95 | open a priced matching account | 33 |  | 15/43 | 48 | 569 | 2 errors |
| 96 | restore audit profile | 10 | -40 | 8/27 | 48 | 566 |  |
| 97 | clear audit requirements | 30 | +14 | 19/65 | 46 | 567 |  |
| 98 | leave savings profile | 8569 |  | 8/27 | 53 | 567 |  |
| 99 | restore home loans rates | 12 |  | 53/109 | 65 | 579 |  |
| 100 | cold start | 2833 | -7002 | 13/23 | 200 | 245 | 1 errors; start 2568ms |
| 101 | /browse | 18 | -2348 | 15/31 | 121 | 375 | boot js-start 1559842, layout-mounted 1559981, hydrated 1559981, cache-read 1560796, core-ready 1561242, splash-hide 1561278, manifest 1561965, resolved 1562534, post-refresh-wait 1562561, rows-prepared 1570324, search-index-idle 1570324, detail-filters-idle 1570324, leading-requested 1570324, last-intent 1570325, last-pricing 1570480, leading-scoped 1571031, leading-page 1571031, pricing-ready 1571475, last-rows 1571475, rates-ready 1571665, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 811, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 112, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 15 |
| 102 | /watchlist | 11 | -43 | 3/3 | 32 | 373 |  |
| 103 | /market | 4295 | +4253 | 7/22 | 42 | 444 |  |
| 104 | /tools | 34 | -25 | 15/27 | 200 | 254 | 1 errors |
| 105 | /trends | 10 | -6277 | 12/33 | 48 | 218 |  |
| 106 | /search | 21 | -24 | 25/46 | 133 | 378 | boot js-start 1600120, layout-mounted 1600253, hydrated 1600254, cache-read 1601150, core-ready 1601594, rows-prepared 1601698, search-index-idle 1601698, detail-filters-idle 1601698, last-intent 1601698, splash-hide 1601704, manifest 1603046, resolved 1603266, post-refresh-wait 1603895, leading-requested 1620364, last-pricing 1620553, leading-scoped 1621391, leading-page 1621391, pricing-ready 1621857, last-rows 1621857, rates-ready 1622015, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1096, pricing-yields 20, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 5, filter-ms 102, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 17 |
| 107 | /banks | 10 | -29 | 25/38 | 73 | 419 |  |
| 108 | /bank-behaviour | 10 |  | 19/37 | 81 | 487 |  |
| 109 | /bank-rates | 10 | -35 | 12/32 | 44 | 492 |  |
| 110 | /categories | 11 | -54 | 30/48 | 65 | 493 |  |
| 111 | /catalogue | 9 | -49 | 24/44 | 81 | 502 |  |
| 112 | /compare | 9 | -56 | 11/19 | 85 | 496 |  |
| 113 | /matches | 9 | -51 | 23/60 | 61 | 499 |  |
| 114 | /calculator | 48 | -13 | 17/31 | 48 | 275 | 1 errors |
| 115 | /projections | 3124 | +3074 | 12/18 | 550 | 248 | 1 errors |
| 116 | /profile | 12 | -34 | 9/23 | 48 | 207 |  |
| 117 | /research | 18 | -29 | 16/33 | 53 | 312 |  |
| 118 | /rba | 14 | -61 | 9/23 | 81 | 333 |  |
| 119 | /rba-response | 13 | -39 | 16/34 | 65 | 338 |  |
| 120 | /settings | 11 | -46 | 10/28 | 65 | 338 |  |
| 121 | /about | 13 | -30 | 7/27 | 46 | 342 |  |
| 122 | /terms | 12 | -41 | 10/24 | 48 | 349 |  |
| 123 | /privacy | 14 | -34 |  |  | 341 |  |
| 124 | /third-party-notices | 12 | -33 | 10/27 | 53 | 341 |  |
| 125 | /node | 18 | -24 | 25/39 | 105 | 370 | boot js-start 1703502, layout-mounted 1703657, hydrated 1703657, cache-read 1704768, core-ready 1705279, splash-hide 1705337, manifest 1706538, resolved 1706650, post-refresh-wait 1706815, rows-prepared 1797780, search-index-idle 1797780, detail-filters-idle 1797780, leading-requested 1797780, last-intent 1797780, pricing-ready 1797992, last-catalogue 1797992, details-cache-read 1800545, suitability-built 1800546, rates-ready 1800615, pricing-starts 1 |
| 126 | /passthrough | 4312 | +4259 | 20/42 | 65 | 386 |  |
| 127 | /calculation-receipt | 10 | -40 | 9/28 | 42 | 388 |  |
| 128 | /rate-receipt | 10 | -34 | 4/10 | 65 | 400 |  |
| 129 | warm resume | 335 | -797 | 4/5 | 150 | 396 |  |
| 130 | cold relaunch | 2795 | -2139 | 20/35 | 97 | 242 | 1 errors; start 2549ms |
| 131 | about | 11 | -44 | 6/25 | 48 | 204 |  |
| 132 | audit screen | 30 | -11 | 71/242 | 48 | 314 |  |
| 133 | audit 0 min | 0 | 0 | 81/106 | 89 | 505 | 38 errors |
| 134 | audit 1 min | 0 | 0 | 983/1308 | 85 | 749 | 80 errors |
| 135 | audit 3 min | 0 |  | 267/319 | 93 | 802 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 666/885 | 85 | 948 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 371/503 | 81 | 964 | 76 errors |
| 138 | audit 6 min | 0 |  | 563/756 | 93 | 1009 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 490/611 | 85 | 1019 | 80 errors |
| 140 | audit 9 min | 0 | 0 | 734/984 | 89 | 1080 | 80 errors |
| 141 | audit 10 min | 0 |  | 316/429 | 81 | 1164 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 201/263 | 93 | 1100 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 600/794 | 89 | 1095 | 80 errors |
| 144 | audit 14 min | 0 | 0 | 205/284 | 61 | 1127 | 80 errors |
| 145 | audit 15 min | 0 |  | 105/154 | 42 | 1147 |  |
| 146 | audit finished | 0 | 0 | 81/243 | 53 | 1221 |  |
| 147 | audit result 1 | 0 | 0 |  |  | 1222 |  |
| 148 | audit result 2 | 0 | 0 |  |  | 1213 |  |
| 149 | audit result 3 | 0 | 0 |  |  | 1214 |  |
| 150 | audit result 4 | 0 | 0 |  |  | 1212 |  |
| 151 | audit result 5 | 0 | 0 |  |  | 1220 |  |
| 152 | audit result 6 | 0 | 0 |  |  | 1214 |  |
| 153 | audit result 7 | 0 | 0 |  |  | 1214 |  |
| 154 | audit result 8 | 0 | 0 |  |  | 1217 |  |
| 155 | audit result 9 | 0 | 0 |  |  | 1215 |  |
| 156 | audit result 10 | 0 | 0 |  |  | 1218 |  |
| 157 | audit result 11 | 0 | 0 |  |  | 1218 |  |
| 158 | audit result 12 | 0 | 0 |  |  | 1220 |  |
| 159 | about for debug log | 14 | -5128 | 14/33 | 44 | 1069 |  |
| 160 | debug log screen | 14 | -12 | 61/254 | 38 | 1086 |  |
| 161 | debug log uploaded | 0 | 0 | 24/33 | 85 | 1322 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20471): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 06:05:30.106 E/australianrates(16238): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 06:10:51.525 E/australianrates(20471): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 06:12:12.271 E/FrameTracker(20471): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 06:12:14.053 E/FrameTracker(20471): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	... 19 more
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at B3.h.doFrame(SourceFile:1)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.os.Looper.loop(Looper.java:294)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 06:12:23.127 E/unknown:MountItemDispatcher(20471): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 06:13:05.522 E/australianrates(22654): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 06:15:53.136 E/FrameTracker(22654): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 06:15:56.886 E/FrameTracker(22654): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-12 06:16:31.854 E/australianrates(25638): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-12 06:17:12.167 E/australianrates(26229): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-12 06:18:41.561 E/australianrates(27480): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-12 06:18:55.485 E/australianrates(27714): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-12 06:21:17.039 E/australianrates(29675): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 0 min
```
12-12 06:22:18.113 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":6099,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":191.9,"liveStage:revision:verified:ms":66.6,"liveStage:Core asset:downloaded:ms":271.1,"liveStage:Core asset:hash-verified:ms":12.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":247.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":134.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":420.8,"liveStage:Details asset:downloaded:ms":845.1,"liveStage:Details asset:hash-verified:ms":25.5,"liveStage:Details asset:native-inflated-and-te…
12-12 06:22:18.115 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:22:18.115 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:22:18.115 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:22:18.115 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:22:18.115 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:22:18.115 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:22:18.115 E/unknown:ReactNative(29675): _next@1:596471
```

### 134 audit 1 min
```
12-12 06:22:27.898 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"journey-market-cold","label":"Market (cold)","kind":"journey","status":"fail","durationMs":2310,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1562.9,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"cold","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":1562.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":1419.456133000087,"backgroundSettleMs":532,"destinationReadinessMs":1419.5,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":37.1,"firstBackMs":37.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/performance…
12-12 06:22:27.900 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:22:27.900 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:22:27.900 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:22:27.900 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:22:27.900 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:22:27.900 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:22:27.900 E/unknown:ReactNative(29675): _next@1:596471
```

### 135 audit 3 min
```
12-12 06:24:13.564 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":3323,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-29","actionMs":0.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtrack…
12-12 06:24:13.566 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:24:13.566 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:24:13.566 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:24:13.566 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:24:13.566 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:24:13.566 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:24:13.566 E/unknown:ReactNative(29675): _next@1:596471
```

### 136 audit 4 min
```
12-12 06:24:51.321 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":2762.6,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":1529.7,"preActionWaitMs":189,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-12 06:24:51.322 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:24:51.322 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:24:51.322 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:24:51.322 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:24:51.322 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:24:51.322 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:24:51.322 E/unknown:ReactNative(29675): _next@1:596471
```

### 137 audit 5 min
```
12-12 06:26:06.838 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1059.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":174.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":227.4,"forwardWorkMs":227.4,"navigationCommitMs":0,"firstReadyFrameMs":227.3,"firstRea…
12-12 06:26:06.839 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:26:06.839 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:26:06.839 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:26:06.839 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:26:06.839 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:26:06.839 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:26:06.839 E/unknown:ReactNative(29675): _next@1:596471
```

### 138 audit 6 min
```
12-12 06:27:04.105 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":8030.6,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionMs":0.1,"preActionWaitMs":110.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1…
12-12 06:27:04.106 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:27:04.106 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:27:04.106 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:27:04.106 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:27:04.106 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:27:04.106 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:27:04.106 E/unknown:ReactNative(29675): _next@1:596471
```

### 139 audit 8 min
```
12-12 06:28:41.888 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-first-pass.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (first-pass)","kind":"journey","status":"fail","durationMs":3850.6,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":79.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1015.8,"forwardWorkMs":1015.8,"navigationCommitMs":1015.4,"firstReadyFrameMs"…
12-12 06:28:41.889 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:28:41.889 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:28:41.889 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:28:41.889 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:28:41.889 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:28:41.889 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:28:41.889 E/unknown:ReactNative(29675): _next@1:596471
```

### 140 audit 9 min
```
12-12 06:30:21.405 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":2516.8,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":111.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1751.8,"forwardWorkMs":1751.8,"navigationCommitMs":0,"firstReadyFrameMs":1751.8,"firstReadyFrameObserved":true,"readinessMs":1751.8,"backgroundSettleMs":653.2,…
12-12 06:30:21.405 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:30:21.405 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:30:21.405 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:30:21.405 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:30:21.405 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:30:21.405 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:30:21.405 E/unknown:ReactNative(29675): _next@1:596471
```

### 141 audit 10 min
```
12-12 06:31:32.788 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3299.6,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":341.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":49.6,"forwardWorkMs":49.6,"navigationCommitMs":0.1,"firstReadyFrameMs":49.5,"firstReadyFrameObserved":true,"…
12-12 06:31:32.789 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:31:32.789 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:31:32.789 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:31:32.789 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:31:32.789 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:31:32.789 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:31:32.789 E/unknown:ReactNative(29675): _next@1:596471
```

### 142 audit 11 min
```
12-12 06:32:36.338 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1450.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Bendigo%20Bank%7C3c32a98c-df03-4baf-a7ad-7f7a24daef44%7CRESIDENTIAL_MORTGAGES%7CSingle%20Parents%20(Bendigo%20Complete%20Home%20Loan)","expectedPath":"/product/Bendigo%20Bank%7C3c32a98c-df03-4baf-a7ad-7f7a24daef44%7CRESIDENTIAL_MORTGAGES%7CSingle%20Parents%20(Bendigo%20Complete%20Home%20Loan)","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisi…
12-12 06:32:36.339 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:32:36.339 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:32:36.339 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:32:36.339 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:32:36.339 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:32:36.339 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:32:36.339 E/unknown:ReactNative(29675): _next@1:596471
```

### 143 audit 12 min
```
12-12 06:33:38.855 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":7845.8,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":7082.1,"preActionWaitMs":112.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedAc…
12-12 06:33:38.855 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:33:38.855 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:33:38.855 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:33:38.855 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:33:38.855 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:33:38.855 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:33:38.855 E/unknown:ReactNative(29675): _next@1:596471
```

### 144 audit 14 min
```
12-12 06:34:58.272 E/ReactNativeJS(29675): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxk1258v-03ecf75095463224","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":8160.3,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFai…
12-12 06:34:58.273 E/unknown:ReactNative(29675): ?anon_0_@1:3832640
12-12 06:34:58.273 E/unknown:ReactNative(29675): ?anon_0_@1:3838445
12-12 06:34:58.273 E/unknown:ReactNative(29675): SyntheticError@1:164560
12-12 06:34:58.273 E/unknown:ReactNative(29675): Wrapper@1:165075
12-12 06:34:58.273 E/unknown:ReactNative(29675): _callSuper@1:149948
12-12 06:34:58.273 E/unknown:ReactNative(29675): _construct@1:165423
12-12 06:34:58.273 E/unknown:ReactNative(29675): _next@1:596471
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

