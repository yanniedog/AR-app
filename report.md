# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.575: 1 broken, 7 friction, 1 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: "open a priced matching account" content 2.9 s to 6.6 s

**Initial Rates readiness:** 39.5 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 17.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 3 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #159 debug log screen: 39.8 s loading capture window · loading samples at least 33.2 s apart
- #158 about for debug log: 20.5 s loading capture window · loading samples at least 17.5 s apart
- #126 /node: 17.5 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 160 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.575
**Audit live: outcome failed | 950 s | audit log 886634 bytes (audit-log.txt) https://paste.c-net.org/6b67ae0a-710c-9a30-e732-21423071e78b | debug log none**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12843 | -6667 | 154/239 | 93 | 651 | 1 errors; start 2463ms |
| 2 | open Rates from Market | 13270 | +6977 | 313/452 | 77 | 711 | boot js-start 866360, layout-mounted 866885, cache-read 867035, hydrated 867338, splash-hide 867338, manifest 868838, resolved 868864, core-fetched 873310, core-saved 874399, browse-ready 874475, market-core 874596, details-start 877932, rows-prepared 888920, search-index-idle 888920, detail-filters-idle 888920, leading-requested 888920, last-intent 888920, last-pricing 889353, leading-scoped 903402, leading-page 903402, pricing-ready 904555, last-rows 904555, rates-ready 905836, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14664, filter-runs 2, filter-rows 37409, filter-yields 22, filter-ms 894, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 244 |
| 3 | open product | 39 | -7 | 18/27 | 97 | 739 |  |
| 4 | scroll product | 725 | -91 | 14/24 | 48 | 738 |  |
| 5 | scroll open fees and features | 775 | +25 | 34/52 | 73 | 808 |  |
| 6 | scroll open eligibility and constraints | 749 | -3 | 19/31 | 69 | 842 |  |
| 7 | scroll product sources | 5512 | +4724 | 52/73 | 73 | 897 |  |
| 8 | scroll past attributes to history | 820 | +82 | 35/54 | 73 | 918 |  |
| 9 | back to rates | 44 | +1 | 48/69 | 85 | 660 |  |
| 10 | scroll rates 1 | 800 | +42 | 37/52 | 77 | 670 |  |
| 11 | scroll rates 2 | 734 | -21 | 22/30 | 101 | 722 |  |
| 12 | scroll rates back | 699 | +3 |  |  | 831 |  |
| 13 | restore rates list after scrolls | 18 | -2 | 20/29 | 65 | 804 |  |
| 14 | open lenders | 65 | +16 | 19/23 | 150 | 831 |  |
| 15 | scroll lenders | 799 | -91 | 20/22 | 129 | 796 |  |
| 16 | back from lenders | 49 | +7 | 4/5 | 250 | 825 |  |
| 17 | switch to savings and see a priced account | 45 | -10 | 31/54 | 69 | 836 |  |
| 18 | open savings published catalogue from rates | 43 | -19 | 20/35 | 105 | 836 |  |
| 19 | back from savings catalogue | 54 | +6 | 19/29 | 113 | 854 |  |
| 20 | switch to term deposits and see a priced offer | 3876 | +3815 | 76/110 | 77 | 831 |  |
| 21 | open td published catalogue from rates | 46 | -4 | 20/34 | 93 | 812 |  |
| 22 | back from td catalogue | 45 | 0 | 23/32 | 93 | 844 |  |
| 23 | switch to home loans | 42 | -2343 | 8/12 | 109 | 899 |  |
| 24 | open filters | 49 | -1 | 20/25 | 150 | 908 |  |
| 25 | close filters | 44 | -5 | 9/10 | 150 | 880 |  |
| 26 | open market from rates changes | 75 | +11 | 33/49 | 73 | 861 |  |
| 27 | return to rates after changes | 38 | -7 | 20/30 | 113 | 875 |  |
| 28 | open market | 102 | +55 | 23/34 | 65 | 880 |  |
| 29 | open bank behaviour | 37 | -20 | 23/33 | 101 | 891 |  |
| 30 | compare responses to cuts | 39 | -9 | 9/15 | 57 | 884 |  |
| 31 | return from bank behaviour | 41 | -10 | 19/32 | 85 | 903 |  |
| 32 | open bank response fact sheet | 2287 | +2227 | 37/65 | 73 | 896 |  |
| 33 | verify and dismiss native bank response share | 13 | -3 | 12/21 | 200 | 889 |  |
| 34 | return from bank response fact sheet | 45 | -1 | 14/23 | 81 | 887 |  |
| 35 | open rba | 2801 | -31 | 66/87 | 61 | 901 |  |
| 36 | scroll rba | 774 | -62 | 31/55 | 65 | 895 |  |
| 37 | back from rba | 40 | -5 | 9/19 | 65 | 898 |  |
| 38 | collapse market movers before sharing | 38 | -36 | 7/13 | 61 | 894 |  |
| 39 | open customer benefit ranks | 80 | +21 | 8/14 | 85 | 897 |  |
| 40 | collapse customer benefit before sharing | 103 | +54 | 9/11 | 53 | 895 |  |
| 41 | verify and dismiss native Market changes share | 19 | -1 | 30/56 | 105 | 898 |  |
| 42 | scroll market | 758 | -47 | 27/45 | 77 | 896 |  |
| 43 | open saved | 40 | -7 | 21/31 | 81 | 899 |  |
| 44 | open saved bonus planner | 49 | -33 | 9/13 | 61 | 897 |  |
| 45 | inspect savings switch costs | 42 | -82 | 11/12 | 69 | 898 |  |
| 46 | collapse savings switch costs | 47 | -65 | 9/13 | 69 | 898 |  |
| 47 | return to rates | 39 | -11 | 15/20 | 150 | 915 |  |
| 48 | verify Income Plus rate history | 3096 | +2986 | 26/35 | 200 | 658 | 1 errors |
| 49 | start category switch | 55 | -33 | 141/206 | 77 | 454 |  |
| 50 | open term deposits | 9446 | +3175 | 211/303 | 81 | 493 | boot js-start 1352568, layout-mounted 1352998, hydrated 1353314, splash-hide 1353314, cache-read 1355931, core-ready 1355952, manifest 1359846, resolved 1359866, rows-prepared 1364893, search-index-idle 1364893, detail-filters-idle 1364893, leading-requested 1364893, last-intent 1364893, last-pricing 1365905, leading-scoped 1371504, leading-page 1371504, pricing-ready 1372370, last-rows 1372370, rates-ready 1372884, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5676, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 303, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 85 |
| 51 | verify term deposit rates | 743 | -44 | 16/24 | 89 | 488 |  |
| 52 | inspect term deposit quote | 48 | -2334 | 20/31 | 93 | 496 |  |
| 53 | return from term deposit quote | 42 | -9 | 14/20 | 89 | 502 |  |
| 54 | restore home loans | 45 | -4029 | 20/30 | 97 | 553 |  |
| 55 | start search from rates | 15 | -1 | 14/22 | 65 | 578 |  |
| 56 | open savings search | 3261 | +3210 | 72/99 | 81 | 649 |  |
| 57 | inspect savings quote | 40 | -15 | 21/31 | 69 | 702 |  |
| 58 | return from savings quote | 8904 | +8850 | 36/54 | 73 | 567 |  |
| 59 | search Macquarie | 49 | -75 | 57/69 | 133 | 583 |  |
| 60 | verify Macquarie result | 25 | +5 | 13/15 | 17 | 573 | 1 errors |
| 61 | clear query and restore results | 45 | -4 | 21/30 | 69 | 586 |  |
| 62 | return from savings search | 3613 | +3559 | 63/94 | 73 | 615 |  |
| 63 | start filter rollback | 17 | -1 | 17/23 | 65 | 672 | 29 errors |
| 64 | open mortgage filter draft | 22407 | +22348 | 20/24 | 200 | 738 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4838 |  |  |  |  |  |
| 66 | start save from rates | 20 | +2 | 18/21 | 117 | 727 |  |
| 67 | open unsaved rate | 43 | -13 | 18/28 | 73 | 738 |  |
| 68 | save a rate | 42 | -11 | 25/28 | 200 | 732 |  |
| 69 | keep alerts off | 38 | -12 | 4/5 | 150 | 732 |  |
| 70 | leave saved product | 43 | -14 | 14/19 | 85 | 705 |  |
| 71 | restart with a saved rate | 6391 | -4445 | 113/163 | 93 | 338 | 80 errors; start 2624ms |
| 72 | verify saved rate after restart | 41 | -9 | 25/42 | 105 | 339 |  |
| 73 | dismiss update before saved product | 14 | -3 |  |  | 323 |  |
| 74 | open product from saved rates | 38 | -19 | 18/28 | 69 | 689 |  |
| 75 | remove saved rate | 51 | +3 | 7/15 | 48 | 692 |  |
| 76 | leave removed product | 43 | -6881 | 16/23 | 73 | 693 |  |
| 77 | follow browse rates recovery | 12926 | +7983 | 270/417 | 73 | 721 | boot js-start 1577647, layout-mounted 1578188, hydrated 1578416, splash-hide 1578416, cache-read 1582750, core-ready 1582776, market-core 1583015, manifest 1584433, resolved 1584451, post-refresh-wait 1585238, rows-prepared 1640752, search-index-idle 1640752, detail-filters-idle 1640752, leading-requested 1640752, last-intent 1640752, last-pricing 1641587, leading-scoped 1653417, leading-page 1653417, pricing-ready 1654485, last-rows 1654485, rates-ready 1655663, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 58, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12102, filter-runs 2, filter-rows 37409, filter-yields 22, filter-ms 822, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 227 |
| 78 | start compare from rates | 17 | -3 | 16/29 | 65 | 739 |  |
| 79 | enter selection mode | 45 | +5 | 9/17 | 36 | 744 |  |
| 80 | select first comparison rate | 37 | -2438 | 11/16 | 65 | 749 |  |
| 81 | select second comparison rate | 41 | -2 | 9/14 | 57 | 755 |  |
| 82 | open two-rate comparison | 37 | -9 | 22/34 | 85 | 787 |  |
| 83 | return from two-rate comparison | 40 | -7 | 54/83 | 73 | 729 |  |
| 84 | open savings profile | 12 | -5 | 11/25 | 65 | 843 |  |
| 85 | open savings features | 34 | -43 | 20/25 | 121 | 835 |  |
| 86 | require Card access | 34 | -50 | 12/15 | 81 | 621 |  |
| 87 | require PayID | 6793 | +125 | 10/15 | 69 | 603 |  |
| 88 | require Unlimited transactions | 6594 | -4652 | 9/15 | 97 | 662 |  |
| 89 | require Bill payment | 6627 | -4707 | 12/14 | 93 | 763 |  |
| 90 | save four savings features | 6576 | -4625 | 12/14 | 101 | 765 |  |
| 91 | open savings rate kinds | 38 | -11 | 21/24 | 150 | 743 |  |
| 92 | choose ongoing savings | 44 | -43 | 17/20 | 125 | 746 |  |
| 93 | reconcile saved savings matches | 22 | +6 | 35/58 | 69 | 753 |  |
| 94 | narrow saved accounts to an empty search | 4437 | -2327 | 45/62 | 93 | 770 |  |
| 95 | reset empty savings view | 45 | -12 | 22/28 | 77 | 763 | 1 errors |
| 96 | open a priced matching account | 4438 | +4389 | 25/40 | 69 | 771 |  |
| 97 | restore audit profile | 14 | -2 | 13/26 | 65 | 774 |  |
| 98 | clear audit requirements | 35 | -7 | 31/58 | 69 | 771 |  |
| 99 | leave savings profile | 43 | -11116 | 13/20 | 77 | 752 |  |
| 100 | restore home loans rates | 9456 | +9360 | 274/394 | 77 | 612 | 1 errors; boot js-start 1852083, layout-mounted 1852390, hydrated 1852628, splash-hide 1852628, cache-read 1857923, core-ready 1858001, rows-prepared 1858918, search-index-idle 1858918, detail-filters-idle 1858918, leading-requested 1858918, last-pricing 1858918, leading-scoped 1863544, leading-page 1863544, manifest 1863978, resolved 1864166, pricing-ready 1867415, last-rows 1867415, rates-ready 1867573, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 6679, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 72, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 23 |
| 101 | cold start | 4252 | -407 | 31/44 | 300 | 327 | 1 errors; start 1520ms |
| 102 | /browse | 16 | -4 | 17/29 | 105 | 693 | boot js-start 1873546, layout-mounted 1873713, hydrated 1873785, splash-hide 1873785, cache-read 1875602, core-ready 1875616, market-core 1875669, manifest 1876895, resolved 1877003, post-refresh-wait 1878103, rows-prepared 1888052, search-index-idle 1888052, detail-filters-idle 1888052, leading-requested 1888052, last-intent 1888052, pricing-ready 1888357, last-rows 1888357, rates-ready 1888782, pricing-starts 1, filter-runs 1, filter-rows 2163, filter-yields 3, filter-ms 210, sort-runs 1, sort-rows 387, sort-yields 1, sort-ms 41 |
| 103 | /watchlist | 16 | -1 | 13/18 | 69 | 700 |  |
| 104 | /market | 16 | -2197 | 13/17 | 69 | 704 |  |
| 105 | /tools | 7292 | +4523 | 19/29 | 450 | 276 | 1 errors |
| 106 | /trends | 17 | +2 | 22/33 | 77 | 279 |  |
| 107 | /search | 2193 | +2166 | 38/52 | 121 | 689 | boot js-start 1913988, layout-mounted 1914163, hydrated 1914163, splash-hide 1914163, cache-read 1916248, core-ready 1916263, rows-prepared 1916535, search-index-idle 1916535, detail-filters-idle 1916535, last-intent 1916535, manifest 1919557, resolved 1919582, post-refresh-wait 1919863, leading-requested 1947593, pricing-ready 1947879, last-rows 1947879, rates-ready 1948442, pricing-starts 1, filter-runs 1, filter-rows 2163, filter-yields 2, filter-ms 83, sort-runs 1, sort-rows 387, sort-yields 1, sort-ms 44 |
| 108 | /banks | 15 | -4 | 26/33 | 109 | 704 |  |
| 109 | /bank-behaviour | 15 | -1 | 20/32 | 85 | 715 |  |
| 110 | /bank-rates | 18 | -17 | 16/29 | 65 | 732 |  |
| 111 | /categories | 18 | -2 | 30/39 | 113 | 750 |  |
| 112 | /catalogue | 13005 | +12989 | 31/45 | 85 | 662 |  |
| 113 | /compare | 4493 | +2172 | 12/14 | 97 | 725 |  |
| 114 | /matches | 15 | -3 | 28/45 | 85 | 731 |  |
| 115 | /calculator | 6610 | +6423 | 13/25 | 250 | 289 | 1 errors |
| 116 | /projections | 7509 | -525 | 20/27 | 250 | 280 | 1 errors |
| 117 | /profile | 14 | -2 | 10/22 | 69 | 278 |  |
| 118 | /research | 2183 | -88 | 18/31 | 69 | 325 |  |
| 119 | /rba | 15 | +1 | 12/24 | 85 | 338 |  |
| 120 | /rba-response | 16 | +1 | 17/34 | 69 | 338 |  |
| 121 | /settings | 15 | -2 | 15/25 | 69 | 348 |  |
| 122 | /about | 15 | -3 | 12/25 | 65 | 344 |  |
| 123 | /terms | 14 | -4 | 10/23 | 53 | 346 |  |
| 124 | /privacy | 15 | -3 |  |  | 345 |  |
| 125 | /third-party-notices | 14 | -2 | 12/25 | 61 | 349 |  |
| 126 | /node | 22349 | +20074 | 23/34 | 117 | 710 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 15 | -8 | 31/47 | 101 | 706 |  |
| 128 | /calculation-receipt | 19 | 0 | 12/24 | 73 | 711 |  |
| 129 | /rate-receipt | 17 | 0 | 8/10 | 69 | 788 |  |
| 130 | warm resume | 851 | +525 | 4/5 | 97 | 735 |  |
| 131 | cold relaunch | 5024 | +293 | 36/54 | 200 | 343 | 1 errors; start 1241ms |
| 132 | about | 14 | -4 | 10/22 | 61 | 339 |  |
| 133 | audit screen | 43 | +4 | 106/224 | 61 | 342 |  |
| 134 | audit 0 min | 0 | 0 | 23/25 | 53 | 801 |  |
| 135 | audit 1 min | 0 |  | 359/407 | 101 | 979 | 80 errors |
| 136 | audit 3 min | 0 |  | 1159/1369 | 101 | 1228 | 80 errors |
| 137 | audit 5 min | 0 | 0 | 784/945 | 105 | 1384 | 80 errors |
| 138 | audit 6 min | 0 |  | 342/414 | 101 | 1263 | 80 errors |
| 139 | audit 7 min | 0 | 0 | 914/1075 | 109 | 1345 | 80 errors |
| 140 | audit 9 min | 0 | 0 | 809/930 | 113 | 1342 | 80 errors |
| 141 | audit 11 min | 0 |  | 404/478 | 101 | 1423 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 779/902 | 113 | 1411 | 80 errors |
| 143 | audit 14 min | 0 |  | 173/229 | 38 | 1431 |  |
| 144 | audit 15 min | 0 | 0 | 72/92 | 53 | 1462 |  |
| 145 | audit finished | 0 | 0 | 122/200 | 69 | 1432 |  |
| 146 | audit result 1 | 0 | 0 | 87/161 | 69 | 1434 |  |
| 147 | audit result 2 | 0 | 0 | 30/51 | 61 | 1431 |  |
| 148 | audit result 3 | 0 | 0 | 28/56 | 69 | 1429 |  |
| 149 | audit result 4 | 0 | 0 | 28/53 | 65 | 1432 |  |
| 150 | audit result 5 | 0 | 0 | 29/57 | 65 | 1430 |  |
| 151 | audit result 6 | 0 | 0 | 15/27 | 69 | 1433 |  |
| 152 | audit result 7 | 0 | 0 | 13/26 | 73 | 1434 |  |
| 153 | audit result 8 | 0 | 0 | 13/27 | 57 | 1432 |  |
| 154 | audit result 9 | 0 | 0 | 11/27 | 61 | 1432 |  |
| 155 | audit result 10 | 0 | 0 | 15/29 | 53 | 1435 |  |
| 156 | audit result 11 | 0 | 0 | 13/27 | 48 | 1433 |  |
| 157 | audit result 12 | 0 | 0 | 14/27 | 61 | 1433 |  |
| 158 | about for debug log | 22671 | +22654 | 33/60 | 48 | 1754 | no settle |
| 159 | debug log screen | 37959 | +37936 | 113/219 | 61 | 1328 |  |
| 160 | debug log uploaded | 0 | 0 | 1/1 | 16 | 1313 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21959): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8420 for commandId: blur
71 E/unknown:SurfaceMountingManager(24743): java.lang.IllegalStateException: Tried to remove view [386] of parent [520] at index 13, but got view tag 402 - actual index of view: 12
```

## Errors

### 1 open app
```
12-19 14:19:16.099 E/australianrates(16058): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 14:27:22.192 E/australianrates(21959): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 14:29:25.239 E/FrameTracker(21959): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	... 19 more
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at B3.h.doFrame(SourceFile:1)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.os.Looper.loop(Looper.java:294)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 14:29:46.782 E/unknown:MountItemDispatcher(21959): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-19 14:31:07.271 E/australianrates(24743): Not starting debugger since process cannot load the jdwp agent.
12-19 14:31:16.097 E/unknown:SurfaceMountingManager(24743):   <ViewGroup tag=520 class=class com.facebook.react.views.view.i>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=0 tag=580 class=class com.facebook.react.views.view.i>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=1 tag=392 class=class com.facebook.react.views.view.i>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=10 tag=374 class=class com.facebook.react.views.view.i>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=11 tag=382 class=class com.facebook.react.views.text.p>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=12 tag=386 class=class com.facebook.react.views.text.p>
12-19 14:31:16.098 E/unknown:SurfaceMountingManager(24743):      <View idx=13 tag=402 class=class com.facebook.react.views.view.i>
```

### 95 reset empty savings view
```
12-19 14:34:56.518 E/FrameTracker(24743): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 restore home loans rates
```
12-19 14:35:41.765 E/australianrates(28335): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
12-19 14:36:03.892 E/australianrates(28624): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-19 14:36:44.575 E/australianrates(29222): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
12-19 14:38:53.161 E/australianrates(30849): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
12-19 14:39:12.996 E/australianrates(31148): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-19 14:42:29.739 E/australianrates( 2042): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 1 min
```
12-19 14:43:44.615 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10824.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":196.1,"liveStage:revision:verified:ms":65.5,"liveStage:Core asset:downloaded:ms":211.1,"liveStage:Core asset:hash-verified:ms":6.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":275.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":181.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":531.9,"liveStage:Details asset:downloaded:ms":1658.5,"liveStage:Details asset:hash-verified:ms":87.7,"liveStage:Details asset:native-inflated-and…
12-19 14:43:44.617 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:43:44.617 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:43:44.617 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:43:44.617 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:43:44.617 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:43:44.617 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:43:44.617 E/unknown:ReactNative( 2042): _next@1:598254
```

### 136 audit 3 min
```
12-19 14:45:02.937 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":3844.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2652.4,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2652.4,"firstReadyFrameObserved":true,"firstReadyFrameMs":1915.513719000388,"backgroundSettleMs":747.9,"destinationReadinessMs":1915.5,"backgroundTasks":"Product details, Search index availability","backMs":269.3,"firstBackMs":…
12-19 14:45:02.999 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:45:02.999 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:45:02.999 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:45:02.999 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:45:02.999 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:45:02.999 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:45:02.999 E/unknown:ReactNative( 2042): _next@1:598254
```

### 137 audit 5 min
```
12-19 14:47:37.491 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10021.1,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":18,"actionRevisionAfter":19,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":80,"preActionWaitMs":655.1,"preActionQuietWindowReused":false,"preActi…
12-19 14:47:37.492 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:47:37.492 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:47:37.492 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:47:37.492 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:47:37.492 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:47:37.492 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:47:37.492 E/unknown:ReactNative( 2042): _next@1:598254
```

### 138 audit 6 min
```
12-19 14:48:56.853 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1233.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/People%20First%20and%20Heritage%20Bank%7C1e57e54b-8df8-4f03-9f61-20ce1ad5b471%7CTRANS_AND_SAVINGS_ACCOUNTS%7CYouth%20Target%20Bonus%20Account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":tru…
12-19 14:48:56.854 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:48:56.854 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:48:56.854 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:48:56.854 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:48:56.854 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:48:56.854 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:48:56.854 E/unknown:ReactNative( 2042): _next@1:598254
```

### 139 audit 7 min
```
12-19 14:49:47.603 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-19 14:49:47.604 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:49:47.604 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:49:47.604 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:49:47.604 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:49:47.604 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:49:47.604 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:49:47.604 E/unknown:ReactNative( 2042): _next@1:598254
```

### 140 audit 9 min
```
12-19 14:51:40.423 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10020.1,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":406.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":651.5,"firstReadyFrameObserved":false,"readinessMs":8941.9,"backgroundSettleMs":0…
12-19 14:51:40.425 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:51:40.425 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:51:40.425 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:51:40.425 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:51:40.425 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:51:40.425 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:51:40.425 E/unknown:ReactNative( 2042): _next@1:598254
```

### 141 audit 11 min
```
12-19 14:53:20.299 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-repeat.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1978.5,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Riyadh%20Financial%20Services","expectedPath":"/bank/Riyadh%20Financial%20Services","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":24,"actionRevisionAfter":25,"renderRevisionBefore":"Riyadh Financial Services|Expat_Standard_Home_Loan|RESIDENTIAL_MORTGAGES|Expat Standard Home Loan:165:settled:history-deferred","renderRevisionAfter":"Riyadh…
12-19 14:53:20.306 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:53:20.306 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:53:20.306 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:53:20.306 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:53:20.306 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:53:20.306 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:53:20.306 E/unknown:ReactNative( 2042): _next@1:598254
```

### 142 audit 12 min
```
12-19 14:54:25.749 E/ReactNativeJS( 2042): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxuj1uyn-e7eb9c56fa6ddffe","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 14:54:25.751 E/unknown:ReactNative( 2042): ?anon_0_@1:3956718
12-19 14:54:25.751 E/unknown:ReactNative( 2042): ?anon_0_@1:3962523
12-19 14:54:25.751 E/unknown:ReactNative( 2042): SyntheticError@1:166251
12-19 14:54:25.751 E/unknown:ReactNative( 2042): Wrapper@1:166766
12-19 14:54:25.751 E/unknown:ReactNative( 2042): _callSuper@1:151630
12-19 14:54:25.751 E/unknown:ReactNative( 2042): _construct@1:167114
12-19 14:54:25.751 E/unknown:ReactNative( 2042): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 10 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: date only match 59, ambiguous identity 2
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 339, bank response unavailable 3
CDR values within rate type and published term: value present 5157, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 331, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

