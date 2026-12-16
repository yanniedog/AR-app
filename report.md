# App explorer: 1.0.546 (602)

**Real-use session ATTENTION vs 1.0.545: 0 broken, 7 friction, 3 slower**

- Friction: Nothing to read for 9.5 s on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "start search from rates" content 0.0 s to 2.6 s
- Slower: "start compare from rates" content 0.0 s to 2.0 s
- Slower: "open a priced matching account" content 3.4 s to 6.3 s

**Initial Rates readiness:** 31.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 4.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 163 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 21
Baseline 1.0.545
**Audit live: outcome failed | 968 s | audit log 894765 bytes (audit-log.txt) https://paste.c-net.org/d6960f0d-8a61-fc3d-b1f1-f18e7ad149d6 | debug log 6071283 bytes read from host https://paste.c-net.org/5f81749c-6a1a-fdc2-e1c9-eebd92be21fa**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17721 | -6270 | 169/441 | 61 | 417 | 14 errors; start 2172ms |
| 2 | open Rates from Market | 2843 | -4059 | 42/83 | 73 | 492 |  |
| 3 | open product | 29 | -13 | 13/30 | 73 | 507 | boot js-start 919825, layout-mounted 920419, cache-read 920509, hydrated 920733, splash-hide 920733, manifest 926983, resolved 927296, core-fetched 929991, core-saved 930461, details-start 930811, details-fetched 935550, suitability-built 936403, post-refresh-wait 937052, rows-prepared 944908, search-index-idle 944908, detail-filters-idle 944908, leading-requested 944908, last-intent 944908, last-pricing 945122, leading-scoped 946534, leading-page 946534, pricing-ready 951098, last-rows 951098, rates-ready 951258, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 123, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5625, filter-runs 1, filter-rows 12794, filter-yields 2, filter-ms 47, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 17 |
| 4 | scroll product | 729 | -28 | 29/74 | 61 | 527 |  |
| 5 | scroll open fees and features | 739 | -64 | 19/69 | 53 | 490 |  |
| 6 | scroll open eligibility and constraints | 713 | -82 | 19/65 | 53 | 490 |  |
| 7 | scroll product sources | 741 | -49 | 38/104 | 57 | 599 |  |
| 8 | scroll past attributes to history | 753 | -15 | 27/64 | 61 | 653 |  |
| 9 | back to rates | 26 | -2279 | 15/23 | 61 | 629 |  |
| 10 | scroll rates 1 | 759 | -2736 | 33/66 | 61 | 656 |  |
| 11 | scroll rates 2 | 752 | +1 | 22/54 | 61 | 682 |  |
| 12 | scroll rates back | 692 | -2 |  |  | 676 |  |
| 13 | restore rates list after scrolls | 10 | -6 | 11/27 | 48 | 693 |  |
| 14 | open lenders | 26 | -19 | 19/25 | 93 | 689 |  |
| 15 | scroll lenders | 949 | +69 | 20/26 | 113 | 688 |  |
| 16 | back from lenders | 4539 | -2833 | 9/11 | 85 | 689 |  |
| 17 | switch to savings and see a priced account | 30 | -2941 | 16/35 | 69 | 706 |  |
| 18 | open savings published catalogue from rates | 26 | -20 | 15/36 | 77 | 709 |  |
| 19 | back from savings catalogue | 31 | -22 | 19/36 | 85 | 724 |  |
| 20 | switch to term deposits and see a priced offer | 29 | -4381 | 24/53 | 65 | 747 |  |
| 21 | open td published catalogue from rates | 24 | -20 | 19/40 | 69 | 736 |  |
| 22 | back from td catalogue | 29 | -14 | 16/34 | 73 | 761 |  |
| 23 | switch to home loans | 28 | -2383 | 8/15 | 48 | 741 |  |
| 24 | open filters | 32 | -18 | 21/29 | 113 | 726 |  |
| 25 | close filters | 28 | -12 | 7/8 | 101 | 726 |  |
| 26 | open market from rates changes | 26 | -16 | 20/46 | 48 | 729 |  |
| 27 | return to rates after changes | 26 | -17 | 17/23 | 85 | 733 |  |
| 28 | open market | 30 | -26 | 16/33 | 61 | 733 |  |
| 29 | open bank behaviour | 29 | -20 | 20/36 | 85 | 745 |  |
| 30 | compare responses to cuts | 29 | -48 | 7/15 | 40 | 741 |  |
| 31 | return from bank behaviour | 28 | -15 | 19/35 | 65 | 740 |  |
| 32 | open bank response fact sheet | 28 | -2741 | 27/59 | 65 | 746 |  |
| 33 | verify and dismiss native bank response share | 11 | -5 | 10/23 | 105 | 743 |  |
| 34 | return from bank response fact sheet | 32 | -22 | 10/26 | 61 | 744 |  |
| 35 | open rba | 2359 | -345 | 41/77 | 48 | 758 |  |
| 36 | scroll rba | 708 | -183 | 23/64 | 61 | 751 |  |
| 37 | back from rba | 28 | -17 | 7/22 | 48 | 752 |  |
| 38 | collapse market movers before sharing | 25 | -17 | 6/15 | 42 | 750 |  |
| 39 | open customer benefit ranks | 28 | -15 | 6/16 | 61 | 752 |  |
| 40 | collapse customer benefit before sharing | 27 | -18 | 5/16 | 36 | 750 |  |
| 41 | verify and dismiss native Market changes share | 9 | -9 | 17/62 | 57 | 753 |  |
| 42 | scroll market | 727 | -112 | 15/46 | 57 | 752 |  |
| 43 | open saved | 24 | -21 | 9/34 | 48 | 752 |  |
| 44 | open saved bonus planner | 28 | -30 | 4/15 | 34 | 751 |  |
| 45 | inspect savings switch costs | 29 | -15 | 8/14 | 48 | 753 |  |
| 46 | collapse savings switch costs | 27 | -17 | 3/16 | 34 | 753 |  |
| 47 | return to rates | 26 | -15 | 11/22 | 65 | 758 |  |
| 48 | verify Income Plus rate history | 66 | -4781 | 46/106 | 65 | 338 | 1 errors |
| 49 | start category switch | 9 | -73 | 47/108 | 69 | 398 |  |
| 50 | open term deposits | 30 | -3282 | 21/54 | 53 | 466 | boot js-start 1265251, layout-mounted 1265535, hydrated 1266365, cache-read 1267222, core-ready 1267723, splash-hide 1267888, manifest 1269192, resolved 1270111, details-cache-read 1273898, suitability-built 1273899, post-refresh-wait 1273982, rows-prepared 1275714, search-index-idle 1275714, detail-filters-idle 1275714, leading-requested 1275714, last-intent 1275714, last-pricing 1276212, leading-scoped 1278192, leading-page 1278192, pricing-ready 1282003, last-rows 1282003, rates-ready 1282988, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 108, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6376, filter-yields 4, pricing-scope-ms 5148, filter-ms 367, sort-runs 1, sort-rows 3203, sort-yields 2, sort-ms 44 |
| 51 | verify term deposit rates | 731 | -22 | 26/68 | 57 | 484 |  |
| 52 | inspect term deposit quote | 2174 | -7024 | 16/37 | 57 | 496 |  |
| 53 | return from term deposit quote | 34 | -11 | 10/26 | 48 | 505 |  |
| 54 | restore home loans | 32 | -4378 | 26/50 | 65 | 557 |  |
| 55 | start search from rates | 14 | -7 | 13/23 | 42 | 582 |  |
| 56 | open savings search | 28 | -24 | 16/38 | 61 | 587 |  |
| 57 | inspect savings quote | 29 | -21 | 16/36 | 57 | 589 |  |
| 58 | return from savings quote | 29 | -11 | 9/25 | 48 | 585 |  |
| 59 | search Macquarie | 118 | +41 | 49/63 | 117 | 603 |  |
| 60 | verify Macquarie result | 11 | -5 | 12/14 | 16 | 593 | 1 errors |
| 61 | clear query and restore results | 25 | -26 | 13/27 | 65 | 607 | 1 errors |
| 62 | return from savings search | 27 | -50 | 12/21 | 48 | 633 |  |
| 63 | start filter rollback | 12 | -6 | 14/31 | 44 | 658 | 29 errors |
| 64 | open mortgage filter draft | 28 | -18 | 21/27 | 129 | 620 |  |
| 65 | select fixed in draft | 44 | -5 | 13/14 | 105 | 625 |  |
| 66 | discard unsaved filter draft | 33 | -10 | 7/9 | 97 | 638 |  |
| 67 | verify fixed was not applied | 33 | -9 | 22/30 | 121 | 635 |  |
| 68 | close verified filter draft | 33 | -10 | 11/13 | 121 | 636 |  |
| 69 | start save from rates | 9 | -6 | 1/1 | 16 | 629 |  |
| 70 | open unsaved rate | 28 | -14 | 11/34 | 61 | 641 |  |
| 71 | save a rate | 29 | -16 | 21/26 | 150 | 634 |  |
| 72 | keep alerts off | 25 | -17 | 5/5 | 73 | 634 |  |
| 73 | leave saved product | 30 | -24 | 9/28 | 61 | 639 |  |
| 74 | restart with a saved rate | 10225 | +3222 | 78/216 | 65 | 263 | 1 errors; start 4023ms |
| 75 | verify saved rate after restart | 30 | -22 | 17/49 | 85 | 213 |  |
| 76 | dismiss update before saved product | 10 | -6 |  |  | 333 |  |
| 77 | open product from saved rates | 27 | -21 | 12/27 | 97 | 392 |  |
| 78 | remove saved rate | 41 | -15 | 6/17 | 32 | 406 |  |
| 79 | leave removed product | 34 | -10 | 12/26 | 53 | 432 |  |
| 80 | follow browse rates recovery | 4366 | -9499 | 42/90 | 61 | 523 |  |
| 81 | start compare from rates | 10 | -12 | 11/24 | 48 | 537 | boot js-start 1393719, layout-mounted 1393994, hydrated 1394139, cache-read 1395612, core-ready 1396084, splash-hide 1396149, manifest 1399422, resolved 1402092, post-refresh-wait 1402165, details-cache-read 1436947, suitability-built 1436948, rows-prepared 1447319, search-index-idle 1447319, detail-filters-idle 1447319, leading-requested 1447319, last-intent 1447319, last-pricing 1448238, leading-scoped 1449104, leading-page 1449104, pricing-ready 1453935, last-rows 1453935, rates-ready 1454151, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 121, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5434, filter-runs 2, filter-rows 37741, filter-yields 5, filter-ms 95, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 18 |
| 82 | enter selection mode | 30 | -24 | 7/16 | 48 | 579 |  |
| 83 | select first comparison rate | 29 | -26 | 10/16 | 46 | 576 |  |
| 84 | select second comparison rate | 29 | -26 | 7/17 | 48 | 584 |  |
| 85 | open two-rate comparison | 28 | -51 | 17/38 | 77 | 600 |  |
| 86 | return from two-rate comparison | 32 | -17 | 17/33 | 61 | 625 |  |
| 87 | open savings profile | 15 | -4530 | 10/27 | 61 | 627 |  |
| 88 | open savings features | 26 | -15 | 22/24 | 150 | 628 |  |
| 89 | require Card access | 26 | -18 | 12/15 | 48 | 636 |  |
| 90 | require PayID | 4286 | -11475 | 9/14 | 69 | 621 |  |
| 91 | require Unlimited transactions | 30 | -23 | 13/16 | 77 | 614 |  |
| 92 | require Bill payment | 4361 | -9209 | 12/17 | 81 | 635 |  |
| 93 | save four savings features | 28 | -15 | 13/17 | 101 | 650 |  |
| 94 | open savings rate kinds | 6467 | -7014 | 25/31 | 121 | 643 |  |
| 95 | choose ongoing savings | 27 | -20 | 15/19 | 97 | 650 |  |
| 96 | reconcile saved savings matches | 2228 | -6999 | 24/60 | 61 | 658 |  |
| 97 | narrow saved accounts to an empty search | 91 | -78 | 72/99 | 129 | 661 |  |
| 98 | reset empty savings view | 34 | -12 | 15/24 | 61 | 650 |  |
| 99 | open a priced matching account | 4262 | +4216 | 26/44 | 48 | 650 | 1 errors |
| 100 | restore audit profile | 10 | -6 | 11/31 | 48 | 643 |  |
| 101 | clear audit requirements | 25 | -17 | 25/67 | 61 | 645 |  |
| 102 | leave savings profile | 8535 | -4948 | 8/27 | 48 | 656 |  |
| 103 | restore home loans rates | 12 | -34 | 45/99 | 61 | 676 |  |
| 104 | cold start | 3040 | -1957 | 23/48 | 81 | 255 | 1 errors; start 2790ms |
| 105 | /browse | 14 | -7 | 20/32 | 65 | 459 | boot js-start 1588942, layout-mounted 1589090, hydrated 1589090, cache-read 1590041, core-ready 1590537, splash-hide 1590612, manifest 1591694, resolved 1591978, post-refresh-wait 1592080, rows-prepared 1599886, search-index-idle 1599886, detail-filters-idle 1599886, leading-requested 1599886, last-intent 1599886, last-pricing 1600159, leading-scoped 1600682, leading-page 1600682, pricing-ready 1601053, last-rows 1601053, rates-ready 1601180, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 696, filter-runs 1, filter-rows 12794, filter-yields 2, filter-ms 48, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 19 |
| 106 | /watchlist | 11 | -8 | 7/21 | 34 | 466 |  |
| 107 | /market | 4282 | +4264 | 14/35 | 48 | 520 |  |
| 108 | /tools | 3643 | +3625 | 17/28 | 250 | 299 | 1 errors |
| 109 | /trends | 10 | -4 | 11/28 | 48 | 229 |  |
| 110 | /search | 12 | -5 | 30/51 | 97 | 462 | boot js-start 1628975, layout-mounted 1629112, hydrated 1629112, cache-read 1630120, core-ready 1630619, rows-prepared 1630813, search-index-idle 1630813, detail-filters-idle 1630813, last-intent 1630813, splash-hide 1630816, manifest 1632663, resolved 1634186, post-refresh-wait 1634414, leading-requested 1651392, last-pricing 1651586, leading-scoped 1652489, leading-page 1652489, pricing-ready 1652968, last-rows 1652968, rates-ready 1653095, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1060, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 62, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 17 |
| 111 | /banks | 11 | -9 | 23/38 | 89 | 524 |  |
| 112 | /bank-behaviour | 10 | -7 | 20/37 | 97 | 564 |  |
| 113 | /bank-rates | 14 | -1 | 13/30 | 61 | 587 |  |
| 114 | /categories | 11 | -8 | 26/47 | 77 | 611 |  |
| 115 | /catalogue | 12 | -7 | 27/45 | 81 | 595 |  |
| 116 | /compare | 9 | -7 | 15/20 | 77 | 590 |  |
| 117 | /matches | 10 | -12 | 23/45 | 65 | 594 |  |
| 118 | /calculator | 5549 | +5490 | 18/29 | 133 | 314 | 1 errors |
| 119 | /projections | 3029 | -736 | 10/12 | 600 | 309 | 1 errors |
| 120 | /profile | 9 | -7 | 6/26 | 61 | 245 |  |
| 121 | /research | 10 | -8 | 14/32 | 48 | 340 |  |
| 122 | /rba | 9 | -2306 | 9/24 | 65 | 348 |  |
| 123 | /rba-response | 10 | -7 | 13/35 | 53 | 343 |  |
| 124 | /settings | 10 | -6 | 8/27 | 48 | 347 |  |
| 125 | /about | 9 | -8 | 7/28 | 46 | 348 |  |
| 126 | /terms | 9 | -8 | 8/27 | 48 | 354 |  |
| 127 | /privacy | 10 | -6 |  |  | 349 |  |
| 128 | /third-party-notices | 10 | -6 | 9/27 | 57 | 352 |  |
| 129 | /node | 2138 | -2333 | 23/49 | 105 | 499 | boot js-start 1739954, layout-mounted 1740069, hydrated 1740226, cache-read 1741141, core-ready 1741646, splash-hide 1741699, manifest 1742828, resolved 1742887, post-refresh-wait 1743017, rows-prepared 1832098, search-index-idle 1832098, detail-filters-idle 1832098, leading-requested 1832098, last-intent 1832098, pricing-ready 1832812, last-catalogue 1832812, details-cache-read 1836308, suitability-built 1836308, rates-ready 1836395, pricing-starts 1 |
| 130 | /passthrough | 2173 | +2149 | 26/64 | 65 | 507 |  |
| 131 | /calculation-receipt | 10 | -2285 | 10/27 | 53 | 514 |  |
| 132 | /rate-receipt | 9 | -10 | 3/10 | 61 | 525 |  |
| 133 | warm resume | 796 | -263 | 3/4 | 65 | 521 | start 314ms |
| 134 | cold relaunch | 5629 | -3323 | 19/44 | 61 | 255 | 1 errors; start 2665ms |
| 135 | about | 9 | -15 | 5/24 | 48 | 206 |  |
| 136 | audit screen | 25 | -25 | 71/241 | 46 | 327 |  |
| 137 | audit 0 min | 0 | 0 | 22/28 | 69 | 813 |  |
| 138 | audit 2 min | 0 |  | 1297/1710 | 85 | 1058 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 798/1053 | 81 | 1167 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 276/365 | 77 | 1274 | 57 errors |
| 141 | audit 6 min | 0 |  | 201/276 | 85 | 1201 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 882/1135 | 85 | 1226 | 80 errors |
| 143 | audit 9 min | 0 |  | 702/926 | 89 | 1308 | 80 errors |
| 144 | audit 11 min | 0 | 0 | 395/532 | 81 | 1430 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 193/255 | 89 | 1347 | 80 errors |
| 146 | audit 14 min | 0 |  | 778/1072 | 85 | 1368 | 80 errors |
| 147 | audit 15 min | 0 | 0 | 159/218 | 32 | 1382 |  |
| 148 | audit finished | 0 | 0 | 81/248 | 48 | 1435 |  |
| 149 | audit result 1 | 0 | 0 |  |  | 1441 |  |
| 150 | audit result 2 | 0 | 0 |  |  | 1431 |  |
| 151 | audit result 3 | 0 | 0 |  |  | 1429 |  |
| 152 | audit result 4 | 0 | 0 |  |  | 1432 |  |
| 153 | audit result 5 | 0 | 0 |  |  | 1430 |  |
| 154 | audit result 6 | 0 | 0 |  |  | 1438 |  |
| 155 | audit result 7 | 0 | 0 |  |  | 1433 |  |
| 156 | audit result 8 | 0 | 0 |  |  | 1435 |  |
| 157 | audit result 9 | 0 | 0 |  |  | 1433 |  |
| 158 | audit result 10 | 0 | 0 |  |  | 1436 |  |
| 159 | audit result 11 | 0 | 0 |  |  | 1434 |  |
| 160 | audit result 12 | 0 | 0 |  |  | 1434 |  |
| 161 | about for debug log | 11 | -9 | 13/33 | 48 | 1454 |  |
| 162 | debug log screen | 15 | -7 | 51/259 | 34 | 1459 |  |
| 163 | debug log uploaded | 0 | 0 | 24/34 | 97 | 1439 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(20906): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7994 for commandId: blur
```

## Errors

### 1 open app
```
12-16 15:52:19.722 E/australianrates(16260): Not starting debugger since process cannot load the jdwp agent.
12-16 15:52:36.763 E/ReactNativeJS(16260): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-16 15:52:36.764 E/unknown:ReactNative(16260): ?anon_0_@1:2810287
12-16 15:52:36.764 E/unknown:ReactNative(16260): SyntheticError@1:165175
12-16 15:52:36.764 E/unknown:ReactNative(16260): Wrapper@1:165690
12-16 15:52:36.764 E/unknown:ReactNative(16260): _callSuper@1:150554
12-16 15:52:36.764 E/unknown:ReactNative(16260): _construct@1:166038
12-16 15:52:36.764 E/unknown:ReactNative(16260): _next@1:597175
```

### 48 verify Income Plus rate history
```
12-16 15:58:05.331 E/australianrates(20906): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-16 15:59:19.277 E/FrameTracker(20906): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 61 clear query and restore results
```
12-16 15:59:21.181 E/FrameTracker(20906): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	... 19 more
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at B3.h.doFrame(SourceFile:1)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.os.Looper.loop(Looper.java:294)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 15:59:29.356 E/unknown:MountItemDispatcher(20906): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-16 16:00:13.725 E/australianrates(23014): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-16 16:02:52.805 E/FrameTracker(23014): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-16 16:03:29.405 E/australianrates(26070): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-16 16:04:09.631 E/australianrates(26673): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-16 16:05:41.180 E/australianrates(27946): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-16 16:06:00.533 E/australianrates(28225): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-16 16:08:19.770 E/australianrates(30201): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-16 16:09:24.292 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9430.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":2191.9,"liveStage:revision:verified:ms":68.1,"liveStage:Core asset:downloaded:ms":248,"liveStage:Core asset:hash-verified:ms":16.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":257.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":189.9,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":416.6,"liveStage:Details asset:downloaded:ms":1541.4,"liveStage:Details asset:hash-verified:ms":57.7,"liveStage:Details asset:native-inflated-and-…
12-16 16:09:24.293 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:09:24.293 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:09:24.293 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:09:24.293 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:09:24.293 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:09:24.293 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:09:24.293 E/unknown:ReactNative(30201): _next@1:597175
```

### 139 audit 4 min
```
12-16 16:11:54.241 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10021.9,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":629.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":620.3,"firstReadyFrameObserved":false,"readinessMs":8767.5,"backgroun…
12-16 16:11:54.242 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:11:54.242 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:11:54.242 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:11:54.242 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:11:54.242 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:11:54.242 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:11:54.242 E/unknown:ReactNative(30201): _next@1:597175
```

### 140 audit 5 min
```
12-16 16:13:39.269 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-first-pass.route.moves.moves.open","label":"route.moves: moves.open (first-pass)","kind":"journey","status":"fail","durationMs":1001.8,"metrics":{"journeyId":"route.moves.moves.open","journeyLabel":"route.moves: moves.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.open","depth":0,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":51.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":353,"forwardWorkMs":353,"navigationCommitMs":0,"firstReadyFrameMs":353,"firstReadyFrameObserved":true,"readinessMs":353,"backgroundSettleMs":…
12-16 16:13:39.270 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:13:39.270 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:13:39.270 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:13:39.270 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:13:39.270 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:13:39.270 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:13:39.270 E/unknown:ReactNative(30201): _next@1:597175
```

### 141 audit 6 min
```
12-16 16:14:23.769 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1299.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/La%20Trobe%20Financial%7CResidential%20Full%20Doc%7CRESIDENTIAL_MORTGAGES%7CResidential%20Full%20Doc","expectedPath":"/product/La%20Trobe%20Financial%7CResidential%20Full%20Doc%7CRESIDENTIAL_MORTGAGES%7CResidential%20Full%20Doc","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","render…
12-16 16:14:23.770 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:14:23.770 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:14:23.770 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:14:23.770 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:14:23.770 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:14:23.770 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:14:23.770 E/unknown:ReactNative(30201): _next@1:597175
```

### 142 audit 8 min
```
12-16 16:15:22.552 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":7273.5,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6616.2,"preActionWaitMs":0.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1…
12-16 16:15:22.553 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:15:22.553 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:15:22.553 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:15:22.553 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:15:22.553 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:15:22.553 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:15:22.553 E/unknown:ReactNative(30201): _next@1:597175
```

### 143 audit 9 min
```
12-16 16:17:30.145 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":1434.7,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":42,"actionRevisionAfter":43,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-29","actionMs":92.1,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-16 16:17:30.146 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:17:30.146 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:17:30.146 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:17:30.146 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:17:30.146 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:17:30.146 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:17:30.146 E/unknown:ReactNative(30201): _next@1:597175
```

### 144 audit 11 min
```
12-16 16:19:04.553 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-repeat.sample.catalogue.4.product.open","label":"sample.catalogue.4: product.open (repeat)","kind":"journey","status":"fail","durationMs":1668.7,"metrics":{"journeyId":"sample.catalogue.4.product.open","journeyLabel":"sample.catalogue.4: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Defence%20Bank%7C122%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCadet%20Saver","expectedPath":"/product/Defence%20Bank%7C122%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCadet%20Saver","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":563.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"f…
12-16 16:19:04.554 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:19:04.554 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:19:04.554 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:19:04.554 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:19:04.554 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:19:04.554 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:19:04.554 E/unknown:ReactNative(30201): _next@1:597175
```

### 145 audit 12 min
```
12-16 16:20:11.536 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1350.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/La%20Trobe%20Financial%7CResidential%20Full%20Doc%7CRESIDENTIAL_MORTGAGES%7CResidential%20Full%20Doc","expectedPath":"/product/La%20Trobe%20Financial%7CResidential%20Full%20Doc%7CRESIDENTIAL_MORTGAGES%7CResidential%20Full%20Doc","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfte…
12-16 16:20:11.537 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:20:11.537 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:20:11.537 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:20:11.537 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:20:11.537 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:20:11.537 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:20:11.537 E/unknown:ReactNative(30201): _next@1:597175
```

### 146 audit 14 min
```
12-16 16:21:05.252 E/ReactNativeJS(30201): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqbsi5t-e60d4aebe941e931","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":7397.4,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":6744.6,"preActionWaitMs":0.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observed…
12-16 16:21:05.253 E/unknown:ReactNative(30201): ?anon_0_@1:3892326
12-16 16:21:05.253 E/unknown:ReactNative(30201): ?anon_0_@1:3898131
12-16 16:21:05.253 E/unknown:ReactNative(30201): SyntheticError@1:165175
12-16 16:21:05.253 E/unknown:ReactNative(30201): Wrapper@1:165690
12-16 16:21:05.253 E/unknown:ReactNative(30201): _callSuper@1:150554
12-16 16:21:05.253 E/unknown:ReactNative(30201): _construct@1:166038
12-16 16:21:05.253 E/unknown:ReactNative(30201): _next@1:597175
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 54
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

