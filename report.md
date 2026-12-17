# App explorer: 1.0.555 (611)

**Real-use session FAIL vs 1.0.553: 4 broken, 14 friction, 72 slower**

- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "open mortgage filter draft again" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: Spinner 19.6 s on "open app"
- Friction: No reaction for at least 4.6 s after "open Rates from Market"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "compare responses to cuts"
- Friction: "No saved bonus rates" shown on "open saved bonus planner"
- Friction: No reaction for at least 9.4 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.5 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 11.4 s after "require Bill payment"
- Friction: No reaction for at least 11.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.1 s after "leave savings profile"
- Slower: Dropped frames 40% to 79% on "open app"
- Slower: Dropped frames 41% to 79% on "open Rates from Market"
- Slower: "open Rates from Market" content 5.9 s to 10.6 s
- Slower: Dropped frames 42% to 71% on "open product"
- Slower: Dropped frames 31% to 60% on "scroll product"
- Slower: Dropped frames 23% to 72% on "scroll open fees and features"
- Slower: Dropped frames 25% to 63% on "scroll open eligibility and constraints"
- Slower: Dropped frames 40% to 72% on "scroll product sources"
- Slower: Dropped frames 44% to 76% on "scroll past attributes to history"
- Slower: Dropped frames 42% to 82% on "back to rates"
- Slower: "back to rates" content 2.3 s to 4.6 s
- Slower: Dropped frames 43% to 71% on "scroll rates 1"
- Slower: Dropped frames 52% to 70% on "scroll rates 2"
- Slower: Dropped frames 46% to 70% on "restore rates list after scrolls"
- Slower: Dropped frames 78% to 93% on "open lenders"
- Slower: "scroll lenders" content 0.9 s to 3.4 s
- Slower: Dropped frames 46% to 74% on "switch to savings and see a priced account"
- Slower: Dropped frames 49% to 82% on "open savings published catalogue from rates"
- Slower: Dropped frames 50% to 77% on "back from savings catalogue"
- Slower: Dropped frames 45% to 75% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 43% to 76% on "open td published catalogue from rates"
- Slower: Dropped frames 50% to 86% on "back from td catalogue"
- Slower: Dropped frames 39% to 72% on "open market from rates changes"
- Slower: Dropped frames 57% to 74% on "return to rates after changes"
- Slower: Dropped frames 44% to 77% on "open market"
- Slower: Dropped frames 49% to 72% on "open bank behaviour"
- Slower: "compare responses to cuts" content 2.2 s to 8.9 s
- Slower: "compare responses to cuts" reaction from 2.2 s to at least 4.6 s
- Slower: Dropped frames 47% to 75% on "return from bank behaviour"
- Slower: Dropped frames 38% to 70% on "open bank response fact sheet"
- Slower: Dropped frames 43% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 41% to 88% on "open rba"
- Slower: Dropped frames 28% to 69% on "scroll rba"
- Slower: Dropped frames 26% to 58% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 32% to 83% on "scroll market"
- Slower: Dropped frames 29% to 67% on "open saved"
- Slower: Dropped frames 60% to 79% on "return to rates"
- Slower: Dropped frames 45% to 78% on "start category switch"
- Slower: "start category switch" content 2.1 s to 4.9 s
- Slower: Dropped frames 40% to 74% on "open term deposits"
- Slower: Dropped frames 42% to 76% on "verify term deposit rates"
- Slower: "verify term deposit rates" content 2.9 s to 4.5 s
- Slower: Dropped frames 39% to 71% on "inspect term deposit quote"
- Slower: "inspect term deposit quote" content 2.6 s to 14.4 s
- Slower: "inspect term deposit quote" reaction from 2.6 s to at least 9.4 s
- Slower: Dropped frames 36% to 75% on "return from term deposit quote"
- Slower: Dropped frames 39% to 85% on "restore home loans"
- Slower: Dropped frames 35% to 81% on "open savings search"
- Slower: Dropped frames 38% to 66% on "inspect savings quote"
- Slower: Dropped frames 42% to 75% on "return from savings quote"
- Slower: Dropped frames 67% to 85% on "search Macquarie"
- Slower: Dropped frames 47% to 80% on "clear query and restore results"
- Slower: Dropped frames 55% to 78% on "return from savings search"
- Slower: Dropped frames 41% to 65% on "start filter rollback"
- Slower: "start save from rates" content 0.0 s to 4.4 s
- Slower: Dropped frames 46% to 94% on "start compare from rates"
- Slower: "start compare from rates" content 2.1 s to 22.4 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.2 s
- Slower: Dropped frames 37% to 81% on "open savings profile"
- Slower: "require Bill payment" content 7.3 s to 16.3 s
- Slower: "require Bill payment" reaction from 7.3 s to at least 11.4 s
- Slower: "open savings rate kinds" content 6.4 s to 16.4 s
- Slower: "open savings rate kinds" reaction from 6.4 s to at least 11.4 s
- Slower: Dropped frames 36% to 76% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 5.2 s to 9.3 s
- Slower: Dropped frames 63% to 90% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 50% to 79% on "reset empty savings view"
- Slower: Dropped frames 46% to 70% on "open a priced matching account"
- Slower: Dropped frames 21% to 75% on "restore audit profile"
- Slower: Dropped frames 30% to 68% on "clear audit requirements"
- Slower: Dropped frames 32% to 74% on "leave savings profile"
- Slower: Dropped frames 53% to 81% on "restore home loans rates"

**Initial Rates readiness:** 165.1 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode full | 146 steps | crashes 0 | step failures 4 | settle timeouts 3 | steps with JS/native errors 18
Baseline 1.0.553
**Audit live: outcome failed | 1093 s | audit log 902981 bytes (audit-log.txt) https://paste.c-net.org/2f3d3abb-60ad-e09e-8a7c-090183260326 | debug log 6054329 bytes read from host https://paste.c-net.org/1abff033-254b-d8ef-6065-5cb4050ffd29**

Collection: complete | Coverage: incomplete | Details: complete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 24295 | +10945 | 253/322 | 97 | 509 | 1 errors; start 2858ms |
| 2 | open Rates from Market | 10736 | +4648 | 81/102 | 105 | 524 |  |
| 3 | open product | 65 | +37 | 17/24 | 77 | 542 |  |
| 4 | scroll product | 788 | +62 | 12/20 | 93 | 536 |  |
| 5 | scroll open fees and features | 748 | +25 | 33/46 | 81 | 535 |  |
| 6 | scroll open eligibility and constraints | 779 | +49 | 31/49 | 81 | 535 |  |
| 7 | scroll product sources | 756 | +7 | 50/69 | 93 | 589 |  |
| 8 | scroll past attributes to history | 782 | +25 | 37/49 | 97 | 657 |  |
| 9 | back to rates | 2397 | +2363 | 18/22 | 81 | 663 |  |
| 10 | scroll rates 1 | 809 | +37 | 32/45 | 97 | 660 |  |
| 11 | scroll rates 2 | 833 | +65 | 19/27 | 81 | 676 |  |
| 12 | scroll rates back | 730 | +42 |  |  | 652 |  |
| 13 | restore rates list after scrolls | 21 | +10 | 14/20 | 69 | 665 |  |
| 14 | open lenders | 9868 | +9839 | 27/29 | 150 | 695 | boot js-start 752584, layout-mounted 753505, cache-read 753597, hydrated 753714, splash-hide 753714, manifest 755193, resolved 755266, core-fetched 763773, core-saved 764795, market-core 764896, details-start 765069, details-fetched 773465, suitability-built 774900, details-saved 775110, post-refresh-wait 778171, refresh-done 779022, rows-prepared 791348, search-index-idle 791348, detail-filters-idle 791348, leading-requested 791348, last-intent 791348, last-pricing 791736, leading-scoped 795153, leading-page 795153, pricing-ready 917062, last-rows 917063, rates-ready 917643, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 5032, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 70095, filter-runs 3, filter-rows 50535, filter-yields 40, filter-ms 550, sort-runs 1, sort-rows 2167, sort-yields 7, sort-ms 99 |
| 15 | scroll lenders | 954 | +57 | 21/21 | 150 | 671 |  |
| 16 | back from lenders | 45 | +20 | 4/5 | 200 | 674 |  |
| 17 | switch to savings and see a priced account | 3308 | +3282 | 50/68 | 97 | 692 |  |
| 18 | open savings published catalogue from rates | 52 | +26 | 27/33 | 101 | 686 |  |
| 19 | back from savings catalogue | 53 | +23 | 23/30 | 113 | 703 |  |
| 20 | switch to term deposits and see a priced offer | 3831 | +3806 | 54/72 | 93 | 729 |  |
| 21 | open td published catalogue from rates | 53 | +27 | 26/34 | 105 | 716 |  |
| 22 | back from td catalogue | 49 | +24 | 24/28 | 105 | 735 |  |
| 23 | switch to home loans | 50 | +24 | 8/12 | 65 | 761 |  |
| 24 | open filters | 58 | +31 | 21/24 | 250 | 796 |  |
| 25 | close filters | 46 | +20 | 11/11 | 125 | 738 |  |
| 26 | open market from rates changes | 66 | +31 | 28/39 | 93 | 741 |  |
| 27 | return to rates after changes | 45 | +18 | 20/27 | 109 | 750 |  |
| 28 | open market | 52 | +16 | 23/30 | 125 | 753 |  |
| 29 | open bank behaviour | 104 | +73 | 21/29 | 150 | 769 |  |
| 30 | compare responses to cuts | 6842 | +6809 | 8/14 | 53 | 771 |  |
| 31 | return from bank behaviour | 55 | +29 | 21/28 | 101 | 759 |  |
| 32 | open bank response fact sheet | 51 | +25 | 42/60 | 89 | 763 |  |
| 33 | verify and dismiss native bank response share | 19 | +9 | 11/13 | 150 | 761 |  |
| 34 | return from bank response fact sheet | 53 | +21 | 15/20 | 105 | 762 |  |
| 35 | open rba | 2617 | +212 | 51/58 | 77 | 777 |  |
| 36 | scroll rba | 835 | +90 | 33/48 | 81 | 770 |  |
| 37 | back from rba | 46 | +15 | 9/17 | 85 | 771 |  |
| 38 | collapse market movers before sharing | 47 | +20 | 7/12 | 57 | 768 |  |
| 39 | open customer benefit ranks | 61 | +36 | 8/13 | 53 | 771 |  |
| 40 | collapse customer benefit before sharing | 66 | +39 | 9/12 | 69 | 769 |  |
| 41 | verify and dismiss native Market changes share | 19 | +10 | 30/52 | 129 | 773 |  |
| 42 | scroll market | 779 | +63 | 25/30 | 89 | 770 |  |
| 43 | open saved | 52 | +25 | 16/24 | 101 | 771 |  |
| 44 | open saved bonus planner | 57 | +31 | 8/13 | 46 | 771 |  |
| 45 | inspect savings switch costs | 49 | +19 | 7/11 | 69 | 773 |  |
| 46 | collapse savings switch costs | 52 | +24 | 10/13 | 69 | 772 |  |
| 47 | return to rates | 50 | +19 | 19/24 | 101 | 784 |  |
| 48 | verify Income Plus rate history | 79 | +26 | 9/13 | 500 | 225 | 1 errors |
| 49 | start category switch | 95 | +85 | 202/260 | 97 | 246 |  |
| 50 | open term deposits | 3316 | -490 | 54/73 | 85 | 334 | boot js-start 1158402, layout-mounted 1159108, hydrated 1160164, splash-hide 1160164, cache-read 1162072, core-ready 1162098, rows-prepared 1165698, search-index-idle 1165698, detail-filters-idle 1165698, leading-requested 1165698, last-intent 1165698, last-pricing 1167185, manifest 1168646, resolved 1168782, leading-scoped 1171455, leading-page 1171455, pricing-ready 1176116, last-rows 1176116, rates-ready 1176374, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 65, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7248, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 135, sort-runs 1, sort-rows 2167, sort-yields 1, sort-ms 31 |
| 51 | verify term deposit rates | 4695 | +3987 | 104/136 | 93 | 503 |  |
| 52 | inspect term deposit quote | 11794 | +11762 | 22/31 | 73 | 545 |  |
| 53 | return from term deposit quote | 53 | +25 | 15/20 | 117 | 543 |  |
| 54 | restore home loans | 4229 | +1446 | 79/93 | 93 | 563 |  |
| 55 | start search from rates | 20 | +9 | 11/20 | 53 | 579 |  |
| 56 | open savings search | 55 | +19 | 34/42 | 97 | 585 |  |
| 57 | inspect savings quote | 63 | +38 | 21/32 | 77 | 591 |  |
| 58 | return from savings quote | 55 | +23 | 15/20 | 85 | 587 |  |
| 59 | search Macquarie | 104 | -19 | 63/74 | 150 | 615 |  |
| 60 | verify Macquarie result | 20 | +5 | 13/16 | 26 | 604 | 1 errors |
| 61 | clear query and restore results | 56 | +25 | 33/41 | 89 | 627 |  |
| 62 | return from savings search | 4007 | +3972 | 65/83 | 89 | 647 |  |
| 63 | start filter rollback | 21 | +8 | 15/23 | 65 | 614 | 29 errors |
| 64 | open mortgage filter draft | 22413 | +22382 | 21/24 | 300 | 602 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 65 | open mortgage filter draft again | 45 |  |  |  | 607 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 66 | start save from rates | 22532 | +22523 | 4/5 | 150 | 646 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | start compare from rates | 22436 | +22424 | 34/36 | 200 | 683 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 68 | open savings profile | 19 | +7 | 21/26 | 150 | 682 |  |
| 69 | open savings features | 57 | +31 | 19/23 | 250 | 671 |  |
| 70 | require Card access | 55 | +28 | 11/14 | 105 | 675 |  |
| 71 | require PayID | 49 | -4279 | 14/14 | 113 | 671 |  |
| 72 | require Unlimited transactions | 68 | +41 | 11/11 | 101 | 685 |  |
| 73 | require Bill payment | 13627 | +9354 | 11/13 | 93 | 649 |  |
| 74 | save four savings features | 86 | +60 | 10/12 | 133 | 642 |  |
| 75 | open savings rate kinds | 13884 | +7312 | 22/24 | 150 | 645 |  |
| 76 | choose ongoing savings | 49 | +23 | 18/19 | 101 | 653 |  |
| 77 | reconcile saved savings matches | 7147 | +5025 | 35/46 | 89 | 663 |  |
| 78 | narrow saved accounts to an empty search | 138 | +19 | 78/87 | 150 | 659 |  |
| 79 | reset empty savings view | 55 | +22 | 23/29 | 81 | 660 |  |
| 80 | open a priced matching account | 54 | -2115 | 21/30 | 65 | 672 | 1 errors |
| 81 | restore audit profile | 20 | +11 | 15/20 | 97 | 670 |  |
| 82 | clear audit requirements | 63 | +39 | 36/53 | 93 | 672 |  |
| 83 | leave savings profile | 11302 | +2698 | 17/23 | 77 | 689 |  |
| 84 | restore home loans rates | 68 | +54 | 81/100 | 101 | 703 |  |
| 85 | cold start | 7247 | +5937 | 39/52 | 200 | 311 | 1 errors; start 1549ms |
| 86 | /browse | 24 | +10 | 19/25 | 150 | 403 | boot js-start 1537548, layout-mounted 1537763, hydrated 1537869, splash-hide 1537869, cache-read 1540411, core-ready 1540428, market-core 1540485, manifest 1542605, resolved 1542646, post-refresh-wait 1543241, rows-prepared 1554211, search-index-idle 1554211, detail-filters-idle 1554211, leading-requested 1554211, last-intent 1554211, last-pricing 1554703, leading-scoped 1555485, leading-page 1555485, pricing-ready 1556211, last-rows 1556211, rates-ready 1556833, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1176, filter-runs 2, filter-rows 37741, filter-yields 47, filter-ms 453, sort-runs 1, sort-rows 2167, sort-yields 7, sort-ms 82 |
| 87 | /watchlist | 19 | +9 | 11/17 | 57 | 464 |  |
| 88 | /market | 4559 | +2409 | 22/29 | 77 | 472 |  |
| 89 | /tools | 5919 | +5894 | 26/38 | 250 | 223 | 1 errors |
| 90 | /trends | 20 | +10 | 21/30 | 150 | 283 |  |
| 91 | /search | 25 | +12 | 37/45 | 133 | 449 | boot js-start 1586591, layout-mounted 1586785, hydrated 1586970, splash-hide 1586970, cache-read 1589329, core-ready 1589350, rows-prepared 1589646, search-index-idle 1589646, detail-filters-idle 1589646, last-intent 1589646, manifest 1593939, resolved 1594028, post-refresh-wait 1595223, leading-requested 1617059, last-pricing 1617544, leading-scoped 1618909, leading-page 1618909, pricing-ready 1619731, last-rows 1619731, rates-ready 1620013, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1443, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12794, filter-yields 4, filter-ms 129, sort-runs 1, sort-rows 2167, sort-yields 2, sort-ms 70 |
| 92 | /banks | 31 | +18 | 32/38 | 113 | 511 |  |
| 93 | /bank-behaviour | 18 | +8 | 25/30 | 101 | 582 |  |
| 94 | /bank-rates | 4556 | +4546 | 19/28 | 77 | 589 |  |
| 95 | /categories | 25 | +12 | 30/40 | 129 | 606 |  |
| 96 | /catalogue | 19 | +9 | 33/43 | 109 | 594 |  |
| 97 | /compare | 18 | +8 | 16/20 | 121 | 607 |  |
| 98 | /matches | 19 | +10 | 36/47 | 93 | 624 |  |
| 99 | /calculator | 18 | -13 | 19/24 | 93 | 629 |  |
| 100 | /projections | 18 | -6487 | 23/29 | 113 | 646 |  |
| 101 | /profile | 18 | +8 | 19/25 | 93 | 644 |  |
| 102 | /research | 18 | +7 | 22/29 | 81 | 656 |  |
| 103 | /rba | 20 | +10 | 18/24 | 81 | 639 |  |
| 104 | /rba-response | 20 | +10 | 23/29 | 81 | 635 |  |
| 105 | /settings | 18 | +8 | 28/40 | 73 | 627 |  |
| 106 | /about | 18 | +8 | 18/24 | 93 | 663 |  |
| 107 | /terms | 17 | +8 | 18/24 | 81 | 647 |  |
| 108 | /privacy | 18 | +8 | 2/2 | 16 | 637 |  |
| 109 | /third-party-notices | 19 | +9 | 17/22 | 73 | 647 |  |
| 110 | /node | 19 | -2094 | 37/43 | 109 | 642 |  |
| 111 | /passthrough | 19 | -2131 | 44/52 | 109 | 643 |  |
| 112 | /calculation-receipt | 19 | +10 | 19/24 | 85 | 652 |  |
| 113 | /rate-receipt | 19 | +9 | 8/10 | 81 | 643 |  |
| 114 | warm resume | 761 | +328 | 6/6 | 150 | 648 |  |
| 115 | cold relaunch | 5751 | +4417 | 35/52 | 200 | 301 | 1 errors; start 2124ms |
| 116 | about | 17 | +8 | 18/21 | 89 | 316 |  |
| 117 | audit screen | 56 | +33 | 124/197 | 73 | 323 |  |
| 118 | audit 0 min | 0 | 0 | 32/35 | 101 | 797 |  |
| 119 | audit 1 min | 0 |  | 747/822 | 129 | 824 | 80 errors |
| 120 | audit 3 min | 0 | 0 | 653/719 | 121 | 1054 | 80 errors |
| 121 | audit 4 min | 0 | 0 | 930/1032 | 121 | 1277 | 80 errors |
| 122 | audit 6 min | 0 | 0 | 355/400 | 113 | 1168 | 80 errors |
| 123 | audit 7 min | 0 |  | 159/173 | 150 | 1225 | 80 errors |
| 124 | audit 9 min | 0 | 0 | 976/1056 | 133 | 1218 | 80 errors |
| 125 | audit 10 min | 0 | 0 | 888/992 | 125 | 1352 | 80 errors |
| 126 | audit 12 min | 0 | 0 | 375/431 | 113 | 1490 | 80 errors |
| 127 | audit 13 min | 0 | 0 | 133/145 | 150 | 1314 | 80 errors |
| 128 | audit 14 min | 0 | 0 | 785/872 | 133 | 1306 | 80 errors |
| 129 | audit 16 min | 0 |  | 207/236 | 48 | 1338 |  |
| 130 | audit 17 min | 0 |  | 83/91 | 73 | 1349 |  |
| 131 | audit finished | 0 | 0 | 107/166 | 77 | 1341 |  |
| 132 | audit result 1 | 0 | 0 |  |  | 1318 |  |
| 133 | audit result 2 | 0 | 0 |  |  | 1324 |  |
| 134 | audit result 3 | 0 | 0 |  |  | 1318 |  |
| 135 | audit result 4 | 0 | 0 |  |  | 1320 |  |
| 136 | audit result 5 | 0 | 0 |  |  | 1321 |  |
| 137 | audit result 6 | 0 | 0 |  |  | 1319 |  |
| 138 | audit result 7 | 0 | 0 |  |  | 1319 |  |
| 139 | audit result 8 | 0 | 0 |  |  | 1322 |  |
| 140 | audit result 9 | 0 | 0 |  |  | 1320 |  |
| 141 | audit result 10 | 0 | 0 |  |  | 1320 |  |
| 142 | audit result 11 | 0 | 0 |  |  | 1323 |  |
| 143 | audit result 12 | 0 | 0 |  |  | 1321 |  |
| 144 | about for debug log | 19 | +7 | 21/28 | 77 | 1343 |  |
| 145 | debug log screen | 46 | +35 | 119/195 | 73 | 1335 |  |
| 146 | debug log uploaded | 0 | 0 | 26/31 | 121 | 1376 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(19570): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 10864 for commandId: blur
```

## Errors

### 1 open app
```
12-17 00:42:53.929 E/australianrates(14739): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-17 00:49:39.728 E/australianrates(19570): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-17 00:51:18.612 E/FrameTracker(19570): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	... 19 more
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at B3.h.doFrame(SourceFile:1)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.os.Handler.handleCallback(Handler.java:958)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.os.Looper.loop(Looper.java:294)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.os.Looper.loopOnce(Looper.java:205)
12-17 00:51:36.091 E/unknown:MountItemDispatcher(19570): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 80 open a priced matching account
```
12-17 00:55:17.828 E/FrameTracker(19570): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 85 cold start
```
12-17 00:55:59.788 E/australianrates(24145): Not starting debugger since process cannot load the jdwp agent.
```

### 89 /tools
```
12-17 00:56:48.896 E/australianrates(24774): Not starting debugger since process cannot load the jdwp agent.
```

### 115 cold relaunch
```
12-17 01:01:35.911 E/australianrates(28085): Not starting debugger since process cannot load the jdwp agent.
```

### 119 audit 1 min
```
12-17 01:02:57.220 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":17075.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":267.4,"liveStage:revision:verified:ms":83.5,"liveStage:Core asset:downloaded:ms":234.4,"liveStage:Core asset:hash-verified:ms":15.5,"liveStage:Core asset:native-inflated-and-text-decoded:ms":581.6,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":257.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":745.3,"liveStage:Details asset:downloaded:ms":2087.5,"liveStage:Details asset:hash-verified:ms":70.6,"liveStage:Details asset:native-inflated-…
12-17 01:02:57.222 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:02:57.222 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:02:57.222 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:02:57.222 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:02:57.222 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:02:57.222 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:02:57.222 E/unknown:ReactNative(28085): _next@1:597307
```

### 120 audit 3 min
```
12-17 01:04:18.573 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"journey-rates-savings-warm","label":"Rates: Savings accounts (warm)","kind":"journey","status":"fail","durationMs":3304.9,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":1967.3,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"warm","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":1967.3,"firstReadyFrameObserved":true,"firstReadyFrameMs":315.5196930000093,"backgroundSettleMs":855.1,"destinationReadinessMs":315.5,"backgroundTasks":"Product details, Search index availability","backMs":281.2,"firstBackMs":2…
12-17 01:04:18.577 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:04:18.577 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:04:18.577 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:04:18.577 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:04:18.577 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:04:18.577 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:04:18.577 E/unknown:ReactNative(28085): _next@1:597307
```

### 121 audit 4 min
```
12-17 01:06:08.372 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":10025.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":21,"actionRevisionAfter":22,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":88.5,"preActionWaitMs":659.7,"preActionQuietWindowReused":false,"preAc…
12-17 01:06:08.373 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:06:08.373 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:06:08.373 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:06:08.373 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:06:08.373 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:06:08.373 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:06:08.373 E/unknown:ReactNative(28085): _next@1:597307
```

### 122 audit 6 min
```
12-17 01:07:42.966 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1356.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Ubank%7C1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSave%20account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"2026-12-17:…
12-17 01:07:42.968 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:07:42.968 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:07:42.968 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:07:42.968 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:07:42.968 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:07:42.968 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:07:42.968 E/unknown:ReactNative(28085): _next@1:597307
```

### 123 audit 7 min
```
12-17 01:08:44.059 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-first-pass.route.saved.saved.product.open","label":"route.saved: saved.product.open (first-pass)","kind":"journey","status":"fail","durationMs":1483,"metrics":{"journeyId":"route.saved.saved.product.open","journeyLabel":"route.saved: saved.product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.product.open","depth":1,"plannedExpectedPath":"/product/Ubank%7C1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSave%20account","expectedPath":"/product/Ubank%7C1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSave%20account","expectedSurface":"product.details","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","actionResultEvidence":"{\"expectedPath\…
12-17 01:08:44.061 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:08:44.061 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:08:44.061 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:08:44.061 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:08:44.061 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:08:44.061 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:08:44.061 E/unknown:ReactNative(28085): _next@1:597307
```

### 124 audit 9 min
```
12-17 01:09:48.310 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-first-pass.route.saved.saved.fixture.restore","label":"route.saved: saved.fixture.restore (first-pass)","kind":"journey","status":"fail","durationMs":10440.3,"metrics":{"journeyId":"route.saved.saved.fixture.restore","journeyLabel":"route.saved: saved.fixture.restore","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.fixture.restore","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"saved.list","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":6,"actionRevisionAfter":7,"renderRevisionBefore":"2026-12-17:b2cf08a2cb7f…:3:2:0:0:0","renderRevisionAfter":"2026-12-17:b2cf08a2cb7f…:3:0:0:0:0","actionMs":9773.8,"preActionWaitMs":1.2,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":…
12-17 01:09:48.312 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:09:48.312 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:09:48.312 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:09:48.312 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:09:48.312 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:09:48.312 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:09:48.312 E/unknown:ReactNative(28085): _next@1:597307
```

### 125 audit 10 min
```
12-17 01:12:10.905 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (repeat)","kind":"journey","status":"fail","durationMs":10017.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":43,"actionRevisionAfter":44,"renderRevisionBefore":"state-9","renderRevisionAfter":"state-11","actionMs":104.1,"preActionWaitMs":670.8,"preActionQuietWindowReused":false,"preActionQuietWi…
12-17 01:12:10.907 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:12:10.907 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:12:10.907 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:12:10.907 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:12:10.907 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:12:10.907 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:12:10.907 E/unknown:ReactNative(28085): _next@1:597307
```

### 126 audit 12 min
```
12-17 01:13:48.793 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1584.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Ubank%7C1%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSave%20account","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"renderRevisionBefore":"2026-12-17:b2cf08a2cb…
12-17 01:13:48.794 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:13:48.794 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:13:48.794 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:13:48.794 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:13:48.794 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:13:48.794 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:13:48.794 E/unknown:ReactNative(28085): _next@1:597307
```

### 127 audit 13 min
```
12-17 01:14:45.581 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-repeat.route.saved.saved.open","label":"route.saved: saved.open (repeat)","kind":"journey","status":"fail","durationMs":18964.9,"metrics":{"journeyId":"route.saved.saved.open","journeyLabel":"route.saved: saved.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.open","depth":0,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":360.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":26,"forwardWorkMs":26,"navigationCommitMs":0.1,"firstReadyFrameMs":26,"firstReadyFrameObserved":true,"readinessMs":26,"backgroundSettleMs":18577.4,"readinessQuietWindo…
12-17 01:14:45.582 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:14:45.582 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:14:45.582 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:14:45.582 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:14:45.582 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:14:45.582 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:14:45.582 E/unknown:ReactNative(28085): _next@1:597307
```

### 128 audit 14 min
```
12-17 01:15:31.936 E/ReactNativeJS(28085): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxquugvx-44e2322f171edc00","check":{"id":"deep-repeat.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (repeat)","kind":"journey","status":"fail","durationMs":9828.8,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":false,"skipSa…
12-17 01:15:31.937 E/unknown:ReactNative(28085): ?anon_0_@1:3900614
12-17 01:15:31.937 E/unknown:ReactNative(28085): ?anon_0_@1:3906419
12-17 01:15:31.937 E/unknown:ReactNative(28085): SyntheticError@1:165307
12-17 01:15:31.937 E/unknown:ReactNative(28085): Wrapper@1:165822
12-17 01:15:31.937 E/unknown:ReactNative(28085): _callSuper@1:150686
12-17 01:15:31.937 E/unknown:ReactNative(28085): _construct@1:166170
12-17 01:15:31.937 E/unknown:ReactNative(28085): _next@1:597307
```
**Rate evidence: findings** · Published edition app-payload-2026-12-17-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 139 | 9 / 1884 |
| Savings | 6 / 99 | 6 / 740 |
| TD | 8 / 85 | 8 / 634 |

Visible tier observations: matched 63, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: history unavailable 11
Direct bank CDR product checks: read 350
CDR values within rate type and published term: value present 5119, retail scope differs 9, retail scope unverified 15, source payment conflict 28, retail payment corroborated 24, source payment unverified 440, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

