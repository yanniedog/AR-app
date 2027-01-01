# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 12 friction, 17 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "clear query and restore results"
- Friction: No reaction for at least 8.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Card access"
- Friction: No reaction for at least 6.7 s after "require PayID"
- Friction: No reaction for at least 6.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 9.0 s after "leave savings profile"
- Slower: Dropped frames 66% to 82% on "open Rates from Market"
- Slower: Dropped frames 57% to 75% on "scroll rates 1"
- Slower: Dropped frames 62% to 78% on "scroll rates 2"
- Slower: "scroll lenders" content 0.8 s to 3.2 s
- Slower: Dropped frames 62% to 80% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 59% to 76% on "open market"
- Slower: "return from bank behaviour" content 2.3 s to 5.5 s
- Slower: Dropped frames 50% to 65% on "return from bank response fact sheet"
- Slower: Dropped frames 57% to 76% on "return from term deposit quote"
- Slower: "clear query and restore results" content 2.8 s to 10.4 s
- Slower: "clear query and restore results" reaction from 2.8 s to at least 4.6 s
- Slower: "require Card access" content 2.6 s to 10.2 s
- Slower: "require Card access" reaction from 2.6 s to at least 4.5 s
- Slower: "reconcile saved savings matches" content 0.0 s to 9.6 s
- Slower: Dropped frames 48% to 65% on "restore audit profile"
- Slower: "leave savings profile" content 2.2 s to 14.8 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 9.0 s

**Initial Rates readiness:** 38.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 9.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #113 /catalogue: 17.6 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #127 /node: 17.7 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #113 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 162 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 19
Baseline 1.0.604
**Audit live: outcome failed | 1008 s | audit log 834746 bytes (audit-log.txt) https://paste.c-net.org/aa3e2a76-2b67-4e44-a6a9-f7c3399d082f | debug log 5754193 bytes read from host https://paste.c-net.org/1e2bbd13-8f5f-ccf2-f30e-a64ab43130e0**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14922 | +3387 | 201/275 | 93 | 566 | 1 errors; start 2819ms |
| 2 | open Rates from Market | 7602 | +4331 | 156/191 | 89 | 605 |  |
| 3 | open product | 50 | +15 | 19/28 | 85 | 636 | boot js-start 1112909, layout-mounted 1113627, cache-read 1113724, hydrated 1113847, splash-hide 1113847, manifest 1115143, resolved 1115194, core-fetched 1121467, core-saved 1122676, browse-ready 1122843, market-core 1123210, details-start 1127920, rows-prepared 1138159, search-index-idle 1138159, detail-filters-idle 1138159, leading-requested 1138159, last-intent 1138159, last-pricing 1138382, leading-scoped 1145222, leading-page 1145222, pricing-ready 1149445, last-rows 1149445, rates-ready 1151449, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10399, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1407, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 422 |
| 4 | scroll product | 882 | +151 | 35/52 | 69 | 633 |  |
| 5 | scroll open fees and features | 726 | +1 | 15/24 | 65 | 664 |  |
| 6 | scroll open eligibility and constraints | 3407 | +2657 | 48/72 | 81 | 722 |  |
| 7 | scroll product sources | 793 | +43 | 37/50 | 89 | 741 |  |
| 8 | scroll past attributes to history | 6547 | +3321 | 36/48 | 85 | 797 |  |
| 9 | back to rates | 2335 | -21 | 45/60 | 85 | 604 |  |
| 10 | scroll rates 1 | 742 | -60 | 18/24 | 89 | 605 |  |
| 11 | scroll rates 2 | 808 | +83 | 18/23 | 101 | 629 |  |
| 12 | scroll rates back | 703 | -1 |  |  | 709 |  |
| 13 | restore rates list after scrolls | 20 | +5 | 13/21 | 65 | 718 |  |
| 14 | open lenders | 11641 | +11603 | 24/26 | 250 | 718 |  |
| 15 | scroll lenders | 779 | +29 | 15/19 | 150 | 722 |  |
| 16 | back from lenders | 46 | +7 | 5/7 | 400 | 728 |  |
| 17 | switch to savings and see a priced account | 68 | +29 | 49/60 | 85 | 742 |  |
| 18 | open savings published catalogue from rates | 49 | +15 | 23/34 | 89 | 736 |  |
| 19 | back from savings catalogue | 52 | +11 | 24/28 | 93 | 757 |  |
| 20 | switch to term deposits and see a priced offer | 3863 | +3826 | 74/93 | 89 | 800 |  |
| 21 | open td published catalogue from rates | 69 | +32 | 24/32 | 150 | 730 |  |
| 22 | back from td catalogue | 48 | +14 | 22/30 | 97 | 743 |  |
| 23 | switch to home loans | 75 | +41 | 6/7 | 150 | 793 |  |
| 24 | open filters | 48 | +11 | 23/25 | 150 | 798 |  |
| 25 | close filters | 56 | +23 | 7/10 | 129 | 806 |  |
| 26 | open market from rates changes | 62 | +22 | 31/40 | 81 | 758 |  |
| 27 | return to rates after changes | 42 | +9 | 16/23 | 93 | 767 |  |
| 28 | open market | 50 | +8 | 25/33 | 97 | 769 |  |
| 29 | open bank behaviour | 53 | +21 | 21/28 | 150 | 773 |  |
| 30 | compare responses to other RBA direction | 734 |  | 25/34 | 85 | 780 |  |
| 31 | return from bank behaviour | 2322 | +2285 | 18/30 | 101 | 782 |  |
| 32 | open bank response fact sheet | 60 | +25 | 39/53 | 85 | 782 |  |
| 33 | verify and dismiss native bank response share | 18 | +5 | 12/17 | 150 | 776 |  |
| 34 | return from bank response fact sheet | 43 | +7 | 15/23 | 69 | 778 |  |
| 35 | open rba | 2800 | +82 | 66/77 | 73 | 792 |  |
| 36 | scroll rba | 781 | -4 | 31/53 | 77 | 785 |  |
| 37 | back from rba | 56 | +13 | 11/18 | 89 | 788 |  |
| 38 | collapse market movers before sharing | 53 | +20 | 9/14 | 77 | 784 |  |
| 39 | open customer benefit ranks | 51 | +21 | 9/14 | 65 | 787 |  |
| 40 | collapse customer benefit before sharing | 45 | +12 | 10/12 | 65 | 785 |  |
| 41 | verify and dismiss native Market changes share | 18 | +5 | 30/50 | 73 | 788 |  |
| 42 | scroll market | 802 | +98 | 26/41 | 77 | 786 |  |
| 43 | open saved | 50 | +16 | 25/38 | 77 | 788 |  |
| 44 | open saved bonus planner | 59 | +26 | 9/13 | 81 | 787 |  |
| 45 | inspect savings switch costs | 61 | +24 | 8/11 | 73 | 788 |  |
| 46 | collapse savings switch costs | 61 | +30 | 9/12 | 57 | 789 |  |
| 47 | return to rates | 44 | +12 | 17/18 | 105 | 806 |  |
| 48 | verify Income Plus rate history | 98 | -2855 | 21/28 | 250 | 369 | 1 errors |
| 49 | start category switch | 72 | +50 | 143/181 | 85 | 398 |  |
| 50 | open term deposits | 7747 | +1482 | 219/290 | 81 | 441 | boot js-start 1620329, layout-mounted 1621078, hydrated 1622142, splash-hide 1622142, cache-read 1623944, core-ready 1623968, manifest 1627863, resolved 1628108, rows-prepared 1633025, search-index-idle 1633025, detail-filters-idle 1633025, leading-requested 1633025, last-intent 1633025, last-pricing 1634233, leading-scoped 1639123, leading-page 1639123, pricing-ready 1640762, last-rows 1640762, rates-ready 1641577, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5271, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 463, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 121 |
| 51 | verify term deposit rates | 736 | -1 | 30/41 | 93 | 438 |  |
| 52 | inspect term deposit quote | 43 | +4 | 20/28 | 89 | 450 |  |
| 53 | return from term deposit quote | 46 | +10 | 16/21 | 81 | 455 |  |
| 54 | restore home loans | 61 | +29 | 18/25 | 69 | 499 |  |
| 55 | start search from rates | 23 | +10 | 21/30 | 73 | 520 |  |
| 56 | open savings search | 3516 | +573 | 105/136 | 85 | 520 |  |
| 57 | inspect savings quote | 47 | +11 | 18/27 | 85 | 522 |  |
| 58 | return from savings quote | 50 | +14 | 13/22 | 81 | 522 |  |
| 59 | search Macquarie | 84 | -8830 | 118/147 | 117 | 537 |  |
| 60 | verify Macquarie result | 2274 | +2260 | 44/57 | 81 | 659 | 1 errors |
| 61 | clear query and restore results | 6791 | +6742 | 42/62 | 77 | 513 |  |
| 62 | return from savings search | 2900 | -100 | 58/76 | 81 | 527 |  |
| 63 | start filter rollback | 23 | +8 | 17/22 | 69 | 583 | 29 errors |
| 64 | open mortgage filter draft | 22319 | +14 | 22/25 | 200 | 645 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 13541 |  | 5/6 | 65 | 653 |  |
| 66 | select fixed in draft | 43 |  | 12/13 | 113 | 625 |  |
| 67 | discard unsaved filter draft | 51 |  | 8/9 | 150 | 634 |  |
| 68 | verify fixed was not applied | 48 |  | 24/27 | 150 | 640 |  |
| 69 | close verified filter draft | 47 |  | 8/9 | 150 | 642 |  |
| 70 | start save from rates | 17 | 0 | 0/1 | 11 | 622 |  |
| 71 | open unsaved rate | 45 | -13 | 14/27 | 85 | 630 |  |
| 72 | save a rate | 47 | +12 | 24/28 | 200 | 623 |  |
| 73 | keep alerts off | 45 | +15 | 4/5 | 150 | 623 |  |
| 74 | leave saved product | 48 | +16 | 13/20 | 77 | 638 |  |
| 75 | restart with a saved rate | 12885 | +3530 | 190/269 | 85 | 314 | 1 errors; start 2900ms |
| 76 | verify saved rate after restart | 47 | +12 | 30/43 | 113 | 308 |  |
| 77 | dismiss update before saved product | 15 | +3 |  |  | 307 |  |
| 78 | open product from saved rates | 40 | +9 | 16/26 | 85 | 605 |  |
| 79 | remove saved rate | 40 | +7 | 9/13 | 53 | 607 |  |
| 80 | leave removed product | 47 | +14 | 15/22 | 77 | 607 |  |
| 81 | follow browse rates recovery | 7986 | +3195 | 211/275 | 89 | 627 |  |
| 82 | start compare from rates | 17 | +5 | 17/28 | 85 | 656 | boot js-start 1896152, layout-mounted 1897094, hydrated 1897380, splash-hide 1897380, cache-read 1904403, core-ready 1904449, market-core 1904871, manifest 1907165, resolved 1907202, post-refresh-wait 1908362, rows-prepared 1966139, search-index-idle 1966139, detail-filters-idle 1966139, leading-requested 1966139, last-intent 1966139, last-pricing 1967262, leading-scoped 1975524, leading-page 1975524, pricing-ready 1979474, last-rows 1979474, rates-ready 1981920, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 52, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11087, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1414, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 416 |
| 83 | enter selection mode | 39 | +3 | 9/12 | 46 | 653 |  |
| 84 | select first comparison rate | 51 | +18 | 11/18 | 57 | 656 |  |
| 85 | select second comparison rate | 45 | +14 | 10/14 | 53 | 662 |  |
| 86 | open two-rate comparison | 41 | +1 | 20/27 | 129 | 674 |  |
| 87 | return from two-rate comparison | 50 | +14 | 20/27 | 97 | 676 |  |
| 88 | open savings profile | 16 | 0 | 13/24 | 77 | 604 |  |
| 89 | open savings features | 40 | -6508 | 23/27 | 150 | 663 |  |
| 90 | require Card access | 6671 | +6640 | 11/14 | 77 | 685 |  |
| 91 | require PayID | 8901 | +2338 | 12/15 | 93 | 579 |  |
| 92 | require Unlimited transactions | 8937 | +2353 | 12/15 | 105 | 581 |  |
| 93 | require Bill payment | 8914 | +2454 | 11/14 | 109 | 684 |  |
| 94 | save four savings features | 9198 | +2683 | 10/14 | 150 | 681 |  |
| 95 | open savings rate kinds | 50 | +18 | 17/22 | 200 | 678 |  |
| 96 | choose ongoing savings | 52 | +13 | 17/21 | 105 | 682 |  |
| 97 | reconcile saved savings matches | 22353 | +22331 | 36/55 | 73 | 693 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 17 | +5 | 15/23 | 73 | 680 |  |
| 99 | clear audit requirements | 47 | +17 | 30/56 | 85 | 681 |  |
| 100 | leave savings profile | 11153 | +11119 | 24/35 | 73 | 692 |  |
| 101 | restore home loans rates | 18 | -7780 | 85/111 | 81 | 713 |  |
| 102 | cold start | 7139 | -10929 | 34/49 | 250 | 305 | 1 errors; start 1599ms |
| 103 | /browse | 33 | +20 | 21/27 | 200 | 498 | boot js-start 2224561, layout-mounted 2224807, hydrated 2224807, splash-hide 2224807, cache-read 2227365, core-ready 2227382, market-core 2227436, manifest 2229437, resolved 2229506, post-refresh-wait 2230341, rows-prepared 2242669, search-index-idle 2242669, detail-filters-idle 2242669, leading-requested 2242669, last-intent 2242669, last-pricing 2243023, leading-scoped 2243857, leading-page 2243857, pricing-ready 2244591, last-rows 2244591, rates-ready 2245206, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1193, filter-runs 2, filter-rows 34851, filter-yields 37, filter-ms 479, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 60 |
| 104 | /watchlist | 23 | +7 | 11/16 | 73 | 491 |  |
| 105 | /market | 23 | +10 | 13/19 | 81 | 494 |  |
| 106 | /tools | 2628 | +2615 | 17/23 | 400 | 211 | 1 errors |
| 107 | /trends | 18 | +3 | 20/32 | 150 | 229 |  |
| 108 | /search | 21 | +5 | 28/45 | 150 | 559 | boot js-start 2269370, layout-mounted 2269546, hydrated 2269731, splash-hide 2269731, cache-read 2271898, core-ready 2271916, rows-prepared 2272203, search-index-idle 2272203, detail-filters-idle 2272203, last-intent 2272203, manifest 2275432, resolved 2275453, post-refresh-wait 2276032, leading-requested 2296437, last-pricing 2296691, leading-scoped 2298140, leading-page 2298140, pricing-ready 2299931, last-rows 2299931, rates-ready 2300232, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1996, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 185, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 34 |
| 109 | /banks | 21 | +9 | 31/38 | 109 | 583 |  |
| 110 | /bank-behaviour | 24 | +10 | 21/27 | 113 | 584 |  |
| 111 | /bank-rates | 4655 | +4643 | 22/32 | 73 | 613 |  |
| 112 | /categories | 21 | +5 | 38/48 | 101 | 645 |  |
| 113 | /catalogue | 22369 | +22357 | 31/39 | 133 | 645 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 114 | /compare | 18 | +5 | 15/19 | 105 | 650 |  |
| 115 | /matches | 4447 | +4434 | 30/47 | 93 | 682 |  |
| 116 | /calculator | 66 | +54 | 20/27 | 200 | 233 | 1 errors |
| 117 | /projections | 7616 | +7603 | 18/22 | 350 | 267 | 1 errors |
| 118 | /profile | 17 | +5 | 13/20 | 133 | 267 |  |
| 119 | /research | 4444 | +4402 | 17/29 | 77 | 310 |  |
| 120 | /rba | 16 | +4 | 14/20 | 150 | 329 |  |
| 121 | /rba-response | 17 | +4 | 22/31 | 73 | 328 |  |
| 122 | /settings | 18 | +5 | 18/28 | 77 | 338 |  |
| 123 | /about | 17 | +5 | 15/24 | 65 | 333 |  |
| 124 | /terms | 16 | +4 | 15/23 | 65 | 335 |  |
| 125 | /privacy | 16 | +4 |  |  | 334 |  |
| 126 | /third-party-notices | 17 | +5 | 13/24 | 65 | 338 |  |
| 127 | /node | 22331 | +22318 | 21/31 | 150 | 632 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 22 | +10 | 35/43 | 125 | 627 |  |
| 129 | /calculation-receipt | 21 | +9 | 14/22 | 69 | 632 |  |
| 130 | /rate-receipt | 23 | +11 | 7/10 | 65 | 635 |  |
| 131 | warm resume | 467 | -481 | 2/3 | 150 | 682 |  |
| 132 | cold relaunch | 6903 | +2740 | 38/52 | 150 | 313 | 1 errors; start 1493ms |
| 133 | about | 16 | +3 | 12/23 | 69 | 309 |  |
| 134 | audit screen | 43 | +9 | 116/221 | 65 | 310 |  |
| 135 | audit 0 min | 0 | 0 | 25/28 | 117 | 682 |  |
| 136 | audit 2 min | 0 |  | 1035/1164 | 113 | 765 | 80 errors |
| 137 | audit 4 min | 0 | 0 | 647/715 | 109 | 1079 | 80 errors |
| 138 | audit 5 min | 0 |  | 901/1017 | 113 | 1252 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 378/434 | 101 | 1179 | 80 errors |
| 140 | audit 8 min | 0 |  | 1004/1138 | 121 | 1226 | 80 errors |
| 141 | audit 10 min | 0 | 0 | 610/687 | 117 | 1214 | 80 errors |
| 142 | audit 11 min | 0 |  | 404/458 | 105 | 1312 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 378/433 | 101 | 1256 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 884/1006 | 117 | 1351 | 80 errors |
| 145 | audit 15 min | 0 | 0 | 256/305 | 42 | 1224 |  |
| 146 | audit 16 min | 0 |  | 21/27 | 81 | 1375 |  |
| 147 | audit finished | 0 | 0 | 100/165 | 69 | 1371 |  |
| 148 | audit result 1 | 0 | 0 | 89/157 | 77 | 1369 |  |
| 149 | audit result 2 | 0 | 0 | 32/50 | 73 | 1360 |  |
| 150 | audit result 3 | 0 | 0 | 31/53 | 73 | 1360 |  |
| 151 | audit result 4 | 0 | 0 | 35/53 | 73 | 1363 |  |
| 152 | audit result 5 | 0 | 0 | 31/53 | 69 | 1361 |  |
| 153 | audit result 6 | 0 | 0 | 21/38 | 61 | 1365 |  |
| 154 | audit result 7 | 0 | 0 | 16/27 | 65 | 1367 |  |
| 155 | audit result 8 | 0 | 0 | 14/26 | 61 | 1365 |  |
| 156 | audit result 9 | 0 | 0 | 16/26 | 57 | 1365 |  |
| 157 | audit result 10 | 0 | 0 | 14/25 | 65 | 1240 |  |
| 158 | audit result 11 | 0 | 0 | 16/27 | 69 | 1200 |  |
| 159 | audit result 12 | 0 | 0 | 12/25 | 57 | 1198 |  |
| 160 | about for debug log | 19 | +4 | 28/50 | 57 | 1202 |  |
| 161 | debug log screen | 18 | +4 | 101/215 | 57 | 1222 |  |
| 162 | debug log uploaded | 0 | 0 | 26/31 | 93 | 1430 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23906): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-01 19:08:29.603 E/australianrates(18127): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 19:16:57.124 E/australianrates(23906): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 19:18:51.758 E/FrameTracker(23906): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	... 19 more
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.os.Looper.loop(Looper.java:294)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 19:19:26.210 E/unknown:MountItemDispatcher(23906): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-01 19:21:32.976 E/australianrates(27184): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-01 19:27:02.093 E/australianrates(31039): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-01 19:27:47.022 E/australianrates(31662): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-01 19:30:05.843 E/australianrates( 1456): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-01 19:30:21.949 E/australianrates( 1839): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-01 19:33:47.021 E/australianrates( 4695): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 2 min
```
01-01 19:35:07.425 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12795.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":252.1,"liveStage:revision:verified:ms":66.9,"liveStage:Core asset:downloaded:ms":299.1,"liveStage:Core asset:hash-verified:ms":16.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":325,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":229.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":610.6,"liveStage:Details asset:downloaded:ms":2085.8,"liveStage:Details asset:hash-verified:ms":53.4,"liveStage:Details asset:native-inflated-and-…
01-01 19:35:07.427 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:35:07.427 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:35:07.427 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:35:07.427 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:35:07.427 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:35:07.427 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:35:07.427 E/unknown:ReactNative( 4695): _next@1:597059
```

### 137 audit 4 min
```
01-01 19:37:33.786 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"journey-outlook-warm","label":"Outlook (warm)","kind":"journey","status":"fail","durationMs":1536.1,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":737.9,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"outlook","journeyLabel":"Outlook","iteration":"warm","expectedPath":"/research","expectedSurface":"outlook.dashboard","navigationKind":"stack","forwardMs":737.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":291.28148699970916,"backgroundSettleMs":561.3,"destinationReadinessMs":291.3,"backgroundTasks":"RBA calendar, Bank response analysis, Bank history","backMs":34.4,"firstBackMs":34.4,"firstBackDestination":"/performance-audit","originReadinessMs":0.4,"back…
01-01 19:37:33.795 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:37:33.795 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:37:33.795 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:37:33.795 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:37:33.795 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:37:33.795 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:37:33.795 E/unknown:ReactNative( 4695): _next@1:597059
```

### 138 audit 5 min
```
01-01 19:39:14.571 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10021.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":84.2,"preActionWaitMs":657.1,"preActionQuietWindowReused":false,"preAc…
01-01 19:39:14.573 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:39:14.573 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:39:14.573 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:39:14.573 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:39:14.573 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:39:14.573 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:39:14.573 E/unknown:ReactNative( 4695): _next@1:597059
```

### 139 audit 6 min
```
01-01 19:40:41.113 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1399.6,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore…
01-01 19:40:41.114 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:40:41.114 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:40:41.114 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:40:41.114 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:40:41.114 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:40:41.114 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:40:41.114 E/unknown:ReactNative( 4695): _next@1:597059
```

### 140 audit 8 min
```
01-01 19:41:26.953 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":8345.9,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":282.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":66.1,"forwardWorkMs":66.1,"navigationCommitMs":0.1,"firstReadyFrameMs":66.1,"firstReadyFrameObserved":true,"readinessMs":66.1,"backgroundSettleMs":7996,"rea…
01-01 19:41:26.954 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:41:26.954 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:41:26.954 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:41:26.954 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:41:26.954 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:41:26.954 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:41:26.954 E/unknown:ReactNative( 4695): _next@1:597059
```

### 141 audit 10 min
```
01-01 19:43:31.946 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":1550,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-12","actionMs":0.2,"preActionWaitMs":1.5,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validati…
01-01 19:43:31.948 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:43:31.948 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:43:31.948 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:43:31.948 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:43:31.948 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:43:31.948 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:43:31.948 E/unknown:ReactNative( 4695): _next@1:597059
```

### 142 audit 11 min
```
01-01 19:45:17.462 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-repeat.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (repeat)","kind":"journey","status":"fail","durationMs":1868.8,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":769,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries…
01-01 19:45:17.464 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:45:17.464 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:45:17.464 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:45:17.464 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:45:17.464 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:45:17.464 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:45:17.464 E/unknown:ReactNative( 4695): _next@1:597059
```

### 143 audit 12 min
```
01-01 19:45:59.629 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1317.4,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"action…
01-01 19:45:59.631 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:45:59.631 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:45:59.631 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:45:59.631 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:45:59.631 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:45:59.631 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:45:59.631 E/unknown:ReactNative( 4695): _next@1:597059
```

### 144 audit 13 min
```
01-01 19:46:55.796 E/ReactNativeJS( 4695): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myde6lt6-ca059c9cef7089d1","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1734.3,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cfb63c550-4efb-4f07-91c8-948e51edb409%7CTERM_DEPOSITS%7CNAB%20Farm%20Management%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRev…
01-01 19:46:55.797 E/unknown:ReactNative( 4695): ?anon_0_@1:3903588
01-01 19:46:55.797 E/unknown:ReactNative( 4695): ?anon_0_@1:3909393
01-01 19:46:55.797 E/unknown:ReactNative( 4695): SyntheticError@1:165012
01-01 19:46:55.797 E/unknown:ReactNative( 4695): Wrapper@1:165527
01-01 19:46:55.797 E/unknown:ReactNative( 4695): _callSuper@1:150393
01-01 19:46:55.797 E/unknown:ReactNative( 4695): _construct@1:165875
01-01 19:46:55.797 E/unknown:ReactNative( 4695): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 8 / 63 | 8 / 495 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 259, bank response unavailable 20
CDR values within rate type and published term: value present 4437, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

