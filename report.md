# App explorer: 1.0.538 (594)

**Real-use session ATTENTION vs 1.0.537: 0 broken, 9 friction, 3 slower**

- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "back from lenders"
- Friction: No reaction for at least 4.4 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 8.8 s after "require PayID"
- Friction: No reaction for at least 8.8 s after "require Bill payment"
- Friction: No reaction for at least 8.8 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "start search from rates" content 0.0 s to 3.3 s
- Slower: "start compare from rates" content 0.0 s to 2.9 s
- Slower: "open two-rate comparison" content 2.8 s to 7.2 s

**Initial Rates readiness:** 83.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 24
Baseline 1.0.537
**Audit live: outcome failed | 1107 s | audit log 889373 bytes (audit-log.txt) https://paste.c-net.org/224e41ec-21e6-0ecc-9b3d-d3a9747eb750 | debug log 5957102 bytes read from host https://paste.c-net.org/12f0afbe-cb31-115b-93d0-23ee6ef9b922**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13445 | -4178 | 160/258 | 77 | 322 | 1 errors; start 2565ms |
| 2 | open Rates from Market | 35 | -12 | 76/112 | 85 | 374 |  |
| 3 | open product | 34 | -9 | 13/24 | 150 | 447 |  |
| 4 | scroll product | 737 | -54 | 14/29 | 69 | 447 |  |
| 5 | scroll open fees and features | 790 | -55 | 29/56 | 65 | 437 |  |
| 6 | scroll open eligibility and constraints | 798 | +28 | 28/57 | 61 | 410 |  |
| 7 | scroll product sources | 744 | -49 | 27/54 | 73 | 410 |  |
| 8 | scroll past attributes to history | 786 | +70 | 49/91 | 69 | 472 |  |
| 9 | back to rates | 33 | -4578 | 17/25 | 73 | 487 | boot js-start 941402, layout-mounted 942134, cache-read 942458, hydrated 942706, splash-hide 942706, manifest 944603, resolved 944911, core-fetched 949429, core-saved 950100, details-start 950341, details-fetched 953667, suitability-built 954728, post-refresh-wait 955863, rows-prepared 963864, search-index-idle 963864, detail-filters-idle 963864, leading-requested 963864, last-intent 963864, last-pricing 964142, leading-scoped 967031, leading-page 967031, pricing-ready 973721, last-rows 973721, details-saved 974894, refresh-done 976785, rates-ready 1024997, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 166, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9067, filter-runs 3, filter-rows 50322, filter-yields 16, filter-cancels 1, filter-ms 918, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 44 |
| 10 | scroll rates 1 | 751 | -4966 | 33/56 | 69 | 509 |  |
| 11 | scroll rates 2 | 5540 | +4760 | 34/55 | 69 | 506 |  |
| 12 | scroll rates back | 692 | -6 |  |  | 505 |  |
| 13 | restore rates list after scrolls | 12 | -3 | 15/33 | 57 | 522 |  |
| 14 | open lenders | 34 | -10 | 18/25 | 200 | 525 |  |
| 15 | scroll lenders | 887 | -88 | 22/23 | 129 | 525 |  |
| 16 | back from lenders | 6635 | -264 | 8/9 | 129 | 545 |  |
| 17 | switch to savings and see a priced account | 32 | -8 | 42/64 | 81 | 555 |  |
| 18 | open savings published catalogue from rates | 37 | 0 | 21/34 | 97 | 544 |  |
| 19 | back from savings catalogue | 41 | 0 | 19/32 | 93 | 559 |  |
| 20 | switch to term deposits and see a priced offer | 39 | -2 | 65/110 | 73 | 568 |  |
| 21 | open td published catalogue from rates | 39 | +1 | 22/36 | 81 | 569 |  |
| 22 | back from td catalogue | 42 | -2 | 22/32 | 85 | 583 |  |
| 23 | switch to home loans | 2351 | -19 | 7/14 | 65 | 617 |  |
| 24 | open filters | 38 | 0 | 23/26 | 109 | 614 |  |
| 25 | close filters | 35 | +1 | 8/9 | 150 | 615 |  |
| 26 | open market from rates changes | 37 | -3 | 17/31 | 53 | 612 |  |
| 27 | return to rates after changes | 32 | -3 | 20/34 | 69 | 656 |  |
| 28 | open market | 46 | -8 | 12/28 | 65 | 650 |  |
| 29 | open bank behaviour | 41 | +5 | 22/34 | 113 | 643 |  |
| 30 | compare responses to cuts | 37 | -5 | 5/14 | 42 | 641 |  |
| 31 | return from bank behaviour | 41 | +5 | 20/29 | 93 | 662 |  |
| 32 | open bank response fact sheet | 43 | -3 | 47/77 | 73 | 633 |  |
| 33 | verify and dismiss native bank response share | 13 | -2 | 12/18 | 200 | 643 |  |
| 34 | return from bank response fact sheet | 33 | -4 | 11/21 | 85 | 667 |  |
| 35 | open rba | 2568 | -67 | 93/126 | 57 | 654 |  |
| 36 | scroll rba | 704 | -34 | 14/27 | 53 | 652 |  |
| 37 | back from rba | 40 | -7 | 12/18 | 69 | 679 |  |
| 38 | collapse market movers before sharing | 39 | +2 | 5/13 | 44 | 664 |  |
| 39 | collapse customer benefit before sharing | 51 | +8 | 9/15 | 53 | 661 |  |
| 40 | verify and dismiss native Market changes share | 12 | -2 | 31/59 | 69 | 652 |  |
| 41 | scroll market | 745 | -47 | 17/37 | 57 | 651 |  |
| 42 | open saved | 35 | -10 | 10/21 | 81 | 652 |  |
| 43 | return to rates | 33 | -16 | 17/34 | 61 | 685 |  |
| 44 | verify Income Plus rate history | 55 | +5 | 220/344 | 73 | 280 | 1 errors |
| 45 | start category switch | 14 | 0 | 56/91 | 81 | 306 |  |
| 46 | open term deposits | 38 | -11 | 55/96 | 73 | 373 | boot js-start 1291227, layout-mounted 1291619, hydrated 1292995, cache-read 1293684, core-ready 1294324, splash-hide 1294537, manifest 1297107, resolved 1297565, details-cache-read 1305018, suitability-built 1305019, post-refresh-wait 1305422, rows-prepared 1310002, search-index-idle 1310002, detail-filters-idle 1310002, leading-requested 1310002, last-intent 1310002, last-pricing 1310254, leading-scoped 1312774, leading-page 1312774, pricing-ready 1318659, last-rows 1318659, rates-ready 1321049, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 149, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 7, pricing-scope-ms 8075, filter-ms 565, sort-runs 1, sort-rows 3058, sort-yields 7, sort-ms 166 |
| 47 | verify term deposit rates | 691 | -158 | 14/24 | 101 | 422 |  |
| 48 | inspect term deposit quote | 6642 | -2404 | 14/25 | 105 | 420 |  |
| 49 | return from term deposit quote | 42 | +4 | 14/22 | 81 | 421 |  |
| 50 | restore home loans | 42 | +3 | 67/96 | 77 | 437 |  |
| 51 | start search from rates | 19 | +3 | 18/30 | 53 | 458 |  |
| 52 | open savings search | 37 | -2 | 37/59 | 77 | 485 |  |
| 53 | inspect savings quote | 37 | -5 | 36/58 | 65 | 495 |  |
| 54 | return from savings quote | 34 | -7 | 14/24 | 61 | 485 |  |
| 55 | search Macquarie | 99 | -62 | 61/76 | 150 | 479 |  |
| 56 | verify Macquarie result | 13 | -13 | 14/15 | 16 | 468 | 2 errors |
| 57 | clear query and restore results | 60 | +22 | 31/42 | 81 | 482 |  |
| 58 | return from savings search | 39 | -7 | 12/17 | 57 | 490 |  |
| 59 | start filter rollback | 14 | -1 | 16/28 | 69 | 499 | 29 errors |
| 60 | open mortgage filter draft | 42 | +2 | 19/28 | 300 | 506 |  |
| 61 | select fixed in draft | 34 | -3 | 10/11 | 109 | 499 |  |
| 62 | discard unsaved filter draft | 37 | -1 | 6/9 | 117 | 501 |  |
| 63 | verify fixed was not applied | 34 | -2 | 22/26 | 150 | 505 |  |
| 64 | close verified filter draft | 33 | -2 | 8/9 | 150 | 504 |  |
| 65 | start save from rates | 13 | -1 | 1/1 | 18 | 501 |  |
| 66 | open unsaved rate | 58 | +19 | 19/29 | 85 | 515 |  |
| 67 | save a rate | 39 | +3 | 20/22 | 150 | 509 |  |
| 68 | keep alerts off | 31 | -3 | 6/6 | 150 | 508 |  |
| 69 | leave saved product | 39 | -4 | 13/23 | 69 | 513 |  |
| 70 | restart with a saved rate | 5155 | -971 | 44/65 | 93 | 249 | 1 errors; start 4823ms |
| 71 | verify saved rate after restart | 127 | +76 | 20/36 | 150 | 210 |  |
| 72 | dismiss update before saved product | 13 | -2 |  |  | 318 |  |
| 73 | open product from saved rates | 37 | -11 | 165/265 | 73 | 378 |  |
| 74 | remove saved rate | 4467 | -155 | 5/15 | 38 | 421 |  |
| 75 | leave removed product | 39 | -4 | 6/10 | 65 | 414 |  |
| 76 | follow browse rates recovery | 35 | -18 | 84/125 | 81 | 427 |  |
| 77 | start compare from rates | 14 | -1 | 15/26 | 53 | 456 | boot js-start 1443243, layout-mounted 1443683, hydrated 1444115, cache-read 1445506, core-ready 1446135, splash-hide 1446181, manifest 1447765, resolved 1448507, post-refresh-wait 1448605, details-cache-read 1487844, suitability-built 1487845, rows-prepared 1503910, search-index-idle 1503910, detail-filters-idle 1503910, leading-requested 1503910, last-intent 1503910, last-pricing 1505083, leading-scoped 1507466, leading-page 1507466, pricing-ready 1513899, last-rows 1513899, rates-ready 1514315, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 166, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7931, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 157, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 26 |
| 78 | enter selection mode | 35 | -3 | 7/16 | 57 | 463 |  |
| 79 | select first comparison rate | 36 | -6 | 8/13 | 65 | 494 |  |
| 80 | select second comparison rate | 30 | -8 | 10/15 | 53 | 481 |  |
| 81 | open two-rate comparison | 4445 | +4405 | 17/29 | 150 | 493 |  |
| 82 | return from two-rate comparison | 32 | -6998 | 22/32 | 81 | 492 |  |
| 83 | open savings profile | 13 | 0 | 13/24 | 65 | 493 |  |
| 84 | open savings features | 38 | -18 | 19/22 | 250 | 487 |  |
| 85 | require Card access | 38 | +4 | 13/17 | 93 | 498 |  |
| 86 | require PayID | 11051 | -2071 | 12/15 | 77 | 542 |  |
| 87 | require Unlimited transactions | 35 | -1 | 10/15 | 77 | 532 |  |
| 88 | require Bill payment | 11056 | -2265 | 12/15 | 77 | 536 |  |
| 89 | save four savings features | 33 | -3 | 9/14 | 101 | 526 |  |
| 90 | open savings rate kinds | 10973 | -2247 | 23/26 | 113 | 548 |  |
| 91 | choose ongoing savings | 40 | -3 | 18/23 | 85 | 538 |  |
| 92 | reconcile saved savings matches | 4370 | -2350 | 25/53 | 73 | 552 |  |
| 93 | narrow saved accounts to an empty search | 91 | +15 | 93/107 | 150 | 563 |  |
| 94 | reset empty savings view | 48 | +7 | 31/44 | 73 | 550 |  |
| 95 | open a priced matching account | 38 | 0 | 26/48 | 65 | 552 | 1 errors |
| 96 | restore audit profile | 13 | -1 | 15/27 | 57 | 547 |  |
| 97 | clear audit requirements | 32 | -9 | 31/57 | 69 | 549 |  |
| 98 | leave savings profile | 10912 | -2405 | 12/25 | 73 | 579 |  |
| 99 | restore home loans rates | 15 | -4 | 72/104 | 77 | 578 |  |
| 100 | cold start | 4027 | -387 | 19/27 | 300 | 263 | 1 errors; start 3612ms |
| 101 | /browse | 30 | +14 | 22/31 | 150 | 363 | boot js-start 1680238, layout-mounted 1680397, hydrated 1680472, cache-read 1681561, core-ready 1682193, splash-hide 1682258, manifest 1683155, resolved 1683793, post-refresh-wait 1683850, rows-prepared 1691808, search-index-idle 1691808, detail-filters-idle 1691808, leading-requested 1691808, last-intent 1691808, last-pricing 1692058, leading-scoped 1692873, leading-page 1692873, pricing-ready 1693523, last-rows 1693523, rates-ready 1694035, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1051, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 386, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 50 |
| 102 | /watchlist | 13 | -1 | 2/3 | 32 | 398 |  |
| 103 | /market | 6468 | -2351 | 9/19 | 57 | 422 |  |
| 104 | /tools | 119 | +36 | 18/25 | 400 | 274 | 1 errors |
| 105 | /trends | 12 | -3 | 17/33 | 125 | 216 |  |
| 106 | /search | 28 | +11 | 28/43 | 150 | 349 | boot js-start 1726203, layout-mounted 1726349, hydrated 1726495, cache-read 1727560, core-ready 1728176, rows-prepared 1728321, search-index-idle 1728321, detail-filters-idle 1728321, last-intent 1728321, splash-hide 1728334, manifest 1730021, resolved 1730322, post-refresh-wait 1730847, leading-requested 1748330, last-pricing 1748455, leading-scoped 1749491, leading-page 1749491, pricing-ready 1750135, last-rows 1750135, rates-ready 1750719, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1146, pricing-yields 22, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37601, filter-yields 13, filter-ms 387, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 44 |
| 107 | /banks | 14 | -5 | 24/33 | 101 | 416 |  |
| 108 | /bank-behaviour | 12 | -3 | 21/35 | 89 | 437 |  |
| 109 | /bank-rates | 4383 | +4364 | 13/29 | 61 | 478 |  |
| 110 | /categories | 13 | -9 | 29/42 | 89 | 497 |  |
| 111 | /catalogue | 12 | -2 | 27/40 | 93 | 495 |  |
| 112 | /compare | 12 | -3 | 13/17 | 105 | 479 |  |
| 113 | /matches | 13 | -3 | 25/41 | 81 | 481 |  |
| 114 | /calculator | 102 | +39 | 21/30 | 101 | 292 | 1 errors |
| 115 | /projections | 3447 | -145 | 10/12 | 450 | 227 | 1 errors |
| 116 | /profile | 12 | -2 | 10/22 | 61 | 232 |  |
| 117 | /research | 15 | -4 | 20/32 | 61 | 328 |  |
| 118 | /rba | 16 | -2264 | 12/23 | 81 | 338 |  |
| 119 | /rba-response | 13 | -1 | 20/32 | 81 | 339 |  |
| 120 | /settings | 14 | 0 | 11/26 | 61 | 337 |  |
| 121 | /about | 12 | -2 | 11/25 | 57 | 337 |  |
| 122 | /terms | 12 | -3 | 12/25 | 57 | 344 |  |
| 123 | /privacy | 12 | -3 |  |  | 339 |  |
| 124 | /third-party-notices | 11 | -2 | 11/23 | 57 | 342 |  |
| 125 | /node | 14 | -8 | 25/42 | 117 | 405 | boot js-start 1839598, layout-mounted 1839761, hydrated 1839993, cache-read 1841064, core-ready 1841728, splash-hide 1841799, manifest 1843301, resolved 1843420, post-refresh-wait 1843566, rows-prepared 1935854, search-index-idle 1935854, detail-filters-idle 1935854, leading-requested 1935854, last-intent 1935854, pricing-ready 1936459, last-catalogue 1936459, details-cache-read 1939045, suitability-built 1939046, rates-ready 1939140, pricing-starts 1 |
| 126 | /passthrough | 14 | -8 | 6/7 | 150 | 421 |  |
| 127 | /calculation-receipt | 12 | -2 | 22/36 | 77 | 420 |  |
| 128 | /rate-receipt | 13 | 0 | 6/10 | 65 | 422 |  |
| 129 | warm resume | 1012 | +178 | 4/5 | 121 | 428 | start 536ms |
| 130 | cold relaunch | 3788 | -800 | 20/29 | 200 | 200 | 1 errors; start 3476ms |
| 131 | about | 13 | -1 | 11/21 | 73 | 203 |  |
| 132 | audit screen | 32 | -7 | 99/222 | 57 | 309 |  |
| 133 | audit 0 min | 0 | 0 | 18/23 | 97 | 521 |  |
| 134 | audit 1 min | 0 | 0 | 640/778 | 101 | 645 | 80 errors |
| 135 | audit 2 min | 0 |  | 555/666 | 97 | 761 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 288/325 | 97 | 794 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 723/888 | 101 | 893 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 359/448 | 89 | 905 | 76 errors |
| 139 | audit 7 min | 0 | 0 | 155/202 | 109 | 947 | 80 errors |
| 140 | audit 8 min | 0 | 0 | 671/799 | 105 | 892 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 388/430 | 97 | 947 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 780/955 | 97 | 1076 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 353/437 | 89 | 1046 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 157/191 | 109 | 1078 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 525/624 | 101 | 1107 | 80 errors |
| 146 | audit 16 min | 0 |  | 399/508 | 93 | 1080 | 80 errors |
| 147 | audit 18 min | 0 | 0 | 79/109 | 57 | 1093 |  |
| 148 | audit finished | 0 | 0 | 115/211 | 65 | 1171 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1176 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1181 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1171 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1172 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1169 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1177 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1171 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1171 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1174 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1172 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1175 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1173 |  |
| 161 | about for debug log | 14 | -3 | 18/32 | 65 | 1187 |  |
| 162 | debug log screen | 17 | -2 | 101/229 | 57 | 1039 |  |
| 163 | debug log uploaded | 0 | 0 | 25/33 | 97 | 1254 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(20687): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7506 for commandId: blur
```

## Errors

### 1 open app
```
12-14 06:05:02.339 E/australianrates(16308): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-14 06:10:52.183 E/australianrates(20687): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-14 06:12:26.873 E/FrameTracker(20687): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-14 06:12:28.751 E/FrameTracker(20687): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	... 19 more
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at B3.h.doFrame(SourceFile:1)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.os.Handler.handleCallback(Handler.java:958)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.os.Looper.loop(Looper.java:294)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.os.Looper.loopOnce(Looper.java:205)
12-14 06:12:38.709 E/unknown:MountItemDispatcher(20687): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-14 06:13:23.927 E/australianrates(22850): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-14 06:16:41.386 E/FrameTracker(22850): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 cold start
```
12-14 06:17:21.720 E/australianrates(26019): Not starting debugger since process cannot load the jdwp agent.
```

### 104 /tools
```
12-14 06:18:07.728 E/australianrates(26635): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /calculator
```
12-14 06:19:45.394 E/australianrates(27929): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /projections
```
12-14 06:20:01.262 E/australianrates(28172): Not starting debugger since process cannot load the jdwp agent.
```

### 130 cold relaunch
```
12-14 06:22:21.678 E/australianrates(30138): Not starting debugger since process cannot load the jdwp agent.
```

### 134 audit 1 min
```
12-14 06:23:27.270 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":7558.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":206.2,"liveStage:revision:verified:ms":50,"liveStage:Core asset:downloaded:ms":355.9,"liveStage:Core asset:hash-verified:ms":12.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":283,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":163.7,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":524,"liveStage:Details asset:downloaded:ms":981.4,"liveStage:Details asset:hash-verified:ms":24.2,"liveStage:Details asset:native-inflated-and-text-dec…
12-14 06:23:27.272 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:23:27.272 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:23:27.272 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:23:27.272 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:23:27.272 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:23:27.272 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:23:27.272 E/unknown:ReactNative(30138): _next@1:596500
```

### 135 audit 2 min
```
12-14 06:24:37.526 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"journey-market-warm","label":"Market (warm)","kind":"journey","status":"fail","durationMs":3134.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2384.3,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"market","journeyLabel":"Market","iteration":"warm","expectedPath":"/market","expectedSurface":"market.overview","navigationKind":"tab","forwardMs":2384.3,"firstReadyFrameObserved":true,"firstReadyFrameMs":2289.8605760000646,"backgroundSettleMs":415.4,"destinationReadinessMs":2289.9,"backgroundTasks":"RBA calendar, Bank response analysis","backMs":35,"firstBackMs":35,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backDestination":"/performanc…
12-14 06:24:37.533 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:24:37.533 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:24:37.533 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:24:37.533 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:24:37.533 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:24:37.533 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:24:37.533 E/unknown:ReactNative(30138): _next@1:596500
```

### 136 audit 4 min
```
12-14 06:25:58.486 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.route.rates.search.mortgage.scope.apply.0","label":"route.rates: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":8435.8,"metrics":{"journeyId":"route.rates.search.mortgage.scope.apply.0","journeyLabel":"route.rates: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.mortgage.scope.apply.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-40","renderRevisionAfter":"state-46","actionMs":99.6,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActio…
12-14 06:25:58.487 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:25:58.487 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:25:58.487 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:25:58.487 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:25:58.487 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:25:58.487 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:25:58.487 E/unknown:ReactNative(30138): _next@1:596500
```

### 137 audit 5 min
```
12-14 06:27:05.117 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.route.market.market.history.open","label":"route.market: market.history.open (first-pass)","kind":"journey","status":"fail","durationMs":3663.9,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"cold","passId":"first-pass","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"state-1","actionMs":2359,"preActionWaitMs":165,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repe…
12-14 06:27:05.119 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:27:05.119 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:27:05.119 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:27:05.119 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:27:05.119 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:27:05.119 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:27:05.119 E/unknown:ReactNative(30138): _next@1:596500
```

### 138 audit 6 min
```
12-14 06:28:26.149 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":959.9,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":201.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":107.4,"forwardWorkMs":107.4,"navigationCommitMs":0,"firstReadyFrameMs":107.4,"firstRead…
12-14 06:28:26.151 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:28:26.151 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:28:26.151 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:28:26.151 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:28:26.151 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:28:26.151 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:28:26.151 E/unknown:ReactNative(30138): _next@1:596500
```

### 139 audit 7 min
```
12-14 06:29:22.572 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":16274.2,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":359.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":68.2,"forwardWorkMs":68.2,"navigationCommitMs":0,"firstReadyFrameMs":68.2,"firstReadyFrameObserved":true,"readinessMs":68.2,"backgroundSettleMs":15845.6,"r…
12-14 06:29:22.573 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:29:22.573 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:29:22.573 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:29:22.573 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:29:22.573 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:29:22.573 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:29:22.573 E/unknown:ReactNative(30138): _next@1:596500
```

### 140 audit 8 min
```
12-14 06:30:34.632 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":9238.3,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":8576.6,"preActionWaitMs":0.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"ob…
12-14 06:30:34.634 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:30:34.634 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:30:34.634 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:30:34.634 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:30:34.634 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:30:34.634 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:30:34.634 E/unknown:ReactNative(30138): _next@1:596500
```

### 141 audit 10 min
```
12-14 06:31:48.784 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-first-pass.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (first-pass)","kind":"journey","status":"fail","durationMs":3599.7,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":129.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2782.1,"forwardWorkMs":2782.1,"navigationCommit…
12-14 06:31:48.786 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:31:48.786 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:31:48.786 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:31:48.786 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:31:48.786 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:31:48.786 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:31:48.786 E/unknown:ReactNative(30138): _next@1:596500
```

### 142 audit 11 min
```
12-14 06:33:25.333 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-repeat.route.market.market.open","label":"route.market: market.open (repeat)","kind":"journey","status":"fail","durationMs":3515.1,"metrics":{"journeyId":"route.market.market.open","journeyLabel":"route.market: market.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.open","depth":0,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":146.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2712.5,"forwardWorkMs":2712.5,"navigationCommitMs":0,"firstReadyFrameMs":2712.5,"firstReadyFrameObserved":true,"readinessMs":2712.5,"backgroundSettleMs":655.2,…
12-14 06:33:25.334 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:33:25.334 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:33:25.334 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:33:25.334 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:33:25.334 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:33:25.334 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:33:25.334 E/unknown:ReactNative(30138): _next@1:596500
```

### 143 audit 12 min
```
12-14 06:34:44.616 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3910.5,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":390.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":41.7,"forwardWorkMs":41.7,"navigationCommitMs":0,"firstReadyFrameMs":41.6,"firstReadyFrameObserved":true,"re…
12-14 06:34:44.618 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:34:44.618 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:34:44.618 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:34:44.618 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:34:44.618 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:34:44.618 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:34:44.618 E/unknown:ReactNative(30138): _next@1:596500
```

### 144 audit 13 min
```
12-14 06:35:56.799 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1381.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Coastline%20Bank%7C34%7CRESIDENTIAL_MORTGAGES%7COptions%20Home%20Loan","expectedPath":"/product/Coastline%20Bank%7C34%7CRESIDENTIAL_MORTGAGES%7COptions%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:2:0:0","actionResultEvidence":"{\…
12-14 06:35:56.801 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:35:56.801 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:35:56.801 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:35:56.801 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:35:56.801 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:35:56.801 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:35:56.801 E/unknown:ReactNative(30138): _next@1:596500
```

### 145 audit 15 min
```
12-14 06:37:01.583 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":10068.3,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-11:29125221865a…:3:2:0:0","renderRevisionAfter":"2026-12-11:29125221865a…:3:0:0:0","actionMs":9233.1,"preActionWaitMs":181.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedA…
12-14 06:37:01.584 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:37:01.584 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:37:01.584 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:37:01.584 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:37:01.584 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:37:01.584 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:37:01.584 E/unknown:ReactNative(30138): _next@1:596500
```

### 146 audit 16 min
```
12-14 06:38:04.633 E/ReactNativeJS(30138): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxmvzaev-afaa90d15fd9e239","check":{"id":"deep-repeat.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (repeat)","kind":"journey","status":"fail","durationMs":5072.6,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":168.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1645.4,"forwardWorkMs":1645.4,"navigationCommitMs":1645,"firstReadyFrameMs":0.5,"firstRe…
12-14 06:38:04.634 E/unknown:ReactNative(30138): ?anon_0_@1:3833846
12-14 06:38:04.634 E/unknown:ReactNative(30138): ?anon_0_@1:3839651
12-14 06:38:04.634 E/unknown:ReactNative(30138): SyntheticError@1:164588
12-14 06:38:04.634 E/unknown:ReactNative(30138): Wrapper@1:165103
12-14 06:38:04.634 E/unknown:ReactNative(30138): _callSuper@1:149976
12-14 06:38:04.634 E/unknown:ReactNative(30138): _construct@1:165451
12-14 06:38:04.634 E/unknown:ReactNative(30138): _next@1:596500
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 6 / 84 | 6 / 591 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 331, bank response unavailable 9
CDR values within rate type and published term: value present 4859, value absent 39, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 24, source payment unverified 576, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

