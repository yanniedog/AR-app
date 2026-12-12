# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.511: 0 broken, 7 friction, 8 slower**

- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "verify Income Plus rate history" content 2.4 s to 9.8 s
- Slower: "open term deposits" content 2.7 s to 5.5 s
- Slower: "open unsaved rate" content 0.0 s to 2.5 s
- Slower: "return from two-rate comparison" content 2.3 s to 4.9 s
- Slower: "open savings profile" reaction from 2.7 s to at least 4.4 s
- Slower: "require PayID" content 0.0 s to 11.1 s
- Slower: "restore audit profile" reaction from 2.1 s to at least 4.4 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 29.4 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 5.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 165 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 23
Baseline 1.0.511
**Audit live: outcome unverified | runner: result export not found | 1182 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13547 | -41145 | 130/237 | 73 | 335 | 1 errors; start 2380ms |
| 2 | open Rates from Market | 38 |  | 59/107 | 73 | 375 |  |
| 3 | open product | 47 | -8 | 16/27 | 97 | 476 | boot js-start 931424, layout-mounted 931776, cache-read 931955, hydrated 932346, splash-hide 932346, manifest 933624, resolved 933860, core-fetched 938225, core-saved 939068, details-start 939230, details-fetched 942483, suitability-built 943432, post-refresh-wait 944403, rows-prepared 952383, search-index-idle 952383, detail-filters-idle 952383, leading-requested 952383, last-intent 952383, last-pricing 952824, leading-scoped 955207, leading-page 955207, pricing-ready 960161, last-rows 960161, rates-ready 960793, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 136, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6728, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 403, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 22 |
| 4 | scroll product | 774 | +50 | 27/74 | 53 | 420 |  |
| 5 | scroll open fees and features | 720 |  | 26/61 | 61 | 408 |  |
| 6 | scroll open eligibility and constraints | 765 |  | 25/61 | 57 | 397 |  |
| 7 | scroll product sources | 717 | -108 | 45/90 | 73 | 494 |  |
| 8 | scroll past attributes to history | 761 |  | 36/73 | 69 | 508 |  |
| 9 | back to rates | 42 | -16 | 14/22 | 81 | 502 |  |
| 10 | scroll rates 1 | 728 | -121 | 34/55 | 77 | 521 |  |
| 11 | scroll rates 2 | 757 | -43 | 24/48 | 81 | 527 |  |
| 12 | scroll rates back | 689 | -10 |  |  | 525 |  |
| 13 | restore rates list after scrolls | 13 |  | 14/26 | 46 | 536 |  |
| 14 | open lenders | 33 | -8 | 21/25 | 150 | 528 |  |
| 15 | scroll lenders | 889 | +6 | 23/25 | 117 | 538 |  |
| 16 | back from lenders | 37 | -5 | 7/9 | 105 | 529 |  |
| 17 | switch to savings and see a priced account | 39 | -12 | 39/64 | 65 | 539 |  |
| 18 | open savings published catalogue from rates | 36 |  | 20/37 | 89 | 544 |  |
| 19 | back from savings catalogue | 39 |  | 20/32 | 93 | 561 |  |
| 20 | switch to term deposits and see a priced offer | 78 | +30 | 63/111 | 69 | 575 |  |
| 21 | open td published catalogue from rates | 37 |  | 22/36 | 85 | 579 |  |
| 22 | back from td catalogue | 42 |  | 19/34 | 81 | 593 |  |
| 23 | switch to home loans | 45 | -10 | 6/13 | 65 | 620 |  |
| 24 | open filters | 35 | -51 | 22/28 | 97 | 621 |  |
| 25 | close filters | 34 | -37 | 8/9 | 150 | 623 |  |
| 26 | open market from rates changes | 40 |  | 16/28 | 65 | 619 |  |
| 27 | return to rates after changes | 36 |  | 15/30 | 73 | 663 |  |
| 28 | open market | 49 | +5 | 11/28 | 65 | 658 |  |
| 29 | open bank behaviour | 40 |  | 18/35 | 93 | 651 |  |
| 30 | compare responses to cuts | 33 |  | 7/14 | 57 | 645 |  |
| 31 | return from bank behaviour | 36 |  | 20/31 | 85 | 669 |  |
| 32 | open bank response fact sheet | 35 |  | 35/62 | 69 | 639 |  |
| 33 | verify and dismiss native bank response share | 12 |  | 9/14 | 121 | 650 |  |
| 34 | return from bank response fact sheet | 37 |  | 13/24 | 69 | 678 |  |
| 35 | open rba | 2499 | -150 | 49/75 | 61 | 657 |  |
| 36 | scroll rba | 774 | -36 | 29/60 | 65 | 659 |  |
| 37 | back from rba | 38 | -14 | 11/18 | 44 | 689 |  |
| 38 | collapse market movers before sharing | 36 |  | 5/14 | 48 | 681 |  |
| 39 | collapse customer benefit before sharing | 33 |  | 7/12 | 44 | 668 |  |
| 40 | verify and dismiss native Market changes share | 13 |  | 27/58 | 57 | 659 |  |
| 41 | scroll market | 752 | -5 | 25/45 | 65 | 659 |  |
| 42 | open saved | 46 | -8 | 15/30 | 65 | 662 |  |
| 43 | return to rates | 36 | -14 | 17/30 | 61 | 693 |  |
| 44 | verify Income Plus rate history | 78 | +16 | 157/271 | 73 | 255 | 1 errors |
| 45 | start category switch | 16 | -36 | 46/75 | 85 | 297 |  |
| 46 | open term deposits | 38 | -7 | 67/128 | 69 | 388 | boot js-start 1270554, layout-mounted 1270985, hydrated 1271126, cache-read 1272830, core-ready 1273398, splash-hide 1273587, manifest 1275440, resolved 1275875, details-cache-read 1281746, suitability-built 1281746, post-refresh-wait 1281996, rows-prepared 1285232, search-index-idle 1285232, detail-filters-idle 1285232, leading-requested 1285232, last-intent 1285232, last-pricing 1285533, leading-scoped 1287411, leading-page 1287411, pricing-ready 1292397, last-rows 1292397, rates-ready 1292749, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 138, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6267, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 133, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 47 | verify term deposit rates | 762 | +40 | 32/55 | 65 | 392 |  |
| 48 | inspect term deposit quote | 76 | +21 | 28/52 | 77 | 423 |  |
| 49 | return from term deposit quote | 44 | -6 | 14/23 | 77 | 415 |  |
| 50 | restore home loans | 40 | -3 | 16/27 | 69 | 455 |  |
| 51 | start search from rates | 16 | -32 | 16/25 | 69 | 481 |  |
| 52 | open savings search | 42 | -10 | 46/78 | 69 | 468 |  |
| 53 | inspect savings quote | 39 | -42 | 26/44 | 69 | 469 |  |
| 54 | return from savings quote | 40 | -5 | 13/24 | 65 | 465 |  |
| 55 | search Macquarie | 121 | -3475 | 62/89 | 129 | 481 |  |
| 56 | verify Macquarie result | 15 | -1 | 9/16 | 16 | 472 | 1 errors |
| 57 | clear query and restore results | 55 | +11 | 24/39 | 73 | 488 |  |
| 58 | return from savings search | 41 | -5 | 12/19 | 65 | 491 |  |
| 59 | start filter rollback | 13 | -34 | 17/28 | 65 | 507 | 29 errors |
| 60 | open mortgage filter draft | 37 | -1 | 17/25 | 150 | 502 |  |
| 61 | select fixed in draft | 36 | -5 | 11/12 | 101 | 499 |  |
| 62 | discard unsaved filter draft | 37 | -6 | 9/9 | 105 | 501 |  |
| 63 | verify fixed was not applied | 38 | -7 | 22/27 | 150 | 505 |  |
| 64 | close verified filter draft | 36 | -4 | 7/9 | 150 | 506 |  |
| 65 | start save from rates | 13 | -38 | 1/1 | 32 | 504 |  |
| 66 | open unsaved rate | 38 | -1 | 15/30 | 61 | 525 |  |
| 67 | save a rate | 40 |  | 21/24 | 150 | 519 |  |
| 68 | keep alerts off | 38 |  | 5/5 | 150 | 519 |  |
| 69 | leave saved product | 38 |  | 13/24 | 89 | 526 |  |
| 70 | restart with a saved rate | 4933 |  | 38/67 | 73 | 266 | 1 errors; start 4701ms |
| 71 | verify saved rate after restart | 39 |  | 23/41 | 89 | 228 |  |
| 72 | dismiss update before saved product | 13 |  |  |  | 317 |  |
| 73 | open product from saved rates | 52 |  | 165/281 | 69 | 339 |  |
| 74 | remove saved rate | 41 |  | 6/15 | 42 | 371 |  |
| 75 | leave removed product | 4543 |  | 7/12 | 57 | 392 |  |
| 76 | follow browse rates recovery | 37 |  | 58/108 | 73 | 410 |  |
| 77 | start compare from rates | 15 | -41 | 16/26 | 57 | 453 | boot js-start 1415318, layout-mounted 1415708, hydrated 1415810, cache-read 1417574, core-ready 1418140, splash-hide 1418205, manifest 1419650, resolved 1420202, post-refresh-wait 1420272, details-cache-read 1459825, suitability-built 1459825, rows-prepared 1475230, search-index-idle 1475230, detail-filters-idle 1475230, leading-requested 1475230, last-intent 1475230, last-pricing 1475902, leading-scoped 1477767, leading-page 1477767, pricing-ready 1483550, last-rows 1483550, rates-ready 1483905, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 152, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7041, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 133, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 78 | enter selection mode | 44 | +4 | 8/14 | 53 | 477 |  |
| 79 | select first comparison rate | 38 | -13 | 9/14 | 65 | 470 |  |
| 80 | select second comparison rate | 38 | -8 | 11/16 | 48 | 470 |  |
| 81 | open two-rate comparison | 41 | -7 | 19/29 | 109 | 494 |  |
| 82 | return from two-rate comparison | 2344 | +2298 | 21/32 | 85 | 489 |  |
| 83 | open savings profile | 13 | -44 | 12/26 | 65 | 485 |  |
| 84 | open savings features | 40 | -5 | 18/22 | 150 | 482 |  |
| 85 | require Card access | 40 | -55 | 13/16 | 105 | 511 |  |
| 86 | require PayID | 8898 | +8851 | 11/13 | 57 | 521 |  |
| 87 | require Unlimited transactions | 39 |  | 10/15 | 69 | 518 |  |
| 88 | require Bill payment | 8975 |  | 10/12 | 97 | 542 |  |
| 89 | save four savings features | 37 |  | 13/16 | 105 | 547 |  |
| 90 | open savings rate kinds | 8938 |  | 21/25 | 133 | 541 |  |
| 91 | choose ongoing savings | 37 |  | 21/26 | 73 | 541 |  |
| 92 | reconcile saved savings matches | 4449 |  | 28/45 | 77 | 542 |  |
| 93 | narrow saved accounts to an empty search | 67 |  | 96/115 | 121 | 553 |  |
| 94 | reset empty savings view | 59 |  | 19/28 | 73 | 557 |  |
| 95 | open a priced matching account | 35 |  | 18/35 | 57 | 560 | 1 errors |
| 96 | restore audit profile | 13 | -37 | 11/26 | 65 | 557 |  |
| 97 | clear audit requirements | 35 | +19 | 28/63 | 65 | 559 |  |
| 98 | leave savings profile | 8786 |  | 11/26 | 65 | 580 |  |
| 99 | restore home loans rates | 16 |  | 51/85 | 77 | 591 |  |
| 100 | cold start | 3675 | -6160 | 21/33 | 105 | 244 | 1 errors; start 3252ms |
| 101 | /browse | 19 | -2347 | 17/27 | 121 | 380 | boot js-start 1638950, layout-mounted 1639151, hydrated 1639152, cache-read 1640328, core-ready 1640864, splash-hide 1640906, manifest 1642141, resolved 1642471, post-refresh-wait 1642540, rows-prepared 1650559, search-index-idle 1650559, detail-filters-idle 1650559, leading-requested 1650559, last-intent 1650559, last-pricing 1650716, leading-scoped 1651338, leading-page 1651338, pricing-ready 1651852, last-rows 1651852, rates-ready 1652072, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1004, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 126, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 102 | /watchlist | 14 | -40 | 3/4 | 32 | 368 |  |
| 103 | /market | 4378 | +4336 | 9/21 | 42 | 446 |  |
| 104 | /tools | 49 | -10 | 18/28 | 250 | 250 | 1 errors |
| 105 | /trends | 13 | -6274 | 15/31 | 61 | 228 |  |
| 106 | /search | 14 | -31 | 31/44 | 150 | 386 | boot js-start 1682627, layout-mounted 1682803, hydrated 1682803, cache-read 1684065, core-ready 1684635, rows-prepared 1684754, search-index-idle 1684754, detail-filters-idle 1684754, last-intent 1684754, splash-hide 1684761, manifest 1686269, resolved 1686621, post-refresh-wait 1687178, leading-requested 1704521, last-pricing 1704637, leading-scoped 1705616, leading-page 1705616, pricing-ready 1706156, last-rows 1706156, rates-ready 1706380, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1257, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 129, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 107 | /banks | 16 | -23 | 24/36 | 85 | 393 |  |
| 108 | /bank-behaviour | 13 |  | 18/35 | 81 | 492 |  |
| 109 | /bank-rates | 2230 | +2185 | 14/32 | 65 | 480 |  |
| 110 | /categories | 13 | -52 | 31/45 | 97 | 499 |  |
| 111 | /catalogue | 13 | -45 | 27/44 | 93 | 497 |  |
| 112 | /compare | 13 | -52 | 12/17 | 97 | 480 |  |
| 113 | /matches | 13 | -47 | 34/48 | 85 | 486 |  |
| 114 | /calculator | 37 | -24 | 17/27 | 129 | 277 | 1 errors |
| 115 | /projections | 3201 | +3151 | 9/10 | 650 | 272 | 1 errors |
| 116 | /profile | 13 | -33 | 10/23 | 61 | 232 |  |
| 117 | /research | 17 | -30 | 18/32 | 53 | 326 |  |
| 118 | /rba | 13 | -62 | 9/23 | 93 | 339 |  |
| 119 | /rba-response | 13 | -39 | 20/35 | 61 | 342 |  |
| 120 | /settings | 13 | -44 | 12/26 | 65 | 336 |  |
| 121 | /about | 13 | -30 | 10/25 | 53 | 338 |  |
| 122 | /terms | 13 | -40 | 11/25 | 53 | 344 |  |
| 123 | /privacy | 13 | -35 |  |  | 339 |  |
| 124 | /third-party-notices | 13 | -32 | 8/26 | 48 | 342 |  |
| 125 | /node | 13 | -29 | 25/37 | 121 | 418 | boot js-start 1794006, layout-mounted 1794198, hydrated 1794225, cache-read 1795549, core-ready 1796100, splash-hide 1796158, manifest 1797395, resolved 1797464, post-refresh-wait 1797583, rows-prepared 1890759, search-index-idle 1890759, detail-filters-idle 1890759, leading-requested 1890759, last-intent 1890759, pricing-ready 1890957, last-catalogue 1890957, details-cache-read 1893764, suitability-built 1893765, rates-ready 1893894, pricing-starts 1 |
| 126 | /passthrough | 4401 | +4348 | 24/43 | 81 | 424 |  |
| 127 | /calculation-receipt | 13 | -37 | 12/26 | 53 | 426 |  |
| 128 | /rate-receipt | 12 | -32 | 5/10 | 77 | 429 |  |
| 129 | warm resume | 707 | -425 | 4/5 | 117 | 428 | start 217ms |
| 130 | cold relaunch | 3570 | -1364 | 25/34 | 97 | 221 | 1 errors; start 3398ms |
| 131 | about | 13 | -42 | 10/24 | 77 | 221 |  |
| 132 | audit screen | 34 | -7 | 96/228 | 53 | 314 |  |
| 133 | audit 0 min | 0 | 0 | 18/22 | 73 | 511 |  |
| 134 | audit 1 min | 0 | 0 | 596/747 | 101 | 628 | 80 errors |
| 135 | audit 2 min | 0 | 0 | 774/920 | 97 | 810 | 80 errors |
| 136 | audit 3 min | 0 |  | 123/146 | 109 | 863 | 76 errors |
| 137 | audit 4 min | 0 | 0 | 617/765 | 93 | 963 | 80 errors |
| 138 | audit 6 min | 0 |  | 376/460 | 89 | 926 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 628/756 | 101 | 906 | 80 errors |
| 140 | audit 8 min | 0 | 0 | 457/540 | 97 | 996 | 80 errors |
| 141 | audit 10 min | 0 |  | 806/979 | 101 | 1030 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 363/448 | 85 | 1029 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 194/229 | 105 | 1014 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 606/746 | 97 | 1010 | 80 errors |
| 145 | audit 15 min | 0 |  | 267/331 | 65 | 1051 | 80 errors |
| 146 | audit 16 min | 0 | 0 | 69/85 | 61 | 1051 |  |
| 147 | audit 17 min | 0 | 0 | 22/34 | 77 | 1150 |  |
| 148 | audit 18 min | 0 | 0 | 186/433 | 57 | 1156 |  |
| 149 | audit 19 min | 0 |  | 94/221 | 61 | 1164 |  |
| 150 | audit finished | 0 | 0 |  |  | 1172 | no uploaded log URL (result export not found) |
| 151 | audit result 1 | 0 | 0 |  |  | 1171 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1169 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1172 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1171 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1172 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1174 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1172 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1175 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1173 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1177 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1178 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1176 |  |
| 163 | about for debug log | 13 | -5129 | 17/32 | 57 | 998 |  |
| 164 | debug log screen | 14 | -12 | 91/230 | 48 | 1005 |  |
| 165 | debug log uploaded | 0 | 0 | 20/25 | 101 | 1102 | debug log upload URL not shown |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20059): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:13:47.991 E/australianrates(15814): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:19:26.801 E/australianrates(20059): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:20:55.803 E/FrameTracker(20059): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	... 19 more
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at B3.h.doFrame(SourceFile:1)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:21:06.270 E/unknown:MountItemDispatcher(20059): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:21:52.022 E/australianrates(22245): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:24:59.014 E/FrameTracker(22245): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-12 12:25:36.100 E/australianrates(25386): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-12 12:26:19.993 E/australianrates(25979): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-12 12:27:56.308 E/australianrates(27263): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-12 12:28:11.358 E/australianrates(27499): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-12 12:30:38.007 E/australianrates(29486): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 1 min
```
12-12 12:31:44.900 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9684.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":248.6,"liveStage:revision:verified:ms":49.4,"liveStage:Core asset:downloaded:ms":328.8,"liveStage:Core asset:hash-verified:ms":14.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":323.6,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":159.6,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":528.8,"liveStage:Details asset:downloaded:ms":813.3,"liveStage:Details asset:hash-verified:ms":24.5,"liveStage:Details asset:native-inflated-and-te…
12-12 12:31:44.902 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:31:44.902 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:31:44.902 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:31:44.902 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:31:44.902 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:31:44.902 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:31:44.902 E/unknown:ReactNative(29486): _next@1:596471
```

### 135 audit 2 min
```
12-12 12:32:48.132 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":2873.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2100.6,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2100.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":1965.1361630000174,"backgroundSettleMs":533.8,"destinationReadinessMs":1965.1,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":34.6,"firstBackMs":34.6,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/perfor…
12-12 12:32:48.138 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:32:48.138 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:32:48.138 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:32:48.138 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:32:48.138 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:32:48.138 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:32:48.138 E/unknown:ReactNative(29486): _next@1:596471
```

### 136 audit 3 min
```
12-12 12:34:42.401 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":6938,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":22,"actionRevisionAfter":23,"renderRevisionBefore":"state-22","renderRevisionAfter":"state-28","actionMs":79.4,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQ…
12-12 12:34:42.402 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:34:42.402 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:34:42.402 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:34:42.402 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:34:42.402 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:34:42.402 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:34:42.402 E/unknown:ReactNative(29486): _next@1:596471
```

### 137 audit 4 min
```
12-12 12:34:58.296 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-first-pass.route.market.market.rba.open","label":"route.market: market.rba.open (first-pass)","kind":"journey","status":"fail","durationMs":3776.8,"metrics":{"journeyId":"route.market.market.rba.open","journeyLabel":"route.market: market.rba.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.rba.open","depth":1,"plannedExpectedPath":"/rba","expectedPath":"/rba","expectedSurface":"rba.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-1","actionMs":2158.1,"preActionWaitMs":109.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"moda…
12-12 12:34:58.298 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:34:58.298 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:34:58.298 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:34:58.298 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:34:58.298 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:34:58.298 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:34:58.298 E/unknown:ReactNative(29486): _next@1:596471
```

### 138 audit 6 min
```
12-12 12:36:18.646 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-first-pass.route.bank-behaviour.bank-behaviour.open","label":"route.bank-behaviour: bank-behaviour.open (first-pass)","kind":"journey","status":"fail","durationMs":951.8,"metrics":{"journeyId":"route.bank-behaviour.bank-behaviour.open","journeyLabel":"route.bank-behaviour: bank-behaviour.open","iteration":"cold","passId":"first-pass","scenarioId":"route.bank-behaviour","semanticActionId":"bank-behaviour.open","depth":0,"plannedExpectedPath":"/bank-behaviour","expectedPath":"/bank-behaviour","expectedSurface":"bank-behaviour.rankings","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":200.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":99.8,"forwardWorkMs":99.8,"navigationCommitM…
12-12 12:36:18.650 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:36:18.650 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:36:18.650 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:36:18.650 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:36:18.650 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:36:18.650 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:36:18.650 E/unknown:ReactNative(29486): _next@1:596471
```

### 139 audit 7 min
```
12-12 12:37:11.813 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":7798.9,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionMs":0.1,"preActionWaitMs":318.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1…
12-12 12:37:11.814 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:37:11.814 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:37:11.814 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:37:11.814 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:37:11.814 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:37:11.814 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:37:11.814 E/unknown:ReactNative(29486): _next@1:596471
```

### 140 audit 8 min
```
12-12 12:38:52.979 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-first-pass.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (first-pass)","kind":"journey","status":"fail","durationMs":3528.1,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":34.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1008.6,"forwardWorkMs":1008.6,"navigationCommitMs":1008.2,"firstReadyFrameMs"…
12-12 12:38:52.981 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:38:52.981 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:38:52.981 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:38:52.981 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:38:52.981 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:38:52.981 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:38:52.981 E/unknown:ReactNative(29486): _next@1:596471
```

### 141 audit 10 min
```
12-12 12:40:06.190 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":1774.6,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":42,"actionRevisionAfter":43,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-30","actionMs":225.4,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"val…
12-12 12:40:06.191 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:40:06.191 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:40:06.191 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:40:06.191 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:40:06.191 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:40:06.191 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:40:06.191 E/unknown:ReactNative(29486): _next@1:596471
```

### 142 audit 11 min
```
12-12 12:41:40.580 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3119.3,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":375,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":46.6,"forwardWorkMs":46.6,"navigationCommitMs":0,"firstReadyFrameMs":46.6,"firstReadyFrameObserved":true,"read…
12-12 12:41:40.581 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:41:40.581 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:41:40.581 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:41:40.581 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:41:40.581 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:41:40.581 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:41:40.581 E/unknown:ReactNative(29486): _next@1:596471
```

### 143 audit 12 min
```
12-12 12:42:46.147 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1414.8,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Alb'ay%20Ijarah%20Home%20Finance%7CCommercial_Easy_Refinance%7CRESIDENTIAL_MORTGAGES%7CCommercial%20Easy%20Refinance","expectedPath":"/product/Alb'ay%20Ijarah%20Home%20Finance%7CCommercial_Easy_Refinance%7CRESIDENTIAL_MORTGAGES%7CCommercial%20Easy%20Refinance","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…
12-12 12:42:46.148 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:42:46.148 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:42:46.148 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:42:46.148 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:42:46.148 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:42:46.148 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:42:46.148 E/unknown:ReactNative(29486): _next@1:596471
```

### 144 audit 13 min
```
12-12 12:43:47.964 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":7386.7,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":6723.7,"preActionWaitMs":0.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActi…
12-12 12:43:47.966 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:43:47.966 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:43:47.966 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:43:47.966 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:43:47.966 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:43:47.966 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:43:47.966 E/unknown:ReactNative(29486): _next@1:596471
```

### 145 audit 15 min
```
12-12 12:45:06.747 E/ReactNativeJS(29486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxke96h2-0289455e36dfc8b4","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":8109.5,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFai…
12-12 12:45:06.748 E/unknown:ReactNative(29486): ?anon_0_@1:3832640
12-12 12:45:06.748 E/unknown:ReactNative(29486): ?anon_0_@1:3838445
12-12 12:45:06.748 E/unknown:ReactNative(29486): SyntheticError@1:164560
12-12 12:45:06.748 E/unknown:ReactNative(29486): Wrapper@1:165075
12-12 12:45:06.748 E/unknown:ReactNative(29486): _callSuper@1:149948
12-12 12:45:06.748 E/unknown:ReactNative(29486): _construct@1:165423
12-12 12:45:06.748 E/unknown:ReactNative(29486): _next@1:596471
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 8 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 7 / 84 | 8 / 591 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 332, bank response unavailable 12
CDR values within rate type and published term: value present 4876, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 576, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

