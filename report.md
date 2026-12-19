# App explorer: 1.0.584 (640)

**Real-use session ATTENTION vs 1.0.575: 0 broken, 9 friction, 2 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "inspect savings quote"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 6.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "save four savings features"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "inspect savings quote" content 3.4 s to 9.5 s
- Slower: "return from two-rate comparison" content 2.6 s to 5.0 s

**Initial Rates readiness:** 31.1 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 10.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #129 /node: 17.2 s loading capture window · loading samples at least 15.2 s apart · 20.3 s without confirming that loading cleared
- #113 /bank-rates: 19.3 s loading capture window · loading samples at least 17.3 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 164 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 21
Baseline 1.0.575
**Audit live: outcome failed | 849 s | audit log 881958 bytes (audit-log.txt) https://paste.c-net.org/8f5618cb-52a1-ebef-0049-3be982e86647 | debug log 5974814 bytes read from host https://paste.c-net.org/62fb5666-4a86-55d3-c807-bc52e9ff9b8f**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11336 | -8174 | 117/240 | 73 | 656 | 1 errors; start 1635ms |
| 2 | open Rates from Market | 8151 | +1858 | 150/309 | 65 | 710 | boot js-start 789890, layout-mounted 790246, cache-read 790389, hydrated 790602, splash-hide 790602, manifest 791954, resolved 791987, core-fetched 795788, core-saved 796410, browse-ready 796496, market-core 796707, details-start 799582, rows-prepared 811432, search-index-idle 811432, detail-filters-idle 811432, leading-requested 811432, last-intent 811432, last-pricing 811575, leading-scoped 819362, leading-page 819362, pricing-ready 820188, last-rows 820188, rates-ready 820972, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8244, filter-runs 2, filter-rows 37409, filter-yields 17, filter-ms 468, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 193 |
| 3 | open product | 31 | -15 | 13/29 | 61 | 743 |  |
| 4 | scroll product | 740 | -76 | 23/62 | 53 | 738 |  |
| 5 | scroll open fees and features | 753 | +3 | 37/103 | 48 | 818 |  |
| 6 | scroll open eligibility and constraints | 3233 | +2481 | 41/84 | 61 | 602 |  |
| 7 | scroll product sources | 761 | -27 | 32/78 | 57 | 593 |  |
| 8 | scroll past attributes to history | 736 | -2 | 21/63 | 65 | 624 |  |
| 9 | back to rates | 36 | -7 | 37/73 | 65 | 610 |  |
| 10 | scroll rates 1 | 741 | -17 | 28/59 | 65 | 708 |  |
| 11 | scroll rates 2 | 792 | +37 | 24/55 | 53 | 785 |  |
| 12 | scroll rates back | 695 | -1 |  |  | 781 |  |
| 13 | restore rates list after scrolls | 11 | -9 | 20/45 | 48 | 806 |  |
| 14 | open lenders | 27 | -22 | 16/24 | 129 | 796 |  |
| 15 | scroll lenders | 797 | -93 | 22/26 | 105 | 793 |  |
| 16 | back from lenders | 30 | -12 | 9/11 | 105 | 795 |  |
| 17 | switch to savings and see a priced account | 2241 | +2186 | 19/38 | 61 | 807 |  |
| 18 | open savings published catalogue from rates | 33 | -29 | 16/35 | 85 | 809 |  |
| 19 | back from savings catalogue | 34 | -14 | 19/36 | 73 | 830 |  |
| 20 | switch to term deposits and see a priced offer | 3048 | +2987 | 49/105 | 65 | 871 |  |
| 21 | open td published catalogue from rates | 39 | -11 | 19/38 | 81 | 853 |  |
| 22 | back from td catalogue | 33 | -12 | 19/32 | 81 | 889 |  |
| 23 | switch to home loans | 2269 | -116 | 7/12 | 101 | 938 |  |
| 24 | open filters | 31 | -19 | 21/28 | 117 | 921 |  |
| 25 | close filters | 32 | -17 | 10/11 | 81 | 919 |  |
| 26 | open market from rates changes | 38 | -26 | 27/63 | 57 | 925 |  |
| 27 | return to rates after changes | 33 | -12 | 25/33 | 85 | 929 |  |
| 28 | open market | 33 | -14 | 16/35 | 81 | 929 |  |
| 29 | open bank behaviour | 38 | -19 | 17/35 | 101 | 943 |  |
| 30 | compare responses to cuts | 39 | -9 | 7/16 | 38 | 940 |  |
| 31 | return from bank behaviour | 32 | -19 | 17/34 | 65 | 940 |  |
| 32 | open bank response fact sheet | 35 | -25 | 25/51 | 57 | 946 |  |
| 33 | verify and dismiss native bank response share | 11 | -5 | 11/15 | 109 | 942 |  |
| 34 | return from bank response fact sheet | 44 | -2 | 11/27 | 57 | 944 |  |
| 35 | open rba | 2613 | -219 | 52/112 | 48 | 961 |  |
| 36 | scroll rba | 721 | -115 | 23/61 | 57 | 954 |  |
| 37 | back from rba | 36 | -9 | 8/19 | 61 | 957 |  |
| 38 | collapse market movers before sharing | 30 | -44 | 6/15 | 36 | 953 |  |
| 39 | open customer benefit ranks | 30 | -29 | 6/14 | 61 | 955 |  |
| 40 | collapse customer benefit before sharing | 36 | -13 | 8/15 | 57 | 955 |  |
| 41 | verify and dismiss native Market changes share | 12 | -8 | 24/63 | 61 | 957 |  |
| 42 | scroll market | 750 | -55 | 22/50 | 65 | 955 |  |
| 43 | open saved | 32 | -15 | 17/34 | 65 | 958 |  |
| 44 | open saved bonus planner | 33 | -49 | 7/14 | 57 | 958 |  |
| 45 | inspect savings switch costs | 62 | -62 | 7/12 | 61 | 958 |  |
| 46 | collapse savings switch costs | 36 | -76 | 5/14 | 42 | 958 |  |
| 47 | return to rates | 34 | -16 | 14/28 | 89 | 965 |  |
| 48 | verify Income Plus rate history | 61 | -49 | 18/40 | 150 | 634 | 1 errors |
| 49 | start category switch | 89 | +1 | 105/200 | 65 | 454 |  |
| 50 | open term deposits | 6044 | -227 | 139/277 | 65 | 493 | boot js-start 1244246, layout-mounted 1244604, hydrated 1245935, splash-hide 1245935, cache-read 1247277, core-ready 1247296, manifest 1250913, resolved 1251015, rows-prepared 1254253, search-index-idle 1254253, detail-filters-idle 1254253, leading-requested 1254253, last-intent 1254253, last-pricing 1255096, leading-scoped 1259503, leading-page 1259503, pricing-ready 1260311, last-rows 1260311, rates-ready 1260692, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 20, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4452, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 244, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 74 |
| 51 | verify term deposit rates | 768 | -19 | 28/53 | 65 | 491 |  |
| 52 | inspect term deposit quote | 33 | -2349 | 14/35 | 57 | 500 |  |
| 53 | return from term deposit quote | 36 | -15 | 13/21 | 73 | 507 |  |
| 54 | restore home loans | 31 | -4043 | 14/29 | 61 | 555 |  |
| 55 | start search from rates | 14 | -2 | 13/24 | 69 | 574 |  |
| 56 | open savings search | 33 | -18 | 25/56 | 65 | 498 |  |
| 57 | inspect savings quote | 6531 | +6476 | 16/31 | 81 | 603 |  |
| 58 | return from savings quote | 27 | -27 | 10/27 | 57 | 612 |  |
| 59 | search Macquarie | 177 | +53 | 48/59 | 150 | 634 |  |
| 60 | verify Macquarie result | 13 | -7 | 13/15 | 17 | 624 | 2 errors |
| 61 | clear query and restore results | 28 | -21 | 11/21 | 48 | 644 |  |
| 62 | return from savings search | 2725 | +2671 | 56/110 | 65 | 622 |  |
| 63 | start filter rollback | 18 | 0 | 13/25 | 42 | 644 | 29 errors |
| 64 | open mortgage filter draft | 45 | -14 | 22/27 | 150 | 647 |  |
| 65 | select fixed in draft | 39 | -3 | 10/14 | 81 | 644 |  |
| 66 | discard unsaved filter draft | 36 | -9 | 5/8 | 150 | 652 |  |
| 67 | verify fixed was not applied | 32 | -18 | 18/22 | 150 | 671 |  |
| 68 | close verified filter draft | 28 | -24 | 7/10 | 200 | 665 |  |
| 69 | start save from rates | 12 | -6 | 0/1 | 9 | 664 |  |
| 70 | open unsaved rate | 33 | -23 | 13/30 | 77 | 684 |  |
| 71 | save a rate | 35 | -18 | 20/21 | 200 | 678 |  |
| 72 | keep alerts off | 28 | -22 | 4/5 | 117 | 678 |  |
| 73 | leave saved product | 35 | -22 | 13/25 | 57 | 687 |  |
| 74 | restart with a saved rate | 4601 | -6235 | 84/197 | 73 | 339 | 1 errors; start 1516ms |
| 75 | verify saved rate after restart | 33 | -17 | 21/45 | 81 | 333 |  |
| 76 | dismiss update before saved product | 12 | -5 |  |  | 331 |  |
| 77 | open product from saved rates | 35 | -22 | 16/29 | 69 | 681 |  |
| 78 | remove saved rate | 34 | -14 | 6/15 | 42 | 684 |  |
| 79 | leave removed product | 30 | -6894 | 13/24 | 81 | 686 |  |
| 80 | follow browse rates recovery | 9760 | +4817 | 176/362 | 65 | 720 | boot js-start 1441130, layout-mounted 1441296, hydrated 1441296, splash-hide 1441296, cache-read 1445135, core-ready 1445176, market-core 1445326, manifest 1446448, resolved 1446470, post-refresh-wait 1446856, rows-prepared 1501367, search-index-idle 1501367, detail-filters-idle 1501367, leading-requested 1501367, last-intent 1501367, last-pricing 1502207, leading-scoped 1510601, leading-page 1510601, pricing-ready 1511456, last-rows 1511456, rates-ready 1512343, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8441, filter-runs 2, filter-rows 37409, filter-yields 18, filter-ms 569, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 219 |
| 81 | start compare from rates | 11 | -9 | 13/28 | 53 | 740 |  |
| 82 | enter selection mode | 37 | -3 | 9/14 | 53 | 737 |  |
| 83 | select first comparison rate | 31 | -2444 | 8/16 | 42 | 742 |  |
| 84 | select second comparison rate | 29 | -14 | 42/88 | 61 | 685 |  |
| 85 | open two-rate comparison | 37 | -9 | 21/34 | 85 | 826 |  |
| 86 | return from two-rate comparison | 2240 | +2193 | 22/35 | 73 | 626 |  |
| 87 | open savings profile | 11 | -6 | 7/27 | 48 | 614 |  |
| 88 | open savings features | 29 | -48 | 19/26 | 150 | 615 |  |
| 89 | require Card access | 2157 | +2073 | 9/16 | 77 | 615 |  |
| 90 | require PayID | 6451 | -217 | 11/17 | 81 | 627 |  |
| 91 | require Unlimited transactions | 8678 | -2568 | 10/17 | 77 | 714 |  |
| 92 | require Bill payment | 8699 | -2635 | 13/16 | 65 | 750 |  |
| 93 | save four savings features | 8817 | -2384 | 11/14 | 133 | 770 |  |
| 94 | open savings rate kinds | 39 | -10 | 20/26 | 150 | 752 |  |
| 95 | choose ongoing savings | 42 | -45 | 22/29 | 97 | 773 |  |
| 96 | reconcile saved savings matches | 39 | +23 | 31/62 | 65 | 772 |  |
| 97 | narrow saved accounts to an empty search | 41 | -6723 | 78/94 | 125 | 756 |  |
| 98 | reset empty savings view | 39 | -18 | 13/24 | 57 | 753 | 1 errors |
| 99 | open a priced matching account | 31 | -18 | 17/35 | 65 | 762 | 1 errors |
| 100 | restore audit profile | 13 | -3 | 10/29 | 53 | 760 |  |
| 101 | clear audit requirements | 40 | -2 | 21/67 | 57 | 760 |  |
| 102 | leave savings profile | 8773 | -2386 | 9/26 | 53 | 792 |  |
| 103 | restore home loans rates | 31 | -65 | 55/109 | 61 | 802 |  |
| 104 | cold start | 4171 | -488 | 33/57 | 200 | 332 | 1 errors; start 1235ms |
| 105 | /browse | 19 | -1 | 15/27 | 101 | 702 | boot js-start 1720990, layout-mounted 1721135, hydrated 1721195, splash-hide 1721195, cache-read 1722926, core-ready 1722937, market-core 1722986, manifest 1724137, resolved 1724149, post-refresh-wait 1724472, rows-prepared 1734857, search-index-idle 1734857, detail-filters-idle 1734857, leading-requested 1734857, last-intent 1734857, last-pricing 1735137, leading-scoped 1735805, leading-page 1735805, pricing-ready 1736154, last-rows 1736154, rates-ready 1736354, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 694, filter-runs 2, filter-rows 37409, filter-yields 19, filter-ms 103, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 37 |
| 106 | /watchlist | 14 | -3 | 10/19 | 48 | 705 |  |
| 107 | /market | 15 | -2198 | 8/21 | 44 | 709 |  |
| 108 | /tools | 111 | -2658 | 14/27 | 350 | 290 | 1 errors |
| 109 | /trends | 12 | -3 | 13/30 | 150 | 242 |  |
| 110 | /search | 17 | -10 | 23/40 | 150 | 608 | boot js-start 1760620, layout-mounted 1760736, hydrated 1760841, splash-hide 1760841, cache-read 1762289, core-ready 1762302, rows-prepared 1762512, search-index-idle 1762512, detail-filters-idle 1762512, last-intent 1762512, manifest 1765642, resolved 1765666, post-refresh-wait 1766024, leading-requested 1785266, last-pricing 1785378, leading-scoped 1786300, leading-page 1786300, pricing-ready 1786685, last-rows 1786685, rates-ready 1786827, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 984, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 63, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 25 |
| 111 | /banks | 14 | -5 | 13/27 | 85 | 624 |  |
| 112 | /bank-behaviour | 18 | +2 | 25/35 | 77 | 632 |  |
| 113 | /bank-rates | 21525 | +21490 | 12/27 | 53 | 673 | no settle |
| 114 | /categories | 14 | -6 | 26/45 | 77 | 760 |  |
| 115 | /catalogue | 11 | -5 | 28/55 | 77 | 802 |  |
| 116 | /compare | 4282 | +1961 | 13/17 | 93 | 562 |  |
| 117 | /matches | 21 | +3 | 31/56 | 77 | 558 |  |
| 118 | /calculator | 50 | -137 | 14/29 | 250 | 289 | 1 errors |
| 119 | /projections | 6643 | -1391 | 16/30 | 400 | 258 | 1 errors |
| 120 | /profile | 12 | -4 | 9/26 | 48 | 259 |  |
| 121 | /research | 2176 | -95 | 14/29 | 65 | 333 |  |
| 122 | /rba | 12 | -2 | 8/25 | 101 | 342 |  |
| 123 | /rba-response | 12 | -3 | 13/38 | 48 | 342 |  |
| 124 | /settings | 12 | -5 | 11/28 | 53 | 353 |  |
| 125 | /about | 13 | -5 | 7/26 | 48 | 349 |  |
| 126 | /terms | 11 | -7 | 10/28 | 48 | 351 |  |
| 127 | /privacy | 11 | -7 |  |  | 351 |  |
| 128 | /third-party-notices | 11 | -5 | 8/28 | 48 | 355 |  |
| 129 | /node | 22276 | +20001 | 19/30 | 200 | 555 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 15 | -8 | 33/61 | 73 | 553 |  |
| 131 | /calculation-receipt | 14 | -5 | 9/26 | 65 | 631 |  |
| 132 | /rate-receipt | 11 | -6 | 5/10 | 40 | 496 |  |
| 133 | warm resume | 558 | +232 | 4/5 | 105 | 486 |  |
| 134 | cold relaunch | 1401 | -3330 | 28/47 | 150 | 332 | 1 errors; start 1126ms |
| 135 | about | 12 | -6 | 7/25 | 65 | 331 |  |
| 136 | audit screen | 37 | -2 | 66/247 | 46 | 321 |  |
| 137 | audit 0 min | 0 | 0 | 20/27 | 69 | 794 |  |
| 138 | audit 2 min | 0 | 0 | 1195/1590 | 85 | 1140 | 80 errors |
| 139 | audit 3 min | 0 |  | 147/177 | 105 | 1112 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 692/927 | 85 | 1274 | 80 errors |
| 141 | audit 5 min | 0 | 0 | 318/430 | 77 | 1406 | 76 errors |
| 142 | audit 6 min | 0 |  | 845/1091 | 89 | 1263 | 80 errors |
| 143 | audit 8 min | 0 | 0 | 772/994 | 89 | 1340 | 80 errors |
| 144 | audit 9 min | 0 | 0 | 330/446 | 73 | 1407 | 80 errors |
| 145 | audit 11 min | 0 |  | 692/915 | 85 | 1403 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 182/240 | 32 | 1435 | 80 errors |
| 147 | audit 13 min | 0 | 0 | 85/118 | 48 | 1441 |  |
| 148 | audit 14 min | 0 |  | 95/222 | 61 | 1473 |  |
| 149 | audit finished | 0 | 0 |  |  | 1460 |  |
| 150 | audit result 1 | 0 | 0 | 63/188 | 53 | 1468 |  |
| 151 | audit result 2 | 0 | 0 | 22/62 | 57 | 1466 |  |
| 152 | audit result 3 | 0 | 0 | 20/64 | 53 | 1466 |  |
| 153 | audit result 4 | 0 | 0 | 11/31 | 61 | 1465 |  |
| 154 | audit result 5 | 0 | 0 | 24/59 | 57 | 1468 |  |
| 155 | audit result 6 | 0 | 0 | 23/60 | 57 | 1466 |  |
| 156 | audit result 7 | 0 | 0 | 11/29 | 48 | 1465 |  |
| 157 | audit result 8 | 0 | 0 | 11/30 | 48 | 1469 |  |
| 158 | audit result 9 | 0 | 0 | 11/28 | 44 | 1466 |  |
| 159 | audit result 10 | 0 | 0 | 12/29 | 57 | 1470 |  |
| 160 | audit result 11 | 0 | 0 | 11/30 | 53 | 1471 |  |
| 161 | audit result 12 | 0 | 0 | 11/27 | 46 | 1469 |  |
| 162 | about for debug log | 16 | -1 | 26/58 | 57 | 1501 |  |
| 163 | debug log screen | 21 | -2 | 84/238 | 48 | 1495 |  |
| 164 | debug log uploaded | 0 | 0 | 24/33 | 93 | 1534 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(22048): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-18 23:59:27.220 E/australianrates(16292): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 00:07:01.059 E/australianrates(22048): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 00:08:47.018 E/FrameTracker(22048): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 00:08:48.745 E/FrameTracker(22048): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	... 19 more
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at B3.h.doFrame(SourceFile:1)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.os.Looper.loop(Looper.java:294)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 00:09:07.593 E/unknown:MountItemDispatcher(22048): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 00:10:18.233 E/australianrates(24805): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-19 00:14:05.298 E/FrameTracker(24805): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 99 open a priced matching account
```
12-19 00:14:09.397 E/FrameTracker(24805): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-19 00:14:58.420 E/australianrates(28686): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-19 00:15:38.201 E/australianrates(29287): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-19 00:17:38.424 E/australianrates(30842): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-19 00:17:52.823 E/australianrates(31104): Not starting debugger since process cannot load the jdwp agent.
```

### 134 cold relaunch
```
12-19 00:21:03.337 E/australianrates( 1865): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-19 00:22:14.430 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9566,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":208.2,"liveStage:revision:verified:ms":67,"liveStage:Core asset:downloaded:ms":232.7,"liveStage:Core asset:hash-verified:ms":16.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":285.7,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":165.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":452,"liveStage:Details asset:downloaded:ms":1584.4,"liveStage:Details asset:hash-verified:ms":48.9,"liveStage:Details asset:native-inflated-and-tex…
12-19 00:22:14.432 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:22:14.432 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:22:14.432 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:22:14.432 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:22:14.432 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:22:14.432 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:22:14.432 E/unknown:ReactNative( 1865): _next@1:598254
```

### 139 audit 3 min
```
12-19 00:24:44.338 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-first-pass.route.rates.search.compare.open","label":"route.rates: search.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":1583.6,"metrics":{"journeyId":"route.rates.search.compare.open","journeyLabel":"route.rates: search.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":12,"actionRevisionAfter":13,"renderRevisionBefore":"state-53","actionMs":517.5,"preActionWaitMs":0.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-19 00:24:44.339 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:24:44.339 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:24:44.339 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:24:44.339 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:24:44.339 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:24:44.339 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:24:44.339 E/unknown:ReactNative( 1865): _next@1:598254
```

### 140 audit 4 min
```
12-19 00:25:23.256 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":9676.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-13","renderRevisionAfter":"state-19","actionMs":59.8,"preActionWaitMs":0.7,"preActionQuietWindowReused":fals…
12-19 00:25:23.258 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:25:23.258 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:25:23.258 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:25:23.258 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:25:23.258 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:25:23.258 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:25:23.258 E/unknown:ReactNative( 1865): _next@1:598254
```

### 141 audit 5 min
```
12-19 00:26:36.471 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1138.2,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":387.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":95.1,"forwardWorkMs":95.1,"navigationCommitMs":0,"firstReadyFrameMs":95,"firstReadyFra…
12-19 00:26:36.472 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:26:36.472 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:26:36.472 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:26:36.472 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:26:36.472 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:26:36.472 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:26:36.472 E/unknown:ReactNative( 1865): _next@1:598254
```

### 142 audit 6 min
```
12-19 00:27:13.788 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":6011.3,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":254.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":40.7,"forwardWorkMs":40.7,"navigationCommitMs":0.1,"firstReadyFrameMs":40.7,"firstReadyFrameObserved":true,"readinessMs":40.7,"backgroundSettleMs":5715.7,"r…
12-19 00:27:13.789 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:27:13.789 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:27:13.789 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:27:13.789 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:27:13.789 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:27:13.789 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:27:13.789 E/unknown:ReactNative( 1865): _next@1:598254
```

### 143 audit 8 min
```
12-19 00:29:05.590 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10201.5,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-31","actionMs":215.5,"preActionWaitMs":1.6,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"va…
12-19 00:29:05.591 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:29:05.591 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:29:05.591 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:29:05.591 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:29:05.591 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:29:05.591 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:29:05.591 E/unknown:ReactNative( 1865): _next@1:598254
```

### 144 audit 9 min
```
12-19 00:30:40.988 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":1209.4,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":369.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":110,"forwardWorkMs":110,"navigationCommitMs":0.1,"firstReadyFrameMs":110,"firstReadyFrameObserved":true,"rea…
12-19 00:30:40.989 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:30:40.989 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:30:40.989 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:30:40.989 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:30:40.989 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:30:40.989 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:30:40.989 E/unknown:ReactNative( 1865): _next@1:598254
```

### 145 audit 11 min
```
12-19 00:31:36.788 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.3,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 00:31:36.789 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:31:36.789 E/unknown:ReactNative( 1865): ?anon_0_@1:3962523
12-19 00:31:36.789 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:31:36.789 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:31:36.789 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:31:36.789 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:31:36.789 E/unknown:ReactNative( 1865): _next@1:598254
```

### 146 audit 12 min
```
12-19 00:32:56.057 E/ReactNativeJS( 1865): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxto9zti-989a5b45e5231474","check":{"id":"external-link-75","kind":"network","status":"fail","durationMs":0.2566339997574687,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.athena.com.au","destinationPath":"/features"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-19 00:32:56.058 E/unknown:ReactNative( 1865): ?anon_0_@1:3956718
12-19 00:32:56.058 E/unknown:ReactNative( 1865): ?anon_0_@1:3966140
12-19 00:32:56.058 E/unknown:ReactNative( 1865): SyntheticError@1:166251
12-19 00:32:56.058 E/unknown:ReactNative( 1865): Wrapper@1:166766
12-19 00:32:56.058 E/unknown:ReactNative( 1865): _callSuper@1:151630
12-19 00:32:56.058 E/unknown:ReactNative( 1865): _construct@1:167114
12-19 00:32:56.058 E/unknown:ReactNative( 1865): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 9 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 59, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 342
CDR values within rate type and published term: value present 5186, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

