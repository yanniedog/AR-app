# App explorer: 1.0.545 (601)

**Real-use session ATTENTION vs 1.0.538: 0 broken, 12 friction, 41 slower**

- Friction: Spinner 18.2 s on "open app"
- Friction: Nothing to read for 9.0 s on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 6.9 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.5 s after "follow browse rates recovery"
- Friction: No reaction for at least 13.5 s after "require PayID"
- Friction: No reaction for at least 11.4 s after "require Bill payment"
- Friction: No reaction for at least 11.2 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.3 s after "leave savings profile"
- Slower: Dropped frames 62% to 79% on "open app"
- Slower: Dropped frames 68% to 86% on "open Rates from Market"
- Slower: Dropped frames 48% to 77% on "scroll product"
- Slower: Dropped frames 52% to 72% on "scroll open fees and features"
- Slower: Dropped frames 49% to 78% on "scroll open eligibility and constraints"
- Slower: Dropped frames 50% to 78% on "scroll product sources"
- Slower: Dropped frames 54% to 80% on "scroll past attributes to history"
- Slower: Dropped frames 59% to 81% on "scroll rates 1"
- Slower: Dropped frames 62% to 77% on "scroll rates 2"
- Slower: Dropped frames 45% to 68% on "restore rates list after scrolls"
- Slower: Dropped frames 72% to 96% on "open lenders"
- Slower: Dropped frames 59% to 85% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 55% to 80% on "open market from rates changes"
- Slower: Dropped frames 43% to 76% on "open market"
- Slower: Dropped frames 61% to 78% on "open bank response fact sheet"
- Slower: Dropped frames 74% to 94% on "open rba"
- Slower: Dropped frames 52% to 77% on "scroll rba"
- Slower: Dropped frames 46% to 80% on "scroll market"
- Slower: Dropped frames 48% to 72% on "open saved"
- Slower: Dropped frames 50% to 78% on "return to rates"
- Slower: Dropped frames 62% to 80% on "start category switch"
- Slower: "start category switch" content 0.0 s to 3.3 s
- Slower: Dropped frames 57% to 81% on "open term deposits"
- Slower: Dropped frames 56% to 74% on "inspect term deposit quote"
- Slower: Dropped frames 60% to 75% on "start search from rates"
- Slower: Dropped frames 63% to 82% on "open savings search"
- Slower: Dropped frames 58% to 75% on "return from savings quote"
- Slower: Dropped frames 57% to 80% on "start filter rollback"
- Slower: Dropped frames 68% to 93% on "open mortgage filter draft"
- Slower: Dropped frames 56% to 72% on "verify saved rate after restart"
- Slower: "follow browse rates recovery" content 6.0 s to 13.7 s
- Slower: Dropped frames 58% to 74% on "start compare from rates"
- Slower: Dropped frames 54% to 71% on "open savings profile"
- Slower: "open savings profile" content 0.0 s to 7.5 s
- Slower: Dropped frames 47% to 79% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 7.5 s to 11.3 s
- Slower: Dropped frames 70% to 88% on "reset empty savings view"
- Slower: Dropped frames 54% to 80% on "open a priced matching account"
- Slower: Dropped frames 48% to 68% on "leave savings profile"
- Slower: Dropped frames 69% to 89% on "restore home loans rates"
- Slower: "restore home loans rates" content 0.0 s to 2.8 s

**Initial Rates readiness:** 110.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 9.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode full | 165 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 20
Baseline 1.0.538
**Audit live: outcome failed | 1022 s | audit log 864630 bytes (audit-log.txt) https://paste.c-net.org/db21369b-3ebc-c05a-bf8b-1a797f20989c | debug log 5285036 bytes read from host https://paste.c-net.org/0a832bb0-5da1-c196-8740-85ecbd7b15b7**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 23991 | +10546 | 229/289 | 101 | 430 | 1 errors; start 2953ms |
| 2 | open Rates from Market | 6902 | +6867 | 151/176 | 101 | 457 |  |
| 3 | open product | 42 | +8 | 18/29 | 93 | 532 |  |
| 4 | scroll product | 757 | +20 | 34/44 | 97 | 540 |  |
| 5 | scroll open fees and features | 803 | +13 | 42/58 | 85 | 535 |  |
| 6 | scroll open eligibility and constraints | 795 | -3 | 38/49 | 85 | 509 |  |
| 7 | scroll product sources | 790 | +46 | 56/72 | 93 | 552 |  |
| 8 | scroll past attributes to history | 768 | -18 | 36/45 | 97 | 629 |  |
| 9 | back to rates | 2305 | +2272 | 16/21 | 97 | 633 |  |
| 10 | scroll rates 1 | 3495 | +2744 | 50/62 | 85 | 618 | boot js-start 989304, layout-mounted 989970, cache-read 990072, hydrated 990204, splash-hide 990204, manifest 991673, resolved 992080, core-fetched 999835, core-saved 1000812, details-start 1001162, details-fetched 1009553, suitability-built 1011054, post-refresh-wait 1012158, rows-prepared 1020183, search-index-idle 1020183, detail-filters-idle 1020183, leading-requested 1020183, last-intent 1020183, last-pricing 1020713, leading-scoped 1026978, leading-page 1026978, details-saved 1031638, refresh-done 1035998, pricing-ready 1099019, last-rows 1099019, rates-ready 1099310, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 311, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 23139, filter-runs 1, filter-rows 12748, filter-yields 4, filter-ms 94, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 37 |
| 11 | scroll rates 2 | 751 | -4789 | 34/44 | 89 | 620 |  |
| 12 | scroll rates back | 694 | +2 |  |  | 615 |  |
| 13 | restore rates list after scrolls | 16 | +4 | 28/41 | 73 | 647 |  |
| 14 | open lenders | 45 | +11 | 22/23 | 200 | 638 |  |
| 15 | scroll lenders | 880 | -7 | 20/21 | 150 | 637 |  |
| 16 | back from lenders | 7372 | +737 | 8/9 | 200 | 649 |  |
| 17 | switch to savings and see a priced account | 2971 | +2939 | 42/54 | 97 | 656 |  |
| 18 | open savings published catalogue from rates | 46 | +9 | 22/32 | 105 | 655 |  |
| 19 | back from savings catalogue | 53 | +12 | 20/28 | 101 | 675 |  |
| 20 | switch to term deposits and see a priced offer | 4410 | +4371 | 78/92 | 97 | 700 |  |
| 21 | open td published catalogue from rates | 44 | +5 | 24/36 | 113 | 687 |  |
| 22 | back from td catalogue | 43 | +1 | 20/26 | 113 | 706 |  |
| 23 | switch to home loans | 2411 | +60 | 8/12 | 69 | 745 |  |
| 24 | open filters | 50 | +12 | 24/26 | 150 | 743 |  |
| 25 | close filters | 40 | +5 | 8/9 | 150 | 743 |  |
| 26 | open market from rates changes | 42 | +5 | 36/45 | 89 | 753 |  |
| 27 | return to rates after changes | 43 | +11 | 16/22 | 97 | 763 |  |
| 28 | open market | 56 | +10 | 25/33 | 101 | 766 |  |
| 29 | open bank behaviour | 49 | +8 | 20/31 | 97 | 784 |  |
| 30 | compare responses to cuts | 77 | +40 | 9/13 | 77 | 782 |  |
| 31 | return from bank behaviour | 43 | +2 | 23/28 | 109 | 780 |  |
| 32 | open bank response fact sheet | 2769 | +2726 | 47/60 | 89 | 789 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 14/20 | 200 | 731 |  |
| 34 | return from bank response fact sheet | 54 | +21 | 13/21 | 69 | 728 |  |
| 35 | open rba | 2704 | +136 | 85/90 | 77 | 736 |  |
| 36 | scroll rba | 891 | +187 | 37/48 | 85 | 731 |  |
| 37 | back from rba | 45 | +5 | 11/19 | 65 | 731 |  |
| 38 | collapse market movers before sharing | 42 | +3 | 10/13 | 73 | 728 |  |
| 39 | open customer benefit ranks | 43 |  | 10/15 | 57 | 730 |  |
| 40 | collapse customer benefit before sharing | 45 | -6 | 8/13 | 53 | 729 |  |
| 41 | verify and dismiss native Market changes share | 18 | +6 | 30/49 | 133 | 732 |  |
| 42 | scroll market | 839 | +94 | 28/35 | 101 | 730 |  |
| 43 | open saved | 45 | +10 | 18/25 | 81 | 731 |  |
| 44 | open saved bonus planner | 58 |  | 11/14 | 81 | 730 |  |
| 45 | inspect savings switch costs | 44 |  | 9/10 | 77 | 732 |  |
| 46 | collapse savings switch costs | 44 |  | 8/13 | 57 | 732 |  |
| 47 | return to rates | 41 | +8 | 18/23 | 77 | 736 |  |
| 48 | verify Income Plus rate history | 4847 | +4792 | 58/82 | 113 | 349 | 1 errors |
| 49 | start category switch | 82 | +68 | 128/161 | 97 | 373 |  |
| 50 | open term deposits | 3312 | +3274 | 51/63 | 93 | 431 | boot js-start 1399697, layout-mounted 1400158, hydrated 1401443, cache-read 1402433, core-ready 1403305, splash-hide 1403578, manifest 1406090, resolved 1406860, details-cache-read 1413325, suitability-built 1413325, post-refresh-wait 1413479, rows-prepared 1413890, search-index-idle 1413890, detail-filters-idle 1413890, leading-requested 1413890, last-intent 1413890, last-pricing 1415822, leading-scoped 1419651, leading-page 1419651, pricing-ready 1423638, last-rows 1423638, rates-ready 1425687, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 107, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6142, filter-yields 6, pricing-scope-ms 7119, filter-ms 719, sort-runs 1, sort-rows 3039, sort-yields 4, sort-ms 85 |
| 51 | verify term deposit rates | 753 | +62 | 35/48 | 97 | 502 |  |
| 52 | inspect term deposit quote | 9198 | +2556 | 20/27 | 77 | 501 |  |
| 53 | return from term deposit quote | 45 | +3 | 14/17 | 133 | 506 |  |
| 54 | restore home loans | 4410 | +4368 | 77/92 | 97 | 522 |  |
| 55 | start search from rates | 21 | +2 | 18/24 | 77 | 554 |  |
| 56 | open savings search | 52 | +15 | 56/68 | 105 | 571 |  |
| 57 | inspect savings quote | 50 | +13 | 23/32 | 81 | 584 |  |
| 58 | return from savings quote | 40 | +6 | 15/20 | 105 | 586 |  |
| 59 | search Macquarie | 77 | -22 | 80/87 | 150 | 618 |  |
| 60 | verify Macquarie result | 16 | +3 | 13/15 | 16 | 611 | 1 errors |
| 61 | clear query and restore results | 51 | -9 | 31/40 | 81 | 630 |  |
| 62 | return from savings search | 77 | +38 | 14/19 | 65 | 644 |  |
| 63 | start filter rollback | 18 | +4 | 24/30 | 93 | 606 | 29 errors |
| 64 | open mortgage filter draft | 46 | +4 | 25/27 | 150 | 603 |  |
| 65 | select fixed in draft | 49 | +15 | 10/12 | 121 | 607 |  |
| 66 | discard unsaved filter draft | 43 | +6 | 7/8 | 150 | 604 |  |
| 67 | verify fixed was not applied | 42 | +8 | 21/23 | 150 | 608 |  |
| 68 | close verified filter draft | 43 | +10 | 8/9 | 250 | 605 |  |
| 69 | start save from rates | 15 | +2 | 0/1 | 11 | 602 |  |
| 70 | open unsaved rate | 42 | -16 | 16/26 | 81 | 614 |  |
| 71 | save a rate | 45 | +6 | 18/21 | 350 | 606 |  |
| 72 | keep alerts off | 42 | +11 | 5/5 | 150 | 606 |  |
| 73 | leave saved product | 54 | +15 | 14/20 | 81 | 611 |  |
| 74 | restart with a saved rate | 7003 | +1848 | 58/83 | 105 | 291 | 1 errors; start 6348ms |
| 75 | verify saved rate after restart | 52 | -75 | 38/53 | 113 | 260 |  |
| 76 | dismiss update before saved product | 16 | +3 |  |  | 321 |  |
| 77 | open product from saved rates | 48 | +11 | 18/25 | 150 | 358 |  |
| 78 | remove saved rate | 56 | -4411 | 7/12 | 73 | 415 |  |
| 79 | leave removed product | 44 | +5 | 20/25 | 89 | 477 |  |
| 80 | follow browse rates recovery | 13865 | +13830 | 106/136 | 97 | 476 |  |
| 81 | start compare from rates | 22 | +8 | 20/27 | 81 | 542 | boot js-start 1561810, layout-mounted 1562632, hydrated 1563652, cache-read 1564699, core-ready 1565554, splash-hide 1565617, manifest 1568326, resolved 1569140, post-refresh-wait 1569407, details-cache-read 1609910, suitability-built 1609911, rows-prepared 1621744, search-index-idle 1621744, detail-filters-idle 1621744, leading-requested 1621744, last-intent 1621744, last-pricing 1623369, leading-scoped 1626781, leading-page 1626781, pricing-ready 1635359, last-rows 1635359, rates-ready 1635775, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 2, pricing-yields 193, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10667, filter-runs 1, filter-rows 12748, filter-yields 6, filter-ms 163, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 54 |
| 82 | enter selection mode | 54 | +19 | 10/14 | 69 | 551 |  |
| 83 | select first comparison rate | 55 | +19 | 14/18 | 65 | 574 |  |
| 84 | select second comparison rate | 55 | +25 | 8/13 | 61 | 570 |  |
| 85 | open two-rate comparison | 79 | -4366 | 20/29 | 150 | 578 |  |
| 86 | return from two-rate comparison | 49 | +17 | 19/25 | 109 | 585 |  |
| 87 | open savings profile | 4545 | +4532 | 17/24 | 81 | 578 |  |
| 88 | open savings features | 41 | +3 | 19/19 | 250 | 578 |  |
| 89 | require Card access | 44 | +6 | 12/13 | 81 | 581 |  |
| 90 | require PayID | 15761 | +4710 | 12/13 | 89 | 613 |  |
| 91 | require Unlimited transactions | 53 | +18 | 12/13 | 109 | 638 |  |
| 92 | require Bill payment | 13570 | +2514 | 13/14 | 97 | 638 |  |
| 93 | save four savings features | 43 | +10 | 15/17 | 150 | 617 |  |
| 94 | open savings rate kinds | 13481 | +2508 | 23/24 | 150 | 628 |  |
| 95 | choose ongoing savings | 47 | +7 | 18/21 | 150 | 656 |  |
| 96 | reconcile saved savings matches | 9227 | +4857 | 50/63 | 89 | 668 |  |
| 97 | narrow saved accounts to an empty search | 169 | +78 | 85/96 | 150 | 669 |  |
| 98 | reset empty savings view | 46 | -2 | 21/24 | 77 | 663 |  |
| 99 | open a priced matching account | 46 | +8 | 28/35 | 73 | 681 | 1 errors |
| 100 | restore audit profile | 16 | +3 | 16/25 | 65 | 677 |  |
| 101 | clear audit requirements | 42 | +10 | 36/54 | 81 | 679 |  |
| 102 | leave savings profile | 13483 | +2571 | 15/22 | 81 | 697 |  |
| 103 | restore home loans rates | 46 | +31 | 126/141 | 97 | 678 |  |
| 104 | cold start | 4997 | +970 | 38/52 | 85 | 252 | 1 errors; start 4505ms |
| 105 | /browse | 21 | -9 | 19/27 | 150 | 386 | boot js-start 1828355, layout-mounted 1828588, hydrated 1828626, cache-read 1830212, core-ready 1831076, splash-hide 1831177, manifest 1833203, resolved 1833636, post-refresh-wait 1833744, rows-prepared 1841907, search-index-idle 1841907, detail-filters-idle 1841907, leading-requested 1841907, last-intent 1841907, last-pricing 1842307, leading-scoped 1843305, leading-page 1843305, pricing-ready 1843861, last-rows 1843861, rates-ready 1844406, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1052, filter-runs 1, filter-rows 12748, filter-yields 9, filter-ms 394, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 51 |
| 106 | /watchlist | 19 | +6 | 14/18 | 89 | 436 |  |
| 107 | /market | 18 | -6450 | 19/29 | 77 | 453 |  |
| 108 | /tools | 18 | -101 |  |  | 478 |  |
| 109 | /trends | 14 | +2 | 26/36 | 81 | 505 |  |
| 110 | /search | 17 | -11 | 29/39 | 150 | 562 |  |
| 111 | /banks | 20 | +6 | 28/33 | 109 | 585 |  |
| 112 | /bank-behaviour | 17 | +5 | 23/31 | 101 | 575 |  |
| 113 | /bank-rates | 15 | -4368 | 21/30 | 81 | 585 |  |
| 114 | /categories | 19 | +6 | 33/45 | 109 | 588 |  |
| 115 | /catalogue | 19 | +7 | 31/41 | 113 | 598 |  |
| 116 | /compare | 16 | +4 | 12/13 | 121 | 581 |  |
| 117 | /matches | 22 | +9 | 36/43 | 89 | 604 |  |
| 118 | /calculator | 59 | -43 | 17/22 | 105 | 296 | 3 errors |
| 119 | /projections | 3765 | +318 | 9/13 | 500 | 293 | 1 errors |
| 120 | /profile | 16 | +4 | 13/20 | 150 | 242 |  |
| 121 | /research | 18 | +3 | 18/26 | 85 | 306 |  |
| 122 | /rba | 2315 | +2299 | 15/21 | 105 | 350 |  |
| 123 | /rba-response | 17 | +4 | 19/30 | 109 | 341 |  |
| 124 | /settings | 16 | +2 | 15/20 | 81 | 345 |  |
| 125 | /about | 17 | +5 | 14/22 | 81 | 346 |  |
| 126 | /terms | 17 | +5 | 13/22 | 73 | 351 |  |
| 127 | /privacy | 16 | +4 |  |  | 349 |  |
| 128 | /third-party-notices | 16 | +5 | 13/22 | 73 | 350 |  |
| 129 | /node | 4471 | +4457 | 26/38 | 150 | 414 | boot js-start 1979657, layout-mounted 1979852, hydrated 1980169, cache-read 1981674, core-ready 1982540, splash-hide 1982623, manifest 1984528, resolved 1984632, post-refresh-wait 1984847, rows-prepared 2082118, search-index-idle 2082118, detail-filters-idle 2082118, leading-requested 2082118, last-intent 2082118, pricing-ready 2083085, last-catalogue 2083085, details-cache-read 2088968, suitability-built 2088968, rates-ready 2089096, pricing-starts 1 |
| 130 | /passthrough | 24 | +10 |  |  | 489 |  |
| 131 | /calculation-receipt | 2295 | +2283 | 27/39 | 105 | 505 |  |
| 132 | /rate-receipt | 19 | +6 | 7/9 | 81 | 508 |  |
| 133 | warm resume | 1059 | +47 | 4/5 | 133 | 502 |  |
| 134 | cold relaunch | 8952 | +5164 | 44/57 | 133 | 220 | 1 errors; start 4427ms |
| 135 | about | 24 | +11 | 15/20 | 200 | 210 |  |
| 136 | audit screen | 50 | +18 | 127/191 | 73 | 331 |  |
| 137 | audit 0 min | 0 | 0 | 28/31 | 77 | 422 |  |
| 138 | audit 1 min | 0 | 0 | 1192/1310 | 125 | 918 | 80 errors |
| 139 | audit 3 min | 0 |  | 835/916 | 125 | 903 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 293/324 | 113 | 833 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 395/438 | 109 | 916 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 200/213 | 133 | 877 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 914/992 | 133 | 892 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 928/1017 | 121 | 1091 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 397/433 | 117 | 1024 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 186/202 | 133 | 984 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 729/810 | 129 | 981 | 80 errors |
| 148 | audit 15 min | 0 | 0 | 198/240 | 44 | 1013 |  |
| 149 | audit 16 min | 0 | 0 | 83/96 | 81 | 1111 |  |
| 150 | audit finished | 0 | 0 | 93/133 | 81 | 1025 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1008 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1015 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1016 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1013 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1009 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1010 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1015 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1011 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1014 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1011 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1011 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1015 |  |
| 163 | about for debug log | 20 | +6 | 25/30 | 73 | 963 |  |
| 164 | debug log screen | 22 | +5 | 130/200 | 73 | 962 |  |
| 165 | debug log uploaded | 0 | 0 | 27/30 | 150 | 1160 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(20931): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7928 for commandId: blur
```

## Errors

### 1 open app
```
12-16 12:41:27.565 E/australianrates(15982): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-16 12:48:18.027 E/australianrates(20931): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-16 12:49:58.340 E/FrameTracker(20931): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	... 19 more
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at B3.h.doFrame(SourceFile:1)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.os.Looper.loop(Looper.java:294)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 12:50:10.440 E/unknown:MountItemDispatcher(20931): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-16 12:51:00.119 E/australianrates(23145): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-16 12:54:42.292 E/FrameTracker(23145): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-16 12:55:27.687 E/australianrates(26448): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-16 12:57:41.512 E/australianrates(28151): Not starting debugger since process cannot load the jdwp agent.
12-16 12:57:45.953 E/SurfaceSyncGroup(28151): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-16 12:57:45.959 E/SurfaceSyncGroup(28151): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 119 /projections
```
12-16 12:57:59.031 E/australianrates(28388): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-16 13:00:35.343 E/australianrates(30473): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 1 min
```
12-16 13:01:50.782 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":10237.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"liveStage:dates-index:fetched:ms":2723.4,"liveStage:revision:verified:ms":67,"liveStage:Core asset:downloaded:ms":389.4,"liveStage:Core asset:hash-verified:ms":9.7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":380,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":257.6,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":824.2,"liveStage:Details asset:downloaded:ms":2555,"liveStage:Details asset:hash-verified:ms":133.4,"liveStage:Details asset:native-inflated-and-text-decoded:ms":1953.8,"liveStage:Details asset:inflated:ms":0.1,"liveStage:Details asset:text-decoded:ms":0,"liveStage:Details asset:decoded:ms":943.4,"stepLimitExceeded":true,"stepLim…
12-16 13:01:50.784 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:01:50.784 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:01:50.784 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:01:50.784 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:01:50.784 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:01:50.784 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:01:50.784 E/unknown:ReactNative(30473): _next@1:597122
```

### 139 audit 3 min
```
12-16 13:03:56.776 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-first-pass.route.rates.search.compare.page.0","label":"route.rates: search.compare.page.0 (first-pass)","kind":"journey","status":"fail","durationMs":1892.1,"metrics":{"journeyId":"route.rates.search.compare.page.0","journeyLabel":"route.rates: search.compare.page.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-43","renderRevisionAfter":"state-50","actionResultEvidence":"{\"selectionToken\":\"1#Easy Street|S37-FS|TRANS_AND_SAVINGS_ACCOUNTS|Flex Saver\",\"resultIndex\":512,\"pageSize\":20,\"pageBefore\":1,\"requestedPage\":26,\"selec…
12-16 13:03:56.798 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:03:56.798 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:03:56.798 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:03:56.798 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:03:56.798 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:03:56.798 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:03:56.798 E/unknown:ReactNative(30473): _next@1:597122
```

### 140 audit 4 min
```
12-16 13:05:36.732 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-first-pass.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1736.6,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C02901be8-7e53-49c8-ae99-097c55c11074%7CTRANS_AND_SAVINGS_ACCOUNTS%7COnline%20Saver%20Account","expectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C02901be8-7e53-49c8-ae99-097c55c11074%7CTRANS_AND_SAVINGS_ACCOUNTS%7COnline%20Saver%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":516.9,"avoidableWaitMs":0,"minimumJust…
12-16 13:05:36.733 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:05:36.733 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:05:36.733 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:05:36.733 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:05:36.733 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:05:36.733 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:05:36.733 E/unknown:ReactNative(30473): _next@1:597122
```

### 141 audit 5 min
```
12-16 13:06:11.865 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1476.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"…
12-16 13:06:11.867 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:06:11.867 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:06:11.867 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:06:11.867 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:06:11.867 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:06:11.867 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:06:11.867 E/unknown:ReactNative(30473): _next@1:597122
```

### 142 audit 7 min
```
12-16 13:07:11.965 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1550.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedPath":"/product/Easy%20Street%7CS37-FS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CFlex%20Saver","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","actionResultEvi…
12-16 13:07:11.966 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:07:11.966 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:07:11.966 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:07:11.966 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:07:11.966 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:07:11.966 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:07:11.966 E/unknown:ReactNative(30473): _next@1:597122
```

### 143 audit 8 min
```
12-16 13:08:16.431 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10596.4,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter":"2026-12-16:d1dc12611c2b…:3:0:0:0:0","actionMs":9938.1,"preActionWaitMs":0.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":…
12-16 13:08:16.433 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:08:16.433 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:08:16.433 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:08:16.433 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:08:16.433 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:08:16.433 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:08:16.433 E/unknown:ReactNative(30473): _next@1:597122
```

### 144 audit 10 min
```
12-16 13:10:07.594 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10806.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-10","actionMs":91.3,"preActionWaitMs":663.2,"preActionQuietWindowReused":false,"preActi…
12-16 13:10:07.595 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:10:07.595 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:10:07.595 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:10:07.595 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:10:07.595 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:10:07.595 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:10:07.595 E/unknown:ReactNative(30473): _next@1:597122
```

### 145 audit 11 min
```
12-16 13:12:03.348 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1289.5,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":395.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":140.9,"forwardWorkMs":140.9,"navigationCommitMs":0,"firstReadyFrameMs":140.9,"firstReadyFrameObser…
12-16 13:12:03.349 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:12:03.349 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:12:03.349 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:12:03.349 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:12:03.349 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:12:03.349 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:12:03.349 E/unknown:ReactNative(30473): _next@1:597122
```

### 146 audit 12 min
```
12-16 13:12:56.601 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":19434.8,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":176.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":98.8,"forwardWorkMs":98.8,"navigationCommitMs":0,"firstReadyFrameMs":98.7,"firstReadyFrameObserved":true,"readinessMs":98.7,"backgroundSettleMs":19159,"readinessQuietW…
12-16 13:12:56.602 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:12:56.602 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:12:56.602 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:12:56.602 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:12:56.602 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:12:56.602 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:12:56.602 E/unknown:ReactNative(30473): _next@1:597122
```

### 147 audit 13 min
```
12-16 13:14:03.815 E/ReactNativeJS(30473): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxq539l7-9879ee7957595d84","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":10564.6,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-16:d1dc12611c2b…:3:2:0:0:0","renderRevisionAfter":"2026-12-16:d1dc12611c2b…:3:0:0:0:0","actionMs":9587.3,"preActionWaitMs":325.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"obser…
12-16 13:14:03.816 E/unknown:ReactNative(30473): ?anon_0_@1:3888488
12-16 13:14:03.816 E/unknown:ReactNative(30473): ?anon_0_@1:3894293
12-16 13:14:03.816 E/unknown:ReactNative(30473): SyntheticError@1:165155
12-16 13:14:03.816 E/unknown:ReactNative(30473): Wrapper@1:165670
12-16 13:14:03.816 E/unknown:ReactNative(30473): _callSuper@1:150543
12-16 13:14:03.816 E/unknown:ReactNative(30473): _construct@1:166018
12-16 13:14:03.816 E/unknown:ReactNative(30473): _next@1:597122
```
**Rate evidence: findings** · Published edition app-payload-2026-12-16-r000002 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 136 | 8 / 1850 |
| Savings | 6 / 96 | 6 / 708 |
| TD | 8 / 82 | 8 / 592 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 339, bank response unavailable 3
CDR values within rate type and published term: value present 5409, value absent 27, retail scope differs 9, retail scope unverified 15, source payment conflict 4, source payment unverified 318, unmatched scope 6
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

