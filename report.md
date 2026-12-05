# App explorer: 1.0.493 (549)

**Real-use session FAIL vs 1.0.492: 1 broken, 11 friction, 34 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.6 s after "scroll rates back"
- Friction: No reaction for at least 5.9 s after "scroll lenders"
- Friction: No reaction for at least 5.6 s after "start search from rates"
- Friction: No reaction for at least 5.7 s after "start filter rollback"
- Friction: No reaction for at least 5.6 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open product from saved rates"
- Friction: No reaction for at least 5.7 s after "start compare from rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: Dropped frames 63% to 79% on "open app"
- Slower: "open app" content 71.7 s to 116.3 s
- Slower: "open app" reaction from 71.7 s to 116.3 s
- Slower: Dropped frames 52% to 83% on "scroll rates 2"
- Slower: Dropped frames 47% to 73% on "expand product facts"
- Slower: Dropped frames 47% to 71% on "scroll product fees"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: "expand constraints" content 0.0 s to 2.5 s
- Slower: "scroll product sources" content 0.8 s to 3.1 s
- Slower: Dropped frames 38% to 71% on "back to rates"
- Slower: "back to rates" content 2.4 s to 4.6 s
- Slower: Dropped frames 43% to 65% on "switch to home loans"
- Slower: Dropped frames 44% to 63% on "open rba"
- Slower: Dropped frames 47% to 64% on "scroll rba"
- Slower: Dropped frames 56% to 77% on "scroll market"
- Slower: Dropped frames 44% to 69% on "return to rates"
- Slower: Dropped frames 48% to 76% on "start category switch"
- Slower: Dropped frames 54% to 71% on "verify term deposit rates"
- Slower: Dropped frames 45% to 63% on "inspect term deposit quote"
- Slower: Dropped frames 40% to 69% on "open savings search"
- Slower: Dropped frames 48% to 75% on "inspect savings quote"
- Slower: Dropped frames 54% to 70% on "return from savings quote"
- Slower: Dropped frames 50% to 81% on "open unsaved rate"
- Slower: Dropped frames 50% to 68% on "leave saved product"
- Slower: Dropped frames 59% to 76% on "restart with a saved rate"
- Slower: Dropped frames 54% to 73% on "verify saved rate after restart"
- Slower: Dropped frames 56% to 77% on "open two-rate comparison"
- Slower: Dropped frames 61% to 88% on "return from two-rate comparison"
- Slower: Dropped frames 64% to 83% on "open savings profile"
- Slower: "save four savings features" content 0.0 s to 2.5 s
- Slower: "open savings rate kinds" reaction from 2.5 s to at least 4.6 s
- Slower: Dropped frames 75% to 90% on "choose ongoing savings"
- Slower: Dropped frames 63% to 79% on "reconcile saved savings matches"
- Slower: Dropped frames 45% to 75% on "clear audit requirements"

**Initial Rates readiness:** no complete boot trace captured

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 138 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 19
Baseline 1.0.492
**Audit live: outcome failed | 856 s | audit log 838690 bytes (audit-log.txt) https://paste.c-net.org/bd27636e-47c3-75d4-a9e1-3e379cd68ec5 | debug log 5053586 bytes read from host https://paste.c-net.org/415c6c1c-fe99-845d-98f9-f09cb9e884a4**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 104864 | +52056 | 2121/2687 | 93 | 467 | 2 UI dump failures; 49 errors; start 3888ms; boot js-start 75810, layout-mounted 76568, cache-read 76830, hydrated 77206, splash-hide 77206, load-failed 80333 |
| 2 | scroll rates 1 | 4157 | +3360 | 35/48 | 113 | 549 |  |
| 3 | scroll rates 2 | 826 | +126 | 25/30 | 150 | 766 |  |
| 4 | scroll rates back | 758 | +21 | 7/12 | 73 | 546 |  |
| 5 | open product | 59 | +20 | 16/25 | 85 | 549 |  |
| 6 | scroll product | 771 | -2518 | 13/25 | 65 | 537 |  |
| 7 | expand visible fees | 19 | -4484 |  |  | 539 |  |
| 8 | expand product facts | 3609 | +3572 | 64/88 | 81 | 641 |  |
| 9 | scroll product fees | 860 | +101 | 34/48 | 81 | 675 |  |
| 10 | scroll product eligibility | 785 | +40 | 31/52 | 93 | 680 |  |
| 11 | expand eligibility | 48 | +34 | 10/15 | 69 | 655 |  |
| 12 | expand constraints | 66 | +52 | 10/14 | 81 | 654 |  |
| 13 | scroll product sources | 778 | -26 | 22/34 | 85 | 656 |  |
| 14 | back to rates | 2379 | +2326 | 17/24 | 73 | 662 |  |
| 15 | open lenders | 92 | +49 | 20/22 | 250 | 660 |  |
| 16 | scroll lenders | 904 | +63 | 21/21 | 150 | 654 |  |
| 17 | back from lenders | 46 | +2 | 8/9 | 300 | 659 |  |
| 18 | switch to savings and see a priced account | 132 | +82 | 49/72 | 89 | 669 |  |
| 19 | switch to term deposits and see a priced offer | 49 | -71 | 73/99 | 93 | 676 |  |
| 20 | switch to home loans | 63 | +19 | 17/26 | 65 | 687 |  |
| 21 | open filters | 71 | +29 | 19/23 | 150 | 686 |  |
| 22 | close filters | 48 | +10 | 7/8 | 105 | 684 |  |
| 23 | open market | 100 | +48 | 17/29 | 65 | 687 |  |
| 24 | open rba | 2586 | +109 | 17/27 | 69 | 704 |  |
| 25 | scroll rba | 741 | -38 | 16/25 | 73 | 696 |  |
| 26 | back from rba | 61 | +17 | 10/17 | 57 | 697 |  |
| 27 | scroll market | 715 | -39 | 17/22 | 57 | 696 |  |
| 28 | open saved | 49 | +7 | 16/23 | 109 | 699 |  |
| 29 | return to rates | 49 | +7 | 18/26 | 105 | 701 |  |
| 30 | verify Income Plus rate history | 69 | +2 | 16/22 | 77 | 711 |  |
| 31 | start category switch | 63 | +17 | 19/25 | 81 | 719 |  |
| 32 | open term deposits | 51 | +7 | 15/25 | 65 | 721 |  |
| 33 | verify term deposit rates | 776 | +18 | 34/48 | 89 | 720 |  |
| 34 | inspect term deposit quote | 57 | +21 | 17/27 | 73 | 726 |  |
| 35 | return from term deposit quote | 59 | +19 | 14/23 | 85 | 726 |  |
| 36 | restore home loans | 53 | +10 | 14/25 | 69 | 741 |  |
| 37 | start search from rates | 56 | +10 | 1/2 | 16 | 745 |  |
| 38 | open savings search | 122 | +68 | 20/29 | 69 | 744 |  |
| 39 | inspect savings quote | 53 | +15 | 18/24 | 81 | 745 |  |
| 40 | return from savings quote | 57 | +16 | 16/23 | 77 | 744 |  |
| 41 | search Macquarie | 2413 | +277 | 69/78 | 150 | 770 | 1 errors |
| 42 | verify Macquarie result | 20 | +5 | 13/16 | 25 | 755 |  |
| 43 | clear query and restore results | 54 | +13 | 29/37 | 150 | 766 |  |
| 44 | return from savings search | 57 | +17 | 33/42 | 93 | 773 |  |
| 45 | start filter rollback | 59 | +18 | 17/20 | 18 | 773 |  |
| 46 | open mortgage filter draft | 58 | +6 | 25/27 | 250 | 778 |  |
| 47 | select fixed in draft | 57 | +19 | 11/13 | 109 | 776 |  |
| 48 | discard unsaved filter draft | 46 | +10 | 10/12 | 150 | 778 |  |
| 49 | verify fixed was not applied | 49 | +12 | 22/25 | 150 | 784 | 1 errors |
| 50 | close verified filter draft | 50 | +13 | 10/13 | 109 | 782 |  |
| 51 | start save from rates | 59 | +19 | 17/20 | 16 | 794 | 1 errors |
| 52 | open unsaved rate | 41 | +2 | 25/31 | 105 | 789 | 1 errors |
| 53 | save a rate | 80 | +32 | 6/13 | 48 | 786 | 1 errors |
| 54 | leave saved product | 45 | +6 | 15/22 | 69 | 789 |  |
| 55 | restart with a saved rate | 21908 | +6792 | 297/389 | 97 | 348 | 3 errors; start 6654ms; boot js-start 704985, layout-mounted 705293, hydrated 705536, cache-read 706861, core-ready 707573, rows-prepared 707755, search-index-idle 707755, detail-filters-idle 707755, leading-requested 707755, last-pricing 707755, splash-hide 707757, manifest 709983, resolved 711200, leading-scoped 712350, leading-page 712351, pricing-ready 713024, last-rows 713024, rates-ready 717795, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 74, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5502, filter-runs 3, filter-rows 48718, filter-yields 20, filter-cancels 1, filter-ms 1012, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 86 |
| 56 | verify saved rate after restart | 60 | +15 | 19/26 | 81 | 439 |  |
| 57 | open product from saved rates | 50 | -2180 | 3/4 | 34 | 433 |  |
| 58 | remove saved rate | 48 | +8 | 19/33 | 81 | 437 |  |
| 59 | leave removed product | 47 | +1 | 7/10 | 117 | 431 |  |
| 60 | follow browse rates recovery | 49 | +12 | 17/29 | 105 | 436 |  |
| 61 | start compare from rates | 60 | +14 | 2/2 | 32 | 450 |  |
| 62 | enter selection mode | 47 | +8 | 7/11 | 109 | 465 |  |
| 63 | select first comparison rate | 45 | +9 | 12/15 | 97 | 465 |  |
| 64 | select second comparison rate | 45 | +10 | 8/13 | 61 | 471 |  |
| 65 | open two-rate comparison | 45 | +9 | 24/31 | 105 | 476 |  |
| 66 | return from two-rate comparison | 48 | +14 | 23/26 | 97 | 474 |  |
| 67 | open savings profile | 56 | +16 | 19/23 | 105 | 493 |  |
| 68 | open savings features | 47 | +16 | 21/23 | 200 | 470 |  |
| 69 | require Card access | 53 | +20 | 13/15 | 89 | 489 |  |
| 70 | require PayID | 44 | +6 |  |  | 486 |  |
| 71 | require Unlimited transactions | 48 | +10 | 22/26 | 105 | 518 |  |
| 72 | require Bill payment | 45 | -4428 |  |  | 515 |  |
| 73 | save four savings features | 44 | +8 | 25/31 | 105 | 527 |  |
| 74 | open savings rate kinds | 46 | +4 |  |  | 530 |  |
| 75 | choose ongoing savings | 55 | +21 | 37/41 | 150 | 537 |  |
| 76 | reconcile saved savings matches | 2322 | +2281 | 33/42 | 85 | 528 |  |
| 77 | narrow saved accounts to an empty search | 5863 | +1135 | 102/113 | 150 | 544 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 114 | +27 | 43/54 | 69 | 557 | 1 errors |
| 79 | clear audit requirements | 50 | +17 | 42/56 | 85 | 552 |  |
| 80 | leave savings profile | 58 | -14423 |  |  | 542 |  |
| 81 | cold start | 14410 | +5082 | 44/53 | 150 | 362 | 17 errors; start 4743ms; boot js-start 990457, layout-mounted 990665, hydrated 990781, cache-read 992033, core-ready 992754, rows-prepared 992937, search-index-idle 992937, detail-filters-idle 992937, leading-requested 992937, last-pricing 992937, splash-hide 992939, leading-scoped 995752, leading-page 995752, pricing-ready 996939, last-rows 996939, rates-ready 997363, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1927, filter-runs 2, filter-rows 36482, filter-yields 13, filter-ms 293, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 47 |
| 82 | /browse | 61 | +11 | 1/2 | 22 | 388 |  |
| 83 | /watchlist | 56 | +15 | 6/6 | 53 | 413 |  |
| 84 | /market | 61 | +16 |  |  | 430 |  |
| 85 | /tools | 8495 | +4041 | 19/26 | 129 | 435 |  |
| 86 | /trends | 4577 | +4537 | 24/33 | 81 | 456 |  |
| 87 | /search | 59 | -9 | 24/30 | 133 | 479 |  |
| 88 | /banks | 64 | +19 | 34/44 | 129 | 507 |  |
| 89 | /bank-rates | 47 | -4 | 18/25 | 97 | 494 |  |
| 90 | /categories | 3923 | +3885 | 38/47 | 117 | 510 |  |
| 91 | /catalogue | 52 | -2788 | 37/47 | 97 | 493 |  |
| 92 | /compare | 48 | -2 | 12/15 | 150 | 530 |  |
| 93 | /matches | 58 | +9 | 35/47 | 105 | 497 |  |
| 94 | /calculator | 2714 | +2673 | 18/23 | 81 | 503 |  |
| 95 | /projections | 56 | +13 | 27/36 | 97 | 495 |  |
| 96 | /profile | 55 | +14 | 17/22 | 57 | 506 |  |
| 97 | /research | 62 | +18 | 24/29 | 85 | 512 |  |
| 98 | /rba | 64 | +18 | 22/26 | 69 | 530 |  |
| 99 | /rba-response | 58 | +15 | 23/30 | 89 | 528 |  |
| 100 | /settings | 51 | +12 | 33/40 | 93 | 539 |  |
| 101 | /about | 59 | +15 | 18/24 | 89 | 537 |  |
| 102 | /terms | 60 | +11 | 19/24 | 65 | 541 |  |
| 103 | /privacy | 58 | +13 | 2/2 | 17 | 556 |  |
| 104 | /third-party-notices | 55 | +18 | 14/22 | 77 | 554 |  |
| 105 | /node | 55 | +14 | 37/47 | 93 | 569 |  |
| 106 | /passthrough | 56 | +11 | 30/41 | 105 | 564 |  |
| 107 | /calculation-receipt | 51 | +11 | 20/26 | 85 | 569 |  |
| 108 | /rate-receipt | 62 | +16 | 6/10 | 105 | 561 |  |
| 109 | warm resume | 1144 | +698 | 5/6 | 200 | 561 |  |
| 110 | cold relaunch | 12451 | +3186 | 36/47 | 85 | 338 | 1 errors; start 4087ms; boot js-start 1269324, layout-mounted 1269535, hydrated 1269666, cache-read 1270922, core-ready 1271618, rows-prepared 1271781, search-index-idle 1271781, detail-filters-idle 1271781, leading-requested 1271781, last-pricing 1271781, splash-hide 1271782, manifest 1273589, resolved 1274053, leading-scoped 1274447, leading-page 1274447, pricing-ready 1275973, last-rows 1275973, rates-ready 1276317, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2244, filter-runs 2, filter-rows 36482, filter-yields 10, filter-ms 205, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 77 |
| 111 | about | 2737 | +2687 | 15/21 | 150 | 417 |  |
| 112 | audit screen | 49 | +12 | 120/201 | 69 | 419 |  |
| 113 | audit 1 min | 0 |  | 885/980 | 121 | 631 | 80 errors |
| 114 | audit 3 min | 0 | 0 | 787/865 | 125 | 708 | 80 errors |
| 115 | audit 4 min | 0 |  | 332/376 | 117 | 684 | 80 errors |
| 116 | audit 5 min | 0 | 0 | 639/714 | 117 | 781 | 80 errors |
| 117 | audit 7 min | 0 | 0 | 743/820 | 133 | 721 | 80 errors |
| 118 | audit 8 min | 0 | 0 | 693/782 | 125 | 823 | 80 errors |
| 119 | audit 9 min | 0 | 0 | 705/783 | 117 | 908 | 80 errors |
| 120 | audit 11 min | 0 | 0 | 580/643 | 129 | 828 | 80 errors |
| 121 | audit 13 min | 0 | 0 | 218/259 | 65 | 844 |  |
| 122 | audit 14 min | 0 |  | 15/19 | 32 | 825 |  |
| 123 | audit finished | 0 | 0 | 101/156 | 77 | 814 |  |
| 124 | audit result 1 | 0 | 0 |  |  | 808 |  |
| 125 | audit result 2 | 0 | 0 |  |  | 808 |  |
| 126 | audit result 3 | 0 | 0 |  |  | 810 |  |
| 127 | audit result 4 | 0 | 0 |  |  | 808 |  |
| 128 | audit result 5 | 0 | 0 |  |  | 811 |  |
| 129 | audit result 6 | 0 | 0 |  |  | 809 |  |
| 130 | audit result 7 | 0 | 0 |  |  | 810 |  |
| 131 | audit result 8 | 0 | 0 |  |  | 812 |  |
| 132 | audit result 9 | 0 | 0 |  |  | 810 |  |
| 133 | audit result 10 | 0 | 0 |  |  | 810 |  |
| 134 | audit result 11 | 0 | 0 |  |  | 814 |  |
| 135 | audit result 12 | 0 | 0 |  |  | 812 |  |
| 136 | about for debug log | 4452 | +912 | 29/39 | 65 | 837 |  |
| 137 | debug log screen | 29 | +15 | 123/196 | 65 | 835 |  |
| 138 | debug log uploaded | 0 | 0 | 25/30 | 105 | 980 |  |

## Fatal lines
```
113 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":110.1,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3811977)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _next (address at index.android.bundle:1:595425)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3705509)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _throw (address at index.android.bundle:1:595472)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…
113 E/unknown:ReactNative(19872): console.error: [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":110.1,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3811977)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _next (address at index.android.bundle:1:595425)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3705509)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _throw (address at index.android.bundle:1:595472)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…, stack:
```

## Errors

### 1 open app
```
12-05 16:13:23.744 E/australianrates( 4751): Not starting debugger since process cannot load the jdwp agent.
12-05 16:13:28.557 W/ReactNativeJS( 4751): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:13:29.224 W/ReactNativeJS( 4751): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:13:30.451 W/ReactNativeJS( 4751): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:13:30.452 E/ReactNativeJS( 4751): [AR error] store: refresh failed: asset HTTP 502
12-05 16:13:30.463 E/unknown:ReactNative( 4751): ?anon_0_@1:2084194
12-05 16:13:30.463 E/unknown:ReactNative( 4751): SyntheticError@1:163572
12-05 16:13:30.463 E/unknown:ReactNative( 4751): Wrapper@1:164087
```

### 41 search Macquarie
```
12-05 16:22:09.623 E/FrameTracker( 4751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 16:23:16.848 E/FrameTracker( 4751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 16:23:29.727 E/FrameTracker( 4751): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 16:23:32.543 E/ImeBackDispatcher( 4751): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 75148597
```

### 53 save a rate
```
12-05 16:23:43.130 E/FrameTracker( 4751): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 16:23:52.888 E/australianrates(12979): Not starting debugger since process cannot load the jdwp agent.
12-05 16:23:58.992 E/SurfaceSyncGroup(12979): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 16:23:58.992 E/SurfaceSyncGroup(12979): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 77 narrow saved accounts to an empty search
```
12-05 16:27:41.477 E/FrameTracker(12979): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 16:27:47.391 E/FrameTracker(12979): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 16:28:39.572 E/australianrates(16359): Not starting debugger since process cannot load the jdwp agent.
12-05 16:28:44.761 W/ReactNativeJS(16359): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:28:45.583 W/ReactNativeJS(16359): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:28:46.560 W/ReactNativeJS(16359): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:28:46.561 E/ReactNativeJS(16359): [AR error] store: refresh failed: asset HTTP 502
12-05 16:28:46.562 E/unknown:ReactNative(16359): ?anon_0_@1:2084194
12-05 16:28:46.562 E/unknown:ReactNative(16359): SyntheticError@1:163572
12-05 16:28:46.562 E/unknown:ReactNative(16359): Wrapper@1:164087
```

### 110 cold relaunch
```
12-05 16:33:18.836 E/australianrates(19872): Not starting debugger since process cannot load the jdwp agent.
```

### 113 audit 1 min
```
12-05 16:34:27.937 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"manifest-network","label":"Live-source manifest transport","kind":"network","status":"fail","durationMs":110.1,"metrics":{"executionAttempted":true,"allowlistedSource":true},"error":"Error: Live-source publication validation failed: Error: Dates index returned HTTP 502\\n    at ?anon_0_ (address at index.android.bundle:1:3811977)\\n    at next (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _next (address at index.android.bundle:1:595425)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode.js:1:1874)\\n    at ?anon_0_ (address at index.android.bundle:1:3705509)\\n    at throw (native)\\n    at asyncGeneratorStep (address at index.android.bundle:1:595167)\\n    at _throw (address at index.android.bundle:1:595472)\\n    at tryCallOne (address at InternalBytecode.js:1:1180)\\n    at anonymous (address at InternalBytecode…
12-05 16:34:27.939 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:34:27.939 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:34:27.939 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:34:27.939 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:34:27.939 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:34:27.939 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:34:27.939 E/unknown:ReactNative(19872): _next@1:595425
```

### 114 audit 3 min
```
12-05 16:36:05.858 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"journey-product-warm","label":"Product details (warm)","kind":"journey","status":"fail","durationMs":1388,"metrics":{"measurementMode":"route-round-trip","readinessQuietWindowMs":650,"forwardWorkMs":646.6,"minimumJustifiedActions":2,"observedActions":2,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"journeyId":"product","journeyLabel":"Product details","iteration":"warm","expectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedSurface":"product.details","navigationKind":"stack","forwardMs":646.6,"firstReadyFrameObserved":true,"firstReadyFrameMs":430.34436300001107,"backgroundSettleMs":551.7,"destinationReadinessMs":430.3,"backgroundTasks":"Bank response analysis","backMs":33.3,"firstBackMs":33.3,"f…
12-05 16:36:05.860 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:36:05.860 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:36:05.860 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:36:05.860 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:36:05.860 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:36:05.860 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:36:05.860 E/unknown:ReactNative(19872): _next@1:595425
```

### 115 audit 4 min
```
12-05 16:37:50.354 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-first-pass.sample.catalogue.0.product.open","label":"sample.catalogue.0: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1500.9,"metrics":{"journeyId":"sample.catalogue.0.product.open","journeyLabel":"sample.catalogue.0: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":520.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repea…
12-05 16:37:50.356 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:37:50.356 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:37:50.356 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:37:50.356 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:37:50.356 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:37:50.356 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:37:50.356 E/unknown:ReactNative(19872): _next@1:595425
```

### 116 audit 5 min
```
12-05 16:38:31.042 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1397.1,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/Alex.Bank%7C086e30f2-dbbb-4252-a3a6-73848456b2cb%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"re…
12-05 16:38:31.043 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:38:31.043 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:38:31.043 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:38:31.043 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:38:31.043 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:38:31.043 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:38:31.043 E/unknown:ReactNative(19872): _next@1:595425
```

### 117 audit 7 min
```
12-05 16:40:09.453 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-first-pass.route.notices.notices.open","label":"route.notices: notices.open (first-pass)","kind":"journey","status":"fail","durationMs":1292.2,"metrics":{"journeyId":"route.notices.notices.open","journeyLabel":"route.notices: notices.open","iteration":"cold","passId":"first-pass","scenarioId":"route.notices","semanticActionId":"notices.open","depth":0,"plannedExpectedPath":"/third-party-notices","expectedPath":"/third-party-notices","expectedSurface":"notices.document","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":421.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":206.3,"forwardWorkMs":206.3,"navigationCommitMs":0,"firstReadyFrameMs":206.2,"firstReadyFrameObserved":true,"r…
12-05 16:40:09.455 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:40:09.455 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:40:09.455 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:40:09.455 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:40:09.455 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:40:09.455 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:40:09.455 E/unknown:ReactNative(19872): _next@1:595425
```

### 118 audit 8 min
```
12-05 16:41:35.026 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":7044.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-14","actionMs":114.1,"preActionWaitMs":0.9,"preActionQuietWindowReused":false,"preAction…
12-05 16:41:35.027 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:41:35.027 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:41:35.027 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:41:35.027 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:41:35.027 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:41:35.027 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:41:35.027 E/unknown:ReactNative(19872): _next@1:595425
```

### 119 audit 9 min
```
12-05 16:42:44.003 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-repeat.sample.catalogue.5.product.open","label":"sample.catalogue.5: product.open (repeat)","kind":"journey","status":"fail","durationMs":4947.4,"metrics":{"journeyId":"sample.catalogue.5.product.open","journeyLabel":"sample.catalogue.5: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedPath":"/product/Virgin%20Money%7Cd52579cd-508e-ee11-be36-000d3a79efd0%7CRESIDENTIAL_MORTGAGES%7CVirgin%20Money%20Loaded%20Home%20Loan","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":1800,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries"…
12-05 16:42:44.005 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:42:44.005 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:42:44.005 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:42:44.005 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:42:44.005 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:42:44.005 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:42:44.005 E/unknown:ReactNative(19872): _next@1:595425
```

### 120 audit 11 min
```
12-05 16:44:49.132 E/ReactNativeJS(19872): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxamuikh-fede895676600e60","check":{"id":"deep-repeat.redirect.search.redirect.search.verify","label":"redirect.search: redirect.search.verify (repeat)","kind":"journey","status":"fail","durationMs":2534.1,"metrics":{"journeyId":"redirect.search.redirect.search.verify","journeyLabel":"redirect.search: redirect.search.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.search","semanticActionId":"redirect.search.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":45.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1818.8,"forwardWorkMs":1818.8,"navigationCommitMs":1544.4,"firstReadyFrameMs":274.4,"firstRe…
12-05 16:44:49.136 E/unknown:ReactNative(19872): ?anon_0_@1:3773717
12-05 16:44:49.136 E/unknown:ReactNative(19872): ?anon_0_@1:3779617
12-05 16:44:49.136 E/unknown:ReactNative(19872): SyntheticError@1:163572
12-05 16:44:49.136 E/unknown:ReactNative(19872): Wrapper@1:164087
12-05 16:44:49.136 E/unknown:ReactNative(19872): _callSuper@1:148960
12-05 16:44:49.136 E/unknown:ReactNative(19872): _construct@1:164435
12-05 16:44:49.136 E/unknown:ReactNative(19872): _next@1:595425
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 9 / 1806 |
| Savings | 6 / 95 | 6 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8, history unavailable 1
Direct bank CDR product checks: read 336
CDR values within rate type and published term: value present 4729, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

