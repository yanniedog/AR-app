# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 3 broken, 8 friction, 15 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.7 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "close filters" content 2.6 s to 5.7 s
- Slower: Dropped frames 59% to 76% on "open market"
- Slower: Dropped frames 67% to 83% on "return from bank behaviour"
- Slower: Dropped frames 50% to 70% on "return from bank response fact sheet"
- Slower: Dropped frames 49% to 80% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 58% to 91% on "scroll market"
- Slower: "start category switch" content 2.1 s to 4.5 s
- Slower: "inspect savings quote" content 2.7 s to 6.0 s
- Slower: Dropped frames 48% to 70% on "open product from saved rates"
- Slower: "return from two-rate comparison" content 2.3 s to 5.2 s
- Slower: Dropped frames 85% to 100% on "open savings rate kinds"
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 9.8 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 4.5 s

**Initial Rates readiness:** 28.6 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 6.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #126 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.2 s without confirming that loading cleared
- #110 /bank-rates: 18.3 s loading capture window · loading samples at least 13.4 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #126 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 159 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 17
Baseline 1.0.604
**Audit live: outcome failed | 836 s | audit log 823626 bytes (audit-log.txt) https://paste.c-net.org/f1f12f5d-29dd-eb3f-424b-4ff3b4b1f3d4 | debug log 5678177 bytes read from host https://paste.c-net.org/ac7a380b-f45a-a16c-bd51-ffedac74c211**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 12570 | +1035 | 133/236 | 73 | 569 | 1 errors; start 2501ms |
| 2 | open Rates from Market | 3925 | +654 | 59/94 | 73 | 625 | boot js-start 1028239, layout-mounted 1028782, cache-read 1029066, hydrated 1029679, splash-hide 1029679, manifest 1030524, resolved 1030651, core-fetched 1035462, core-saved 1036130, browse-ready 1036181, market-core 1036388, details-start 1039195, rows-prepared 1051333, search-index-idle 1051333, detail-filters-idle 1051333, leading-requested 1051333, last-intent 1051333, last-pricing 1051595, leading-scoped 1053914, leading-page 1053914, pricing-ready 1055896, last-rows 1055896, rates-ready 1056862, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3795, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 644, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 200 |
| 3 | open product | 45 | +10 | 16/27 | 73 | 645 |  |
| 4 | scroll product | 746 | +15 | 26/56 | 53 | 649 |  |
| 5 | scroll open fees and features | 771 | +46 | 44/91 | 73 | 681 |  |
| 6 | scroll open eligibility and constraints | 845 | +95 | 47/87 | 81 | 814 |  |
| 7 | scroll product sources | 768 | +18 | 24/58 | 65 | 603 |  |
| 8 | scroll past attributes to history | 749 | -2477 | 27/56 | 69 | 617 |  |
| 9 | back to rates | 56 | -2300 | 28/46 | 77 | 611 |  |
| 10 | scroll rates 1 | 736 | -66 | 29/53 | 73 | 715 |  |
| 11 | scroll rates 2 | 777 | +52 | 27/37 | 77 | 726 |  |
| 12 | scroll rates back | 713 | +9 |  |  | 746 |  |
| 13 | restore rates list after scrolls | 18 | +3 | 24/37 | 69 | 756 |  |
| 14 | open lenders | 48 | +10 | 27/31 | 150 | 738 |  |
| 15 | scroll lenders | 878 | +128 | 19/23 | 113 | 753 |  |
| 16 | back from lenders | 41 | +2 | 8/10 | 150 | 750 |  |
| 17 | switch to savings and see a priced account | 41 | +2 | 27/51 | 73 | 727 |  |
| 18 | open savings published catalogue from rates | 44 | +10 | 20/36 | 101 | 704 |  |
| 19 | back from savings catalogue | 48 | +7 | 22/30 | 101 | 720 |  |
| 20 | switch to term deposits and see a priced offer | 3000 | +2963 | 43/81 | 65 | 756 |  |
| 21 | open td published catalogue from rates | 39 | +2 | 19/35 | 73 | 752 |  |
| 22 | back from td catalogue | 44 | +10 | 19/31 | 85 | 782 |  |
| 23 | switch to home loans | 2662 | +2628 | 7/10 | 133 | 826 |  |
| 24 | open filters | 44 | +7 | 22/26 | 150 | 813 |  |
| 25 | close filters | 2237 | +2204 | 5/10 | 150 | 830 |  |
| 26 | open market from rates changes | 43 | +3 | 28/53 | 65 | 823 |  |
| 27 | return to rates after changes | 45 | +12 | 18/27 | 89 | 822 |  |
| 28 | open market | 44 | +2 | 22/29 | 93 | 822 |  |
| 29 | open bank behaviour | 47 | +15 | 21/29 | 150 | 829 |  |
| 30 | compare responses to other RBA direction | 858 |  | 23/41 | 73 | 827 |  |
| 31 | return from bank behaviour | 59 | +22 | 20/24 | 113 | 831 |  |
| 32 | open bank response fact sheet | 67 | +32 | 28/52 | 77 | 834 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 10/18 | 150 | 832 |  |
| 34 | return from bank response fact sheet | 42 | +6 | 14/20 | 93 | 835 |  |
| 35 | open rba | 2680 | -38 | 46/80 | 53 | 852 |  |
| 36 | scroll rba | 759 | -26 | 27/58 | 61 | 844 |  |
| 37 | back from rba | 46 | +3 | 12/17 | 93 | 847 |  |
| 38 | collapse market movers before sharing | 72 | +39 | 9/11 | 101 | 843 |  |
| 39 | open customer benefit ranks | 45 | +15 | 8/11 | 89 | 846 |  |
| 40 | collapse customer benefit before sharing | 41 | +8 | 8/10 | 89 | 844 |  |
| 41 | verify and dismiss native Market changes share | 15 | +2 | 35/44 | 97 | 847 |  |
| 42 | scroll market | 809 | +105 | 30/33 | 89 | 845 |  |
| 43 | open saved | 37 | +3 | 17/36 | 61 | 848 |  |
| 44 | open saved bonus planner | 40 | +7 | 7/14 | 57 | 847 |  |
| 45 | inspect savings switch costs | 48 | +11 | 10/12 | 65 | 848 |  |
| 46 | collapse savings switch costs | 62 | +31 | 7/13 | 46 | 848 |  |
| 47 | return to rates | 41 | +9 | 17/25 | 81 | 855 |  |
| 48 | verify Income Plus rate history | 68 | -2885 | 20/33 | 150 | 419 | 1 errors |
| 49 | start category switch | 58 | +36 | 106/162 | 77 | 433 | boot js-start 1515591, layout-mounted 1515870, hydrated 1517297, splash-hide 1517297, cache-read 1518860, core-ready 1518880, manifest 1522701, resolved 1522785, rows-prepared 1527768, search-index-idle 1527768, detail-filters-idle 1527768, leading-requested 1527768, last-intent 1527768, last-pricing 1528834, leading-scoped 1532698, leading-page 1532698, pricing-ready 1533505, last-rows 1533505, rates-ready 1533859, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 9, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3622, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 217, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 75 |
| 50 | open term deposits | 3066 | -3199 | 92/172 | 69 | 467 |  |
| 51 | verify term deposit rates | 761 | +24 | 28/53 | 73 | 475 |  |
| 52 | inspect term deposit quote | 40 | +1 | 17/30 | 65 | 488 |  |
| 53 | return from term deposit quote | 41 | +5 | 13/21 | 65 | 494 |  |
| 54 | restore home loans | 43 | +11 | 15/30 | 61 | 640 |  |
| 55 | start search from rates | 17 | +4 | 67/120 | 65 | 483 |  |
| 56 | open savings search | 37 | -2906 | 26/50 | 69 | 550 |  |
| 57 | inspect savings quote | 2249 | +2213 | 16/26 | 69 | 578 |  |
| 58 | return from savings quote | 40 | +4 | 14/21 | 81 | 577 |  |
| 59 | search Macquarie | 44 | -8870 | 56/75 | 133 | 608 |  |
| 60 | verify Macquarie result | 16 | +2 | 6/15 | 16 | 601 | 2 errors |
| 61 | clear query and restore results | 40 | -9 | 20/36 | 69 | 618 |  |
| 62 | return from savings search | 2804 | -196 | 42/76 | 65 | 674 |  |
| 63 | start filter rollback | 17 | +2 | 15/23 | 65 | 668 | 29 errors |
| 64 | open mortgage filter draft | 13876 | -8429 | 26/33 | 200 | 668 |  |
| 65 | select fixed in draft | 49 |  | 13/16 | 89 | 644 |  |
| 66 | discard unsaved filter draft | 46 |  | 7/9 | 105 | 648 |  |
| 67 | verify fixed was not applied | 41 |  | 24/28 | 150 | 660 |  |
| 68 | close verified filter draft | 43 |  | 8/10 | 200 | 638 |  |
| 69 | start save from rates | 16 | -1 | 1/1 | 16 | 644 |  |
| 70 | open unsaved rate | 51 | -7 | 19/29 | 81 | 661 |  |
| 71 | save a rate | 55 | +20 | 21/25 | 150 | 652 |  |
| 72 | keep alerts off | 37 | +7 | 6/6 | 121 | 651 |  |
| 73 | leave saved product | 44 | +12 | 12/18 | 97 | 669 |  |
| 74 | restart with a saved rate | 5767 | -3588 | 109/203 | 81 | 306 | 1 errors; start 2380ms |
| 75 | verify saved rate after restart | 56 | +21 | 27/54 | 81 | 297 |  |
| 76 | dismiss update before saved product | 17 | +5 |  |  | 304 |  |
| 77 | open product from saved rates | 46 | +15 | 16/23 | 77 | 600 |  |
| 78 | remove saved rate | 40 | +7 | 7/16 | 46 | 604 |  |
| 79 | leave removed product | 44 | +11 | 14/25 | 73 | 605 |  |
| 80 | follow browse rates recovery | 3347 | -1444 | 85/151 | 65 | 633 |  |
| 81 | start compare from rates | 16 | +4 | 15/30 | 77 | 649 | boot js-start 1731646, layout-mounted 1732201, hydrated 1732518, splash-hide 1732518, cache-read 1736886, core-ready 1736953, market-core 1737236, manifest 1738387, resolved 1738477, post-refresh-wait 1739542, rows-prepared 1795828, search-index-idle 1795828, detail-filters-idle 1795828, leading-requested 1795828, last-intent 1795828, last-pricing 1796534, leading-scoped 1799868, leading-page 1799868, pricing-ready 1801701, last-rows 1801701, rates-ready 1802862, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4645, filter-runs 2, filter-rows 34851, filter-yields 22, filter-ms 797, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 238 |
| 82 | enter selection mode | 46 | +10 | 11/17 | 48 | 655 |  |
| 83 | select first comparison rate | 49 | +16 | 9/15 | 46 | 660 |  |
| 84 | select second comparison rate | 53 | +22 | 66/120 | 69 | 691 |  |
| 85 | open two-rate comparison | 54 | +14 | 23/31 | 109 | 604 |  |
| 86 | return from two-rate comparison | 2302 | +2266 | 19/27 | 89 | 623 |  |
| 87 | open savings profile | 14 | -2 | 11/26 | 61 | 614 |  |
| 88 | open savings features | 40 | -6508 | 22/28 | 133 | 613 |  |
| 89 | require Card access | 43 | +12 | 11/16 | 69 | 621 |  |
| 90 | require PayID | 6614 | +51 | 9/12 | 69 | 658 |  |
| 91 | require Unlimited transactions | 4458 | -2126 | 9/15 | 89 | 700 |  |
| 92 | require Bill payment | 6613 | +153 | 12/15 | 69 | 699 |  |
| 93 | save four savings features | 4558 | -1957 | 13/17 | 89 | 710 |  |
| 94 | open savings rate kinds | 53 | +21 | 23/23 | 133 | 697 |  |
| 95 | choose ongoing savings | 36 | -3 | 13/19 | 117 | 693 |  |
| 96 | reconcile saved savings matches | 22316 | +22294 | 19/36 | 65 | 701 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 97 | restore audit profile | 16 | +4 | 9/25 | 65 | 688 |  |
| 98 | clear audit requirements | 46 | +16 | 25/62 | 57 | 688 |  |
| 99 | leave savings profile | 6691 | +6657 | 25/46 | 65 | 718 |  |
| 100 | restore home loans rates | 17 | -7781 | 58/112 | 69 | 724 |  |
| 101 | cold start | 4471 | -13597 | 32/48 | 200 | 315 | 1 errors; start 1493ms |
| 102 | /browse | 17 | +4 | 15/26 | 69 | 625 | boot js-start 2029061, layout-mounted 2029237, hydrated 2029318, splash-hide 2029318, cache-read 2031156, core-ready 2031167, market-core 2031212, manifest 2032549, resolved 2032590, post-refresh-wait 2033654, rows-prepared 2043099, search-index-idle 2043099, detail-filters-idle 2043099, leading-requested 2043099, last-intent 2043099, last-pricing 2043331, leading-scoped 2043836, leading-page 2043836, pricing-ready 2044393, last-rows 2044393, rates-ready 2044565, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 798, filter-runs 2, filter-rows 34851, filter-yields 14, filter-ms 83, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 28 |
| 103 | /watchlist | 16 | 0 | 11/18 | 69 | 631 |  |
| 104 | /market | 19 | +6 | 10/17 | 69 | 634 |  |
| 105 | /tools | 2501 | +2488 | 18/28 | 250 | 266 | 1 errors |
| 106 | /trends | 14 | -1 | 18/31 | 113 | 227 |  |
| 107 | /search | 18 | +2 | 33/45 | 150 | 399 | boot js-start 2069689, layout-mounted 2069831, hydrated 2069935, splash-hide 2069935, cache-read 2071609, core-ready 2071621, rows-prepared 2071834, search-index-idle 2071834, detail-filters-idle 2071834, last-intent 2071834, manifest 2075120, resolved 2075155, post-refresh-wait 2075563, leading-requested 2095566, last-pricing 2095746, leading-scoped 2096927, leading-page 2096927, pricing-ready 2097365, last-rows 2097365, rates-ready 2097489, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 709, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 47, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 16 |
| 108 | /banks | 16 | +4 | 31/43 | 109 | 423 |  |
| 109 | /bank-behaviour | 17 | +3 | 20/30 | 105 | 422 |  |
| 110 | /bank-rates | 20520 | +20508 | 18/29 | 65 | 660 | no settle |
| 111 | /categories | 2213 | +2197 | 24/39 | 81 | 548 |  |
| 112 | /catalogue | 13 | +1 | 27/46 | 101 | 544 |  |
| 113 | /compare | 14 | +1 | 13/16 | 109 | 550 |  |
| 114 | /matches | 39 | +26 | 31/45 | 81 | 560 |  |
| 115 | /calculator | 126 | +114 | 15/27 | 250 | 252 | 1 errors |
| 116 | /projections | 7317 | +7304 | 14/28 | 250 | 289 | 1 errors |
| 117 | /profile | 17 | +5 | 12/23 | 85 | 271 |  |
| 118 | /research | 2317 | +2275 | 15/31 | 73 | 324 |  |
| 119 | /rba | 15 | +3 | 13/26 | 101 | 338 |  |
| 120 | /rba-response | 15 | +2 | 14/32 | 73 | 335 |  |
| 121 | /settings | 15 | +2 | 10/25 | 65 | 347 |  |
| 122 | /about | 15 | +3 | 10/25 | 61 | 343 |  |
| 123 | /terms | 14 | +2 | 10/25 | 48 | 345 |  |
| 124 | /privacy | 15 | +3 |  |  | 344 |  |
| 125 | /third-party-notices | 14 | +2 | 8/24 | 53 | 348 |  |
| 126 | /node | 22355 | +22342 | 21/34 | 101 | 640 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 127 | /passthrough | 18 | +6 | 33/50 | 85 | 639 |  |
| 128 | /calculation-receipt | 17 | +5 | 9/25 | 48 | 584 |  |
| 129 | /rate-receipt | 4437 | +4425 | 4/11 | 48 | 650 |  |
| 130 | warm resume | 391 | -557 | 3/3 | 150 | 645 |  |
| 131 | cold relaunch | 1605 | -2558 | 27/43 | 150 | 321 | 1 errors; start 1313ms |
| 132 | about | 13 | 0 | 9/24 | 61 | 318 |  |
| 133 | audit screen | 37 | +3 | 80/240 | 48 | 323 |  |
| 134 | audit 0 min | 0 | 0 | 22/26 | 77 | 697 |  |
| 135 | audit 2 min | 0 |  | 1230/1527 | 93 | 1074 | 80 errors |
| 136 | audit 3 min | 0 | 0 | 784/923 | 101 | 1192 | 80 errors |
| 137 | audit 5 min | 0 |  | 459/573 | 85 | 1132 | 80 errors |
| 138 | audit 6 min | 0 | 0 | 932/1142 | 97 | 1114 | 80 errors |
| 139 | audit 8 min | 0 |  | 763/938 | 101 | 1158 | 80 errors |
| 140 | audit 10 min | 0 | 0 | 331/407 | 85 | 1255 | 76 errors |
| 141 | audit 11 min | 0 |  | 759/961 | 101 | 1267 | 80 errors |
| 142 | audit 13 min | 0 | 0 | 158/209 | 40 | 1297 |  |
| 143 | audit 14 min | 0 | 0 | 49/102 | 61 | 1309 |  |
| 144 | audit finished | 0 | 0 | 46/118 | 53 | 1306 |  |
| 145 | audit result 1 | 0 | 0 | 74/186 | 61 | 1306 |  |
| 146 | audit result 2 | 0 | 0 | 26/62 | 53 | 1304 |  |
| 147 | audit result 3 | 0 | 0 | 20/62 | 53 | 1302 |  |
| 148 | audit result 4 | 0 | 0 | 23/60 | 53 | 1304 |  |
| 149 | audit result 5 | 0 | 0 | 24/60 | 57 | 1305 |  |
| 150 | audit result 6 | 0 | 0 | 12/38 | 48 | 1302 |  |
| 151 | audit result 7 | 0 | 0 | 9/30 | 48 | 1305 |  |
| 152 | audit result 8 | 0 | 0 | 13/27 | 48 | 1306 |  |
| 153 | audit result 9 | 0 | 0 | 11/30 | 53 | 1304 |  |
| 154 | audit result 10 | 0 | 0 | 11/29 | 53 | 1307 |  |
| 155 | audit result 11 | 0 | 0 | 11/27 | 48 | 1306 |  |
| 156 | audit result 12 | 0 | 0 | 11/26 | 57 | 1307 |  |
| 157 | about for debug log | 15 | 0 | 24/57 | 48 | 1332 |  |
| 158 | debug log screen | 17 | +3 | 83/243 | 48 | 1331 |  |
| 159 | debug log uploaded | 0 | 0 | 25/32 | 89 | 1409 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23696): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8590 for commandId: blur
```

## Errors

### 1 open app
```
01-02 10:31:05.133 E/australianrates(17997): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 10:39:12.187 E/australianrates(23696): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 10:41:00.228 E/FrameTracker(23696): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
01-02 10:41:02.429 E/FrameTracker(23696): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	... 19 more
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.os.Looper.loop(Looper.java:294)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 10:41:23.403 E/unknown:MountItemDispatcher(23696): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 74 restart with a saved rate
```
01-02 10:42:48.236 E/australianrates(26514): Not starting debugger since process cannot load the jdwp agent.
```

### 101 cold start
```
01-02 10:47:46.250 E/australianrates(30177): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
01-02 10:48:27.036 E/australianrates(30780): Not starting debugger since process cannot load the jdwp agent.
```

### 115 /calculator
```
01-02 10:50:29.365 E/australianrates(32299): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /projections
```
01-02 10:50:44.573 E/australianrates(32541): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
01-02 10:54:05.808 E/australianrates( 3624): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 2 min
```
01-02 10:55:18.303 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8680.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":174.6,"liveStage:revision:verified:ms":49.7,"liveStage:Core asset:downloaded:ms":172.1,"liveStage:Core asset:hash-verified:ms":10.4,"liveStage:Core asset:native-inflated-and-text-decoded:ms":362.5,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":157.4,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":527.1,"liveStage:Details asset:downloaded:ms":1201.2,"liveStage:Details asset:hash-verified:ms":89.9,"liveStage:Details asset:native-inflated-and…
01-02 10:55:18.305 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 10:55:18.305 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 10:55:18.305 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 10:55:18.305 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 10:55:18.305 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 10:55:18.305 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 10:55:18.305 E/unknown:ReactNative( 3624): _next@1:597059
```

### 136 audit 3 min
```
01-02 10:57:48.712 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2117,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":280.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1161.8,"forwardWorkMs":1161.8,"navigationCommitMs":843.3,"firstReadyFrameMs":318.5,"firstReadyFrameObserved":true,"readin…
01-02 10:57:48.713 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 10:57:48.713 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 10:57:48.713 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 10:57:48.713 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 10:57:48.713 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 10:57:48.713 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 10:57:48.713 E/unknown:ReactNative( 3624): _next@1:597059
```

### 137 audit 5 min
```
01-02 10:59:26.112 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-first-pass.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1539.8,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CCUA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCurrent%20Account","expectedPath":"/product/HSBC%20Bank%20Australia%20Limited%20%E2%80%93%20Wholesale%20Banking%7CCUA%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCurrent%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":475.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"obser…
01-02 10:59:26.113 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 10:59:26.113 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 10:59:26.113 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 10:59:26.113 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 10:59:26.113 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 10:59:26.113 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 10:59:26.113 E/unknown:ReactNative( 3624): _next@1:597059
```

### 138 audit 6 min
```
01-02 11:00:26.279 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-first-pass.route.saved.saved.open","label":"route.saved: saved.open (first-pass)","kind":"journey","status":"fail","durationMs":5211.8,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":242.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":56.9,"forwardWorkMs":56.9,"navigationCommitMs":0,"firstReadyFrameMs":56.9,"firstReadyFrameObserved":true,"readinessMs":56.9,"backgroundSettleMs":4912.1,"rea…
01-02 11:00:26.281 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 11:00:26.281 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 11:00:26.281 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 11:00:26.281 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 11:00:26.281 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 11:00:26.281 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 11:00:26.281 E/unknown:ReactNative( 3624): _next@1:597059
```

### 139 audit 8 min
```
01-02 11:02:31.479 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10016.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":257.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":740.5,"firstReadyFrameObserved":false,"readinessMs":9005.1,"backgroundSettleMs":0…
01-02 11:02:31.480 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 11:02:31.480 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 11:02:31.480 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 11:02:31.480 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 11:02:31.480 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 11:02:31.480 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 11:02:31.480 E/unknown:ReactNative( 3624): _next@1:597059
```

### 140 audit 10 min
```
01-02 11:04:15.774 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1262.6,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":302.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":166.9,"forwardWorkMs":166.9,"navigationCommitMs":0,"firstReadyFrameMs":166.9,"firstReadyFrameObser…
01-02 11:04:15.775 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 11:04:15.775 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 11:04:15.775 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 11:04:15.775 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 11:04:15.775 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 11:04:15.775 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 11:04:15.775 E/unknown:ReactNative( 3624): _next@1:597059
```

### 141 audit 11 min
```
01-02 11:04:58.829 E/ReactNativeJS( 3624): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myeb22bj-085dc6767e997830","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":1331.9,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Hume%20Bank%7C12M28D%7CTERM_DEPOSITS%7CTerm%20Deposit%2012M%20(Interest%20Paid%20Monthly)","expectedPath":"/product/Hume%20Bank%7C12M28D%7CTERM_DEPOSITS%7CTerm%20Deposit%2012M%20(Interest%20Paid%20Monthly)","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"state-3","renderRevisionAfter":"state-3","actionResultEvidence":"{\"expectedP…
01-02 11:04:58.830 E/unknown:ReactNative( 3624): ?anon_0_@1:3903588
01-02 11:04:58.830 E/unknown:ReactNative( 3624): ?anon_0_@1:3909393
01-02 11:04:58.830 E/unknown:ReactNative( 3624): SyntheticError@1:165012
01-02 11:04:58.830 E/unknown:ReactNative( 3624): Wrapper@1:165527
01-02 11:04:58.830 E/unknown:ReactNative( 3624): _callSuper@1:150393
01-02 11:04:58.830 E/unknown:ReactNative( 3624): _construct@1:165875
01-02 11:04:58.830 E/unknown:ReactNative( 3624): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 8 / 495 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 262, bank response unavailable 19
CDR values within rate type and published term: value present 4631, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

