# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 5 broken, 12 friction, 16 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: 17.8 s loading capture window · loading samples at least 15.8 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 15.6 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 8.8 s after "open savings features"
- Friction: No reaction for at least 6.8 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "scroll past attributes to history" content 3.1 s to 5.5 s
- Slower: "scroll lenders" content 0.8 s to 3.4 s
- Slower: "return from bank behaviour" content 2.3 s to 5.5 s
- Slower: Dropped frames 44% to 64% on "verify and dismiss native bank response share"
- Slower: "start category switch" content 2.1 s to 4.0 s
- Slower: Dropped frames 60% to 81% on "verify term deposit rates"
- Slower: "verify Macquarie result" content 2.0 s to 3.6 s
- Slower: "clear query and restore results" content 2.8 s to 8.4 s
- Slower: "verify saved rate after restart" content 3.2 s to 8.1 s
- Slower: Dropped frames 48% to 69% on "open product from saved rates"
- Slower: "open savings features" content 9.1 s to 14.1 s
- Slower: "choose ongoing savings" content 3.0 s to 7.8 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.3 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 13.9 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 8.8 s

**Initial Rates readiness:** 41.0 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 10.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 2 with incomplete hierarchy evidence

- #110 /catalogue: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #124 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared

**Crawl destination verification:** 7 verified, 2 unverified

- #110 /catalogue: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)
- #124 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 164 steps | crashes 0 | step failures 3 | settle timeouts 5 | steps with JS/native errors 24
Baseline 1.0.604
**Audit live: outcome failed | 1372 s | audit log 833682 bytes (audit-log.txt) https://paste.c-net.org/27849d87-0638-dab4-34e9-a3e582a90469 | debug log 5644662 bytes read from host https://paste.c-net.org/bda47a0a-6959-09d7-7b20-8c2b417de714**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17333 | +5798 | 245/336 | 89 | 571 | 1 errors; start 2960ms |
| 2 | open Rates from Market | 7396 | +4125 | 174/222 | 85 | 606 |  |
| 3 | open product | 49 | +14 | 19/27 | 81 | 635 | boot js-start 1088256, layout-mounted 1089073, cache-read 1089222, hydrated 1089409, splash-hide 1089409, manifest 1090704, resolved 1090762, core-fetched 1098681, core-saved 1099905, browse-ready 1100104, market-core 1100419, details-start 1105211, rows-prepared 1115192, search-index-idle 1115192, detail-filters-idle 1115192, leading-requested 1115192, last-intent 1115192, last-pricing 1115517, leading-scoped 1122980, leading-page 1122980, pricing-ready 1127021, last-rows 1127021, rates-ready 1129228, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10467, filter-runs 2, filter-rows 34851, filter-yields 27, filter-ms 1558, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 426 |
| 4 | scroll product | 797 | +66 | 34/50 | 73 | 633 |  |
| 5 | scroll open fees and features | 836 | +111 | 37/52 | 73 | 664 |  |
| 6 | scroll open eligibility and constraints | 5515 | +4765 | 38/58 | 101 | 725 |  |
| 7 | scroll product sources | 839 | +89 | 26/40 | 81 | 736 |  |
| 8 | scroll past attributes to history | 5658 | +2432 | 39/53 | 89 | 795 |  |
| 9 | back to rates | 4674 | +2318 | 62/83 | 85 | 606 |  |
| 10 | scroll rates 1 | 718 | -84 | 17/26 | 73 | 612 |  |
| 11 | scroll rates 2 | 768 | +43 | 38/53 | 81 | 636 |  |
| 12 | scroll rates back | 697 | -7 |  |  | 726 |  |
| 13 | restore rates list after scrolls | 24 | +9 | 18/31 | 65 | 737 |  |
| 14 | open lenders | 12078 | +12040 | 25/27 | 250 | 730 |  |
| 15 | scroll lenders | 823 | +73 | 24/26 | 150 | 733 |  |
| 16 | back from lenders | 46 | +7 | 5/6 | 150 | 742 |  |
| 17 | switch to savings and see a priced account | 50 | +11 | 34/43 | 93 | 755 |  |
| 18 | open savings published catalogue from rates | 52 | +18 | 21/31 | 101 | 746 |  |
| 19 | back from savings catalogue | 49 | +8 | 21/30 | 105 | 767 |  |
| 20 | switch to term deposits and see a priced offer | 3395 | +3358 | 72/104 | 77 | 764 |  |
| 21 | open td published catalogue from rates | 79 | +42 | 27/37 | 93 | 737 |  |
| 22 | back from td catalogue | 41 | +7 | 22/29 | 109 | 752 |  |
| 23 | switch to home loans | 78 | +44 | 6/10 | 150 | 787 |  |
| 24 | open filters | 44 | +7 | 25/27 | 150 | 808 |  |
| 25 | close filters | 45 | +12 | 8/9 | 150 | 788 |  |
| 26 | open market from rates changes | 108 | +68 | 29/43 | 73 | 771 |  |
| 27 | return to rates after changes | 46 | +13 | 16/25 | 89 | 783 |  |
| 28 | open market | 42 | 0 | 22/34 | 109 | 785 |  |
| 29 | open bank behaviour | 47 | +15 | 20/31 | 129 | 788 |  |
| 30 | compare responses to other RBA direction | 790 |  | 26/34 | 85 | 795 |  |
| 31 | return from bank behaviour | 2267 | +2230 | 19/31 | 77 | 800 |  |
| 32 | open bank response fact sheet | 39 | +4 | 34/55 | 81 | 797 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 16/25 | 150 | 791 |  |
| 34 | return from bank response fact sheet | 44 | +8 | 12/24 | 77 | 794 |  |
| 35 | open rba | 2569 | -149 | 59/69 | 73 | 807 |  |
| 36 | scroll rba | 810 | +25 | 35/52 | 81 | 801 |  |
| 37 | back from rba | 43 | 0 | 12/19 | 73 | 803 |  |
| 38 | collapse market movers before sharing | 44 | +11 | 10/14 | 65 | 799 |  |
| 39 | open customer benefit ranks | 53 | +23 | 9/13 | 53 | 801 |  |
| 40 | collapse customer benefit before sharing | 44 | +11 | 9/14 | 73 | 800 |  |
| 41 | verify and dismiss native Market changes share | 16 | +3 | 34/56 | 73 | 802 |  |
| 42 | scroll market | 774 | +70 | 28/40 | 89 | 801 |  |
| 43 | open saved | 40 | +6 | 24/36 | 93 | 803 |  |
| 44 | open saved bonus planner | 44 | +11 | 9/11 | 69 | 802 |  |
| 45 | inspect savings switch costs | 38 | +1 | 10/14 | 61 | 803 |  |
| 46 | collapse savings switch costs | 40 | +9 | 9/13 | 61 | 803 |  |
| 47 | return to rates | 41 | +9 | 17/20 | 129 | 821 |  |
| 48 | verify Income Plus rate history | 2806 | -147 | 24/32 | 250 | 494 | 1 errors |
| 49 | start category switch | 39 | +17 | 122/165 | 85 | 521 | boot js-start 1599371, layout-mounted 1600150, hydrated 1601273, splash-hide 1601273, cache-read 1603190, core-ready 1603213, manifest 1606823, resolved 1606863, rows-prepared 1612045, search-index-idle 1612045, detail-filters-idle 1612045, leading-requested 1612045, last-intent 1612045, last-pricing 1612784, leading-scoped 1617504, leading-page 1617504, pricing-ready 1618836, last-rows 1618836, rates-ready 1619638, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5225, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 520, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 115 |
| 50 | open term deposits | 9333 | +3068 | 197/265 | 93 | 573 |  |
| 51 | verify term deposit rates | 875 | +138 | 35/43 | 85 | 570 |  |
| 52 | inspect term deposit quote | 41 | +2 | 20/29 | 77 | 581 |  |
| 53 | return from term deposit quote | 40 | +4 | 14/19 | 101 | 586 |  |
| 54 | restore home loans | 48 | +16 | 19/27 | 77 | 627 |  |
| 55 | start search from rates | 22 | +9 | 18/26 | 73 | 654 |  |
| 56 | open savings search | 6527 | +3584 | 118/166 | 81 | 524 |  |
| 57 | inspect savings quote | 52 | +16 | 22/28 | 85 | 525 |  |
| 58 | return from savings quote | 45 | +9 | 15/20 | 85 | 525 |  |
| 59 | search Macquarie | 81 | -8833 | 104/126 | 150 | 586 |  |
| 60 | verify Macquarie result | 3724 | +3710 | 72/96 | 97 | 694 | 1 errors |
| 61 | clear query and restore results | 4541 | +4492 | 53/71 | 85 | 723 |  |
| 62 | return from savings search | 3325 | +325 | 74/105 | 85 | 575 |  |
| 63 | start filter rollback | 25 | +10 | 15/25 | 77 | 585 | 29 errors |
| 64 | open mortgage filter draft | 22329 | +24 | 20/22 | 250 | 632 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 20092 |  | 3/4 | 32 | 646 | no settle |
| 66 | close leftover temporary filters | 4895 | +312 |  |  |  |  |
| 67 | start save from rates | 20 | +3 | 11/15 | 150 | 661 |  |
| 68 | open unsaved rate | 60 | +2 | 15/27 | 81 | 675 |  |
| 69 | save a rate | 45 | +10 | 23/27 | 250 | 666 |  |
| 70 | keep alerts off | 44 | +14 | 3/3 | 150 | 665 |  |
| 71 | leave saved product | 49 | +17 | 13/20 | 89 | 645 |  |
| 72 | restart with a saved rate | 9497 | +142 | 100/141 | 101 | 309 | 1 errors; start 3289ms |
| 73 | verify saved rate after restart | 4581 | +4546 | 24/38 | 129 | 307 |  |
| 74 | dismiss update before saved product | 16 | +4 |  |  | 296 |  |
| 75 | open product from saved rates | 51 | +20 | 18/26 | 109 | 471 |  |
| 76 | remove saved rate | 46 | +13 | 8/15 | 48 | 475 |  |
| 77 | leave removed product | 40 | +7 | 16/21 | 69 | 475 |  |
| 78 | follow browse rates recovery | 8404 | +3613 | 150/210 | 89 | 496 |  |
| 79 | start compare from rates | 21 | +9 | 18/25 | 69 | 528 | boot js-start 1856105, layout-mounted 1856978, hydrated 1857566, splash-hide 1857566, cache-read 1860311, core-ready 1860377, market-core 1860657, manifest 1862829, resolved 1862861, post-refresh-wait 1864637, rows-prepared 1926662, search-index-idle 1926662, detail-filters-idle 1926662, leading-requested 1926662, last-intent 1926662, last-pricing 1927884, leading-scoped 1933886, leading-page 1933886, pricing-ready 1937881, last-rows 1937881, rates-ready 1940038, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9343, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1402, sort-runs 1, sort-rows 1836, sort-yields 5, sort-ms 572 |
| 80 | enter selection mode | 56 | +20 | 13/17 | 61 | 532 |  |
| 81 | select first comparison rate | 44 | +11 | 12/16 | 73 | 526 |  |
| 82 | select second comparison rate | 43 | +12 | 9/14 | 61 | 532 |  |
| 83 | open two-rate comparison | 48 | +8 | 20/29 | 129 | 548 |  |
| 84 | return from two-rate comparison | 41 | +5 | 19/28 | 89 | 553 |  |
| 85 | open savings profile | 22 | +6 | 16/25 | 61 | 652 |  |
| 86 | open savings features | 11067 | +4519 | 22/25 | 150 | 681 |  |
| 87 | require Card access | 44 | +13 | 10/14 | 93 | 688 |  |
| 88 | require PayID | 9132 | +2569 | 13/16 | 101 | 571 |  |
| 89 | require Unlimited transactions | 6766 | +182 | 14/15 | 101 | 575 |  |
| 90 | require Bill payment | 9013 | +2553 | 11/16 | 93 | 681 |  |
| 91 | save four savings features | 8908 | +2393 | 11/14 | 121 | 677 |  |
| 92 | open savings rate kinds | 56 | +24 | 20/21 | 200 | 672 |  |
| 93 | choose ongoing savings | 4428 | +4389 | 18/21 | 85 | 670 |  |
| 94 | reconcile saved savings matches | 22335 | +22313 | 37/57 | 93 | 685 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 16 | +4 | 10/22 | 65 | 684 |  |
| 96 | clear audit requirements | 39 | +9 | 36/59 | 81 | 676 |  |
| 97 | leave savings profile | 11035 | +11001 | 41/54 | 81 | 685 |  |
| 98 | restore home loans rates | 23 | -7775 | 78/109 | 85 | 707 |  |
| 99 | cold start | 4653 | -13415 | 30/51 | 150 | 309 | 1 errors; start 1691ms |
| 100 | /browse | 26 | +13 | 18/25 | 117 | 607 | boot js-start 2190182, layout-mounted 2190371, hydrated 2190473, splash-hide 2190473, cache-read 2192540, core-ready 2192555, market-core 2192609, manifest 2194771, resolved 2194908, post-refresh-wait 2195311, rows-prepared 2207494, search-index-idle 2207494, detail-filters-idle 2207494, leading-requested 2207494, last-intent 2207494, last-pricing 2207828, leading-scoped 2208446, leading-page 2208446, pricing-ready 2209219, last-rows 2209219, rates-ready 2209607, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1165, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 162, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 72 |
| 101 | /watchlist | 17 | +1 | 13/18 | 69 | 614 |  |
| 102 | /market | 19 | +6 | 11/15 | 69 | 616 |  |
| 103 | /tools | 2763 | +2750 | 21/27 | 400 | 250 | 1 errors |
| 104 | /trends | 16 | +1 | 24/33 | 150 | 226 |  |
| 105 | /search | 19 | +3 | 35/44 | 125 | 442 | boot js-start 2235360, layout-mounted 2235536, hydrated 2235697, splash-hide 2235697, cache-read 2237948, core-ready 2237965, rows-prepared 2238277, search-index-idle 2238277, detail-filters-idle 2238277, last-intent 2238277, manifest 2241538, resolved 2241579, post-refresh-wait 2242148, leading-requested 2262463, last-pricing 2262988, leading-scoped 2264091, leading-page 2264091, pricing-ready 2265156, last-rows 2265156, rates-ready 2265349, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1480, pricing-yields 20, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 87, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 33 |
| 106 | /banks | 22 | +10 | 30/38 | 105 | 464 |  |
| 107 | /bank-behaviour | 16 | +2 | 21/27 | 125 | 463 |  |
| 108 | /bank-rates | 2245 | +2233 | 18/32 | 61 | 490 |  |
| 109 | /categories | 18 | +2 | 38/48 | 97 | 521 |  |
| 110 | /catalogue | 22358 | +22346 | 22/33 | 109 | 583 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 111 | /compare | 16 | +3 | 15/19 | 97 | 657 |  |
| 112 | /matches | 2196 | +2183 | 29/43 | 89 | 689 |  |
| 113 | /calculator | 76 | +64 | 18/27 | 300 | 286 | 1 errors |
| 114 | /projections | 7921 | +7908 | 22/26 | 450 | 273 | 1 errors |
| 115 | /profile | 17 | +5 | 12/21 | 61 | 241 |  |
| 116 | /research | 4420 | +4378 | 17/28 | 81 | 319 |  |
| 117 | /rba | 16 | +4 | 16/21 | 97 | 330 |  |
| 118 | /rba-response | 16 | +3 | 21/33 | 97 | 338 |  |
| 119 | /settings | 16 | +3 | 19/28 | 77 | 349 |  |
| 120 | /about | 16 | +4 | 13/23 | 65 | 345 |  |
| 121 | /terms | 16 | +4 | 15/23 | 69 | 346 |  |
| 122 | /privacy | 15 | +3 |  |  | 346 |  |
| 123 | /third-party-notices | 15 | +3 | 13/23 | 61 | 350 |  |
| 124 | /node | 22369 | +22356 | 25/31 | 150 | 651 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 125 | /passthrough | 18 | +6 | 31/40 | 150 | 627 |  |
| 126 | /calculation-receipt | 16 | +4 | 15/23 | 69 | 631 |  |
| 127 | /rate-receipt | 16 | +4 | 7/10 | 69 | 633 |  |
| 128 | warm resume | 607 | -341 | 3/5 | 250 | 534 |  |
| 129 | cold relaunch | 4533 | +370 | 35/49 | 300 | 311 | 1 errors; start 1474ms |
| 130 | about | 16 | +3 | 12/21 | 69 | 307 |  |
| 131 | audit screen | 51 | +17 | 112/218 | 69 | 308 |  |
| 132 | audit 0 min | 0 | 0 | 23/28 | 105 | 702 |  |
| 133 | audit 2 min | 0 |  | 856/971 | 109 | 731 | 80 errors |
| 134 | audit 3 min | 0 | 0 | 512/565 | 113 | 990 | 80 errors |
| 135 | audit 5 min | 0 |  | 146/159 | 97 | 969 | 80 errors |
| 136 | audit 6 min | 0 | 0 | 739/831 | 113 | 1162 | 80 errors |
| 137 | audit 8 min | 0 |  | 277/311 | 109 | 1040 | 80 errors |
| 138 | audit 9 min | 0 | 0 | 351/400 | 101 | 1147 | 80 errors |
| 139 | audit 10 min | 0 | 0 | 392/459 | 113 | 1135 | 80 errors |
| 140 | audit 12 min | 0 | 0 | 548/606 | 121 | 1106 | 80 errors |
| 141 | audit 13 min | 0 | 0 | 167/175 | 101 | 1108 | 80 errors |
| 142 | audit 15 min | 0 | 0 | 519/577 | 113 | 1118 | 80 errors |
| 143 | audit 16 min | 0 |  | 529/601 | 109 | 1251 | 80 errors |
| 144 | audit 17 min | 0 |  | 363/418 | 105 | 1194 | 80 errors |
| 145 | audit 19 min | 0 |  | 427/496 | 109 | 1271 | 80 errors |
| 146 | audit 20 min | 0 |  | 506/589 | 117 | 1200 | 80 errors |
| 147 | audit 21 min | 0 |  | 138/171 | 57 | 1218 |  |
| 148 | audit 22 min | 0 |  | 28/37 | 81 | 1293 |  |
| 149 | audit finished | 0 | 0 | 75/128 | 73 | 1295 |  |
| 150 | audit result 1 | 0 | 0 | 73/126 | 73 | 1297 |  |
| 151 | audit result 2 | 0 | 0 | 32/55 | 65 | 1292 |  |
| 152 | audit result 3 | 0 | 0 | 33/53 | 69 | 1294 |  |
| 153 | audit result 4 | 0 | 0 | 31/50 | 73 | 1293 |  |
| 154 | audit result 5 | 0 | 0 | 32/52 | 65 | 1294 |  |
| 155 | audit result 6 | 0 | 0 | 19/39 | 65 | 1295 |  |
| 156 | audit result 7 | 0 | 0 | 13/27 | 65 | 1293 |  |
| 157 | audit result 8 | 0 | 0 | 14/26 | 73 | 1293 |  |
| 158 | audit result 9 | 0 | 0 | 15/28 | 65 | 1295 |  |
| 159 | audit result 10 | 0 | 0 | 15/27 | 61 | 1293 |  |
| 160 | audit result 11 | 0 | 0 | 15/25 | 77 | 1296 |  |
| 161 | audit result 12 | 0 | 0 | 15/25 | 65 | 1297 |  |
| 162 | about for debug log | 20 | +5 | 33/53 | 65 | 1302 |  |
| 163 | debug log screen | 20 | +6 | 117/212 | 57 | 1310 |  |
| 164 | debug log uploaded | 0 | 0 | 23/31 | 117 | 1385 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23815): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-02 11:40:01.807 E/australianrates(18018): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 11:48:33.121 E/australianrates(23815): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 11:50:32.418 E/FrameTracker(23815): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	... 19 more
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.os.Looper.loop(Looper.java:294)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 11:51:04.631 E/unknown:MountItemDispatcher(23815): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 72 restart with a saved rate
```
01-02 11:52:49.918 E/australianrates(26827): Not starting debugger since process cannot load the jdwp agent.
```

### 99 cold start
```
01-02 11:58:24.667 E/australianrates(30755): Not starting debugger since process cannot load the jdwp agent.
```

### 103 /tools
```
01-02 11:59:10.133 E/australianrates(31402): Not starting debugger since process cannot load the jdwp agent.
```

### 113 /calculator
```
01-02 12:01:26.742 E/australianrates(  959): Not starting debugger since process cannot load the jdwp agent.
```

### 114 /projections
```
01-02 12:01:44.711 E/australianrates( 1434): Not starting debugger since process cannot load the jdwp agent.
```

### 129 cold relaunch
```
01-02 12:05:09.577 E/australianrates( 4486): Not starting debugger since process cannot load the jdwp agent.
```

### 133 audit 2 min
```
01-02 12:06:29.498 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12912.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":294.7,"liveStage:revision:verified:ms":50.4,"liveStage:Core asset:downloaded:ms":349.7,"liveStage:Core asset:hash-verified:ms":15.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":375.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0.1,"liveStage:Core asset:decoded:ms":222.1,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":625.7,"liveStage:Details asset:downloaded:ms":2147.4,"liveStage:Details asset:hash-verified:ms":82.4,"liveStage:Details asset:native-inflated-…
01-02 12:06:29.499 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:06:29.499 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:06:29.499 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:06:29.499 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:06:29.499 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:06:29.499 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:06:29.499 E/unknown:ReactNative( 4486): _next@1:597059
```

### 134 audit 3 min
```
01-02 12:08:42.780 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"journey-rates-mortgage-warm","label":"Rates: Home loans (warm)","kind":"journey","status":"fail","durationMs":2985.3,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1604,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-mortgage","journeyLabel":"Rates: Home loans","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1604,"firstReadyFrameObserved":true,"firstReadyFrameMs":347.38669800013304,"backgroundSettleMs":901.3,"destinationReadinessMs":347.4,"backgroundTasks":"Product details, Search index availability","backMs":299,"firstBackMs":182.3,"firstBack…
01-02 12:08:42.784 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:08:42.784 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:08:42.784 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:08:42.784 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:08:42.784 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:08:42.784 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:08:42.784 E/unknown:ReactNative( 4486): _next@1:597059
```

### 135 audit 5 min
```
01-02 12:10:17.452 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10020.7,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":667.6,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backt…
01-02 12:10:17.454 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:10:17.454 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:10:17.454 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:10:17.454 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:10:17.454 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:10:17.454 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:10:17.454 E/unknown:ReactNative( 4486): _next@1:597059
```

### 136 audit 6 min
```
01-02 12:11:16.726 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":10027,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":9,"actionRevisionAfter":10,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":677.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries"…
01-02 12:11:16.727 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:11:16.727 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:11:16.727 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:11:16.727 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:11:16.727 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:11:16.727 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:11:16.727 E/unknown:ReactNative( 4486): _next@1:597059
```

### 137 audit 8 min
```
01-02 12:13:29.678 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1839.5,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Fire%20Service%20Credit%20Union%7C22%7CRESIDENTIAL_MORTGAGES%7CL26%20Home%20Loan","expectedPath":"/product/Fire%20Service%20Credit%20Union%7C22%7CRESIDENTIAL_MORTGAGES%7CL26%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":667.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
01-02 12:13:29.679 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:13:29.679 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:13:29.679 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:13:29.679 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:13:29.679 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:13:29.679 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:13:29.679 E/unknown:ReactNative( 4486): _next@1:597059
```

### 138 audit 9 min
```
01-02 12:14:02.561 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1410.7,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C2001%7CRESIDENTIAL_MORTGAGES%7CGold%20Prime%20Residential%20Basic%20Home%20Loans","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBef…
01-02 12:14:02.563 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:14:02.563 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:14:02.563 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:14:02.563 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:14:02.563 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:14:02.563 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:14:02.563 E/unknown:ReactNative( 4486): _next@1:597059
```

### 139 audit 10 min
```
01-02 12:15:05.429 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1684.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C2001%7CRESIDENTIAL_MORTGAGES%7CGold%20Prime%20Residential%20Basic%20Home%20Loans","expectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C2001%7CRESIDENTIAL_MORTGAGES%7CGold%20Prime%20Residential%20Basic%20Home%20Loans","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"s…
01-02 12:15:05.432 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:15:05.432 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:15:05.432 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:15:05.432 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:15:05.432 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:15:05.432 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:15:05.432 E/unknown:ReactNative( 4486): _next@1:597059
```

### 140 audit 12 min
```
01-02 12:16:18.243 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-first-pass.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (first-pass)","kind":"journey","status":"fail","durationMs":10031.2,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":126.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":900.8,"firstReadyFrameObserved":false,"readinessMs":8999.7,"backgroun…
01-02 12:16:18.244 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:16:18.244 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:16:18.244 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:16:18.244 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:16:18.244 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:16:18.244 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:16:18.244 E/unknown:ReactNative( 4486): _next@1:597059
```

### 141 audit 13 min
```
01-02 12:18:05.107 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10015.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-11","renderRevisionAfter":"state-14","actionMs":0.2,"preActionWaitMs":669.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"…
01-02 12:18:05.109 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:18:05.109 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:18:05.109 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:18:05.109 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:18:05.109 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:18:05.109 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:18:05.109 E/unknown:ReactNative( 4486): _next@1:597059
```

### 142 audit 15 min
```
01-02 12:19:24.167 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.route.rates-sheets.search.filters.open","label":"route.rates-sheets: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":10009.1,"metrics":{"journeyId":"route.rates-sheets.search.filters.open","journeyLabel":"route.rates-sheets: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":27,"actionRevisionAfter":28,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-8","actionMs":0.2,"preActionWaitMs":673.9,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"valid…
01-02 12:19:24.168 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:19:24.168 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:19:24.168 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:19:24.168 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:19:24.168 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:19:24.168 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:19:24.168 E/unknown:ReactNative( 4486): _next@1:597059
```

### 143 audit 16 min
```
01-02 12:21:42.228 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.route.product.product.receipt.open","label":"route.product: product.receipt.open (repeat)","kind":"journey","status":"fail","durationMs":1471.9,"metrics":{"journeyId":"route.product.product.receipt.open","journeyLabel":"route.product: product.receipt.open","iteration":"warm","passId":"repeat","scenarioId":"route.product","semanticActionId":"product.receipt.open","depth":1,"plannedExpectedPath":"/rate-receipt","expectedPath":"/rate-receipt","expectedSurface":"receipt.evidence","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"actionMs":282.7,"preActionWaitMs":1.9,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0…
01-02 12:21:42.230 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:21:42.230 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:21:42.230 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:21:42.230 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:21:42.230 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:21:42.230 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:21:42.230 E/unknown:ReactNative( 4486): _next@1:597059
```

### 144 audit 17 min
```
01-02 12:22:41.262 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1364,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/BNK%20Bank%20(Goldfields%20Money_BCHL)%7C2001%7CRESIDENTIAL_MORTGAGES%7CGold%20Prime%20Residential%20Basic%20Home%20Loans","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actio…
01-02 12:22:41.263 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:22:41.263 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:22:41.263 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:22:41.263 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:22:41.263 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:22:41.263 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:22:41.263 E/unknown:ReactNative( 4486): _next@1:597059
```

### 145 audit 19 min
```
01-02 12:23:42.670 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":15506.4,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":251,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":116.8,"forwardWorkMs":116.8,"navigationCommitMs":0,"firstReadyFrameMs":116.8,"firstReadyFrameObserved":true,"readinessMs":116.8,"backgroundSettleMs":15137.8,"readinessQu…
01-02 12:23:42.671 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:23:42.671 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:23:42.671 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:23:42.671 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:23:42.671 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:23:42.671 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:23:42.671 E/unknown:ReactNative( 4486): _next@1:597059
```

### 146 audit 20 min
```
01-02 12:25:09.509 E/ReactNativeJS( 4486): [AR error] perf-audit: {"kind":"check","sessionId":"pa-myedli6j-fb544ad9a1ead923","check":{"id":"deep-repeat.redirect.categories.redirect.categories.verify","label":"redirect.categories: redirect.categories.verify (repeat)","kind":"journey","status":"fail","durationMs":10016.1,"metrics":{"journeyId":"redirect.categories.redirect.categories.verify","journeyLabel":"redirect.categories: redirect.categories.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.categories","semanticActionId":"redirect.categories.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":97.2,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":923.8,"firstReadyFrameObserved":false,"rea…
01-02 12:25:09.510 E/unknown:ReactNative( 4486): ?anon_0_@1:3903588
01-02 12:25:09.510 E/unknown:ReactNative( 4486): ?anon_0_@1:3909393
01-02 12:25:09.510 E/unknown:ReactNative( 4486): SyntheticError@1:165012
01-02 12:25:09.510 E/unknown:ReactNative( 4486): Wrapper@1:165527
01-02 12:25:09.510 E/unknown:ReactNative( 4486): _callSuper@1:150393
01-02 12:25:09.510 E/unknown:ReactNative( 4486): _construct@1:165875
01-02 12:25:09.510 E/unknown:ReactNative( 4486): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 116 | 7 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4631, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

