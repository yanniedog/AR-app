# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 10 friction, 30 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Last 7 days · Unavailable · Partial" with no action on "scroll market"
- Broken: 15.9 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 9.1 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 6.9 s after "leave savings profile"
- Slower: Dropped frames 66% to 82% on "open app"
- Slower: "open Rates from Market" content 3.1 s to 5.1 s
- Slower: Dropped frames 58% to 75% on "open product"
- Slower: Dropped frames 52% to 74% on "scroll open eligibility and constraints"
- Slower: Dropped frames 57% to 80% on "scroll rates 1"
- Slower: "scroll lenders" content 0.8 s to 3.2 s
- Slower: Dropped frames 62% to 79% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 59% to 85% on "open market"
- Slower: "return from bank behaviour" content 2.3 s to 4.7 s
- Slower: Dropped frames 75% to 94% on "open rba"
- Slower: Dropped frames 53% to 71% on "scroll rba"
- Slower: Dropped frames 49% to 74% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 59% to 82% on "open saved"
- Slower: Dropped frames 71% to 88% on "return to rates"
- Slower: Dropped frames 60% to 91% on "verify term deposit rates"
- Slower: Dropped frames 63% to 86% on "inspect term deposit quote"
- Slower: "search Macquarie" content 2.2 s to 4.3 s
- Slower: Dropped frames 72% to 87% on "return from savings search"
- Slower: Dropped frames 64% to 83% on "open unsaved rate"
- Slower: Dropped frames 63% to 79% on "restart with a saved rate"
- Slower: Dropped frames 56% to 71% on "verify saved rate after restart"
- Slower: Dropped frames 48% to 77% on "open product from saved rates"
- Slower: Dropped frames 63% to 81% on "follow browse rates recovery"
- Slower: "choose ongoing savings" content 3.0 s to 7.9 s
- Slower: "reconcile saved savings matches" content 0.0 s to 9.8 s
- Slower: Dropped frames 48% to 67% on "restore audit profile"
- Slower: Dropped frames 52% to 70% on "clear audit requirements"
- Slower: "leave savings profile" content 2.2 s to 12.9 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.9 s
- Slower: Dropped frames 66% to 83% on "restore home loans rates"

**Initial Rates readiness:** 38.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 9.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

- #127 /node: 15.8 s loading capture window · loading samples at least 13.7 s apart · 20.2 s without confirming that loading cleared

**Crawl destination verification:** 8 verified, 1 unverified

- #127 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 163 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 21
Baseline 1.0.604
**Audit live: outcome failed | 1017 s | audit log 830458 bytes (audit-log.txt) https://paste.c-net.org/aa91537b-73db-f4ad-1464-63bf5d686d7a | debug log 5729643 bytes read from host https://paste.c-net.org/abbbc793-2a41-f7b1-9a51-07030342ed82**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 15791 | +4256 | 254/308 | 97 | 581 | 1 errors; start 2948ms |
| 2 | open Rates from Market | 5276 | +2005 | 137/171 | 89 | 617 |  |
| 3 | open product | 55 | +20 | 18/24 | 121 | 644 | boot js-start 1118333, layout-mounted 1119039, cache-read 1119120, hydrated 1119219, splash-hide 1119219, manifest 1120631, resolved 1120712, core-fetched 1128186, core-saved 1130115, browse-ready 1130384, market-core 1130588, details-start 1134902, rows-prepared 1145607, search-index-idle 1145607, detail-filters-idle 1145607, leading-requested 1145607, last-intent 1145607, last-pricing 1146512, leading-scoped 1152081, leading-page 1152081, pricing-ready 1155353, last-rows 1155353, rates-ready 1157089, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8367, filter-runs 2, filter-rows 34851, filter-yields 26, filter-ms 1224, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 352 |
| 4 | scroll product | 770 | +39 | 15/23 | 73 | 640 |  |
| 5 | scroll open fees and features | 778 | +53 | 34/47 | 73 | 678 |  |
| 6 | scroll open eligibility and constraints | 877 | +127 | 29/39 | 85 | 732 |  |
| 7 | scroll product sources | 766 | +16 | 41/59 | 85 | 724 |  |
| 8 | scroll past attributes to history | 794 | -2432 | 39/49 | 97 | 606 |  |
| 9 | back to rates | 52 | -2304 | 52/66 | 89 | 602 |  |
| 10 | scroll rates 1 | 789 | -13 | 35/44 | 89 | 621 |  |
| 11 | scroll rates 2 | 838 | +113 | 21/28 | 109 | 670 |  |
| 12 | scroll rates back | 722 | +18 |  |  | 696 |  |
| 13 | restore rates list after scrolls | 22 | +7 | 15/25 | 69 | 733 |  |
| 14 | open lenders | 6646 | +6608 | 31/33 | 350 | 716 |  |
| 15 | scroll lenders | 761 | +11 | 16/19 | 150 | 723 |  |
| 16 | back from lenders | 61 | +22 | 6/7 | 117 | 728 |  |
| 17 | switch to savings and see a priced account | 92 | +53 | 42/52 | 89 | 740 |  |
| 18 | open savings published catalogue from rates | 51 | +17 | 20/30 | 150 | 734 |  |
| 19 | back from savings catalogue | 62 | +21 | 18/27 | 133 | 756 |  |
| 20 | switch to term deposits and see a priced offer | 3852 | +3815 | 99/126 | 93 | 799 |  |
| 21 | open td published catalogue from rates | 69 | +32 | 18/30 | 105 | 781 |  |
| 22 | back from td catalogue | 54 | +20 | 19/26 | 129 | 757 |  |
| 23 | switch to home loans | 54 | +20 | 8/9 | 150 | 791 |  |
| 24 | open filters | 59 | +22 | 25/26 | 250 | 798 |  |
| 25 | close filters | 51 | +18 | 8/9 | 150 | 807 |  |
| 26 | open market from rates changes | 49 | +9 | 32/42 | 89 | 760 |  |
| 27 | return to rates after changes | 50 | +17 | 18/23 | 129 | 768 |  |
| 28 | open market | 70 | +28 | 28/33 | 109 | 770 |  |
| 29 | open bank behaviour | 61 | +29 | 21/26 | 150 | 774 |  |
| 30 | compare responses to other RBA direction | 823 |  | 22/30 | 101 | 791 |  |
| 31 | return from bank behaviour | 2315 | +2278 | 17/25 | 121 | 797 |  |
| 32 | open bank response fact sheet | 57 | +22 | 35/50 | 101 | 784 |  |
| 33 | verify and dismiss native bank response share | 19 | +6 | 12/18 | 250 | 777 |  |
| 34 | return from bank response fact sheet | 53 | +17 | 12/18 | 133 | 779 |  |
| 35 | open rba | 2988 | +270 | 74/79 | 89 | 793 |  |
| 36 | scroll rba | 844 | +59 | 35/49 | 77 | 786 |  |
| 37 | back from rba | 63 | +20 | 13/19 | 85 | 789 |  |
| 38 | collapse market movers before sharing | 77 | +44 | 7/11 | 93 | 785 |  |
| 39 | open customer benefit ranks | 58 | +28 | 12/13 | 77 | 788 |  |
| 40 | collapse customer benefit before sharing | 57 | +24 | 11/13 | 73 | 786 |  |
| 41 | verify and dismiss native Market changes share | 19 | +6 | 37/50 | 85 | 789 |  |
| 42 | scroll market | 711 | +7 | 14/23 | 61 | 787 |  |
| 43 | open saved | 89 | +55 | 32/39 | 97 | 790 |  |
| 44 | open saved bonus planner | 58 | +25 | 9/13 | 69 | 789 |  |
| 45 | inspect savings switch costs | 63 | +26 | 6/10 | 85 | 790 |  |
| 46 | collapse savings switch costs | 72 | +41 | 9/12 | 69 | 790 |  |
| 47 | return to rates | 49 | +17 | 22/25 | 101 | 805 |  |
| 48 | verify Income Plus rate history | 166 | -2787 | 23/30 | 250 | 490 | 1 errors |
| 49 | start category switch | 157 | +135 | 120/152 | 97 | 518 |  |
| 50 | open term deposits | 7988 | +1723 | 195/246 | 101 | 572 | boot js-start 1617439, layout-mounted 1618521, hydrated 1619215, splash-hide 1619215, cache-read 1621231, core-ready 1621256, manifest 1624957, resolved 1624990, rows-prepared 1630112, search-index-idle 1630112, detail-filters-idle 1630112, leading-requested 1630112, last-intent 1630112, last-pricing 1631361, leading-scoped 1636072, leading-page 1636072, pricing-ready 1637533, last-rows 1637533, rates-ready 1638115, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 14, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4848, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 318, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 101 |
| 51 | verify term deposit rates | 778 | +41 | 21/23 | 97 | 568 |  |
| 52 | inspect term deposit quote | 71 | +32 | 25/29 | 89 | 580 |  |
| 53 | return from term deposit quote | 50 | +14 | 17/18 | 97 | 585 |  |
| 54 | restore home loans | 54 | +22 | 21/25 | 89 | 629 |  |
| 55 | start search from rates | 23 | +10 | 18/24 | 77 | 656 |  |
| 56 | open savings search | 3997 | +1054 | 118/147 | 97 | 500 |  |
| 57 | inspect savings quote | 59 | +23 | 23/30 | 101 | 448 |  |
| 58 | return from savings quote | 11987 | +11951 | 42/57 | 89 | 505 |  |
| 59 | search Macquarie | 169 | -8745 | 74/89 | 150 | 533 |  |
| 60 | verify Macquarie result | 25 | +11 | 11/16 | 17 | 522 | 1 errors |
| 61 | clear query and restore results | 2001 | +1952 | 40/49 | 93 | 540 | 36 errors |
| 62 | return from savings search | 3340 | +340 | 90/103 | 97 | 611 |  |
| 63 | start filter rollback | 21 | +6 | 20/26 | 65 | 644 | 29 errors |
| 64 | open mortgage filter draft | 22553 | +248 | 18/19 | 350 | 615 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 13902 |  | 5/6 | 150 | 641 |  |
| 66 | select fixed in draft | 114 |  | 11/14 | 129 | 645 |  |
| 67 | discard unsaved filter draft | 59 |  | 8/8 | 150 | 620 |  |
| 68 | verify fixed was not applied | 52 |  | 20/22 | 150 | 621 |  |
| 69 | close verified filter draft | 47 |  | 9/10 | 200 | 623 |  |
| 70 | start save from rates | 23 | +6 | 1/1 | 18 | 633 |  |
| 71 | open unsaved rate | 64 | +6 | 20/24 | 85 | 647 |  |
| 72 | save a rate | 57 | +22 | 21/23 | 200 | 640 |  |
| 73 | keep alerts off | 48 | +18 | 5/5 | 133 | 639 |  |
| 74 | leave saved product | 56 | +24 | 14/19 | 97 | 632 |  |
| 75 | restart with a saved rate | 10701 | +1346 | 148/188 | 105 | 312 | 1 errors; start 2982ms |
| 76 | verify saved rate after restart | 92 | +57 | 32/45 | 85 | 308 |  |
| 77 | dismiss update before saved product | 20 | +8 |  |  | 309 |  |
| 78 | open product from saved rates | 55 | +24 | 20/26 | 97 | 620 |  |
| 79 | remove saved rate | 65 | +32 | 8/12 | 53 | 603 |  |
| 80 | leave removed product | 52 | +19 | 14/19 | 113 | 603 |  |
| 81 | follow browse rates recovery | 8783 | +3992 | 179/222 | 97 | 627 |  |
| 82 | start compare from rates | 22 | +10 | 19/26 | 81 | 647 | boot js-start 1910945, layout-mounted 1911495, hydrated 1911589, splash-hide 1911589, cache-read 1917531, core-ready 1917573, market-core 1917776, manifest 1919572, resolved 1919851, post-refresh-wait 1920936, rows-prepared 1979912, search-index-idle 1979912, detail-filters-idle 1979912, leading-requested 1979912, last-intent 1979912, last-pricing 1980928, leading-scoped 1988270, leading-page 1988270, pricing-ready 1991552, last-rows 1991552, rates-ready 1993242, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9371, filter-runs 2, filter-rows 34851, filter-yields 23, filter-ms 1158, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 357 |
| 83 | enter selection mode | 58 | +22 | 14/16 | 65 | 654 |  |
| 84 | select first comparison rate | 61 | +28 | 8/14 | 65 | 656 |  |
| 85 | select second comparison rate | 62 | +31 | 11/15 | 77 | 661 |  |
| 86 | open two-rate comparison | 53 | +13 | 18/27 | 150 | 678 |  |
| 87 | return from two-rate comparison | 55 | +19 | 36/46 | 101 | 620 |  |
| 88 | open savings profile | 20 | +4 | 16/24 | 81 | 699 |  |
| 89 | open savings features | 2424 | -4124 | 19/22 | 200 | 700 |  |
| 90 | require Card access | 52 | +21 | 13/13 | 89 | 742 |  |
| 91 | require PayID | 6847 | +284 | 13/15 | 85 | 611 |  |
| 92 | require Unlimited transactions | 6942 | +358 | 11/14 | 81 | 614 |  |
| 93 | require Bill payment | 9149 | +2689 | 12/14 | 85 | 675 |  |
| 94 | save four savings features | 6793 | +278 | 8/10 | 150 | 705 |  |
| 95 | open savings rate kinds | 50 | +18 | 20/22 | 200 | 696 |  |
| 96 | choose ongoing savings | 4620 | +4581 | 15/18 | 125 | 695 |  |
| 97 | reconcile saved savings matches | 22370 | +22348 | 42/61 | 93 | 721 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 21 | +9 | 14/21 | 97 | 708 |  |
| 99 | clear audit requirements | 54 | +24 | 35/50 | 81 | 699 |  |
| 100 | leave savings profile | 9168 | +9134 | 30/42 | 77 | 711 |  |
| 101 | restore home loans rates | 22 | -7776 | 78/94 | 101 | 733 |  |
| 102 | cold start | 4900 | -13168 | 28/34 | 350 | 321 | 1 errors; start 1725ms |
| 103 | /browse | 28 | +15 | 16/20 | 200 | 613 | boot js-start 2236670, layout-mounted 2236908, hydrated 2236944, splash-hide 2236944, cache-read 2239451, core-ready 2239465, market-core 2239525, manifest 2241101, resolved 2241124, post-refresh-wait 2242278, rows-prepared 2253128, search-index-idle 2253128, detail-filters-idle 2253128, leading-requested 2253128, last-intent 2253128, last-pricing 2253460, leading-scoped 2254047, leading-page 2254047, pricing-ready 2254774, last-rows 2254774, rates-ready 2255018, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1090, filter-runs 2, filter-rows 34851, filter-yields 20, filter-ms 125, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 39 |
| 104 | /watchlist | 23 | +7 | 12/17 | 69 | 621 |  |
| 105 | /market | 22 | +9 | 12/15 | 69 | 623 |  |
| 106 | /tools | 2925 | +2912 | 21/28 | 400 | 253 | 1 errors |
| 107 | /trends | 21 | +6 | 21/30 | 150 | 251 |  |
| 108 | /search | 29 | +13 | 35/46 | 150 | 578 | boot js-start 2281921, layout-mounted 2282113, hydrated 2282244, splash-hide 2282244, cache-read 2284649, core-ready 2284682, rows-prepared 2284952, search-index-idle 2284952, detail-filters-idle 2284952, last-intent 2284952, manifest 2288173, resolved 2288193, post-refresh-wait 2288907, leading-requested 2310121, last-pricing 2310569, leading-scoped 2311722, leading-page 2311722, pricing-ready 2312866, last-rows 2312866, rates-ready 2313090, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1752, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 105, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 30 |
| 109 | /banks | 26 | +14 | 34/36 | 133 | 601 |  |
| 110 | /bank-behaviour | 30 | +16 | 20/26 | 125 | 600 |  |
| 111 | /bank-rates | 3653 | +3641 | 19/27 | 117 | 620 |  |
| 112 | /categories | 28 | +12 | 35/44 | 109 | 653 |  |
| 113 | /catalogue | 13805 | +13793 | 37/46 | 109 | 595 |  |
| 114 | /compare | 23 | +10 |  |  | 702 |  |
| 115 | /matches | 20 | +7 | 30/40 | 105 | 696 |  |
| 116 | /calculator | 2841 | +2829 | 22/28 | 250 | 272 | 1 errors |
| 117 | /projections | 7866 | +7853 | 17/21 | 450 | 271 | 1 errors |
| 118 | /profile | 20 | +8 | 14/21 | 65 | 268 |  |
| 119 | /research | 2293 | +2251 | 18/28 | 81 | 312 |  |
| 120 | /rba | 19 | +7 | 15/22 | 150 | 327 |  |
| 121 | /rba-response | 20 | +7 | 18/28 | 105 | 333 |  |
| 122 | /settings | 20 | +7 | 23/30 | 73 | 344 |  |
| 123 | /about | 21 | +9 | 14/21 | 73 | 338 |  |
| 124 | /terms | 19 | +7 | 15/20 | 69 | 340 |  |
| 125 | /privacy | 20 | +8 |  |  | 339 |  |
| 126 | /third-party-notices | 20 | +8 | 12/21 | 89 | 343 |  |
| 127 | /node | 22442 | +22429 | 31/37 | 150 | 625 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 128 | /passthrough | 22 | +10 | 34/43 | 133 | 640 |  |
| 129 | /calculation-receipt | 22 | +10 | 15/21 | 73 | 641 |  |
| 130 | /rate-receipt | 22 | +10 | 9/10 | 69 | 686 |  |
| 131 | warm resume | 529 | -419 | 7/7 | 109 | 482 |  |
| 132 | cold relaunch | 7749 | +3586 | 39/47 | 300 | 324 | 1 errors; start 1885ms |
| 133 | about | 19 | +6 | 13/19 | 200 | 313 |  |
| 134 | audit screen | 55 | +21 | 120/193 | 73 | 313 |  |
| 135 | audit 0 min | 0 | 0 | 23/26 | 93 | 695 |  |
| 136 | audit 1 min | 0 | 0 | 336/362 | 129 | 946 | 80 errors |
| 137 | audit 2 min | 0 |  | 927/1016 | 133 | 1010 | 80 errors |
| 138 | audit 4 min | 0 | 0 | 478/505 | 133 | 1039 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 729/792 | 125 | 1258 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 353/399 | 125 | 1145 | 80 errors |
| 141 | audit 8 min | 0 |  | 938/1003 | 150 | 1213 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 576/612 | 133 | 1186 | 80 errors |
| 143 | audit 11 min | 0 |  | 516/558 | 121 | 1280 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 365/407 | 117 | 1383 | 80 errors |
| 145 | audit 13 min | 0 | 0 | 797/877 | 133 | 1341 | 80 errors |
| 146 | audit 15 min | 0 | 0 | 238/271 | 53 | 1364 |  |
| 147 | audit 16 min | 0 |  | 18/22 | 105 | 1365 |  |
| 148 | audit finished | 0 | 0 | 87/131 | 73 | 1357 |  |
| 149 | audit result 1 | 0 | 0 | 86/124 | 77 | 1352 |  |
| 150 | audit result 2 | 0 | 0 | 14/25 | 81 | 1352 |  |
| 151 | audit result 3 | 0 | 0 | 33/50 | 89 | 1351 |  |
| 152 | audit result 4 | 0 | 0 | 34/49 | 77 | 1352 |  |
| 153 | audit result 5 | 0 | 0 | 31/47 | 81 | 1354 |  |
| 154 | audit result 6 | 0 | 0 | 16/24 | 77 | 1354 |  |
| 155 | audit result 7 | 0 | 0 | 20/30 | 77 | 1353 |  |
| 156 | audit result 8 | 0 | 0 | 16/23 | 69 | 1356 |  |
| 157 | audit result 9 | 0 | 0 | 16/26 | 85 | 1355 |  |
| 158 | audit result 10 | 0 | 0 | 14/22 | 77 | 1356 |  |
| 159 | audit result 11 | 0 | 0 | 16/23 | 69 | 1358 |  |
| 160 | audit result 12 | 0 | 0 | 16/24 | 77 | 1359 |  |
| 161 | about for debug log | 22 | +7 | 31/52 | 81 | 1210 |  |
| 162 | debug log screen | 25 | +11 | 117/195 | 69 | 1206 |  |
| 163 | debug log uploaded | 0 | 0 | 24/31 | 101 | 1449 |  |

## Fatal lines
```
61 E/AndroidRuntime(25083): FATAL EXCEPTION: UiAutomation
63 E/unknown:MountItemDispatcher(23509): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8428 for commandId: blur
```

## Errors

### 1 open app
```
01-01 22:33:07.428 E/australianrates(17910): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 22:41:26.586 E/australianrates(23509): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 22:43:39.594 E/FrameTracker(23509): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 61 clear query and restore results
```
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.accessibilityservice.AccessibilityService$IAccessibilityServiceClientWrapper$$ExternalSyntheticLambda8.run(Unknown Source:6)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.accessibilityservice.AccessibilityService$IAccessibilityServiceClientWrapper.$r8$lambda$09cnCCQeC7txVafv5NeCrjYkmcY(Unknown Source:0)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.accessibilityservice.AccessibilityService$IAccessibilityServiceClientWrapper.lambda$onAccessibilityEvent$2(AccessibilityService.java:2925)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.accessibilityservice.IAccessibilityServiceConnection$Stub$Proxy.findAccessibilityNodeInfoByAccessibilityId(IAccessibilityServiceConnection.java:1161)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.os.BinderProxy.transact(BinderProxy.java:584)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.os.BinderProxy.transactNative(Native Method)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 22:43:51.517 E/AndroidRuntime(25083): 	at android.os.Handler.handleCallback(Handler.java:958)
```

### 63 start filter rollback
```
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	... 19 more
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.os.Looper.loop(Looper.java:294)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 22:44:08.036 E/unknown:MountItemDispatcher(23509): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-01 22:46:19.831 E/australianrates(26831): Not starting debugger since process cannot load the jdwp agent.
```

### 102 cold start
```
01-01 22:51:46.809 E/australianrates(30599): Not starting debugger since process cannot load the jdwp agent.
```

### 106 /tools
```
01-01 22:52:32.215 E/australianrates(31206): Not starting debugger since process cannot load the jdwp agent.
```

### 116 /calculator
```
01-01 22:54:44.322 E/australianrates(32720): Not starting debugger since process cannot load the jdwp agent.
```

### 117 /projections
```
01-01 22:55:03.679 E/australianrates(  754): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
01-01 22:58:35.201 E/australianrates( 4083): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
01-01 22:59:57.858 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":12731,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":360.8,"liveStage:revision:verified:ms":83.9,"liveStage:Core asset:downloaded:ms":293.5,"liveStage:Core asset:hash-verified:ms":5.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":498.1,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":234.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":684.4,"liveStage:Details asset:downloaded:ms":1756.3,"liveStage:Details asset:hash-verified:ms":80,"liveStage:Details asset:native-inflated-and-t…
01-01 22:59:57.860 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 22:59:57.860 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 22:59:57.860 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 22:59:57.860 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 22:59:57.860 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 22:59:57.860 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 22:59:57.860 E/unknown:ReactNative( 4083): _next@1:597059
```

### 137 audit 2 min
```
01-01 23:01:17.574 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":8158.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":2892.3,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":2892.3,"firstReadyFrameObserved":true,"firstReadyFrameMs":2191.155570999719,"backgroundSettleMs":4541.5,"destinationReadinessMs":2191.2,"backgroundTasks":"Product details, Search index availability","backMs":331.4,"firstBackMs"…
01-01 23:01:17.576 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:01:17.576 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:01:17.576 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:01:17.576 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:01:17.576 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:01:17.576 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:01:17.576 E/unknown:ReactNative( 4083): _next@1:597059
```

### 138 audit 4 min
```
01-01 23:02:57.502 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-first-pass.route.rates.search.filters.open","label":"route.rates: search.filters.open (first-pass)","kind":"journey","status":"fail","durationMs":1649.8,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-26","actionMs":0.4,"preActionWaitMs":6.8,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
01-01 23:02:57.505 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:02:57.505 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:02:57.505 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:02:57.505 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:02:57.505 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:02:57.505 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:02:57.505 E/unknown:ReactNative( 4083): _next@1:597059
```

### 139 audit 6 min
```
01-01 23:04:24.536 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-first-pass.redirect.node.redirect.node.verify","label":"redirect.node: redirect.node.verify (first-pass)","kind":"journey","status":"fail","durationMs":3247.8,"metrics":{"journeyId":"redirect.node.redirect.node.verify","journeyLabel":"redirect.node: redirect.node.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.node","semanticActionId":"redirect.node.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":167.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":2461.5,"forwardWorkMs":2461.5,"navigationCommitMs":1161.1,"firstReadyFrameMs":1300.4,"firstReadyFra…
01-01 23:04:24.537 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:04:24.537 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:04:24.537 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:04:24.537 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:04:24.537 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:04:24.537 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:04:24.537 E/unknown:ReactNative( 4083): _next@1:597059
```

### 140 audit 7 min
```
01-01 23:05:38.986 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1534.3,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Bank%7C934b3b27-224e-41b9-a827-2032ec619780%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"rend…
01-01 23:05:38.988 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:05:38.988 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:05:38.988 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:05:38.988 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:05:38.988 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:05:38.988 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:05:38.988 E/unknown:ReactNative( 4083): _next@1:597059
```

### 141 audit 8 min
```
01-01 23:06:33.937 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.9,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
01-01 23:06:33.942 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:06:33.942 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:06:33.942 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:06:33.942 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:06:33.942 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:06:33.942 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:06:33.942 E/unknown:ReactNative( 4083): _next@1:597059
```

### 142 audit 10 min
```
01-01 23:08:29.342 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-repeat.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (repeat)","kind":"journey","status":"fail","durationMs":3564.5,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":1081.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1705.1,"forwardWorkMs":1705.1,"navigationCommitMs":1258.5,"firstReadyFrameMs":446.6,"firstReadyFrameObserved":true,"readinessMs":4…
01-01 23:08:29.345 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:08:29.345 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:08:29.345 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:08:29.345 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:08:29.345 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:08:29.345 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:08:29.345 E/unknown:ReactNative( 4083): _next@1:597059
```

### 143 audit 11 min
```
01-01 23:10:11.086 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-repeat.route.receipt.receipt.back-to-product","label":"route.receipt: receipt.back-to-product (repeat)","kind":"journey","status":"fail","durationMs":1734.2,"metrics":{"journeyId":"route.receipt.receipt.back-to-product","journeyLabel":"route.receipt: receipt.back-to-product","iteration":"warm","passId":"repeat","scenarioId":"route.receipt","semanticActionId":"receipt.back-to-product","depth":1,"plannedExpectedPath":"/product/Police%20Bank%7C934b3b27-224e-41b9-a827-2032ec619780%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Police%20Bank%7C934b3b27-224e-41b9-a827-2032ec619780%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"receipt.evidence","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":3,"actionRevisionAfter":4,"renderRevisionBefore":"Police Bank|934b3b27-224e-41b9-a827-2032ec61…
01-01 23:10:11.088 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:10:11.088 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:10:11.088 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:10:11.088 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:10:11.088 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:10:11.088 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:10:11.088 E/unknown:ReactNative( 4083): _next@1:597059
```

### 144 audit 12 min
```
01-01 23:11:08.552 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1543.5,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Police%20Bank%7C934b3b27-224e-41b9-a827-2032ec619780%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevision…
01-01 23:11:08.554 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:11:08.554 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:11:08.554 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:11:08.554 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:11:08.554 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:11:08.554 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:11:08.554 E/unknown:ReactNative( 4083): _next@1:597059
```

### 145 audit 13 min
```
01-01 23:12:04.126 E/ReactNativeJS( 4083): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydli122-c35ae2c13ed970ee","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":5.5,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
01-01 23:12:04.129 E/unknown:ReactNative( 4083): ?anon_0_@1:3903588
01-01 23:12:04.129 E/unknown:ReactNative( 4083): ?anon_0_@1:3909393
01-01 23:12:04.129 E/unknown:ReactNative( 4083): SyntheticError@1:165012
01-01 23:12:04.129 E/unknown:ReactNative( 4083): Wrapper@1:165527
01-01 23:12:04.129 E/unknown:ReactNative( 4083): _callSuper@1:150393
01-01 23:12:04.129 E/unknown:ReactNative( 4083): _construct@1:165875
01-01 23:12:04.129 E/unknown:ReactNative( 4083): _next@1:597059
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
CDR values within rate type and published term: value present 4661, source unit unverified 2, value absent 2, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

