# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 3 broken, 7 friction, 6 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 5.3 s after "scroll lenders"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "back from lenders" content 2.4 s to 4.9 s
- Slower: "inspect savings quote" content 2.7 s to 5.4 s
- Slower: "start filter rollback" content 0.0 s to 2.5 s
- Slower: "return from two-rate comparison" content 2.3 s to 5.4 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.2 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s

**Initial Rates readiness:** 26.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 5.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #126 /node: 17.1 s loading capture window · loading samples at least 15.1 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 160 steps | crashes 0 | step failures 2 | settle timeouts 2 | steps with JS/native errors 19
Baseline 1.0.604
**Audit live: outcome failed | 926 s | audit log 825910 bytes (audit-log.txt) https://paste.c-net.org/03163668-ef22-7d34-3ecb-dcab2ed744a9 | debug log 5666281 bytes read from host https://paste.c-net.org/488340d0-b9c9-442c-3181-822dedd83e53**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 10978 | -557 | 106/207 | 69 | 460 | 1 errors; start 2149ms |
| 2 | open Rates from Market | 3122 | -149 | 56/110 | 69 | 496 |  |
| 3 | open product | 31 | -4 | 14/28 | 89 | 520 | boot js-start 975187, layout-mounted 975525, cache-read 975732, hydrated 976069, splash-hide 976069, manifest 977151, resolved 977191, core-fetched 980964, core-saved 981482, browse-ready 981516, market-core 981625, details-start 984321, rows-prepared 996138, search-index-idle 996138, detail-filters-idle 996138, leading-requested 996138, last-intent 996138, last-pricing 996321, leading-scoped 999043, leading-page 999043, pricing-ready 1000727, last-rows 1000727, rates-ready 1001660, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4068, filter-runs 2, filter-rows 34851, filter-yields 17, filter-ms 513, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 289 |
| 4 | scroll product | 712 | -19 | 24/57 | 61 | 522 |  |
| 5 | scroll open fees and features | 728 | +3 | 42/98 | 57 | 536 |  |
| 6 | scroll open eligibility and constraints | 746 | -4 | 40/73 | 73 | 654 |  |
| 7 | scroll product sources | 729 | -21 | 30/77 | 57 | 647 |  |
| 8 | scroll past attributes to history | 750 | -2476 | 22/64 | 65 | 662 |  |
| 9 | back to rates | 32 | -2324 | 23/49 | 57 | 649 |  |
| 10 | scroll rates 1 | 760 | -42 | 32/60 | 69 | 681 |  |
| 11 | scroll rates 2 | 759 | +34 | 27/57 | 65 | 689 |  |
| 12 | scroll rates back | 695 | -9 |  |  | 691 |  |
| 13 | restore rates list after scrolls | 12 | -3 | 12/28 | 48 | 711 |  |
| 14 | open lenders | 27 | -11 | 19/26 | 150 | 705 |  |
| 15 | scroll lenders | 806 | +56 | 20/26 | 101 | 705 |  |
| 16 | back from lenders | 2185 | +2146 | 8/10 | 77 | 712 |  |
| 17 | switch to savings and see a priced account | 35 | -4 | 26/51 | 65 | 722 |  |
| 18 | open savings published catalogue from rates | 31 | -3 | 18/37 | 81 | 713 |  |
| 19 | back from savings catalogue | 31 | -10 | 19/34 | 69 | 733 |  |
| 20 | switch to term deposits and see a priced offer | 30 | -7 | 35/67 | 69 | 778 |  |
| 21 | open td published catalogue from rates | 33 | -4 | 22/36 | 81 | 768 |  |
| 22 | back from td catalogue | 33 | -1 | 17/34 | 77 | 800 |  |
| 23 | switch to home loans | 30 | -4 | 7/11 | 85 | 765 |  |
| 24 | open filters | 36 | -1 | 22/29 | 109 | 748 |  |
| 25 | close filters | 29 | -4 | 7/10 | 133 | 747 |  |
| 26 | open market from rates changes | 31 | -9 | 22/52 | 57 | 752 |  |
| 27 | return to rates after changes | 30 | -3 | 14/22 | 93 | 754 |  |
| 28 | open market | 35 | -7 | 16/31 | 65 | 754 |  |
| 29 | open bank behaviour | 35 | +3 | 19/35 | 89 | 760 |  |
| 30 | compare responses to other RBA direction | 804 |  | 21/40 | 69 | 758 |  |
| 31 | return from bank behaviour | 30 | -7 | 17/35 | 69 | 762 |  |
| 32 | open bank response fact sheet | 37 | +2 | 19/54 | 53 | 765 |  |
| 33 | verify and dismiss native bank response share | 11 | -2 | 11/21 | 113 | 763 |  |
| 34 | return from bank response fact sheet | 36 | 0 | 10/25 | 57 | 766 |  |
| 35 | open rba | 2504 | -214 | 69/156 | 48 | 781 |  |
| 36 | scroll rba | 746 | -39 | 22/65 | 53 | 773 |  |
| 37 | back from rba | 33 | -10 | 9/21 | 48 | 776 |  |
| 38 | collapse market movers before sharing | 31 | -2 | 5/15 | 38 | 772 |  |
| 39 | open customer benefit ranks | 42 | +12 | 9/15 | 61 | 774 |  |
| 40 | collapse customer benefit before sharing | 33 | 0 | 6/16 | 46 | 773 |  |
| 41 | verify and dismiss native Market changes share | 11 | -2 | 19/63 | 57 | 776 |  |
| 42 | scroll market | 770 | +66 | 19/51 | 65 | 774 |  |
| 43 | open saved | 29 | -5 | 14/42 | 53 | 777 |  |
| 44 | open saved bonus planner | 33 | 0 | 5/14 | 48 | 777 |  |
| 45 | inspect savings switch costs | 29 | -8 | 9/14 | 53 | 777 |  |
| 46 | collapse savings switch costs | 31 | 0 | 4/15 | 42 | 777 |  |
| 47 | return to rates | 28 | -4 | 17/24 | 65 | 782 |  |
| 48 | verify Income Plus rate history | 97 | -2856 | 19/34 | 250 | 436 | 1 errors |
| 49 | start category switch | 20 | -2 | 60/116 | 65 | 423 | boot js-start 1429748, layout-mounted 1430033, hydrated 1430320, splash-hide 1430320, cache-read 1432440, core-ready 1432455, manifest 1436256, resolved 1436270, rows-prepared 1438191, search-index-idle 1438191, detail-filters-idle 1438191, leading-requested 1438191, last-intent 1438191, last-pricing 1438672, leading-scoped 1440540, leading-page 1440540, pricing-ready 1441346, last-rows 1441346, rates-ready 1441676, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2152, filter-runs 2, filter-rows 34851, filter-yields 3, filter-ms 149, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 72 |
| 50 | open term deposits | 3189 | -3076 | 68/138 | 69 | 480 |  |
| 51 | verify term deposit rates | 696 | -41 | 12/27 | 65 | 479 |  |
| 52 | inspect term deposit quote | 32 | -7 | 19/31 | 61 | 492 |  |
| 53 | return from term deposit quote | 30 | -6 | 13/25 | 65 | 498 |  |
| 54 | restore home loans | 37 | +5 | 16/28 | 77 | 539 |  |
| 55 | start search from rates | 15 | +2 | 41/94 | 65 | 696 |  |
| 56 | open savings search | 41 | -2902 | 17/34 | 65 | 555 |  |
| 57 | inspect savings quote | 2166 | +2130 | 14/28 | 69 | 577 |  |
| 58 | return from savings quote | 32 | -4 | 12/25 | 61 | 580 |  |
| 59 | search Macquarie | 56 | -8858 | 58/83 | 150 | 617 |  |
| 60 | verify Macquarie result | 18 | +4 | 8/14 | 16 | 606 | 1 errors |
| 61 | clear query and restore results | 38 | -11 | 17/31 | 61 | 626 |  |
| 62 | return from savings search | 33 | -2967 | 33/67 | 57 | 676 |  |
| 63 | start filter rollback | 14 | -1 | 16/26 | 53 | 667 | 29 errors |
| 64 | open mortgage filter draft | 39 | -22266 | 24/28 | 150 | 677 |  |
| 65 | select fixed in draft | 36 |  | 11/13 | 73 | 654 |  |
| 66 | discard unsaved filter draft | 32 |  | 7/9 | 113 | 650 |  |
| 67 | verify fixed was not applied | 30 |  | 23/25 | 150 | 661 |  |
| 68 | close verified filter draft | 34 |  | 8/11 | 89 | 655 |  |
| 69 | start save from rates | 11 | -6 | 1/1 | 16 | 651 |  |
| 70 | open unsaved rate | 35 | -23 | 14/32 | 65 | 667 |  |
| 71 | save a rate | 33 | -2 | 18/23 | 150 | 660 |  |
| 72 | keep alerts off | 28 | -2 | 5/5 | 133 | 659 |  |
| 73 | leave saved product | 30 | -2 | 12/26 | 61 | 663 |  |
| 74 | restart with a saved rate | 6100 | -3255 | 90/175 | 81 | 320 | 1 errors; start 2057ms |
| 75 | verify saved rate after restart | 34 | -1 | 18/43 | 113 | 321 |  |
| 76 | dismiss update before saved product | 12 | 0 |  |  | 324 |  |
| 77 | open product from saved rates | 31 | 0 | 13/30 | 89 | 608 |  |
| 78 | remove saved rate | 36 | +3 | 8/13 | 61 | 612 |  |
| 79 | leave removed product | 34 | +1 | 12/24 | 57 | 612 |  |
| 80 | follow browse rates recovery | 3485 | -1306 | 62/121 | 65 | 640 | boot js-start 1615914, layout-mounted 1616466, hydrated 1616878, splash-hide 1616878, cache-read 1620333, core-ready 1620349, market-core 1620446, manifest 1621244, resolved 1621405, post-refresh-wait 1623112, rows-prepared 1676959, search-index-idle 1676959, detail-filters-idle 1676959, leading-requested 1676959, last-intent 1676959, last-pricing 1677682, leading-scoped 1679926, leading-page 1679926, pricing-ready 1681405, last-rows 1681405, rates-ready 1682246, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3085, filter-runs 2, filter-rows 34851, filter-yields 16, filter-ms 515, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 191 |
| 81 | start compare from rates | 12 | 0 | 11/26 | 53 | 669 |  |
| 82 | enter selection mode | 31 | -5 | 6/16 | 48 | 662 |  |
| 83 | select first comparison rate | 31 | -2 | 10/17 | 46 | 666 |  |
| 84 | select second comparison rate | 32 | +1 | 35/71 | 65 | 659 |  |
| 85 | open two-rate comparison | 35 | -5 | 17/33 | 93 | 598 |  |
| 86 | return from two-rate comparison | 2220 | +2184 | 23/34 | 77 | 591 |  |
| 87 | open savings profile | 12 | -4 | 9/28 | 53 | 592 |  |
| 88 | open savings features | 30 | -6518 | 21/27 | 121 | 589 |  |
| 89 | require Card access | 39 | +8 | 14/18 | 113 | 601 |  |
| 90 | require PayID | 29 | -6534 | 12/17 | 73 | 587 |  |
| 91 | require Unlimited transactions | 6411 | -173 | 10/17 | 81 | 658 |  |
| 92 | require Bill payment | 6415 | -45 | 10/17 | 73 | 685 |  |
| 93 | save four savings features | 4322 | -2193 | 11/17 | 85 | 695 |  |
| 94 | open savings rate kinds | 28 | -4 | 22/27 | 121 | 686 |  |
| 95 | choose ongoing savings | 33 | -6 | 17/24 | 89 | 682 |  |
| 96 | reconcile saved savings matches | 22238 | +22216 | 22/58 | 53 | 700 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 97 | restore audit profile | 11 | -1 | 7/27 | 44 | 682 |  |
| 98 | clear audit requirements | 36 | +6 | 21/70 | 53 | 672 |  |
| 99 | leave savings profile | 39 | +5 | 18/39 | 65 | 705 |  |
| 100 | restore home loans rates | 13 | -7785 | 36/81 | 57 | 715 |  |
| 101 | cold start | 1388 | -16680 | 24/48 | 150 | 314 | 1 errors; start 1162ms |
| 102 | /browse | 13 | 0 | 18/28 | 73 | 493 | boot js-start 1887486, layout-mounted 1887642, hydrated 1887643, splash-hide 1887643, cache-read 1889150, core-ready 1889160, market-core 1889192, manifest 1890165, resolved 1890236, post-refresh-wait 1890484, rows-prepared 1900469, search-index-idle 1900469, detail-filters-idle 1900469, leading-requested 1900469, last-intent 1900469, last-pricing 1900689, leading-scoped 1901224, leading-page 1901224, pricing-ready 1901676, last-rows 1901676, rates-ready 1901847, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 709, filter-runs 2, filter-rows 34851, filter-yields 17, filter-ms 96, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 25 |
| 103 | /watchlist | 13 | -3 | 8/19 | 53 | 493 |  |
| 104 | /market | 13 | 0 | 9/18 | 53 | 496 |  |
| 105 | /tools | 5894 | +5881 | 14/30 | 350 | 239 | 1 errors |
| 106 | /trends | 11 | -4 | 16/31 | 57 | 251 |  |
| 107 | /search | 14 | -2 | 29/46 | 85 | 576 | boot js-start 1925450, layout-mounted 1925583, hydrated 1925584, splash-hide 1925584, cache-read 1927068, core-ready 1927078, rows-prepared 1927229, search-index-idle 1927229, detail-filters-idle 1927229, last-intent 1927229, manifest 1930476, resolved 1930497, post-refresh-wait 1930774, leading-requested 1952057, last-pricing 1952195, leading-scoped 1953123, leading-page 1953123, pricing-ready 1953657, last-rows 1953657, rates-ready 1953768, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1168, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 45, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 16 |
| 108 | /banks | 13 | +1 | 27/40 | 85 | 601 |  |
| 109 | /bank-behaviour | 12 | -2 | 19/31 | 77 | 600 |  |
| 110 | /bank-rates | 15 | +3 | 13/31 | 48 | 621 |  |
| 111 | /categories | 14 | -2 | 27/43 | 89 | 607 |  |
| 112 | /catalogue | 12 | 0 | 24/41 | 81 | 629 |  |
| 113 | /compare | 2152 | +2139 | 13/19 | 85 | 531 |  |
| 114 | /matches | 11 | -2 | 25/57 | 69 | 538 |  |
| 115 | /calculator | 54 | +42 | 14/27 | 150 | 286 | 1 errors |
| 116 | /projections | 61 | +48 | 17/26 | 350 | 271 | 3 errors |
| 117 | /profile | 13 | +1 | 7/26 | 53 | 236 |  |
| 118 | /research | 13 | -29 | 16/32 | 57 | 336 |  |
| 119 | /rba | 13 | +1 | 11/24 | 105 | 335 |  |
| 120 | /rba-response | 13 | 0 | 16/33 | 61 | 334 |  |
| 121 | /settings | 13 | 0 | 11/30 | 48 | 344 |  |
| 122 | /about | 12 | 0 | 8/27 | 48 | 340 |  |
| 123 | /terms | 13 | +1 | 9/27 | 48 | 343 |  |
| 124 | /privacy | 13 | +1 |  |  | 343 |  |
| 125 | /third-party-notices | 12 | 0 | 8/26 | 53 | 346 |  |
| 126 | /node | 22315 | +22302 | 16/28 | 150 | 643 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 15 | +3 | 36/59 | 77 | 638 |  |
| 128 | /calculation-receipt | 17 | +5 | 13/26 | 69 | 667 |  |
| 129 | /rate-receipt | 11 | -1 | 4/10 | 81 | 656 |  |
| 130 | warm resume | 306 | -642 | 2/4 | 65 | 646 |  |
| 131 | cold relaunch | 1335 | -2828 | 22/44 | 200 | 305 | 1 errors; start 1041ms |
| 132 | about | 12 | -1 | 6/25 | 36 | 296 |  |
| 133 | audit screen | 35 | +1 | 73/242 | 46 | 300 |  |
| 134 | audit 0 min | 0 | 0 | 17/25 | 81 | 684 |  |
| 135 | audit 2 min | 0 |  | 1204/1562 | 85 | 961 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 134/153 | 77 | 972 | 80 errors |
| 137 | audit 5 min | 0 |  | 1172/1518 | 85 | 1084 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 92/118 | 93 | 1130 | 38 errors |
| 139 | audit 7 min | 0 | 0 | 932/1178 | 89 | 1150 | 80 errors |
| 140 | audit 9 min | 0 | 0 | 733/956 | 89 | 1241 | 80 errors |
| 141 | audit 11 min | 0 |  | 343/456 | 77 | 1354 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 732/942 | 89 | 1199 | 80 errors |
| 143 | audit 14 min | 0 | 0 | 267/376 | 48 | 1239 | 80 errors |
| 144 | audit 15 min | 0 | 0 | 48/64 | 48 | 1255 |  |
| 145 | audit finished | 0 | 0 | 77/238 | 48 | 1252 |  |
| 146 | audit result 1 | 0 | 0 | 53/204 | 53 | 1249 |  |
| 147 | audit result 2 | 0 | 0 | 18/65 | 57 | 1246 |  |
| 148 | audit result 3 | 0 | 0 | 18/66 | 57 | 1243 |  |
| 149 | audit result 4 | 0 | 0 | 20/63 | 48 | 1246 |  |
| 150 | audit result 5 | 0 | 0 | 18/65 | 53 | 1245 |  |
| 151 | audit result 6 | 0 | 0 | 11/42 | 34 | 1246 |  |
| 152 | audit result 7 | 0 | 0 | 7/32 | 34 | 1248 |  |
| 153 | audit result 8 | 0 | 0 | 9/29 | 48 | 1245 |  |
| 154 | audit result 9 | 0 | 0 | 8/32 | 40 | 1249 |  |
| 155 | audit result 10 | 0 | 0 | 8/30 | 32 | 1247 |  |
| 156 | audit result 11 | 0 | 0 | 8/31 | 32 | 1247 |  |
| 157 | audit result 12 | 0 | 0 | 7/33 | 34 | 1250 |  |
| 158 | about for debug log | 12 | -3 | 19/64 | 44 | 1274 |  |
| 159 | debug log screen | 14 | 0 | 64/257 | 44 | 1275 |  |
| 160 | debug log uploaded | 0 | 0 | 21/35 | 65 | 1307 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23819): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8582 for commandId: blur
```

## Errors

### 1 open app
```
01-01 16:21:55.528 E/australianrates(18048): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 16:29:30.154 E/australianrates(23819): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 16:31:08.484 E/FrameTracker(23819): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	... 19 more
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.os.Looper.loop(Looper.java:294)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 16:31:27.063 E/unknown:MountItemDispatcher(23819): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 74 restart with a saved rate
```
01-01 16:32:36.302 E/australianrates(26513): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
01-01 16:37:08.358 E/australianrates(30073): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
01-01 16:37:46.395 E/australianrates(30726): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
01-01 16:39:32.737 E/australianrates(32163): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
01-01 16:39:46.750 E/australianrates(32405): Not starting debugger since process cannot load the jdwp agent.
01-01 16:39:47.806 E/unknown:StateWrapperImpl(32405): Race between StateWrapperImpl destruction and updateState
01-01 16:39:47.816 E/unknown:StateWrapperImpl(32405): Race between StateWrapperImpl destruction and updateState
```

### 131 cold relaunch
```
01-01 16:42:50.507 E/australianrates( 3345): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 2 min
```
01-01 16:44:00.521 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8301.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":289.3,"liveStage:revision:verified:ms":67,"liveStage:Core asset:downloaded:ms":286.4,"liveStage:Core asset:hash-verified:ms":12.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":232.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":147.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":420.8,"liveStage:Details asset:downloaded:ms":1248,"liveStage:Details asset:hash-verified:ms":35.4,"liveStage:Details asset:native-inflated-and-tex…
01-01 16:44:00.522 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:44:00.522 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:44:00.522 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:44:00.522 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:44:00.522 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:44:00.522 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:44:00.522 E/unknown:ReactNative( 3345): _next@1:597059
```

### 136 audit 3 min
```
01-01 16:46:37.997 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-first-pass.route.rates.search.mortgage.scope.apply.0","label":"route.rates: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10022.9,"metrics":{"journeyId":"route.rates.search.mortgage.scope.apply.0","journeyLabel":"route.rates: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.mortgage.scope.apply.0","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-33","renderRevisionAfter":"state-36","actionMs":96.6,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedAc…
01-01 16:46:37.998 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:46:37.998 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:46:37.998 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:46:37.998 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:46:37.998 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:46:37.998 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:46:37.998 E/unknown:ReactNative( 3345): _next@1:597059
```

### 137 audit 5 min
```
01-01 16:47:09.290 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-first-pass.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (first-pass)","kind":"journey","status":"fail","durationMs":1377.3,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-30","actionMs":78.8,"preActionWaitMs":0.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retr…
01-01 16:47:09.291 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:47:09.291 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:47:09.291 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:47:09.291 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:47:09.291 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:47:09.291 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:47:09.291 E/unknown:ReactNative( 3345): _next@1:597059
```

### 138 audit 6 min
```
01-01 16:49:47.407 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-first-pass.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (first-pass)","kind":"journey","status":"fail","durationMs":5416.4,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":120.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimum…
01-01 16:49:47.408 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:49:47.408 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:49:47.408 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:49:47.408 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:49:47.408 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:49:47.408 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:49:47.408 E/unknown:ReactNative( 3345): _next@1:597059
```

### 139 audit 7 min
```
01-01 16:49:55.640 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":5466.9,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"2027-01-01:5#Riyadh Financial Services|Prime_Easy_Refinance|RESIDENTIAL_MORTGAGES|Prime Easy Refinance|1#P&N Bank|287|RESIDENTIAL_MORTGAGES|Basic Variable HL LVR >80-90","actionMs":52.6,"preActionWaitMs":0.4,"preActionQuietWindo…
01-01 16:49:55.641 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:49:55.641 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:49:55.641 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:49:55.641 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:49:55.641 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:49:55.641 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:49:55.641 E/unknown:ReactNative( 3345): _next@1:597059
```

### 140 audit 9 min
```
01-01 16:52:09.661 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":10013.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-17","actionMs":72.1,"preActionWaitMs":0.5,"preActionQuietWindowReused":false,"preActio…
01-01 16:52:09.662 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:52:09.662 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:52:09.662 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:52:09.662 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:52:09.662 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:52:09.662 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:52:09.662 E/unknown:ReactNative( 3345): _next@1:597059
```

### 141 audit 11 min
```
01-01 16:53:39.341 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-repeat.route.calculator.calculator.open","label":"route.calculator: calculator.open (repeat)","kind":"journey","status":"fail","durationMs":2197.4,"metrics":{"journeyId":"route.calculator.calculator.open","journeyLabel":"route.calculator: calculator.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":294.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":17.2,"forwardWorkMs":17.2,"navigationCommitMs":0,"firstReadyFrameMs":17.1,"firstReadyFrameObserved":true,"re…
01-01 16:53:39.344 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:53:39.344 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:53:39.344 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:53:39.344 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:53:39.344 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:53:39.344 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:53:39.344 E/unknown:ReactNative( 3345): _next@1:597059
```

### 142 audit 12 min
```
01-01 16:54:44.440 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-repeat.route.saved.saved.compare.mode","label":"route.saved: saved.compare.mode (repeat)","kind":"journey","status":"fail","durationMs":6383.3,"metrics":{"journeyId":"route.saved.saved.compare.mode","journeyLabel":"route.saved: saved.compare.mode","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.mode","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-2","renderRevisionAfter":"state-3","actionResultEvidence":"{\"selectionModeBefore\":false,\"requestedSelectionMode\":true}","actionMs":0.1,"preActionWaitMs":222.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedAc…
01-01 16:54:44.441 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:54:44.441 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:54:44.441 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:54:44.441 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:54:44.441 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:54:44.441 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:54:44.441 E/unknown:ReactNative( 3345): _next@1:597059
```

### 143 audit 14 min
```
01-01 16:56:31.558 E/ReactNativeJS( 3345): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myd82nks-2627b69ec0e228d6","check":{"id":"deep-repeat.redirect.tab-index.redirect.tab-index.verify","label":"redirect.tab-index: redirect.tab-index.verify (repeat)","kind":"journey","status":"fail","durationMs":1560.5,"metrics":{"journeyId":"redirect.tab-index.redirect.tab-index.verify","journeyLabel":"redirect.tab-index: redirect.tab-index.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tab-index","semanticActionId":"redirect.tab-index.verify","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":230.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":674,"forwardWorkMs":674,"navigationCommitMs":289.7,"firstRe…
01-01 16:56:31.561 E/unknown:ReactNative( 3345): ?anon_0_@1:3903588
01-01 16:56:31.561 E/unknown:ReactNative( 3345): ?anon_0_@1:3909393
01-01 16:56:31.561 E/unknown:ReactNative( 3345): SyntheticError@1:165012
01-01 16:56:31.561 E/unknown:ReactNative( 3345): Wrapper@1:165527
01-01 16:56:31.561 E/unknown:ReactNative( 3345): _callSuper@1:150393
01-01 16:56:31.561 E/unknown:ReactNative( 3345): _construct@1:165875
01-01 16:56:31.561 E/unknown:ReactNative( 3345): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 2 / 116 | 3 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 56
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 257, bank response unavailable 19
CDR values within rate type and published term: value present 4658, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

