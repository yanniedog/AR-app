# App explorer: 1.0.587 (643)

**Real-use session ATTENTION vs 1.0.575: 0 broken, 5 friction, 3 slower**

- Friction: No reaction for at least 4.9 s after "scroll rates back"
- Friction: No reaction for at least 5.3 s after "scroll lenders"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "back from lenders" content 2.5 s to 4.8 s
- Slower: "inspect savings quote" content 3.4 s to 7.6 s
- Slower: "return from two-rate comparison" content 2.6 s to 4.6 s

**Initial Rates readiness:** 29.1 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 11.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #129 /node: 17.0 s loading capture window · loading samples at least 15.0 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #129 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-20

Mode full | 162 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 20
Baseline 1.0.575
**Audit live: outcome failed | 802 s | audit log 872698 bytes (audit-log.txt) https://paste.c-net.org/544c4f7c-68b7-0294-b62f-4a508c8f9a26 | debug log 5982077 bytes read from host https://paste.c-net.org/44f5cf04-09ce-faad-14e1-4a55e2a83b40**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 10270 | -9240 | 87/206 | 65 | 657 | 1 errors; start 1830ms |
| 2 | open Rates from Market | 8922 | +2629 | 134/314 | 57 | 730 | boot js-start 752632, layout-mounted 753058, cache-read 753110, hydrated 753316, splash-hide 753316, manifest 754366, resolved 754400, core-fetched 757427, core-saved 757858, browse-ready 757912, market-core 758060, details-start 760757, rows-prepared 772459, search-index-idle 772459, detail-filters-idle 772459, leading-requested 772459, last-intent 772459, last-pricing 772736, leading-scoped 780044, leading-page 780044, pricing-ready 780888, last-rows 780888, rates-ready 781713, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7679, filter-runs 2, filter-rows 37458, filter-yields 17, filter-ms 547, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 181 |
| 3 | open product | 27 | -19 | 12/27 | 57 | 742 |  |
| 4 | scroll product | 720 | -96 | 20/63 | 53 | 742 |  |
| 5 | scroll open fees and features | 5423 | +4673 | 45/117 | 57 | 794 |  |
| 6 | scroll open eligibility and constraints | 767 | +15 | 19/68 | 57 | 966 |  |
| 7 | scroll product sources | 737 | -51 | 18/69 | 61 | 932 |  |
| 8 | scroll past attributes to history | 764 | +26 | 21/65 | 61 | 979 |  |
| 9 | back to rates | 30 | -13 | 29/78 | 61 | 657 |  |
| 10 | scroll rates 1 | 751 | -7 | 28/59 | 57 | 694 |  |
| 11 | scroll rates 2 | 769 | +14 | 16/34 | 48 | 836 |  |
| 12 | scroll rates back | 693 | -3 |  |  | 803 |  |
| 13 | restore rates list after scrolls | 10 | -10 | 15/47 | 42 | 816 |  |
| 14 | open lenders | 26 | -23 | 22/28 | 150 | 808 |  |
| 15 | scroll lenders | 784 | -106 | 22/27 | 101 | 806 |  |
| 16 | back from lenders | 2174 | +2132 | 8/11 | 81 | 808 |  |
| 17 | switch to savings and see a priced account | 32 | -23 | 21/52 | 61 | 823 |  |
| 18 | open savings published catalogue from rates | 28 | -34 | 16/41 | 65 | 819 |  |
| 19 | back from savings catalogue | 28 | -20 | 17/34 | 85 | 837 |  |
| 20 | switch to term deposits and see a priced offer | 2668 | +2607 | 34/75 | 61 | 882 |  |
| 21 | open td published catalogue from rates | 29 | -21 | 21/41 | 77 | 863 |  |
| 22 | back from td catalogue | 29 | -16 | 21/36 | 69 | 900 |  |
| 23 | switch to home loans | 32 | -2353 | 6/12 | 77 | 947 |  |
| 24 | open filters | 29 | -21 | 24/32 | 101 | 929 |  |
| 25 | close filters | 26 | -23 | 9/9 | 150 | 927 |  |
| 26 | open market from rates changes | 29 | -35 | 23/65 | 57 | 934 |  |
| 27 | return to rates after changes | 29 | -16 | 13/26 | 97 | 937 |  |
| 28 | open market | 29 | -18 | 13/32 | 65 | 938 |  |
| 29 | open bank behaviour | 34 | -23 | 16/39 | 93 | 951 |  |
| 30 | compare responses to cuts | 34 | -14 | 4/16 | 32 | 949 |  |
| 31 | return from bank behaviour | 30 | -21 | 14/34 | 69 | 947 |  |
| 32 | open bank response fact sheet | 35 | -25 | 18/43 | 73 | 951 |  |
| 33 | verify and dismiss native bank response share | 11 | -5 | 9/22 | 101 | 948 |  |
| 34 | return from bank response fact sheet | 29 | -17 | 10/27 | 53 | 950 |  |
| 35 | open rba | 2455 | -377 | 36/107 | 46 | 968 |  |
| 36 | scroll rba | 748 | -88 | 19/68 | 57 | 961 |  |
| 37 | back from rba | 35 | -10 | 7/21 | 48 | 962 |  |
| 38 | collapse market movers before sharing | 34 | -40 | 6/16 | 40 | 959 |  |
| 39 | open customer benefit ranks | 27 | -32 | 5/16 | 48 | 961 |  |
| 40 | collapse customer benefit before sharing | 34 | -15 | 4/16 | 32 | 961 |  |
| 41 | verify and dismiss native Market changes share | 10 | -10 | 20/64 | 61 | 962 |  |
| 42 | scroll market | 723 | -82 | 17/57 | 57 | 961 |  |
| 43 | open saved | 26 | -21 | 13/34 | 65 | 963 |  |
| 44 | open saved bonus planner | 27 | -55 | 6/15 | 44 | 962 |  |
| 45 | inspect savings switch costs | 31 | -93 | 8/14 | 48 | 963 |  |
| 46 | collapse savings switch costs | 31 | -81 | 7/15 | 48 | 963 |  |
| 47 | return to rates | 31 | -19 | 13/23 | 81 | 971 |  |
| 48 | verify Income Plus rate history | 57 | -53 | 19/35 | 150 | 657 | 1 errors |
| 49 | start category switch | 55 | -33 | 92/220 | 61 | 458 | boot js-start 1206470, layout-mounted 1207008, hydrated 1207220, splash-hide 1207220, cache-read 1209154, core-ready 1209169, manifest 1213033, resolved 1213119, rows-prepared 1214954, search-index-idle 1214954, detail-filters-idle 1214954, leading-requested 1214954, last-intent 1214954, last-pricing 1215897, leading-scoped 1219652, leading-page 1219652, pricing-ready 1220167, last-rows 1220167, rates-ready 1220504, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3789, filter-runs 1, filter-rows 12686, filter-yields 2, filter-ms 146, sort-runs 1, sort-rows 2128, sort-yields 1, sort-ms 80 |
| 50 | open term deposits | 5513 | -758 | 72/196 | 57 | 496 |  |
| 51 | verify term deposit rates | 744 | -43 | 25/54 | 61 | 495 |  |
| 52 | inspect term deposit quote | 31 | -2351 | 17/35 | 57 | 503 |  |
| 53 | return from term deposit quote | 29 | -22 | 10/25 | 53 | 510 |  |
| 54 | restore home loans | 28 | -4046 | 10/30 | 65 | 548 |  |
| 55 | start search from rates | 11 | -5 | 12/21 | 48 | 583 |  |
| 56 | open savings search | 102 | +51 | 35/81 | 65 | 514 |  |
| 57 | inspect savings quote | 4310 | +4255 | 12/30 | 65 | 612 |  |
| 58 | return from savings quote | 28 | -26 | 10/26 | 53 | 617 |  |
| 59 | search Macquarie | 138 | +14 | 53/68 | 109 | 640 |  |
| 60 | verify Macquarie result | 12 | -8 | 13/15 | 16 | 628 | 1 errors |
| 61 | clear query and restore results | 46 | -3 | 15/30 | 48 | 648 |  |
| 62 | return from savings search | 2707 | +2653 | 38/89 | 57 | 627 |  |
| 63 | start filter rollback | 14 | -4 | 14/28 | 32 | 652 | 29 errors |
| 64 | open mortgage filter draft | 31 | -28 | 20/29 | 121 | 651 |  |
| 65 | select fixed in draft | 30 | -12 | 11/16 | 57 | 656 |  |
| 66 | discard unsaved filter draft | 28 | -17 | 7/9 | 97 | 667 |  |
| 67 | verify fixed was not applied | 27 | -23 | 20/27 | 129 | 667 |  |
| 68 | close verified filter draft | 29 | -23 | 9/10 | 150 | 665 |  |
| 69 | start save from rates | 9 | -9 | 1/1 | 16 | 663 |  |
| 70 | open unsaved rate | 36 | -20 | 12/32 | 61 | 678 |  |
| 71 | save a rate | 28 | -25 | 22/29 | 150 | 671 |  |
| 72 | keep alerts off | 37 | -13 | 4/4 | 150 | 670 |  |
| 73 | leave saved product | 33 | -24 | 10/25 | 65 | 679 |  |
| 74 | restart with a saved rate | 5596 | -5240 | 59/145 | 77 | 326 | 1 errors; start 1687ms |
| 75 | verify saved rate after restart | 29 | -21 | 19/50 | 61 | 331 |  |
| 76 | dismiss update before saved product | 11 | -6 |  |  | 314 |  |
| 77 | open product from saved rates | 30 | -27 | 13/28 | 69 | 678 |  |
| 78 | remove saved rate | 28 | -20 | 4/15 | 46 | 682 |  |
| 79 | leave removed product | 31 | -6893 | 13/27 | 65 | 683 |  |
| 80 | follow browse rates recovery | 8488 | +3545 | 145/324 | 61 | 716 | boot js-start 1392732, layout-mounted 1393094, hydrated 1393336, splash-hide 1393336, cache-read 1396367, core-ready 1396399, market-core 1396498, manifest 1397643, resolved 1397665, post-refresh-wait 1398244, rows-prepared 1451692, search-index-idle 1451692, detail-filters-idle 1451692, leading-requested 1451692, last-intent 1451692, last-pricing 1452445, leading-scoped 1459565, leading-page 1459565, pricing-ready 1460394, last-rows 1460394, rates-ready 1461140, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7353, filter-runs 2, filter-rows 37458, filter-yields 15, filter-ms 469, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 178 |
| 81 | start compare from rates | 13 | -7 | 11/27 | 57 | 742 |  |
| 82 | enter selection mode | 38 | -2 | 7/17 | 48 | 738 |  |
| 83 | select first comparison rate | 27 | -2448 | 7/14 | 44 | 743 |  |
| 84 | select second comparison rate | 36 | -7 | 30/74 | 57 | 697 |  |
| 85 | open two-rate comparison | 31 | -15 | 20/39 | 81 | 848 |  |
| 86 | return from two-rate comparison | 2187 | +2140 | 20/34 | 65 | 660 |  |
| 87 | open savings profile | 9 | -8 | 7/29 | 46 | 646 |  |
| 88 | open savings features | 24 | -53 | 23/27 | 150 | 638 |  |
| 89 | require Card access | 29 | -55 | 10/17 | 57 | 647 |  |
| 90 | require PayID | 27 | -6641 | 10/16 | 81 | 640 |  |
| 91 | require Unlimited transactions | 6387 | -4859 | 10/16 | 65 | 665 |  |
| 92 | require Bill payment | 27 | -11307 | 10/16 | 48 | 652 |  |
| 93 | save four savings features | 29 | -11172 | 11/15 | 89 | 649 |  |
| 94 | open savings rate kinds | 27 | -22 | 22/28 | 129 | 649 |  |
| 95 | choose ongoing savings | 28 | -59 | 10/17 | 117 | 724 |  |
| 96 | reconcile saved savings matches | 13 | -3 | 23/62 | 57 | 739 |  |
| 97 | narrow saved accounts to an empty search | 75 | -6689 | 68/96 | 109 | 749 |  |
| 98 | reset empty savings view | 35 | -22 | 12/18 | 36 | 758 |  |
| 99 | open a priced matching account | 28 | -21 | 17/33 | 53 | 773 | 1 errors |
| 100 | restore audit profile | 11 | -5 | 9/28 | 46 | 776 |  |
| 101 | clear audit requirements | 29 | -13 | 17/67 | 53 | 776 |  |
| 102 | leave savings profile | 40 | -11119 | 11/27 | 61 | 784 |  |
| 103 | restore home loans rates | 6757 | +6661 | 126/311 | 61 | 602 | 1 errors; boot js-start 1626689, layout-mounted 1626887, hydrated 1627107, splash-hide 1627107, cache-read 1630728, core-ready 1630760, rows-prepared 1631297, search-index-idle 1631297, detail-filters-idle 1631297, leading-requested 1631297, last-pricing 1631297, leading-scoped 1633899, leading-page 1633899, pricing-ready 1634333, last-rows 1634333, rates-ready 1634484, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2550, filter-runs 1, filter-rows 12686, filter-yields 3, filter-ms 66, sort-runs 1, sort-rows 2128, sort-yields 1, sort-ms 18 |
| 104 | cold start | 1225 | -3434 | 26/54 | 117 | 324 | 1 errors; start 892ms |
| 105 | /browse | 12 | -8 | 16/27 | 89 | 699 | boot js-start 1642885, layout-mounted 1642997, hydrated 1643048, splash-hide 1643048, cache-read 1644429, core-ready 1644440, market-core 1644474, manifest 1645384, resolved 1645483, post-refresh-wait 1645747, rows-prepared 1655662, search-index-idle 1655662, detail-filters-idle 1655662, leading-requested 1655662, last-intent 1655662, last-pricing 1655912, leading-scoped 1656435, leading-page 1656435, pricing-ready 1656719, last-rows 1656719, rates-ready 1656901, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 585, filter-runs 2, filter-rows 37458, filter-yields 19, filter-ms 100, sort-runs 1, sort-rows 2128, sort-yields 3, sort-ms 33 |
| 106 | /watchlist | 13 | -4 | 7/19 | 53 | 706 |  |
| 107 | /market | 13 | -2200 | 8/18 | 40 | 710 |  |
| 108 | /tools | 5921 | +3152 | 16/31 | 200 | 277 | 1 errors |
| 109 | /trends | 10 | -5 | 13/34 | 53 | 272 |  |
| 110 | /search | 14 | -13 | 28/41 | 101 | 501 | boot js-start 1680300, layout-mounted 1680416, hydrated 1680416, splash-hide 1680416, cache-read 1681950, core-ready 1681961, rows-prepared 1682142, search-index-idle 1682142, detail-filters-idle 1682142, last-intent 1682142, manifest 1685378, resolved 1685397, post-refresh-wait 1685743, leading-requested 1706748, last-pricing 1706829, leading-scoped 1707787, leading-page 1707787, pricing-ready 1708148, last-rows 1708148, rates-ready 1708336, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1093, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 2, filter-rows 37458, filter-yields 4, filter-ms 85, sort-runs 1, sort-rows 2128, sort-yields 1, sort-ms 28 |
| 111 | /banks | 10 | -9 | 23/39 | 97 | 521 |  |
| 112 | /bank-behaviour | 10 | -6 | 25/38 | 73 | 532 |  |
| 113 | /bank-rates | 13 | -22 | 15/32 | 48 | 554 |  |
| 114 | /categories | 12 | -8 | 24/43 | 81 | 588 |  |
| 115 | /catalogue | 2146 | +2130 | 24/45 | 65 | 515 |  |
| 116 | /compare | 13 | -2308 | 12/17 | 77 | 526 |  |
| 117 | /matches | 11 | -7 | 27/61 | 61 | 538 |  |
| 118 | /calculator | 80 | -107 | 15/28 | 150 | 277 | 1 errors |
| 119 | /projections | 6588 | -1446 | 14/33 | 250 | 297 | 2 errors |
| 120 | /profile | 10 | -6 | 6/27 | 38 | 253 |  |
| 121 | /research | 2182 | -89 | 15/32 | 48 | 338 |  |
| 122 | /rba | 10 | -4 | 4/24 | 81 | 348 |  |
| 123 | /rba-response | 10 | -5 | 13/34 | 53 | 348 |  |
| 124 | /settings | 10 | -7 | 10/28 | 53 | 356 |  |
| 125 | /about | 11 | -7 | 8/28 | 48 | 354 |  |
| 126 | /terms | 10 | -8 | 8/28 | 48 | 355 |  |
| 127 | /privacy | 10 | -8 |  |  | 354 |  |
| 128 | /third-party-notices | 10 | -6 | 8/28 | 46 | 359 |  |
| 129 | /node | 22251 | +19976 | 18/35 | 97 | 720 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 130 | /passthrough | 13 | -10 | 32/62 | 73 | 714 |  |
| 131 | /calculation-receipt | 13 | -6 | 9/25 | 48 | 605 |  |
| 132 | /rate-receipt | 10 | -7 | 4/11 | 48 | 728 |  |
| 133 | warm resume | 772 | +446 | 4/5 | 117 | 733 |  |
| 134 | cold relaunch | 1133 | -3598 | 24/48 | 150 | 329 | 1 errors; start 968ms |
| 135 | about | 11 | -7 | 7/24 | 61 | 329 |  |
| 136 | audit screen | 25 | -14 | 47/264 | 34 | 320 |  |
| 137 | audit 0 min | 0 | 0 | 16/25 | 77 | 795 |  |
| 138 | audit 2 min | 0 | 0 | 1208/1636 | 85 | 1143 | 80 errors |
| 139 | audit 4 min | 0 | 0 | 802/1082 | 85 | 1210 | 80 errors |
| 140 | audit 5 min | 0 | 0 | 183/261 | 77 | 1256 | 57 errors |
| 141 | audit 6 min | 0 |  | 738/994 | 85 | 1297 | 80 errors |
| 142 | audit 7 min | 0 | 0 | 777/1043 | 85 | 1276 | 80 errors |
| 143 | audit 9 min | 0 | 0 | 312/417 | 77 | 1410 | 80 errors |
| 144 | audit 10 min | 0 | 0 | 654/892 | 85 | 1389 | 80 errors |
| 145 | audit 11 min | 0 |  | 181/255 | 32 | 1418 | 80 errors |
| 146 | audit 12 min | 0 | 0 | 80/110 | 48 | 1441 |  |
| 147 | audit finished | 0 | 0 | 69/245 | 48 | 1436 |  |
| 148 | audit result 1 | 0 | 0 | 44/204 | 46 | 1427 |  |
| 149 | audit result 2 | 0 | 0 | 14/70 | 42 | 1420 |  |
| 150 | audit result 3 | 0 | 0 | 15/69 | 48 | 1420 |  |
| 151 | audit result 4 | 0 | 0 | 17/68 | 48 | 1424 |  |
| 152 | audit result 5 | 0 | 0 | 15/66 | 48 | 1421 |  |
| 153 | audit result 6 | 0 | 0 | 9/41 | 42 | 1424 |  |
| 154 | audit result 7 | 0 | 0 | 8/30 | 36 | 1422 |  |
| 155 | audit result 8 | 0 | 0 | 8/31 | 42 | 1422 |  |
| 156 | audit result 9 | 0 | 0 | 8/32 | 32 | 1425 |  |
| 157 | audit result 10 | 0 | 0 | 7/32 | 44 | 1423 |  |
| 158 | audit result 11 | 0 | 0 | 7/34 | 34 | 1426 |  |
| 159 | audit result 12 | 0 | 0 | 7/33 | 40 | 1424 |  |
| 160 | about for debug log | 11 | -6 | 12/61 | 32 | 1454 |  |
| 161 | debug log screen | 14 | -9 | 48/259 | 32 | 1448 |  |
| 162 | debug log uploaded | 0 | 0 | 20/31 | 53 | 1435 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(21407): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 18:34:55.926 E/australianrates(15459): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 18:42:29.758 E/australianrates(21407): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 18:44:10.023 E/FrameTracker(21407): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	... 19 more
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at B3.h.doFrame(SourceFile:1)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.os.Looper.loop(Looper.java:294)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 18:44:29.130 E/unknown:MountItemDispatcher(21407): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 18:45:36.142 E/australianrates(24205): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-19 18:48:56.188 E/FrameTracker(24205): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-19 18:49:29.891 E/australianrates(27551): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold start
```
12-19 18:49:46.793 E/australianrates(27814): Not starting debugger since process cannot load the jdwp agent.
```

### 108 /tools
```
12-19 18:50:24.260 E/australianrates(28393): Not starting debugger since process cannot load the jdwp agent.
```

### 118 /calculator
```
12-19 18:52:09.050 E/australianrates(29861): Not starting debugger since process cannot load the jdwp agent.
```

### 119 /projections
```
12-19 18:52:22.716 E/australianrates(30122): Not starting debugger since process cannot load the jdwp agent.
12-19 18:52:23.536 E/unknown:StateWrapperImpl(30122): Race between StateWrapperImpl destruction and updateState
```

### 134 cold relaunch
```
12-19 18:55:29.731 E/australianrates(32601): Not starting debugger since process cannot load the jdwp agent.
```

### 138 audit 2 min
```
12-19 18:56:38.103 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8253.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":298.9,"liveStage:revision:verified:ms":50.1,"liveStage:Core asset:downloaded:ms":168.8,"liveStage:Core asset:hash-verified:ms":14.1,"liveStage:Core asset:native-inflated-and-text-decoded:ms":212.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":132,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":401,"liveStage:Details asset:downloaded:ms":1354.4,"liveStage:Details asset:hash-verified:ms":44.3,"liveStage:Details asset:native-inflated-and-text-…
12-19 18:56:38.104 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 18:56:38.104 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 18:56:38.104 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 18:56:38.104 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 18:56:38.104 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 18:56:38.104 E/unknown:ReactNative(32601): _construct@1:167114
12-19 18:56:38.104 E/unknown:ReactNative(32601): _next@1:598254
```

### 139 audit 4 min
```
12-19 18:59:17.013 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (first-pass)","kind":"journey","status":"fail","durationMs":8176.1,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":244.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":7248.5,"forwardWorkMs":7248.5,"navigationCommitMs":290.4,"firstReadyFrameMs":69…
12-19 18:59:17.014 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 18:59:17.014 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 18:59:17.014 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 18:59:17.014 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 18:59:17.014 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 18:59:17.014 E/unknown:ReactNative(32601): _construct@1:167114
12-19 18:59:17.014 E/unknown:ReactNative(32601): _next@1:598254
```

### 140 audit 5 min
```
12-19 19:00:48.613 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-first-pass.route.moves.moves.open","label":"route.moves: moves.open (first-pass)","kind":"journey","status":"fail","durationMs":1313.5,"metrics":{"journeyId":"route.moves.moves.open","journeyLabel":"route.moves: moves.open","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.open","depth":0,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":186.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":480.3,"forwardWorkMs":480.3,"navigationCommitMs":0,"firstReadyFrameMs":480.3,"firstReadyFrameObserved":true,"readinessMs":480.3,"backgroundS…
12-19 19:00:48.614 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:00:48.614 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 19:00:48.614 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:00:48.614 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:00:48.614 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:00:48.614 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:00:48.614 E/unknown:ReactNative(32601): _next@1:598254
```

### 141 audit 6 min
```
12-19 19:01:19.347 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.3,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-19 19:01:19.348 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:01:19.348 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 19:01:19.348 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:01:19.348 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:01:19.348 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:01:19.348 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:01:19.348 E/unknown:ReactNative(32601): _next@1:598254
```

### 142 audit 7 min
```
12-19 19:02:45.130 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-repeat.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (repeat)","kind":"journey","status":"fail","durationMs":2118,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":451.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1011.5,"forwardWorkMs":1011.5,"navigationCommitMs":763.2,"firstReadyFrameMs":248.3,"firstReadyFrameObserved":true,"readinessMs":248.3…
12-19 19:02:45.131 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:02:45.131 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 19:02:45.131 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:02:45.131 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:02:45.131 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:02:45.131 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:02:45.131 E/unknown:ReactNative(32601): _next@1:598254
```

### 143 audit 9 min
```
12-19 19:04:29.347 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1283.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Tyro%20Payments%7Ca072f9d4-082b-4d23-8ddc-d9db7d88d417%7CTERM_DEPOSITS%7C30%20Day%20Business%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionA…
12-19 19:04:29.368 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:04:29.368 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 19:04:29.368 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:04:29.368 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:04:29.368 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:04:29.368 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:04:29.368 E/unknown:ReactNative(32601): _next@1:598254
```

### 144 audit 10 min
```
12-19 19:05:12.164 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.3,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 19:05:12.164 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:05:12.164 E/unknown:ReactNative(32601): ?anon_0_@1:3962523
12-19 19:05:12.164 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:05:12.164 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:05:12.164 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:05:12.164 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:05:12.164 E/unknown:ReactNative(32601): _next@1:598254
```

### 145 audit 11 min
```
12-19 19:06:32.608 E/ReactNativeJS(32601): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxus35bg-da0d865ad38f9975","check":{"id":"external-link-79","kind":"network","status":"fail","durationMs":0.2467600000090897,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.athena.com.au","destinationPath":"/features"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-19 19:06:32.609 E/unknown:ReactNative(32601): ?anon_0_@1:3956718
12-19 19:06:32.609 E/unknown:ReactNative(32601): ?anon_0_@1:3966140
12-19 19:06:32.609 E/unknown:ReactNative(32601): SyntheticError@1:166251
12-19 19:06:32.609 E/unknown:ReactNative(32601): Wrapper@1:166766
12-19 19:06:32.609 E/unknown:ReactNative(32601): _callSuper@1:151630
12-19 19:06:32.609 E/unknown:ReactNative(32601): _construct@1:167114
12-19 19:06:32.609 E/unknown:ReactNative(32601): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-20-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1859 |
| Savings | 6 / 98 | 6 / 726 |
| TD | 8 / 84 | 8 / 626 |

Visible tier observations: matched 67, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 346
CDR values within rate type and published term: value present 5260, retail scope differs 9, retail scope unverified 15, source payment conflict 24, retail payment corroborated 24, source payment unverified 431, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

