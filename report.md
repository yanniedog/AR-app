# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 7 friction, 4 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: Settle budget exceeded on "open mortgage filter draft" · destination verified afterwards
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "start category switch" content 0.1 s to 2.7 s
- Slower: "inspect savings quote" content 3.1 s to 7.2 s
- Slower: Dropped frames 76% to 91% on "search Macquarie"
- Slower: "choose ongoing savings" content 3.2 s to 6.6 s

**Initial Rates readiness:** 27.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #126 /node: 17.5 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 161 steps | crashes 0 | step failures 2 | settle timeouts 2 | steps with JS/native errors 19
Baseline 1.0.598
**Audit live: outcome unverified | runner: result upload uncertain | 906 s | audit log not uploaded | debug log fetch failed (fetch failed) https://paste.rs/dNS9x**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11041 | -3858 | 144/230 | 81 | 620 | 1 errors; start 2409ms |
| 2 | open Rates from Market | 3045 | -29238 | 66/102 | 73 | 666 |  |
| 3 | open product | 39 | -15 | 14/25 | 97 | 692 | boot js-start 954838, layout-mounted 955375, cache-read 955497, hydrated 955939, splash-hide 955939, manifest 956735, resolved 956782, core-fetched 961355, core-saved 961945, browse-ready 961991, market-core 962198, details-start 965448, rows-prepared 976625, search-index-idle 976625, detail-filters-idle 976625, leading-requested 976625, last-intent 976625, last-pricing 976907, leading-scoped 979534, leading-page 979534, pricing-ready 981392, last-rows 981392, rates-ready 982588, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4051, filter-runs 2, filter-rows 36294, filter-yields 20, filter-ms 735, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 335 |
| 4 | scroll product | 730 | -56 | 27/55 | 69 | 692 |  |
| 5 | scroll open fees and features | 754 | -14 | 27/57 | 65 | 771 |  |
| 6 | scroll open eligibility and constraints | 752 | -2549 | 32/57 | 73 | 739 |  |
| 7 | scroll product sources | 740 | +32 | 36/68 | 69 | 874 |  |
| 8 | scroll past attributes to history | 749 | -75 | 30/56 | 65 | 611 |  |
| 9 | back to rates | 37 | -8 | 26/42 | 69 | 630 |  |
| 10 | scroll rates 1 | 752 | -3 | 31/53 | 69 | 699 |  |
| 11 | scroll rates 2 | 805 | +23 | 26/39 | 81 | 745 |  |
| 12 | scroll rates back | 702 | -7 |  |  | 761 |  |
| 13 | restore rates list after scrolls | 14 | -13 | 20/43 | 61 | 772 |  |
| 14 | open lenders | 57 | -9780 | 22/27 | 133 | 759 |  |
| 15 | scroll lenders | 849 | -11 | 21/24 | 109 | 777 |  |
| 16 | back from lenders | 36 | -11 | 4/6 | 129 | 770 |  |
| 17 | switch to savings and see a priced account | 46 | -26 | 27/42 | 73 | 781 |  |
| 18 | open savings published catalogue from rates | 44 | -6698 | 21/34 | 97 | 778 |  |
| 19 | back from savings catalogue | 37 | -3 | 20/33 | 85 | 795 |  |
| 20 | switch to term deposits and see a priced offer | 2965 | -332 | 42/72 | 69 | 839 |  |
| 21 | open td published catalogue from rates | 44 | 0 | 28/40 | 77 | 820 |  |
| 22 | back from td catalogue | 42 | +2 | 22/33 | 93 | 853 |  |
| 23 | switch to home loans | 39 | -22 | 7/10 | 121 | 877 |  |
| 24 | open filters | 48 | -20 | 23/29 | 200 | 857 |  |
| 25 | close filters | 41 | -25 | 9/11 | 101 | 822 |  |
| 26 | open market from rates changes | 44 | -15 | 32/56 | 65 | 826 |  |
| 27 | return to rates after changes | 40 | +1 | 17/22 | 109 | 841 |  |
| 28 | open market | 41 | -7 | 19/30 | 101 | 845 |  |
| 29 | open bank behaviour | 41 | -18 | 23/35 | 101 | 855 |  |
| 30 | compare responses to cuts | 40 | -18 | 8/14 | 46 | 851 |  |
| 31 | return from bank behaviour | 37 | -10 | 18/33 | 69 | 861 |  |
| 32 | open bank response fact sheet | 40 | -76 | 28/53 | 65 | 869 |  |
| 33 | verify and dismiss native bank response share | 13 | -4 | 9/18 | 150 | 858 |  |
| 34 | return from bank response fact sheet | 40 | 0 | 11/24 | 73 | 856 |  |
| 35 | open rba | 2583 | -11 | 46/69 | 57 | 870 |  |
| 36 | scroll rba | 768 | +43 | 28/57 | 61 | 864 |  |
| 37 | back from rba | 48 | +1 | 10/19 | 65 | 867 |  |
| 38 | collapse market movers before sharing | 40 | -25 | 8/14 | 57 | 863 |  |
| 39 | open customer benefit ranks | 39 | -33 | 6/12 | 61 | 865 |  |
| 40 | collapse customer benefit before sharing | 51 | +2 | 6/15 | 36 | 864 |  |
| 41 | verify and dismiss native Market changes share | 13 | -3 | 24/55 | 81 | 866 |  |
| 42 | scroll market | 728 | -51 | 12/26 | 61 | 865 |  |
| 43 | open saved | 38 | -3 | 16/30 | 77 | 867 |  |
| 44 | open saved bonus planner | 42 | -5 | 9/11 | 53 | 865 |  |
| 45 | inspect savings switch costs | 58 | +5 | 8/11 | 57 | 867 |  |
| 46 | collapse savings switch costs | 39 | -4 | 7/14 | 44 | 867 |  |
| 47 | return to rates | 40 | -12 | 13/19 | 113 | 869 |  |
| 48 | verify Income Plus rate history | 121 | -2700 | 24/37 | 150 | 496 | 1 errors |
| 49 | start category switch | 18 | -105 | 58/94 | 77 | 501 | boot js-start 1425646, layout-mounted 1425934, hydrated 1427175, splash-hide 1427175, cache-read 1428955, core-ready 1428973, manifest 1432730, resolved 1432867, rows-prepared 1437711, search-index-idle 1437711, detail-filters-idle 1437711, leading-requested 1437711, last-intent 1437711, last-pricing 1438548, leading-scoped 1440236, leading-page 1440236, pricing-ready 1441091, last-rows 1441091, rates-ready 1441584, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1904, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 275, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 79 |
| 50 | open term deposits | 5846 | +1580 | 121/192 | 69 | 537 |  |
| 51 | verify term deposit rates | 801 | -46 | 36/50 | 73 | 549 |  |
| 52 | inspect term deposit quote | 45 | -7 | 19/30 | 77 | 560 |  |
| 53 | return from term deposit quote | 45 | +3 | 14/22 | 77 | 566 |  |
| 54 | restore home loans | 39 | -23059 | 19/31 | 61 | 610 |  |
| 55 | start search from rates | 15 | -3 | 16/27 | 61 | 596 |  |
| 56 | open savings search | 159 | -6349 | 54/94 | 77 | 489 |  |
| 57 | inspect savings quote | 7343 | +7293 | 16/27 | 69 | 572 |  |
| 58 | return from savings quote | 39 | -10 | 11/22 | 81 | 571 |  |
| 59 | search Macquarie | 111 | +73 | 43/47 | 150 | 599 |  |
| 60 | verify Macquarie result | 32 | -4531 | 11/15 | 16 | 589 | 2 errors |
| 61 | clear query and restore results | 37 | -14776 | 16/25 | 65 | 608 |  |
| 62 | return from savings search | 3238 | -120 | 51/86 | 65 | 659 |  |
| 63 | start filter rollback | 15 | -2 | 12/21 | 57 | 662 | 29 errors |
| 64 | open mortgage filter draft | 22337 | -19 | 25/27 | 200 | 629 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4782 | -91 |  |  |  |  |
| 66 | start save from rates | 18 | -1 | 13/15 | 117 | 643 |  |
| 67 | open unsaved rate | 48 | -13 | 14/29 | 85 | 641 |  |
| 68 | save a rate | 37 | -25 | 18/21 | 150 | 635 |  |
| 69 | keep alerts off | 40 | -9 | 4/4 | 117 | 635 |  |
| 70 | leave saved product | 40 | -1 | 12/22 | 65 | 652 |  |
| 71 | restart with a saved rate | 9009 | -1282 | 134/231 | 73 | 323 | 1 errors; start 1429ms |
| 72 | verify saved rate after restart | 42 | -4460 | 26/46 | 77 | 328 |  |
| 73 | dismiss update before saved product | 14 | -3 |  |  | 323 |  |
| 74 | open product from saved rates | 45 | +2 | 16/28 | 69 | 668 |  |
| 75 | remove saved rate | 41 | -9 | 9/15 | 73 | 653 |  |
| 76 | leave removed product | 39 | -5 | 13/23 | 77 | 653 |  |
| 77 | follow browse rates recovery | 4633 | -18760 | 90/153 | 77 | 681 |  |
| 78 | start compare from rates | 14 | -7017 | 16/26 | 65 | 697 | boot js-start 1634151, layout-mounted 1634339, hydrated 1634339, splash-hide 1634339, cache-read 1638668, core-ready 1638784, market-core 1639082, manifest 1640296, resolved 1640509, post-refresh-wait 1641636, rows-prepared 1697996, search-index-idle 1697996, detail-filters-idle 1697996, leading-requested 1697996, last-intent 1697996, last-pricing 1698980, leading-scoped 1702237, leading-page 1702237, pricing-ready 1704172, last-rows 1704172, rates-ready 1705386, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4445, filter-runs 2, filter-rows 36294, filter-yields 22, filter-ms 870, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 211 |
| 79 | enter selection mode | 41 | -4 | 11/14 | 57 | 702 |  |
| 80 | select first comparison rate | 36 | -5 | 10/17 | 40 | 708 |  |
| 81 | select second comparison rate | 42 | -19 | 8/16 | 53 | 714 |  |
| 82 | open two-rate comparison | 42 | -2 | 24/35 | 117 | 647 |  |
| 83 | return from two-rate comparison | 38 | -2 | 42/70 | 81 | 687 |  |
| 84 | open savings profile | 13 | -9 | 11/26 | 57 | 793 |  |
| 85 | open savings features | 43 | -8817 | 20/25 | 150 | 805 |  |
| 86 | require Card access | 35 | -19 | 14/18 | 77 | 817 |  |
| 87 | require PayID | 4382 | -4634 | 15/17 | 73 | 599 |  |
| 88 | require Unlimited transactions | 6579 | -2334 | 10/16 | 73 | 646 |  |
| 89 | require Bill payment | 4504 | -4369 | 13/15 | 61 | 733 |  |
| 90 | save four savings features | 6618 | -2332 | 12/15 | 89 | 737 |  |
| 91 | open savings rate kinds | 38 | -2 | 21/25 | 150 | 718 |  |
| 92 | choose ongoing savings | 4550 | +4508 | 13/21 | 105 | 721 |  |
| 93 | reconcile saved savings matches | 14 | -6677 | 28/55 | 69 | 727 |  |
| 94 | narrow saved accounts to an empty search | 2250 | -2359 | 53/77 | 93 | 757 |  |
| 95 | reset empty savings view | 31 | -17 | 18/23 | 69 | 744 | 2 errors |
| 96 | open a priced matching account | 32 | -19 | 17/35 | 61 | 748 |  |
| 97 | restore audit profile | 14 | -1 | 12/25 | 48 | 746 |  |
| 98 | clear audit requirements | 36 | -9 | 28/63 | 61 | 748 |  |
| 99 | leave savings profile | 6612 | -4531 | 12/26 | 65 | 731 |  |
| 100 | restore home loans rates | 14 | -3774 | 49/82 | 73 | 749 |  |
| 101 | cold start | 4132 | -953 | 31/53 | 150 | 316 | 1 errors; start 1167ms |
| 102 | /browse | 17 | -3307 | 17/26 | 97 | 660 | boot js-start 1908583, layout-mounted 1908756, hydrated 1908782, splash-hide 1908782, cache-read 1910625, core-ready 1910637, market-core 1910732, manifest 1911891, resolved 1911909, post-refresh-wait 1912314, rows-prepared 1922618, search-index-idle 1922618, detail-filters-idle 1922618, leading-requested 1922618, last-intent 1922618, last-pricing 1922898, leading-scoped 1923479, leading-page 1923479, pricing-ready 1923953, last-rows 1923953, rates-ready 1924140, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 701, filter-runs 2, filter-rows 36294, filter-yields 17, filter-ms 94, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 35 |
| 103 | /watchlist | 15 | -3 | 11/18 | 53 | 667 |  |
| 104 | /market | 16 | -2 | 10/18 | 53 | 670 |  |
| 105 | /tools | 2649 | +2632 | 19/31 | 250 | 280 | 1 errors |
| 106 | /trends | 13 | -3 | 17/31 | 61 | 237 |  |
| 107 | /search | 16 | -1 | 31/43 | 109 | 488 | boot js-start 1949027, layout-mounted 1949197, hydrated 1949197, splash-hide 1949197, cache-read 1951043, core-ready 1951056, rows-prepared 1951303, search-index-idle 1951303, detail-filters-idle 1951303, last-intent 1951303, manifest 1954376, resolved 1954417, post-refresh-wait 1954858, leading-requested 1974817, last-pricing 1974913, leading-scoped 1975816, leading-page 1975816, pricing-ready 1976321, last-rows 1976321, rates-ready 1976478, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 923, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 70, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 28 |
| 108 | /banks | 18 | -11 | 27/37 | 109 | 500 |  |
| 109 | /bank-behaviour | 16 | 0 | 23/34 | 77 | 507 |  |
| 110 | /bank-rates | 14 | -2201 | 19/31 | 53 | 530 |  |
| 111 | /categories | 16 | -4452 | 30/42 | 89 | 563 |  |
| 112 | /catalogue | 6571 | +6556 | 27/46 | 101 | 694 |  |
| 113 | /compare | 4505 | +4489 | 14/18 | 97 | 522 |  |
| 114 | /matches | 13 | -2349 | 31/53 | 77 | 523 |  |
| 115 | /calculator | 64 | +43 | 16/25 | 150 | 267 | 1 errors |
| 116 | /projections | 139 | +122 | 17/27 | 250 | 267 | 1 errors |
| 117 | /profile | 13 | -2 | 12/27 | 61 | 227 |  |
| 118 | /research | 18 | +2 | 18/34 | 61 | 336 |  |
| 119 | /rba | 13 | -3 | 12/26 | 77 | 343 |  |
| 120 | /rba-response | 13 | -2 | 18/33 | 61 | 343 |  |
| 121 | /settings | 12 | -4 | 11/26 | 61 | 351 |  |
| 122 | /about | 14 | -1 | 10/24 | 53 | 351 |  |
| 123 | /terms | 13 | -3 | 13/25 | 57 | 350 |  |
| 124 | /privacy | 13 | -4 |  |  | 350 |  |
| 125 | /third-party-notices | 14 | -2 | 11/25 | 57 | 353 |  |
| 126 | /node | 22338 | +22321 | 20/29 | 200 | 677 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 15 | -2 | 31/56 | 85 | 678 |  |
| 128 | /calculation-receipt | 16 | -1 | 13/23 | 65 | 683 |  |
| 129 | /rate-receipt | 13 | -2 | 7/13 | 69 | 698 |  |
| 130 | warm resume | 997 | +161 | 4/4 | 150 | 686 | start 576ms |
| 131 | cold relaunch | 3920 | -3129 | 31/51 | 150 | 324 | 1 errors; start 1091ms |
| 132 | about | 13 | -2246 | 8/23 | 57 | 330 |  |
| 133 | audit screen | 32 | -19 | 87/237 | 48 | 320 |  |
| 134 | audit 0 min | 0 | 0 | 19/24 | 65 | 749 |  |
| 135 | audit 2 min | 0 |  | 1085/1286 | 101 | 851 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 706/820 | 101 | 1153 | 80 errors |
| 137 | audit 5 min | 0 |  | 831/1023 | 93 | 1212 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 487/590 | 105 | 1330 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 615/721 | 101 | 1246 | 80 errors |
| 140 | audit 9 min | 0 |  | 659/817 | 101 | 1276 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 358/452 | 89 | 1330 | 80 errors |
| 142 | audit 11 min | 0 | 0 | 737/897 | 101 | 1299 | 80 errors |
| 143 | audit 13 min | 0 | 0 | 173/226 | 44 | 1325 |  |
| 144 | audit 14 min | 0 |  | 25/36 | 69 | 1332 |  |
| 145 | audit 15 min | 0 | 0 | 75/185 | 61 | 1308 |  |
| 146 | audit finished | 0 | 0 |  |  | 1306 | no uploaded log URL (result upload uncertain) |
| 147 | audit result 1 | 0 | 0 | 82/176 | 65 | 1313 |  |
| 148 | audit result 2 | 0 | 0 | 27/60 | 61 | 1307 |  |
| 149 | audit result 3 | 0 | 0 | 26/58 | 65 | 1310 |  |
| 150 | audit result 4 | 0 | 0 | 28/57 | 65 | 1311 |  |
| 151 | audit result 5 | 0 | 0 | 12/28 | 46 | 1309 |  |
| 152 | audit result 6 | 0 | 0 | 24/58 | 61 | 1311 |  |
| 153 | audit result 7 | 0 | 0 | 12/29 | 57 | 1309 |  |
| 154 | audit result 8 | 0 | 0 | 11/27 | 65 | 1313 |  |
| 155 | audit result 9 | 0 | 0 | 12/30 | 61 | 1314 |  |
| 156 | audit result 10 | 0 | 0 | 14/30 | 61 | 1312 |  |
| 157 | audit result 11 | 0 | 0 | 12/28 | 61 | 1312 |  |
| 158 | audit result 12 | 0 | 0 | 11/28 | 48 | 1316 |  |
| 159 | about for debug log | 13 | -21431 | 26/55 | 48 | 1321 |  |
| 160 | debug log screen | 14 | -5 | 88/236 | 48 | 1339 |  |
| 161 | debug log uploaded | 0 | 0 | 26/33 | 97 | 1418 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22873): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 04:39:29.818 E/australianrates(17123): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 04:47:20.522 E/australianrates(22873): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 04:49:10.792 E/FrameTracker(22873): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-26 04:49:12.986 E/FrameTracker(22873): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	... 19 more
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at B3.h.doFrame(SourceFile:1)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.os.Looper.loop(Looper.java:294)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 04:49:33.569 E/unknown:MountItemDispatcher(22873): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-26 04:50:49.626 E/australianrates(25573): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-26 04:54:28.975 E/FrameTracker(25573): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-26 04:54:31.464 E/FrameTracker(25573): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-26 04:55:24.297 E/australianrates(29275): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-26 04:56:04.824 E/australianrates(29873): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-26 04:58:04.074 E/australianrates(31377): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-26 04:58:21.058 E/australianrates(31632): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-26 05:01:30.202 E/australianrates( 2561): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 2 min
```
12-26 05:02:43.320 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9629.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":204.5,"liveStage:revision:verified:ms":50.4,"liveStage:Core asset:downloaded:ms":148.8,"liveStage:Core asset:hash-verified:ms":17.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":301.6,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":217.2,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":539.4,"liveStage:Details asset:downloaded:ms":1381.3,"liveStage:Details asset:hash-verified:ms":68.2,"liveStage:Details asset:native-inflated-and-t…
12-26 05:02:43.322 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:02:43.322 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:02:43.322 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:02:43.322 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:02:43.322 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:02:43.322 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:02:43.322 E/unknown:ReactNative( 2561): _next@1:598318
```

### 136 audit 3 min
```
12-26 05:05:01.527 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"journey-lender-warm","label":"Lender details (warm)","kind":"journey","status":"fail","durationMs":1899.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":696.5,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"warm","expectedPath":"/bank/Hume%20Bank","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":696.5,"firstReadyFrameObserved":true,"firstReadyFrameMs":44.99609999964014,"backgroundSettleMs":817.2,"destinationReadinessMs":45,"backgroundTasks":"Bank response analysis","backMs":49.1,"firstBackMs":49.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.5,"backDestination":"/…
12-26 05:05:01.535 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:05:01.535 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:05:01.535 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:05:01.535 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:05:01.535 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:05:01.535 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:05:01.535 E/unknown:ReactNative( 2561): _next@1:598318
```

### 137 audit 5 min
```
12-26 05:06:35.811 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-first-pass.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":2200.7,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-26:1#Hume Bank|12M_FMD|TERM_DEPOSITS|Farm Management Deposit 12M (Interest at Maturity)|1#bankWAW|I1_5|TERM_DEPOSITS|Interest paid monthly 24 months <$25K","actionMs":393.8,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuie…
12-26 05:06:35.812 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:06:35.812 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:06:35.812 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:06:35.812 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:06:35.812 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:06:35.812 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:06:35.812 E/unknown:ReactNative( 2561): _next@1:598318
```

### 138 audit 6 min
```
12-26 05:08:13.114 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":11209.6,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":224.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":5749.2,"forwardWorkMs":5749.2,"navigationCommitMs":0,"firstReadyFrameMs":5749.1,"firstReadyFrameObserved":true,"readinessMs":5749.1,"backgroundSettleMs":52…
12-26 05:08:13.120 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:08:13.120 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:08:13.120 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:08:13.120 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:08:13.120 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:08:13.120 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:08:13.120 E/unknown:ReactNative( 2561): _next@1:598318
```

### 139 audit 8 min
```
12-26 05:09:13.314 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-first-pass.redirect.catalogue.redirect.catalogue.verify","label":"redirect.catalogue: redirect.catalogue.verify (first-pass)","kind":"journey","status":"fail","durationMs":2100.6,"metrics":{"journeyId":"redirect.catalogue.redirect.catalogue.verify","journeyLabel":"redirect.catalogue: redirect.catalogue.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.catalogue","semanticActionId":"redirect.catalogue.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":54.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1355.8,"forwardWorkMs":1355.8,"navigationCommitMs"…
12-26 05:09:13.315 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:09:13.315 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:09:13.315 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:09:13.315 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:09:13.315 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:09:13.315 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:09:13.315 E/unknown:ReactNative( 2561): _next@1:598318
```

### 140 audit 9 min
```
12-26 05:10:52.961 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":2098.7,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"state-1","actionMs":707.6,"preActionWaitMs":121.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFie…
12-26 05:10:52.962 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:10:52.962 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:10:52.962 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:10:52.962 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:10:52.962 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:10:52.962 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:10:52.962 E/unknown:ReactNative( 2561): _next@1:598318
```

### 141 audit 10 min
```
12-26 05:12:01.611 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1267.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Hume%20Bank%7C12M_FMD%7CTERM_DEPOSITS%7CFarm%20Management%20Deposit%2012M%20(Interest%20at%20Maturity)","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":1…
12-26 05:12:01.612 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:12:01.612 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:12:01.612 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:12:01.612 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:12:01.612 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:12:01.612 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:12:01.612 E/unknown:ReactNative( 2561): _next@1:598318
```

### 142 audit 11 min
```
12-26 05:12:54.249 E/ReactNativeJS( 2561): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3ydnrk-7b589363704d696c","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout"…
12-26 05:12:54.252 E/unknown:ReactNative( 2561): ?anon_0_@1:3965723
12-26 05:12:54.252 E/unknown:ReactNative( 2561): ?anon_0_@1:3971528
12-26 05:12:54.252 E/unknown:ReactNative( 2561): SyntheticError@1:166315
12-26 05:12:54.252 E/unknown:ReactNative( 2561): Wrapper@1:166830
12-26 05:12:54.252 E/unknown:ReactNative( 2561): _callSuper@1:151694
12-26 05:12:54.252 E/unknown:ReactNative( 2561): _construct@1:167178
12-26 05:12:54.252 E/unknown:ReactNative( 2561): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 126 | 9 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

