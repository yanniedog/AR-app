# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 10 friction, 7 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.1 s loading capture window · loading samples at least 13.1 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 57% to 74% on "scroll rates 1"
- Slower: "return from bank behaviour" content 2.3 s to 4.5 s
- Slower: Dropped frames 57% to 80% on "return from term deposit quote"
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 12.0 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.6 s

**Initial Rates readiness:** 31.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #127 /node: 17.3 s loading capture window · loading samples at least 15.3 s apart · 20.2 s without confirming that loading cleared
- #111 /bank-rates: 19.6 s loading capture window · loading samples at least 17.5 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 167 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 24
Baseline 1.0.604
**Audit live: outcome failed | 1269 s | audit log 829470 bytes (audit-log.txt) https://paste.c-net.org/b2a68ff8-247c-cea6-cd32-521ba2e83eaf | debug log 5608415 bytes read from host https://paste.c-net.org/d60845da-df45-4bec-5f1c-23db3a55b8bc**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12204 | +669 | 177/258 | 85 | 568 | 1 errors; start 2176ms |
| 2 | open Rates from Market | 5978 | +2707 | 104/138 | 81 | 618 |  |
| 3 | open product | 40 | +5 | 16/26 | 85 | 636 | boot js-start 1035136, layout-mounted 1035671, cache-read 1035880, hydrated 1036154, splash-hide 1036154, manifest 1037327, resolved 1037455, core-fetched 1042536, core-saved 1043575, browse-ready 1043659, market-core 1043877, details-start 1047599, rows-prepared 1058229, search-index-idle 1058229, detail-filters-idle 1058229, leading-requested 1058229, last-intent 1058229, last-pricing 1058404, leading-scoped 1062683, leading-page 1062683, pricing-ready 1065371, last-rows 1065371, rates-ready 1066838, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6529, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1012, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 309 |
| 4 | scroll product | 744 | +13 | 28/51 | 69 | 638 |  |
| 5 | scroll open fees and features | 793 | +68 | 26/51 | 65 | 678 |  |
| 6 | scroll open eligibility and constraints | 740 | -10 | 51/85 | 73 | 705 |  |
| 7 | scroll product sources | 8666 | +7916 | 30/53 | 69 | 574 |  |
| 8 | scroll past attributes to history | 775 | -2451 | 33/54 | 65 | 576 |  |
| 9 | back to rates | 39 | -2317 | 45/65 | 73 | 578 |  |
| 10 | scroll rates 1 | 750 | -52 | 39/53 | 81 | 616 |  |
| 11 | scroll rates 2 | 770 | +45 | 14/22 | 61 | 681 |  |
| 12 | scroll rates back | 696 | -8 |  |  | 697 |  |
| 13 | restore rates list after scrolls | 15 | 0 | 28/42 | 65 | 720 |  |
| 14 | open lenders | 3202 | +3164 | 18/21 | 200 | 691 |  |
| 15 | scroll lenders | 965 | +215 | 23/24 | 117 | 704 |  |
| 16 | back from lenders | 47 | +8 | 6/8 | 150 | 692 |  |
| 17 | switch to savings and see a priced account | 51 | +12 | 29/43 | 77 | 703 |  |
| 18 | open savings published catalogue from rates | 38 | +4 | 23/37 | 97 | 697 |  |
| 19 | back from savings catalogue | 40 | -1 | 20/27 | 150 | 717 |  |
| 20 | switch to term deposits and see a priced offer | 39 | +2 | 49/72 | 81 | 758 |  |
| 21 | open td published catalogue from rates | 40 | +3 | 24/37 | 77 | 749 |  |
| 22 | back from td catalogue | 35 | +1 | 22/31 | 89 | 775 |  |
| 23 | switch to home loans | 35 | +1 | 7/11 | 117 | 813 |  |
| 24 | open filters | 59 | +22 | 22/26 | 150 | 816 |  |
| 25 | close filters | 37 | +4 | 7/8 | 129 | 788 |  |
| 26 | open market from rates changes | 37 | -3 | 27/39 | 77 | 792 |  |
| 27 | return to rates after changes | 37 | +4 | 18/24 | 85 | 805 |  |
| 28 | open market | 35 | -7 | 22/31 | 77 | 770 |  |
| 29 | open bank behaviour | 38 | +6 | 19/33 | 97 | 768 |  |
| 30 | compare responses to other RBA direction | 782 |  | 24/34 | 77 | 772 |  |
| 31 | return from bank behaviour | 2201 | +2164 | 21/31 | 77 | 780 |  |
| 32 | open bank response fact sheet | 42 | +7 | 28/53 | 73 | 778 |  |
| 33 | verify and dismiss native bank response share | 14 | +1 | 10/21 | 85 | 771 |  |
| 34 | return from bank response fact sheet | 50 | +14 | 14/24 | 61 | 773 |  |
| 35 | open rba | 2488 | -230 | 47/63 | 65 | 786 |  |
| 36 | scroll rba | 764 | -21 | 31/57 | 69 | 781 |  |
| 37 | back from rba | 45 | +2 | 12/18 | 97 | 783 |  |
| 38 | collapse market movers before sharing | 40 | +7 | 8/16 | 57 | 779 |  |
| 39 | open customer benefit ranks | 39 | +9 | 8/13 | 69 | 781 |  |
| 40 | collapse customer benefit before sharing | 41 | +8 | 9/13 | 73 | 780 |  |
| 41 | verify and dismiss native Market changes share | 16 | +3 | 31/58 | 73 | 782 |  |
| 42 | scroll market | 803 | +99 | 27/41 | 81 | 781 |  |
| 43 | open saved | 37 | +3 | 19/29 | 81 | 783 |  |
| 44 | open saved bonus planner | 36 | +3 | 8/14 | 53 | 782 |  |
| 45 | inspect savings switch costs | 41 | +4 | 9/12 | 61 | 783 |  |
| 46 | collapse savings switch costs | 41 | +10 | 6/13 | 65 | 783 |  |
| 47 | return to rates | 33 | +1 | 17/29 | 85 | 800 |  |
| 48 | verify Income Plus rate history | 64 | -2889 | 21/32 | 200 | 422 | 1 errors |
| 49 | start category switch | 71 | +49 | 101/148 | 81 | 423 | boot js-start 1523343, layout-mounted 1523781, hydrated 1525030, splash-hide 1525030, cache-read 1526674, core-ready 1526692, manifest 1530404, resolved 1530424, rows-prepared 1535439, search-index-idle 1535439, detail-filters-idle 1535439, leading-requested 1535439, last-intent 1535439, last-pricing 1536429, leading-scoped 1539849, leading-page 1539849, pricing-ready 1540901, last-rows 1540901, rates-ready 1541581, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3513, filter-runs 2, filter-rows 34851, filter-yields 4, filter-ms 310, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 231 |
| 50 | open term deposits | 6128 | -137 | 143/226 | 73 | 472 |  |
| 51 | verify term deposit rates | 801 | +64 | 19/30 | 77 | 469 |  |
| 52 | inspect term deposit quote | 39 | 0 | 16/32 | 73 | 481 |  |
| 53 | return from term deposit quote | 38 | +2 | 16/20 | 77 | 486 |  |
| 54 | restore home loans | 35 | +3 | 20/28 | 73 | 532 |  |
| 55 | start search from rates | 16 | +3 | 16/29 | 65 | 556 |  |
| 56 | open savings search | 3148 | +205 | 67/103 | 77 | 607 |  |
| 57 | inspect savings quote | 45 | +9 | 23/37 | 69 | 624 |  |
| 58 | return from savings quote | 8868 | +8832 | 25/49 | 85 | 488 |  |
| 59 | search Macquarie | 73 | -8841 | 60/75 | 150 | 499 |  |
| 60 | verify Macquarie result | 14 | 0 | 13/15 | 16 | 488 | 1 errors |
| 61 | clear query and restore results | 51 | +2 | 25/37 | 81 | 503 |  |
| 62 | return from savings search | 2876 | -124 | 68/101 | 69 | 578 |  |
| 63 | start filter rollback | 15 | 0 | 14/19 | 65 | 645 | 29 errors |
| 64 | open mortgage filter draft | 22383 | +78 | 17/19 | 300 | 616 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 3359 |  | 5/7 | 40 | 630 |  |
| 66 | select fixed in draft | 37 |  | 10/12 | 89 | 637 |  |
| 67 | discard unsaved filter draft | 40 |  | 7/9 | 150 | 646 |  |
| 68 | verify fixed was not applied | 43 |  | 19/23 | 150 | 652 |  |
| 69 | close verified filter draft | 35 |  | 7/8 | 121 | 626 |  |
| 70 | start save from rates | 19 | +2 | 1/1 | 17 | 634 |  |
| 71 | open unsaved rate | 53 | -5 | 16/28 | 81 | 649 |  |
| 72 | save a rate | 43 | +8 | 23/26 | 150 | 640 |  |
| 73 | keep alerts off | 35 | +5 | 3/5 | 133 | 640 |  |
| 74 | leave saved product | 40 | +8 | 14/20 | 89 | 655 |  |
| 75 | restart with a saved rate | 10012 | +657 | 120/193 | 81 | 316 | 1 errors; start 2767ms |
| 76 | verify saved rate after restart | 112 | +77 | 33/51 | 89 | 317 |  |
| 77 | dismiss update before saved product | 13 | +1 |  |  | 316 |  |
| 78 | open product from saved rates | 39 | +8 | 15/27 | 77 | 600 |  |
| 79 | remove saved rate | 38 | +5 | 8/17 | 46 | 603 |  |
| 80 | leave removed product | 40 | +7 | 13/22 | 69 | 603 |  |
| 81 | follow browse rates recovery | 6821 | +2030 | 121/193 | 73 | 632 |  |
| 82 | start compare from rates | 15 | +3 | 16/27 | 109 | 646 | boot js-start 1776480, layout-mounted 1777330, hydrated 1777500, splash-hide 1777500, cache-read 1782080, core-ready 1782165, market-core 1782350, manifest 1783877, resolved 1783897, post-refresh-wait 1784931, rows-prepared 1842048, search-index-idle 1842048, detail-filters-idle 1842048, leading-requested 1842048, last-intent 1842048, last-pricing 1843067, leading-scoped 1847568, leading-page 1847568, pricing-ready 1850143, last-rows 1850143, rates-ready 1851599, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6225, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1050, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 267 |
| 83 | enter selection mode | 36 | 0 | 10/16 | 48 | 651 |  |
| 84 | select first comparison rate | 37 | +4 | 12/17 | 48 | 655 |  |
| 85 | select second comparison rate | 39 | +8 | 8/15 | 46 | 661 |  |
| 86 | open two-rate comparison | 38 | -2 | 21/32 | 105 | 676 |  |
| 87 | return from two-rate comparison | 32 | -4 | 22/30 | 89 | 608 |  |
| 88 | open savings profile | 12 | -4 | 12/25 | 69 | 717 |  |
| 89 | open savings features | 32 | -6516 | 19/25 | 125 | 707 |  |
| 90 | require Card access | 40 | +9 | 13/16 | 89 | 713 |  |
| 91 | require PayID | 6485 | -78 | 11/15 | 65 | 547 |  |
| 92 | require Unlimited transactions | 6560 | -24 | 12/16 | 93 | 624 |  |
| 93 | require Bill payment | 6523 | +63 | 13/16 | 89 | 673 |  |
| 94 | save four savings features | 6578 | +63 | 11/14 | 105 | 673 |  |
| 95 | open savings rate kinds | 35 | +3 | 21/26 | 150 | 666 |  |
| 96 | choose ongoing savings | 49 | +10 | 18/22 | 85 | 660 |  |
| 97 | reconcile saved savings matches | 22302 | +22280 | 36/59 | 77 | 657 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 12 | 0 | 10/24 | 57 | 652 |  |
| 99 | clear audit requirements | 36 | +6 | 27/63 | 61 | 653 |  |
| 100 | leave savings profile | 8696 | +8662 | 35/53 | 73 | 685 |  |
| 101 | restore home loans rates | 14 | -7784 | 47/74 | 73 | 694 |  |
| 102 | cold start | 4269 | -13799 | 32/47 | 200 | 314 | 1 errors; start 1309ms |
| 103 | /browse | 21 | +8 | 15/26 | 101 | 497 | boot js-start 2073605, layout-mounted 2073781, hydrated 2073782, splash-hide 2073782, cache-read 2075652, core-ready 2075664, market-core 2075707, manifest 2077103, resolved 2077120, post-refresh-wait 2077830, rows-prepared 2087977, search-index-idle 2087977, detail-filters-idle 2087977, leading-requested 2087977, last-intent 2087977, last-pricing 2088237, leading-scoped 2088833, leading-page 2088833, pricing-ready 2089330, last-rows 2089330, rates-ready 2089530, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 745, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 105, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 37 |
| 104 | /watchlist | 16 | 0 | 13/18 | 73 | 492 |  |
| 105 | /market | 18 | +5 | 12/19 | 73 | 495 |  |
| 106 | /tools | 199 | +186 | 17/27 | 300 | 267 | 1 errors |
| 107 | /trends | 13 | -2 | 17/30 | 121 | 227 |  |
| 108 | /search | 17 | +1 | 35/44 | 150 | 522 | boot js-start 2114171, layout-mounted 2114310, hydrated 2114444, splash-hide 2114444, cache-read 2116082, core-ready 2116094, rows-prepared 2116299, search-index-idle 2116299, detail-filters-idle 2116299, last-intent 2116299, manifest 2119400, resolved 2119425, post-refresh-wait 2119797, leading-requested 2139359, last-pricing 2139495, leading-scoped 2140459, leading-page 2140459, pricing-ready 2140978, last-rows 2140978, rates-ready 2141114, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1108, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 64, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 21 |
| 109 | /banks | 14 | +2 | 26/36 | 113 | 545 |  |
| 110 | /bank-behaviour | 13 | -1 | 21/27 | 125 | 543 |  |
| 111 | /bank-rates | 21747 | +21735 | 15/27 | 61 | 554 | no settle |
| 112 | /categories | 13 | -3 | 34/45 | 105 | 597 |  |
| 113 | /catalogue | 2168 | +2156 | 25/38 | 101 | 654 |  |
| 114 | /compare | 2217 | +2204 | 12/16 | 101 | 501 |  |
| 115 | /matches | 13 | 0 | 27/43 | 89 | 500 |  |
| 116 | /calculator | 154 | +142 | 17/27 | 200 | 251 | 1 errors |
| 117 | /projections | 7139 | +7126 | 16/23 | 350 | 288 | 1 errors |
| 118 | /profile | 13 | +1 | 11/22 | 61 | 236 |  |
| 119 | /research | 4319 | +4277 | 17/30 | 69 | 320 |  |
| 120 | /rba | 12 | 0 | 11/23 | 89 | 334 |  |
| 121 | /rba-response | 12 | -1 | 21/34 | 69 | 334 |  |
| 122 | /settings | 13 | 0 | 12/28 | 65 | 344 |  |
| 123 | /about | 13 | +1 | 11/25 | 61 | 340 |  |
| 124 | /terms | 12 | 0 | 13/26 | 69 | 341 |  |
| 125 | /privacy | 13 | +1 |  |  | 341 |  |
| 126 | /third-party-notices | 13 | +1 | 12/25 | 53 | 344 |  |
| 127 | /node | 22288 | +22275 | 24/33 | 150 | 630 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 16 | +4 | 35/54 | 101 | 628 |  |
| 129 | /calculation-receipt | 16 | +4 | 14/24 | 69 | 633 |  |
| 130 | /rate-receipt | 13 | +1 | 4/9 | 65 | 547 |  |
| 131 | warm resume | 760 | -188 | 5/5 | 81 | 655 | start 348ms |
| 132 | cold relaunch | 1419 | -2744 | 36/54 | 200 | 315 | 1 errors; start 1125ms |
| 133 | about | 12 | -1 | 10/22 | 65 | 312 |  |
| 134 | audit screen | 47 | +13 | 96/228 | 57 | 316 |  |
| 135 | audit 0 min | 0 | 0 | 22/27 | 81 | 695 |  |
| 136 | audit 1 min | 0 | 0 | 734/874 | 97 | 732 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 639/737 | 97 | 922 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 154/162 | 85 | 962 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 433/485 | 105 | 1029 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 600/733 | 97 | 1130 | 80 errors |
| 141 | audit 8 min | 0 |  | 315/386 | 97 | 1092 | 80 errors |
| 142 | audit 9 min | 0 | 0 | 641/762 | 101 | 1080 | 80 errors |
| 143 | audit 11 min | 0 |  | 262/301 | 101 | 1051 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 131/145 | 101 | 1066 | 80 errors |
| 145 | audit 13 min | 0 | 0 | 371/423 | 105 | 1099 | 80 errors |
| 146 | audit 15 min | 0 | 0 | 578/706 | 101 | 1119 | 80 errors |
| 147 | audit 16 min | 0 |  | 349/424 | 89 | 1220 | 80 errors |
| 148 | audit 17 min | 0 |  | 514/608 | 101 | 1160 | 80 errors |
| 149 | audit 19 min | 0 |  | 488/571 | 101 | 1225 | 80 errors |
| 150 | audit 20 min | 0 |  | 79/101 | 53 | 1239 |  |
| 151 | audit 21 min | 0 |  | 106/213 | 65 | 1299 |  |
| 152 | audit finished | 0 | 0 |  |  | 1294 |  |
| 153 | audit result 1 | 0 | 0 | 97/199 | 61 | 1302 |  |
| 154 | audit result 2 | 0 | 0 | 29/57 | 61 | 1298 |  |
| 155 | audit result 3 | 0 | 0 | 27/57 | 57 | 1296 |  |
| 156 | audit result 4 | 0 | 0 | 25/56 | 65 | 1299 |  |
| 157 | audit result 5 | 0 | 0 | 27/57 | 61 | 1299 |  |
| 158 | audit result 6 | 0 | 0 | 12/26 | 48 | 1297 |  |
| 159 | audit result 7 | 0 | 0 | 13/27 | 57 | 1300 |  |
| 160 | audit result 8 | 0 | 0 | 13/28 | 57 | 1297 |  |
| 161 | audit result 9 | 0 | 0 | 11/28 | 61 | 1297 |  |
| 162 | audit result 10 | 0 | 0 | 12/28 | 48 | 1300 |  |
| 163 | audit result 11 | 0 | 0 | 12/27 | 57 | 1298 |  |
| 164 | audit result 12 | 0 | 0 | 13/29 | 61 | 1301 |  |
| 165 | about for debug log | 13 | -2 | 28/55 | 57 | 1174 |  |
| 166 | debug log screen | 16 | +2 | 93/231 | 53 | 1167 |  |
| 167 | debug log uploaded | 0 | 0 | 25/31 | 85 | 1389 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(24244): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8428 for commandId: blur
```

## Errors

### 1 open app
```
01-02 01:13:18.849 E/australianrates(18424): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 01:21:26.797 E/australianrates(24244): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 01:23:25.796 E/FrameTracker(24244): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	... 19 more
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.os.Looper.loop(Looper.java:294)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 01:23:46.843 E/unknown:MountItemDispatcher(24244): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 01:25:39.776 E/australianrates(27460): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-02 01:30:37.495 E/australianrates(31292): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-02 01:31:18.300 E/australianrates(31883): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-02 01:33:21.704 E/australianrates( 1617): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-02 01:33:38.552 E/australianrates( 1949): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-02 01:36:55.698 E/australianrates( 4742): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-02 01:38:09.042 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9807.2,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":224,"liveStage:revision:verified:ms":58.4,"liveStage:Core asset:downloaded:ms":301.3,"liveStage:Core asset:hash-verified:ms":6.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":317.4,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":177.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":512.2,"liveStage:Details asset:downloaded:ms":1544.3,"liveStage:Details asset:hash-verified:ms":41,"liveStage:Details asset:native-inflated-and-text…
01-02 01:38:09.044 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:38:09.044 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:38:09.044 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:38:09.044 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:38:09.044 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:38:09.044 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:38:09.044 E/unknown:ReactNative( 4742): _next@1:597059
```

### 137 audit 3 min
```
01-02 01:39:56.376 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":2902,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1525.6,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1525.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":307.1047040000558,"backgroundSettleMs":873.5,"destinationReadinessMs":307.1,"backgroundTasks":"Product details, Search index availability","backMs":327.5,"firstBackMs":280.3,"firstBackDestination":"/market","originReadiness…
01-02 01:39:56.378 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:39:56.378 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:39:56.378 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:39:56.378 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:39:56.378 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:39:56.378 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:39:56.378 E/unknown:ReactNative( 4742): _next@1:597059
```

### 138 audit 4 min
```
01-02 01:41:27.515 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":6970,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-18","actionMs":0.2,"preActionWaitMs":666,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks…
01-02 01:41:27.516 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:41:27.516 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:41:27.516 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:41:27.516 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:41:27.516 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:41:27.516 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:41:27.516 E/unknown:ReactNative( 4742): _next@1:597059
```

### 139 audit 6 min
```
01-02 01:42:16.998 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10016.8,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":665.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
01-02 01:42:17.000 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:42:17.000 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:42:17.000 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:42:17.000 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:42:17.000 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:42:17.000 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:42:17.000 E/unknown:ReactNative( 4742): _next@1:597059
```

### 140 audit 7 min
```
01-02 01:44:00.559 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":10033.9,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":113.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1077.5,"firstReadyFrameObserved":false,"readinessMs":8837.6,"backgroundSettleMs":0,"backg…
01-02 01:44:00.560 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:44:00.560 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:44:00.560 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:44:00.560 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:44:00.560 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:44:00.560 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:44:00.560 E/unknown:ReactNative( 4742): _next@1:597059
```

### 141 audit 8 min
```
01-02 01:45:11.391 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1011.2,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":300.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":53.7,"forwardWorkMs":53.7,"navigationCommitMs":0,"firstReadyFrameMs":53.7,"firstReadyF…
01-02 01:45:11.393 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:45:11.393 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:45:11.393 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:45:11.393 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:45:11.393 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:45:11.393 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:45:11.393 E/unknown:ReactNative( 4742): _next@1:597059
```

### 142 audit 9 min
```
01-02 01:46:08.241 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1523.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7C8626a986-1def-4e91-a860-0dc791eae729%7CRESIDENTIAL_MORTGAGES%7CDHOAS%205%20Year%20Fixed%20Rate%20Home%20Loan","expectedPath":"/product/Australian%20Military%20Bank%7C8626a986-1def-4e91-a860-0dc791eae729%7CRESIDENTIAL_MORTGAGES%7CDHOAS%205%20Year%20Fixed%20Rate%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisi…
01-02 01:46:08.242 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:46:08.242 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:46:08.242 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:46:08.242 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:46:08.242 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:46:08.242 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:46:08.242 E/unknown:ReactNative( 4742): _next@1:597059
```

### 143 audit 11 min
```
01-02 01:47:56.091 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-first-pass.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (first-pass)","kind":"journey","status":"fail","durationMs":1876.2,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":829.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":179.6,"forwardWo…
01-02 01:47:56.092 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:47:56.092 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:47:56.092 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:47:56.092 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:47:56.092 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:47:56.092 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:47:56.092 E/unknown:ReactNative( 4742): _next@1:597059
```

### 144 audit 12 min
```
01-02 01:48:58.631 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10016.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":661.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
01-02 01:48:58.632 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:48:58.632 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:48:58.632 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:48:58.632 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:48:58.632 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:48:58.632 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:48:58.632 E/unknown:ReactNative( 4742): _next@1:597059
```

### 145 audit 13 min
```
01-02 01:49:59.191 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10030.8,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":666.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
01-02 01:49:59.194 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:49:59.194 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:49:59.194 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:49:59.194 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:49:59.194 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:49:59.194 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:49:59.194 E/unknown:ReactNative( 4742): _next@1:597059
```

### 146 audit 15 min
```
01-02 01:51:51.710 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (repeat)","kind":"journey","status":"fail","durationMs":10018,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":55.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":1164.2,"firstReadyFrameObserved":false,"readinessMs":8790.4,"backgroundSettleMs":0,"backgroundUnsettled"…
01-02 01:51:51.712 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:51:51.712 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:51:51.712 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:51:51.712 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:51:51.712 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:51:51.712 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:51:51.712 E/unknown:ReactNative( 4742): _next@1:597059
```

### 147 audit 16 min
```
01-02 01:53:03.626 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1405.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7C8626a986-1def-4e91-a860-0dc791eae729%7CRESIDENTIAL_MORTGAGES%7CDHOAS%205%20Year%20Fixed%20Rate%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevis…
01-02 01:53:03.627 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:53:03.627 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:53:03.627 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:53:03.627 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:53:03.627 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:53:03.627 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:53:03.627 E/unknown:ReactNative( 4742): _next@1:597059
```

### 148 audit 17 min
```
01-02 01:53:55.556 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1384,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Australian%20Military%20Bank%7C8626a986-1def-4e91-a860-0dc791eae729%7CRESIDENTIAL_MORTGAGES%7CDHOAS%205%20Year%20Fixed%20Rate%20Home%20Loan","expectedPath":"/product/Australian%20Military%20Bank%7C8626a986-1def-4e91-a860-0dc791eae729%7CRESIDENTIAL_MORTGAGES%7CDHOAS%205%20Year%20Fixed%20Rate%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"re…
01-02 01:53:55.557 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:53:55.557 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:53:55.557 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:53:55.557 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:53:55.557 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:53:55.557 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:53:55.557 E/unknown:ReactNative( 4742): _next@1:597059
```

### 149 audit 19 min
```
01-02 01:55:35.286 E/ReactNativeJS( 4742): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydr5j1u-e9876e5cb40799df","check":{"id":"deep-repeat.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (repeat)","kind":"journey","status":"fail","durationMs":10014.5,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":60,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":278,"firstReadyFrameObserved":false,"readinessMs":9672.4,"backgroundSettle…
01-02 01:55:35.287 E/unknown:ReactNative( 4742): ?anon_0_@1:3903588
01-02 01:55:35.287 E/unknown:ReactNative( 4742): ?anon_0_@1:3909393
01-02 01:55:35.287 E/unknown:ReactNative( 4742): SyntheticError@1:165012
01-02 01:55:35.287 E/unknown:ReactNative( 4742): Wrapper@1:165527
01-02 01:55:35.287 E/unknown:ReactNative( 4742): _callSuper@1:150393
01-02 01:55:35.287 E/unknown:ReactNative( 4742): _construct@1:165875
01-02 01:55:35.287 E/unknown:ReactNative( 4742): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 259, bank response unavailable 19
CDR values within rate type and published term: value present 4660, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

