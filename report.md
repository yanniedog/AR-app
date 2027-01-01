# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 11 friction, 6 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 19.6 s loading capture window · loading samples at least 17.6 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 57% to 75% on "scroll rates 1"
- Slower: Dropped frames 48% to 69% on "open product from saved rates"
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 12.5 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.6 s

**Initial Rates readiness:** 32.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 7.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #127 /node: 17.4 s loading capture window · loading samples at least 15.4 s apart · 20.2 s without confirming that loading cleared
- #111 /bank-rates: 19.6 s loading capture window · loading samples at least 17.6 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 165 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 23
Baseline 1.0.604
**Audit live: outcome failed | 1086 s | audit log 828178 bytes (audit-log.txt) https://paste.c-net.org/3dcda576-de16-3bcb-5963-a63d80967114 | debug log 5683202 bytes read from host https://paste.c-net.org/13720859-2aaf-b147-ba4a-be97219808be**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12897 | +1362 | 180/277 | 81 | 574 | 1 errors; start 2625ms |
| 2 | open Rates from Market | 5842 | +2571 | 106/150 | 81 | 618 |  |
| 3 | open product | 36 | +1 | 15/25 | 81 | 636 | boot js-start 1009791, layout-mounted 1010251, cache-read 1010461, hydrated 1010815, splash-hide 1010815, manifest 1011877, resolved 1011913, core-fetched 1017269, core-saved 1018478, browse-ready 1018597, market-core 1018702, details-start 1022272, rows-prepared 1033027, search-index-idle 1033027, detail-filters-idle 1033027, leading-requested 1033027, last-intent 1033027, last-pricing 1033359, leading-scoped 1037826, leading-page 1037826, pricing-ready 1040543, last-rows 1040543, rates-ready 1042062, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6520, filter-runs 2, filter-rows 34851, filter-yields 21, filter-ms 1104, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 276 |
| 4 | scroll product | 743 | +12 | 13/27 | 57 | 638 |  |
| 5 | scroll open fees and features | 755 | +30 | 32/53 | 65 | 677 |  |
| 6 | scroll open eligibility and constraints | 803 | +53 | 46/83 | 81 | 705 |  |
| 7 | scroll product sources | 8672 | +7922 | 33/52 | 73 | 791 |  |
| 8 | scroll past attributes to history | 816 | -2410 | 33/68 | 73 | 858 |  |
| 9 | back to rates | 38 | -2318 | 47/69 | 81 | 612 |  |
| 10 | scroll rates 1 | 815 | +13 | 39/52 | 81 | 623 |  |
| 11 | scroll rates 2 | 831 | +106 | 20/35 | 101 | 701 |  |
| 12 | scroll rates back | 706 | +2 |  |  | 706 |  |
| 13 | restore rates list after scrolls | 15 | 0 | 15/25 | 65 | 752 |  |
| 14 | open lenders | 52 | +14 | 17/20 | 150 | 717 |  |
| 15 | scroll lenders | 851 | +101 | 19/21 | 121 | 731 |  |
| 16 | back from lenders | 41 | +2 | 7/8 | 150 | 726 |  |
| 17 | switch to savings and see a priced account | 54 | +15 | 24/32 | 73 | 737 |  |
| 18 | open savings published catalogue from rates | 40 | +6 | 23/36 | 109 | 732 |  |
| 19 | back from savings catalogue | 43 | +2 | 18/33 | 97 | 751 |  |
| 20 | switch to term deposits and see a priced offer | 3494 | +3457 | 57/87 | 69 | 796 |  |
| 21 | open td published catalogue from rates | 40 | +3 | 26/38 | 85 | 786 |  |
| 22 | back from td catalogue | 40 | +6 | 20/32 | 93 | 812 |  |
| 23 | switch to home loans | 51 | +17 | 8/11 | 105 | 815 |  |
| 24 | open filters | 39 | +2 | 22/25 | 150 | 805 |  |
| 25 | close filters | 35 | +2 | 6/9 | 150 | 774 |  |
| 26 | open market from rates changes | 48 | +8 | 27/42 | 65 | 766 |  |
| 27 | return to rates after changes | 35 | +2 | 18/26 | 109 | 779 |  |
| 28 | open market | 45 | +3 | 21/30 | 101 | 782 |  |
| 29 | open bank behaviour | 36 | +4 | 21/30 | 117 | 790 |  |
| 30 | compare responses to other RBA direction | 809 |  | 22/37 | 77 | 803 |  |
| 31 | return from bank behaviour | 46 | +9 | 21/32 | 77 | 788 |  |
| 32 | open bank response fact sheet | 40 | +5 | 28/49 | 77 | 796 |  |
| 33 | verify and dismiss native bank response share | 13 | 0 | 7/11 | 133 | 789 |  |
| 34 | return from bank response fact sheet | 40 | +4 | 13/25 | 65 | 792 |  |
| 35 | open rba | 2586 | -132 | 54/78 | 57 | 805 |  |
| 36 | scroll rba | 746 | -39 | 32/53 | 73 | 799 |  |
| 37 | back from rba | 40 | -3 | 10/19 | 97 | 801 |  |
| 38 | collapse market movers before sharing | 50 | +17 | 7/13 | 48 | 797 |  |
| 39 | open customer benefit ranks | 61 | +31 | 9/14 | 65 | 800 |  |
| 40 | collapse customer benefit before sharing | 38 | +5 | 7/15 | 48 | 798 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 35/59 | 69 | 801 |  |
| 42 | scroll market | 764 | +60 | 25/41 | 81 | 799 |  |
| 43 | open saved | 41 | +7 | 20/32 | 89 | 801 |  |
| 44 | open saved bonus planner | 35 | +2 | 7/12 | 44 | 800 |  |
| 45 | inspect savings switch costs | 38 | +1 | 5/11 | 93 | 801 |  |
| 46 | collapse savings switch costs | 38 | +7 | 7/12 | 53 | 801 |  |
| 47 | return to rates | 56 | +24 | 19/28 | 101 | 818 |  |
| 48 | verify Income Plus rate history | 2916 | -37 | 20/29 | 350 | 418 | 1 errors |
| 49 | start category switch | 29 | +7 | 79/124 | 77 | 420 | boot js-start 1487350, layout-mounted 1488027, hydrated 1488431, splash-hide 1488431, cache-read 1490968, core-ready 1490988, manifest 1494974, resolved 1494993, rows-prepared 1500109, search-index-idle 1500109, detail-filters-idle 1500109, leading-requested 1500109, last-intent 1500109, last-pricing 1501056, leading-scoped 1503582, leading-page 1503582, pricing-ready 1504827, last-rows 1504827, rates-ready 1505501, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2927, filter-runs 2, filter-rows 34851, filter-yields 5, filter-ms 437, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 96 |
| 50 | open term deposits | 9021 | +2756 | 181/265 | 73 | 471 |  |
| 51 | verify term deposit rates | 726 | -11 | 29/41 | 69 | 468 |  |
| 52 | inspect term deposit quote | 42 | +3 | 20/32 | 65 | 480 |  |
| 53 | return from term deposit quote | 42 | +6 | 15/24 | 69 | 486 |  |
| 54 | restore home loans | 38 | +6 | 20/29 | 85 | 530 |  |
| 55 | start search from rates | 16 | +3 | 13/20 | 65 | 554 |  |
| 56 | open savings search | 3202 | +259 | 64/97 | 77 | 573 |  |
| 57 | inspect savings quote | 46 | +10 | 21/35 | 89 | 641 |  |
| 58 | return from savings quote | 8898 | +8862 | 25/40 | 77 | 475 |  |
| 59 | search Macquarie | 107 | -8807 | 59/75 | 150 | 490 |  |
| 60 | verify Macquarie result | 30 | +16 | 14/15 | 16 | 480 | 2 errors |
| 61 | clear query and restore results | 2447 | +2398 | 34/52 | 73 | 499 |  |
| 62 | return from savings search | 3521 | +521 | 59/87 | 69 | 584 |  |
| 63 | start filter rollback | 17 | +2 | 15/24 | 61 | 643 | 29 errors |
| 64 | open mortgage filter draft | 22328 | +23 | 23/24 | 150 | 624 | no settle |
| 65 | open mortgage filter draft again | 2486 |  | 4/6 | 53 | 633 |  |
| 66 | select fixed in draft | 39 |  | 12/14 | 150 | 639 |  |
| 67 | discard unsaved filter draft | 45 |  | 9/9 | 200 | 648 |  |
| 68 | verify fixed was not applied | 43 |  | 18/22 | 200 | 655 |  |
| 69 | close verified filter draft | 46 |  | 7/10 | 150 | 629 |  |
| 70 | start save from rates | 17 | 0 | 0/1 | 11 | 636 |  |
| 71 | open unsaved rate | 58 | 0 | 18/28 | 73 | 650 |  |
| 72 | save a rate | 52 | +17 | 22/25 | 200 | 642 |  |
| 73 | keep alerts off | 33 | +3 | 5/6 | 150 | 642 |  |
| 74 | leave saved product | 37 | +5 | 15/20 | 89 | 656 |  |
| 75 | restart with a saved rate | 9804 | +449 | 82/126 | 105 | 317 | 1 errors; start 3174ms |
| 76 | verify saved rate after restart | 51 | +16 | 23/36 | 150 | 313 |  |
| 77 | dismiss update before saved product | 15 | +3 |  |  | 297 |  |
| 78 | open product from saved rates | 51 | +20 | 18/26 | 85 | 506 |  |
| 79 | remove saved rate | 44 | +11 | 8/11 | 65 | 474 |  |
| 80 | leave removed product | 36 | +3 | 15/22 | 69 | 474 |  |
| 81 | follow browse rates recovery | 6812 | +2021 | 123/185 | 77 | 501 |  |
| 82 | start compare from rates | 19 | +7 | 21/30 | 77 | 521 | boot js-start 1743953, layout-mounted 1744415, hydrated 1744987, splash-hide 1744987, cache-read 1747571, core-ready 1747621, market-core 1747895, manifest 1749597, resolved 1749754, post-refresh-wait 1750817, rows-prepared 1807708, search-index-idle 1807708, detail-filters-idle 1807708, leading-requested 1807708, last-intent 1807708, last-pricing 1808726, leading-scoped 1813271, leading-page 1813271, pricing-ready 1816162, last-rows 1816162, rates-ready 1817817, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6279, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 1124, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 375 |
| 83 | enter selection mode | 39 | +3 | 13/18 | 53 | 524 |  |
| 84 | select first comparison rate | 37 | +4 | 10/17 | 48 | 528 |  |
| 85 | select second comparison rate | 43 | +12 | 11/16 | 57 | 534 |  |
| 86 | open two-rate comparison | 35 | -5 | 19/33 | 101 | 553 |  |
| 87 | return from two-rate comparison | 35 | -1 | 20/30 | 93 | 634 |  |
| 88 | open savings profile | 14 | -2 | 12/26 | 69 | 721 |  |
| 89 | open savings features | 43 | -6505 | 22/25 | 200 | 710 |  |
| 90 | require Card access | 33 | +2 | 12/15 | 73 | 728 |  |
| 91 | require PayID | 6593 | +30 | 12/16 | 73 | 564 |  |
| 92 | require Unlimited transactions | 6529 | -55 | 12/16 | 93 | 605 |  |
| 93 | require Bill payment | 6649 | +189 | 12/16 | 85 | 685 |  |
| 94 | save four savings features | 6530 | +15 | 13/14 | 117 | 686 |  |
| 95 | open savings rate kinds | 43 | +11 | 21/26 | 150 | 679 |  |
| 96 | choose ongoing savings | 38 | -1 | 15/19 | 121 | 671 |  |
| 97 | reconcile saved savings matches | 22284 | +22262 | 31/50 | 73 | 659 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 15 | +3 | 13/25 | 65 | 665 |  |
| 99 | clear audit requirements | 49 | +19 | 26/57 | 69 | 665 |  |
| 100 | leave savings profile | 8785 | +8751 | 24/35 | 73 | 696 |  |
| 101 | restore home loans rates | 17 | -7781 | 47/72 | 77 | 723 |  |
| 102 | cold start | 4225 | -13843 | 29/42 | 200 | 318 | 1 errors; start 1235ms |
| 103 | /browse | 18 | +5 | 17/26 | 117 | 620 | boot js-start 2042527, layout-mounted 2042705, hydrated 2042791, splash-hide 2042791, cache-read 2044655, core-ready 2044668, market-core 2044714, manifest 2046093, resolved 2046110, post-refresh-wait 2046864, rows-prepared 2057155, search-index-idle 2057155, detail-filters-idle 2057155, leading-requested 2057155, last-intent 2057155, last-pricing 2057413, leading-scoped 2058069, leading-page 2058069, pricing-ready 2058631, last-rows 2058631, rates-ready 2058845, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 844, filter-runs 2, filter-rows 34851, filter-yields 20, filter-ms 114, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 38 |
| 104 | /watchlist | 17 | +1 | 11/17 | 81 | 622 |  |
| 105 | /market | 19 | +6 | 13/17 | 69 | 624 |  |
| 106 | /tools | 2808 | +2795 | 19/29 | 400 | 256 | 1 errors |
| 107 | /trends | 15 | 0 | 15/31 | 65 | 227 |  |
| 108 | /search | 23 | +7 | 33/48 | 150 | 522 | boot js-start 2083609, layout-mounted 2083783, hydrated 2083784, splash-hide 2083784, cache-read 2085907, core-ready 2085921, rows-prepared 2086168, search-index-idle 2086168, detail-filters-idle 2086168, last-intent 2086168, manifest 2089233, resolved 2089257, post-refresh-wait 2089763, leading-requested 2109553, last-pricing 2109715, leading-scoped 2110742, leading-page 2110742, pricing-ready 2111277, last-rows 2111277, rates-ready 2111457, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1150, pricing-yields 9, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 69, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 23 |
| 109 | /banks | 21 | +9 | 26/35 | 129 | 545 |  |
| 110 | /bank-behaviour | 17 | +3 | 20/29 | 125 | 543 |  |
| 111 | /bank-rates | 21790 | +21778 | 12/24 | 65 | 555 | no settle |
| 112 | /categories | 17 | +1 | 32/40 | 97 | 627 |  |
| 113 | /catalogue | 2167 | +2155 | 31/44 | 105 | 657 |  |
| 114 | /compare | 4393 | +4380 | 14/19 | 101 | 485 |  |
| 115 | /matches | 14 | +1 | 31/50 | 81 | 468 |  |
| 116 | /calculator | 112 | +100 | 21/28 | 250 | 250 | 1 errors |
| 117 | /projections | 7174 | +7161 | 20/25 | 350 | 257 | 1 errors |
| 118 | /profile | 14 | +2 | 12/22 | 81 | 259 |  |
| 119 | /research | 4362 | +4320 | 18/30 | 81 | 309 |  |
| 120 | /rba | 14 | +2 | 13/24 | 109 | 331 |  |
| 121 | /rba-response | 12 | -1 | 23/35 | 65 | 338 |  |
| 122 | /settings | 14 | +1 | 15/28 | 57 | 341 |  |
| 123 | /about | 13 | +1 | 11/24 | 44 | 338 |  |
| 124 | /terms | 14 | +2 | 12/23 | 57 | 338 |  |
| 125 | /privacy | 12 | 0 |  |  | 337 |  |
| 126 | /third-party-notices | 13 | +1 | 11/25 | 61 | 340 |  |
| 127 | /node | 22299 | +22286 | 22/34 | 133 | 623 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 16 | +4 | 33/47 | 97 | 633 |  |
| 129 | /calculation-receipt | 16 | +4 | 15/25 | 69 | 637 |  |
| 130 | /rate-receipt | 15 | +3 | 7/13 | 53 | 686 |  |
| 131 | warm resume | 989 | +41 | 4/4 | 81 | 662 | start 504ms |
| 132 | cold relaunch | 5439 | +1276 | 30/50 | 250 | 319 | 1 errors; start 1273ms |
| 133 | about | 12 | -1 | 9/23 | 61 | 304 |  |
| 134 | audit screen | 34 | 0 | 95/231 | 57 | 310 |  |
| 135 | audit 0 min | 0 | 0 | 20/24 | 97 | 688 |  |
| 136 | audit 1 min | 0 | 0 | 700/833 | 101 | 723 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 591/698 | 101 | 1015 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 524/609 | 105 | 1001 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 447/541 | 93 | 1097 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 335/410 | 89 | 1080 | 76 errors |
| 141 | audit 8 min | 0 |  | 394/491 | 101 | 1142 | 80 errors |
| 142 | audit 9 min | 0 | 0 | 478/550 | 105 | 1142 | 80 errors |
| 143 | audit 10 min | 0 | 0 | 141/152 | 101 | 1119 | 80 errors |
| 144 | audit 11 min | 0 |  | 802/958 | 101 | 1217 | 80 errors |
| 145 | audit 12 min | 0 | 0 | 380/471 | 97 | 1201 | 80 errors |
| 146 | audit 13 min | 0 | 0 | 106/123 | 101 | 1241 | 57 errors |
| 147 | audit 15 min | 0 | 0 | 506/603 | 97 | 1192 | 80 errors |
| 148 | audit 16 min | 0 |  | 441/548 | 93 | 1255 | 80 errors |
| 149 | audit 17 min | 0 |  | 21/30 | 73 | 1236 |  |
| 150 | audit finished | 0 | 0 | 76/153 | 65 | 1255 |  |
| 151 | audit result 1 | 0 | 0 | 67/140 | 61 | 1254 |  |
| 152 | audit result 2 | 0 | 0 | 26/55 | 65 | 1249 |  |
| 153 | audit result 3 | 0 | 0 | 29/59 | 69 | 1250 |  |
| 154 | audit result 4 | 0 | 0 | 29/54 | 73 | 1252 |  |
| 155 | audit result 5 | 0 | 0 | 29/57 | 65 | 1249 |  |
| 156 | audit result 6 | 0 | 0 | 17/32 | 65 | 1249 |  |
| 157 | audit result 7 | 0 | 0 | 12/28 | 53 | 1252 |  |
| 158 | audit result 8 | 0 | 0 | 11/27 | 48 | 1250 |  |
| 159 | audit result 9 | 0 | 0 | 13/27 | 57 | 1253 |  |
| 160 | audit result 10 | 0 | 0 | 13/28 | 57 | 1254 |  |
| 161 | audit result 11 | 0 | 0 | 12/27 | 65 | 1252 |  |
| 162 | audit result 12 | 0 | 0 | 13/28 | 57 | 1254 |  |
| 163 | about for debug log | 15 | 0 | 29/55 | 61 | 1265 |  |
| 164 | debug log screen | 21 | +7 | 93/231 | 53 | 1269 |  |
| 165 | debug log uploaded | 0 | 0 | 24/29 | 85 | 1352 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23750): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-01 22:08:18.386 E/australianrates(17974): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 22:16:16.273 E/australianrates(23750): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 22:18:14.142 E/FrameTracker(23750): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
01-01 22:18:15.974 E/FrameTracker(23750): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	... 19 more
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.os.Looper.loop(Looper.java:294)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 22:18:39.841 E/unknown:MountItemDispatcher(23750): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-01 22:20:32.365 E/australianrates(27014): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-01 22:25:31.973 E/australianrates(30859): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-01 22:26:13.183 E/australianrates(31463): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-01 22:28:19.154 E/australianrates( 1002): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-01 22:28:35.795 E/australianrates( 1486): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-01 22:31:53.602 E/australianrates( 4398): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-01 22:33:07.479 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10153.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":238.1,"liveStage:revision:verified:ms":50.3,"liveStage:Core asset:downloaded:ms":283.2,"liveStage:Core asset:hash-verified:ms":15.8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":310.2,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":181.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":516.1,"liveStage:Details asset:downloaded:ms":1650.3,"liveStage:Details asset:hash-verified:ms":46.9,"liveStage:Details asset:native-inflated-…
01-01 22:33:07.481 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:33:07.481 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:33:07.481 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:33:07.481 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:33:07.481 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:33:07.481 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:33:07.481 E/unknown:ReactNative( 4398): _next@1:597059
```

### 137 audit 3 min
```
01-01 22:34:56.152 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"journey-rates-warm","label":"Rates (warm)","kind":"journey","status":"fail","durationMs":2739.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1562.7,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates","journeyLabel":"Rates","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1562.7,"firstReadyFrameObserved":true,"firstReadyFrameMs":285.2807689998299,"backgroundSettleMs":795.4,"destinationReadinessMs":285.3,"backgroundTasks":"Product details, Search index availability","backMs":209.5,"firstBackMs":147.9,"firstBackDestination":"/market","originReadine…
01-01 22:34:56.154 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:34:56.154 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:34:56.154 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:34:56.154 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:34:56.154 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:34:56.154 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:34:56.154 E/unknown:ReactNative( 4398): _next@1:597059
```

### 138 audit 4 min
```
01-01 22:36:29.433 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":7513.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-18","actionMs":0.2,"preActionWaitMs":661.7,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtr…
01-01 22:36:29.434 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:36:29.434 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:36:29.434 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:36:29.434 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:36:29.434 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:36:29.434 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:36:29.434 E/unknown:ReactNative( 4398): _next@1:597059
```

### 139 audit 6 min
```
01-01 22:37:50.679 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-first-pass.route.product-calculation.product.open","label":"route.product-calculation: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1547.5,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":413.5,"avoidableWaitMs":0,"minimumJustifiedActions"…
01-01 22:37:50.681 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:37:50.681 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:37:50.681 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:37:50.681 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:37:50.681 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:37:50.681 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:37:50.681 E/unknown:ReactNative( 4398): _next@1:597059
```

### 140 audit 7 min
```
01-01 22:38:36.587 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1265.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"acti…
01-01 22:38:36.589 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:38:36.589 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:38:36.589 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:38:36.589 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:38:36.589 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:38:36.589 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:38:36.589 E/unknown:ReactNative( 4398): _next@1:597059
```

### 141 audit 8 min
```
01-01 22:39:34.780 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1400.2,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-3","renderRevisionA…
01-01 22:39:34.781 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:39:34.781 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:39:34.781 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:39:34.781 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:39:34.781 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:39:34.781 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:39:34.781 E/unknown:ReactNative( 4398): _next@1:597059
```

### 142 audit 9 min
```
01-01 22:40:53.065 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-first-pass.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (first-pass)","kind":"journey","status":"fail","durationMs":10015.6,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":89,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":990.7,"firstReadyFrameObserved":…
01-01 22:40:53.067 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:40:53.067 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:40:53.067 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:40:53.067 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:40:53.067 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:40:53.067 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:40:53.067 E/unknown:ReactNative( 4398): _next@1:597059
```

### 143 audit 10 min
```
01-01 22:42:25.181 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10019.2,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":665.1,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
01-01 22:42:25.183 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:42:25.183 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:42:25.183 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:42:25.183 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:42:25.183 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:42:25.183 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:42:25.183 E/unknown:ReactNative( 4398): _next@1:597059
```

### 144 audit 11 min
```
01-01 22:43:07.402 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":6165,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-11","actionMs":0.2,"preActionWaitMs":663.8,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validat…
01-01 22:43:07.403 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:43:07.403 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:43:07.403 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:43:07.403 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:43:07.403 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:43:07.403 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:43:07.403 E/unknown:ReactNative( 4398): _next@1:597059
```

### 145 audit 12 min
```
01-01 22:44:55.746 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.sample.catalogue.5.product.open","label":"sample.catalogue.5: product.open (repeat)","kind":"journey","status":"fail","durationMs":1731.2,"metrics":{"journeyId":"sample.catalogue.5.product.open","journeyLabel":"sample.catalogue.5: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Summerland%20Bank%7C3%7CTRANS_AND_SAVINGS_ACCOUNTS%7CiSave%20Online","expectedPath":"/product/Summerland%20Bank%7C3%7CTRANS_AND_SAVINGS_ACCOUNTS%7CiSave%20Online","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":531.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":…
01-01 22:44:55.747 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:44:55.747 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:44:55.747 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:44:55.747 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:44:55.747 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:44:55.747 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:44:55.747 E/unknown:ReactNative( 4398): _next@1:597059
```

### 146 audit 13 min
```
01-01 22:46:05.629 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1533.4,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedPath":"/product/Tiimely%20Home%7C4faad27c-8cea-44d1-89d0-f6351abafa5e%7CRESIDENTIAL_MORTGAGES%7CTiimely%20Basic%20Home%20Loan","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state…
01-01 22:46:05.631 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:46:05.631 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:46:05.631 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:46:05.631 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:46:05.631 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:46:05.631 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:46:05.631 E/unknown:ReactNative( 4398): _next@1:597059
```

### 147 audit 15 min
```
01-01 22:46:25.429 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (repeat)","kind":"journey","status":"fail","durationMs":7783.6,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"compare.table","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"renderRevisionBefore":"2027-01-01:29#Tiimely Home|4faad27c-8cea-44d1-89d0-f6351abafa5e|RESIDENTIAL_MORTGAGES|Tiimely Basic Home Loan|8#MyState Bank|fb4d69dc-3c6f-4881-b119-e7ef24574402|RESIDENTIAL_MORTGAGES|Basic Variable Loan","actionMs":68.2,"preActionWaitMs":0…
01-01 22:46:25.430 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:46:25.430 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:46:25.430 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:46:25.430 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:46:25.430 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:46:25.430 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:46:25.430 E/unknown:ReactNative( 4398): _next@1:597059
```

### 148 audit 16 min
```
01-01 22:47:54.312 E/ReactNativeJS( 4398): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydkjkvg-a92aa15e20934e77","check":{"id":"deep-repeat.redirect.tools.redirect.tools.verify","label":"redirect.tools: redirect.tools.verify (repeat)","kind":"journey","status":"fail","durationMs":3580,"metrics":{"journeyId":"redirect.tools.redirect.tools.verify","journeyLabel":"redirect.tools: redirect.tools.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.tools","semanticActionId":"redirect.tools.verify","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":103.5,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1206.4,"forwardWorkMs":1206.4,"navigationCommitMs":1205.7,"firstReadyFrameMs":0.7,"firstRe…
01-01 22:47:54.314 E/unknown:ReactNative( 4398): ?anon_0_@1:3903588
01-01 22:47:54.314 E/unknown:ReactNative( 4398): ?anon_0_@1:3909393
01-01 22:47:54.314 E/unknown:ReactNative( 4398): SyntheticError@1:165012
01-01 22:47:54.314 E/unknown:ReactNative( 4398): Wrapper@1:165527
01-01 22:47:54.314 E/unknown:ReactNative( 4398): _callSuper@1:150393
01-01 22:47:54.314 E/unknown:ReactNative( 4398): _construct@1:165875
01-01 22:47:54.314 E/unknown:ReactNative( 4398): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4628, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

