# App explorer: 1.0.596 (652)

**Real-use session FAIL vs 1.0.594: 1 broken, 8 friction, 14 slower**

- Broken: Blank screen after "save four savings features"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: Dropped frames 46% to 71% on "open td published catalogue from rates"
- Slower: Dropped frames 59% to 75% on "return to rates after changes"
- Slower: Dropped frames 47% to 69% on "open market"
- Slower: Dropped frames 50% to 67% on "open bank behaviour"
- Slower: "compare responses to cuts" content 2.3 s to 4.4 s
- Slower: Dropped frames 48% to 64% on "inspect savings quote"
- Slower: "dismiss update before saved product" content 0.0 s to 2.1 s
- Slower: Dropped frames 43% to 64% on "leave removed product"
- Slower: Dropped frames 84% to 100% on "open savings rate kinds"
- Slower: Dropped frames 48% to 64% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 0.0 s to 5.4 s
- Slower: Dropped frames 66% to 88% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 42% to 60% on "reset empty savings view"
- Slower: Dropped frames 49% to 67% on "open a priced matching account"

**Initial Rates readiness:** 42.3 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 15.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #129 /node: 17.6 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 167 steps | crashes 0 | step failures 3 | settle timeouts 1 | steps with JS/native errors 21
Baseline 1.0.594
**Audit live: outcome unverified | runner: result upload uncertain | 1211 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15318 | +4161 | 170/282 | 77 | 625 | 1 errors; start 2534ms |
| 2 | open Rates from Market | 13136 | +1214 | 269/448 | 69 | 673 | boot js-start 970237, layout-mounted 970750, cache-read 970931, hydrated 971212, splash-hide 971212, manifest 972328, resolved 972359, core-fetched 977378, core-saved 978150, browse-ready 978182, market-core 978298, details-start 981917, rows-prepared 997530, search-index-idle 997530, detail-filters-idle 997530, leading-requested 997530, last-intent 997530, last-pricing 997891, leading-scoped 1010298, leading-page 1010298, pricing-ready 1011379, last-rows 1011379, rates-ready 1012494, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 13033, filter-runs 2, filter-rows 36323, filter-yields 18, filter-ms 781, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 214 |
| 3 | open product | 45 | -11 | 15/27 | 61 | 699 |  |
| 4 | scroll product | 836 | +55 | 27/57 | 61 | 701 |  |
| 5 | scroll open fees and features | 799 | +96 | 31/58 | 61 | 760 |  |
| 6 | scroll open eligibility and constraints | 750 | -14 | 41/68 | 73 | 770 |  |
| 7 | scroll product sources | 759 | -8 | 27/58 | 69 | 929 |  |
| 8 | scroll past attributes to history | 796 | +31 | 29/59 | 77 | 951 |  |
| 9 | back to rates | 47 | +3 | 53/89 | 73 | 638 |  |
| 10 | scroll rates 1 | 767 | -18 | 35/58 | 69 | 663 |  |
| 11 | scroll rates 2 | 735 | -14 | 21/38 | 69 | 776 |  |
| 12 | scroll rates back | 709 | +8 | 8/15 | 53 | 757 |  |
| 13 | restore rates list after scrolls | 17 | -2 | 23/43 | 61 | 778 |  |
| 14 | open lenders | 38 | -4 | 21/26 | 150 | 760 |  |
| 15 | scroll lenders | 778 | 0 | 21/22 | 117 | 772 |  |
| 16 | back from lenders | 40 | +4 | 6/9 | 300 | 773 |  |
| 17 | switch to savings and see a priced account | 64 | +20 | 27/46 | 65 | 783 |  |
| 18 | open savings published catalogue from rates | 43 | +10 | 18/35 | 89 | 779 |  |
| 19 | back from savings catalogue | 39 | +3 | 19/32 | 97 | 793 |  |
| 20 | switch to term deposits and see a priced offer | 3031 | +163 | 44/72 | 73 | 840 |  |
| 21 | open td published catalogue from rates | 43 | -4604 | 24/34 | 89 | 830 |  |
| 22 | back from td catalogue | 39 | -1 | 19/30 | 97 | 855 |  |
| 23 | switch to home loans | 44 | -2281 | 6/11 | 117 | 878 |  |
| 24 | open filters | 51 | +14 | 24/28 | 150 | 851 |  |
| 25 | close filters | 40 | +7 | 9/10 | 109 | 856 |  |
| 26 | open market from rates changes | 84 | +46 | 35/61 | 61 | 864 |  |
| 27 | return to rates after changes | 51 | +16 | 18/24 | 89 | 837 |  |
| 28 | open market | 53 | +18 | 24/35 | 73 | 835 |  |
| 29 | open bank behaviour | 37 | +2 | 24/36 | 85 | 852 |  |
| 30 | compare responses to cuts | 2283 | +2243 | 9/16 | 53 | 851 |  |
| 31 | return from bank behaviour | 37 | +8 | 18/34 | 81 | 842 |  |
| 32 | open bank response fact sheet | 44 | +6 | 25/55 | 65 | 843 |  |
| 33 | verify and dismiss native bank response share | 14 | +1 | 15/22 | 125 | 843 |  |
| 34 | return from bank response fact sheet | 39 | +2 | 11/24 | 65 | 843 |  |
| 35 | open rba | 50 | -4997 | 15/28 | 53 | 857 |  |
| 36 | scroll rba | 787 | +59 | 29/62 | 69 | 850 |  |
| 37 | back from rba | 46 | -25 | 10/20 | 65 | 853 |  |
| 38 | collapse market movers before sharing | 54 | +19 | 10/15 | 46 | 849 |  |
| 39 | open customer benefit ranks | 35 | -3 | 28/60 | 69 | 852 |  |
| 40 | collapse customer benefit before sharing | 37 | +2 | 5/14 | 61 | 849 |  |
| 41 | verify and dismiss native Market changes share | 13 | 0 | 8/14 | 150 | 852 |  |
| 42 | scroll market | 791 | +44 | 28/54 | 73 | 850 |  |
| 43 | open saved | 54 | +17 | 13/25 | 97 | 853 |  |
| 44 | open saved bonus planner | 42 | 0 | 10/15 | 57 | 852 |  |
| 45 | inspect savings switch costs | 53 | +18 | 8/13 | 53 | 853 |  |
| 46 | collapse savings switch costs | 44 | -3 | 8/13 | 61 | 853 |  |
| 47 | return to rates | 40 | +2 | 16/19 | 77 | 870 |  |
| 48 | verify Income Plus rate history | 15 | -31 | 18/26 | 77 | 881 |  |
| 49 | start category switch | 19 | -30 | 31/53 | 69 | 885 |  |
| 50 | open term deposits | 47 | -5623 | 8/12 | 81 | 860 |  |
| 51 | verify term deposit rates | 764 | +17 | 27/53 | 65 | 841 |  |
| 52 | inspect term deposit quote | 45 | +2 | 17/29 | 81 | 855 |  |
| 53 | return from term deposit quote | 45 | +8 | 12/23 | 65 | 859 |  |
| 54 | restore home loans | 43 | -1 | 14/25 | 65 | 907 |  |
| 55 | start search from rates | 20 | +4 | 17/30 | 65 | 894 |  |
| 56 | open savings search | 46 | -3537 | 9/12 | 61 | 841 |  |
| 57 | inspect savings quote | 39 | -30 | 18/28 | 89 | 838 |  |
| 58 | return from savings quote | 41 | -4328 | 11/24 | 65 | 840 |  |
| 59 | search Macquarie | 75 | -88 | 65/79 | 150 | 856 |  |
| 60 | verify Macquarie result | 35 | +21 | 11/17 | 22 | 838 |  |
| 61 | clear query and restore results | 42 | +3 | 34/52 | 65 | 852 |  |
| 62 | return from savings search | 44 | -2749 | 12/22 | 46 | 873 |  |
| 63 | start filter rollback | 18 | +5 | 18/30 | 53 | 890 | 29 errors |
| 64 | open mortgage filter draft | 41 | -3408 | 23/28 | 150 | 830 |  |
| 65 | select fixed in draft | 47 | +11 | 13/13 | 85 | 836 |  |
| 66 | discard unsaved filter draft | 42 | +1 | 7/9 | 109 | 849 |  |
| 67 | verify fixed was not applied | 48 | +7 | 24/27 | 150 | 823 |  |
| 68 | close verified filter draft | 37 | +3 | 7/10 | 117 | 826 |  |
| 69 | start save from rates | 14 | -3 | 2/3 | 16 | 857 |  |
| 70 | open unsaved rate | 52 | +16 | 15/27 | 73 | 858 |  |
| 71 | save a rate | 40 | -8 | 22/28 | 200 | 853 |  |
| 72 | keep alerts off | 40 | +6 | 6/6 | 117 | 851 |  |
| 73 | leave saved product | 36 | -1 | 14/23 | 69 | 833 |  |
| 74 | restart with a saved rate | 6600 | -2783 | 112/189 | 69 | 331 | 1 errors; start 3093ms |
| 75 | verify saved rate after restart | 53 | +19 | 25/46 | 89 | 319 |  |
| 76 | dismiss update before saved product | 43 | +31 | 3/3 | 73 | 319 |  |
| 77 | open product from saved rates | 46 | +13 | 15/27 | 81 | 650 |  |
| 78 | remove saved rate | 37 | +3 | 6/15 | 65 | 652 |  |
| 79 | leave removed product | 37 | -3 | 16/25 | 61 | 653 |  |
| 80 | follow browse rates recovery | 12725 | +317 | 272/430 | 69 | 685 | boot js-start 1653344, layout-mounted 1653896, hydrated 1654793, splash-hide 1654793, cache-read 1658173, core-ready 1658345, market-core 1658651, manifest 1659945, resolved 1659959, post-refresh-wait 1661010, rows-prepared 1708342, search-index-idle 1708342, detail-filters-idle 1708342, leading-requested 1708342, last-intent 1708342, last-pricing 1709414, leading-scoped 1720633, leading-page 1720633, pricing-ready 1721746, last-rows 1721746, rates-ready 1722841, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11668, filter-runs 2, filter-rows 36323, filter-yields 20, filter-ms 749, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 215 |
| 81 | start compare from rates | 21 | -3086 | 14/26 | 61 | 697 |  |
| 82 | enter selection mode | 44 | +5 | 11/17 | 65 | 703 |  |
| 83 | select first comparison rate | 42 | 0 | 11/18 | 48 | 708 |  |
| 84 | select second comparison rate | 43 | +11 | 9/16 | 57 | 753 |  |
| 85 | open two-rate comparison | 204 | +164 | 51/84 | 85 | 722 |  |
| 86 | return from two-rate comparison | 4541 | +100 | 37/61 | 77 | 825 |  |
| 87 | open savings profile | 14 | +1 | 13/25 | 65 | 588 |  |
| 88 | open savings features | 35 | +1 | 20/24 | 200 | 592 |  |
| 89 | require Card access | 39 | 0 | 12/16 | 65 | 603 |  |
| 90 | require PayID | 6633 | -2172 | 12/15 | 85 | 609 |  |
| 91 | require Unlimited transactions | 6681 | -2206 | 12/16 | 77 | 673 |  |
| 92 | require Bill payment | 6820 | -1892 | 11/15 | 77 | 726 |  |
| 93 | save four savings features | 6688 | -1950 | 9/14 | 125 | 726 |  |
| 94 | open savings rate kinds | 34 | -16 | 23/23 | 150 | 726 |  |
| 95 | choose ongoing savings | 52 | +15 | 13/16 | 101 | 730 |  |
| 96 | reconcile saved savings matches | 2237 | +2220 | 29/45 | 65 | 762 |  |
| 97 | narrow saved accounts to an empty search | 27 | -45 | 86/98 | 133 | 734 |  |
| 98 | reset empty savings view | 40 | +3 | 15/25 | 61 | 730 |  |
| 99 | open a priced matching account | 37 | +3 | 22/33 | 69 | 739 | 1 errors |
| 100 | restore audit profile | 13 | 0 | 12/25 | 69 | 737 |  |
| 101 | clear audit requirements | 38 | -4 | 27/63 | 69 | 740 |  |
| 102 | leave savings profile | 6656 | -2018 | 13/26 | 65 | 755 |  |
| 103 | restore home loans rates | 84 | +25 | 84/131 | 77 | 781 |  |
| 104 | cold start | 5099 | +3536 | 34/54 | 150 | 329 | 1 errors; start 1131ms |
| 105 | /browse | 18 | +2 | 16/23 | 81 | 678 | boot js-start 1940747, layout-mounted 1940900, hydrated 1940988, splash-hide 1940988, cache-read 1942773, core-ready 1942786, market-core 1942835, manifest 1943999, resolved 1944034, post-refresh-wait 1944636, rows-prepared 1954675, search-index-idle 1954675, detail-filters-idle 1954675, leading-requested 1954675, last-intent 1954675, last-pricing 1954929, leading-scoped 1955598, leading-page 1955598, pricing-ready 1955958, last-rows 1955958, rates-ready 1956159, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 777, filter-runs 2, filter-rows 36323, filter-yields 19, filter-ms 104, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 36 |
| 106 | /watchlist | 25 | +11 | 13/18 | 61 | 694 |  |
| 107 | /market | 14 | -1 | 9/17 | 69 | 686 |  |
| 108 | /tools | 2783 | +2767 | 20/29 | 300 | 226 | 1 errors |
| 109 | /trends | 14 | +1 | 19/34 | 81 | 245 |  |
| 110 | /search | 19 | +5 | 33/44 | 113 | 610 | boot js-start 1981219, layout-mounted 1981391, hydrated 1981392, splash-hide 1981392, cache-read 1983347, core-ready 1983360, rows-prepared 1983618, search-index-idle 1983618, detail-filters-idle 1983618, last-intent 1983618, manifest 1986636, resolved 1986674, post-refresh-wait 1987114, leading-requested 2007029, last-pricing 2007179, leading-scoped 2008349, leading-page 2008349, pricing-ready 2008813, last-rows 2008813, rates-ready 2009442, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1369, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12184, filter-yields 4, filter-ms 500, sort-runs 1, sort-rows 1997, sort-yields 2, sort-ms 55 |
| 111 | /banks | 14 | -3 | 29/39 | 117 | 654 |  |
| 112 | /bank-behaviour | 19 | +5 | 21/35 | 85 | 666 |  |
| 113 | /bank-rates | 17 | +3 | 20/31 | 61 | 696 |  |
| 114 | /categories | 28 | +10 | 33/48 | 89 | 706 |  |
| 115 | /catalogue | 8811 | +8798 | 37/59 | 89 | 641 |  |
| 116 | /compare | 4419 | +4403 | 15/19 | 93 | 728 |  |
| 117 | /matches | 14 | 0 | 29/43 | 85 | 761 |  |
| 118 | /calculator | 2447 | +2433 | 18/26 | 250 | 212 | 1 errors |
| 119 | /projections | 6818 | +6803 | 18/29 | 300 | 267 | 2 errors |
| 120 | /profile | 13 | -1 | 12/23 | 61 | 245 |  |
| 121 | /research | 17 | +2 | 17/33 | 57 | 307 |  |
| 122 | /rba | 14 | -1 | 12/24 | 97 | 318 |  |
| 123 | /rba-response | 13 | -2 | 18/33 | 73 | 313 |  |
| 124 | /settings | 13 | 0 | 16/33 | 57 | 320 |  |
| 125 | /about | 13 | -1 | 13/26 | 57 | 325 |  |
| 126 | /terms | 13 | +1 | 13/25 | 53 | 325 |  |
| 127 | /privacy | 14 | +1 |  |  | 335 |  |
| 128 | /third-party-notices | 13 | 0 | 12/25 | 65 | 328 |  |
| 129 | /node | 22384 | +22370 | 21/34 | 150 | 658 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 25 | +13 | 34/57 | 81 | 676 |  |
| 131 | /calculation-receipt | 13 | 0 | 12/26 | 61 | 664 |  |
| 132 | /rate-receipt | 15 | +3 | 7/10 | 65 | 647 |  |
| 133 | warm resume | 793 | -214 | 4/4 | 150 | 631 |  |
| 134 | cold relaunch | 4215 | +2738 | 31/53 | 150 | 315 | 1 errors; start 1223ms |
| 135 | about | 13 | -1 | 9/24 | 61 | 312 |  |
| 136 | audit screen | 33 | -4 | 91/229 | 48 | 313 |  |
| 137 | audit 0 min | 0 | 0 | 20/23 | 77 | 743 |  |
| 138 | audit 2 min | 0 |  | 1247/1515 | 97 | 1031 | 80 errors |
| 139 | audit 4 min | 0 |  | 240/257 | 89 | 1014 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 713/836 | 101 | 1092 | 80 errors |
| 141 | audit 7 min | 0 | 0 | 640/783 | 93 | 1150 | 80 errors |
| 142 | audit 9 min | 0 |  | 756/892 | 101 | 1193 | 80 errors |
| 143 | audit 10 min | 0 | 0 | 216/238 | 97 | 1152 | 80 errors |
| 144 | audit 11 min | 0 | 0 | 178/187 | 81 | 1162 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 662/771 | 101 | 1199 | 80 errors |
| 146 | audit 13 min | 0 |  | 266/329 | 93 | 1264 | 80 errors |
| 147 | audit 14 min | 0 | 0 | 334/410 | 93 | 1262 | 57 errors |
| 148 | audit 16 min | 0 | 0 | 639/783 | 101 | 1263 | 80 errors |
| 149 | audit 17 min | 0 | 0 | 311/412 | 81 | 1313 | 80 errors |
| 150 | audit 18 min | 0 |  | 44/58 | 61 | 1331 |  |
| 151 | audit 19 min | 0 | 0 | 26/39 | 73 | 1401 |  |
| 152 | audit finished | 0 | 0 | 77/181 | 61 | 1398 | no uploaded log URL (result upload uncertain) |
| 153 | audit result 1 | 0 | 0 | 82/180 | 61 | 1394 |  |
| 154 | audit result 2 | 0 | 0 | 11/27 | 61 | 1388 |  |
| 155 | audit result 3 | 0 | 0 | 27/57 | 61 | 1391 |  |
| 156 | audit result 4 | 0 | 0 | 24/61 | 61 | 1392 |  |
| 157 | audit result 5 | 0 | 0 | 27/59 | 61 | 1390 |  |
| 158 | audit result 6 | 0 | 0 | 27/58 | 61 | 1393 |  |
| 159 | audit result 7 | 0 | 0 | 12/28 | 53 | 1392 |  |
| 160 | audit result 8 | 0 | 0 | 12/29 | 53 | 1393 |  |
| 161 | audit result 9 | 0 | 0 | 10/27 | 48 | 1395 |  |
| 162 | audit result 10 | 0 | 0 | 11/28 | 48 | 1393 |  |
| 163 | audit result 11 | 0 | 0 | 12/24 | 40 | 1393 |  |
| 164 | audit result 12 | 0 | 0 | 12/28 | 57 | 1397 |  |
| 165 | about for debug log | 14 | -3 | 25/52 | 61 | 1421 |  |
| 166 | debug log screen | 17 | +1 | 91/232 | 48 | 1425 |  |
| 167 | debug log uploaded | 0 | 0 | 19/27 | 101 | 1491 | debug log upload URL not shown |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(16593): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 40626 for commandId: blur
```

## Errors

### 1 open app
```
12-25 10:31:26.734 E/australianrates(16593): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	... 19 more
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at B3.h.doFrame(SourceFile:1)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.os.Looper.loop(Looper.java:294)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 10:41:34.159 E/unknown:MountItemDispatcher(16593): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-25 10:42:49.539 E/australianrates(25200): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-25 10:46:47.994 E/FrameTracker(25200): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 cold start
```
12-25 10:47:37.770 E/australianrates(28930): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-25 10:48:18.229 E/australianrates(29545): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-25 10:50:19.094 E/australianrates(31064): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-25 10:50:36.394 E/australianrates(31346): Not starting debugger since process cannot load the jdwp agent.
12-25 10:50:37.422 E/unknown:StateWrapperImpl(31346): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-25 10:53:53.085 E/australianrates( 2261): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-25 10:55:06.722 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9751.7,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":210.5,"liveStage:revision:verified:ms":50.4,"liveStage:Core asset:downloaded:ms":180.9,"liveStage:Core asset:hash-verified:ms":18.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":388.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":170.7,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":581.6,"liveStage:Details asset:downloaded:ms":1315.3,"liveStage:Details asset:hash-verified:ms":36.8,"liveStage:Details asset:native-inflated-and-t…
12-25 10:55:06.724 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 10:55:06.724 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 10:55:06.724 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 10:55:06.724 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 10:55:06.724 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 10:55:06.724 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 10:55:06.724 E/unknown:ReactNative( 2261): _next@1:598318
```

### 139 audit 4 min
```
12-25 10:57:41.485 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-first-pass.route.rates.search.open","label":"route.rates: search.open (first-pass)","kind":"journey","status":"fail","durationMs":10022.7,"metrics":{"journeyId":"route.rates.search.open","journeyLabel":"route.rates: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":130.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":707.5,"firstReadyFrameObserved":false,"readinessMs":9179.7,"backgroundSettleMs":0,"backgroundUnsettled":true,"stepLimitExceeded":true,"stepLimit…
12-25 10:57:41.487 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 10:57:41.487 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 10:57:41.487 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 10:57:41.487 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 10:57:41.487 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 10:57:41.487 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 10:57:41.487 E/unknown:ReactNative( 2261): _next@1:598318
```

### 140 audit 5 min
```
12-25 10:59:03.806 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10025.7,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":654.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
12-25 10:59:03.807 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 10:59:03.807 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 10:59:03.807 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 10:59:03.807 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 10:59:03.807 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 10:59:03.807 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 10:59:03.807 E/unknown:ReactNative( 2261): _next@1:598318
```

### 141 audit 7 min
```
12-25 11:00:52.881 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1944.5,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/MyState%20Bank%7Cb83165c5-e1bc-4c08-9de0-4443be5ca14d%7CRESIDENTIAL_MORTGAGES%7CSpecial%20Residential%20Variable%20Loan","expectedPath":"/product/MyState%20Bank%7Cb83165c5-e1bc-4c08-9de0-4443be5ca14d%7CRESIDENTIAL_MORTGAGES%7CSpecial%20Residential%20Variable%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":805.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedAct…
12-25 11:00:52.884 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:00:52.884 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:00:52.884 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:00:52.884 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:00:52.884 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:00:52.884 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:00:52.884 E/unknown:ReactNative( 2261): _next@1:598318
```

### 142 audit 9 min
```
12-25 11:02:19.624 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":11693.3,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":189.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":266.3,"forwardWorkMs":266.3,"navigationCommitMs":0,"firstReadyFrameMs":266.3,"firstReadyFrameObserved":true,"readinessMs":266.3,"backgroundSettleMs":11236.…
12-25 11:02:19.625 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:02:19.625 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:02:19.625 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:02:19.625 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:02:19.625 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:02:19.625 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:02:19.625 E/unknown:ReactNative( 2261): _next@1:598318
```

### 143 audit 10 min
```
12-25 11:04:14.580 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-first-pass.redirect.tab-trends.redirect.tab-trends.verify","label":"redirect.tab-trends: redirect.tab-trends.verify (first-pass)","kind":"journey","status":"fail","durationMs":1413.7,"metrics":{"journeyId":"redirect.tab-trends.redirect.tab-trends.verify","journeyLabel":"redirect.tab-trends: redirect.tab-trends.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tab-trends","semanticActionId":"redirect.tab-trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":188.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":563.6,"forwardWorkMs":563.6,"na…
12-25 11:04:14.581 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:04:14.581 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:04:14.581 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:04:14.581 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:04:14.581 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:04:14.581 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:04:14.581 E/unknown:ReactNative( 2261): _next@1:598318
```

### 144 audit 11 min
```
12-25 11:05:11.887 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10021.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":660.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-25 11:05:11.888 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:05:11.888 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:05:11.888 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:05:11.888 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:05:11.888 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:05:11.888 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:05:11.888 E/unknown:ReactNative( 2261): _next@1:598318
```

### 145 audit 12 min
```
12-25 11:06:15.621 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (repeat)","kind":"journey","status":"fail","durationMs":11062.6,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":28,"actionRevisionAfter":29,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-11","actionMs":0.1,"preActionWaitMs":656.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAct…
12-25 11:06:15.622 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:06:15.622 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:06:15.622 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:06:15.622 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:06:15.622 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:06:15.622 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:06:15.622 E/unknown:ReactNative( 2261): _next@1:598318
```

### 146 audit 13 min
```
12-25 11:07:56.921 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1862.3,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/MyState%20Bank","expectedPath":"/bank/MyState%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"MyState Bank|b83165c5-e1bc-4c08-9de0-4443be5ca14d|RESIDENTIAL_MORTGAGES|Special Residential Variable Loan:5:settled:history-deferred","renderRevisionAfter":"MyState Bank|b83165c5-e1bc-4c0…
12-25 11:07:56.924 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:07:56.924 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:07:56.924 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:07:56.924 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:07:56.924 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:07:56.924 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:07:56.924 E/unknown:ReactNative( 2261): _next@1:598318
```

### 147 audit 14 min
```
12-25 11:08:29.563 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1233.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/MyState%20Bank%7Cb83165c5-e1bc-4c08-9de0-4443be5ca14d%7CRESIDENTIAL_MORTGAGES%7CSpecial%20Residential%20Variable%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actio…
12-25 11:08:29.565 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:08:29.565 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:08:29.565 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:08:29.565 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:08:29.565 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:08:29.565 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:08:29.565 E/unknown:ReactNative( 2261): _next@1:598318
```

### 148 audit 16 min
```
12-25 11:09:26.163 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1366.8,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/MyState%20Bank%7Cb83165c5-e1bc-4c08-9de0-4443be5ca14d%7CRESIDENTIAL_MORTGAGES%7CSpecial%20Residential%20Variable%20Loan","expectedPath":"/product/MyState%20Bank%7Cb83165c5-e1bc-4c08-9de0-4443be5ca14d%7CRESIDENTIAL_MORTGAGES%7CSpecial%20Residential%20Variable%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderR…
12-25 11:09:26.164 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:09:26.164 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:09:26.164 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:09:26.164 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:09:26.164 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:09:26.164 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:09:26.164 E/unknown:ReactNative( 2261): _next@1:598318
```

### 149 audit 17 min
```
12-25 11:11:15.680 E/ReactNativeJS( 2261): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2viz6a-2e00c437f66221c4","check":{"id":"deep-repeat.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (repeat)","kind":"journey","status":"fail","durationMs":1385.4,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":123,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":602.1,"forwardWorkMs":602.1,"navigationCommitMs":0,"firstReadyFrameMs":602.1,"firstRe…
12-25 11:11:15.681 E/unknown:ReactNative( 2261): ?anon_0_@1:3964316
12-25 11:11:15.681 E/unknown:ReactNative( 2261): ?anon_0_@1:3970121
12-25 11:11:15.681 E/unknown:ReactNative( 2261): SyntheticError@1:166315
12-25 11:11:15.681 E/unknown:ReactNative( 2261): Wrapper@1:166830
12-25 11:11:15.681 E/unknown:ReactNative( 2261): _callSuper@1:151694
12-25 11:11:15.681 E/unknown:ReactNative( 2261): _construct@1:167178
12-25 11:11:15.681 E/unknown:ReactNative( 2261): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 127 | 8 / 1670 |
| Savings | 4 / 88 | 4 / 630 |
| TD | 6 / 74 | 6 / 568 |

Visible tier observations: matched 44
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 292, bank response unavailable 19
CDR values within rate type and published term: value present 3910, retail scope differs 9, retail scope unverified 15, source payment conflict 11, retail payment corroborated 24, source payment unverified 663, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

