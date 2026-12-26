# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 2 broken, 15 friction, 17 slower**

- Broken: 16.5 s loading capture window · loading samples at least 14.3 s apart on "open mortgage filter draft"
- Broken: 18.7 s loading capture window · loading samples at least 16.5 s apart on "open mortgage filter draft again"
- Friction: 15.3 s loading capture window · loading samples at least 10.3 s apart on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.8 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 10.4 s after "clear query and restore results"
- Friction: Settle budget exceeded on "open mortgage filter draft again" · destination verified afterwards
- Friction: No reaction for at least 18.7 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.7 s after "open savings profile"
- Friction: No reaction for at least 9.2 s after "require Card access"
- Friction: No reaction for at least 7.0 s after "require PayID"
- Friction: No reaction for at least 7.2 s after "require Unlimited transactions"
- Friction: No reaction for at least 7.2 s after "require Bill payment"
- Friction: No reaction for at least 7.0 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.3 s after "leave savings profile"
- Slower: Dropped frames 62% to 78% on "open product"
- Slower: "scroll past attributes to history" content 3.2 s to 5.6 s
- Slower: Dropped frames 78% to 96% on "scroll rates 1"
- Slower: Dropped frames 69% to 88% on "back from td catalogue"
- Slower: Dropped frames 62% to 81% on "open market from rates changes"
- Slower: Dropped frames 69% to 85% on "open bank response fact sheet"
- Slower: "open bank response fact sheet" content 3.2 s to 5.6 s
- Slower: Dropped frames 57% to 76% on "return from bank response fact sheet"
- Slower: Dropped frames 50% to 76% on "scroll rba"
- Slower: Dropped frames 53% to 74% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 62% to 84% on "scroll market"
- Slower: Dropped frames 63% to 86% on "verify Income Plus rate history"
- Slower: "start category switch" content 0.1 s to 4.0 s
- Slower: Dropped frames 76% to 92% on "inspect savings quote"
- Slower: "require Card access" content 2.8 s to 14.6 s
- Slower: "require Card access" reaction from 2.8 s to at least 9.2 s
- Slower: Dropped frames 61% to 83% on "open a priced matching account"

**Initial Rates readiness:** 47.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 13.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #113 /catalogue: 16.3 s loading capture window · loading samples at least 14.0 s apart · 20.3 s without confirming that loading cleared
- #127 /node: 16.0 s loading capture window · loading samples at least 13.9 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #113 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 164 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 21
Baseline 1.0.598
**Audit live: outcome failed | 1056 s | audit log 864074 bytes (audit-log.txt) https://paste.c-net.org/b7beeaa9-d761-d0cb-cec7-f8cc9d905c4b | debug log 5873717 bytes read from host https://paste.c-net.org/5ea2f360-2577-7b57-8ec0-38ffe4c28956**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 20912 | +6013 | 314/388 | 101 | 614 | 1 errors; start 3059ms |
| 2 | open Rates from Market | 9091 | -23192 | 214/259 | 97 | 650 |  |
| 3 | open product | 76 | +22 | 21/27 | 101 | 682 | boot js-start 1075538, layout-mounted 1076249, cache-read 1076330, hydrated 1076497, splash-hide 1076497, manifest 1077683, resolved 1077882, core-fetched 1088153, core-saved 1090301, browse-ready 1090493, market-core 1090809, details-start 1096091, rows-prepared 1106556, search-index-idle 1106556, detail-filters-idle 1106556, leading-requested 1106556, last-intent 1106556, last-pricing 1107255, leading-scoped 1116673, leading-page 1116673, pricing-ready 1120713, last-rows 1120713, rates-ready 1122985, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12430, filter-runs 2, filter-rows 36294, filter-yields 29, filter-ms 1690, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 408 |
| 4 | scroll product | 865 | +79 | 35/47 | 85 | 679 |  |
| 5 | scroll open fees and features | 814 | +46 | 25/34 | 69 | 714 |  |
| 6 | scroll open eligibility and constraints | 3489 | +188 | 48/65 | 97 | 768 |  |
| 7 | scroll product sources | 835 | +127 | 27/39 | 125 | 783 |  |
| 8 | scroll past attributes to history | 3405 | +2581 | 34/39 | 97 | 679 |  |
| 9 | back to rates | 131 | +86 | 95/123 | 93 | 719 |  |
| 10 | scroll rates 1 | 771 | +16 | 22/23 | 89 | 833 |  |
| 11 | scroll rates 2 | 788 | +6 | 35/43 | 113 | 597 |  |
| 12 | scroll rates back | 711 | +2 |  |  | 601 |  |
| 13 | restore rates list after scrolls | 23 | -4 | 17/27 | 81 | 717 |  |
| 14 | open lenders | 5745 | -4092 | 25/27 | 300 | 748 |  |
| 15 | scroll lenders | 932 | +72 | 14/18 | 150 | 763 |  |
| 16 | back from lenders | 60 | +13 | 5/5 | 150 | 720 |  |
| 17 | switch to savings and see a priced account | 2979 | +2907 | 48/60 | 97 | 730 |  |
| 18 | open savings published catalogue from rates | 7235 | +493 | 24/30 | 150 | 744 |  |
| 19 | back from savings catalogue | 56 | +16 | 19/26 | 133 | 754 |  |
| 20 | switch to term deposits and see a priced offer | 4590 | +1293 | 85/103 | 97 | 798 |  |
| 21 | open td published catalogue from rates | 53 | +9 | 27/34 | 121 | 778 |  |
| 22 | back from td catalogue | 51 | +11 | 21/24 | 117 | 817 |  |
| 23 | switch to home loans | 69 | +8 | 4/7 | 150 | 850 |  |
| 24 | open filters | 118 | +50 | 20/23 | 200 | 821 |  |
| 25 | close filters | 55 | -11 | 9/9 | 150 | 829 |  |
| 26 | open market from rates changes | 69 | +10 | 34/42 | 129 | 837 |  |
| 27 | return to rates after changes | 59 | +20 | 21/24 | 105 | 806 |  |
| 28 | open market | 67 | +19 | 24/30 | 93 | 800 |  |
| 29 | open bank behaviour | 59 | 0 | 23/31 | 133 | 810 |  |
| 30 | compare responses to cuts | 86 | +28 | 8/11 | 69 | 805 |  |
| 31 | return from bank behaviour | 57 | +10 | 17/26 | 109 | 805 |  |
| 32 | open bank response fact sheet | 3307 | +3191 | 78/92 | 97 | 824 |  |
| 33 | verify and dismiss native bank response share | 19 | +2 | 14/18 | 200 | 820 |  |
| 34 | return from bank response fact sheet | 59 | +19 | 16/21 | 85 | 811 |  |
| 35 | open rba | 3179 | +585 | 77/87 | 77 | 824 |  |
| 36 | scroll rba | 714 | -11 | 16/21 | 61 | 817 |  |
| 37 | back from rba | 64 | +17 | 11/18 | 89 | 820 |  |
| 38 | collapse market movers before sharing | 57 | -8 | 8/13 | 61 | 816 |  |
| 39 | open customer benefit ranks | 77 | +5 | 9/14 | 77 | 818 |  |
| 40 | collapse customer benefit before sharing | 78 | +29 | 10/12 | 69 | 816 |  |
| 41 | verify and dismiss native Market changes share | 20 | +4 | 25/34 | 89 | 819 |  |
| 42 | scroll market | 816 | +37 | 31/37 | 93 | 817 |  |
| 43 | open saved | 71 | +30 | 32/47 | 93 | 819 |  |
| 44 | open saved bonus planner | 51 | +4 | 12/13 | 93 | 818 |  |
| 45 | inspect savings switch costs | 63 | +10 | 8/10 | 109 | 819 |  |
| 46 | collapse savings switch costs | 64 | +21 | 9/12 | 73 | 819 |  |
| 47 | return to rates | 69 | +17 | 20/25 | 101 | 836 |  |
| 48 | verify Income Plus rate history | 2884 | +63 | 24/28 | 400 | 534 | 1 errors |
| 49 | start category switch | 106 | -17 | 120/146 | 97 | 558 | boot js-start 1607214, layout-mounted 1608024, hydrated 1609030, splash-hide 1609030, cache-read 1611281, core-ready 1611308, manifest 1614834, resolved 1614875, rows-prepared 1620005, search-index-idle 1620005, detail-filters-idle 1620005, leading-requested 1620005, last-intent 1620005, last-pricing 1621485, leading-scoped 1625570, leading-page 1625570, pricing-ready 1627183, last-rows 1627183, rates-ready 1628035, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5042, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 502, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 116 |
| 50 | open term deposits | 15074 | +10808 | 367/454 | 89 | 609 |  |
| 51 | verify term deposit rates | 890 | +43 | 19/27 | 93 | 606 |  |
| 52 | inspect term deposit quote | 72 | +20 | 23/30 | 105 | 618 |  |
| 53 | return from term deposit quote | 71 | +29 | 18/20 | 101 | 622 |  |
| 54 | restore home loans | 56 | -23042 | 20/26 | 97 | 663 |  |
| 55 | start search from rates | 38 | +20 | 23/31 | 89 | 505 |  |
| 56 | open savings search | 4120 | -2388 | 116/137 | 93 | 521 |  |
| 57 | inspect savings quote | 61 | +11 | 22/24 | 89 | 532 |  |
| 58 | return from savings quote | 50 | +1 | 15/18 | 129 | 534 |  |
| 59 | search Macquarie | 150 | +112 | 137/161 | 121 | 558 |  |
| 60 | verify Macquarie result | 5481 | +918 | 50/65 | 101 | 512 |  |
| 61 | clear query and restore results | 12934 | -1879 | 90/109 | 101 | 541 |  |
| 62 | return from savings search | 4325 | +967 | 87/108 | 93 | 613 |  |
| 63 | start filter rollback | 46 | +29 | 21/26 | 73 | 657 | 29 errors |
| 64 | open mortgage filter draft | 22531 | +175 | 19/20 | 300 | 675 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 20970 | +240 | 3/5 | 32 | 648 | no settle |
| 66 | close leftover temporary filters | 4950 | +77 |  |  |  |  |
| 67 | start save from rates | 24 | +5 | 11/13 | 150 | 677 |  |
| 68 | open unsaved rate | 126 | +65 | 18/27 | 105 | 687 |  |
| 69 | save a rate | 66 | +4 | 28/32 | 200 | 679 |  |
| 70 | keep alerts off | 59 | +10 | 4/5 | 200 | 679 |  |
| 71 | leave saved product | 52 | +11 | 16/19 | 129 | 657 |  |
| 72 | restart with a saved rate | 14693 | +4402 | 236/285 | 101 | 292 | 1 errors; start 2978ms |
| 73 | verify saved rate after restart | 5591 | +1089 | 19/23 | 200 | 317 |  |
| 74 | dismiss update before saved product | 24 | +7 |  |  | 309 |  |
| 75 | open product from saved rates | 53 | +10 | 19/26 | 101 | 665 |  |
| 76 | remove saved rate | 55 | +5 | 9/13 | 69 | 640 |  |
| 77 | leave removed product | 61 | +17 | 14/21 | 81 | 641 |  |
| 78 | follow browse rates recovery | 8777 | -14616 | 202/244 | 97 | 662 |  |
| 79 | start compare from rates | 31 | -7000 | 31/43 | 85 | 693 | boot js-start 1903480, layout-mounted 1904539, hydrated 1904675, splash-hide 1904675, cache-read 1913525, core-ready 1913668, market-core 1913847, manifest 1916053, resolved 1916086, post-refresh-wait 1917330, rows-prepared 1983263, search-index-idle 1983263, detail-filters-idle 1983263, leading-requested 1983263, last-intent 1983264, last-pricing 1984911, leading-scoped 1992831, leading-page 1992831, pricing-ready 1997220, last-rows 1997220, rates-ready 1999216, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11486, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1403, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 400 |
| 80 | enter selection mode | 64 | +19 | 11/13 | 69 | 689 |  |
| 81 | select first comparison rate | 66 | +25 | 11/15 | 69 | 692 |  |
| 82 | select second comparison rate | 59 | -2 | 10/14 | 73 | 697 |  |
| 83 | open two-rate comparison | 60 | +16 | 21/27 | 150 | 713 |  |
| 84 | return from two-rate comparison | 57 | +17 | 20/25 | 121 | 719 |  |
| 85 | open savings profile | 28 | +6 | 16/26 | 81 | 728 |  |
| 86 | open savings features | 68 | -8792 | 21/22 | 200 | 653 |  |
| 87 | require Card access | 11669 | +11615 | 14/16 | 81 | 725 |  |
| 88 | require PayID | 9220 | +204 | 14/15 | 133 | 631 |  |
| 89 | require Unlimited transactions | 9649 | +736 | 10/14 | 85 | 644 |  |
| 90 | require Bill payment | 9481 | +608 | 13/14 | 105 | 671 |  |
| 91 | save four savings features | 9220 | +270 | 13/14 | 150 | 741 |  |
| 92 | open savings rate kinds | 53 | +13 | 18/20 | 200 | 725 |  |
| 93 | choose ongoing savings | 55 | +13 | 17/17 | 109 | 729 |  |
| 94 | reconcile saved savings matches | 7965 | +1274 | 47/61 | 85 | 757 |  |
| 95 | narrow saved accounts to an empty search | 4871 | +262 | 70/79 | 125 | 745 |  |
| 96 | reset empty savings view | 61 | +13 | 11/18 | 97 | 748 | 1 errors |
| 97 | open a priced matching account | 57 | +6 | 25/30 | 93 | 755 |  |
| 98 | restore audit profile | 20 | +5 | 15/21 | 85 | 755 |  |
| 99 | clear audit requirements | 63 | +18 | 29/43 | 73 | 756 |  |
| 100 | leave savings profile | 11617 | +474 | 15/21 | 81 | 768 |  |
| 101 | restore home loans rates | 67 | -3721 | 139/169 | 93 | 758 |  |
| 102 | cold start | 7774 | +2689 | 42/55 | 300 | 324 | 20 errors; start 2243ms |
| 103 | /browse | 20 | -3304 | 17/25 | 150 | 662 | boot js-start 2259358, layout-mounted 2259589, hydrated 2260266, splash-hide 2260266, cache-read 2262644, core-ready 2262662, market-core 2262727, rows-prepared 2278290, search-index-idle 2278290, detail-filters-idle 2278290, leading-requested 2278290, last-intent 2278290, last-pricing 2278712, leading-scoped 2279577, leading-page 2279577, pricing-ready 2280259, last-rows 2280259, rates-ready 2280927, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 997, filter-runs 2, filter-rows 36294, filter-yields 40, filter-ms 521, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 56 |
| 104 | /watchlist | 30 | +12 | 15/18 | 89 | 662 |  |
| 105 | /market | 26 | +8 | 11/14 | 89 | 664 |  |
| 106 | /tools | 2886 | +2869 | 19/24 | 500 | 265 | 1 errors |
| 107 | /trends | 22 | +6 | 22/28 | 200 | 259 |  |
| 108 | /search | 29 | +12 | 35/40 | 150 | 621 | boot js-start 2309422, layout-mounted 2309615, hydrated 2309803, splash-hide 2309803, cache-read 2312385, core-ready 2312404, rows-prepared 2312718, search-index-idle 2312718, detail-filters-idle 2312718, last-intent 2312718, manifest 2316065, resolved 2316109, post-refresh-wait 2316669, leading-requested 2338020, last-pricing 2338227, leading-scoped 2339683, leading-page 2339683, pricing-ready 2340784, last-rows 2340784, rates-ready 2341054, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1547, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 139, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 36 |
| 109 | /banks | 26 | -3 | 31/38 | 133 | 635 |  |
| 110 | /bank-behaviour | 29 | +13 | 26/30 | 117 | 644 |  |
| 111 | /bank-rates | 4717 | +2502 | 19/28 | 101 | 663 |  |
| 112 | /categories | 21 | -4447 | 32/39 | 121 | 696 |  |
| 113 | /catalogue | 22473 | +22458 | 33/40 | 150 | 695 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 114 | /compare | 23 | +7 | 15/16 | 121 | 714 |  |
| 115 | /matches | 2293 | -69 | 34/42 | 117 | 739 |  |
| 116 | /calculator | 10528 | +10507 | 26/33 | 200 | 249 | 20 errors |
| 117 | /projections | 71 | +54 | 20/24 | 500 | 262 | 6 errors |
| 118 | /profile | 23 | +8 | 14/21 | 85 | 232 | 14 errors |
| 119 | /research | 20 | +4 | 22/29 | 113 | 329 |  |
| 120 | /rba | 21 | +5 | 16/21 | 150 | 335 |  |
| 121 | /rba-response | 22 | +7 | 26/32 | 113 | 347 |  |
| 122 | /settings | 24 | +8 | 22/28 | 81 | 352 |  |
| 123 | /about | 22 | +7 | 13/19 | 81 | 349 |  |
| 124 | /terms | 23 | +7 | 13/20 | 81 | 349 |  |
| 125 | /privacy | 21 | +4 |  |  | 348 |  |
| 126 | /third-party-notices | 22 | +6 | 13/20 | 85 | 351 |  |
| 127 | /node | 22503 | +22486 | 25/35 | 150 | 674 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 30 | +13 | 35/43 | 129 | 678 |  |
| 129 | /calculation-receipt | 25 | +8 | 15/19 | 105 | 677 |  |
| 130 | /rate-receipt | 24 | +9 | 9/11 | 73 | 680 |  |
| 131 | warm resume | 592 | -244 | 4/4 | 93 | 683 |  |
| 132 | cold relaunch | 6140 | -909 | 31/44 | 350 | 324 | 1 errors; start 2549ms |
| 133 | about | 21 | -2238 | 14/20 | 200 | 332 |  |
| 134 | audit screen | 60 | +9 | 121/197 | 73 | 321 |  |
| 135 | audit 0 min | 0 | 0 | 26/31 | 77 | 742 |  |
| 136 | audit 1 min | 0 | 0 | 343/368 | 125 | 700 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 1012/1096 | 129 | 955 | 80 errors |
| 138 | audit 5 min | 0 |  | 639/694 | 133 | 1052 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 531/580 | 117 | 1157 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 383/416 | 121 | 1302 | 80 errors |
| 141 | audit 8 min | 0 | 0 | 906/992 | 150 | 1320 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 666/715 | 133 | 1239 | 80 errors |
| 143 | audit 11 min | 0 | 0 | 414/453 | 125 | 1341 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 374/409 | 117 | 1284 | 80 errors |
| 145 | audit 14 min | 0 |  | 827/903 | 133 | 1243 | 80 errors |
| 146 | audit 15 min | 0 | 0 | 211/250 | 46 | 1287 |  |
| 147 | audit 17 min | 0 | 0 | 38/43 | 109 | 1299 |  |
| 148 | audit 18 min | 0 |  | 104/146 | 85 | 1245 |  |
| 149 | audit finished | 0 | 0 |  |  | 1237 |  |
| 150 | audit result 1 | 0 | 0 | 81/117 | 81 | 1244 |  |
| 151 | audit result 2 | 0 | 0 | 35/46 | 85 | 1242 |  |
| 152 | audit result 3 | 0 | 0 | 17/24 | 69 | 1244 |  |
| 153 | audit result 4 | 0 | 0 | 31/47 | 81 | 1241 |  |
| 154 | audit result 5 | 0 | 0 | 33/47 | 85 | 1242 |  |
| 155 | audit result 6 | 0 | 0 | 37/48 | 85 | 1244 |  |
| 156 | audit result 7 | 0 | 0 | 16/24 | 61 | 1245 |  |
| 157 | audit result 8 | 0 | 0 | 15/24 | 73 | 1243 |  |
| 158 | audit result 9 | 0 | 0 | 15/24 | 73 | 1246 |  |
| 159 | audit result 10 | 0 | 0 | 17/25 | 81 | 1247 |  |
| 160 | audit result 11 | 0 | 0 | 16/24 | 85 | 1245 |  |
| 161 | audit result 12 | 0 | 0 | 15/23 | 73 | 1248 |  |
| 162 | about for debug log | 21 | -21423 | 32/49 | 85 | 1256 |  |
| 163 | debug log screen | 24 | +5 | 124/194 | 73 | 1269 |  |
| 164 | debug log uploaded | 0 | 0 | 24/30 | 150 | 1299 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23299): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 02:03:29.038 E/australianrates(17518): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 02:12:20.461 E/australianrates(23299): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	... 19 more
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at B3.h.doFrame(SourceFile:1)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.os.Looper.loop(Looper.java:294)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 02:15:21.254 E/unknown:MountItemDispatcher(23299): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-26 02:17:17.030 E/australianrates(26623): Not starting debugger since process cannot load the jdwp agent.
```

### 96 reset empty savings view
```
12-26 02:22:06.805 E/FrameTracker(26623): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 102 cold start
```
12-26 02:23:13.638 E/australianrates(30700): Not starting debugger since process cannot load the jdwp agent.
12-26 02:23:18.902 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:23:20.018 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:23:20.921 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:23:21.015 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:23:22.102 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:23:23.178 W/ReactNativeJS(30700): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:23:23.179 E/ReactNativeJS(30700): [AR error] store: refresh failed: asset HTTP 502
```

### 106 /tools
```
12-26 02:24:03.684 E/australianrates(31324): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
12-26 02:26:30.226 E/australianrates(  728): Not starting debugger since process cannot load the jdwp agent.
12-26 02:26:37.283 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:26:37.989 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:26:39.000 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:26:39.074 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:26:39.536 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:26:40.572 E/ReactNativeJS(  728): [AR error] store: refresh failed: asset HTTP 502
12-26 02:26:40.572 W/ReactNativeJS(  728): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 117 /projections
```
12-26 02:26:55.930 E/australianrates( 1427): Not starting debugger since process cannot load the jdwp agent.
12-26 02:27:03.529 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:27:04.052 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:27:05.126 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-26 02:27:05.185 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:27:05.816 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```

### 118 /profile
```
12-26 02:27:07.129 W/ReactNativeJS( 1427): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-26 02:27:07.136 E/ReactNativeJS( 1427): [AR error] store: refresh failed: asset HTTP 502
12-26 02:27:07.138 E/unknown:ReactNative( 1427): ?anon_0_@1:2144891
12-26 02:27:07.138 E/unknown:ReactNative( 1427): SyntheticError@1:166315
12-26 02:27:07.138 E/unknown:ReactNative( 1427): Wrapper@1:166830
12-26 02:27:07.138 E/unknown:ReactNative( 1427): _callSuper@1:151694
12-26 02:27:07.138 E/unknown:ReactNative( 1427): _construct@1:167178
12-26 02:27:07.138 E/unknown:ReactNative( 1427): _throw@1:598365
```

### 132 cold relaunch
```
12-26 02:30:23.431 E/australianrates( 4310): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
12-26 02:31:50.845 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":15570.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":330,"liveStage:revision:verified:ms":63.7,"liveStage:Core asset:downloaded:ms":287,"liveStage:Core asset:hash-verified:ms":12.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":548.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":279.2,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":748.7,"liveStage:Details asset:downloaded:ms":2449.1,"liveStage:Details asset:hash-verified:ms":84.9,"liveStage:Details asset:native-inflated-and-text…
12-26 02:31:50.847 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:31:50.847 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:31:50.847 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:31:50.847 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:31:50.847 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:31:50.847 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:31:50.847 E/unknown:ReactNative( 4310): _next@1:598318
```

### 137 audit 3 min
```
12-26 02:33:18.881 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":15338.6,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3293.4,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":3293.4,"firstReadyFrameObserved":true,"firstReadyFrameMs":2351.9589199996553,"backgroundSettleMs":11353.1,"destinationReadinessMs":2352,"backgroundTasks":"Product details, Search index availability","backMs":259.8,"firstBackMs…
12-26 02:33:18.883 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:33:18.883 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:33:18.883 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:33:18.883 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:33:18.883 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:33:18.883 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:33:18.883 E/unknown:ReactNative( 4310): _next@1:598318
```

### 138 audit 5 min
```
12-26 02:35:14.099 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-first-pass.route.rates.search.filters.clear","label":"route.rates: search.filters.clear (first-pass)","kind":"journey","status":"fail","durationMs":1302.5,"metrics":{"journeyId":"route.rates.search.filters.clear","journeyLabel":"route.rates: search.filters.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.clear","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"state-38","renderRevisionAfter":"state-42","actionMs":418.3,"preActionWaitMs":5.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"…
12-26 02:35:14.101 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:35:14.101 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:35:14.101 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:35:14.101 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:35:14.101 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:35:14.101 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:35:14.101 E/unknown:ReactNative( 4310): _next@1:598318
```

### 139 audit 6 min
```
12-26 02:36:55.084 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-first-pass.route.product-calculation.product.calculate.open","label":"route.product-calculation: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":1001.2,"metrics":{"journeyId":"route.product-calculation.product.calculate.open","journeyLabel":"route.product-calculation: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product-calculation","semanticActionId":"product.calculate.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"Westpac|WestpacNoticeSaver|TRANS_AND_SAVINGS_ACCOUNTS|Westpac Notice Saver 31, 60 & 90 days:2:settled:history-deferred","renderRevisionAfter"…
12-26 02:36:55.086 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:36:55.086 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:36:55.086 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:36:55.086 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:36:55.086 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:36:55.086 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:36:55.086 E/unknown:ReactNative( 4310): _next@1:598318
```

### 140 audit 7 min
```
12-26 02:37:53.850 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1514.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Westpac%7CWestpacNoticeSaver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWestpac%20Notice%20Saver%2031%2C%2060%20%26%2090%20days","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7…
12-26 02:37:53.851 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:37:53.851 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:37:53.851 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:37:53.851 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:37:53.851 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:37:53.851 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:37:53.851 E/unknown:ReactNative( 4310): _next@1:598318
```

### 141 audit 8 min
```
12-26 02:38:52.092 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":9.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-26 02:38:52.095 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:38:52.095 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:38:52.095 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:38:52.095 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:38:52.095 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:38:52.095 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:38:52.095 E/unknown:ReactNative( 4310): _next@1:598318
```

### 142 audit 10 min
```
12-26 02:40:48.146 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-repeat.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (repeat)","kind":"journey","status":"fail","durationMs":3699.3,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":399.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2646.5,"forwardWorkMs":2646.5,"navigationCommitMs":662.8,"firstReadyFrameMs":1983.7,"firstReadyFrameObserved":true,"readinessMs":19…
12-26 02:40:48.156 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:40:48.156 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:40:48.156 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:40:48.156 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:40:48.156 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:40:48.156 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:40:48.156 E/unknown:ReactNative( 4310): _next@1:598318
```

### 143 audit 11 min
```
12-26 02:42:30.700 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-repeat.route.lender.lender.product.first","label":"route.lender: lender.product.first (repeat)","kind":"journey","status":"fail","durationMs":1690.6,"metrics":{"journeyId":"route.lender.lender.product.first","journeyLabel":"route.lender: lender.product.first","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"lender.product.first","depth":2,"plannedExpectedPath":"/product/Westpac%7CWestpacNoticeSaver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWestpac%20Notice%20Saver%2031%2C%2060%20%26%2090%20days","expectedPath":"/product/Westpac%7CWestpacNoticeSaver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWestpac%20Notice%20Saver%2031%2C%2060%20%26%2090%20days","expectedSurface":"product.details","actionSource":"lender.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"Westp…
12-26 02:42:30.702 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:42:30.702 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:42:30.702 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:42:30.702 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:42:30.702 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:42:30.702 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:42:30.702 E/unknown:ReactNative( 4310): _next@1:598318
```

### 144 audit 13 min
```
12-26 02:43:18.934 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1465,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Westpac%7CWestpacNoticeSaver%7CTRANS_AND_SAVINGS_ACCOUNTS%7CWestpac%20Notice%20Saver%2031%2C%2060%20%26%2090%20days","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevis…
12-26 02:43:18.936 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:43:18.936 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:43:18.936 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:43:18.936 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:43:18.936 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:43:18.936 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:43:18.936 E/unknown:ReactNative( 4310): _next@1:598318
```

### 145 audit 14 min
```
12-26 02:44:17.035 E/ReactNativeJS( 4310): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3szhis-2101b1da0a9bde89","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.9,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-26 02:44:17.040 E/unknown:ReactNative( 4310): ?anon_0_@1:3965723
12-26 02:44:17.040 E/unknown:ReactNative( 4310): ?anon_0_@1:3971528
12-26 02:44:17.040 E/unknown:ReactNative( 4310): SyntheticError@1:166315
12-26 02:44:17.040 E/unknown:ReactNative( 4310): Wrapper@1:166830
12-26 02:44:17.040 E/unknown:ReactNative( 4310): _callSuper@1:151694
12-26 02:44:17.040 E/unknown:ReactNative( 4310): _construct@1:167178
12-26 02:44:17.040 E/unknown:ReactNative( 4310): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 9 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 7 / 73 | 7 / 560 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 292, bank response unavailable 17
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 433, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

