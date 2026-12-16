# App explorer: 1.0.550 (606)

**Real-use session FAIL vs 1.0.547: 1 broken, 13 friction, 40 slower**

- Broken: Screen never settled on "open mortgage filter draft"
- Friction: No reaction for at least 4.4 s after "open Rates from Market"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 4.4 s after "inspect term deposit quote"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 6.6 s after "follow browse rates recovery"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 8.7 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: Dropped frames 46% to 65% on "open app"
- Slower: "open Rates from Market" content 2.9 s to 10.2 s
- Slower: "open Rates from Market" reaction from 2.9 s to at least 4.4 s
- Slower: Dropped frames 37% to 54% on "scroll product"
- Slower: Dropped frames 31% to 48% on "scroll open fees and features"
- Slower: Dropped frames 39% to 58% on "scroll product sources"
- Slower: Dropped frames 41% to 60% on "scroll past attributes to history"
- Slower: Dropped frames 42% to 67% on "back to rates"
- Slower: Dropped frames 41% to 63% on "scroll rates 1"
- Slower: Dropped frames 45% to 61% on "scroll rates 2"
- Slower: "scroll lenders" content 0.8 s to 3.4 s
- Slower: Dropped frames 46% to 63% on "switch to savings and see a priced account"
- Slower: Dropped frames 46% to 62% on "open savings published catalogue from rates"
- Slower: Dropped frames 56% to 72% on "back from td catalogue"
- Slower: Dropped frames 39% to 56% on "open market from rates changes"
- Slower: Dropped frames 38% to 54% on "open market"
- Slower: Dropped frames 42% to 59% on "open bank behaviour"
- Slower: "compare responses to cuts" content 2.2 s to 6.4 s
- Slower: Dropped frames 35% to 55% on "verify and dismiss native bank response share"
- Slower: Dropped frames 58% to 77% on "open rba"
- Slower: Dropped frames 38% to 56% on "scroll rba"
- Slower: Dropped frames 47% to 64% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 3.3 s to 5.2 s
- Slower: "open term deposits" content 2.8 s to 4.8 s
- Slower: Dropped frames 45% to 61% on "verify term deposit rates"
- Slower: Dropped frames 47% to 67% on "inspect term deposit quote"
- Slower: Dropped frames 49% to 64% on "restore home loans"
- Slower: Dropped frames 41% to 67% on "open savings search"
- Slower: Dropped frames 42% to 65% on "inspect savings quote"
- Slower: Dropped frames 50% to 71% on "clear query and restore results"
- Slower: Dropped frames 71% to 100% on "save a rate"
- Slower: Dropped frames 42% to 61% on "restart with a saved rate"
- Slower: "follow browse rates recovery" content 3.1 s to 11.4 s
- Slower: "follow browse rates recovery" reaction from 3.1 s to at least 6.6 s
- Slower: Dropped frames 68% to 86% on "choose ongoing savings"
- Slower: Dropped frames 42% to 62% on "reconcile saved savings matches"
- Slower: Dropped frames 70% to 87% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 52% to 74% on "reset empty savings view"
- Slower: Dropped frames 31% to 52% on "restore audit profile"
- Slower: Dropped frames 57% to 73% on "restore home loans rates"

**Initial Rates readiness:** 141.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 165 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 20
Baseline 1.0.547
**Audit live: outcome failed | 973 s | audit log 894429 bytes (audit-log.txt) https://paste.c-net.org/7705a027-c6f8-2553-2b2a-c9e4c4a090f3 | debug log 5985720 bytes read from host https://paste.c-net.org/7da54a6d-9015-08aa-8649-923b7228bd4c**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18413 | +3278 | 189/292 | 81 | 477 | 1 errors; start 2384ms |
| 2 | open Rates from Market | 10304 | +7206 | 62/104 | 73 | 518 |  |
| 3 | open product | 33 | -2 | 11/25 | 65 | 539 |  |
| 4 | scroll product | 765 | +4 | 29/54 | 65 | 535 |  |
| 5 | scroll open fees and features | 783 | +45 | 29/61 | 65 | 534 |  |
| 6 | scroll open eligibility and constraints | 725 | -33 | 28/57 | 65 | 535 |  |
| 7 | scroll product sources | 3290 | +2562 | 49/85 | 73 | 606 |  |
| 8 | scroll past attributes to history | 778 | +42 | 33/55 | 73 | 644 |  |
| 9 | back to rates | 34 | 0 | 14/21 | 61 | 646 |  |
| 10 | scroll rates 1 | 819 | +72 | 36/57 | 77 | 657 |  |
| 11 | scroll rates 2 | 727 | +26 | 22/36 | 89 | 645 |  |
| 12 | scroll rates back | 696 | +15 |  |  | 657 |  |
| 13 | restore rates list after scrolls | 16 | +6 | 11/23 | 57 | 663 |  |
| 14 | open lenders | 4885 | +4854 | 23/29 | 200 | 699 | boot js-start 687921, layout-mounted 688295, cache-read 688539, hydrated 688693, splash-hide 688693, manifest 690407, resolved 690451, core-fetched 695892, core-saved 696771, market-core 696958, details-start 697200, details-fetched 703537, suitability-built 704743, details-saved 704878, post-refresh-wait 707574, refresh-done 708321, rows-prepared 720367, search-index-idle 720367, detail-filters-idle 720367, leading-requested 720367, last-intent 720367, last-pricing 720758, leading-scoped 723213, leading-page 723213, pricing-ready 829240, last-rows 829240, rates-ready 829756, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4955, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 55687, filter-runs 3, filter-rows 50535, filter-yields 37, filter-ms 545, sort-runs 1, sort-rows 2167, sort-yields 5, sort-ms 63 |
| 15 | scroll lenders | 948 | +139 | 26/28 | 117 | 668 |  |
| 16 | back from lenders | 36 | +7 | 6/7 | 101 | 668 |  |
| 17 | switch to savings and see a priced account | 34 | +5 | 36/57 | 77 | 687 |  |
| 18 | open savings published catalogue from rates | 32 | +5 | 23/37 | 81 | 682 |  |
| 19 | back from savings catalogue | 38 | +4 | 19/30 | 101 | 703 |  |
| 20 | switch to term deposits and see a priced offer | 34 | +6 | 41/68 | 69 | 726 |  |
| 21 | open td published catalogue from rates | 30 | -2 | 22/36 | 89 | 714 |  |
| 22 | back from td catalogue | 30 | -10 | 23/32 | 89 | 734 |  |
| 23 | switch to home loans | 31 | +1 | 6/14 | 48 | 760 |  |
| 24 | open filters | 43 | +12 | 22/27 | 150 | 774 |  |
| 25 | close filters | 32 | -1 | 8/10 | 121 | 746 |  |
| 26 | open market from rates changes | 44 | +14 | 27/48 | 73 | 752 |  |
| 27 | return to rates after changes | 29 | -3 | 15/28 | 81 | 761 |  |
| 28 | open market | 33 | +1 | 19/35 | 69 | 765 |  |
| 29 | open bank behaviour | 38 | +11 | 20/34 | 101 | 782 |  |
| 30 | compare responses to cuts | 4387 | +4359 | 7/16 | 38 | 778 |  |
| 31 | return from bank behaviour | 42 | +16 | 19/33 | 73 | 771 |  |
| 32 | open bank response fact sheet | 36 | -3 | 28/54 | 73 | 778 |  |
| 33 | verify and dismiss native bank response share | 12 | +1 | 11/20 | 150 | 774 |  |
| 34 | return from bank response fact sheet | 36 | +1 | 13/24 | 69 | 774 |  |
| 35 | open rba | 2563 | -11 | 96/124 | 61 | 789 |  |
| 36 | scroll rba | 726 | -4 | 31/55 | 69 | 782 |  |
| 37 | back from rba | 43 | +11 | 8/20 | 53 | 784 |  |
| 38 | collapse market movers before sharing | 40 | +13 | 8/14 | 73 | 781 |  |
| 39 | open customer benefit ranks | 31 | -1 | 7/14 | 48 | 783 |  |
| 40 | collapse customer benefit before sharing | 45 | +14 | 8/14 | 73 | 782 |  |
| 41 | verify and dismiss native Market changes share | 11 | -10 | 23/60 | 85 | 785 |  |
| 42 | scroll market | 744 | -5 | 21/41 | 81 | 783 |  |
| 43 | open saved | 34 | +7 | 12/29 | 65 | 784 |  |
| 44 | open saved bonus planner | 37 | +4 | 8/14 | 65 | 783 |  |
| 45 | inspect savings switch costs | 32 | -6 | 8/14 | 61 | 784 |  |
| 46 | collapse savings switch costs | 31 | -5 | 7/15 | 53 | 785 |  |
| 47 | return to rates | 33 | +5 | 13/20 | 89 | 765 |  |
| 48 | verify Income Plus rate history | 2924 | -515 | 16/25 | 350 | 321 | 1 errors |
| 49 | start category switch | 84 | +66 | 99/155 | 81 | 346 | boot js-start 1047344, layout-mounted 1047814, hydrated 1047922, splash-hide 1047922, cache-read 1050718, core-ready 1050738, manifest 1054163, resolved 1054187, rows-prepared 1055175, search-index-idle 1055175, detail-filters-idle 1055175, leading-requested 1055175, last-intent 1055175, last-pricing 1056356, leading-scoped 1059179, leading-page 1059179, pricing-ready 1059721, last-rows 1059721, rates-ready 1059875, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2762, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 70, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 25 |
| 50 | open term deposits | 4980 | +4944 | 81/127 | 69 | 457 |  |
| 51 | verify term deposit rates | 782 | -4 | 34/56 | 77 | 493 |  |
| 52 | inspect term deposit quote | 6673 | +2151 | 20/30 | 85 | 501 |  |
| 53 | return from term deposit quote | 38 | +2 | 12/24 | 69 | 498 |  |
| 54 | restore home loans | 3185 | +302 | 45/70 | 73 | 569 |  |
| 55 | start search from rates | 12 | -2 | 12/18 | 69 | 597 |  |
| 56 | open savings search | 40 | +10 | 32/48 | 65 | 587 |  |
| 57 | inspect savings quote | 34 | +5 | 22/34 | 61 | 593 |  |
| 58 | return from savings quote | 31 | -1 | 11/24 | 57 | 590 |  |
| 59 | search Macquarie | 43 | -55 | 46/49 | 150 | 604 |  |
| 60 | verify Macquarie result | 13 | +1 | 10/15 | 16 | 594 |  |
| 61 | clear query and restore results | 34 | +5 | 20/28 | 77 | 609 | 1 errors |
| 62 | return from savings search | 3434 | +3394 | 58/87 | 73 | 629 |  |
| 63 | start filter rollback | 13 | -3 | 14/25 | 48 | 651 | 29 errors |
| 64 | open mortgage filter draft | 22314 | +22279 | 20/24 | 250 | 626 | no settle |
| 65 | open mortgage filter draft again | 4782 |  | 4/5 | 23 | 649 |  |
| 66 | select fixed in draft | 39 | 0 | 11/13 | 97 | 656 |  |
| 67 | discard unsaved filter draft | 32 | +2 | 6/7 | 113 | 663 |  |
| 68 | verify fixed was not applied | 38 | +4 | 20/26 | 200 | 670 |  |
| 69 | close verified filter draft | 37 | 0 | 7/10 | 150 | 687 |  |
| 70 | start save from rates | 13 | 0 | 1/1 | 17 | 659 |  |
| 71 | open unsaved rate | 35 | -16 | 14/29 | 69 | 669 |  |
| 72 | save a rate | 31 | -10 | 24/24 | 150 | 660 |  |
| 73 | keep alerts off | 34 | +5 | 5/6 | 150 | 659 |  |
| 74 | leave saved product | 32 | -3 | 12/23 | 73 | 671 |  |
| 75 | restart with a saved rate | 6708 | +1837 | 81/132 | 89 | 314 | 1 errors; start 3020ms |
| 76 | verify saved rate after restart | 35 | -4 | 20/40 | 105 | 331 |  |
| 77 | dismiss update before saved product | 11 | -2 |  |  | 324 |  |
| 78 | open product from saved rates | 33 | -5 | 16/25 | 117 | 371 |  |
| 79 | remove saved rate | 52 | +11 | 9/15 | 48 | 453 |  |
| 80 | leave removed product | 34 | -4363 | 14/26 | 73 | 400 |  |
| 81 | follow browse rates recovery | 11564 | +8300 | 85/128 | 77 | 549 |  |
| 82 | start compare from rates | 13 | -1 | 14/21 | 65 | 563 |  |
| 83 | enter selection mode | 38 | +3 | 9/13 | 69 | 562 |  |
| 84 | select first comparison rate | 42 | +3 | 8/15 | 53 | 577 |  |
| 85 | select second comparison rate | 37 | -2 | 11/15 | 48 | 585 |  |
| 86 | open two-rate comparison | 43 | +6 | 18/33 | 133 | 596 |  |
| 87 | return from two-rate comparison | 32 | -4 | 21/27 | 89 | 600 |  |
| 88 | open savings profile | 12 | 0 | 15/27 | 65 | 600 |  |
| 89 | open savings features | 6581 | +2248 | 21/25 | 129 | 601 |  |
| 90 | require Card access | 35 | +3 | 10/14 | 69 | 604 |  |
| 91 | require PayID | 8717 | +9 | 9/15 | 85 | 648 |  |
| 92 | require Unlimited transactions | 33 | -1 | 12/16 | 93 | 617 |  |
| 93 | require Bill payment | 11001 | +2302 | 13/16 | 77 | 618 |  |
| 94 | save four savings features | 35 | +3 | 11/16 | 129 | 615 |  |
| 95 | open savings rate kinds | 10984 | +2154 | 22/26 | 200 | 631 |  |
| 96 | choose ongoing savings | 43 | +5 | 19/22 | 113 | 634 |  |
| 97 | reconcile saved savings matches | 4520 | +2348 | 41/66 | 73 | 648 | boot js-start 1233918, layout-mounted 1234374, hydrated 1235284, splash-hide 1235284, cache-read 1238297, core-ready 1238322, market-core 1238409, manifest 1239867, resolved 1239882, post-refresh-wait 1240548, details-cache-read 1278015, suitability-built 1278016, rows-prepared 1292052, search-index-idle 1292052, detail-filters-idle 1292052, leading-requested 1292052, last-intent 1292052, last-pricing 1293317, leading-scoped 1295774, leading-page 1295774, pricing-ready 1408159, rates-ready 1408159, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 2434, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 29075 |
| 98 | narrow saved accounts to an empty search | 73 | +17 | 88/101 | 150 | 640 |  |
| 99 | reset empty savings view | 32 | -5 | 17/23 | 57 | 642 |  |
| 100 | open a priced matching account | 32 | +1 | 21/34 | 65 | 651 | 1 errors |
| 101 | restore audit profile | 13 | +2 | 13/25 | 65 | 653 |  |
| 102 | clear audit requirements | 29 | -14 | 29/61 | 65 | 654 |  |
| 103 | leave savings profile | 10913 | +2237 | 12/25 | 65 | 642 |  |
| 104 | restore home loans rates | 21 | +8 | 67/92 | 81 | 666 |  |
| 105 | cold start | 4316 | +743 | 29/51 | 150 | 308 | 1 errors; start 1181ms |
| 106 | /browse | 17 | +4 | 18/27 | 101 | 476 | boot js-start 1463184, layout-mounted 1463341, hydrated 1463405, splash-hide 1463405, cache-read 1465295, core-ready 1465309, market-core 1465352, manifest 1466873, resolved 1466904, post-refresh-wait 1467496, rows-prepared 1477459, search-index-idle 1477459, detail-filters-idle 1477459, leading-requested 1477459, last-intent 1477459, last-pricing 1477782, leading-scoped 1478464, leading-page 1478464, pricing-ready 1478939, last-rows 1478939, rates-ready 1479220, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 943, filter-runs 2, filter-rows 37741, filter-yields 24, filter-ms 169, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 48 |
| 107 | /watchlist | 12 | +1 | 11/20 | 61 | 450 |  |
| 108 | /market | 4358 | +9 | 15/32 | 48 | 508 |  |
| 109 | /tools | 2409 | +2336 | 17/27 | 300 | 261 | 1 errors |
| 110 | /trends | 12 | +1 | 18/33 | 117 | 226 |  |
| 111 | /search | 39 | +23 | 42/55 | 133 | 404 | boot js-start 1505738, layout-mounted 1505887, hydrated 1505976, splash-hide 1505976, cache-read 1507770, core-ready 1507803, rows-prepared 1508071, search-index-idle 1508071, detail-filters-idle 1508071, last-intent 1508071, manifest 1511260, resolved 1511284, post-refresh-wait 1511733, leading-requested 1526911, last-pricing 1527348, leading-scoped 1529233, leading-page 1529233, pricing-ready 1529992, last-rows 1529992, rates-ready 1530152, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1954, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 3, filter-ms 69, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 34 |
| 112 | /banks | 14 | +2 | 28/40 | 97 | 485 |  |
| 113 | /bank-behaviour | 12 | +1 | 21/32 | 101 | 500 |  |
| 114 | /bank-rates | 4418 | +4407 | 15/31 | 69 | 581 |  |
| 115 | /categories | 13 | -1 | 26/40 | 97 | 590 |  |
| 116 | /catalogue | 12 | +2 | 27/44 | 101 | 581 |  |
| 117 | /compare | 2180 | +2166 | 13/18 | 117 | 582 |  |
| 118 | /matches | 19 | +7 | 31/52 | 81 | 591 |  |
| 119 | /calculator | 2435 | +2370 | 14/25 | 250 | 276 | 1 errors |
| 120 | /projections | 7666 | +4739 | 16/27 | 350 | 279 | 1 errors |
| 121 | /profile | 12 | +1 | 12/28 | 53 | 232 |  |
| 122 | /research | 12 | -3 | 19/33 | 61 | 329 |  |
| 123 | /rba | 40 | +29 | 10/24 | 117 | 340 |  |
| 124 | /rba-response | 11 | +1 | 20/32 | 65 | 344 |  |
| 125 | /settings | 11 | 0 | 12/26 | 61 | 343 |  |
| 126 | /about | 11 | 0 | 11/25 | 53 | 343 |  |
| 127 | /terms | 11 | +1 | 13/24 | 53 | 349 |  |
| 128 | /privacy | 11 | 0 |  |  | 344 |  |
| 129 | /third-party-notices | 12 | -1 | 12/25 | 69 | 347 |  |
| 130 | /node | 2184 | -43 | 25/41 | 97 | 464 | boot js-start 1617007, layout-mounted 1617174, hydrated 1617205, splash-hide 1617205, cache-read 1619648, core-ready 1619727, manifest 1622771, resolved 1622915, post-refresh-wait 1623403, rows-prepared 1714492, search-index-idle 1714492, detail-filters-idle 1714492, leading-requested 1714492, last-intent 1714492, pricing-ready 1715286, last-catalogue 1715286, details-cache-read 1719892, suitability-built 1719893, rates-ready 1719991, pricing-starts 1 |
| 131 | /passthrough | 4358 | +2171 | 36/56 | 97 | 462 |  |
| 132 | /calculation-receipt | 12 | +2 | 12/25 | 65 | 464 |  |
| 133 | /rate-receipt | 12 | 0 | 6/10 | 65 | 468 |  |
| 134 | warm resume | 948 | +233 | 4/4 | 61 | 467 | start 362ms |
| 135 | cold relaunch | 4146 | +772 | 24/39 | 250 | 316 | 1 errors; start 1250ms |
| 136 | about | 12 | 0 | 9/22 | 48 | 321 |  |
| 137 | audit screen | 34 | -2 | 95/228 | 57 | 325 |  |
| 138 | audit 0 min | 0 | 0 | 28/32 | 85 | 796 |  |
| 139 | audit 2 min | 0 | 0 | 1344/1610 | 101 | 1034 | 80 errors |
| 140 | audit 4 min | 0 |  | 814/990 | 101 | 1123 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 332/412 | 93 | 1222 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 187/231 | 109 | 1161 | 80 errors |
| 143 | audit 8 min | 0 |  | 894/1048 | 105 | 1193 | 80 errors |
| 144 | audit 9 min | 0 | 0 | 763/937 | 101 | 1269 | 80 errors |
| 145 | audit 10 min | 0 | 0 | 324/397 | 93 | 1389 | 80 errors |
| 146 | audit 12 min | 0 |  | 189/229 | 105 | 1307 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 758/929 | 97 | 1417 | 80 errors |
| 148 | audit 15 min | 0 |  | 149/194 | 48 | 1267 |  |
| 149 | audit 16 min | 0 |  | 25/34 | 85 | 1420 |  |
| 150 | audit finished | 0 | 0 | 85/179 | 61 | 1425 |  |
| 151 | audit result 1 | 0 | 0 |  |  | 1431 |  |
| 152 | audit result 2 | 0 | 0 |  |  | 1420 |  |
| 153 | audit result 3 | 0 | 0 |  |  | 1420 |  |
| 154 | audit result 4 | 0 | 0 |  |  | 1418 |  |
| 155 | audit result 5 | 0 | 0 |  |  | 1422 |  |
| 156 | audit result 6 | 0 | 0 |  |  | 1419 |  |
| 157 | audit result 7 | 0 | 0 |  |  | 1422 |  |
| 158 | audit result 8 | 0 | 0 |  |  | 1423 |  |
| 159 | audit result 9 | 0 | 0 |  |  | 1421 |  |
| 160 | audit result 10 | 0 | 0 |  |  | 1424 |  |
| 161 | audit result 11 | 0 | 0 |  |  | 1423 |  |
| 162 | audit result 12 | 0 | 0 |  |  | 1422 |  |
| 163 | about for debug log | 13 | -1 | 16/27 | 61 | 1266 |  |
| 164 | debug log screen | 17 | +2 | 97/227 | 53 | 1279 |  |
| 165 | debug log uploaded | 0 | 0 | 26/31 | 89 | 1511 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19086): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9050 for commandId: blur
```

## Errors

### 1 open app
```
12-16 19:47:15.810 E/australianrates(14519): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-16 19:53:15.506 E/australianrates(19086): Not starting debugger since process cannot load the jdwp agent.
```

### 61 clear query and restore results
```
12-16 19:54:41.399 E/FrameTracker(19086): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	... 19 more
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at B3.h.doFrame(SourceFile:1)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.os.Handler.handleCallback(Handler.java:958)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.os.Looper.loop(Looper.java:294)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.os.Looper.loopOnce(Looper.java:205)
12-16 19:54:52.965 E/unknown:MountItemDispatcher(19086): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-16 19:56:21.735 E/australianrates(21680): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-16 19:59:30.510 E/FrameTracker(21680): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 105 cold start
```
12-16 20:00:11.864 E/australianrates(24953): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-16 20:00:54.608 E/australianrates(25575): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-16 20:02:31.118 E/australianrates(26893): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-16 20:02:45.807 E/australianrates(27148): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-16 20:05:14.930 E/australianrates(29179): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-16 20:06:27.235 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14302.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":481.5,"liveStage:revision:verified:ms":294.9,"liveStage:Core asset:downloaded:ms":626.3,"liveStage:Core asset:hash-verified:ms":7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":353,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":195.8,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":603.8,"liveStage:Details asset:downloaded:ms":2334.1,"liveStage:Details asset:hash-verified:ms":52.8,"liveStage:Details asset:native-inflated-and-te…
12-16 20:06:27.237 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:06:27.237 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:06:27.237 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:06:27.237 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:06:27.237 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:06:27.237 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:06:27.237 E/unknown:ReactNative(29179): _next@1:597235
```

### 140 audit 4 min
```
12-16 20:08:56.343 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10017.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":84.4,"preActionWaitMs":664.1,"preActionQuietWindowReused":fal…
12-16 20:08:56.345 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:08:56.345 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:08:56.345 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:08:56.345 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:08:56.345 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:08:56.345 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:08:56.345 E/unknown:ReactNative(29179): _next@1:597235
```

### 141 audit 5 min
```
12-16 20:10:34.701 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1224.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Judo%20Bank%7C19c28155-27cb-4daf-88f4-067e28d3smsf%7CTERM_DEPOSITS%7CSMSF%20Term%20Deposits","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8…
12-16 20:10:34.706 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:10:34.706 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:10:34.706 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:10:34.706 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:10:34.706 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:10:34.706 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:10:34.706 E/unknown:ReactNative(29179): _next@1:597235
```

### 142 audit 6 min
```
12-16 20:11:27.641 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1627,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Judo%20Bank%7C19c28155-27cb-4daf-88f4-067e28d3smsf%7CTERM_DEPOSITS%7CSMSF%20Term%20Deposits","expectedPath":"/product/Judo%20Bank%7C19c28155-27cb-4daf-88f4-067e28d3smsf%7CTERM_DEPOSITS%7CSMSF%20Term%20Deposits","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026…
12-16 20:11:27.642 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:11:27.642 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:11:27.642 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:11:27.642 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:11:27.642 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:11:27.642 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:11:27.642 E/unknown:ReactNative(29179): _next@1:597235
```

### 143 audit 8 min
```
12-16 20:12:25.073 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":8421.5,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":7605.5,"preActionWaitMs":151,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1…
12-16 20:12:25.074 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:12:25.074 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:12:25.074 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:12:25.074 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:12:25.074 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:12:25.074 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:12:25.074 E/unknown:ReactNative(29179): _next@1:597235
```

### 144 audit 9 min
```
12-16 20:14:40.431 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (repeat)","kind":"journey","status":"fail","durationMs":10018.2,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":43,"actionRevisionAfter":44,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-10","actionMs":79.4,"preActionWaitMs":735.4,"preActionQuietWindowReused":false,"preActionQuietWin…
12-16 20:14:40.432 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:14:40.432 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:14:40.432 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:14:40.432 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:14:40.432 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:14:40.432 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:14:40.432 E/unknown:ReactNative(29179): _next@1:597235
```

### 145 audit 10 min
```
12-16 20:16:04.257 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":998.3,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":189.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":69,"forwardWorkMs":69,"navigationCommitMs":0,"firstReadyFrameMs":69,"firstReadyFrameObserved":true,…
12-16 20:16:04.258 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:16:04.258 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:16:04.258 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:16:04.258 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:16:04.258 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:16:04.258 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:16:04.258 E/unknown:ReactNative(29179): _next@1:597235
```

### 146 audit 12 min
```
12-16 20:16:52.440 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1616.8,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Judo%20Bank%7C19c28155-27cb-4daf-88f4-067e28d3smsf%7CTERM_DEPOSITS%7CSMSF%20Term%20Deposits","expectedPath":"/product/Judo%20Bank%7C19c28155-27cb-4daf-88f4-067e28d3smsf%7CTERM_DEPOSITS%7CSMSF%20Term%20Deposits","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2c…
12-16 20:16:52.442 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:16:52.442 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:16:52.442 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:16:52.442 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:16:52.442 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:16:52.442 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:16:52.442 E/unknown:ReactNative(29179): _next@1:597235
```

### 147 audit 13 min
```
12-16 20:17:49.957 E/ReactNativeJS(29179): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqk98n8-63243908a23c01b5","check":{"id":"deep-repeat.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (repeat)","kind":"journey","status":"fail","durationMs":8340.7,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":7686.3,"preActionWaitMs":0.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observed…
12-16 20:17:49.958 E/unknown:ReactNative(29179): ?anon_0_@1:3899496
12-16 20:17:49.958 E/unknown:ReactNative(29179): ?anon_0_@1:3905301
12-16 20:17:49.958 E/unknown:ReactNative(29179): SyntheticError@1:165235
12-16 20:17:49.958 E/unknown:ReactNative(29179): Wrapper@1:165750
12-16 20:17:49.958 E/unknown:ReactNative(29179): _callSuper@1:150614
12-16 20:17:49.958 E/unknown:ReactNative(29179): _construct@1:166098
12-16 20:17:49.958 E/unknown:ReactNative(29179): _next@1:597235
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 350, bank response unavailable 1
CDR values within rate type and published term: value present 5119, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

