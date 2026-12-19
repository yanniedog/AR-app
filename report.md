# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.575: 1 broken, 5 friction, 3 slower**

- Broken: 15.7 s loading capture window · loading samples at least 11.2 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "scroll rates back" content 0.7 s to 5.7 s
- Slower: "inspect savings quote" content 3.4 s to 7.9 s
- Slower: "reset empty savings view" content 2.9 s to 6.5 s

**Initial Rates readiness:** 33.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 11.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #129 /node: 17.7 s loading capture window · loading samples at least 15.7 s apart · 20.3 s without confirming that loading cleared
- #113 /bank-rates: 17.8 s loading capture window · loading samples at least 15.7 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 163 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 19
Baseline 1.0.575
**Audit live: outcome failed | 925 s | audit log 886794 bytes (audit-log.txt) https://paste.c-net.org/2e1ee046-556f-0ca3-2152-ddc85701bb06 | debug log 5971971 bytes read from host https://paste.c-net.org/ddf9ca07-50cc-9611-d8d2-91a536ddde0f**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11531 | -7979 | 135/278 | 69 | 653 | 1 errors; start 2370ms |
| 2 | open Rates from Market | 9287 | +2994 | 172/332 | 69 | 709 | boot js-start 830979, layout-mounted 831561, cache-read 831711, hydrated 831909, splash-hide 831909, manifest 833030, resolved 833052, core-fetched 837621, core-saved 838463, browse-ready 838502, market-core 838644, details-start 841934, rows-prepared 853053, search-index-idle 853053, detail-filters-idle 853053, leading-requested 853053, last-intent 853053, last-pricing 853383, leading-scoped 862074, leading-page 862074, pricing-ready 863197, last-rows 863197, rates-ready 864217, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9427, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 700, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 198 |
| 3 | open product | 38 | -8 | 13/27 | 65 | 734 |  |
| 4 | scroll product | 725 | -91 | 12/26 | 69 | 735 |  |
| 5 | scroll open fees and features | 771 | +21 | 43/95 | 61 | 817 |  |
| 6 | scroll open eligibility and constraints | 825 | +73 | 27/57 | 73 | 798 |  |
| 7 | scroll product sources | 822 | +34 | 36/72 | 61 | 626 |  |
| 8 | scroll past attributes to history | 763 | +25 | 26/56 | 65 | 649 |  |
| 9 | back to rates | 53 | +10 | 40/65 | 81 | 635 |  |
| 10 | scroll rates 1 | 772 | +14 | 40/50 | 85 | 657 |  |
| 11 | scroll rates 2 | 704 | -51 | 16/32 | 57 | 802 |  |
| 12 | scroll rates back | 2951 | +2255 | 11/16 | 61 | 789 |  |
| 13 | restore rates list after scrolls | 18 | -2 | 19/41 | 61 | 816 |  |
| 14 | open lenders | 41 | -8 | 22/27 | 125 | 792 |  |
| 15 | scroll lenders | 837 | -53 | 21/22 | 125 | 804 |  |
| 16 | back from lenders | 36 | -6 | 5/6 | 150 | 784 |  |
| 17 | switch to savings and see a priced account | 53 | -2 | 23/41 | 61 | 793 |  |
| 18 | open savings published catalogue from rates | 43 | -19 | 20/39 | 105 | 794 |  |
| 19 | back from savings catalogue | 42 | -6 | 19/32 | 97 | 811 |  |
| 20 | switch to term deposits and see a priced offer | 2952 | +2891 | 50/92 | 61 | 850 |  |
| 21 | open td published catalogue from rates | 43 | -7 | 24/37 | 89 | 837 |  |
| 22 | back from td catalogue | 49 | +4 | 21/31 | 97 | 872 |  |
| 23 | switch to home loans | 47 | -2338 | 6/11 | 133 | 918 |  |
| 24 | open filters | 45 | -5 | 22/26 | 150 | 913 |  |
| 25 | close filters | 38 | -11 | 7/10 | 113 | 904 |  |
| 26 | open market from rates changes | 41 | -23 | 24/59 | 65 | 909 |  |
| 27 | return to rates after changes | 40 | -5 | 16/21 | 105 | 911 |  |
| 28 | open market | 41 | -6 | 19/35 | 77 | 912 |  |
| 29 | open bank behaviour | 45 | -12 | 18/36 | 97 | 926 |  |
| 30 | compare responses to cuts | 44 | -4 | 8/14 | 48 | 923 |  |
| 31 | return from bank behaviour | 47 | -4 | 17/31 | 85 | 923 |  |
| 32 | open bank response fact sheet | 44 | -16 | 25/48 | 61 | 927 |  |
| 33 | verify and dismiss native bank response share | 14 | -2 | 11/19 | 113 | 925 |  |
| 34 | return from bank response fact sheet | 39 | -7 | 10/25 | 61 | 928 |  |
| 35 | open rba | 2561 | -271 | 42/77 | 53 | 945 |  |
| 36 | scroll rba | 728 | -108 | 12/29 | 48 | 937 |  |
| 37 | back from rba | 44 | -1 | 9/21 | 53 | 941 |  |
| 38 | collapse market movers before sharing | 43 | -31 | 7/13 | 44 | 937 |  |
| 39 | open customer benefit ranks | 35 | -24 | 6/15 | 48 | 940 |  |
| 40 | collapse customer benefit before sharing | 38 | -11 | 8/14 | 65 | 938 |  |
| 41 | verify and dismiss native Market changes share | 15 | -5 | 20/48 | 65 | 941 |  |
| 42 | scroll market | 709 | -96 | 13/28 | 53 | 939 |  |
| 43 | open saved | 47 | 0 | 19/36 | 77 | 942 |  |
| 44 | open saved bonus planner | 42 | -40 | 8/14 | 48 | 941 |  |
| 45 | inspect savings switch costs | 82 | -42 | 9/13 | 53 | 943 |  |
| 46 | collapse savings switch costs | 49 | -63 | 5/13 | 44 | 942 |  |
| 47 | return to rates | 53 | +3 | 17/22 | 113 | 882 |  |
| 48 | verify Income Plus rate history | 3136 | +3026 | 18/29 | 250 | 672 | 1 errors |
| 49 | start category switch | 38 | -50 | 108/206 | 65 | 464 | boot js-start 1297739, layout-mounted 1298056, hydrated 1298355, splash-hide 1298355, cache-read 1300921, core-ready 1300941, manifest 1304820, resolved 1304848, rows-prepared 1309796, search-index-idle 1309796, detail-filters-idle 1309796, leading-requested 1309796, last-intent 1309796, last-pricing 1310702, leading-scoped 1315344, leading-page 1315344, pricing-ready 1315963, last-rows 1315963, rates-ready 1316319, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 17, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4623, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 225, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 77 |
| 50 | open term deposits | 5841 | -430 | 135/256 | 69 | 485 |  |
| 51 | verify term deposit rates | 778 | -9 | 27/50 | 65 | 491 |  |
| 52 | inspect term deposit quote | 39 | -2343 | 14/32 | 57 | 500 |  |
| 53 | return from term deposit quote | 50 | -1 | 15/23 | 89 | 504 |  |
| 54 | restore home loans | 41 | -4033 | 16/28 | 69 | 553 |  |
| 55 | start search from rates | 18 | +2 | 15/21 | 65 | 657 |  |
| 56 | open savings search | 227 | +176 | 61/95 | 85 | 524 |  |
| 57 | inspect savings quote | 4543 | +4488 | 13/28 | 57 | 601 |  |
| 58 | return from savings quote | 42 | -12 | 13/23 | 81 | 605 |  |
| 59 | search Macquarie | 151 | +27 | 47/57 | 150 | 634 |  |
| 60 | verify Macquarie result | 16 | -4 | 10/15 | 16 | 622 | 1 errors |
| 61 | clear query and restore results | 43 | -6 | 16/30 | 65 | 643 |  |
| 62 | return from savings search | 3442 | +3388 | 69/118 | 65 | 645 |  |
| 63 | start filter rollback | 18 | 0 | 12/23 | 48 | 650 | 29 errors |
| 64 | open mortgage filter draft | 16544 | +16485 | 26/29 | 250 | 641 |  |
| 65 | select fixed in draft | 51 | +9 | 12/13 | 109 | 650 |  |
| 66 | discard unsaved filter draft | 36 | -9 | 10/11 | 125 | 661 |  |
| 67 | verify fixed was not applied | 41 | -9 | 19/25 | 150 | 661 |  |
| 68 | close verified filter draft | 38 | -14 | 7/9 | 150 | 666 |  |
| 69 | start save from rates | 18 | 0 | 0/1 | 14 | 678 |  |
| 70 | open unsaved rate | 44 | -12 | 15/29 | 73 | 691 |  |
| 71 | save a rate | 44 | -9 | 23/28 | 150 | 686 |  |
| 72 | keep alerts off | 35 | -15 | 5/5 | 113 | 685 |  |
| 73 | leave saved product | 49 | -8 | 16/25 | 65 | 680 |  |
| 74 | restart with a saved rate | 6158 | -4678 | 73/147 | 77 | 335 | 1 errors; start 2812ms |
| 75 | verify saved rate after restart | 61 | +11 | 28/47 | 69 | 336 |  |
| 76 | dismiss update before saved product | 15 | -2 |  |  | 338 |  |
| 77 | open product from saved rates | 39 | -18 | 14/26 | 65 | 686 |  |
| 78 | remove saved rate | 47 | -1 | 8/15 | 48 | 689 |  |
| 79 | leave removed product | 54 | -6870 | 12/23 | 57 | 689 |  |
| 80 | follow browse rates recovery | 9581 | +4638 | 201/388 | 65 | 721 | boot js-start 1520905, layout-mounted 1521198, hydrated 1522530, splash-hide 1522530, cache-read 1525116, core-ready 1525154, market-core 1525288, manifest 1526580, resolved 1526590, post-refresh-wait 1526826, rows-prepared 1583544, search-index-idle 1583544, detail-filters-idle 1583544, leading-requested 1583544, last-intent 1583544, last-pricing 1584548, leading-scoped 1593724, leading-page 1593724, pricing-ready 1594682, last-rows 1594682, rates-ready 1595653, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 48, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9456, filter-runs 2, filter-rows 37409, filter-yields 17, filter-ms 653, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 201 |
| 81 | start compare from rates | 13 | -7 | 16/28 | 61 | 736 |  |
| 82 | enter selection mode | 42 | +2 | 9/15 | 48 | 742 |  |
| 83 | select first comparison rate | 42 | -2433 | 9/18 | 48 | 747 |  |
| 84 | select second comparison rate | 48 | +5 | 10/18 | 44 | 754 |  |
| 85 | open two-rate comparison | 49 | +3 | 21/32 | 89 | 662 |  |
| 86 | return from two-rate comparison | 43 | -4 | 37/66 | 69 | 719 |  |
| 87 | open savings profile | 14 | -3 | 10/27 | 57 | 836 |  |
| 88 | open savings features | 46 | -31 | 23/26 | 150 | 837 |  |
| 89 | require Card access | 41 | -43 | 11/16 | 73 | 623 |  |
| 90 | require PayID | 4494 | -2174 | 10/15 | 65 | 616 |  |
| 91 | require Unlimited transactions | 4485 | -6761 | 11/16 | 89 | 669 |  |
| 92 | require Bill payment | 6783 | -4551 | 11/16 | 53 | 766 |  |
| 93 | save four savings features | 6783 | -4418 | 13/17 | 85 | 772 |  |
| 94 | open savings rate kinds | 39 | -10 | 21/24 | 150 | 749 |  |
| 95 | choose ongoing savings | 42 | -45 | 18/24 | 89 | 754 |  |
| 96 | reconcile saved savings matches | 15 | -1 | 30/70 | 61 | 760 |  |
| 97 | narrow saved accounts to an empty search | 4464 | -2300 | 53/68 | 101 | 791 |  |
| 98 | reset empty savings view | 4486 | +4429 | 15/27 | 53 | 770 | 2 errors |
| 99 | open a priced matching account | 60 | +11 | 18/35 | 61 | 784 |  |
| 100 | restore audit profile | 14 | -2 | 10/26 | 48 | 780 |  |
| 101 | clear audit requirements | 45 | +3 | 28/62 | 69 | 781 |  |
| 102 | leave savings profile | 8866 | -2293 | 12/27 | 57 | 779 |  |
| 103 | restore home loans rates | 15 | -81 | 51/100 | 65 | 780 |  |
| 104 | cold start | 4326 | -333 | 34/51 | 150 | 325 | 1 errors; start 1239ms |
| 105 | /browse | 16 | -4 | 16/24 | 81 | 699 | boot js-start 1802705, layout-mounted 1802882, hydrated 1802882, splash-hide 1802882, cache-read 1804858, core-ready 1804871, market-core 1804975, manifest 1806047, resolved 1806282, post-refresh-wait 1806554, rows-prepared 1816998, search-index-idle 1816998, detail-filters-idle 1816998, leading-requested 1816998, last-intent 1816998, last-pricing 1817270, leading-scoped 1817916, leading-page 1817916, pricing-ready 1818323, last-rows 1818323, rates-ready 1818593, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 770, filter-runs 2, filter-rows 37409, filter-yields 25, filter-ms 154, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 48 |
| 106 | /watchlist | 14 | -3 | 8/20 | 65 | 704 |  |
| 107 | /market | 17 | -2196 | 7/18 | 53 | 708 |  |
| 108 | /tools | 2669 | -100 | 18/30 | 250 | 277 | 1 errors |
| 109 | /trends | 17 | +2 | 17/31 | 97 | 245 |  |
| 110 | /search | 21 | -6 | 29/47 | 133 | 611 | boot js-start 1843479, layout-mounted 1843656, hydrated 1843656, splash-hide 1843656, cache-read 1845556, core-ready 1845581, rows-prepared 1845818, search-index-idle 1845818, detail-filters-idle 1845818, last-intent 1845818, manifest 1848983, resolved 1849007, post-refresh-wait 1849326, leading-requested 1868192, last-pricing 1868343, leading-scoped 1869366, leading-page 1869366, pricing-ready 1869774, last-rows 1869774, rates-ready 1869926, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 938, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 71, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 21 |
| 111 | /banks | 19 | 0 | 26/38 | 101 | 625 |  |
| 112 | /bank-behaviour | 17 | +1 | 23/35 | 81 | 633 |  |
| 113 | /bank-rates | 20010 | +19975 | 14/26 | 61 | 644 | no settle |
| 114 | /categories | 21 | +1 | 30/40 | 101 | 685 |  |
| 115 | /catalogue | 14 | -2 | 21/38 | 109 | 751 |  |
| 116 | /compare | 4551 | +2230 | 13/16 | 105 | 554 |  |
| 117 | /matches | 15 | -3 | 25/42 | 73 | 546 |  |
| 118 | /calculator | 2509 | +2322 | 16/28 | 200 | 291 | 1 errors |
| 119 | /projections | 7842 | -192 | 21/30 | 400 | 249 | 2 errors |
| 120 | /profile | 13 | -3 | 10/26 | 48 | 280 |  |
| 121 | /research | 2247 | -24 | 14/31 | 61 | 327 |  |
| 122 | /rba | 13 | -1 | 11/24 | 117 | 346 |  |
| 123 | /rba-response | 14 | -1 | 17/33 | 61 | 342 |  |
| 124 | /settings | 15 | -2 | 13/27 | 57 | 352 |  |
| 125 | /about | 14 | -4 | 11/25 | 61 | 348 |  |
| 126 | /terms | 14 | -4 | 9/25 | 48 | 349 |  |
| 127 | /privacy | 16 | -2 |  |  | 348 |  |
| 128 | /third-party-notices | 14 | -2 | 10/25 | 44 | 352 |  |
| 129 | /node | 22369 | +20094 | 21/36 | 117 | 708 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 18 | -5 | 34/50 | 81 | 707 |  |
| 131 | /calculation-receipt | 18 | -1 | 11/26 | 53 | 714 |  |
| 132 | /rate-receipt | 17 | 0 | 5/10 | 69 | 740 |  |
| 133 | warm resume | 370 | +44 | 3/4 | 150 | 721 |  |
| 134 | cold relaunch | 3973 | -758 | 32/55 | 121 | 323 | 1 errors; start 1221ms |
| 135 | about | 13 | -5 | 8/24 | 57 | 320 |  |
| 136 | audit screen | 37 | -2 | 87/241 | 53 | 329 |  |
| 137 | audit 0 min | 0 | 0 | 21/27 | 81 | 783 |  |
| 138 | audit 2 min | 0 | 0 | 1048/1344 | 93 | 961 | 80 errors |
| 139 | audit 3 min | 0 |  | 633/766 | 97 | 1251 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 675/858 | 89 | 1321 | 80 errors |
| 141 | audit 6 min | 0 |  | 99/128 | 93 | 1367 | 57 errors |
| 142 | audit 7 min | 0 | 0 | 845/1038 | 97 | 1269 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 715/881 | 97 | 1308 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 390/507 | 85 | 1443 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 728/945 | 97 | 1425 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 184/239 | 36 | 1448 |  |
| 147 | audit 15 min | 0 | 0 | 42/62 | 61 | 1421 |  |
| 148 | audit finished | 0 | 0 | 82/226 | 53 | 1446 |  |
| 149 | audit result 1 | 0 | 0 | 66/196 | 53 | 1449 |  |
| 150 | audit result 2 | 0 | 0 | 25/61 | 53 | 1443 |  |
| 151 | audit result 3 | 0 | 0 | 20/64 | 48 | 1446 |  |
| 152 | audit result 4 | 0 | 0 | 19/62 | 57 | 1448 |  |
| 153 | audit result 5 | 0 | 0 | 21/63 | 53 | 1445 |  |
| 154 | audit result 6 | 0 | 0 | 12/44 | 46 | 1448 |  |
| 155 | audit result 7 | 0 | 0 | 10/29 | 48 | 1446 |  |
| 156 | audit result 8 | 0 | 0 | 14/28 | 57 | 1449 |  |
| 157 | audit result 9 | 0 | 0 | 10/29 | 44 | 1451 |  |
| 158 | audit result 10 | 0 | 0 | 9/29 | 46 | 1449 |  |
| 159 | audit result 11 | 0 | 0 | 10/29 | 48 | 1448 |  |
| 160 | audit result 12 | 0 | 0 | 11/31 | 48 | 1451 |  |
| 161 | about for debug log | 16 | -1 | 21/57 | 48 | 1465 |  |
| 162 | debug log screen | 20 | -3 | 76/239 | 48 | 1475 |  |
| 163 | debug log uploaded | 0 | 0 | 23/30 | 89 | 1505 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21702): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 12:47:35.964 E/australianrates(15771): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 12:55:22.967 E/australianrates(21702): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 12:57:17.684 E/FrameTracker(21702): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	... 19 more
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at B3.h.doFrame(SourceFile:1)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.os.Looper.loop(Looper.java:294)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 12:57:38.668 E/unknown:MountItemDispatcher(21702): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 12:59:06.117 E/australianrates(24602): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-19 13:02:46.969 E/FrameTracker(24602): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 13:02:49.548 E/FrameTracker(24602): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-19 13:03:48.316 E/australianrates(28322): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-19 13:04:29.174 E/australianrates(28926): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-19 13:06:30.823 E/australianrates(30480): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-19 13:06:47.876 E/australianrates(30758): Not starting debugger since process cannot load the jdwp agent.
12-19 13:06:48.798 E/unknown:StateWrapperImpl(30758): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-19 13:10:04.360 E/australianrates( 1326): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-19 13:11:18.591 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10068.3,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":183.6,"liveStage:revision:verified:ms":50.2,"liveStage:Core asset:downloaded:ms":160.2,"liveStage:Core asset:hash-verified:ms":6.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":405,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":176.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":576.5,"liveStage:Details asset:downloaded:ms":1429.1,"liveStage:Details asset:hash-verified:ms":35.9,"liveStage:Details asset:native-inflated-and-t…
12-19 13:11:18.594 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:11:18.594 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:11:18.594 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:11:18.594 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:11:18.594 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:11:18.594 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:11:18.594 E/unknown:ReactNative( 1326): _next@1:598254
```

### 139 audit 3 min
```
12-19 13:13:38.227 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"journey-compare-warm","label":"Product comparison (warm)","kind":"journey","status":"fail","durationMs":1425.2,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":684.9,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"compare","journeyLabel":"Product comparison","iteration":"warm","expectedPath":"/compare","expectedSurface":"compare.table","navigationKind":"stack","forwardMs":684.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":488.2984039997682,"backgroundSettleMs":397.9,"destinationReadinessMs":488.3,"backMs":37.1,"firstBackMs":37.1,"firstBackDestination":"/performance-audit","originReadinessMs":0.5,"backDestination":"/performance-audit","backChangedPath":tru…
12-19 13:13:38.228 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:13:38.228 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:13:38.228 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:13:38.228 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:13:38.228 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:13:38.228 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:13:38.228 E/unknown:ReactNative( 1326): _next@1:598254
```

### 140 audit 5 min
```
12-19 13:15:19.505 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-first-pass.route.product-calculation.product.open","label":"route.product-calculation: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1682.8,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Laboratories%20Credit%20Union%7CI3_CHEQUE_A_MONTH_FIXED_TERM_DEPOSITS%7CTERM_DEPOSITS%7CMonthly%20Interest%2012%20Month%20Term%20Deposit","expectedPath":"/product/Laboratories%20Credit%20Union%7CI3_CHEQUE_A_MONTH_FIXED_TERM_DEPOSITS%7CTERM_DEPOSITS%7CMonthly%20Interest%2012%20Month%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionM…
12-19 13:15:19.507 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:15:19.507 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:15:19.507 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:15:19.507 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:15:19.507 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:15:19.507 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:15:19.507 E/unknown:ReactNative( 1326): _next@1:598254
```

### 141 audit 6 min
```
12-19 13:16:41.889 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-first-pass.route.outlook.outlook.economy.lens.next","label":"route.outlook: outlook.economy.lens.next (first-pass)","kind":"journey","status":"fail","durationMs":10010.1,"metrics":{"journeyId":"route.outlook.outlook.economy.lens.next","journeyLabel":"route.outlook: outlook.economy.lens.next","iteration":"cold","passId":"first-pass","scenarioId":"route.outlook","semanticActionId":"outlook.economy.lens.next","depth":2,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.economy","actionSource":"outlook.economy","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"2026-12-19:false:unavailable","renderRevisionAfter":"2026-12-19:true:unavailable","actionMs":17.3,"preActionWaitMs":1.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"mi…
12-19 13:16:41.891 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:16:41.891 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:16:41.891 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:16:41.891 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:16:41.891 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:16:41.891 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:16:41.891 E/unknown:ReactNative( 1326): _next@1:598254
```

### 142 audit 7 min
```
12-19 13:17:07.739 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.8,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-19 13:17:07.742 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:17:07.742 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:17:07.742 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:17:07.742 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:17:07.742 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:17:07.742 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:17:07.742 E/unknown:ReactNative( 1326): _next@1:598254
```

### 143 audit 9 min
```
12-19 13:18:51.879 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10020.5,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":245,"preActionWaitMs":4.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-19 13:18:51.880 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:18:51.880 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:18:51.880 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:18:51.880 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:18:51.880 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:18:51.880 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:18:51.880 E/unknown:ReactNative( 1326): _next@1:598254
```

### 144 audit 10 min
```
12-19 13:20:31.792 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-repeat.sample.catalogue.4.product.lender.open","label":"sample.catalogue.4: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1785,"metrics":{"journeyId":"sample.catalogue.4.product.lender.open","journeyLabel":"sample.catalogue.4: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.4","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/CommFCU","expectedPath":"/bank/CommFCU","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"CommFCU|LP-OOPI-1YRF-LVR95|RESIDENTIAL_MORTGAGES|LIFT PACKAGE HOME LOAN - 1 YEAR FIXED - OWNER-OCCUPIED LVR 95% (Principal and Interest):1:settled:history-deferred","renderRevisionAfter":"CommFCU|LP-OOPI…
12-19 13:20:31.838 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:20:31.838 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:20:31.838 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:20:31.838 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:20:31.838 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:20:31.838 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:20:31.838 E/unknown:ReactNative( 1326): _next@1:598254
```

### 145 audit 12 min
```
12-19 13:21:48.105 E/ReactNativeJS( 1326): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxufr0cm-6333c05947a3140b","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 13:21:48.108 E/unknown:ReactNative( 1326): ?anon_0_@1:3956718
12-19 13:21:48.108 E/unknown:ReactNative( 1326): ?anon_0_@1:3962523
12-19 13:21:48.108 E/unknown:ReactNative( 1326): SyntheticError@1:166251
12-19 13:21:48.108 E/unknown:ReactNative( 1326): Wrapper@1:166766
12-19 13:21:48.108 E/unknown:ReactNative( 1326): _callSuper@1:151630
12-19 13:21:48.108 E/unknown:ReactNative( 1326): _construct@1:167114
12-19 13:21:48.108 E/unknown:ReactNative( 1326): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 10 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 66, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 341, bank response unavailable 3
CDR values within rate type and published term: value present 5185, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 346, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

