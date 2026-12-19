# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.575: 5 broken, 14 friction, 13 slower**

- Broken: 18.9 s loading capture window · loading samples at least 16.8 s apart on "open lenders"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.7 s loading capture window · loading samples at least 13.6 s apart on "open mortgage filter draft"
- Broken: 18.1 s loading capture window · loading samples at least 16.0 s apart on "open mortgage filter draft again"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "open savings published catalogue from rates"
- Friction: "restore home loans again" needed a second tap
- Friction: No reaction for at least 6.9 s after "clear query and restore results"
- Friction: No reaction for at least 18.1 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 9.0 s after "require PayID"
- Friction: No reaction for at least 6.8 s after "require Unlimited transactions"
- Friction: No reaction for at least 9.0 s after "require Bill payment"
- Friction: No reaction for at least 8.9 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.3 s after "leave savings profile"
- Slower: "scroll lenders" content 0.9 s to 3.4 s
- Slower: "open savings published catalogue from rates" content 3.3 s to 10.7 s
- Slower: Dropped frames 75% to 91% on "return to rates"
- Slower: "open term deposits" content 3.0 s to 5.9 s
- Slower: Dropped frames 67% to 86% on "inspect savings quote"
- Slower: "clear query and restore results" content 3.6 s to 12.6 s
- Slower: "clear query and restore results" reaction from 3.6 s to at least 6.9 s
- Slower: "verify saved rate after restart" content 3.4 s to 8.6 s
- Slower: "require Card access" content 3.0 s to 4.6 s
- Slower: "require PayID" content 9.7 s to 14.8 s
- Slower: "reconcile saved savings matches" content 2.3 s to 11.5 s
- Slower: "reconcile saved savings matches" reaction from 2.3 s to at least 4.5 s
- Slower: Dropped frames 68% to 89% on "reset empty savings view"

**Initial Rates readiness:** 63.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 33.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #128 /node: 15.8 s loading capture window · loading samples at least 13.6 s apart · 20.3 s without confirming that loading cleared
- #114 /catalogue: 15.7 s loading capture window · loading samples at least 13.7 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #114 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #128 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 169 steps | crashes 0 | step failures 2 | settle timeouts 7 | steps with JS/native errors 26
Baseline 1.0.575
**Audit live: outcome failed | 1418 s | audit log 904862 bytes (audit-log.txt) https://paste.c-net.org/104fa287-9559-102c-a58e-07830deb3873 | debug log 6036097 bytes read from host https://paste.c-net.org/b45cb615-d7f8-9161-0040-d0e862758ba2**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 16650 | -2860 | 238/306 | 93 | 646 | 1 errors; start 2833ms |
| 2 | open Rates from Market | 30488 | +24195 | 656/825 | 89 | 688 |  |
| 3 | open product | 64 | +18 | 19/25 | 105 | 721 | boot js-start 941972, layout-mounted 942915, cache-read 943039, hydrated 943170, splash-hide 943170, manifest 944383, resolved 944434, core-fetched 951952, core-saved 953269, browse-ready 953525, market-core 954014, details-start 959252, rows-prepared 969543, search-index-idle 969543, detail-filters-idle 969543, leading-requested 969543, last-intent 969543, last-pricing 969940, leading-scoped 1000460, leading-page 1000460, pricing-ready 1002812, last-rows 1002812, rates-ready 1005494, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 31953, filter-runs 2, filter-rows 37409, filter-yields 33, filter-ms 1959, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 520 |
| 4 | scroll product | 753 | -63 | 35/47 | 85 | 719 |  |
| 5 | scroll open fees and features | 775 | +25 | 30/49 | 81 | 751 |  |
| 6 | scroll open eligibility and constraints | 5833 | +5081 | 38/53 | 89 | 808 |  |
| 7 | scroll product sources | 744 | -44 | 16/28 | 77 | 817 |  |
| 8 | scroll past attributes to history | 769 | +31 | 33/43 | 93 | 830 |  |
| 9 | back to rates | 51 | +8 | 16/22 | 69 | 703 |  |
| 10 | scroll rates 1 | 4609 | +3851 | 186/231 | 93 | 825 |  |
| 11 | scroll rates 2 | 796 | +41 | 40/47 | 77 | 921 |  |
| 12 | scroll rates back | 713 | +17 |  |  | 626 |  |
| 13 | restore rates list after scrolls | 28 | +8 | 16/18 | 81 | 709 |  |
| 14 | open lenders | 21859 | +21810 | 27/29 | 250 | 778 | no settle |
| 15 | scroll lenders | 811 | -79 | 19/20 | 150 | 788 |  |
| 16 | back from lenders | 56 | +14 | 5/6 | 117 | 797 |  |
| 17 | switch to savings and see a priced account | 3683 | +3628 | 61/77 | 85 | 774 |  |
| 18 | open savings published catalogue from rates | 6890 | +6828 | 23/33 | 117 | 764 |  |
| 19 | back from savings catalogue | 61 | +13 | 18/25 | 129 | 772 |  |
| 20 | switch to term deposits and see a priced offer | 3827 | +3766 | 79/103 | 85 | 815 |  |
| 21 | open td published catalogue from rates | 48 | -2 | 27/35 | 101 | 796 |  |
| 22 | back from td catalogue | 50 | +5 | 23/29 | 117 | 829 |  |
| 23 | switch to home loans | 52 | -2333 | 7/8 | 150 | 881 |  |
| 24 | open filters | 47 | -3 | 24/25 | 150 | 886 |  |
| 25 | close filters | 48 | -1 | 9/10 | 150 | 869 |  |
| 26 | open market from rates changes | 54 | -10 | 32/41 | 109 | 844 |  |
| 27 | return to rates after changes | 49 | +4 | 21/26 | 85 | 854 |  |
| 28 | open market | 62 | +15 | 23/31 | 97 | 855 |  |
| 29 | open bank behaviour | 59 | +2 | 26/32 | 117 | 865 |  |
| 30 | compare responses to cuts | 81 | +33 | 9/14 | 69 | 861 |  |
| 31 | return from bank behaviour | 53 | +2 | 22/28 | 101 | 863 |  |
| 32 | open bank response fact sheet | 2724 | +2664 | 52/65 | 85 | 865 |  |
| 33 | verify and dismiss native bank response share | 21 | +5 | 14/21 | 150 | 870 |  |
| 34 | return from bank response fact sheet | 55 | +9 | 13/22 | 69 | 866 |  |
| 35 | open rba | 5669 | +2837 | 130/147 | 65 | 882 |  |
| 36 | scroll rba | 803 | -33 | 34/47 | 81 | 874 |  |
| 37 | back from rba | 58 | +13 | 13/19 | 101 | 877 |  |
| 38 | collapse market movers before sharing | 69 | -5 | 10/15 | 61 | 873 |  |
| 39 | open customer benefit ranks | 67 | +8 | 11/13 | 69 | 875 |  |
| 40 | collapse customer benefit before sharing | 53 | +4 | 9/13 | 65 | 874 |  |
| 41 | verify and dismiss native Market changes share | 20 | 0 | 35/52 | 85 | 877 |  |
| 42 | scroll market | 735 | -70 | 16/24 | 69 | 875 |  |
| 43 | open saved | 85 | +38 | 30/40 | 97 | 877 |  |
| 44 | open saved bonus planner | 56 | -26 | 9/12 | 65 | 876 |  |
| 45 | inspect savings switch costs | 49 | -75 | 9/10 | 109 | 877 |  |
| 46 | collapse savings switch costs | 60 | -52 | 9/12 | 65 | 877 |  |
| 47 | return to rates | 53 | +3 | 21/23 | 109 | 895 |  |
| 48 | verify Income Plus rate history | 79 | -31 | 21/25 | 300 | 552 | 1 errors |
| 49 | start category switch | 132 | +44 | 188/243 | 85 | 563 |  |
| 50 | open term deposits | 11868 | +5597 | 313/406 | 89 | 601 | boot js-start 1492181, layout-mounted 1493288, hydrated 1494064, splash-hide 1494064, cache-read 1496075, core-ready 1496103, manifest 1499839, resolved 1499868, rows-prepared 1505199, search-index-idle 1505199, detail-filters-idle 1505199, leading-requested 1505199, last-intent 1505199, last-pricing 1506040, pricing-ready 1521741, last-rows 1521741, rates-ready 1532144, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, filter-runs 1, filter-rows 6333, filter-yields 11, pricing-scope-ms 15014, filter-ms 6031, sort-runs 1, sort-rows 3186, sort-yields 7, sort-ms 2964 |
| 51 | verify term deposit rates | 836 | +49 | 33/43 | 93 | 610 |  |
| 52 | inspect term deposit quote | 58 | -2324 | 21/30 | 93 | 623 |  |
| 53 | return from term deposit quote | 58 | +7 | 13/18 | 117 | 628 |  |
| 54 | restore home loans | 23626 | +19552 | 548/695 | 85 | 642 | no settle; 1 UI dump failures |
| 55 | restore home loans again | 168 |  | 302/401 | 85 | 513 |  |
| 56 | start search from rates | 21 | +5 | 20/28 | 81 | 550 |  |
| 57 | open savings search | 7615 | +7564 | 180/233 | 85 | 563 |  |
| 58 | inspect savings quote | 61 | +6 | 24/28 | 85 | 569 |  |
| 59 | return from savings quote | 80 | +26 | 15/20 | 73 | 572 |  |
| 60 | search Macquarie | 218 | +94 | 133/171 | 93 | 597 |  |
| 61 | verify Macquarie result | 2341 | +2321 | 43/56 | 77 | 523 | 1 errors |
| 62 | clear query and restore results | 12701 | +12652 | 73/101 | 77 | 574 |  |
| 63 | return from savings search | 3645 | +3591 | 70/96 | 85 | 641 |  |
| 64 | start filter rollback | 22 | +4 | 24/39 | 69 | 688 | 29 errors |
| 65 | open mortgage filter draft | 22347 | +22288 | 21/24 | 300 | 699 | no settle; 1 UI dump failures |
| 66 | open mortgage filter draft again | 20408 |  |  |  | 700 | no settle |
| 67 | close leftover temporary filters | 4920 |  |  |  |  |  |
| 68 | start save from rates | 23 | +5 | 17/20 | 113 | 690 |  |
| 69 | open unsaved rate | 79 | +23 | 18/26 | 85 | 700 |  |
| 70 | save a rate | 56 | +3 | 23/26 | 250 | 693 |  |
| 71 | keep alerts off | 47 | -3 | 5/5 | 200 | 692 |  |
| 72 | leave saved product | 62 | +5 | 14/20 | 97 | 707 |  |
| 73 | restart with a saved rate | 14067 | +3231 | 181/246 | 93 | 328 | 1 errors; start 3074ms |
| 74 | verify saved rate after restart | 4554 | +4504 | 31/44 | 129 | 325 |  |
| 75 | dismiss update before saved product | 20 | +3 |  |  | 319 |  |
| 76 | open product from saved rates | 53 | -4 | 18/24 | 109 | 678 |  |
| 77 | remove saved rate | 62 | +14 | 10/15 | 46 | 674 |  |
| 78 | leave removed product | 52 | -6872 | 14/20 | 89 | 674 |  |
| 79 | follow browse rates recovery | 23678 | +18735 | 546/699 | 85 | 686 | no settle; 1 UI dump failures; 1 errors |
| 80 | start compare from rates | 21 | +1 | 86/113 | 85 | 717 | boot js-start 1825398, layout-mounted 1826068, hydrated 1826452, splash-hide 1826452, cache-read 1833707, core-ready 1833771, market-core 1834143, manifest 1836681, resolved 1836708, post-refresh-wait 1837795, rows-prepared 1901276, search-index-idle 1901276, detail-filters-idle 1901276, leading-requested 1901276, last-intent 1901276, last-pricing 1903233, leading-scoped 1932549, leading-page 1932549, pricing-ready 1934840, last-rows 1934840, rates-ready 1937379, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 88, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 29957, filter-runs 2, filter-rows 37409, filter-yields 31, filter-ms 1830, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 512 |
| 81 | enter selection mode | 57 | +17 | 13/16 | 65 | 723 |  |
| 82 | select first comparison rate | 49 | -2426 | 11/17 | 65 | 725 |  |
| 83 | select second comparison rate | 51 | +8 | 10/15 | 65 | 731 |  |
| 84 | open two-rate comparison | 60 | +14 | 22/31 | 109 | 749 |  |
| 85 | return from two-rate comparison | 46 | -1 | 18/27 | 105 | 755 |  |
| 86 | open savings profile | 18 | +1 | 16/25 | 69 | 764 |  |
| 87 | open savings features | 48 | -29 | 19/24 | 125 | 763 |  |
| 88 | require Card access | 2348 | +2264 | 11/14 | 113 | 697 |  |
| 89 | require PayID | 11238 | +4570 | 13/16 | 109 | 772 |  |
| 90 | require Unlimited transactions | 9037 | -2209 | 15/16 | 97 | 662 |  |
| 91 | require Bill payment | 11258 | -76 | 12/15 | 81 | 661 |  |
| 92 | save four savings features | 11296 | +95 | 12/14 | 117 | 677 |  |
| 93 | open savings rate kinds | 52 | +3 | 21/24 | 150 | 666 |  |
| 94 | choose ongoing savings | 82 | -5 | 15/18 | 101 | 686 |  |
| 95 | reconcile saved savings matches | 9403 | +9387 | 55/78 | 85 | 783 |  |
| 96 | narrow saved accounts to an empty search | 6883 | +119 | 64/71 | 121 | 765 |  |
| 97 | reset empty savings view | 57 | 0 | 32/36 | 101 | 764 | 1 errors |
| 98 | open a priced matching account | 53 | +4 | 22/34 | 81 | 775 |  |
| 99 | restore audit profile | 22 | +6 | 15/23 | 69 | 772 |  |
| 100 | clear audit requirements | 98 | +56 | 33/52 | 73 | 773 |  |
| 101 | leave savings profile | 13567 | +2408 | 15/22 | 73 | 789 |  |
| 102 | restore home loans rates | 162 | +66 | 135/160 | 97 | 809 |  |
| 103 | cold start | 7146 | +2487 | 33/43 | 400 | 321 | 1 errors; start 1752ms |
| 104 | /browse | 32 | +12 | 20/24 | 125 | 695 | boot js-start 2191793, layout-mounted 2192037, hydrated 2192148, splash-hide 2192148, cache-read 2194501, core-ready 2194550, market-core 2194609, manifest 2196659, resolved 2196681, post-refresh-wait 2197417, rows-prepared 2210059, search-index-idle 2210059, detail-filters-idle 2210059, leading-requested 2210059, last-intent 2210059, last-pricing 2210485, leading-scoped 2211476, leading-page 2211476, pricing-ready 2212130, last-rows 2212130, rates-ready 2212788, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1101, filter-runs 2, filter-rows 37409, filter-yields 40, filter-ms 422, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 81 |
| 105 | /watchlist | 18 | +1 | 12/19 | 97 | 698 |  |
| 106 | /market | 19 | -2194 | 14/17 | 73 | 700 |  |
| 107 | /tools | 58 | -2711 | 20/26 | 500 | 291 | 1 errors |
| 108 | /trends | 23 | +8 | 18/27 | 81 | 232 |  |
| 109 | /search | 23 | -4 | 27/35 | 200 | 660 | boot js-start 2236990, layout-mounted 2237174, hydrated 2237884, splash-hide 2237884, cache-read 2239716, core-ready 2239741, rows-prepared 2240096, search-index-idle 2240096, detail-filters-idle 2240096, last-intent 2240096, manifest 2243340, resolved 2243363, post-refresh-wait 2244004, leading-requested 2264539, last-pricing 2264739, leading-scoped 2266796, leading-page 2266796, pricing-ready 2267976, last-rows 2267976, rates-ready 2268367, pricing-starts 3, pricing-cand-ms 3, pricing-resolve-ms 0, pricing-scope-ms 2549, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 5, filter-ms 228, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 58 |
| 110 | /banks | 26 | +7 | 33/43 | 101 | 663 |  |
| 111 | /bank-behaviour | 21 | +5 | 26/34 | 117 | 671 |  |
| 112 | /bank-rates | 5025 | +4990 | 19/28 | 133 | 696 |  |
| 113 | /categories | 20 | 0 | 35/42 | 105 | 728 |  |
| 114 | /catalogue | 22356 | +22340 | 27/34 | 109 | 727 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 115 | /compare | 22 | -2299 | 14/18 | 109 | 722 |  |
| 116 | /matches | 22 | +4 | 42/56 | 117 | 665 |  |
| 117 | /calculator | 22 | -165 |  |  | 754 |  |
| 118 | /projections | 8748 | +714 | 19/26 | 550 | 250 | 1 errors |
| 119 | /profile | 19 | +3 | 14/23 | 73 | 262 |  |
| 120 | /research | 4549 | +2278 | 17/29 | 81 | 319 |  |
| 121 | /rba | 21 | +7 | 14/20 | 150 | 330 |  |
| 122 | /rba-response | 21 | +6 | 19/27 | 113 | 342 |  |
| 123 | /settings | 20 | +3 | 15/23 | 85 | 347 |  |
| 124 | /about | 21 | +3 | 13/22 | 77 | 343 |  |
| 125 | /terms | 21 | +3 | 15/23 | 65 | 343 |  |
| 126 | /privacy | 20 | +2 |  |  | 342 |  |
| 127 | /third-party-notices | 21 | +5 | 13/23 | 65 | 345 |  |
| 128 | /node | 22383 | +20108 | 23/33 | 150 | 696 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 129 | /passthrough | 22 | -1 | 44/53 | 105 | 703 |  |
| 130 | /calculation-receipt | 27 | +8 | 12/21 | 77 | 703 |  |
| 131 | /rate-receipt | 20 | +3 | 7/11 | 65 | 706 |  |
| 132 | warm resume | 1019 | +693 | 5/5 | 200 | 707 | start 296ms |
| 133 | cold relaunch | 7336 | +2605 | 38/50 | 300 | 320 | 1 errors; start 1690ms |
| 134 | about | 2281 | +2263 | 11/22 | 73 | 322 |  |
| 135 | audit screen | 52 | +13 | 115/213 | 65 | 323 |  |
| 136 | audit 0 min | 0 | 0 | 30/32 | 81 | 804 |  |
| 137 | audit 1 min | 0 |  | 359/396 | 125 | 928 | 80 errors |
| 138 | audit 3 min | 0 |  | 657/732 | 125 | 859 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 387/430 | 113 | 1112 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 164/173 | 105 | 1123 | 80 errors |
| 141 | audit 6 min | 0 |  | 692/761 | 125 | 1132 | 80 errors |
| 142 | audit 8 min | 0 | 0 | 357/390 | 117 | 1187 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 378/429 | 109 | 1336 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 468/520 | 117 | 1326 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 529/580 | 125 | 1217 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 153/159 | 109 | 1257 | 80 errors |
| 147 | audit 15 min | 0 | 0 | 486/534 | 121 | 1248 | 80 errors |
| 148 | audit 16 min | 0 | 0 | 600/683 | 113 | 1332 | 80 errors |
| 149 | audit 17 min | 0 |  | 381/442 | 113 | 1312 | 80 errors |
| 150 | audit 19 min | 0 |  | 663/729 | 121 | 1357 | 80 errors |
| 151 | audit 20 min | 0 |  | 367/437 | 113 | 1412 | 80 errors |
| 152 | audit 22 min | 0 |  | 191/220 | 57 | 1333 |  |
| 153 | audit 23 min | 0 |  | 17/26 | 89 | 1425 |  |
| 154 | audit finished | 0 | 0 | 101/160 | 73 | 1461 |  |
| 155 | audit result 1 | 0 | 0 | 91/148 | 73 | 1464 |  |
| 156 | audit result 2 | 0 | 0 | 33/50 | 85 | 1458 |  |
| 157 | audit result 3 | 0 | 0 | 31/54 | 73 | 1458 |  |
| 158 | audit result 4 | 0 | 0 | 32/49 | 77 | 1461 |  |
| 159 | audit result 5 | 0 | 0 | 32/48 | 77 | 1460 |  |
| 160 | audit result 6 | 0 | 0 | 20/33 | 65 | 1461 |  |
| 161 | audit result 7 | 0 | 0 | 13/26 | 69 | 1463 |  |
| 162 | audit result 8 | 0 | 0 | 13/24 | 65 | 1461 |  |
| 163 | audit result 9 | 0 | 0 | 16/25 | 69 | 1464 |  |
| 164 | audit result 10 | 0 | 0 | 14/26 | 65 | 1465 |  |
| 165 | audit result 11 | 0 | 0 | 14/25 | 69 | 1463 |  |
| 166 | audit result 12 | 0 | 0 | 12/23 | 65 | 1467 |  |
| 167 | about for debug log | 23 | +6 | 34/52 | 73 | 1314 |  |
| 168 | debug log screen | 23 | 0 | 118/218 | 65 | 1302 |  |
| 169 | debug log uploaded | 0 | 0 | 24/30 | 133 | 1533 |  |

## Fatal lines
```
64 E/unknown:MountItemDispatcher(21758): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6584 for commandId: blur
```

## Errors

### 1 open app
```
12-19 10:01:36.123 E/australianrates(15692): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 10:10:45.939 E/australianrates(21758): Not starting debugger since process cannot load the jdwp agent.
```

### 61 verify Macquarie result
```
12-19 10:13:43.406 E/FrameTracker(21758): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 64 start filter rollback
```
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	... 19 more
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at B3.h.doFrame(SourceFile:1)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.os.Looper.loop(Looper.java:294)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 10:14:25.998 E/unknown:MountItemDispatcher(21758): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 73 restart with a saved rate
```
12-19 10:16:19.319 E/australianrates(25227): Not starting debugger since process cannot load the jdwp agent.
```

### 79 follow browse rates recovery
```
12-19 10:17:56.608 E/IPCThreadState(25227): Binder transaction failure: 1442930/29189/-3
```

### 97 reset empty savings view
```
12-19 10:21:17.982 E/FrameTracker(25227): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 cold start
```
12-19 10:22:26.708 E/australianrates(29438): Not starting debugger since process cannot load the jdwp agent.
```

### 107 /tools
```
12-19 10:23:11.896 E/australianrates(30079): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /projections
```
12-19 10:25:44.765 E/australianrates(31810): Not starting debugger since process cannot load the jdwp agent.
```

### 133 cold relaunch
```
12-19 10:29:15.754 E/australianrates( 2824): Not starting debugger since process cannot load the jdwp agent.
```

### 137 audit 1 min
```
12-19 10:30:43.944 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":16324.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":482.3,"liveStage:revision:verified:ms":68.9,"liveStage:Core asset:downloaded:ms":280.5,"liveStage:Core asset:hash-verified:ms":15.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":410.5,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":259.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":709.7,"liveStage:Details asset:downloaded:ms":2736.4,"liveStage:Details asset:hash-verified:ms":76.3,"liveStage:Details asset:native-inflated-an…
12-19 10:30:43.946 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:30:43.946 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:30:43.946 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:30:43.946 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:30:43.946 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:30:43.946 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:30:43.946 E/unknown:ReactNative( 2824): _next@1:598254
```

### 138 audit 3 min
```
12-19 10:32:12.814 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":15789.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3687.9,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":3687.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":2686.9244269998744,"backgroundSettleMs":11284.8,"destinationReadinessMs":2686.9,"backgroundTasks":"Product details, Search index availability","backMs":400.7,"firstBack…
12-19 10:32:12.816 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:32:12.816 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:32:12.816 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:32:12.816 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:32:12.816 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:32:12.816 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:32:12.816 E/unknown:ReactNative( 2824): _next@1:598254
```

### 139 audit 4 min
```
12-19 10:33:31.470 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"journey-outlook-warm","label":"Outlook (warm)","kind":"journey","status":"fail","durationMs":1488.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":710,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"outlook","journeyLabel":"Outlook","iteration":"warm","expectedPath":"/research","expectedSurface":"outlook.dashboard","navigationKind":"stack","forwardMs":710,"firstReadyFrameObserved":true,"firstReadyFrameMs":188.04082500003278,"backgroundSettleMs":516.3,"destinationReadinessMs":188,"backgroundTasks":"RBA calendar, Bank response analysis, Bank history","backMs":34.3,"firstBackMs":34.3,"firstBackDestination":"/performance-audit","originReadinessMs":3.2,"backDestin…
12-19 10:33:31.472 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:33:31.472 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:33:31.472 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:33:31.472 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:33:31.472 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:33:31.472 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:33:31.472 E/unknown:ReactNative( 2824): _next@1:598254
```

### 140 audit 5 min
```
12-19 10:34:51.032 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10027.3,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":696.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backt…
12-19 10:34:51.033 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:34:51.033 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:34:51.033 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:34:51.033 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:34:51.033 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:34:51.033 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:34:51.033 E/unknown:ReactNative( 2824): _next@1:598254
```

### 141 audit 6 min
```
12-19 10:35:52.050 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10005.7,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-11","actionMs":0.3,"preActionWaitMs":695.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retri…
12-19 10:35:52.052 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:35:52.052 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:35:52.052 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:35:52.052 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:35:52.052 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:35:52.052 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:35:52.052 E/unknown:ReactNative( 2824): _next@1:598254
```

### 142 audit 8 min
```
12-19 10:37:37.132 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":2046.6,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":913.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"…
12-19 10:37:37.134 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:37:37.134 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:37:37.134 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:37:37.134 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:37:37.134 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:37:37.134 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:37:37.134 E/unknown:ReactNative( 2824): _next@1:598254
```

### 143 audit 9 min
```
12-19 10:38:19.332 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1600.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAf…
12-19 10:38:19.334 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:38:19.334 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:38:19.334 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:38:19.334 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:38:19.334 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:38:19.334 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:38:19.334 E/unknown:ReactNative( 2824): _next@1:598254
```

### 144 audit 10 min
```
12-19 10:39:34.235 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1867.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionR…
12-19 10:39:34.237 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:39:34.237 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:39:34.237 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:39:34.237 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:39:34.237 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:39:34.237 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:39:34.237 E/unknown:ReactNative( 2824): _next@1:598254
```

### 145 audit 12 min
```
12-19 10:41:06.201 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-first-pass.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (first-pass)","kind":"journey","status":"fail","durationMs":10006.9,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":86.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":981.4,"firstReadyFrameObserved…
12-19 10:41:06.203 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:41:06.203 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:41:06.203 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:41:06.203 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:41:06.203 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:41:06.203 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:41:06.203 E/unknown:ReactNative( 2824): _next@1:598254
```

### 146 audit 13 min
```
12-19 10:42:45.752 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10030.5,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":660.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-19 10:42:45.754 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:42:45.754 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:42:45.754 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:42:45.754 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:42:45.754 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:42:45.754 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:42:45.754 E/unknown:ReactNative( 2824): _next@1:598254
```

### 147 audit 15 min
```
12-19 10:43:56.691 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10015.3,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-11","actionMs":0.2,"preActionWaitMs":669.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-19 10:43:56.693 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:43:56.693 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:43:56.693 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:43:56.693 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:43:56.693 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:43:56.693 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:43:56.693 E/unknown:ReactNative( 2824): _next@1:598254
```

### 148 audit 16 min
```
12-19 10:45:25.683 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":1886.5,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"actionMs":477.6,"preActionWaitMs":26,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,…
12-19 10:45:25.684 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:45:25.684 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:45:25.684 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:45:25.684 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:45:25.684 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:45:25.684 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:45:25.684 E/unknown:ReactNative( 2824): _next@1:598254
```

### 149 audit 17 min
```
12-19 10:46:33.517 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1630.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"re…
12-19 10:46:33.519 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:46:33.519 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:46:33.519 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:46:33.519 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:46:33.519 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:46:33.519 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:46:33.519 E/unknown:ReactNative( 2824): _next@1:598254
```

### 150 audit 19 min
```
12-19 10:47:44.466 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1913.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedPath":"/product/UniBank%7C6d4a90dc-f765-43b7-8885-45d5dfa68ab4%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidenc…
12-19 10:47:44.523 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:47:44.523 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:47:44.523 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:47:44.523 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:47:44.523 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:47:44.523 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:47:44.523 E/unknown:ReactNative( 2824): _next@1:598254
```

### 151 audit 20 min
```
12-19 10:49:48.349 E/ReactNativeJS( 2824): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxua0cn4-acf286f204540c52","check":{"id":"deep-repeat.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (repeat)","kind":"journey","status":"fail","durationMs":4580.6,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":130.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1492.3,"forwardWorkMs":1492.3,"navigationCommitMs":1490.5,"firstReadyFrameMs":1.8,"first…
12-19 10:49:48.350 E/unknown:ReactNative( 2824): ?anon_0_@1:3956718
12-19 10:49:48.350 E/unknown:ReactNative( 2824): ?anon_0_@1:3962523
12-19 10:49:48.350 E/unknown:ReactNative( 2824): SyntheticError@1:166251
12-19 10:49:48.350 E/unknown:ReactNative( 2824): Wrapper@1:166766
12-19 10:49:48.350 E/unknown:ReactNative( 2824): _callSuper@1:151630
12-19 10:49:48.350 E/unknown:ReactNative( 2824): _construct@1:167114
12-19 10:49:48.350 E/unknown:ReactNative( 2824): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 6 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 6 / 84 | 6 / 593 |

Visible tier observations: date only match 57, ambiguous identity 3
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 336, bank response unavailable 3
CDR values within rate type and published term: value present 5163, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- restore home loans: No visible product rows
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

