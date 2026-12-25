# App explorer: 1.0.601 (657)

**Real-use session ATTENTION vs 1.0.598: 0 broken, 7 friction, 3 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "start category switch" content 0.1 s to 2.9 s
- Slower: "inspect savings quote" content 3.1 s to 7.7 s
- Slower: "return from two-rate comparison" content 2.5 s to 5.2 s

**Initial Rates readiness:** 26.3 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 5.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #129 /node: 17.1 s loading capture window · loading samples at least 15.1 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 163 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 19
Baseline 1.0.598
**Audit live: outcome failed | 860 s | audit log 858273 bytes (audit-log.txt) https://paste.c-net.org/12417523-2d4d-2c09-b9cf-55ef8cbe7ba6 | debug log 5875584 bytes read from host https://paste.c-net.org/e2b3a115-064c-752d-5675-696d18d1d3da**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11710 | -3189 | 115/251 | 65 | 617 | 1 errors; start 2048ms |
| 2 | open Rates from Market | 3154 | -29129 | 45/96 | 65 | 675 | boot js-start 923479, layout-mounted 924010, cache-read 924130, hydrated 924458, splash-hide 924458, manifest 925145, resolved 925188, core-fetched 929289, core-saved 930158, browse-ready 930230, market-core 930321, details-start 933155, rows-prepared 944907, search-index-idle 944907, detail-filters-idle 944907, leading-requested 944907, last-intent 944907, last-pricing 945112, leading-scoped 947430, leading-page 947430, pricing-ready 949011, last-rows 949011, rates-ready 949770, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3506, filter-runs 2, filter-rows 36294, filter-yields 16, filter-ms 533, sort-runs 1, sort-rows 1997, sort-yields 2, sort-ms 127 |
| 3 | open product | 40 | -14 | 15/30 | 89 | 696 |  |
| 4 | scroll product | 725 | -61 | 24/60 | 61 | 698 |  |
| 5 | scroll open fees and features | 748 | -20 | 38/96 | 53 | 784 |  |
| 6 | scroll open eligibility and constraints | 3232 | -69 | 44/101 | 65 | 886 |  |
| 7 | scroll product sources | 770 | +62 | 27/59 | 65 | 910 |  |
| 8 | scroll past attributes to history | 739 | -85 | 25/65 | 69 | 940 |  |
| 9 | back to rates | 32 | -13 | 38/70 | 65 | 645 |  |
| 10 | scroll rates 1 | 3143 | +2388 | 37/72 | 65 | 661 |  |
| 11 | scroll rates 2 | 758 | -24 | 29/54 | 73 | 775 |  |
| 12 | scroll rates back | 702 | -7 |  |  | 767 |  |
| 13 | restore rates list after scrolls | 13 | -14 | 23/50 | 57 | 793 |  |
| 14 | open lenders | 31 | -9806 | 20/26 | 117 | 784 |  |
| 15 | scroll lenders | 764 | -96 | 17/26 | 113 | 781 |  |
| 16 | back from lenders | 30 | -17 | 7/8 | 150 | 787 |  |
| 17 | switch to savings and see a priced account | 38 | -34 | 20/37 | 73 | 799 |  |
| 18 | open savings published catalogue from rates | 36 | -6706 | 18/35 | 97 | 795 |  |
| 19 | back from savings catalogue | 35 | -5 | 20/34 | 85 | 816 |  |
| 20 | switch to term deposits and see a priced offer | 2885 | -412 | 39/84 | 61 | 856 |  |
| 21 | open td published catalogue from rates | 31 | -13 | 24/40 | 77 | 837 |  |
| 22 | back from td catalogue | 32 | -8 | 22/34 | 77 | 875 |  |
| 23 | switch to home loans | 2359 | +2298 | 8/12 | 97 | 923 |  |
| 24 | open filters | 32 | -36 | 21/26 | 105 | 906 |  |
| 25 | close filters | 36 | -30 | 6/10 | 101 | 903 |  |
| 26 | open market from rates changes | 50 | -9 | 29/60 | 77 | 910 |  |
| 27 | return to rates after changes | 45 | +6 | 16/24 | 101 | 912 |  |
| 28 | open market | 34 | -14 | 20/39 | 69 | 912 |  |
| 29 | open bank behaviour | 36 | -23 | 23/38 | 93 | 927 |  |
| 30 | compare responses to cuts | 34 | -24 | 6/15 | 46 | 924 |  |
| 31 | return from bank behaviour | 34 | -13 | 19/35 | 69 | 922 |  |
| 32 | open bank response fact sheet | 31 | -85 | 22/54 | 69 | 928 |  |
| 33 | verify and dismiss native bank response share | 11 | -6 | 14/24 | 150 | 924 |  |
| 34 | return from bank response fact sheet | 44 | +4 | 14/26 | 65 | 926 |  |
| 35 | open rba | 2570 | -24 | 56/110 | 48 | 943 |  |
| 36 | scroll rba | 737 | +12 | 25/63 | 57 | 936 |  |
| 37 | back from rba | 36 | -11 | 7/21 | 61 | 940 |  |
| 38 | collapse market movers before sharing | 46 | -19 | 8/15 | 61 | 935 |  |
| 39 | open customer benefit ranks | 39 | -33 | 7/13 | 48 | 938 |  |
| 40 | collapse customer benefit before sharing | 42 | -7 | 8/14 | 53 | 937 |  |
| 41 | verify and dismiss native Market changes share | 15 | -1 | 26/60 | 65 | 939 |  |
| 42 | scroll market | 834 | +55 | 25/48 | 69 | 937 |  |
| 43 | open saved | 35 | -6 | 16/33 | 65 | 939 |  |
| 44 | open saved bonus planner | 41 | -6 | 6/14 | 61 | 940 |  |
| 45 | inspect savings switch costs | 37 | -16 | 5/14 | 48 | 940 |  |
| 46 | collapse savings switch costs | 40 | -3 | 6/14 | 48 | 940 |  |
| 47 | return to rates | 37 | -15 | 13/21 | 105 | 946 |  |
| 48 | verify Income Plus rate history | 82 | -2739 | 20/36 | 200 | 482 | 1 errors |
| 49 | start category switch | 19 | -104 | 54/103 | 69 | 506 | boot js-start 1383339, layout-mounted 1383672, hydrated 1384685, splash-hide 1384685, cache-read 1386332, core-ready 1386350, manifest 1390018, resolved 1390034, rows-prepared 1394879, search-index-idle 1394879, detail-filters-idle 1394879, leading-requested 1394879, last-intent 1394879, last-pricing 1395612, leading-scoped 1397582, leading-page 1397583, pricing-ready 1398355, last-rows 1398355, rates-ready 1398712, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2226, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 224, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 71 |
| 50 | open term deposits | 5812 | +1546 | 145/302 | 61 | 541 |  |
| 51 | verify term deposit rates | 754 | -93 | 27/52 | 65 | 551 |  |
| 52 | inspect term deposit quote | 38 | -14 | 21/30 | 85 | 563 |  |
| 53 | return from term deposit quote | 36 | -6 | 14/23 | 89 | 569 |  |
| 54 | restore home loans | 46 | -23052 | 14/27 | 65 | 616 |  |
| 55 | start search from rates | 18 | 0 | 49/95 | 61 | 437 |  |
| 56 | open savings search | 53 | -6455 | 29/63 | 65 | 555 |  |
| 57 | inspect savings quote | 4467 | +4417 | 17/28 | 77 | 606 |  |
| 58 | return from savings quote | 39 | -10 | 10/23 | 65 | 608 |  |
| 59 | search Macquarie | 54 | +16 | 34/42 | 150 | 634 |  |
| 60 | verify Macquarie result | 14 | -4549 | 13/15 | 16 | 626 | 1 errors |
| 61 | clear query and restore results | 33 | -14780 | 21/41 | 61 | 646 |  |
| 62 | return from savings search | 47 | -3311 | 31/59 | 61 | 678 |  |
| 63 | start filter rollback | 15 | -2 | 12/21 | 57 | 669 | 29 errors |
| 64 | open mortgage filter draft | 3238 | -19118 | 25/29 | 200 | 657 |  |
| 65 | select fixed in draft | 49 |  | 10/14 | 101 | 647 |  |
| 66 | discard unsaved filter draft | 38 |  | 7/9 | 150 | 654 |  |
| 67 | verify fixed was not applied | 39 |  | 22/28 | 150 | 665 |  |
| 68 | close verified filter draft | 52 |  | 6/9 | 200 | 648 |  |
| 69 | start save from rates | 19 | 0 | 1/1 | 16 | 654 |  |
| 70 | open unsaved rate | 39 | -22 | 14/30 | 85 | 664 |  |
| 71 | save a rate | 38 | -24 | 21/28 | 150 | 657 |  |
| 72 | keep alerts off | 33 | -16 | 6/6 | 129 | 656 |  |
| 73 | leave saved product | 35 | -6 | 11/25 | 61 | 662 |  |
| 74 | restart with a saved rate | 6558 | -3733 | 58/112 | 97 | 329 | 1 errors; start 2817ms |
| 75 | verify saved rate after restart | 39 | -4463 | 23/47 | 81 | 330 |  |
| 76 | dismiss update before saved product | 13 | -4 |  |  | 314 |  |
| 77 | open product from saved rates | 34 | -9 | 14/27 | 85 | 647 |  |
| 78 | remove saved rate | 39 | -11 | 8/14 | 53 | 650 |  |
| 79 | leave removed product | 41 | -3 | 9/25 | 57 | 651 |  |
| 80 | follow browse rates recovery | 3639 | -19754 | 57/110 | 65 | 680 | boot js-start 1582678, layout-mounted 1583216, hydrated 1584102, splash-hide 1584102, cache-read 1586291, core-ready 1586323, market-core 1586431, manifest 1587667, resolved 1587698, post-refresh-wait 1589281, rows-prepared 1643149, search-index-idle 1643149, detail-filters-idle 1643149, leading-requested 1643149, last-intent 1643149, last-pricing 1644097, leading-scoped 1645853, leading-page 1645853, pricing-ready 1647560, last-rows 1647560, rates-ready 1648530, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3044, filter-runs 2, filter-rows 36294, filter-yields 19, filter-ms 672, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 187 |
| 81 | start compare from rates | 17 | -7014 | 13/22 | 73 | 691 |  |
| 82 | enter selection mode | 34 | -11 | 10/15 | 53 | 700 |  |
| 83 | select first comparison rate | 42 | +1 | 10/17 | 48 | 705 |  |
| 84 | select second comparison rate | 40 | -21 | 31/68 | 61 | 669 |  |
| 85 | open two-rate comparison | 36 | -8 | 20/33 | 133 | 816 |  |
| 86 | return from two-rate comparison | 2197 | +2157 | 19/31 | 77 | 860 |  |
| 87 | open savings profile | 13 | -9 | 9/27 | 48 | 640 |  |
| 88 | open savings features | 35 | -8825 | 21/26 | 121 | 643 |  |
| 89 | require Card access | 47 | -7 | 12/16 | 69 | 646 |  |
| 90 | require PayID | 8863 | -153 | 12/15 | 77 | 655 |  |
| 91 | require Unlimited transactions | 6402 | -2511 | 12/17 | 61 | 687 |  |
| 92 | require Bill payment | 6508 | -2365 | 11/16 | 73 | 773 |  |
| 93 | save four savings features | 6436 | -2514 | 13/17 | 109 | 760 |  |
| 94 | open savings rate kinds | 35 | -5 | 21/27 | 150 | 755 |  |
| 95 | choose ongoing savings | 29 | -13 | 20/26 | 97 | 769 |  |
| 96 | reconcile saved savings matches | 12 | -6679 | 24/56 | 53 | 776 |  |
| 97 | narrow saved accounts to an empty search | 108 | -4501 | 79/98 | 121 | 782 |  |
| 98 | reset empty savings view | 40 | -8 | 16/25 | 57 | 788 |  |
| 99 | open a priced matching account | 28 | -23 | 16/37 | 48 | 793 | 1 errors |
| 100 | restore audit profile | 11 | -4 | 6/26 | 48 | 792 |  |
| 101 | clear audit requirements | 26 | -19 | 19/69 | 53 | 791 |  |
| 102 | leave savings profile | 52 | -11091 | 12/25 | 61 | 765 |  |
| 103 | restore home loans rates | 7008 | +3220 | 151/314 | 65 | 423 | 1 errors; boot js-start 1840037, layout-mounted 1840488, hydrated 1840698, splash-hide 1840698, cache-read 1844795, core-ready 1845045, rows-prepared 1845787, search-index-idle 1845787, detail-filters-idle 1845787, leading-requested 1845787, last-pricing 1845787, leading-scoped 1848104, leading-page 1848104, pricing-ready 1848675, last-rows 1848675, rates-ready 1849137, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1896, filter-runs 2, filter-rows 36294, filter-yields 4, filter-ms 343, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 19 |
| 104 | cold start | 1372 | -3713 | 29/52 | 200 | 327 | 1 errors; start 1072ms |
| 105 | /browse | 16 | -3308 | 18/29 | 73 | 656 | boot js-start 1857244, layout-mounted 1857401, hydrated 1857424, splash-hide 1857424, cache-read 1859026, core-ready 1859037, market-core 1859076, manifest 1860129, resolved 1860148, post-refresh-wait 1860600, rows-prepared 1870661, search-index-idle 1870661, detail-filters-idle 1870661, leading-requested 1870661, last-intent 1870661, pricing-ready 1870904, last-rows 1870904, rates-ready 1871167, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 2, filter-ms 92, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 5 |
| 106 | /watchlist | 16 | -2 | 10/21 | 44 | 659 |  |
| 107 | /market | 15 | -3 | 7/17 | 32 | 664 |  |
| 108 | /tools | 6845 | +6828 | 13/31 | 250 | 295 | 1 errors |
| 109 | /trends | 13 | -3 | 11/26 | 57 | 292 |  |
| 110 | /search | 2172 | +2155 | 23/35 | 150 | 658 | boot js-start 1895766, layout-mounted 1895897, hydrated 1895898, splash-hide 1895898, cache-read 1897494, core-ready 1897506, rows-prepared 1897694, search-index-idle 1897694, detail-filters-idle 1897694, last-intent 1897694, manifest 1900777, resolved 1900798, post-refresh-wait 1900985, leading-requested 1927209, pricing-ready 1927313, last-rows 1927313, rates-ready 1927513, pricing-starts 1, filter-runs 1, filter-rows 1919, filter-yields 1, filter-ms 62, sort-runs 1, sort-rows 343, sort-yields 1, sort-ms 3 |
| 111 | /banks | 12 | -17 | 23/39 | 117 | 675 |  |
| 112 | /bank-behaviour | 10 | -6 | 22/37 | 77 | 683 |  |
| 113 | /bank-rates | 14 | -2201 | 15/35 | 48 | 701 |  |
| 114 | /categories | 11 | -4457 | 25/45 | 77 | 719 |  |
| 115 | /catalogue | 2112 | +2097 | 24/41 | 65 | 700 |  |
| 116 | /compare | 10 | -6 | 12/20 | 77 | 690 |  |
| 117 | /matches | 10 | -2352 | 23/48 | 69 | 701 |  |
| 118 | /calculator | 26 | +5 | 10/26 | 48 | 706 |  |
| 119 | /projections | 43 | +26 | 13/28 | 350 | 276 | 1 errors |
| 120 | /profile | 13 | -2 | 9/27 | 57 | 241 |  |
| 121 | /research | 10 | -6 | 16/33 | 48 | 341 |  |
| 122 | /rba | 12 | -4 | 7/24 | 73 | 346 |  |
| 123 | /rba-response | 12 | -3 | 15/34 | 48 | 343 |  |
| 124 | /settings | 11 | -5 | 10/28 | 53 | 353 |  |
| 125 | /about | 10 | -5 | 9/28 | 46 | 352 |  |
| 126 | /terms | 15 | -1 | 9/27 | 48 | 351 |  |
| 127 | /privacy | 11 | -6 |  |  | 350 |  |
| 128 | /third-party-notices | 12 | -4 | 8/27 | 53 | 354 |  |
| 129 | /node | 22280 | +22263 | 20/38 | 133 | 678 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 13 | -4 | 33/59 | 69 | 682 |  |
| 131 | /calculation-receipt | 17 | 0 | 11/26 | 57 | 603 |  |
| 132 | /rate-receipt | 4269 | +4254 | 5/11 | 46 | 698 |  |
| 133 | warm resume | 585 | -251 | 4/4 | 57 | 686 |  |
| 134 | cold relaunch | 1254 | -5795 | 27/53 | 150 | 323 | 1 errors; start 974ms |
| 135 | about | 11 | -2248 | 8/24 | 46 | 319 |  |
| 136 | audit screen | 26 | -25 | 58/254 | 40 | 324 |  |
| 137 | audit 0 min | 0 | 0 | 19/24 | 65 | 741 |  |
| 138 | audit 2 min | 0 |  | 1185/1562 | 85 | 1326 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 908/1145 | 89 | 1383 | 80 errors |
| 140 | audit 5 min | 0 |  | 323/434 | 77 | 1254 | 80 errors |
| 141 | audit 7 min | 0 | 0 | 943/1201 | 89 | 1341 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 495/621 | 89 | 1416 | 80 errors |
| 143 | audit 9 min | 0 |  | 588/816 | 81 | 1418 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 50/63 | 93 | 1440 | 19 errors |
| 145 | audit 11 min | 0 | 0 | 705/921 | 89 | 1413 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 201/283 | 32 | 1465 |  |
| 147 | audit 14 min | 0 |  | 17/29 | 81 | 1473 |  |
| 148 | audit finished | 0 | 0 | 66/206 | 48 | 1460 |  |
| 149 | audit result 1 | 0 | 0 | 53/193 | 46 | 1456 |  |
| 150 | audit result 2 | 0 | 0 | 21/67 | 53 | 1453 |  |
| 151 | audit result 3 | 0 | 0 | 17/66 | 48 | 1452 |  |
| 152 | audit result 4 | 0 | 0 | 21/63 | 57 | 1453 |  |
| 153 | audit result 5 | 0 | 0 | 17/65 | 48 | 1455 |  |
| 154 | audit result 6 | 0 | 0 | 9/41 | 42 | 1453 |  |
| 155 | audit result 7 | 0 | 0 | 9/27 | 44 | 1456 |  |
| 156 | audit result 8 | 0 | 0 | 6/34 | 32 | 1455 |  |
| 157 | audit result 9 | 0 | 0 | 9/29 | 48 | 1457 |  |
| 158 | audit result 10 | 0 | 0 | 7/31 | 46 | 1458 |  |
| 159 | audit result 11 | 0 | 0 | 7/31 | 57 | 1456 |  |
| 160 | audit result 12 | 0 | 0 | 10/31 | 48 | 1459 |  |
| 161 | about for debug log | 17 | -21427 | 18/61 | 48 | 1488 |  |
| 162 | debug log screen | 21 | +2 | 62/253 | 40 | 1484 |  |
| 163 | debug log uploaded | 0 | 0 | 25/33 | 81 | 1501 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23621): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 16:47:17.355 E/australianrates(17742): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 16:54:56.816 E/australianrates(23621): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 16:56:46.068 E/FrameTracker(23621): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	... 19 more
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at B3.h.doFrame(SourceFile:1)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.os.Looper.loop(Looper.java:294)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 16:57:04.389 E/unknown:MountItemDispatcher(23621): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-25 16:58:16.305 E/australianrates(26384): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-25 17:01:59.144 E/FrameTracker(26384): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-25 17:02:33.853 E/australianrates(29886): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold start
```
12-25 17:02:51.569 E/australianrates(30150): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-25 17:03:30.162 E/australianrates(30725): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-25 17:05:28.523 E/australianrates(32315): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-25 17:08:34.590 E/australianrates( 3293): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-25 17:09:43.709 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8488.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":262.5,"liveStage:revision:verified:ms":33.4,"liveStage:Core asset:downloaded:ms":281.4,"liveStage:Core asset:hash-verified:ms":18.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":336.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":130.5,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":390,"liveStage:Details asset:downloaded:ms":1386.1,"liveStage:Details asset:hash-verified:ms":27.1,"liveStage:Details asset:native-inflated-and-t…
12-25 17:09:43.710 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:09:43.710 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:09:43.710 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:09:43.710 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:09:43.710 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:09:43.710 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:09:43.710 E/unknown:ReactNative( 3293): _next@1:598318
```

### 139 audit 4 min
```
12-25 17:12:20.564 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1357.6,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-62","actionMs":383.4,"preActionWaitMs":0.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-25 17:12:20.565 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:12:20.565 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:12:20.565 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:12:20.565 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:12:20.565 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:12:20.565 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:12:20.565 E/unknown:ReactNative( 3293): _next@1:598318
```

### 140 audit 5 min
```
12-25 17:14:14.182 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1313.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,…
12-25 17:14:14.183 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:14:14.183 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:14:14.183 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:14:14.183 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:14:14.183 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:14:14.183 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:14:14.183 E/unknown:ReactNative( 3293): _next@1:598318
```

### 141 audit 7 min
```
12-25 17:15:04.551 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1553.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence"…
12-25 17:15:04.552 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:15:04.552 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:15:04.552 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:15:04.552 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:15:04.552 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:15:04.552 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:15:04.552 E/unknown:ReactNative( 3293): _next@1:598318
```

### 142 audit 8 min
```
12-25 17:16:56.820 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10021.5,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":314.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":654.3,"firstReadyFrameObserved":false,"readinessMs":9050.3,"backgroundSettleMs":0…
12-25 17:16:56.821 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:16:56.821 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:16:56.821 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:16:56.821 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:16:56.821 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:16:56.821 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:16:56.821 E/unknown:ReactNative( 3293): _next@1:598318
```

### 143 audit 9 min
```
12-25 17:18:11.632 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-repeat.route.lender.lender.product.first","label":"route.lender: lender.product.first (repeat)","kind":"journey","status":"fail","durationMs":1588,"metrics":{"journeyId":"route.lender.lender.product.first","journeyLabel":"route.lender: lender.product.first","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"lender.product.first","depth":2,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedSurface":"product.details","actionSource":"lender.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"Credit Union SA:9:1:9:rich:71:b18150778766…:Credit Union …
12-25 17:18:11.633 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:18:11.633 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:18:11.633 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:18:11.633 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:18:11.633 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:18:11.633 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:18:11.633 E/unknown:ReactNative( 3293): _next@1:598318
```

### 144 audit 10 min
```
12-25 17:19:33.431 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1408.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedPath":"/product/Credit%20Union%20SA%7CCREDITUNIONSA_SAV_112%7CTRANS_AND_SAVINGS_ACCOUNTS%7C55%2B%20Account","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expecte…
12-25 17:19:33.432 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:19:33.432 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:19:33.432 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:19:33.432 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:19:33.432 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:19:33.432 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:19:33.432 E/unknown:ReactNative( 3293): _next@1:598318
```

### 145 audit 11 min
```
12-25 17:19:40.664 E/ReactNativeJS( 3293): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my38wrot-0eb563ab3f3a0cbf","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":6366.9,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":528.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
12-25 17:19:40.665 E/unknown:ReactNative( 3293): ?anon_0_@1:3965723
12-25 17:19:40.665 E/unknown:ReactNative( 3293): ?anon_0_@1:3971528
12-25 17:19:40.665 E/unknown:ReactNative( 3293): SyntheticError@1:166315
12-25 17:19:40.665 E/unknown:ReactNative( 3293): Wrapper@1:166830
12-25 17:19:40.665 E/unknown:ReactNative( 3293): _callSuper@1:151694
12-25 17:19:40.665 E/unknown:ReactNative( 3293): _construct@1:167178
12-25 17:19:40.665 E/unknown:ReactNative( 3293): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 126 | 7 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 9 / 73 | 9 / 560 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 294, bank response unavailable 16
CDR values within rate type and published term: value present 4092, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

