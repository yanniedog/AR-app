# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.598: 1 broken, 10 friction, 3 slower**

- Broken: 17.3 s loading capture window · loading samples at least 15.3 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: "back to rates" content 2.7 s to 5.5 s
- Slower: "start category switch" content 0.1 s to 3.2 s
- Slower: "open a priced matching account" content 2.8 s to 6.8 s

**Initial Rates readiness:** 33.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #130 /node: 17.4 s loading capture window · loading samples at least 15.4 s apart · 20.3 s without confirming that loading cleared
- #114 /bank-rates: 19.7 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #130 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode full | 170 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 26
Baseline 1.0.598
**Audit live: outcome failed | 1290 s | audit log 862570 bytes (audit-log.txt) https://paste.c-net.org/7ae5f73a-dc8b-2aea-84fe-53d801477b5f | debug log 5822640 bytes read from host https://paste.c-net.org/6d98cde4-6df2-832b-c28e-9eca88323410**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13616 | -1283 | 198/304 | 81 | 482 | 1 errors; start 2548ms |
| 2 | open Rates from Market | 6273 | -26010 | 106/166 | 81 | 526 |  |
| 3 | open product | 45 | -9 | 14/25 | 85 | 551 | boot js-start 990710, layout-mounted 991238, cache-read 991414, hydrated 991811, splash-hide 991811, manifest 992855, resolved 992895, core-fetched 998851, core-saved 999917, browse-ready 1000020, market-core 1000343, details-start 1004332, rows-prepared 1014679, search-index-idle 1014679, detail-filters-idle 1014679, leading-requested 1014679, last-intent 1014679, last-pricing 1014958, leading-scoped 1019956, leading-page 1019956, pricing-ready 1022675, last-rows 1022675, rates-ready 1024271, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6787, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1199, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 263 |
| 4 | scroll product | 750 | -36 | 30/52 | 69 | 543 |  |
| 5 | scroll open fees and features | 767 | -1 | 34/52 | 77 | 583 |  |
| 6 | scroll open eligibility and constraints | 811 | -2490 | 52/83 | 73 | 613 |  |
| 7 | scroll product sources | 720 | +12 | 15/28 | 65 | 663 |  |
| 8 | scroll past attributes to history | 3228 | +2404 | 30/40 | 81 | 856 |  |
| 9 | back to rates | 2450 | +2405 | 43/64 | 81 | 630 |  |
| 10 | scroll rates 1 | 817 | +62 | 34/53 | 69 | 640 |  |
| 11 | scroll rates 2 | 724 | -58 | 23/31 | 73 | 747 |  |
| 12 | scroll rates back | 695 | -14 |  |  | 736 |  |
| 13 | restore rates list after scrolls | 18 | -9 | 29/46 | 77 | 750 |  |
| 14 | open lenders | 43 | -9794 | 21/25 | 150 | 759 |  |
| 15 | scroll lenders | 848 | -12 | 21/22 | 129 | 738 |  |
| 16 | back from lenders | 34 | -13 | 5/8 | 250 | 767 |  |
| 17 | switch to savings and see a priced account | 47 | -25 | 29/45 | 81 | 781 |  |
| 18 | open savings published catalogue from rates | 37 | -6705 | 22/35 | 93 | 778 |  |
| 19 | back from savings catalogue | 36 | -4 | 21/29 | 97 | 794 |  |
| 20 | switch to term deposits and see a priced offer | 3566 | +269 | 69/101 | 73 | 787 |  |
| 21 | open td published catalogue from rates | 32 | -12 | 24/35 | 89 | 758 |  |
| 22 | back from td catalogue | 37 | -3 | 22/31 | 93 | 784 |  |
| 23 | switch to home loans | 40 | -21 | 9/11 | 109 | 839 |  |
| 24 | open filters | 41 | -27 | 25/28 | 150 | 849 |  |
| 25 | close filters | 41 | -25 | 7/9 | 121 | 822 |  |
| 26 | open market from rates changes | 35 | -24 | 31/55 | 65 | 810 |  |
| 27 | return to rates after changes | 36 | -3 | 18/25 | 113 | 821 |  |
| 28 | open market | 39 | -9 | 18/30 | 97 | 824 |  |
| 29 | open bank behaviour | 38 | -21 | 20/33 | 109 | 836 |  |
| 30 | compare responses to cuts | 36 | -22 | 8/16 | 53 | 829 |  |
| 31 | return from bank behaviour | 36 | -11 | 18/31 | 81 | 830 |  |
| 32 | open bank response fact sheet | 34 | -82 | 29/46 | 85 | 833 |  |
| 33 | verify and dismiss native bank response share | 13 | -4 | 12/22 | 150 | 839 |  |
| 34 | return from bank response fact sheet | 35 | -5 | 14/24 | 61 | 835 |  |
| 35 | open rba | 2563 | -31 | 71/92 | 65 | 849 |  |
| 36 | scroll rba | 768 | +43 | 30/53 | 73 | 842 |  |
| 37 | back from rba | 38 | -9 | 10/20 | 73 | 845 |  |
| 38 | collapse market movers before sharing | 38 | -27 | 7/11 | 89 | 841 |  |
| 39 | open customer benefit ranks | 33 | -39 | 9/14 | 53 | 843 |  |
| 40 | collapse customer benefit before sharing | 34 | -15 | 9/13 | 61 | 842 |  |
| 41 | verify and dismiss native Market changes share | 13 | -3 | 26/60 | 81 | 845 |  |
| 42 | scroll market | 823 | +44 | 26/40 | 85 | 842 |  |
| 43 | open saved | 37 | -4 | 24/37 | 65 | 845 |  |
| 44 | open saved bonus planner | 41 | -6 | 9/14 | 48 | 844 |  |
| 45 | inspect savings switch costs | 34 | -19 | 9/14 | 73 | 845 |  |
| 46 | collapse savings switch costs | 37 | -6 | 8/11 | 48 | 845 |  |
| 47 | return to rates | 38 | -14 | 19/25 | 105 | 863 |  |
| 48 | verify Income Plus rate history | 51 | -2770 | 22/29 | 250 | 478 | 1 errors |
| 49 | start category switch | 57 | -66 | 109/179 | 77 | 492 | boot js-start 1471364, layout-mounted 1471807, hydrated 1472671, splash-hide 1472671, cache-read 1474360, core-ready 1474381, manifest 1478383, resolved 1478423, rows-prepared 1480592, search-index-idle 1480592, detail-filters-idle 1480592, leading-requested 1480592, last-intent 1480592, last-pricing 1481478, leading-scoped 1485399, leading-page 1485399, pricing-ready 1486623, last-rows 1486623, rates-ready 1487214, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4024, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 353, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 101 |
| 50 | open term deposits | 9593 | +5327 | 229/340 | 77 | 543 |  |
| 51 | verify term deposit rates | 773 | -74 | 35/50 | 77 | 543 |  |
| 52 | inspect term deposit quote | 47 | -5 | 20/30 | 85 | 555 |  |
| 53 | return from term deposit quote | 41 | -1 | 16/21 | 73 | 560 |  |
| 54 | restore home loans | 36 | -23062 | 21/29 | 69 | 607 |  |
| 55 | start search from rates | 17 | -1 | 16/24 | 69 | 633 |  |
| 56 | open savings search | 3226 | -3282 | 84/138 | 73 | 559 |  |
| 57 | inspect savings quote | 38 | -12 | 24/33 | 73 | 560 |  |
| 58 | return from savings quote | 35 | -14 | 12/22 | 77 | 561 |  |
| 59 | search Macquarie | 46 | +8 | 120/168 | 109 | 660 |  |
| 60 | verify Macquarie result | 15 | -4548 | 11/16 | 16 | 738 | 1 errors |
| 61 | clear query and restore results | 42 | -14771 | 36/54 | 89 | 765 |  |
| 62 | return from savings search | 3245 | -113 | 52/82 | 73 | 636 |  |
| 63 | start filter rollback | 14 | -3 | 17/25 | 61 | 641 | 29 errors |
| 64 | open mortgage filter draft | 22310 | -46 | 25/31 | 150 | 697 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 42 | -20688 | 5/6 | 32 | 696 |  |
| 66 | select fixed in draft | 35 |  | 7/10 | 150 | 705 |  |
| 67 | discard unsaved filter draft | 38 |  | 7/10 | 109 | 711 |  |
| 68 | verify fixed was not applied | 43 |  | 18/20 | 150 | 721 |  |
| 69 | close verified filter draft | 41 |  | 9/9 | 93 | 727 |  |
| 70 | start save from rates | 15 | -4 | 0/1 | 10 | 700 |  |
| 71 | open unsaved rate | 40 | -21 | 15/29 | 77 | 715 |  |
| 72 | save a rate | 40 | -22 | 19/22 | 200 | 707 |  |
| 73 | keep alerts off | 36 | -13 | 3/5 | 150 | 707 |  |
| 74 | leave saved product | 44 | +3 | 17/23 | 85 | 723 |  |
| 75 | restart with a saved rate | 9726 | -565 | 137/216 | 81 | 337 | 1 errors; start 2469ms |
| 76 | verify saved rate after restart | 52 | -4450 | 29/54 | 85 | 331 |  |
| 77 | dismiss update before saved product | 13 | -4 |  |  | 314 |  |
| 78 | open product from saved rates | 40 | -3 | 17/29 | 69 | 646 |  |
| 79 | remove saved rate | 45 | -5 | 9/14 | 65 | 649 |  |
| 80 | leave removed product | 36 | -8 | 13/22 | 69 | 649 |  |
| 81 | follow browse rates recovery | 3859 | -19534 | 111/157 | 77 | 673 |  |
| 82 | start compare from rates | 18 | -7013 | 14/24 | 57 | 695 | boot js-start 1718083, layout-mounted 1718515, hydrated 1718763, splash-hide 1718763, cache-read 1724353, core-ready 1724429, market-core 1724625, manifest 1726225, resolved 1726267, post-refresh-wait 1727527, rows-prepared 1782590, search-index-idle 1782590, detail-filters-idle 1782590, leading-requested 1782590, last-intent 1782590, last-pricing 1783357, leading-scoped 1787422, leading-page 1787422, pricing-ready 1790079, last-rows 1790079, rates-ready 1791836, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5780, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 1223, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 349 |
| 83 | enter selection mode | 44 | -1 | 9/16 | 48 | 696 |  |
| 84 | select first comparison rate | 45 | +4 | 9/17 | 53 | 701 |  |
| 85 | select second comparison rate | 42 | -19 | 9/14 | 57 | 706 |  |
| 86 | open two-rate comparison | 37 | -7 | 25/33 | 109 | 719 |  |
| 87 | return from two-rate comparison | 37 | -3 | 22/29 | 93 | 720 |  |
| 88 | open savings profile | 14 | -8 | 14/24 | 73 | 657 |  |
| 89 | open savings features | 6638 | -2222 | 23/26 | 150 | 717 |  |
| 90 | require Card access | 33 | -21 | 11/14 | 77 | 743 |  |
| 91 | require PayID | 6667 | -2349 | 15/17 | 93 | 582 |  |
| 92 | require Unlimited transactions | 6552 | -2361 | 13/15 | 69 | 586 |  |
| 93 | require Bill payment | 6601 | -2272 | 13/15 | 89 | 719 |  |
| 94 | save four savings features | 6620 | -2330 | 11/15 | 117 | 731 |  |
| 95 | open savings rate kinds | 34 | -6 | 23/26 | 150 | 707 |  |
| 96 | choose ongoing savings | 42 | 0 | 18/21 | 93 | 712 |  |
| 97 | reconcile saved savings matches | 16 | -6675 | 43/69 | 81 | 723 |  |
| 98 | narrow saved accounts to an empty search | 4418 | -191 | 52/67 | 81 | 729 |  |
| 99 | reset empty savings view | 45 | -3 | 24/32 | 73 | 727 | 1 errors |
| 100 | open a priced matching account | 4476 | +4425 | 28/42 | 65 | 732 |  |
| 101 | restore audit profile | 13 | -2 | 10/24 | 65 | 735 |  |
| 102 | clear audit requirements | 42 | -3 | 28/57 | 69 | 734 |  |
| 103 | leave savings profile | 37 | -11106 | 13/24 | 69 | 716 |  |
| 104 | restore home loans rates | 11828 | +8040 | 194/303 | 77 | 569 | 1 errors; boot js-start 1995237, layout-mounted 1995740, hydrated 1995995, splash-hide 1995995, cache-read 2001192, core-ready 2001274, rows-prepared 2002349, search-index-idle 2002349, detail-filters-idle 2002349, leading-requested 2002349, last-pricing 2002349, leading-scoped 2004567, leading-page 2004567, pricing-ready 2005589, last-rows 2005589, manifest 2006232, resolved 2006247, rates-ready 2008233, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3676, filter-runs 2, filter-rows 24356, filter-yields 8, filter-ms 784, sort-runs 2, sort-rows 3994, sort-yields 3, sort-ms 145 |
| 105 | cold start | 4477 | -608 | 35/47 | 200 | 335 | 1 errors; start 1317ms |
| 106 | /browse | 17 | -3307 | 17/25 | 117 | 666 | boot js-start 2014604, layout-mounted 2014767, hydrated 2014840, splash-hide 2014840, cache-read 2016781, core-ready 2016794, market-core 2016844, manifest 2018261, resolved 2018280, post-refresh-wait 2018846, rows-prepared 2029806, search-index-idle 2029806, detail-filters-idle 2029806, leading-requested 2029806, last-intent 2029806, last-pricing 2030115, leading-scoped 2030620, leading-page 2030620, pricing-ready 2031141, last-rows 2031141, rates-ready 2031385, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 826, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 136, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 47 |
| 107 | /watchlist | 14 | -4 | 11/18 | 81 | 668 |  |
| 108 | /market | 16 | -2 | 10/18 | 61 | 671 |  |
| 109 | /tools | 2864 | +2847 | 19/28 | 400 | 282 | 1 errors |
| 110 | /trends | 13 | -3 | 18/32 | 69 | 238 |  |
| 111 | /search | 19 | +2 | 28/42 | 133 | 493 | boot js-start 2056118, layout-mounted 2056288, hydrated 2056289, splash-hide 2056289, cache-read 2058315, core-ready 2058339, rows-prepared 2058620, search-index-idle 2058620, detail-filters-idle 2058620, last-intent 2058620, manifest 2061719, resolved 2061754, post-refresh-wait 2062257, leading-requested 2081736, last-pricing 2081859, leading-scoped 2082825, leading-page 2082825, pricing-ready 2083399, last-rows 2083399, rates-ready 2083578, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1078, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 92, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 25 |
| 112 | /banks | 16 | -13 | 24/34 | 109 | 516 |  |
| 113 | /bank-behaviour | 14 | -2 | 26/34 | 85 | 524 |  |
| 114 | /bank-rates | 21876 | +19661 | 14/27 | 61 | 536 | no settle |
| 115 | /categories | 14 | -4454 | 34/45 | 85 | 608 |  |
| 116 | /catalogue | 8776 | +8761 | 36/49 | 105 | 623 |  |
| 117 | /compare | 13 | -3 | 12/16 | 109 | 735 |  |
| 118 | /matches | 21 | -2341 | 31/52 | 73 | 737 |  |
| 119 | /calculator | 133 | +112 | 18/26 | 200 | 266 | 1 errors |
| 120 | /projections | 53 | +36 | 22/30 | 500 | 274 | 1 errors |
| 121 | /profile | 15 | 0 | 10/24 | 61 | 232 |  |
| 122 | /research | 16 | 0 | 15/30 | 65 | 331 |  |
| 123 | /rba | 15 | -1 | 14/25 | 117 | 335 |  |
| 124 | /rba-response | 13 | -2 | 22/32 | 81 | 335 |  |
| 125 | /settings | 14 | -2 | 12/24 | 65 | 343 |  |
| 126 | /about | 12 | -3 | 13/23 | 53 | 342 |  |
| 127 | /terms | 12 | -4 | 12/24 | 61 | 343 |  |
| 128 | /privacy | 13 | -4 |  |  | 342 |  |
| 129 | /third-party-notices | 13 | -3 | 11/25 | 61 | 347 |  |
| 130 | /node | 22315 | +22298 | 22/35 | 129 | 678 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 131 | /passthrough | 14 | -3 | 35/52 | 97 | 676 |  |
| 132 | /calculation-receipt | 13 | -4 | 15/24 | 77 | 680 |  |
| 133 | /rate-receipt | 18 | +3 | 5/9 | 85 | 684 |  |
| 134 | warm resume | 952 | +116 | 4/4 | 46 | 504 |  |
| 135 | cold relaunch | 4429 | -2620 | 32/44 | 200 | 334 | 1 errors; start 1284ms |
| 136 | about | 13 | -2246 | 11/23 | 81 | 333 |  |
| 137 | audit screen | 35 | -16 | 100/229 | 53 | 335 |  |
| 138 | audit 0 min | 0 | 0 | 21/24 | 81 | 736 |  |
| 139 | audit 2 min | 0 |  | 1148/1365 | 101 | 859 | 80 errors |
| 140 | audit 4 min | 0 | 0 | 241/268 | 89 | 1026 | 80 errors |
| 141 | audit 5 min | 0 |  | 198/204 | 85 | 1025 | 80 errors |
| 142 | audit 6 min | 0 | 0 | 732/844 | 101 | 1077 | 80 errors |
| 143 | audit 7 min | 0 | 0 | 267/327 | 97 | 1173 | 80 errors |
| 144 | audit 8 min | 0 | 0 | 370/445 | 85 | 1145 | 76 errors |
| 145 | audit 9 min | 0 |  | 660/781 | 101 | 1150 | 80 errors |
| 146 | audit 11 min | 0 | 0 | 286/329 | 113 | 1176 | 80 errors |
| 147 | audit 12 min | 0 | 0 | 174/183 | 89 | 1162 | 80 errors |
| 148 | audit 14 min | 0 |  | 559/626 | 105 | 1228 | 80 errors |
| 149 | audit 15 min | 0 | 0 | 468/556 | 97 | 1213 | 80 errors |
| 150 | audit 16 min | 0 | 0 | 400/492 | 93 | 1325 | 80 errors |
| 151 | audit 17 min | 0 | 0 | 596/719 | 101 | 1260 | 80 errors |
| 152 | audit 19 min | 0 |  | 369/471 | 89 | 1305 | 80 errors |
| 153 | audit 20 min | 0 |  | 121/155 | 40 | 1354 |  |
| 154 | audit 21 min | 0 |  | 103/198 | 69 | 1386 |  |
| 155 | audit finished | 0 | 0 |  |  | 1381 |  |
| 156 | audit result 1 | 0 | 0 | 80/165 | 65 | 1393 |  |
| 157 | audit result 2 | 0 | 0 | 29/55 | 65 | 1387 |  |
| 158 | audit result 3 | 0 | 0 | 28/54 | 65 | 1388 |  |
| 159 | audit result 4 | 0 | 0 | 26/57 | 65 | 1389 |  |
| 160 | audit result 5 | 0 | 0 | 27/57 | 65 | 1387 |  |
| 161 | audit result 6 | 0 | 0 | 16/39 | 57 | 1387 |  |
| 162 | audit result 7 | 0 | 0 | 12/25 | 61 | 1391 |  |
| 163 | audit result 8 | 0 | 0 | 13/28 | 61 | 1388 |  |
| 164 | audit result 9 | 0 | 0 | 14/29 | 61 | 1391 |  |
| 165 | audit result 10 | 0 | 0 | 15/29 | 61 | 1392 |  |
| 166 | audit result 11 | 0 | 0 | 13/30 | 57 | 1390 |  |
| 167 | audit result 12 | 0 | 0 | 10/28 | 65 | 1393 |  |
| 168 | about for debug log | 14 | -21430 | 24/55 | 46 | 1411 |  |
| 169 | debug log screen | 17 | -2 | 99/225 | 57 | 1412 |  |
| 170 | debug log uploaded | 0 | 0 | 24/32 | 85 | 1458 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23717): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-25 20:14:16.889 E/australianrates(17953): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 20:22:17.203 E/australianrates(23717): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 20:24:08.674 E/FrameTracker(23717): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	... 19 more
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at B3.h.doFrame(SourceFile:1)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.os.Looper.loop(Looper.java:294)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 20:24:33.541 E/unknown:MountItemDispatcher(23717): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-25 20:26:24.222 E/australianrates(26891): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-25 20:30:15.707 E/FrameTracker(26891): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 restore home loans rates
```
12-25 20:31:01.546 E/australianrates(30519): Not starting debugger since process cannot load the jdwp agent.
```

### 105 cold start
```
12-25 20:31:21.534 E/australianrates(30805): Not starting debugger since process cannot load the jdwp agent.
```

### 109 /tools
```
12-25 20:32:03.188 E/australianrates(31417): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /calculator
```
12-25 20:34:11.394 E/australianrates(  894): Not starting debugger since process cannot load the jdwp agent.
```

### 120 /projections
```
12-25 20:34:28.572 E/australianrates( 1365): Not starting debugger since process cannot load the jdwp agent.
```

### 135 cold relaunch
```
12-25 20:37:37.052 E/australianrates( 4247): Not starting debugger since process cannot load the jdwp agent.
```

### 139 audit 2 min
```
12-25 20:38:52.256 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":11181.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":269.4,"liveStage:revision:verified:ms":84.6,"liveStage:Core asset:downloaded:ms":227.4,"liveStage:Core asset:hash-verified:ms":17.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":291.3,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":201.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":544.2,"liveStage:Details asset:downloaded:ms":1904.7,"liveStage:Details asset:hash-verified:ms":50.5,"liveStage:Details asset:native-inflated-an…
12-25 20:38:52.257 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:38:52.257 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:38:52.257 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:38:52.257 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:38:52.257 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:38:52.257 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:38:52.257 E/unknown:ReactNative( 4247): _next@1:598318
```

### 140 audit 4 min
```
12-25 20:41:25.994 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"journey-lender-warm","label":"Lender details (warm)","kind":"journey","status":"fail","durationMs":1521.2,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":510.3,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"lender","journeyLabel":"Lender details","iteration":"warm","expectedPath":"/bank/Mortgage%20Choice%20Amplify","expectedSurface":"lender.details","navigationKind":"stack","forwardMs":510.3,"firstReadyFrameObserved":true,"firstReadyFrameMs":39.36786999972537,"backgroundSettleMs":724.8,"destinationReadinessMs":39.4,"backgroundTasks":"Bank response analysis","backMs":38,"firstBackMs":38,"firstBackDestination":"/performance-audit","originReadinessMs":0.3,"backD…
12-25 20:41:26.009 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:41:26.009 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:41:26.009 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:41:26.009 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:41:26.009 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:41:26.009 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:41:26.009 E/unknown:ReactNative( 4247): _next@1:598318
```

### 141 audit 5 min
```
12-25 20:42:23.028 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":8367.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-18","actionMs":0.2,"preActionWaitMs":669.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtr…
12-25 20:42:23.029 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:42:23.029 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:42:23.029 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:42:23.029 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:42:23.029 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:42:23.029 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:42:23.029 E/unknown:ReactNative( 4247): _next@1:598318
```

### 142 audit 6 min
```
12-25 20:43:23.067 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.route.rates-sheets.search.filter.provider.first","label":"route.rates-sheets: search.filter.provider.first (first-pass)","kind":"journey","status":"fail","durationMs":10021.7,"metrics":{"journeyId":"route.rates-sheets.search.filter.provider.first","journeyLabel":"route.rates-sheets: search.filter.provider.first","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filter.provider.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-9","actionMs":0.1,"preActionWaitMs":659.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJ…
12-25 20:43:23.068 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:43:23.068 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:43:23.068 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:43:23.068 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:43:23.068 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:43:23.068 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:43:23.068 E/unknown:ReactNative( 4247): _next@1:598318
```

### 143 audit 7 min
```
12-25 20:45:23.390 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1478.5,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Mortgage%20Choice%20Amplify","expectedPath":"/bank/Mortgage%20Choice%20Amplify","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"Mortgage Choice Amplify|Construction Home Loan|RESIDENTIAL_MORTGAGES|Construction Home Loan:1:settled:history-deferred","renderRevisionAfter":"Mortgage…
12-25 20:45:23.391 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:45:23.391 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:45:23.391 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:45:23.391 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:45:23.391 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:45:23.391 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:45:23.391 E/unknown:ReactNative( 4247): _next@1:598318
```

### 144 audit 8 min
```
12-25 20:45:55.924 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1363.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Mortgage%20Choice%20Amplify%7CConstruction%20Home%20Loan%7CRESIDENTIAL_MORTGAGES%7CConstruction%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"acti…
12-25 20:45:55.926 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:45:55.926 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:45:55.926 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:45:55.926 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:45:55.926 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:45:55.926 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:45:55.926 E/unknown:ReactNative( 4247): _next@1:598318
```

### 145 audit 9 min
```
12-25 20:46:55.992 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1326.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Mortgage%20Choice%20Amplify%7CConstruction%20Home%20Loan%7CRESIDENTIAL_MORTGAGES%7CConstruction%20Home%20Loan","expectedPath":"/product/Mortgage%20Choice%20Amplify%7CConstruction%20Home%20Loan%7CRESIDENTIAL_MORTGAGES%7CConstruction%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionA…
12-25 20:46:55.994 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:46:55.994 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:46:55.994 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:46:55.994 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:46:55.994 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:46:55.994 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:46:55.994 E/unknown:ReactNative( 4247): _next@1:598318
```

### 146 audit 11 min
```
12-25 20:48:45.089 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-first-pass.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (first-pass)","kind":"journey","status":"fail","durationMs":3442.5,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":57.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1106.2,"forwardWorkMs":1106.2,"navigationCommitMs":1105.9,"firstReadyFrameMs"…
12-25 20:48:45.091 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:48:45.091 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:48:45.091 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:48:45.091 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:48:45.091 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:48:45.091 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:48:45.091 E/unknown:ReactNative( 4247): _next@1:598318
```

### 147 audit 12 min
```
12-25 20:49:48.846 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10007.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":658.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
12-25 20:49:48.847 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:49:48.847 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:49:48.847 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:49:48.847 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:49:48.847 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:49:48.847 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:49:48.847 E/unknown:ReactNative( 4247): _next@1:598318
```

### 148 audit 14 min
```
12-25 20:50:51.151 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10029.6,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":665.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
12-25 20:50:51.152 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:50:51.152 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:50:51.152 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:50:51.152 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:50:51.152 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:50:51.152 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:50:51.152 E/unknown:ReactNative( 4247): _next@1:598318
```

### 149 audit 15 min
```
12-25 20:53:06.156 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":1479.2,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"actionMs":328.4,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0…
12-25 20:53:06.157 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:53:06.157 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:53:06.157 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:53:06.157 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:53:06.157 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:53:06.157 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:53:06.157 E/unknown:ReactNative( 4247): _next@1:598318
```

### 150 audit 16 min
```
12-25 20:53:58.273 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1366.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Mortgage%20Choice%20Amplify%7CConstruction%20Home%20Loan%7CRESIDENTIAL_MORTGAGES%7CConstruction%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionA…
12-25 20:53:58.274 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:53:58.274 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:53:58.274 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:53:58.274 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:53:58.274 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:53:58.274 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:53:58.274 E/unknown:ReactNative( 4247): _next@1:598318
```

### 151 audit 17 min
```
12-25 20:55:00.456 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":8566.8,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":239.4,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
12-25 20:55:00.457 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:55:00.457 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:55:00.457 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:55:00.457 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:55:00.457 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:55:00.457 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:55:00.457 E/unknown:ReactNative( 4247): _next@1:598318
```

### 152 audit 19 min
```
12-25 20:56:42.956 E/ReactNativeJS( 4247): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my3gdns5-df6f36719b9d5c0b","check":{"id":"deep-repeat.redirect.projections.redirect.projections.verify","label":"redirect.projections: redirect.projections.verify (repeat)","kind":"journey","status":"fail","durationMs":1913.1,"metrics":{"journeyId":"redirect.projections.redirect.projections.verify","journeyLabel":"redirect.projections: redirect.projections.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.projections","semanticActionId":"redirect.projections.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":951.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":131.6,"forwardWorkMs":131.6,…
12-25 20:56:42.957 E/unknown:ReactNative( 4247): ?anon_0_@1:3965723
12-25 20:56:42.957 E/unknown:ReactNative( 4247): ?anon_0_@1:3971528
12-25 20:56:42.957 E/unknown:ReactNative( 4247): SyntheticError@1:166315
12-25 20:56:42.957 E/unknown:ReactNative( 4247): Wrapper@1:166830
12-25 20:56:42.957 E/unknown:ReactNative( 4247): _callSuper@1:151694
12-25 20:56:42.957 E/unknown:ReactNative( 4247): _construct@1:167178
12-25 20:56:42.957 E/unknown:ReactNative( 4247): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

