# App explorer: 1.0.558 (614)

**Real-use session FAIL vs 1.0.556: 5 broken, 18 friction, 74 slower**

- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "open mortgage filter draft again" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: 95% dropped frames on "narrow saved accounts to an empty search"
- Friction: Spinner 22.1 s on "open app"
- Friction: No reaction for at least 4.8 s after "open Rates from Market"
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 5.8 s after "scroll lenders"
- Friction: No reaction for at least 4.8 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 4.8 s after "return to rates after changes"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 9.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.7 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 20.2 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 14.3 s after "require PayID"
- Friction: No reaction for at least 11.9 s after "require Bill payment"
- Friction: No reaction for at least 11.8 s after "open savings rate kinds"
- Friction: No reaction for at least 4.7 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.6 s after "restore audit profile"
- Friction: No reaction for at least 9.4 s after "restore home loans rates"
- Slower: Dropped frames 40% to 80% on "open app"
- Slower: "open app" content 6.1 s to 9.2 s
- Slower: "open app" reaction from 6.1 s to 9.2 s
- Slower: Dropped frames 44% to 84% on "open Rates from Market"
- Slower: "open Rates from Market" content 6.1 s to 12.0 s
- Slower: Dropped frames 45% to 78% on "open product"
- Slower: Dropped frames 35% to 76% on "scroll product"
- Slower: Dropped frames 30% to 67% on "scroll open fees and features"
- Slower: Dropped frames 32% to 60% on "scroll open eligibility and constraints"
- Slower: Dropped frames 37% to 62% on "scroll product sources"
- Slower: Dropped frames 39% to 74% on "scroll past attributes to history"
- Slower: Dropped frames 37% to 90% on "back to rates"
- Slower: Dropped frames 38% to 84% on "scroll rates 1"
- Slower: Dropped frames 45% to 78% on "scroll rates 2"
- Slower: Dropped frames 33% to 79% on "restore rates list after scrolls"
- Slower: Dropped frames 42% to 87% on "switch to savings and see a priced account"
- Slower: Dropped frames 50% to 71% on "open savings published catalogue from rates"
- Slower: "open savings published catalogue from rates" content 2.9 s to 11.0 s
- Slower: "open savings published catalogue from rates" reaction from 2.9 s to at least 4.8 s
- Slower: Dropped frames 61% to 83% on "back from savings catalogue"
- Slower: Dropped frames 42% to 77% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 51% to 81% on "open td published catalogue from rates"
- Slower: Dropped frames 53% to 85% on "back from td catalogue"
- Slower: Dropped frames 68% to 87% on "open filters"
- Slower: Dropped frames 39% to 88% on "open market from rates changes"
- Slower: Dropped frames 48% to 81% on "return to rates after changes"
- Slower: "return to rates after changes" content 2.7 s to 10.1 s
- Slower: "return to rates after changes" reaction from 2.7 s to at least 4.8 s
- Slower: Dropped frames 37% to 85% on "open market"
- Slower: Dropped frames 44% to 76% on "open bank behaviour"
- Slower: Dropped frames 39% to 74% on "return from bank behaviour"
- Slower: Dropped frames 36% to 79% on "open bank response fact sheet"
- Slower: "open bank response fact sheet" content 2.9 s to 5.2 s
- Slower: Dropped frames 50% to 73% on "verify and dismiss native bank response share"
- Slower: Dropped frames 28% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 37% to 92% on "open rba"
- Slower: Dropped frames 28% to 60% on "scroll rba"
- Slower: Dropped frames 32% to 71% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 21% to 83% on "scroll market"
- Slower: Dropped frames 37% to 91% on "open saved"
- Slower: Dropped frames 48% to 90% on "return to rates"
- Slower: Dropped frames 44% to 82% on "start category switch"
- Slower: Dropped frames 45% to 79% on "open term deposits"
- Slower: Dropped frames 47% to 83% on "verify term deposit rates"
- Slower: Dropped frames 53% to 75% on "inspect term deposit quote"
- Slower: "inspect term deposit quote" content 2.7 s to 15.7 s
- Slower: "inspect term deposit quote" reaction from 2.7 s to at least 9.5 s
- Slower: Dropped frames 43% to 83% on "restore home loans"
- Slower: Dropped frames 47% to 89% on "open savings search"
- Slower: Dropped frames 39% to 73% on "inspect savings quote"
- Slower: Dropped frames 39% to 85% on "return from savings quote"
- Slower: Dropped frames 73% to 88% on "search Macquarie"
- Slower: Dropped frames 50% to 81% on "clear query and restore results"
- Slower: Dropped frames 60% to 80% on "return from savings search"
- Slower: Dropped frames 50% to 67% on "start filter rollback"
- Slower: "start save from rates" content 0.0 s to 22.5 s
- Slower: "start save from rates" reaction from 2.0 s to at least 20.2 s
- Slower: Dropped frames 59% to 95% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 2.4 s
- Slower: Dropped frames 29% to 89% on "open savings profile"
- Slower: "require PayID" content 9.2 s to 19.5 s
- Slower: "require PayID" reaction from 9.2 s to at least 14.3 s
- Slower: "require Bill payment" content 9.1 s to 16.6 s
- Slower: "open savings rate kinds" content 10.6 s to 17.7 s
- Slower: Dropped frames 33% to 83% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 5.1 s to 12.4 s
- Slower: Dropped frames 54% to 84% on "reset empty savings view"
- Slower: Dropped frames 41% to 87% on "open a priced matching account"
- Slower: Dropped frames 22% to 65% on "restore audit profile"
- Slower: Dropped frames 25% to 77% on "clear audit requirements"
- Slower: Dropped frames 40% to 85% on "leave savings profile"
- Slower: Dropped frames 42% to 84% on "restore home loans rates"
- Slower: "restore home loans rates" content 2.0 s to 17.0 s
- Slower: "restore home loans rates" reaction from 2.0 s to at least 9.4 s

**Initial Rates readiness:** 183.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 16.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode full | 149 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 20
Baseline 1.0.556
**Audit live: outcome failed | 1207 s | audit log 910606 bytes (audit-log.txt) https://paste.c-net.org/ffd86a38-0e92-c0f1-1cd5-cbfcea55e0f5 | debug log 6082077 bytes read from host https://paste.c-net.org/ef73efc6-302c-fb55-6ff9-38edaed9486c**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 28151 | +15306 | 309/385 | 105 | 503 | 1 errors; start 3073ms |
| 2 | open Rates from Market | 12120 | +9947 | 135/160 | 109 | 532 |  |
| 3 | open product | 74 | +42 | 18/23 | 101 | 539 |  |
| 4 | scroll product | 727 | -30 | 19/25 | 81 | 532 |  |
| 5 | scroll open fees and features | 861 | +109 | 32/48 | 81 | 532 |  |
| 6 | scroll open eligibility and constraints | 784 | +14 | 15/25 | 69 | 534 |  |
| 7 | scroll product sources | 914 | -2302 | 31/50 | 85 | 533 |  |
| 8 | scroll past attributes to history | 732 | +7 | 35/47 | 105 | 583 |  |
| 9 | back to rates | 59 | +24 | 18/20 | 97 | 611 |  |
| 10 | scroll rates 1 | 822 | -2337 | 36/43 | 113 | 629 |  |
| 11 | scroll rates 2 | 790 | +75 | 21/27 | 113 | 627 |  |
| 12 | scroll rates back | 717 | +28 |  |  | 640 |  |
| 13 | restore rates list after scrolls | 30 | +21 | 19/24 | 93 | 658 |  |
| 14 | open lenders | 56 | +26 | 18/23 | 400 | 660 |  |
| 15 | scroll lenders | 925 | +118 | 15/16 | 150 | 673 |  |
| 16 | back from lenders | 53 | +29 | 5/6 | 250 | 697 | boot js-start 810722, layout-mounted 811401, cache-read 811481, hydrated 811594, splash-hide 811594, manifest 813274, resolved 813353, core-fetched 824424, core-saved 825784, market-core 826242, details-start 826394, details-fetched 835660, suitability-built 837391, details-saved 837564, post-refresh-wait 841202, refresh-done 842136, rows-prepared 854930, search-index-idle 854930, detail-filters-idle 854930, leading-requested 854930, last-intent 854930, last-pricing 855375, leading-scoped 860991, leading-page 860991, pricing-ready 993159, last-rows 993159, rates-ready 993881, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 5346, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 81846, filter-runs 3, filter-rows 50535, filter-yields 50, filter-ms 784, sort-runs 1, sort-rows 2167, sort-yields 6, sort-ms 99 |
| 17 | switch to savings and see a priced account | 3409 | +3383 | 72/83 | 105 | 700 |  |
| 18 | open savings published catalogue from rates | 7105 | +7073 | 22/31 | 125 | 684 |  |
| 19 | back from savings catalogue | 57 | +19 | 20/24 | 117 | 697 |  |
| 20 | switch to term deposits and see a priced offer | 3779 | +3748 | 93/121 | 93 | 721 |  |
| 21 | open td published catalogue from rates | 66 | +40 | 25/31 | 129 | 708 |  |
| 22 | back from td catalogue | 52 | +27 | 22/26 | 133 | 728 |  |
| 23 | switch to home loans | 80 | +52 | 9/11 | 117 | 748 |  |
| 24 | open filters | 71 | +46 | 20/23 | 250 | 758 |  |
| 25 | close filters | 60 | +33 | 7/7 | 250 | 747 |  |
| 26 | open market from rates changes | 69 | +43 | 35/40 | 101 | 719 |  |
| 27 | return to rates after changes | 7243 | +7218 | 22/27 | 105 | 740 |  |
| 28 | open market | 56 | +31 | 23/27 | 150 | 733 |  |
| 29 | open bank behaviour | 61 | +27 | 22/29 | 150 | 747 |  |
| 30 | compare responses to cuts | 62 | +34 | 10/12 | 69 | 742 |  |
| 31 | return from bank behaviour | 50 | +16 | 20/27 | 97 | 738 |  |
| 32 | open bank response fact sheet | 3075 | +3049 | 52/66 | 93 | 743 |  |
| 33 | verify and dismiss native bank response share | 20 | +9 | 16/22 | 150 | 741 |  |
| 34 | return from bank response fact sheet | 58 | +23 | 15/20 | 129 | 741 |  |
| 35 | open rba | 2874 | +358 | 90/98 | 73 | 754 |  |
| 36 | scroll rba | 825 | +62 | 29/48 | 81 | 749 |  |
| 37 | back from rba | 69 | +31 | 15/17 | 89 | 750 |  |
| 38 | collapse market movers before sharing | 71 | +43 | 9/12 | 77 | 747 |  |
| 39 | open customer benefit ranks | 75 | +42 | 9/11 | 73 | 750 |  |
| 40 | collapse customer benefit before sharing | 52 | +21 | 7/10 | 85 | 748 |  |
| 41 | verify and dismiss native Market changes share | 21 | +11 | 24/34 | 125 | 751 |  |
| 42 | scroll market | 873 | +172 | 25/30 | 109 | 749 |  |
| 43 | open saved | 99 | +68 | 21/23 | 105 | 750 |  |
| 44 | open saved bonus planner | 67 | +38 | 7/10 | 101 | 750 |  |
| 45 | inspect savings switch costs | 75 | +45 | 6/9 | 97 | 751 |  |
| 46 | collapse savings switch costs | 71 | +44 | 10/11 | 89 | 752 |  |
| 47 | return to rates | 98 | +73 | 18/20 | 133 | 763 |  |
| 48 | verify Income Plus rate history | 3159 | +369 | 17/25 | 400 | 255 | 1 errors |
| 49 | start category switch | 81 | +50 | 159/193 | 105 | 256 |  |
| 50 | open term deposits | 4269 | +410 | 108/136 | 93 | 301 | boot js-start 1253903, layout-mounted 1254743, hydrated 1255543, splash-hide 1255543, cache-read 1258256, core-ready 1258288, manifest 1262545, resolved 1262573, rows-prepared 1263398, search-index-idle 1263398, detail-filters-idle 1263398, leading-requested 1263398, last-intent 1263398, last-pricing 1265602, leading-scoped 1270741, leading-page 1270741, pricing-ready 1271623, last-rows 1271623, rates-ready 1271855, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4755, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 115, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 38 |
| 51 | verify term deposit rates | 7915 | +7166 | 141/169 | 93 | 488 |  |
| 52 | inspect term deposit quote | 11884 | +11853 | 21/28 | 93 | 516 |  |
| 53 | return from term deposit quote | 56 | +26 | 15/18 | 150 | 505 |  |
| 54 | restore home loans | 3641 | +868 | 109/132 | 89 | 527 |  |
| 55 | start search from rates | 21 | +8 | 20/28 | 81 | 584 |  |
| 56 | open savings search | 4382 | +4329 | 64/72 | 101 | 565 |  |
| 57 | inspect savings quote | 61 | +33 | 22/30 | 97 | 565 |  |
| 58 | return from savings quote | 52 | +21 | 17/20 | 97 | 562 |  |
| 59 | search Macquarie | 127 | +40 | 72/82 | 150 | 577 |  |
| 60 | verify Macquarie result | 21 | +9 | 12/16 | 19 | 568 | 1 errors |
| 61 | clear query and restore results | 60 | +19 | 26/32 | 97 | 581 |  |
| 62 | return from savings search | 3951 | +3925 | 111/139 | 97 | 601 |  |
| 63 | start filter rollback | 23 | +9 | 16/24 | 69 | 619 | 29 errors |
| 64 | open mortgage filter draft | 22534 | +22504 | 19/23 | 300 | 613 | no settle; UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 65 | open mortgage filter draft again | 53 |  |  |  | 602 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 66 | start save from rates | 22485 | +22474 | 21/24 | 48 | 660 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | start compare from rates | 22619 | +22605 | 53/56 | 250 | 684 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 68 | open savings profile | 23 | +14 | 25/28 | 150 | 652 |  |
| 69 | open savings features | 60 | -4241 | 19/20 | 200 | 636 |  |
| 70 | require Card access | 130 | +104 | 10/11 | 113 | 642 |  |
| 71 | require PayID | 16699 | +10317 | 8/9 | 150 | 643 |  |
| 72 | require Unlimited transactions | 64 | +32 | 13/14 | 105 | 655 |  |
| 73 | require Bill payment | 16746 | +10303 | 11/12 | 150 | 674 |  |
| 74 | save four savings features | 78 | +52 | 13/15 | 133 | 662 |  |
| 75 | open savings rate kinds | 14180 | +5626 | 17/18 | 250 | 670 |  |
| 76 | choose ongoing savings | 67 | +40 | 16/16 | 150 | 667 |  |
| 77 | reconcile saved savings matches | 12540 | +10377 | 60/72 | 89 | 669 |  |
| 78 | narrow saved accounts to an empty search | 71 | -6 | 82/86 | 150 | 667 |  |
| 79 | reset empty savings view | 74 | +50 | 32/38 | 97 | 671 |  |
| 80 | open a priced matching account | 74 | +45 | 27/31 | 89 | 678 | 1 errors |
| 81 | restore audit profile | 23 | +14 | 15/23 | 85 | 701 |  |
| 82 | clear audit requirements | 60 | +36 | 40/52 | 93 | 681 |  |
| 83 | leave savings profile | 62 | -8503 | 17/20 | 85 | 686 |  |
| 84 | restore home loans rates | 25469 | +25456 | 257/305 | 97 | 718 |  |
| 85 | cold start | 7893 | +6319 | 38/55 | 200 | 271 | 1 errors; start 1977ms |
| 86 | /browse | 4757 | +4742 | 24/26 | 150 | 448 | boot js-start 1696274, layout-mounted 1696507, hydrated 1696666, splash-hide 1696666, cache-read 1699396, core-ready 1699415, market-core 1699473, manifest 1701785, resolved 1701805, post-refresh-wait 1702527, rows-prepared 1719679, search-index-idle 1719679, detail-filters-idle 1719679, leading-requested 1719679, last-intent 1719679, last-pricing 1720152, leading-scoped 1721154, leading-page 1721154, pricing-ready 1722272, last-rows 1722272, rates-ready 1722700, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 66, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1707, filter-runs 2, filter-rows 37741, filter-yields 37, filter-ms 239, sort-runs 1, sort-rows 2167, sort-yields 6, sort-ms 77 |
| 87 | /watchlist | 27 | +17 | 16/20 | 89 | 455 |  |
| 88 | /market | 7174 | +5024 | 27/33 | 81 | 473 |  |
| 89 | /tools | 22 | -100 | 19/24 | 150 | 493 |  |
| 90 | /trends | 30 | +20 | 10/12 | 200 | 505 |  |
| 91 | /search | 37 | +25 | 27/31 | 150 | 598 |  |
| 92 | /banks | 35 | +22 | 33/37 | 121 | 606 |  |
| 93 | /bank-behaviour | 22 | +13 | 25/29 | 129 | 592 |  |
| 94 | /bank-rates | 21 | +9 | 24/29 | 89 | 620 |  |
| 95 | /categories | 38 | +28 | 35/39 | 121 | 637 |  |
| 96 | /catalogue | 28 | +18 | 36/42 | 129 | 654 |  |
| 97 | /compare | 25 | +16 | 11/15 | 150 | 622 |  |
| 98 | /matches | 28 | +17 | 38/43 | 117 | 644 |  |
| 99 | /calculator | 23 | -73 | 17/21 | 85 | 634 |  |
| 100 | /projections | 24 | -14 | 33/36 | 101 | 629 |  |
| 101 | /profile | 26 | +16 | 18/22 | 77 | 649 |  |
| 102 | /research | 25 | +15 | 23/24 | 93 | 642 |  |
| 103 | /rba | 23 | +13 | 18/24 | 65 | 652 |  |
| 104 | /rba-response | 22 | +11 | 24/28 | 85 | 663 |  |
| 105 | /settings | 24 | +15 | 33/38 | 73 | 705 |  |
| 106 | /about | 22 | +12 | 17/24 | 93 | 701 |  |
| 107 | /terms | 23 | +12 | 15/21 | 85 | 711 |  |
| 108 | /privacy | 23 | +11 | 1/2 | 18 | 690 |  |
| 109 | /third-party-notices | 34 | +23 | 19/21 | 77 | 721 |  |
| 110 | /node | 26 | -2161 | 38/44 | 105 | 743 |  |
| 111 | /passthrough | 23 | -2151 | 35/41 | 150 | 715 |  |
| 112 | /calculation-receipt | 22 | +10 | 17/22 | 105 | 627 |  |
| 113 | /rate-receipt | 25 | +12 | 7/8 | 93 | 633 |  |
| 114 | warm resume | 3604 | +3007 | 6/7 | 200 | 628 |  |
| 115 | cold relaunch | 8529 | +7007 | 45/57 | 350 | 271 | 1 errors; start 2463ms |
| 116 | about | 46 | +34 | 7/8 | 350 | 319 |  |
| 117 | audit screen | 73 | +40 | 135/202 | 81 | 327 |  |
| 118 | audit 0 min | 0 | 0 | 32/32 | 109 | 767 |  |
| 119 | audit 1 min | 0 |  | 934/997 | 150 | 850 | 80 errors |
| 120 | audit 3 min | 0 |  | 502/535 | 133 | 1035 | 80 errors |
| 121 | audit 5 min | 0 | 0 | 627/675 | 150 | 1116 | 80 errors |
| 122 | audit 6 min | 0 | 0 | 726/792 | 125 | 1384 | 80 errors |
| 123 | audit 7 min | 0 | 0 | 35/37 | 150 | 1177 | 19 errors |
| 124 | audit 8 min | 0 |  | 158/172 | 150 | 1200 | 80 errors |
| 125 | audit 10 min | 0 | 0 | 1049/1105 | 150 | 1205 | 80 errors |
| 126 | audit 11 min | 0 | 0 | 520/551 | 150 | 1333 | 80 errors |
| 127 | audit 12 min | 0 |  | 495/543 | 133 | 1301 | 80 errors |
| 128 | audit 13 min | 0 | 0 | 375/406 | 133 | 1379 | 80 errors |
| 129 | audit 14 min | 0 | 0 | 144/149 | 150 | 1313 | 76 errors |
| 130 | audit 16 min | 0 |  | 734/785 | 150 | 1428 | 80 errors |
| 131 | audit 17 min | 0 |  | 187/197 | 57 | 1433 | 80 errors |
| 132 | audit 18 min | 0 |  | 160/174 | 61 | 1449 |  |
| 133 | audit 20 min | 0 |  | 27/31 | 93 | 1409 |  |
| 134 | audit finished | 0 | 0 | 110/150 | 89 | 1452 |  |
| 135 | audit result 1 | 0 | 0 |  |  | 1441 |  |
| 136 | audit result 2 | 0 | 0 |  |  | 1441 |  |
| 137 | audit result 3 | 0 | 0 |  |  | 1440 |  |
| 138 | audit result 4 | 0 | 0 |  |  | 1441 |  |
| 139 | audit result 5 | 0 | 0 |  |  | 1443 |  |
| 140 | audit result 6 | 0 | 0 |  |  | 1442 |  |
| 141 | audit result 7 | 0 | 0 |  |  | 1443 |  |
| 142 | audit result 8 | 0 | 0 |  |  | 1445 |  |
| 143 | audit result 9 | 0 | 0 |  |  | 1444 |  |
| 144 | audit result 10 | 0 | 0 |  |  | 1445 |  |
| 145 | audit result 11 | 0 | 0 |  |  | 1447 |  |
| 146 | audit result 12 | 0 | 0 |  |  | 1447 |  |
| 147 | about for debug log | 32 | +20 | 22/29 | 85 | 1319 |  |
| 148 | debug log screen | 25 | +13 | 124/185 | 77 | 1283 |  |
| 149 | debug log uploaded | 0 | 0 | 27/30 | 250 | 1509 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19741): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9636 for commandId: blur
```

## Errors

### 1 open app
```
12-17 02:38:43.294 E/australianrates(14778): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 02:46:06.331 E/australianrates(19741): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 02:48:00.282 E/FrameTracker(19741): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	... 19 more
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at B3.h.doFrame(SourceFile:1)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.os.Looper.loop(Looper.java:294)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 02:48:17.533 E/unknown:MountItemDispatcher(19741): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 80 open a priced matching account
```
12-17 02:52:32.005 E/FrameTracker(19741): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 85 cold start
```
12-17 02:53:29.971 E/australianrates(24590): Not starting debugger since process cannot load the jdwp agent.
```

### 115 cold relaunch
```
12-17 02:59:09.804 E/australianrates(28435): Not starting debugger since process cannot load the jdwp agent.
```

### 119 audit 1 min
```
12-17 03:00:43.054 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":20161.1,"metrics":{"executionAttempted":true,"allowlistedSource":true,"liveStage:dates-index:fetched:ms":311.1,"liveStage:revision:verified:ms":66.8,"liveStage:Core asset:downloaded:ms":343.8,"liveStage:Core asset:hash-verified:ms":5.2,"liveStage:Core asset:native-inflated-and-text-decoded:ms":587.5,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":326.7,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":996.6,"liveStage:Details asset:downloaded:ms":2356.6,"liveStage:Details asset:hash-verified:ms":55.4,"liveStage:Details asset:native-inflated-and-text-decoded:ms":2753.7,"liveStage:Details asset:inflated:ms":0.1,"liveStage:Details asset:text-decoded:ms":0,"liveStage:Details asset:decoded:ms":1424,"stepLimitExceeded":true,"stepLimi…
12-17 03:00:43.057 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:00:43.057 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:00:43.057 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:00:43.057 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:00:43.057 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:00:43.057 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:00:43.057 E/unknown:ReactNative(28435): _next@1:597307
```

### 120 audit 3 min
```
12-17 03:02:33.990 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"journey-projections-warm","label":"Lifecycle projections (warm)","kind":"journey","status":"fail","durationMs":1560.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":804.2,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"projections","journeyLabel":"Lifecycle projections","iteration":"warm","expectedPath":"/calculator","expectedSurface":"projections.lifecycle-chart","navigationKind":"stack","forwardMs":804.2,"firstReadyFrameObserved":true,"firstReadyFrameMs":549.2424439997412,"backgroundSettleMs":538.4,"destinationReadinessMs":549.2,"backMs":41,"firstBackMs":41,"firstBackDestination":"/performance-audit","originReadinessMs":0.5,"backDestination":"/performance-a…
12-17 03:02:33.994 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:02:33.994 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:02:33.994 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:02:33.994 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:02:33.994 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:02:33.994 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:02:33.994 E/unknown:ReactNative(28435): _next@1:597307
```

### 121 audit 5 min
```
12-17 03:03:59.072 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (first-pass)","kind":"journey","status":"fail","durationMs":10012.3,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":20,"actionRevisionAfter":21,"renderRevisionBefore":"state-7","renderRevisionAfter":"state-9","actionMs":116.4,"preActionWaitMs":672.1,"preActionQuietWindowReused":fa…
12-17 03:03:59.074 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:03:59.074 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:03:59.074 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:03:59.074 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:03:59.074 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:03:59.074 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:03:59.074 E/unknown:ReactNative(28435): _next@1:597307
```

### 122 audit 6 min
```
12-17 03:05:11.371 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":2902.2,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Horizon%20Bank","expectedPath":"/bank/Horizon%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"Horizon Bank|I50_I500001|TERM_DEPOSITS|Term Deposit:3:settled:history-deferred","renderRevisionAfter":"Horizon Bank|I50_I500001|TERM_DEPOSITS|Term Deposit:3:settled:history-defe…
12-17 03:05:11.374 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:05:11.374 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:05:11.374 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:05:11.374 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:05:11.374 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:05:11.374 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:05:11.374 E/unknown:ReactNative(28435): _next@1:597307
```

### 123 audit 7 min
```
12-17 03:06:44.152 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-first-pass.route.outlook.outlook.snapshot.browse.first","label":"route.outlook: outlook.snapshot.browse.first (first-pass)","kind":"journey","status":"fail","durationMs":3699.2,"metrics":{"journeyId":"route.outlook.outlook.snapshot.browse.first","journeyLabel":"route.outlook: outlook.snapshot.browse.first","iteration":"cold","passId":"first-pass","scenarioId":"route.outlook","semanticActionId":"outlook.snapshot.browse.first","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"outlook.dashboard","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:Savings:race:All:2026-12-16","actionResultEvidence":"{\"expectedPath\":\"/browse\"}","actionMs":142.8,"preActionWaitMs":4.6,"preActionQuietWindowReused":false,"preAct…
12-17 03:06:44.155 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:06:44.155 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:06:44.155 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:06:44.155 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:06:44.155 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:06:44.155 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:06:44.155 E/unknown:ReactNative(28435): _next@1:597307
```

### 124 audit 8 min
```
12-17 03:07:10.244 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":2021.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Horizon%20Bank%7CI50_I500001%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Horizon%20Bank%7CI50_I500001%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence":"{\…
12-17 03:07:10.247 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:07:10.247 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:07:10.247 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:07:10.247 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:07:10.247 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:07:10.247 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:07:10.247 E/unknown:ReactNative(28435): _next@1:597307
```

### 125 audit 10 min
```
12-17 03:08:10.286 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":11172,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-17 03:08:10.287 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:08:10.287 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:08:10.287 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:08:10.287 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:08:10.287 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:08:10.287 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:08:10.287 E/unknown:ReactNative(28435): _next@1:597307
```

### 126 audit 11 min
```
12-17 03:10:42.255 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.1","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.1 (repeat)","kind":"journey","status":"fail","durationMs":10019.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.1","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.1","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.1","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":42,"actionRevisionAfter":43,"renderRevisionBefore":"state-6","renderRevisionAfter":"state-8","actionMs":100.3,"preActionWaitMs":664.9,"preActionQuietWindowReused":false,"preActi…
12-17 03:10:42.257 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:10:42.257 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:10:42.257 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:10:42.257 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:10:42.257 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:10:42.257 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:10:42.257 E/unknown:ReactNative(28435): _next@1:597307
```

### 127 audit 12 min
```
12-17 03:11:46.307 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-repeat.route.lender.product.lender.open","label":"route.lender: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":3040.4,"metrics":{"journeyId":"route.lender.product.lender.open","journeyLabel":"route.lender: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"route.lender","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Horizon%20Bank","expectedPath":"/bank/Horizon%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"Horizon Bank|I50_I500001|TERM_DEPOSITS|Term Deposit:3:settled:history-deferred","renderRevisionAfter":"Horizon Bank|I50_I500001|TERM_DEPOSITS|Term Deposit:3:settled:history-deferred","actionResultEvidence":"{\"expecte…
12-17 03:11:46.310 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:11:46.310 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:11:46.310 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:11:46.310 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:11:46.310 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:11:46.310 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:11:46.310 E/unknown:ReactNative(28435): _next@1:597307
```

### 128 audit 13 min
```
12-17 03:12:48.953 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1685.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Horizon%20Bank%7CI50_I500001%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-17:b2cf…
12-17 03:12:48.956 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:12:48.956 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:12:48.956 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:12:48.956 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:12:48.956 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:12:48.956 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:12:48.956 E/unknown:ReactNative(28435): _next@1:597307
```

### 129 audit 14 min
```
12-17 03:13:55.290 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-repeat.route.saved.saved.product.open","label":"route.saved: saved.product.open (repeat)","kind":"journey","status":"fail","durationMs":2055.1,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Horizon%20Bank%7CI50_I500001%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedPath":"/product/Horizon%20Bank%7CI50_I500001%7CTERM_DEPOSITS%7CTerm%20Deposit","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":8,"actionRevisionAfter":9,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence":"{\"expectedPat…
12-17 03:13:55.296 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:13:55.296 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:13:55.296 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:13:55.296 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:13:55.296 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:13:55.296 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:13:55.296 E/unknown:ReactNative(28435): _next@1:597307
```

### 130 audit 16 min
```
12-17 03:14:53.708 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":11792.5,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":false,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skip…
12-17 03:14:53.716 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:14:53.716 E/unknown:ReactNative(28435): ?anon_0_@1:3906460
12-17 03:14:53.716 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:14:53.716 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:14:53.716 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:14:53.716 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:14:53.716 E/unknown:ReactNative(28435): _next@1:597307
```

### 131 audit 17 min
```
12-17 03:16:25.268 E/ReactNativeJS(28435): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxqz1u88-f937371e9b0533c2","check":{"id":"external-link-68","kind":"network","status":"fail","durationMs":0.6129020000807941,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"lmg.athena.com.au","destinationPath":"/customer-brochure"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-17 03:16:25.269 E/unknown:ReactNative(28435): ?anon_0_@1:3900655
12-17 03:16:25.269 E/unknown:ReactNative(28435): ?anon_0_@1:3910077
12-17 03:16:25.269 E/unknown:ReactNative(28435): SyntheticError@1:165307
12-17 03:16:25.269 E/unknown:ReactNative(28435): Wrapper@1:165822
12-17 03:16:25.269 E/unknown:ReactNative(28435): _callSuper@1:150686
12-17 03:16:25.269 E/unknown:ReactNative(28435): _construct@1:166170
12-17 03:16:25.269 E/unknown:ReactNative(28435): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 60, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 351
CDR values within rate type and published term: value present 5120, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

