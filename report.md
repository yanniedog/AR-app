# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 10 friction, 7 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 64% to 79% on "open savings published catalogue from rates"
- Slower: "return from bank behaviour" content 2.3 s to 4.3 s
- Slower: Dropped frames 44% to 60% on "verify and dismiss native bank response share"
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 12.5 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.6 s

**Initial Rates readiness:** 32.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 8.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #127 /node: 17.5 s loading capture window · loading samples at least 15.4 s apart · 20.3 s without confirming that loading cleared
- #111 /bank-rates: 19.7 s loading capture window · loading samples at least 17.7 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 166 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 23
Baseline 1.0.604
**Audit live: outcome failed | 1177 s | audit log 834562 bytes (audit-log.txt) https://paste.c-net.org/5fbfae36-cbdb-2cd1-a776-b04da20297ad | debug log 5679671 bytes read from host https://paste.c-net.org/1e776b58-acdb-8e3e-c34f-be11b626d701**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13758 | +2223 | 177/274 | 85 | 574 | 1 errors; start 2721ms |
| 2 | open Rates from Market | 6375 | +3104 | 107/167 | 77 | 618 |  |
| 3 | open product | 36 | +1 | 15/26 | 73 | 635 | boot js-start 1052750, layout-mounted 1053402, cache-read 1053546, hydrated 1053882, splash-hide 1053882, manifest 1055109, resolved 1055221, core-fetched 1060883, core-saved 1061514, browse-ready 1061554, market-core 1061788, details-start 1065612, rows-prepared 1075973, search-index-idle 1075973, detail-filters-idle 1075973, leading-requested 1075973, last-intent 1075973, last-pricing 1076548, leading-scoped 1081252, leading-page 1081252, pricing-ready 1084089, last-rows 1084089, rates-ready 1085570, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7144, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1059, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 271 |
| 4 | scroll product | 814 | +83 | 34/55 | 73 | 637 |  |
| 5 | scroll open fees and features | 792 | +67 | 32/52 | 69 | 678 |  |
| 6 | scroll open eligibility and constraints | 766 | +16 | 31/53 | 69 | 740 |  |
| 7 | scroll product sources | 8312 | +7562 | 43/78 | 73 | 786 |  |
| 8 | scroll past attributes to history | 753 | -2473 | 37/51 | 77 | 579 |  |
| 9 | back to rates | 39 | -2317 | 39/59 | 77 | 590 |  |
| 10 | scroll rates 1 | 844 | +42 | 31/48 | 101 | 613 |  |
| 11 | scroll rates 2 | 745 | +20 | 16/24 | 81 | 717 |  |
| 12 | scroll rates back | 708 | +4 |  |  | 708 |  |
| 13 | restore rates list after scrolls | 18 | +3 | 27/43 | 65 | 726 |  |
| 14 | open lenders | 35 | -3 | 19/26 | 150 | 735 |  |
| 15 | scroll lenders | 786 | +36 | 22/22 | 125 | 715 |  |
| 16 | back from lenders | 38 | -1 | 6/7 | 150 | 702 |  |
| 17 | switch to savings and see a priced account | 42 | +3 | 27/43 | 81 | 712 |  |
| 18 | open savings published catalogue from rates | 36 | +2 | 26/33 | 89 | 706 |  |
| 19 | back from savings catalogue | 35 | -6 | 21/31 | 81 | 723 |  |
| 20 | switch to term deposits and see a priced offer | 3215 | +3178 | 56/84 | 73 | 765 |  |
| 21 | open td published catalogue from rates | 37 | 0 | 19/36 | 81 | 756 |  |
| 22 | back from td catalogue | 38 | +4 | 22/31 | 93 | 780 |  |
| 23 | switch to home loans | 41 | +7 | 9/12 | 105 | 819 |  |
| 24 | open filters | 58 | +21 | 18/25 | 200 | 818 |  |
| 25 | close filters | 39 | +6 | 6/6 | 150 | 792 |  |
| 26 | open market from rates changes | 48 | +8 | 24/39 | 65 | 796 |  |
| 27 | return to rates after changes | 41 | +8 | 16/27 | 117 | 807 |  |
| 28 | open market | 38 | -4 | 18/31 | 89 | 778 |  |
| 29 | open bank behaviour | 37 | +5 | 23/34 | 97 | 772 |  |
| 30 | compare responses to other RBA direction | 810 |  | 22/34 | 81 | 779 |  |
| 31 | return from bank behaviour | 2202 | +2165 | 19/29 | 97 | 782 |  |
| 32 | open bank response fact sheet | 50 | +15 | 33/56 | 65 | 779 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 12/20 | 150 | 776 |  |
| 34 | return from bank response fact sheet | 40 | +4 | 15/25 | 69 | 778 |  |
| 35 | open rba | 2685 | -33 | 69/90 | 53 | 791 |  |
| 36 | scroll rba | 779 | -6 | 32/58 | 69 | 785 |  |
| 37 | back from rba | 40 | -3 | 10/19 | 81 | 787 |  |
| 38 | collapse market movers before sharing | 38 | +5 | 8/12 | 48 | 783 |  |
| 39 | open customer benefit ranks | 36 | +6 | 9/15 | 53 | 786 |  |
| 40 | collapse customer benefit before sharing | 38 | +5 | 8/14 | 65 | 784 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 28/56 | 65 | 786 |  |
| 42 | scroll market | 813 | +109 | 26/46 | 77 | 784 |  |
| 43 | open saved | 40 | +6 | 21/35 | 73 | 787 |  |
| 44 | open saved bonus planner | 35 | +2 | 9/14 | 46 | 785 |  |
| 45 | inspect savings switch costs | 41 | +4 | 8/12 | 69 | 786 |  |
| 46 | collapse savings switch costs | 38 | +7 | 8/14 | 48 | 786 |  |
| 47 | return to rates | 41 | +9 | 14/20 | 93 | 803 |  |
| 48 | verify Income Plus rate history | 119 | -2834 | 19/28 | 200 | 442 | 1 errors |
| 49 | start category switch | 65 | +43 | 73/112 | 77 | 418 | boot js-start 1540308, layout-mounted 1541200, hydrated 1542630, splash-hide 1542630, cache-read 1544139, core-ready 1544156, manifest 1548131, resolved 1548148, rows-prepared 1550482, search-index-idle 1550482, detail-filters-idle 1550482, leading-requested 1550482, last-intent 1550482, last-pricing 1551373, leading-scoped 1553393, leading-page 1553393, pricing-ready 1554702, last-rows 1554702, rates-ready 1555289, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2480, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 315, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 132 |
| 50 | open term deposits | 6662 | +397 | 168/244 | 77 | 468 |  |
| 51 | verify term deposit rates | 749 | +12 | 31/47 | 77 | 467 |  |
| 52 | inspect term deposit quote | 41 | +2 | 18/31 | 65 | 477 |  |
| 53 | return from term deposit quote | 40 | +4 | 15/22 | 85 | 482 |  |
| 54 | restore home loans | 38 | +6 | 21/29 | 81 | 527 |  |
| 55 | start search from rates | 22 | +9 | 15/21 | 69 | 552 |  |
| 56 | open savings search | 3322 | +379 | 65/97 | 77 | 557 |  |
| 57 | inspect savings quote | 47 | +11 | 19/28 | 81 | 518 |  |
| 58 | return from savings quote | 38 | +2 | 25/43 | 73 | 455 |  |
| 59 | search Macquarie | 9066 | +152 | 63/87 | 85 | 502 | 1 errors |
| 60 | verify Macquarie result | 14 | 0 | 13/15 | 16 | 495 |  |
| 61 | clear query and restore results | 39 | -10 | 17/29 | 77 | 516 |  |
| 62 | return from savings search | 3037 | +37 | 60/82 | 73 | 597 |  |
| 63 | start filter rollback | 19 | +4 | 14/21 | 61 | 626 | 29 errors |
| 64 | open mortgage filter draft | 22353 | +48 | 22/24 | 250 | 616 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 2202 |  | 5/6 | 32 | 632 |  |
| 66 | select fixed in draft | 38 |  | 11/13 | 101 | 639 |  |
| 67 | discard unsaved filter draft | 40 |  | 7/9 | 125 | 606 |  |
| 68 | verify fixed was not applied | 41 |  | 23/27 | 129 | 614 |  |
| 69 | close verified filter draft | 41 |  | 7/8 | 200 | 622 |  |
| 70 | start save from rates | 20 | +3 | 1/1 | 16 | 604 |  |
| 71 | open unsaved rate | 46 | -12 | 15/28 | 81 | 614 |  |
| 72 | save a rate | 37 | +2 | 21/26 | 200 | 607 |  |
| 73 | keep alerts off | 33 | +3 | 5/5 | 150 | 607 |  |
| 74 | leave saved product | 45 | +13 | 13/24 | 81 | 623 |  |
| 75 | restart with a saved rate | 9636 | +281 | 143/226 | 81 | 310 | 1 errors; start 2329ms |
| 76 | verify saved rate after restart | 36 | +1 | 25/44 | 81 | 313 |  |
| 77 | dismiss update before saved product | 13 | +1 |  |  | 298 |  |
| 78 | open product from saved rates | 39 | +8 | 15/27 | 77 | 599 |  |
| 79 | remove saved rate | 43 | +10 | 9/15 | 57 | 602 |  |
| 80 | leave removed product | 36 | +3 | 13/22 | 85 | 602 |  |
| 81 | follow browse rates recovery | 6587 | +1796 | 128/201 | 77 | 626 |  |
| 82 | start compare from rates | 18 | +6 | 14/22 | 65 | 647 | boot js-start 1789968, layout-mounted 1790640, hydrated 1790829, splash-hide 1790829, cache-read 1796385, core-ready 1796406, market-core 1796560, manifest 1798424, resolved 1798471, post-refresh-wait 1799178, rows-prepared 1855475, search-index-idle 1855475, detail-filters-idle 1855475, leading-requested 1855475, last-intent 1855475, last-pricing 1856360, leading-scoped 1861506, leading-page 1861506, pricing-ready 1864172, last-rows 1864172, rates-ready 1865699, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6818, filter-runs 2, filter-rows 34851, filter-yields 20, filter-ms 960, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 406 |
| 83 | enter selection mode | 43 | +7 | 11/16 | 61 | 649 |  |
| 84 | select first comparison rate | 41 | +8 | 9/16 | 61 | 653 |  |
| 85 | select second comparison rate | 36 | +5 | 8/16 | 53 | 659 |  |
| 86 | open two-rate comparison | 41 | +1 | 19/30 | 101 | 673 |  |
| 87 | return from two-rate comparison | 40 | +4 | 21/29 | 89 | 577 |  |
| 88 | open savings profile | 13 | -3 | 17/34 | 69 | 694 |  |
| 89 | open savings features | 38 | -6510 | 20/20 | 150 | 692 |  |
| 90 | require Card access | 38 | +7 | 10/15 | 81 | 705 |  |
| 91 | require PayID | 6598 | +35 | 10/14 | 65 | 561 |  |
| 92 | require Unlimited transactions | 6568 | -16 | 10/16 | 77 | 599 |  |
| 93 | require Bill payment | 6570 | +110 | 11/14 | 81 | 673 |  |
| 94 | save four savings features | 6664 | +149 | 13/16 | 121 | 674 |  |
| 95 | open savings rate kinds | 39 | +7 | 23/25 | 150 | 667 |  |
| 96 | choose ongoing savings | 37 | -2 | 20/23 | 101 | 660 |  |
| 97 | reconcile saved savings matches | 22289 | +22267 | 29/54 | 73 | 648 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 15 | +3 | 13/24 | 53 | 654 |  |
| 99 | clear audit requirements | 48 | +18 | 26/59 | 69 | 655 |  |
| 100 | leave savings profile | 8806 | +8772 | 30/49 | 73 | 683 |  |
| 101 | restore home loans rates | 19 | -7779 | 48/79 | 77 | 707 |  |
| 102 | cold start | 5541 | -12527 | 28/47 | 200 | 313 | 1 errors; start 1291ms |
| 103 | /browse | 18 | +5 | 17/26 | 125 | 489 | boot js-start 2088030, layout-mounted 2088216, hydrated 2088239, splash-hide 2088239, cache-read 2090259, core-ready 2090272, market-core 2090317, manifest 2091694, resolved 2091720, post-refresh-wait 2092494, rows-prepared 2102833, search-index-idle 2102833, detail-filters-idle 2102833, leading-requested 2102833, last-intent 2102833, last-pricing 2103098, leading-scoped 2103639, leading-page 2103639, pricing-ready 2104220, last-rows 2104220, rates-ready 2104439, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 932, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 112, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 39 |
| 104 | /watchlist | 16 | 0 | 12/18 | 61 | 491 |  |
| 105 | /market | 17 | +4 | 11/17 | 65 | 494 |  |
| 106 | /tools | 2703 | +2690 | 21/31 | 350 | 239 | 1 errors |
| 107 | /trends | 14 | -1 | 16/29 | 133 | 226 |  |
| 108 | /search | 23 | +7 | 36/48 | 129 | 523 | boot js-start 2129379, layout-mounted 2129556, hydrated 2129556, splash-hide 2129556, cache-read 2131576, core-ready 2131588, rows-prepared 2131834, search-index-idle 2131834, detail-filters-idle 2131834, last-intent 2131834, manifest 2134891, resolved 2134919, post-refresh-wait 2135406, leading-requested 2155392, last-pricing 2155567, leading-scoped 2156707, leading-page 2156707, pricing-ready 2157390, last-rows 2157390, rates-ready 2157874, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 985, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 34851, filter-yields 11, filter-ms 299, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 25 |
| 109 | /banks | 36 | +24 | 18/25 | 150 | 545 |  |
| 110 | /bank-behaviour | 16 | +2 | 19/29 | 105 | 543 |  |
| 111 | /bank-rates | 21981 | +21969 | 17/25 | 69 | 554 | no settle |
| 112 | /categories | 14 | -2 | 31/41 | 101 | 482 |  |
| 113 | /catalogue | 19 | +7 | 27/38 | 113 | 637 |  |
| 114 | /compare | 4391 | +4378 | 9/16 | 117 | 457 |  |
| 115 | /matches | 14 | +1 | 27/47 | 81 | 459 |  |
| 116 | /calculator | 87 | +75 | 18/26 | 150 | 249 | 1 errors |
| 117 | /projections | 7171 | +7158 | 19/26 | 350 | 272 | 1 errors |
| 118 | /profile | 13 | +1 | 9/23 | 93 | 249 |  |
| 119 | /research | 4426 | +4384 | 17/32 | 65 | 325 |  |
| 120 | /rba | 13 | +1 | 14/24 | 101 | 335 |  |
| 121 | /rba-response | 13 | 0 | 18/31 | 69 | 336 |  |
| 122 | /settings | 15 | +2 | 16/25 | 61 | 347 |  |
| 123 | /about | 14 | +2 | 12/24 | 69 | 342 |  |
| 124 | /terms | 13 | +1 | 13/25 | 57 | 344 |  |
| 125 | /privacy | 13 | +1 |  |  | 343 |  |
| 126 | /third-party-notices | 15 | +3 | 10/24 | 48 | 347 |  |
| 127 | /node | 22322 | +22309 | 20/34 | 150 | 634 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 15 | +3 | 35/48 | 101 | 631 |  |
| 129 | /calculation-receipt | 16 | +4 | 14/23 | 69 | 636 |  |
| 130 | /rate-receipt | 15 | +3 | 7/12 | 53 | 540 |  |
| 131 | warm resume | 747 | -201 | 5/5 | 117 | 654 |  |
| 132 | cold relaunch | 4288 | +125 | 34/45 | 250 | 318 | 1 errors; start 1340ms |
| 133 | about | 13 | 0 | 9/23 | 48 | 308 |  |
| 134 | audit screen | 36 | +2 | 102/226 | 57 | 310 |  |
| 135 | audit 0 min | 0 | 0 | 21/27 | 101 | 685 |  |
| 136 | audit 1 min | 0 | 0 | 860/1024 | 101 | 725 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 513/598 | 97 | 1005 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 176/186 | 93 | 972 | 80 errors |
| 139 | audit 5 min | 0 |  | 908/1095 | 101 | 1064 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 367/453 | 85 | 1178 | 80 errors |
| 141 | audit 8 min | 0 |  | 560/658 | 105 | 1102 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 429/488 | 105 | 1085 | 80 errors |
| 143 | audit 11 min | 0 |  | 182/189 | 93 | 1079 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 397/448 | 113 | 1152 | 80 errors |
| 145 | audit 13 min | 0 | 0 | 553/657 | 97 | 1206 | 80 errors |
| 146 | audit 14 min | 0 | 0 | 359/435 | 97 | 1202 | 80 errors |
| 147 | audit 16 min | 0 |  | 407/509 | 97 | 1249 | 80 errors |
| 148 | audit 17 min | 0 |  | 589/709 | 101 | 1235 | 80 errors |
| 149 | audit 19 min | 0 |  | 91/108 | 48 | 1256 |  |
| 150 | audit 20 min | 0 |  | 105/209 | 65 | 1317 |  |
| 151 | audit finished | 0 | 0 |  |  | 1314 |  |
| 152 | audit result 1 | 0 | 0 | 78/163 | 65 | 1319 |  |
| 153 | audit result 2 | 0 | 0 | 27/55 | 61 | 1313 |  |
| 154 | audit result 3 | 0 | 0 | 29/59 | 61 | 1313 |  |
| 155 | audit result 4 | 0 | 0 | 27/57 | 69 | 1316 |  |
| 156 | audit result 5 | 0 | 0 | 29/56 | 61 | 1314 |  |
| 157 | audit result 6 | 0 | 0 | 17/34 | 48 | 1314 |  |
| 158 | audit result 7 | 0 | 0 | 12/28 | 61 | 1316 |  |
| 159 | audit result 8 | 0 | 0 | 12/28 | 57 | 1314 |  |
| 160 | audit result 9 | 0 | 0 | 13/26 | 44 | 1317 |  |
| 161 | audit result 10 | 0 | 0 | 10/25 | 36 | 1318 |  |
| 162 | audit result 11 | 0 | 0 | 13/27 | 53 | 1316 |  |
| 163 | audit result 12 | 0 | 0 | 11/27 | 65 | 1319 |  |
| 164 | about for debug log | 16 | +1 | 27/57 | 57 | 1331 |  |
| 165 | debug log screen | 16 | +2 | 98/225 | 57 | 1336 |  |
| 166 | debug log uploaded | 0 | 0 | 23/32 | 85 | 1432 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(24129): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-02 14:25:35.861 E/australianrates(18325): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 14:33:43.947 E/australianrates(24129): Not starting debugger since process cannot load the jdwp agent.
```

### 59 search Macquarie
```
01-02 14:35:30.978 E/FrameTracker(24129): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	... 19 more
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.os.Looper.loop(Looper.java:294)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 14:36:01.210 E/unknown:MountItemDispatcher(24129): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 14:37:53.206 E/australianrates(27297): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-02 14:42:51.862 E/australianrates(31019): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-02 14:43:33.400 E/australianrates(31604): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-02 14:45:39.236 E/australianrates( 1184): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-02 14:45:56.186 E/australianrates( 1565): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-02 14:49:14.102 E/australianrates( 4472): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-02 14:50:28.269 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10173.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":247.3,"liveStage:revision:verified:ms":86.9,"liveStage:Core asset:downloaded:ms":225.2,"liveStage:Core asset:hash-verified:ms":17.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":308.5,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":174.8,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":519,"liveStage:Details asset:downloaded:ms":1664.6,"liveStage:Details asset:hash-verified:ms":56.2,"liveStage:Details asset:native-inflated-and-…
01-02 14:50:28.271 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:50:28.271 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:50:28.271 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:50:28.271 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:50:28.271 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:50:28.271 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:50:28.271 E/unknown:ReactNative( 4472): _next@1:597059
```

### 137 audit 3 min
```
01-02 14:52:26.385 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":2445,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1231.6,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1231.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":202.3300319998525,"backgroundSettleMs":791.4,"destinationReadinessMs":202.3,"backgroundTasks":"Product details, Search index availability","backMs":202.4,"firstBackMs":138,"firstBac…
01-02 14:52:26.390 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:52:26.390 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:52:26.390 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:52:26.390 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:52:26.390 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:52:26.390 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:52:26.390 E/unknown:ReactNative( 4472): _next@1:597059
```

### 138 audit 4 min
```
01-02 14:53:53.909 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10017.2,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-18","actionMs":0.2,"preActionWaitMs":666.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backt…
01-02 14:53:53.910 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:53:53.910 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:53:53.910 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:53:53.910 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:53:53.910 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:53:53.910 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:53:53.910 E/unknown:ReactNative( 4472): _next@1:597059
```

### 139 audit 5 min
```
01-02 14:54:43.775 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10013.3,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":674.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retrie…
01-02 14:54:43.777 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:54:43.777 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:54:43.777 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:54:43.777 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:54:43.777 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:54:43.777 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:54:43.777 E/unknown:ReactNative( 4472): _next@1:597059
```

### 140 audit 7 min
```
01-02 14:56:33.905 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1361.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C8810eb55-d713-48ff-8d02-671f1d6896e5%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan%20Investor","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisio…
01-02 14:56:33.906 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:56:33.906 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:56:33.906 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:56:33.906 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:56:33.906 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:56:33.906 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:56:33.906 E/unknown:ReactNative( 4472): _next@1:597059
```

### 141 audit 8 min
```
01-02 14:57:30.001 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":12252.3,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":142,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":134.4,"forwardWorkMs":134.4,"navigationCommitMs":0,"firstReadyFrameMs":134.4,"firstReadyFrameObserved":true,"readinessMs":134.4,"backgroundSettleMs":11975.3,…
01-02 14:57:30.002 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:57:30.002 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:57:30.002 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:57:30.002 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:57:30.002 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:57:30.002 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:57:30.002 E/unknown:ReactNative( 4472): _next@1:597059
```

### 142 audit 10 min
```
01-02 14:59:11.840 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-first-pass.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (first-pass)","kind":"journey","status":"fail","durationMs":10014.5,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":81.6,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":637.9,"firstReadyFrameObserved":false,"readinessMs":9288,"ba…
01-02 14:59:11.841 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 14:59:11.841 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 14:59:11.841 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 14:59:11.841 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 14:59:11.841 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 14:59:11.841 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 14:59:11.841 E/unknown:ReactNative( 4472): _next@1:597059
```

### 143 audit 11 min
```
01-02 15:00:25.027 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10016.4,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":670.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
01-02 15:00:25.029 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:00:25.029 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:00:25.029 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:00:25.029 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:00:25.029 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:00:25.029 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:00:25.029 E/unknown:ReactNative( 4472): _next@1:597059
```

### 144 audit 12 min
```
01-02 15:01:29.305 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10012.2,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":686.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
01-02 15:01:29.315 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:01:29.315 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:01:29.315 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:01:29.315 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:01:29.315 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:01:29.315 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:01:29.315 E/unknown:ReactNative( 4472): _next@1:597059
```

### 145 audit 13 min
```
01-02 15:02:47.596 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.route.compare.compare.dismiss","label":"route.compare: compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":10008.9,"metrics":{"journeyId":"route.compare.compare.dismiss","journeyLabel":"route.compare: compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.compare","semanticActionId":"compare.dismiss","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"2027-01-01:4#Teachers Mutual Bank|8810eb55-d713-48ff-8d02-671f1d6896e5|RESIDENTIAL_MORTGAGES|Your Way Home Loan Investor|23#Mortgage Ezy_public_cdr_mezy_mamoney_com_au|0cb38229-7210-413a-8ecd-a0aef13c4344|RESIDENTIAL_MORTGAGES|Propel Lo Doc","actionMs":341.5,"pr…
01-02 15:02:47.598 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:02:47.598 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:02:47.598 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:02:47.598 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:02:47.598 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:02:47.598 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:02:47.598 E/unknown:ReactNative( 4472): _next@1:597059
```

### 146 audit 14 min
```
01-02 15:03:48.571 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1267.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C8810eb55-d713-48ff-8d02-671f1d6896e5%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan%20Investor","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,…
01-02 15:03:48.573 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:03:48.573 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:03:48.573 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:03:48.573 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:03:48.573 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:03:48.573 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:03:48.573 E/unknown:ReactNative( 4472): _next@1:597059
```

### 147 audit 16 min
```
01-02 15:04:49.121 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1494.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Teachers%20Mutual%20Bank%7C8810eb55-d713-48ff-8d02-671f1d6896e5%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan%20Investor","expectedPath":"/product/Teachers%20Mutual%20Bank%7C8810eb55-d713-48ff-8d02-671f1d6896e5%7CRESIDENTIAL_MORTGAGES%7CYour%20Way%20Home%20Loan%20Investor","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state…
01-02 15:04:49.123 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:04:49.123 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:04:49.123 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:04:49.123 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:04:49.123 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:04:49.123 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:04:49.123 E/unknown:ReactNative( 4472): _next@1:597059
```

### 148 audit 17 min
```
01-02 15:06:08.668 E/ReactNativeJS( 4472): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myejgg96-bbd8105edc44811a","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10019.4,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":45.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":593.3,"firstReadyFrameObserved":false,"rea…
01-02 15:06:08.670 E/unknown:ReactNative( 4472): ?anon_0_@1:3903588
01-02 15:06:08.670 E/unknown:ReactNative( 4472): ?anon_0_@1:3909393
01-02 15:06:08.670 E/unknown:ReactNative( 4472): SyntheticError@1:165012
01-02 15:06:08.670 E/unknown:ReactNative( 4472): Wrapper@1:165527
01-02 15:06:08.670 E/unknown:ReactNative( 4472): _callSuper@1:150393
01-02 15:06:08.670 E/unknown:ReactNative( 4472): _construct@1:165875
01-02 15:06:08.670 E/unknown:ReactNative( 4472): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 8 / 63 | 8 / 495 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4628, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

