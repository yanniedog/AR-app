# App explorer: 1.0.598 (654)

**Real-use session FAIL vs 1.0.594: 4 broken, 14 friction, 64 slower**

- Broken: Settle budget exceeded on "restore home loans" · destination verified afterwards
- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: 18.5 s loading capture window · loading samples at least 15.8 s apart on "open mortgage filter draft again"
- Broken: Settle budget exceeded on "follow browse rates recovery" · destination verified afterwards
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 12.4 s after "clear query and restore results"
- Friction: No reaction for at least 15.7 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "open savings features"
- Friction: No reaction for at least 6.8 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 8.9 s after "leave savings profile"
- Slower: Dropped frames 54% to 79% on "open app"
- Slower: Dropped frames 53% to 77% on "open Rates from Market"
- Slower: Dropped frames 43% to 62% on "open product"
- Slower: Dropped frames 45% to 62% on "scroll product"
- Slower: Dropped frames 46% to 71% on "scroll open eligibility and constraints"
- Slower: Dropped frames 38% to 58% on "scroll product sources"
- Slower: Dropped frames 43% to 77% on "scroll past attributes to history"
- Slower: Dropped frames 53% to 74% on "back to rates"
- Slower: Dropped frames 53% to 78% on "scroll rates 1"
- Slower: Dropped frames 52% to 86% on "scroll rates 2"
- Slower: Dropped frames 64% to 80% on "restore rates list after scrolls"
- Slower: "scroll lenders" content 0.8 s to 3.3 s
- Slower: Dropped frames 51% to 73% on "switch to savings and see a priced account"
- Slower: Dropped frames 47% to 68% on "open savings published catalogue from rates"
- Slower: "open savings published catalogue from rates" content 3.0 s to 10.0 s
- Slower: "open savings published catalogue from rates" reaction from 3.0 s to at least 4.5 s
- Slower: Dropped frames 54% to 71% on "back from savings catalogue"
- Slower: Dropped frames 52% to 81% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 46% to 67% on "open td published catalogue from rates"
- Slower: Dropped frames 77% to 93% on "open filters"
- Slower: Dropped frames 45% to 62% on "open market from rates changes"
- Slower: Dropped frames 59% to 74% on "return to rates after changes"
- Slower: Dropped frames 47% to 70% on "open market"
- Slower: Dropped frames 50% to 76% on "open bank behaviour"
- Slower: Dropped frames 49% to 70% on "return from bank behaviour"
- Slower: Dropped frames 41% to 69% on "open bank response fact sheet"
- Slower: Dropped frames 58% to 86% on "open rba"
- Slower: Dropped frames 44% to 62% on "scroll market"
- Slower: Dropped frames 41% to 63% on "open saved"
- Slower: Dropped frames 49% to 72% on "start category switch"
- Slower: Dropped frames 52% to 75% on "open term deposits"
- Slower: Dropped frames 61% to 83% on "verify term deposit rates"
- Slower: Dropped frames 58% to 86% on "return from term deposit quote"
- Slower: Dropped frames 52% to 73% on "restore home loans"
- Slower: Dropped frames 52% to 77% on "start search from rates"
- Slower: Dropped frames 50% to 76% on "open savings search"
- Slower: Dropped frames 48% to 76% on "inspect savings quote"
- Slower: Dropped frames 44% to 70% on "return from savings quote"
- Slower: Dropped frames 56% to 76% on "clear query and restore results"
- Slower: "clear query and restore results" content 2.9 s to 18.0 s
- Slower: "clear query and restore results" reaction from 2.9 s to at least 12.4 s
- Slower: Dropped frames 56% to 72% on "return from savings search"
- Slower: Dropped frames 48% to 67% on "start filter rollback"
- Slower: Dropped frames 43% to 69% on "open unsaved rate"
- Slower: Dropped frames 51% to 74% on "restart with a saved rate"
- Slower: Dropped frames 46% to 74% on "verify saved rate after restart"
- Slower: "verify saved rate after restart" content 2.9 s to 8.2 s
- Slower: Dropped frames 43% to 82% on "leave removed product"
- Slower: Dropped frames 50% to 75% on "follow browse rates recovery"
- Slower: Dropped frames 63% to 78% on "start compare from rates"
- Slower: Dropped frames 56% to 75% on "open two-rate comparison"
- Slower: Dropped frames 56% to 73% on "return from two-rate comparison"
- Slower: Dropped frames 38% to 67% on "open savings profile"
- Slower: "open savings features" content 2.4 s to 11.5 s
- Slower: "open savings features" reaction from 2.4 s to at least 6.7 s
- Slower: Dropped frames 62% to 86% on "choose ongoing savings"
- Slower: Dropped frames 48% to 72% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 0.0 s to 11.7 s
- Slower: "reconcile saved savings matches" reaction from 2.2 s to at least 4.4 s
- Slower: Dropped frames 66% to 88% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 42% to 76% on "reset empty savings view"
- Slower: Dropped frames 43% to 73% on "restore audit profile"
- Slower: Dropped frames 35% to 58% on "clear audit requirements"
- Slower: Dropped frames 52% to 77% on "restore home loans rates"

**Initial Rates readiness:** 61.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 34.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #162 about for debug log: 15.1 s loading capture window · loading samples at least 10.0 s apart

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode full | 164 steps | crashes 0 | step failures 0 | settle timeouts 5 | steps with JS/native errors 20
Baseline 1.0.594
**Audit live: outcome failed | 1042 s | audit log 860806 bytes (audit-log.txt) https://paste.c-net.org/681639ea-3851-b94f-6a6f-413ec7426a46 | debug log 5903697 bytes read from host https://paste.c-net.org/42f4decc-8135-0beb-561a-e3225152d4a4**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 14899 | +3742 | 232/292 | 97 | 613 | 1 errors; start 2604ms |
| 2 | open Rates from Market | 32283 | +20361 | 701/916 | 85 | 655 |  |
| 3 | open product | 54 | -2 | 16/26 | 97 | 686 | boot js-start 1058169, layout-mounted 1059008, cache-read 1059187, hydrated 1059310, splash-hide 1059310, manifest 1060255, resolved 1060308, core-fetched 1067403, core-saved 1068855, browse-ready 1068945, market-core 1069096, details-start 1073676, rows-prepared 1083806, search-index-idle 1083806, detail-filters-idle 1083806, leading-requested 1083806, last-intent 1083806, last-pricing 1084195, leading-scoped 1115512, leading-page 1115512, pricing-ready 1117694, last-rows 1117694, rates-ready 1119967, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 87, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 32566, filter-runs 2, filter-rows 36323, filter-yields 28, filter-ms 1543, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 561 |
| 4 | scroll product | 786 | +5 | 29/47 | 73 | 682 |  |
| 5 | scroll open fees and features | 768 | +65 | 34/51 | 73 | 715 |  |
| 6 | scroll open eligibility and constraints | 3301 | +2537 | 42/59 | 97 | 781 |  |
| 7 | scroll product sources | 708 | -59 | 14/24 | 61 | 787 |  |
| 8 | scroll past attributes to history | 824 | +59 | 23/30 | 109 | 674 |  |
| 9 | back to rates | 45 | +1 | 78/105 | 81 | 757 |  |
| 10 | scroll rates 1 | 755 | -30 | 39/50 | 89 | 558 |  |
| 11 | scroll rates 2 | 782 | +33 | 32/37 | 89 | 569 |  |
| 12 | scroll rates back | 709 | +8 |  |  | 667 |  |
| 13 | restore rates list after scrolls | 27 | +8 | 20/25 | 81 | 714 |  |
| 14 | open lenders | 9837 | +9795 | 33/35 | 200 | 745 |  |
| 15 | scroll lenders | 860 | +82 | 22/24 | 150 | 714 |  |
| 16 | back from lenders | 47 | +11 | 5/6 | 150 | 715 |  |
| 17 | switch to savings and see a priced account | 72 | +28 | 35/48 | 81 | 730 |  |
| 18 | open savings published catalogue from rates | 6742 | +6709 | 23/34 | 125 | 708 |  |
| 19 | back from savings catalogue | 40 | +4 | 20/28 | 150 | 720 |  |
| 20 | switch to term deposits and see a priced offer | 3297 | +429 | 100/124 | 81 | 761 |  |
| 21 | open td published catalogue from rates | 44 | -4603 | 24/36 | 97 | 743 |  |
| 22 | back from td catalogue | 40 | 0 | 20/29 | 101 | 777 |  |
| 23 | switch to home loans | 61 | -2264 | 7/9 | 150 | 831 |  |
| 24 | open filters | 68 | +31 | 25/27 | 150 | 837 |  |
| 25 | close filters | 66 | +33 | 7/8 | 150 | 818 |  |
| 26 | open market from rates changes | 59 | +21 | 32/52 | 81 | 794 |  |
| 27 | return to rates after changes | 39 | +4 | 20/27 | 97 | 807 |  |
| 28 | open market | 48 | +13 | 23/33 | 101 | 809 |  |
| 29 | open bank behaviour | 59 | +24 | 25/33 | 93 | 818 |  |
| 30 | compare responses to cuts | 58 | +18 | 7/11 | 48 | 814 |  |
| 31 | return from bank behaviour | 47 | +18 | 21/30 | 97 | 813 |  |
| 32 | open bank response fact sheet | 116 | +78 | 35/51 | 73 | 817 |  |
| 33 | verify and dismiss native bank response share | 17 | +4 | 13/19 | 350 | 816 |  |
| 34 | return from bank response fact sheet | 40 | +3 | 13/23 | 81 | 817 |  |
| 35 | open rba | 2594 | -2453 | 95/110 | 61 | 832 |  |
| 36 | scroll rba | 725 | -3 | 12/24 | 65 | 825 |  |
| 37 | back from rba | 47 | -24 | 11/18 | 73 | 828 |  |
| 38 | collapse market movers before sharing | 65 | +30 | 7/14 | 61 | 824 |  |
| 39 | open customer benefit ranks | 72 | +34 | 9/13 | 61 | 826 |  |
| 40 | collapse customer benefit before sharing | 49 | +14 | 7/13 | 48 | 825 |  |
| 41 | verify and dismiss native Market changes share | 16 | +3 | 18/34 | 89 | 828 |  |
| 42 | scroll market | 779 | +32 | 33/53 | 89 | 826 |  |
| 43 | open saved | 41 | +4 | 25/40 | 77 | 828 |  |
| 44 | open saved bonus planner | 47 | +5 | 12/14 | 61 | 827 |  |
| 45 | inspect savings switch costs | 53 | +18 | 8/13 | 65 | 828 |  |
| 46 | collapse savings switch costs | 43 | -4 | 10/14 | 65 | 828 |  |
| 47 | return to rates | 52 | +14 | 19/25 | 129 | 844 |  |
| 48 | verify Income Plus rate history | 2821 | +2775 | 15/24 | 250 | 530 | 1 errors |
| 49 | start category switch | 123 | +74 | 196/271 | 81 | 543 |  |
| 50 | open term deposits | 4266 | -1404 | 191/256 | 81 | 571 | boot js-start 1571514, layout-mounted 1572324, hydrated 1572613, splash-hide 1572613, cache-read 1575493, core-ready 1575520, manifest 1579132, resolved 1579185, rows-prepared 1584403, search-index-idle 1584403, detail-filters-idle 1584403, leading-requested 1584403, last-intent 1584403, last-pricing 1586104, pricing-ready 1600594, last-rows 1600594, rates-ready 1605814, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, filter-runs 1, filter-rows 5636, filter-yields 5, pricing-scope-ms 13668, filter-ms 2180, sort-runs 1, sort-rows 2696, sort-yields 6, sort-ms 2359 |
| 51 | verify term deposit rates | 847 | +100 | 39/47 | 77 | 575 |  |
| 52 | inspect term deposit quote | 52 | +9 | 23/31 | 73 | 589 |  |
| 53 | return from term deposit quote | 42 | +5 | 18/21 | 69 | 593 |  |
| 54 | restore home loans | 23098 | +23054 | 534/731 | 81 | 608 | no settle; 1 UI dump failures |
| 55 | start search from rates | 18 | +2 | 142/185 | 89 | 518 |  |
| 56 | open savings search | 6508 | +2925 | 152/199 | 81 | 516 |  |
| 57 | inspect savings quote | 50 | -19 | 22/29 | 89 | 519 |  |
| 58 | return from savings quote | 49 | -4320 | 16/23 | 65 | 522 |  |
| 59 | search Macquarie | 38 | -125 | 129/169 | 105 | 548 |  |
| 60 | verify Macquarie result | 4563 | +4549 | 42/63 | 85 | 540 | 2 errors |
| 61 | clear query and restore results | 14813 | +14774 | 67/88 | 73 | 525 |  |
| 62 | return from savings search | 3358 | +565 | 104/145 | 85 | 563 |  |
| 63 | start filter rollback | 17 | +4 | 16/24 | 65 | 642 | 29 errors |
| 64 | open mortgage filter draft | 22356 | +18907 | 22/23 | 250 | 678 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 20730 |  | 4/5 | 34 | 682 | no settle |
| 66 | close leftover temporary filters | 4873 |  |  |  |  |  |
| 67 | start save from rates | 19 | +2 | 11/16 | 117 | 657 |  |
| 68 | open unsaved rate | 61 | +25 | 18/26 | 81 | 670 |  |
| 69 | save a rate | 62 | +14 | 23/26 | 200 | 661 |  |
| 70 | keep alerts off | 49 | +15 | 4/5 | 125 | 661 |  |
| 71 | leave saved product | 41 | +4 | 16/21 | 77 | 674 |  |
| 72 | restart with a saved rate | 10291 | +908 | 155/210 | 109 | 294 | 1 errors; start 2901ms |
| 73 | verify saved rate after restart | 4502 | +4468 | 31/42 | 129 | 316 |  |
| 74 | dismiss update before saved product | 17 | +5 |  |  | 308 |  |
| 75 | open product from saved rates | 43 | +10 | 17/27 | 81 | 504 |  |
| 76 | remove saved rate | 50 | +16 | 10/15 | 48 | 508 |  |
| 77 | leave removed product | 44 | +4 | 18/22 | 93 | 508 |  |
| 78 | follow browse rates recovery | 23393 | +10985 | 535/710 | 85 | 520 | no settle; 1 UI dump failures; 1 errors |
| 79 | start compare from rates | 7031 | +3924 | 73/93 | 73 | 559 | boot js-start 1879648, layout-mounted 1880205, hydrated 1880662, splash-hide 1880662, cache-read 1886242, core-ready 1886314, market-core 1886509, manifest 1888800, resolved 1888828, post-refresh-wait 1889719, rows-prepared 1952668, search-index-idle 1952668, detail-filters-idle 1952668, leading-requested 1952668, last-intent 1952668, last-pricing 1954133, leading-scoped 1983147, leading-page 1983147, pricing-ready 1985266, last-rows 1985266, rates-ready 1987433, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 30162, filter-runs 2, filter-rows 36323, filter-yields 27, filter-ms 1516, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 468 |
| 80 | enter selection mode | 45 | +6 | 8/14 | 38 | 562 |  |
| 81 | select first comparison rate | 41 | -1 | 12/17 | 61 | 565 |  |
| 82 | select second comparison rate | 61 | +29 | 11/12 | 69 | 573 |  |
| 83 | open two-rate comparison | 44 | +4 | 24/32 | 125 | 591 |  |
| 84 | return from two-rate comparison | 40 | -4401 | 22/30 | 81 | 599 |  |
| 85 | open savings profile | 22 | +9 | 16/24 | 61 | 679 |  |
| 86 | open savings features | 8860 | +8826 | 23/26 | 150 | 728 |  |
| 87 | require Card access | 54 | +15 | 13/15 | 89 | 737 |  |
| 88 | require PayID | 9016 | +211 | 12/15 | 89 | 601 |  |
| 89 | require Unlimited transactions | 8913 | +26 | 12/14 | 101 | 607 |  |
| 90 | require Bill payment | 8873 | +161 | 11/16 | 85 | 719 |  |
| 91 | save four savings features | 8950 | +312 | 12/13 | 97 | 734 |  |
| 92 | open savings rate kinds | 40 | -10 | 18/21 | 200 | 712 |  |
| 93 | choose ongoing savings | 42 | +5 | 19/22 | 93 | 718 |  |
| 94 | reconcile saved savings matches | 6691 | +6674 | 55/76 | 77 | 739 |  |
| 95 | narrow saved accounts to an empty search | 4609 | +4537 | 57/65 | 89 | 726 |  |
| 96 | reset empty savings view | 48 | +11 | 25/33 | 81 | 734 | 1 errors |
| 97 | open a priced matching account | 51 | +17 | 20/33 | 65 | 741 |  |
| 98 | restore audit profile | 15 | +2 | 19/26 | 73 | 750 |  |
| 99 | clear audit requirements | 45 | +3 | 34/59 | 73 | 743 |  |
| 100 | leave savings profile | 11143 | +2469 | 14/24 | 65 | 735 |  |
| 101 | restore home loans rates | 3788 | +3729 | 171/222 | 77 | 749 |  |
| 102 | cold start | 5085 | +3522 | 34/52 | 250 | 309 | 1 errors; start 1569ms |
| 103 | /browse | 3324 | +3308 | 23/26 | 150 | 664 | boot js-start 2246497, layout-mounted 2246683, hydrated 2246804, splash-hide 2246804, cache-read 2249152, core-ready 2249168, market-core 2249218, manifest 2251401, resolved 2251417, post-refresh-wait 2252041, rows-prepared 2264491, search-index-idle 2264491, detail-filters-idle 2264491, leading-requested 2264491, last-intent 2264491, last-pricing 2264891, leading-scoped 2265914, leading-page 2265914, pricing-ready 2266964, last-rows 2266964, rates-ready 2267559, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 71, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1623, filter-runs 2, filter-rows 36323, filter-yields 42, filter-ms 268, sort-runs 1, sort-rows 1997, sort-yields 6, sort-ms 77 |
| 104 | /watchlist | 18 | +4 | 16/18 | 61 | 679 |  |
| 105 | /market | 18 | +3 | 12/17 | 85 | 697 |  |
| 106 | /tools | 17 | +1 | 19/25 | 125 | 703 |  |
| 107 | /trends | 16 | +3 | 21/33 | 69 | 721 |  |
| 108 | /search | 17 | +3 | 26/35 | 117 | 734 |  |
| 109 | /banks | 29 | +12 | 38/44 | 121 | 717 |  |
| 110 | /bank-behaviour | 16 | +2 | 23/32 | 101 | 758 |  |
| 111 | /bank-rates | 2215 | +2201 | 26/36 | 85 | 692 |  |
| 112 | /categories | 4468 | +4450 | 38/47 | 89 | 799 |  |
| 113 | /catalogue | 15 | +2 | 32/45 | 85 | 824 |  |
| 114 | /compare | 16 | 0 | 16/18 | 109 | 842 |  |
| 115 | /matches | 2362 | +2348 | 34/51 | 81 | 859 |  |
| 116 | /calculator | 21 | +7 | 19/23 | 65 | 630 |  |
| 117 | /projections | 17 | +2 | 26/33 | 97 | 655 |  |
| 118 | /profile | 15 | +1 | 17/25 | 65 | 642 |  |
| 119 | /research | 16 | +1 | 23/33 | 81 | 645 |  |
| 120 | /rba | 16 | +1 | 16/26 | 61 | 642 |  |
| 121 | /rba-response | 15 | 0 | 25/36 | 65 | 646 |  |
| 122 | /settings | 16 | +3 | 23/36 | 61 | 672 |  |
| 123 | /about | 15 | +1 | 15/26 | 61 | 676 |  |
| 124 | /terms | 16 | +4 | 15/25 | 61 | 689 |  |
| 125 | /privacy | 17 | +4 | 2/2 | 16 | 677 |  |
| 126 | /third-party-notices | 16 | +3 | 14/24 | 61 | 681 |  |
| 127 | /node | 17 | +3 | 40/50 | 89 | 664 |  |
| 128 | /passthrough | 17 | +5 | 37/50 | 97 | 670 |  |
| 129 | /calculation-receipt | 17 | +4 | 17/25 | 73 | 674 |  |
| 130 | /rate-receipt | 15 | +3 | 7/12 | 61 | 667 |  |
| 131 | warm resume | 836 | -171 | 6/7 | 250 | 677 |  |
| 132 | cold relaunch | 7049 | +5572 | 36/53 | 300 | 282 | 1 errors; start 1658ms |
| 133 | about | 2259 | +2245 | 10/23 | 81 | 316 |  |
| 134 | audit screen | 51 | +14 | 109/220 | 61 | 316 |  |
| 135 | audit 0 min | 0 | 0 | 33/34 | 101 | 756 |  |
| 136 | audit 1 min | 0 | 0 | 372/409 | 109 | 702 | 80 errors |
| 137 | audit 3 min | 0 | 0 | 961/1109 | 113 | 917 | 80 errors |
| 138 | audit 4 min | 0 |  | 630/715 | 109 | 1121 | 80 errors |
| 139 | audit 6 min | 0 | 0 | 535/623 | 105 | 1212 | 80 errors |
| 140 | audit 7 min | 0 | 0 | 382/455 | 109 | 1185 | 80 errors |
| 141 | audit 8 min | 0 | 0 | 975/1088 | 117 | 1234 | 80 errors |
| 142 | audit 10 min | 0 | 0 | 631/714 | 113 | 1294 | 80 errors |
| 143 | audit 11 min | 0 | 0 | 294/353 | 105 | 1286 | 80 errors |
| 144 | audit 12 min | 0 | 0 | 365/436 | 101 | 1366 | 80 errors |
| 145 | audit 13 min | 0 |  | 776/902 | 117 | 1382 | 80 errors |
| 146 | audit 15 min | 0 | 0 | 176/226 | 44 | 1403 | 80 errors |
| 147 | audit 16 min | 0 | 0 | 88/103 | 61 | 1409 |  |
| 148 | audit 17 min | 0 | 0 | 85/143 | 73 | 1412 |  |
| 149 | audit finished | 0 | 0 | 61/100 | 77 | 1415 |  |
| 150 | audit result 1 | 0 | 0 | 119/200 | 69 | 1411 |  |
| 151 | audit result 2 | 0 | 0 | 32/51 | 69 | 1408 |  |
| 152 | audit result 3 | 0 | 0 | 30/50 | 65 | 1407 |  |
| 153 | audit result 4 | 0 | 0 | 30/50 | 65 | 1408 |  |
| 154 | audit result 5 | 0 | 0 | 29/51 | 65 | 1410 |  |
| 155 | audit result 6 | 0 | 0 | 34/50 | 69 | 1408 |  |
| 156 | audit result 7 | 0 | 0 | 29/50 | 73 | 1408 |  |
| 157 | audit result 8 | 0 | 0 | 13/26 | 57 | 1412 |  |
| 158 | audit result 9 | 0 | 0 | 12/27 | 48 | 1410 |  |
| 159 | audit result 10 | 0 | 0 | 13/25 | 61 | 1410 |  |
| 160 | audit result 11 | 0 | 0 | 17/27 | 73 | 1412 |  |
| 161 | audit result 12 | 0 | 0 | 13/26 | 65 | 1412 |  |
| 162 | about for debug log | 21444 | +21427 | 47/68 | 65 | 1441 | no settle |
| 163 | debug log screen | 19 | +3 | 120/215 | 65 | 1447 |  |
| 164 | debug log uploaded | 0 | 0 | 26/32 | 113 | 1480 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23749): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6588 for commandId: blur
```

## Errors

### 1 open app
```
12-25 12:02:52.990 E/australianrates(17890): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 12:11:26.117 E/australianrates(23749): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 12:13:57.986 E/FrameTracker(23749): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-25 12:14:00.040 E/FrameTracker(23749): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	... 19 more
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at B3.h.doFrame(SourceFile:1)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.os.Looper.loop(Looper.java:294)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 12:14:48.165 E/unknown:MountItemDispatcher(23749): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-25 12:16:34.129 E/australianrates(27181): Not starting debugger since process cannot load the jdwp agent.
```

### 78 follow browse rates recovery
```
12-25 12:18:08.391 E/IPCThreadState(27181): Binder transaction failure: 1552893/29189/-3
```

### 96 reset empty savings view
```
12-25 12:21:36.046 E/FrameTracker(27181): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 102 cold start
```
12-25 12:22:41.763 E/australianrates(31374): Not starting debugger since process cannot load the jdwp agent.
```

### 132 cold relaunch
```
12-25 12:28:44.287 E/australianrates( 4228): Not starting debugger since process cannot load the jdwp agent.
```

### 136 audit 1 min
```
12-25 12:30:10.826 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":14673.5,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":231.5,"liveStage:revision:verified:ms":84.1,"liveStage:Core asset:downloaded:ms":283.7,"liveStage:Core asset:hash-verified:ms":14.9,"liveStage:Core asset:native-inflated-and-text-decoded:ms":432.9,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":250.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":655.6,"liveStage:Details asset:downloaded:ms":2551.2,"liveStage:Details asset:hash-verified:ms":48.6,"liveStage:Details asset:native-inflated-an…
12-25 12:30:10.828 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:30:10.828 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:30:10.828 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:30:10.828 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:30:10.828 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:30:10.828 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:30:10.828 E/unknown:ReactNative( 4228): _next@1:598318
```

### 137 audit 3 min
```
12-25 12:31:37.653 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"journey-rates-savings-cold","label":"Rates: Savings accounts (cold)","kind":"journey","status":"fail","durationMs":15029.8,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":3039.9,"minimumJustifiedActions":2,"observedActions":3,"retries":0,"validationFailures":0,"backtracks":1,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"searchMode":"deep","deepSearchAvailable":true,"journeyId":"rates-savings","journeyLabel":"Rates: Savings accounts","iteration":"cold","expectedPath":"/browse","expectedSurface":"rates.results","navigationKind":"tab","forwardMs":3039.9,"firstReadyFrameObserved":true,"firstReadyFrameMs":2108.1051630000584,"backgroundSettleMs":11380.1,"destinationReadinessMs":2108.1,"backgroundTasks":"Product details, Search index availability","backMs":201.9,"firstBack…
12-25 12:31:37.655 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:31:37.655 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:31:37.655 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:31:37.655 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:31:37.655 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:31:37.655 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:31:37.655 E/unknown:ReactNative( 4228): _next@1:598318
```

### 138 audit 4 min
```
12-25 12:33:17.299 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-first-pass.route.rates.search.query.clear","label":"route.rates: search.query.clear (first-pass)","kind":"journey","status":"fail","durationMs":1667.5,"metrics":{"journeyId":"route.rates.search.query.clear","journeyLabel":"route.rates: search.query.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.query.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":1,"actionRevisionAfter":2,"renderRevisionBefore":"state-14","renderRevisionAfter":"state-18","actionMs":108.8,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks…
12-25 12:33:17.301 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:33:17.301 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:33:17.301 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:33:17.301 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:33:17.301 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:33:17.301 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:33:17.301 E/unknown:ReactNative( 4228): _next@1:598318
```

### 139 audit 6 min
```
12-25 12:34:58.316 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-first-pass.route.product-calculation.product.open","label":"route.product-calculation: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1963.5,"metrics":{"journeyId":"route.product-calculation.product.open","journeyLabel":"route.product-calculation: product.open","iteration":"cold","passId":"first-pass","scenarioId":"route.product-calculation","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Macquarie%20Bank%20Limited%7CTD001MBLTDA002%7CTERM_DEPOSITS%7CMacquarie%20Digital%20Term%20Deposit","expectedPath":"/product/Macquarie%20Bank%20Limited%7CTD001MBLTDA002%7CTERM_DEPOSITS%7CMacquarie%20Digital%20Term%20Deposit","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":833.3,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1…
12-25 12:34:58.317 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:34:58.317 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:34:58.317 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:34:58.317 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:34:58.317 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:34:58.317 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:34:58.317 E/unknown:ReactNative( 4228): _next@1:598318
```

### 140 audit 7 min
```
12-25 12:35:52.132 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1565.9,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Macquarie%20Bank%20Limited%7CTD001MBLTDA002%7CTERM_DEPOSITS%7CMacquarie%20Digital%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionA…
12-25 12:35:52.134 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:35:52.134 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:35:52.134 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:35:52.134 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:35:52.134 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:35:52.134 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:35:52.134 E/unknown:ReactNative( 4228): _next@1:598318
```

### 141 audit 8 min
```
12-25 12:36:58.217 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-first-pass.route.saved.saved.compare.dismiss","label":"route.saved: saved.compare.dismiss (first-pass)","kind":"journey","status":"fail","durationMs":0.9,"metrics":{"journeyId":"route.saved.saved.compare.dismiss","journeyLabel":"route.saved: saved.compare.dismiss","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.dismiss","depth":1,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadi…
12-25 12:36:58.219 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:36:58.219 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:36:58.219 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:36:58.219 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:36:58.219 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:36:58.219 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:36:58.219 E/unknown:ReactNative( 4228): _next@1:598318
```

### 142 audit 10 min
```
12-25 12:38:56.390 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10024,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-25","renderRevisionAfter":"state-28","actionMs":252,"preActionWaitMs":2,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validati…
12-25 12:38:56.391 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:38:56.391 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:38:56.391 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:38:56.391 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:38:56.391 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:38:56.391 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:38:56.391 E/unknown:ReactNative( 4228): _next@1:598318
```

### 143 audit 11 min
```
12-25 12:40:29.233 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-repeat.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":2398.8,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Macquarie%20Bank%20Limited","expectedPath":"/bank/Macquarie%20Bank%20Limited","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"Macquarie Bank Limited|TD001MBLTDA002|TERM_DEPOSITS|Macquarie Digital Term Deposit:3:settled:history-deferred","renderRevisionAfter":"Macquarie Bank Limited|TD001M…
12-25 12:40:29.234 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:40:29.234 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:40:29.234 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:40:29.234 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:40:29.234 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:40:29.234 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:40:29.234 E/unknown:ReactNative( 4228): _next@1:598318
```

### 144 audit 12 min
```
12-25 12:41:08.599 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1363.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Macquarie%20Bank%20Limited%7CTD001MBLTDA002%7CTERM_DEPOSITS%7CMacquarie%20Digital%20Term%20Deposit","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"actionRevisionAfter":17,"r…
12-25 12:41:08.601 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:41:08.601 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:41:08.601 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:41:08.601 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:41:08.601 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:41:08.601 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:41:08.601 E/unknown:ReactNative( 4228): _next@1:598318
```

### 145 audit 13 min
```
12-25 12:42:06.750 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.8,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-25 12:42:06.752 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:42:06.752 E/unknown:ReactNative( 4228): ?anon_0_@1:3970767
12-25 12:42:06.752 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:42:06.752 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:42:06.752 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:42:06.752 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:42:06.752 E/unknown:ReactNative( 4228): _next@1:598318
```

### 146 audit 15 min
```
12-25 12:43:51.432 E/ReactNativeJS( 4228): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my2yx44v-0fa33aef6752d64c","check":{"id":"external-link-269","kind":"network","status":"fail","durationMs":0.48522499995306134,"metrics":{"executionAttempted":true,"nonTimingFailure":true,"urlValidation":"fail","browserHandler":"unknown","httpReachability":"unknown","handlerAttempted":false,"httpAttempted":false,"httpSelected":true,"handlerResolution":"unresolved","host":"www.bhccu.com.au","destinationPath":"/access"},"error":"This website is not approved for this type of source.","canonicalMetrics":true}}
12-25 12:43:51.433 E/unknown:ReactNative( 4228): ?anon_0_@1:3964962
12-25 12:43:51.433 E/unknown:ReactNative( 4228): ?anon_0_@1:3974384
12-25 12:43:51.433 E/unknown:ReactNative( 4228): SyntheticError@1:166315
12-25 12:43:51.433 E/unknown:ReactNative( 4228): Wrapper@1:166830
12-25 12:43:51.433 E/unknown:ReactNative( 4228): _callSuper@1:151694
12-25 12:43:51.433 E/unknown:ReactNative( 4228): _construct@1:167178
12-25 12:43:51.433 E/unknown:ReactNative( 4228): _next@1:598318
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 127 | 9 / 1670 |
| Savings | 6 / 88 | 6 / 630 |
| TD | 8 / 74 | 8 / 568 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 294, bank response unavailable 19
CDR values within rate type and published term: value present 3920, retail scope differs 9, retail scope unverified 15, source payment conflict 11, retail payment corroborated 24, source payment unverified 663, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

