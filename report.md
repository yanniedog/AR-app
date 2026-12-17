# App explorer: 1.0.570 (626)

**Real-use session ATTENTION vs 1.0.568: 0 broken, 10 friction, 36 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "leave removed product"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 8.9 s after "require Unlimited transactions"
- Friction: No reaction for at least 8.8 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: "open Rates from Market" content 3.0 s to 6.3 s
- Slower: Dropped frames 34% to 56% on "scroll open fees and features"
- Slower: Dropped frames 39% to 55% on "scroll product sources"
- Slower: Dropped frames 38% to 60% on "scroll past attributes to history"
- Slower: Dropped frames 48% to 64% on "back to rates"
- Slower: Dropped frames 50% to 69% on "scroll rates 1"
- Slower: Dropped frames 47% to 67% on "scroll rates 2"
- Slower: Dropped frames 44% to 63% on "restore rates list after scrolls"
- Slower: Dropped frames 49% to 66% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 56% to 72% on "back from td catalogue"
- Slower: Dropped frames 38% to 54% on "open market from rates changes"
- Slower: Dropped frames 47% to 63% on "open market"
- Slower: Dropped frames 38% to 54% on "return from bank response fact sheet"
- Slower: Dropped frames 54% to 83% on "open rba"
- Slower: Dropped frames 39% to 55% on "scroll rba"
- Slower: Dropped frames 37% to 57% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 41% to 60% on "open saved"
- Slower: Dropped frames 57% to 77% on "verify Income Plus rate history"
- Slower: Dropped frames 52% to 71% on "open term deposits"
- Slower: "inspect term deposit quote" content 2.8 s to 6.0 s
- Slower: Dropped frames 46% to 61% on "return from savings quote"
- Slower: Dropped frames 74% to 91% on "search Macquarie"
- Slower: Dropped frames 54% to 74% on "clear query and restore results"
- Slower: "start save from rates" content 0.0 s to 2.6 s
- Slower: Dropped frames 50% to 70% on "restart with a saved rate"
- Slower: "verify saved rate after restart" content 2.9 s to 6.7 s
- Slower: "dismiss update before saved product" content 0.0 s to 2.1 s
- Slower: Dropped frames 52% to 68% on "start compare from rates"
- Slower: Dropped frames 35% to 58% on "open savings profile"
- Slower: Dropped frames 70% to 85% on "choose ongoing savings"
- Slower: Dropped frames 46% to 72% on "reconcile saved savings matches"
- Slower: Dropped frames 41% to 57% on "restore audit profile"
- Slower: Dropped frames 39% to 55% on "clear audit requirements"
- Slower: "leave savings profile" content 2.3 s to 13.1 s
- Slower: "leave savings profile" reaction from 2.3 s to at least 8.7 s
- Slower: Dropped frames 51% to 77% on "restore home loans rates"

**Initial Rates readiness:** 41.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
Baseline 1.0.568
**Audit live: outcome failed | 871 s | audit log 890117 bytes (audit-log.txt) https://paste.c-net.org/d19e4cf2-2277-e7a0-0dc4-e778314d8410 | debug log 6030750 bytes read from host https://paste.c-net.org/eca28aea-2148-d93b-f6f0-4f9d84cdc825**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18158 | +3728 | 182/276 | 85 | 568 | 1 errors; start 2362ms |
| 2 | open Rates from Market | 6425 | +3263 | 70/107 | 77 | 512 |  |
| 3 | open product | 38 | +2 | 17/29 | 69 | 533 | boot js-start 790534, layout-mounted 791072, cache-read 791179, hydrated 791449, splash-hide 791449, manifest 792781, resolved 792820, core-fetched 798706, core-saved 799452, market-core 799619, details-start 799750, details-fetched 806726, suitability-built 808397, details-saved 808609, post-refresh-wait 811228, refresh-done 811911, rows-prepared 822395, search-index-idle 822395, detail-filters-idle 822395, leading-requested 822395, last-intent 822395, last-pricing 822576, leading-scoped 825788, leading-page 825788, pricing-ready 831703, last-rows 831703, rates-ready 832014, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 373, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8776, filter-runs 2, filter-rows 37739, filter-yields 25, filter-ms 134, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 47 |
| 4 | scroll product | 765 | +48 | 28/57 | 69 | 529 |  |
| 5 | scroll open fees and features | 807 | +79 | 32/57 | 65 | 530 |  |
| 6 | scroll open eligibility and constraints | 800 | -19 | 31/57 | 65 | 530 |  |
| 7 | scroll product sources | 5743 | +5026 | 53/97 | 69 | 652 |  |
| 8 | scroll past attributes to history | 735 | +5 | 31/52 | 65 | 670 |  |
| 9 | back to rates | 37 | -2 | 14/22 | 65 | 656 |  |
| 10 | scroll rates 1 | 735 | -1 | 38/55 | 81 | 659 |  |
| 11 | scroll rates 2 | 813 | +66 | 32/48 | 69 | 666 |  |
| 12 | scroll rates back | 704 | +13 |  |  | 669 |  |
| 13 | restore rates list after scrolls | 14 | +3 | 17/27 | 89 | 686 |  |
| 14 | open lenders | 33 | 0 | 17/22 | 150 | 678 |  |
| 15 | scroll lenders | 858 | +50 | 21/22 | 117 | 674 |  |
| 16 | back from lenders | 31 | -14 | 6/7 | 150 | 678 |  |
| 17 | switch to savings and see a priced account | 41 | +4 | 36/55 | 69 | 695 |  |
| 18 | open savings published catalogue from rates | 32 | -1 | 19/34 | 93 | 694 |  |
| 19 | back from savings catalogue | 34 | -7 | 20/31 | 93 | 713 |  |
| 20 | switch to term deposits and see a priced offer | 3252 | +307 | 57/86 | 77 | 752 |  |
| 21 | open td published catalogue from rates | 36 | +2 | 25/38 | 85 | 738 |  |
| 22 | back from td catalogue | 38 | +6 | 23/32 | 85 | 775 |  |
| 23 | switch to home loans | 2304 | -302 | 7/11 | 97 | 844 |  |
| 24 | open filters | 31 | -6 | 23/26 | 150 | 829 |  |
| 25 | close filters | 34 | 0 | 6/8 | 150 | 828 |  |
| 26 | open market from rates changes | 32 | -7 | 31/57 | 69 | 840 |  |
| 27 | return to rates after changes | 32 | -4 | 17/27 | 113 | 848 |  |
| 28 | open market | 35 | +2 | 22/35 | 101 | 778 |  |
| 29 | open bank behaviour | 39 | +4 | 21/34 | 109 | 790 |  |
| 30 | compare responses to cuts | 35 | -22 | 7/12 | 61 | 786 |  |
| 31 | return from bank behaviour | 42 | +6 | 17/31 | 81 | 786 |  |
| 32 | open bank response fact sheet | 35 | -13 | 29/48 | 73 | 791 |  |
| 33 | verify and dismiss native bank response share | 13 | +1 | 10/20 | 150 | 789 |  |
| 34 | return from bank response fact sheet | 36 | -6 | 13/24 | 69 | 791 |  |
| 35 | open rba | 2867 | +296 | 86/103 | 61 | 806 |  |
| 36 | scroll rba | 862 | +113 | 31/56 | 65 | 798 |  |
| 37 | back from rba | 37 | -3 | 10/18 | 81 | 800 |  |
| 38 | collapse market movers before sharing | 37 | +3 | 10/14 | 69 | 797 |  |
| 39 | open customer benefit ranks | 39 | +11 | 7/13 | 53 | 799 |  |
| 40 | collapse customer benefit before sharing | 39 | +9 | 6/12 | 42 | 798 |  |
| 41 | verify and dismiss native Market changes share | 13 | +1 | 23/40 | 73 | 801 |  |
| 42 | scroll market | 722 | -51 | 31/53 | 73 | 799 |  |
| 43 | open saved | 37 | +1 | 21/35 | 89 | 803 |  |
| 44 | open saved bonus planner | 51 | +13 | 7/13 | 69 | 800 |  |
| 45 | inspect savings switch costs | 42 | +10 | 7/12 | 53 | 801 |  |
| 46 | collapse savings switch costs | 40 | +4 | 6/14 | 53 | 801 |  |
| 47 | return to rates | 39 | +5 | 14/20 | 93 | 809 |  |
| 48 | verify Income Plus rate history | 2751 | -116 | 20/26 | 350 | 332 | 1 errors |
| 49 | start category switch | 20 | -18 | 73/108 | 85 | 392 |  |
| 50 | open term deposits | 88 | -2757 | 55/77 | 85 | 483 | boot js-start 1263156, layout-mounted 1263667, hydrated 1264217, splash-hide 1264217, cache-read 1266696, core-ready 1266742, manifest 1270320, resolved 1270387, details-cache-read 1273815, suitability-built 1273816, post-refresh-wait 1273970, rows-prepared 1275402, search-index-idle 1275402, detail-filters-idle 1275402, leading-requested 1275402, last-intent 1275402, last-pricing 1276533, leading-scoped 1278794, leading-page 1278794, pricing-ready 1285077, last-rows 1285077, rates-ready 1287353, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 156, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6376, filter-yields 7, pricing-scope-ms 8350, filter-ms 553, sort-runs 1, sort-rows 3203, sort-yields 3, sort-ms 70 |
| 51 | verify term deposit rates | 803 | +46 | 33/49 | 73 | 526 |  |
| 52 | inspect term deposit quote | 2284 | +2246 | 21/34 | 77 | 521 |  |
| 53 | return from term deposit quote | 44 | +8 | 13/24 | 61 | 527 |  |
| 54 | restore home loans | 2857 | +2821 | 58/76 | 77 | 589 |  |
| 55 | start search from rates | 16 | +3 | 15/26 | 69 | 599 |  |
| 56 | open savings search | 51 | +10 | 35/58 | 77 | 604 |  |
| 57 | inspect savings quote | 43 | -32 | 16/31 | 85 | 608 |  |
| 58 | return from savings quote | 42 | +6 | 14/23 | 65 | 606 |  |
| 59 | search Macquarie | 156 | -4 | 49/54 | 150 | 618 |  |
| 60 | verify Macquarie result | 29 | +15 | 13/15 | 17 | 610 | 1 errors |
| 61 | clear query and restore results | 42 | +6 | 26/35 | 93 | 623 |  |
| 62 | return from savings search | 54 | +22 | 13/18 | 65 | 631 |  |
| 63 | start filter rollback | 16 | +2 | 20/31 | 65 | 646 | 29 errors |
| 64 | open mortgage filter draft | 39 | +4 | 19/25 | 150 | 640 |  |
| 65 | select fixed in draft | 42 | -2 | 13/13 | 85 | 637 |  |
| 66 | discard unsaved filter draft | 41 | +6 | 6/7 | 113 | 640 |  |
| 67 | verify fixed was not applied | 41 | +6 | 22/25 | 121 | 644 |  |
| 68 | close verified filter draft | 41 | +5 | 6/8 | 117 | 643 |  |
| 69 | start save from rates | 5857 | +5843 | 13/14 | 32 | 649 |  |
| 70 | open unsaved rate | 43 | +4 | 17/27 | 69 | 663 |  |
| 71 | save a rate | 40 | -40 | 19/25 | 250 | 660 |  |
| 72 | keep alerts off | 45 | +11 | 5/6 | 129 | 660 |  |
| 73 | leave saved product | 44 | +11 | 12/22 | 69 | 665 |  |
| 74 | restart with a saved rate | 12196 | +6019 | 177/254 | 85 | 293 | 1 errors; start 2180ms |
| 75 | verify saved rate after restart | 4493 | +4460 | 23/38 | 200 | 333 |  |
| 76 | dismiss update before saved product | 41 | +29 | 2/3 | 32 | 324 |  |
| 77 | open product from saved rates | 52 | +17 | 15/25 | 150 | 428 |  |
| 78 | remove saved rate | 48 | +14 | 11/16 | 48 | 471 |  |
| 79 | leave removed product | 6692 | +2294 | 15/25 | 61 | 496 |  |
| 80 | follow browse rates recovery | 4525 | +617 | 78/118 | 77 | 556 |  |
| 81 | start compare from rates | 17 | +2 | 15/22 | 69 | 590 | boot js-start 1466380, layout-mounted 1466795, hydrated 1466953, splash-hide 1466953, cache-read 1473772, core-ready 1473870, market-core 1474255, manifest 1475909, resolved 1475947, post-refresh-wait 1476945, details-cache-read 1515927, suitability-built 1515928, rows-prepared 1534717, search-index-idle 1534717, detail-filters-idle 1534717, leading-requested 1534717, last-intent 1534717, last-pricing 1536016, leading-scoped 1538212, leading-page 1538212, pricing-ready 1544428, last-rows 1544428, rates-ready 1545347, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 384, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7860, filter-runs 2, filter-rows 37739, filter-yields 27, filter-ms 630, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 80 |
| 82 | enter selection mode | 48 | +13 | 11/16 | 73 | 583 |  |
| 83 | select first comparison rate | 43 | +1 | 9/14 | 77 | 589 |  |
| 84 | select second comparison rate | 51 | +14 | 9/15 | 61 | 589 |  |
| 85 | open two-rate comparison | 52 | +18 | 22/30 | 117 | 608 |  |
| 86 | return from two-rate comparison | 53 | +12 | 19/29 | 89 | 607 |  |
| 87 | open savings profile | 16 | +3 | 15/26 | 73 | 601 |  |
| 88 | open savings features | 41 | +3 | 20/22 | 150 | 600 |  |
| 89 | require Card access | 39 | +5 | 12/15 | 93 | 630 |  |
| 90 | require PayID | 6543 | +2197 | 12/14 | 85 | 640 |  |
| 91 | require Unlimited transactions | 11009 | +2345 | 10/13 | 109 | 649 |  |
| 92 | require Bill payment | 10973 | +2392 | 12/16 | 89 | 665 |  |
| 93 | save four savings features | 10877 | +2225 | 12/15 | 105 | 668 |  |
| 94 | open savings rate kinds | 43 | +5 | 21/25 | 200 | 666 |  |
| 95 | choose ongoing savings | 54 | +4 | 17/20 | 97 | 671 |  |
| 96 | reconcile saved savings matches | 26 | +10 | 43/60 | 73 | 677 |  |
| 97 | narrow saved accounts to an empty search | 6723 | +2235 | 61/77 | 97 | 708 |  |
| 98 | reset empty savings view | 43 | +4 | 19/26 | 81 | 695 | 1 errors |
| 99 | open a priced matching account | 45 | +8 | 19/34 | 69 | 700 |  |
| 100 | restore audit profile | 15 | +2 | 13/23 | 61 | 708 |  |
| 101 | clear audit requirements | 39 | +4 | 32/58 | 73 | 701 |  |
| 102 | leave savings profile | 10872 | +10832 | 12/25 | 69 | 721 |  |
| 103 | restore home loans rates | 35 | -13070 | 133/173 | 77 | 743 |  |
| 104 | cold start | 4447 | +423 | 32/51 | 200 | 336 | 1 errors; start 1672ms |
| 105 | /browse | 20 | -2 | 20/29 | 85 | 504 | boot js-start 1772286, layout-mounted 1772450, hydrated 1772548, splash-hide 1772548, cache-read 1774799, core-ready 1774815, market-core 1774860, manifest 1776283, resolved 1776308, post-refresh-wait 1777439, rows-prepared 1787381, search-index-idle 1787381, detail-filters-idle 1787381, leading-requested 1787381, last-intent 1787381, last-pricing 1787784, leading-scoped 1788508, leading-page 1788508, pricing-ready 1789077, last-rows 1789077, rates-ready 1789361, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1055, filter-runs 2, filter-rows 37739, filter-yields 27, filter-ms 149, sort-runs 1, sort-rows 2167, sort-yields 4, sort-ms 47 |
| 106 | /watchlist | 16 | +3 | 10/19 | 48 | 509 |  |
| 107 | /market | 4377 | +2191 | 20/34 | 69 | 506 |  |
| 108 | /tools | 2858 | +210 | 21/27 | 400 | 274 | 1 errors |
| 109 | /trends | 15 | +2 | 23/37 | 81 | 242 |  |
| 110 | /search | 21 | +7 | 33/47 | 150 | 416 | boot js-start 1819895, layout-mounted 1820071, hydrated 1820072, splash-hide 1820072, cache-read 1822508, core-ready 1822524, rows-prepared 1822761, search-index-idle 1822761, detail-filters-idle 1822761, last-intent 1822761, manifest 1825818, resolved 1825842, post-refresh-wait 1826364, leading-requested 1846398, last-pricing 1846544, leading-scoped 1847889, leading-page 1847889, pricing-ready 1848440, last-rows 1848440, rates-ready 1848904, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1253, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37739, filter-yields 10, filter-ms 278, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 29 |
| 111 | /banks | 15 | -2 | 28/34 | 97 | 504 |  |
| 112 | /bank-behaviour | 15 | +2 | 25/33 | 105 | 541 |  |
| 113 | /bank-rates | 16 | +3 | 18/28 | 57 | 545 |  |
| 114 | /categories | 21 | +9 | 32/39 | 101 | 598 |  |
| 115 | /catalogue | 16 | 0 | 32/42 | 93 | 587 |  |
| 116 | /compare | 21 | -5 | 12/19 | 97 | 607 |  |
| 117 | /matches | 13 | -1 | 35/51 | 81 | 611 |  |
| 118 | /calculator | 2526 | -896 | 23/28 | 250 | 284 | 1 errors |
| 119 | /projections | 7761 | +7749 | 19/27 | 400 | 282 | 2 errors |
| 120 | /profile | 14 | +2 | 11/22 | 61 | 244 |  |
| 121 | /research | 2199 | +2187 | 19/30 | 65 | 312 |  |
| 122 | /rba | 15 | +4 | 10/24 | 61 | 325 |  |
| 123 | /rba-response | 17 | +5 | 17/31 | 65 | 315 |  |
| 124 | /settings | 15 | +3 | 22/41 | 65 | 343 |  |
| 125 | /about | 15 | +3 | 11/24 | 61 | 350 |  |
| 126 | /terms | 15 | +3 | 12/22 | 57 | 355 |  |
| 127 | /privacy | 15 | +3 |  |  | 344 |  |
| 128 | /third-party-notices | 13 | +1 | 11/24 | 53 | 358 |  |
| 129 | /node | 4387 | +1784 | 28/44 | 133 | 465 | boot js-start 1946287, layout-mounted 1946493, hydrated 1946494, splash-hide 1946494, cache-read 1949517, core-ready 1949547, manifest 1952118, resolved 1952142, post-refresh-wait 1953263, rows-prepared 2070848, search-index-idle 2070848, detail-filters-idle 2070848, leading-requested 2070848, last-intent 2070848, pricing-ready 2071582, last-catalogue 2071582, details-cache-read 2077254, suitability-built 2077254, rates-ready 2077362, pricing-starts 1 |
| 130 | /passthrough | 22 | -2206 | 18/20 | 150 | 442 |  |
| 131 | /calculation-receipt | 14 | +2 | 14/23 | 61 | 452 |  |
| 132 | /rate-receipt | 15 | -1 | 8/10 | 73 | 448 |  |
| 133 | warm resume | 1220 | +498 | 4/5 | 200 | 455 |  |
| 134 | cold relaunch | 4478 | +480 | 38/51 | 300 | 326 | 1 errors; start 1288ms |
| 135 | about | 17 | +4 | 11/23 | 65 | 329 |  |
| 136 | audit screen | 40 | +9 | 94/226 | 57 | 318 |  |
| 137 | audit 0 min | 0 | 0 | 23/27 | 93 | 786 |  |
| 138 | audit 2 min | 0 | 0 | 1183/1404 | 101 | 1011 | 80 errors |
| 139 | audit 3 min | 0 |  | 961/1126 | 101 | 1240 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 654/801 | 97 | 1328 | 80 errors |
| 141 | audit 6 min | 0 |  | 534/615 | 109 | 1251 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 1054/1267 | 101 | 1454 | 80 errors |
| 143 | audit 9 min | 0 |  | 376/444 | 93 | 1640 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 653/765 | 101 | 1562 | 80 errors |
| 145 | audit 11 min | 0 | 0 | 370/460 | 97 | 1631 | 80 errors |
| 146 | audit 13 min | 0 |  | 142/174 | 46 | 1416 |  |
| 147 | audit 14 min | 0 |  | 34/45 | 73 | 1578 |  |
| 148 | audit finished | 0 | 0 | 64/143 | 61 | 1579 |  |
| 149 | audit result 1 | 0 | 0 | 65/129 | 61 | 1579 |  |
| 150 | audit result 2 | 0 | 0 | 27/58 | 65 | 1576 |  |
| 151 | audit result 3 | 0 | 0 | 28/55 | 69 | 1579 |  |
| 152 | audit result 4 | 0 | 0 | 13/27 | 53 | 1577 |  |
| 153 | audit result 5 | 0 | 0 | 30/57 | 65 | 1577 |  |
| 154 | audit result 6 | 0 | 0 | 29/59 | 65 | 1580 |  |
| 155 | audit result 7 | 0 | 0 | 12/27 | 61 | 1578 |  |
| 156 | audit result 8 | 0 | 0 | 12/29 | 61 | 1582 |  |
| 157 | audit result 9 | 0 | 0 | 11/28 | 53 | 1583 |  |
| 158 | audit result 10 | 0 | 0 | 13/28 | 65 | 1581 |  |
| 159 | audit result 11 | 0 | 0 | 13/29 | 65 | 1584 |  |
| 160 | audit result 12 | 0 | 0 | 15/28 | 69 | 1582 |  |
| 161 | about for debug log | 14 | -3 | 27/54 | 57 | 1441 |  |
| 162 | debug log screen | 15 | -4 | 102/227 | 57 | 1423 |  |
| 163 | debug log uploaded | 0 | 0 | 24/29 | 97 | 1644 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21918): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8756 for commandId: blur
```

## Errors

### 1 open app
```
12-17 09:42:35.408 E/australianrates(16071): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 09:50:28.136 E/australianrates(21918): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 09:52:12.985 E/FrameTracker(21918): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	... 19 more
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at B3.h.doFrame(SourceFile:1)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.os.Looper.loop(Looper.java:294)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 09:52:32.317 E/unknown:MountItemDispatcher(21918): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-17 09:53:51.114 E/australianrates(24695): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-17 09:57:55.440 E/FrameTracker(24695): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-17 09:58:57.449 E/australianrates(28628): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-17 09:59:45.398 E/australianrates(29277): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-17 10:01:33.870 E/australianrates(30710): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-17 10:01:51.676 E/australianrates(30986): Not starting debugger since process cannot load the jdwp agent.
12-17 10:01:53.111 E/unknown:StateWrapperImpl(30986): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-17 10:04:54.415 E/australianrates( 1515): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-17 10:06:11.740 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12205.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":227.5,"liveStage:revision:verified:ms":66.7,"liveStage:Core asset:downloaded:ms":291.8,"liveStage:Core asset:hash-verified:ms":7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":338.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":203.4,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":844,"liveStage:Details asset:downloaded:ms":1887.7,"liveStage:Details asset:hash-verified:ms":37.7,"liveStage:Details asset:native-inflated-and-tex…
12-17 10:06:11.742 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:06:11.742 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:06:11.742 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:06:11.742 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:06:11.742 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:06:11.742 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:06:11.742 E/unknown:ReactNative( 1515): _next@1:598190
```

### 139 audit 3 min
```
12-17 10:08:14.029 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":3914.2,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-22","renderRevisionAfter":"state-25","actionMs":0.2,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-17 10:08:14.031 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:08:14.031 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:08:14.031 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:08:14.031 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:08:14.031 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:08:14.031 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:08:14.031 E/unknown:ReactNative( 1515): _next@1:598190
```

### 140 audit 5 min
```
12-17 10:10:05.794 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":934.8,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":206.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":60,"forwardWorkMs":60,"navigationCommitMs":0,"firstReadyFrameMs":59.9,"firstReadyFrameO…
12-17 10:10:05.795 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:10:05.795 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:10:05.795 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:10:05.795 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:10:05.795 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:10:05.795 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:10:05.795 E/unknown:ReactNative( 1515): _next@1:598190
```

### 141 audit 6 min
```
12-17 10:11:28.932 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":4339,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":206.6,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"sc…
12-17 10:11:28.934 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:11:28.934 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:11:28.934 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:11:28.934 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:11:28.934 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:11:28.934 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:11:28.934 E/unknown:ReactNative( 1515): _next@1:598190
```

### 142 audit 7 min
```
12-17 10:12:20.927 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":5915.6,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-20","renderRevisionAfter":"state-23","actionMs":0.2,"preActionWaitMs":0.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-17 10:12:20.929 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:12:20.929 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:12:20.929 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:12:20.929 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:12:20.929 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:12:20.929 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:12:20.929 E/unknown:ReactNative( 1515): _next@1:598190
```

### 143 audit 9 min
```
12-17 10:14:17.627 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":3820.7,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":765.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":57.6,"forwardWorkMs":57.6,"navigationCommitMs":0.1,"firstReadyFrameMs":57.5,"firstReadyFrameObserved":true,"…
12-17 10:14:17.628 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:14:17.628 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:14:17.628 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:14:17.628 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:14:17.628 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:14:17.628 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:14:17.628 E/unknown:ReactNative( 1515): _next@1:598190
```

### 144 audit 10 min
```
12-17 10:15:14.167 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":1600.1,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":257.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":47.6,"forwardWorkMs":47.6,"navigationCommitMs":0,"firstReadyFrameMs":47.5,"firstReadyFrameObserved":true,"readinessMs":47.5,"backgroundSettleMs":1261.6,"readinessQuietW…
12-17 10:15:14.169 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:15:14.169 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:15:14.169 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:15:14.169 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:15:14.169 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:15:14.169 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:15:14.169 E/unknown:ReactNative( 1515): _next@1:598190
```

### 145 audit 11 min
```
12-17 10:16:29.544 E/ReactNativeJS( 1515): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxre96yu-034ba481eed80064","check":{"id":"deep-repeat.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (repeat)","kind":"journey","status":"fail","durationMs":5552.7,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":133.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1583.8,"forwardWorkMs":1583.8,"navigationCommitMs":1583.5,"firstReadyFrameMs":0.3,"first…
12-17 10:16:29.545 E/unknown:ReactNative( 1515): ?anon_0_@1:3955505
12-17 10:16:29.545 E/unknown:ReactNative( 1515): ?anon_0_@1:3961310
12-17 10:16:29.545 E/unknown:ReactNative( 1515): SyntheticError@1:166187
12-17 10:16:29.545 E/unknown:ReactNative( 1515): Wrapper@1:166702
12-17 10:16:29.545 E/unknown:ReactNative( 1515): _callSuper@1:151566
12-17 10:16:29.545 E/unknown:ReactNative( 1515): _construct@1:167050
12-17 10:16:29.545 E/unknown:ReactNative( 1515): _next@1:598190
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 8 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 9 / 85 | 9 / 634 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 349
CDR values within rate type and published term: value present 4945, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

