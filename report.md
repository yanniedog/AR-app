# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 5 broken, 12 friction, 16 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: 15.2 s loading capture window · loading samples at least 9.0 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "clear query and restore results"
- Friction: No reaction for at least 8.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Card access"
- Friction: No reaction for at least 6.7 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 52% to 68% on "scroll open eligibility and constraints"
- Slower: "scroll past attributes to history" content 3.1 s to 5.7 s
- Slower: Dropped frames 57% to 73% on "scroll rates 1"
- Slower: "scroll lenders" content 0.8 s to 3.4 s
- Slower: "return from bank behaviour" content 2.3 s to 6.7 s
- Slower: Dropped frames 50% to 67% on "return from bank response fact sheet"
- Slower: Dropped frames 58% to 74% on "scroll market"
- Slower: Dropped frames 60% to 76% on "verify term deposit rates"
- Slower: "search Macquarie" content 2.2 s to 3.8 s
- Slower: "clear query and restore results" content 2.8 s to 10.2 s
- Slower: "clear query and restore results" reaction from 2.8 s to at least 4.6 s
- Slower: "require Card access" content 2.6 s to 10.1 s
- Slower: "require Card access" reaction from 2.6 s to at least 4.5 s
- Slower: "reconcile saved savings matches" content 0.0 s to 9.7 s
- Slower: "leave savings profile" content 2.2 s to 14.5 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 8.9 s

**Initial Rates readiness:** 36.1 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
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

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #127 /node: 17.6 s loading capture window · loading samples at least 15.6 s apart · 20.3 s without confirming that loading cleared
- #113 /catalogue: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #113 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 162 steps | crashes 0 | step failures 3 | settle timeouts 4 | steps with JS/native errors 19
Baseline 1.0.604
**Audit live: outcome failed | 968 s | audit log 828286 bytes (audit-log.txt) https://paste.c-net.org/0178f572-523c-c7ff-0e0c-feabfb478ad2 | debug log 5691017 bytes read from host https://paste.c-net.org/68f1d88f-0e80-40a3-59f8-67a14d73913e**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14065 | +2530 | 192/254 | 89 | 447 | 1 errors; start 2637ms |
| 2 | open Rates from Market | 4338 | +1067 | 108/146 | 85 | 483 |  |
| 3 | open product | 43 | +8 | 18/27 | 97 | 513 | boot js-start 1073706, layout-mounted 1074407, cache-read 1074659, hydrated 1074992, splash-hide 1074992, manifest 1076269, resolved 1076348, core-fetched 1082361, core-saved 1083339, browse-ready 1083393, market-core 1083539, details-start 1088134, rows-prepared 1098256, search-index-idle 1098256, detail-filters-idle 1098256, leading-requested 1098256, last-intent 1098256, last-pricing 1098455, leading-scoped 1103395, leading-page 1103395, pricing-ready 1107709, last-rows 1107709, rates-ready 1109757, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8737, filter-runs 2, filter-rows 34851, filter-yields 27, filter-ms 1462, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 412 |
| 4 | scroll product | 722 | -9 | 30/49 | 73 | 510 |  |
| 5 | scroll open fees and features | 769 | +44 | 31/50 | 73 | 542 |  |
| 6 | scroll open eligibility and constraints | 3376 | +2626 | 40/59 | 85 | 602 |  |
| 7 | scroll product sources | 869 | +119 | 26/40 | 81 | 613 |  |
| 8 | scroll past attributes to history | 5834 | +2608 | 42/53 | 85 | 804 |  |
| 9 | back to rates | 2333 | -23 | 50/70 | 85 | 604 |  |
| 10 | scroll rates 1 | 774 | -28 | 33/45 | 93 | 594 |  |
| 11 | scroll rates 2 | 810 | +85 | 22/34 | 85 | 651 |  |
| 12 | scroll rates back | 707 | +3 |  |  | 677 |  |
| 13 | restore rates list after scrolls | 17 | +2 | 18/27 | 65 | 710 |  |
| 14 | open lenders | 10616 | +10578 | 29/30 | 250 | 706 |  |
| 15 | scroll lenders | 843 | +93 | 25/26 | 133 | 712 |  |
| 16 | back from lenders | 54 | +15 | 5/5 | 150 | 718 |  |
| 17 | switch to savings and see a priced account | 57 | +18 | 35/47 | 85 | 730 |  |
| 18 | open savings published catalogue from rates | 42 | +8 | 21/33 | 101 | 726 |  |
| 19 | back from savings catalogue | 41 | 0 | 21/28 | 121 | 691 |  |
| 20 | switch to term deposits and see a priced offer | 3924 | +3887 | 79/109 | 77 | 731 |  |
| 21 | open td published catalogue from rates | 50 | +13 | 23/36 | 97 | 723 |  |
| 22 | back from td catalogue | 49 | +15 | 21/31 | 101 | 747 |  |
| 23 | switch to home loans | 44 | +10 | 7/11 | 150 | 802 |  |
| 24 | open filters | 61 | +24 | 24/26 | 150 | 810 |  |
| 25 | close filters | 67 | +34 | 6/9 | 200 | 786 |  |
| 26 | open market from rates changes | 50 | +10 | 29/43 | 81 | 762 |  |
| 27 | return to rates after changes | 46 | +13 | 19/26 | 129 | 774 |  |
| 28 | open market | 45 | +3 | 20/28 | 109 | 776 |  |
| 29 | open bank behaviour | 43 | +11 | 25/32 | 89 | 779 |  |
| 30 | compare responses to other RBA direction | 738 |  | 25/33 | 77 | 782 |  |
| 31 | return from bank behaviour | 4499 | +4462 | 21/28 | 109 | 793 |  |
| 32 | open bank response fact sheet | 51 | +16 | 36/53 | 81 | 789 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 11/20 | 150 | 783 |  |
| 34 | return from bank response fact sheet | 38 | +2 | 16/24 | 73 | 786 |  |
| 35 | open rba | 2671 | -47 | 51/67 | 65 | 799 |  |
| 36 | scroll rba | 758 | -27 | 31/50 | 69 | 793 |  |
| 37 | back from rba | 48 | +5 | 11/19 | 97 | 796 |  |
| 38 | collapse market movers before sharing | 41 | +8 | 9/14 | 69 | 792 |  |
| 39 | open customer benefit ranks | 51 | +21 | 11/15 | 65 | 794 |  |
| 40 | collapse customer benefit before sharing | 45 | +12 | 9/14 | 57 | 792 |  |
| 41 | verify and dismiss native Market changes share | 15 | +2 | 34/54 | 77 | 795 |  |
| 42 | scroll market | 748 | +44 | 28/38 | 81 | 793 |  |
| 43 | open saved | 39 | +5 | 21/34 | 89 | 795 |  |
| 44 | open saved bonus planner | 39 | +6 | 8/13 | 53 | 794 |  |
| 45 | inspect savings switch costs | 75 | +38 | 8/13 | 65 | 795 |  |
| 46 | collapse savings switch costs | 39 | +8 | 9/13 | 57 | 795 |  |
| 47 | return to rates | 42 | +10 | 16/21 | 97 | 810 |  |
| 48 | verify Income Plus rate history | 2852 | -101 | 23/32 | 250 | 369 | 1 errors |
| 49 | start category switch | 83 | +61 | 179/232 | 85 | 393 |  |
| 50 | open term deposits | 4785 | -1480 | 145/186 | 85 | 429 | boot js-start 1569328, layout-mounted 1569938, hydrated 1570930, splash-hide 1570930, cache-read 1572903, core-ready 1572928, manifest 1576515, resolved 1576551, rows-prepared 1581638, search-index-idle 1581638, detail-filters-idle 1581638, leading-requested 1581638, last-intent 1581638, last-pricing 1582844, leading-scoped 1590074, leading-page 1590074, pricing-ready 1592454, last-rows 1592454, rates-ready 1600058, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7400, filter-runs 2, filter-rows 16101, filter-yields 10, filter-cancels 1, filter-ms 4901, sort-runs 1, sort-rows 1813, sort-yields 2, sort-ms 818 |
| 51 | verify term deposit rates | 912 | +175 | 19/25 | 125 | 427 |  |
| 52 | inspect term deposit quote | 40 | +1 | 19/28 | 85 | 439 |  |
| 53 | return from term deposit quote | 47 | +11 | 15/21 | 77 | 445 |  |
| 54 | restore home loans | 20152 | +20120 | 413/535 | 85 | 483 | 1 UI dump failures |
| 55 | start search from rates | 16 | +3 | 18/25 | 65 | 540 |  |
| 56 | open savings search | 4069 | +1126 | 105/147 | 81 | 514 |  |
| 57 | inspect savings quote | 50 | +14 | 23/32 | 81 | 512 |  |
| 58 | return from savings quote | 50 | +14 | 14/20 | 77 | 512 |  |
| 59 | search Macquarie | 130 | -8784 | 136/169 | 101 | 525 |  |
| 60 | verify Macquarie result | 3039 | +3025 | 41/55 | 77 | 490 | 1 errors |
| 61 | clear query and restore results | 6895 | +6846 | 49/63 | 81 | 512 |  |
| 62 | return from savings search | 3901 | +901 | 73/95 | 89 | 596 |  |
| 63 | start filter rollback | 20 | +5 | 21/31 | 69 | 624 | 29 errors |
| 64 | open mortgage filter draft | 22399 | +94 | 22/24 | 250 | 606 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 14442 |  | 5/6 | 32 | 633 |  |
| 66 | select fixed in draft | 40 |  | 12/14 | 109 | 637 |  |
| 67 | discard unsaved filter draft | 46 |  | 9/10 | 150 | 612 |  |
| 68 | verify fixed was not applied | 56 |  | 21/25 | 150 | 616 |  |
| 69 | close verified filter draft | 39 |  | 7/8 | 250 | 618 |  |
| 70 | start save from rates | 23 | +6 | 1/1 | 16 | 627 |  |
| 71 | open unsaved rate | 56 | -2 | 18/28 | 85 | 642 |  |
| 72 | save a rate | 49 | +14 | 20/22 | 250 | 634 |  |
| 73 | keep alerts off | 37 | +7 | 4/4 | 150 | 634 |  |
| 74 | leave saved product | 41 | +9 | 14/19 | 117 | 632 |  |
| 75 | restart with a saved rate | 9731 | +376 | 109/151 | 89 | 309 | 1 errors; start 2988ms |
| 76 | verify saved rate after restart | 46 | +11 | 19/33 | 150 | 320 |  |
| 77 | dismiss update before saved product | 15 | +3 |  |  | 302 |  |
| 78 | open product from saved rates | 41 | +10 | 15/25 | 81 | 606 |  |
| 79 | remove saved rate | 40 | +7 | 9/16 | 53 | 604 |  |
| 80 | leave removed product | 49 | +16 | 16/22 | 69 | 604 |  |
| 81 | follow browse rates recovery | 7289 | +2498 | 163/226 | 85 | 626 |  |
| 82 | start compare from rates | 16 | +4 | 13/23 | 65 | 652 | boot js-start 1867961, layout-mounted 1868429, hydrated 1869374, splash-hide 1869374, cache-read 1872912, core-ready 1873014, market-core 1873293, manifest 1875625, resolved 1875656, post-refresh-wait 1876849, rows-prepared 1934762, search-index-idle 1934762, detail-filters-idle 1934762, leading-requested 1934762, last-intent 1934762, last-pricing 1935971, leading-scoped 1942502, leading-page 1942502, pricing-ready 1946486, last-rows 1946486, rates-ready 1948732, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9519, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1404, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 415 |
| 83 | enter selection mode | 56 | +20 | 11/17 | 53 | 652 |  |
| 84 | select first comparison rate | 48 | +15 | 9/15 | 57 | 654 |  |
| 85 | select second comparison rate | 41 | +10 | 12/15 | 48 | 660 |  |
| 86 | open two-rate comparison | 41 | +1 | 24/31 | 113 | 672 |  |
| 87 | return from two-rate comparison | 41 | +5 | 21/27 | 97 | 677 |  |
| 88 | open savings profile | 18 | +2 | 16/25 | 57 | 598 |  |
| 89 | open savings features | 72 | -6476 | 18/20 | 200 | 678 |  |
| 90 | require Card access | 6643 | +6612 | 12/15 | 81 | 700 |  |
| 91 | require PayID | 8936 | +2373 | 12/14 | 125 | 567 |  |
| 92 | require Unlimited transactions | 9010 | +2426 | 12/15 | 81 | 580 |  |
| 93 | require Bill payment | 8996 | +2536 | 12/14 | 150 | 679 |  |
| 94 | save four savings features | 9002 | +2487 | 12/15 | 113 | 678 |  |
| 95 | open savings rate kinds | 75 | +43 | 21/23 | 200 | 674 |  |
| 96 | choose ongoing savings | 48 | +9 | 20/21 | 125 | 672 |  |
| 97 | reconcile saved savings matches | 22355 | +22333 | 47/64 | 81 | 676 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 17 | +5 | 14/23 | 65 | 676 |  |
| 99 | clear audit requirements | 52 | +22 | 33/58 | 73 | 670 |  |
| 100 | leave savings profile | 11039 | +11005 | 34/50 | 81 | 681 |  |
| 101 | restore home loans rates | 23 | -7775 | 53/74 | 81 | 700 |  |
| 102 | cold start | 4856 | -13212 | 31/46 | 250 | 305 | 1 errors; start 1643ms |
| 103 | /browse | 19 | +6 | 18/25 | 150 | 611 | boot js-start 2189519, layout-mounted 2189718, hydrated 2189816, splash-hide 2189816, cache-read 2191960, core-ready 2191975, market-core 2192023, manifest 2194087, resolved 2194106, post-refresh-wait 2194708, rows-prepared 2206476, search-index-idle 2206476, detail-filters-idle 2206476, leading-requested 2206476, last-intent 2206476, last-pricing 2206813, leading-scoped 2207408, leading-page 2207408, pricing-ready 2208014, last-rows 2208014, rates-ready 2208286, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 982, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 143, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 50 |
| 104 | /watchlist | 22 | +6 | 14/18 | 89 | 618 |  |
| 105 | /market | 16 | +3 | 8/17 | 73 | 620 |  |
| 106 | /tools | 2677 | +2664 | 22/27 | 500 | 231 | 1 errors |
| 107 | /trends | 15 | 0 | 22/33 | 150 | 233 |  |
| 108 | /search | 19 | +3 | 30/40 | 200 | 586 | boot js-start 2233699, layout-mounted 2233876, hydrated 2234033, splash-hide 2234033, cache-read 2236036, core-ready 2236052, rows-prepared 2236393, search-index-idle 2236393, detail-filters-idle 2236393, last-intent 2236393, manifest 2239547, resolved 2239576, post-refresh-wait 2240196, leading-requested 2260675, last-pricing 2260842, leading-scoped 2262033, leading-page 2262033, pricing-ready 2263393, last-rows 2263393, rates-ready 2263683, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1855, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 6, filter-ms 178, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 33 |
| 109 | /banks | 21 | +9 | 33/38 | 105 | 469 |  |
| 110 | /bank-behaviour | 17 | +3 | 17/26 | 150 | 466 |  |
| 111 | /bank-rates | 4572 | +4560 | 21/30 | 73 | 489 |  |
| 112 | /categories | 21 | +5 | 38/44 | 109 | 520 |  |
| 113 | /catalogue | 22374 | +22362 | 35/46 | 101 | 629 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 114 | /compare | 17 | +4 | 12/17 | 133 | 456 |  |
| 115 | /matches | 4588 | +4575 | 33/48 | 97 | 509 |  |
| 116 | /calculator | 76 | +64 | 17/26 | 250 | 247 | 1 errors |
| 117 | /projections | 7889 | +7876 | 19/23 | 500 | 273 | 1 errors |
| 118 | /profile | 14 | +2 | 13/22 | 101 | 240 |  |
| 119 | /research | 4433 | +4391 | 15/29 | 65 | 322 |  |
| 120 | /rba | 16 | +4 | 12/23 | 101 | 332 |  |
| 121 | /rba-response | 15 | +2 | 22/32 | 81 | 339 |  |
| 122 | /settings | 16 | +3 | 13/22 | 65 | 350 |  |
| 123 | /about | 15 | +3 | 14/24 | 57 | 347 |  |
| 124 | /terms | 16 | +4 | 12/23 | 73 | 347 |  |
| 125 | /privacy | 14 | +2 |  |  | 347 |  |
| 126 | /third-party-notices | 15 | +3 | 13/24 | 61 | 350 |  |
| 127 | /node | 22390 | +22377 | 19/30 | 150 | 635 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 18 | +6 | 41/52 | 101 | 636 |  |
| 129 | /calculation-receipt | 20 | +8 | 15/25 | 69 | 636 |  |
| 130 | /rate-receipt | 16 | +4 | 8/12 | 69 | 639 |  |
| 131 | warm resume | 426 | -522 | 3/4 | 38 | 544 |  |
| 132 | cold relaunch | 4392 | +229 | 30/47 | 350 | 312 | 1 errors; start 1331ms |
| 133 | about | 15 | +2 | 10/21 | 77 | 306 |  |
| 134 | audit screen | 37 | +3 | 113/213 | 61 | 308 |  |
| 135 | audit 0 min | 0 | 0 | 22/25 | 81 | 693 |  |
| 136 | audit 2 min | 0 |  | 942/1064 | 113 | 744 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 736/821 | 105 | 1051 | 80 errors |
| 138 | audit 5 min | 0 |  | 916/1032 | 113 | 1201 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 394/453 | 101 | 1287 | 80 errors |
| 140 | audit 8 min | 0 |  | 1017/1158 | 117 | 1160 | 80 errors |
| 141 | audit 9 min | 0 | 0 | 700/797 | 117 | 1319 | 80 errors |
| 142 | audit 11 min | 0 |  | 274/309 | 101 | 1205 | 80 errors |
| 143 | audit 12 min | 0 | 0 | 370/432 | 101 | 1302 | 80 errors |
| 144 | audit 13 min | 0 | 0 | 848/960 | 113 | 1270 | 80 errors |
| 145 | audit 14 min | 0 | 0 | 258/305 | 46 | 1308 |  |
| 146 | audit 15 min | 0 | 0 | 22/29 | 93 | 1327 |  |
| 147 | audit finished | 0 | 0 | 79/140 | 65 | 1321 |  |
| 148 | audit result 1 | 0 | 0 | 73/133 | 65 | 1323 |  |
| 149 | audit result 2 | 0 | 0 | 32/52 | 69 | 1321 |  |
| 150 | audit result 3 | 0 | 0 | 32/54 | 65 | 1321 |  |
| 151 | audit result 4 | 0 | 0 | 32/55 | 69 | 1320 |  |
| 152 | audit result 5 | 0 | 0 | 32/52 | 73 | 1323 |  |
| 153 | audit result 6 | 0 | 0 | 14/27 | 73 | 1321 |  |
| 154 | audit result 7 | 0 | 0 | 14/26 | 69 | 1323 |  |
| 155 | audit result 8 | 0 | 0 | 15/27 | 65 | 1325 |  |
| 156 | audit result 9 | 0 | 0 | 14/27 | 69 | 1323 |  |
| 157 | audit result 10 | 0 | 0 | 15/27 | 69 | 1323 |  |
| 158 | audit result 11 | 0 | 0 | 13/26 | 65 | 1326 |  |
| 159 | audit result 12 | 0 | 0 | 14/27 | 69 | 1324 |  |
| 160 | about for debug log | 16 | +1 | 29/55 | 69 | 1338 |  |
| 161 | debug log screen | 20 | +6 | 110/218 | 65 | 1346 |  |
| 162 | debug log uploaded | 0 | 0 | 27/29 | 105 | 1417 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23730): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7840 for commandId: blur
```

## Errors

### 1 open app
```
01-02 08:39:16.008 E/australianrates(17985): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 08:47:30.918 E/australianrates(23730): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 08:49:46.697 E/FrameTracker(23730): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	... 19 more
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.os.Looper.loop(Looper.java:294)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 08:50:21.954 E/unknown:MountItemDispatcher(23730): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 08:52:29.970 E/australianrates(27282): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-02 08:57:52.230 E/australianrates(31127): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-02 08:58:36.517 E/australianrates(31728): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-02 09:00:54.839 E/australianrates( 1625): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-02 09:01:12.716 E/australianrates( 1963): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-02 09:04:38.442 E/australianrates( 4764): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 2 min
```
01-02 09:05:58.189 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12850.8,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":218.4,"liveStage:revision:verified:ms":59.6,"liveStage:Core asset:downloaded:ms":261.1,"liveStage:Core asset:hash-verified:ms":4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":307.9,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":229.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":609,"liveStage:Details asset:downloaded:ms":2161.2,"liveStage:Details asset:hash-verified:ms":50.4,"liveStage:Details asset:native-inflated-and-t…
01-02 09:05:58.191 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:05:58.191 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:05:58.191 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:05:58.191 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:05:58.191 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:05:58.191 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:05:58.191 E/unknown:ReactNative( 4764): _next@1:597059
```

### 137 audit 3 min
```
01-02 09:08:17.567 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"journey-rates-savings-warm","label":"Rates: Savings accounts (warm)","kind":"journey","status":"fail","durationMs":3752.2,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2071.5,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2071.5,"firstReadyFrameObserved":true,"firstReadyFrameMs":1134.3963900003582,"backgroundSettleMs":813.8,"destinationReadinessMs":1134.4,"backgroundTasks":"Product details, Search index availability","backMs":640.4,"firstBackMs"…
01-02 09:08:17.569 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:08:17.569 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:08:17.569 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:08:17.569 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:08:17.569 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:08:17.569 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:08:17.569 E/unknown:ReactNative( 4764): _next@1:597059
```

### 138 audit 5 min
```
01-02 09:10:04.548 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10082.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":86.9,"preActionWaitMs":665.5,"preActionQuietWindowReused":false,"preAc…
01-02 09:10:04.549 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:10:04.549 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:10:04.549 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:10:04.549 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:10:04.549 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:10:04.549 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:10:04.549 E/unknown:ReactNative( 4764): _next@1:597059
```

### 139 audit 6 min
```
01-02 09:11:29.581 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1297.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cafa21411-ef95-470e-9053-83d8cd33ddc6%7CTRANS_AND_SAVINGS_ACCOUNTS%7CNAB%20Cash%20Manager","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore…
01-02 09:11:29.582 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:11:29.582 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:11:29.582 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:11:29.582 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:11:29.582 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:11:29.582 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:11:29.582 E/unknown:ReactNative( 4764): _next@1:597059
```

### 140 audit 8 min
```
01-02 09:12:22.584 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
01-02 09:12:22.587 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:12:22.587 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:12:22.587 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:12:22.587 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:12:22.587 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:12:22.587 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:12:22.587 E/unknown:ReactNative( 4764): _next@1:597059
```

### 141 audit 9 min
```
01-02 09:14:14.280 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-repeat.route.rates-sheets.search.sort.open","label":"route.rates-sheets: search.sort.open (repeat)","kind":"journey","status":"fail","durationMs":1283.6,"metrics":{"journeyId":"route.rates-sheets.search.sort.open","journeyLabel":"route.rates-sheets: search.sort.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.sort.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":38,"actionRevisionAfter":39,"renderRevisionBefore":"state-18","renderRevisionAfter":"state-21","actionMs":0.2,"preActionWaitMs":1.7,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":…
01-02 09:14:14.289 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:14:14.289 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:14:14.289 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:14:14.289 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:14:14.289 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:14:14.289 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:14:14.289 E/unknown:ReactNative( 4764): _next@1:597059
```

### 142 audit 11 min
```
01-02 09:15:52.733 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-repeat.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (repeat)","kind":"journey","status":"fail","durationMs":1862.8,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Bank%20of%20Queensland%20Limited%7C19906e88-5c03-ee11-8f6e-00224814d330%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSmart%20Saver%20Account","expectedPath":"/product/Bank%20of%20Queensland%20Limited%7C19906e88-5c03-ee11-8f6e-00224814d330%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSmart%20Saver%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":667.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedA…
01-02 09:15:52.735 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:15:52.735 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:15:52.735 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:15:52.735 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:15:52.735 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:15:52.735 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:15:52.735 E/unknown:ReactNative( 4764): _next@1:597059
```

### 143 audit 12 min
```
01-02 09:16:29.731 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1400.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/NATIONAL%20AUSTRALIA%20BANK%7Cafa21411-ef95-470e-9053-83d8cd33ddc6%7CTRANS_AND_SAVINGS_ACCOUNTS%7CNAB%20Cash%20Manager","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"action…
01-02 09:16:29.732 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:16:29.732 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:16:29.732 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:16:29.732 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:16:29.732 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:16:29.732 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:16:29.732 E/unknown:ReactNative( 4764): _next@1:597059
```

### 144 audit 13 min
```
01-02 09:17:21.882 E/ReactNativeJS( 4764): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mye75cyn-5928b216c63e78fd","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
01-02 09:17:21.884 E/unknown:ReactNative( 4764): ?anon_0_@1:3903588
01-02 09:17:21.884 E/unknown:ReactNative( 4764): ?anon_0_@1:3909393
01-02 09:17:21.884 E/unknown:ReactNative( 4764): SyntheticError@1:165012
01-02 09:17:21.884 E/unknown:ReactNative( 4764): Wrapper@1:165527
01-02 09:17:21.884 E/unknown:ReactNative( 4764): _callSuper@1:150393
01-02 09:17:21.884 E/unknown:ReactNative( 4764): _construct@1:165875
01-02 09:17:21.884 E/unknown:ReactNative( 4764): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 258, bank response unavailable 20
CDR values within rate type and published term: value present 4542, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

