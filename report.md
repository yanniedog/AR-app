# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.575: 4 broken, 11 friction, 6 slower**

- Broken: Screen never settled on "inspect savings quote"
- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: "inspect savings quote again" needed a second tap
- Friction: No reaction for at least 20.2 s after "start save from rates"
- Friction: No reaction for at least 20.1 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "compare responses to cuts" content 2.3 s to 4.4 s
- Slower: "start save from rates" content 0.0 s to 22.4 s
- Slower: "start save from rates" reaction from 2.1 s to at least 20.2 s
- Slower: Dropped frames 62% to 90% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 22.3 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.1 s

**Initial Rates readiness:** 37.9 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 14.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #110 /node: 17.6 s loading capture window · loading samples at least 15.5 s apart · 20.3 s without confirming that loading cleared
- #94 /bank-rates: 19.8 s loading capture window · loading samples at least 17.7 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #110 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode full | 144 steps | crashes 0 | step failures 5 | settle timeouts 6 | steps with JS/native errors 17
Baseline 1.0.575
**Audit live: outcome unverified | runner: result upload uncertain | 937 s | audit log not uploaded | debug log none**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13632 | -5878 | 167/269 | 81 | 650 | 1 errors; start 2312ms |
| 2 | open Rates from Market | 12447 | +6154 | 237/392 | 73 | 708 | boot js-start 844842, layout-mounted 845188, cache-read 845423, hydrated 845912, splash-hide 845912, manifest 847461, resolved 847512, core-fetched 852014, core-saved 852951, browse-ready 853074, market-core 853151, details-start 856425, rows-prepared 868995, search-index-idle 868995, detail-filters-idle 868995, leading-requested 868995, last-intent 868995, last-pricing 869176, leading-scoped 880414, leading-page 880414, pricing-ready 881536, last-rows 881536, rates-ready 882696, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 52, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11683, filter-runs 2, filter-rows 37409, filter-yields 21, filter-ms 706, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 333 |
| 3 | open product | 44 | -2 | 15/26 | 73 | 732 |  |
| 4 | scroll product | 771 | -45 | 25/54 | 65 | 733 |  |
| 5 | scroll open fees and features | 771 | +21 | 32/58 | 61 | 802 |  |
| 6 | scroll open eligibility and constraints | 713 | -39 | 13/27 | 65 | 833 |  |
| 7 | scroll product sources | 5576 | +4788 | 42/80 | 65 | 901 |  |
| 8 | scroll past attributes to history | 743 | +5 | 28/56 | 73 | 879 |  |
| 9 | back to rates | 39 | -4 | 42/69 | 77 | 670 |  |
| 10 | scroll rates 1 | 763 | +5 | 33/54 | 65 | 680 |  |
| 11 | scroll rates 2 | 788 | +33 | 22/37 | 85 | 781 |  |
| 12 | scroll rates back | 708 | +12 |  |  | 788 |  |
| 13 | restore rates list after scrolls | 15 | -5 | 23/40 | 69 | 800 |  |
| 14 | open lenders | 42 | -7 | 24/25 | 200 | 817 |  |
| 15 | scroll lenders | 813 | -77 | 21/23 | 129 | 788 |  |
| 16 | back from lenders | 44 | +2 | 11/11 | 101 | 785 |  |
| 17 | switch to savings and see a priced account | 44 | -11 | 28/41 | 73 | 796 |  |
| 18 | open savings published catalogue from rates | 39 | -23 | 20/36 | 81 | 795 |  |
| 19 | back from savings catalogue | 36 | -12 | 22/32 | 77 | 808 |  |
| 20 | switch to term deposits and see a priced offer | 2939 | +2878 | 50/89 | 69 | 854 |  |
| 21 | open td published catalogue from rates | 39 | -11 | 26/38 | 89 | 833 |  |
| 22 | back from td catalogue | 43 | -2 | 17/29 | 105 | 865 |  |
| 23 | switch to home loans | 59 | -2326 | 7/10 | 121 | 923 |  |
| 24 | open filters | 51 | +1 | 21/26 | 150 | 903 |  |
| 25 | close filters | 44 | -5 | 10/10 | 109 | 876 |  |
| 26 | open market from rates changes | 79 | +15 | 28/52 | 65 | 882 |  |
| 27 | return to rates after changes | 37 | -8 | 17/28 | 97 | 897 |  |
| 28 | open market | 59 | +12 | 22/34 | 89 | 902 |  |
| 29 | open bank behaviour | 38 | -19 | 21/36 | 89 | 924 |  |
| 30 | compare responses to cuts | 2239 | +2191 | 6/14 | 44 | 922 |  |
| 31 | return from bank behaviour | 44 | -7 | 19/31 | 81 | 912 |  |
| 32 | open bank response fact sheet | 45 | -15 | 26/54 | 61 | 913 |  |
| 33 | verify and dismiss native bank response share | 14 | -2 | 10/23 | 121 | 911 |  |
| 34 | return from bank response fact sheet | 46 | 0 | 11/23 | 69 | 913 |  |
| 35 | open rba | 2570 | -262 | 52/77 | 65 | 926 |  |
| 36 | scroll rba | 856 | +20 | 31/58 | 69 | 920 |  |
| 37 | back from rba | 39 | -6 | 9/21 | 57 | 923 |  |
| 38 | collapse market movers before sharing | 51 | -23 | 10/14 | 61 | 919 |  |
| 39 | open customer benefit ranks | 40 | -19 | 5/14 | 53 | 922 |  |
| 40 | collapse customer benefit before sharing | 42 | -7 | 7/15 | 48 | 920 |  |
| 41 | verify and dismiss native Market changes share | 14 | -6 | 31/64 | 69 | 874 |  |
| 42 | scroll market | 710 | -95 | 14/26 | 69 | 864 |  |
| 43 | open saved | 44 | -3 | 17/28 | 77 | 865 |  |
| 44 | open saved bonus planner | 42 | -40 | 7/12 | 46 | 863 |  |
| 45 | inspect savings switch costs | 40 | -84 | 7/14 | 48 | 865 |  |
| 46 | collapse savings switch costs | 35 | -77 | 9/13 | 69 | 865 |  |
| 47 | return to rates | 39 | -11 | 13/21 | 97 | 883 |  |
| 48 | verify Income Plus rate history | 46 | -64 | 19/33 | 150 | 415 | 1 errors |
| 49 | start category switch | 83 | -5 | 163/276 | 73 | 450 |  |
| 50 | open term deposits | 9183 | +2912 | 162/283 | 69 | 505 | boot js-start 1333257, layout-mounted 1333629, hydrated 1334542, splash-hide 1334542, cache-read 1336102, core-ready 1336122, manifest 1339857, resolved 1339873, rows-prepared 1344931, search-index-idle 1344931, detail-filters-idle 1344931, leading-requested 1344931, last-intent 1344931, last-pricing 1345951, leading-scoped 1353008, leading-page 1353008, pricing-ready 1353719, last-rows 1353719, rates-ready 1354170, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7252, filter-runs 2, filter-rows 37409, filter-yields 4, filter-ms 250, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 81 |
| 51 | verify term deposit rates | 759 | -28 | 15/27 | 77 | 503 |  |
| 52 | inspect term deposit quote | 42 | -2340 | 23/31 | 77 | 515 |  |
| 53 | return from term deposit quote | 42 | -9 | 12/19 | 121 | 522 |  |
| 54 | restore home loans | 75 | -3999 | 16/29 | 73 | 573 |  |
| 55 | start search from rates | 15 | -1 | 12/22 | 48 | 596 |  |
| 56 | open savings search | 3054 | +3003 | 58/102 | 65 | 637 |  |
| 57 | inspect savings quote | 22350 | +22295 | 31/55 | 73 | 549 | no settle; 1 UI dump failures |
| 58 | inspect savings quote again | 39 |  | 16/28 | 73 | 567 |  |
| 59 | return from savings quote | 44 | -10 | 13/22 | 81 | 568 |  |
| 60 | search Macquarie | 39 | -85 | 43/53 | 150 | 591 |  |
| 61 | verify Macquarie result | 16 | -4 | 13/16 | 20 | 584 | 2 errors |
| 62 | clear query and restore results | 46 | -3 | 19/28 | 57 | 601 |  |
| 63 | return from savings search | 2909 | +2855 | 62/101 | 73 | 687 |  |
| 64 | start filter rollback | 19 | +1 | 14/22 | 48 | 684 | 29 errors |
| 65 | open mortgage filter draft | 22389 | +22330 | 17/19 | 250 | 685 | no settle; 1 UI dump failures |
| 66 | start save from rates | 22353 | +22335 | 3/4 | 32 | 688 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | start compare from rates | 22296 | +22276 | 37/41 | 150 | 686 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 68 | open savings profile | 14 | -3 | 18/30 | 150 | 685 |  |
| 69 | open savings features | 39 | -38 | 22/24 | 150 | 675 |  |
| 70 | require Card access | 39 | -45 | 10/14 | 101 | 685 |  |
| 71 | require PayID | 4548 | -2120 | 10/14 | 77 | 678 |  |
| 72 | require Unlimited transactions | 6667 | -4579 | 11/16 | 77 | 695 |  |
| 73 | require Bill payment | 6636 | -4698 | 10/14 | 81 | 698 |  |
| 74 | save four savings features | 8846 | -2355 | 12/15 | 93 | 707 |  |
| 75 | open savings rate kinds | 42 | -7 | 22/25 | 150 | 701 |  |
| 76 | choose ongoing savings | 40 | -47 | 16/21 | 113 | 705 |  |
| 77 | reconcile saved savings matches | 15 | -1 | 29/51 | 61 | 716 |  |
| 78 | narrow saved accounts to an empty search | 2318 | -4446 | 56/70 | 109 | 726 |  |
| 79 | reset empty savings view | 44 | -13 | 20/27 | 69 | 717 | 1 errors |
| 80 | open a priced matching account | 44 | -5 | 21/32 | 81 | 727 |  |
| 81 | restore audit profile | 14 | -2 | 11/25 | 65 | 726 |  |
| 82 | clear audit requirements | 37 | -5 | 27/59 | 69 | 726 |  |
| 83 | leave savings profile | 6633 | -4526 | 11/25 | 61 | 714 |  |
| 84 | restore home loans rates | 27 | -69 | 55/91 | 73 | 736 |  |
| 85 | cold start | 4332 | -327 | 32/50 | 200 | 328 | 1 errors; start 1364ms |
| 86 | /browse | 20 | 0 | 19/26 | 73 | 693 | boot js-start 1775266, layout-mounted 1775429, hydrated 1775526, splash-hide 1775526, cache-read 1777402, core-ready 1777414, market-core 1777465, manifest 1778653, resolved 1778673, post-refresh-wait 1779267, rows-prepared 1789540, search-index-idle 1789540, detail-filters-idle 1789540, leading-requested 1789540, last-intent 1789540, last-pricing 1789815, leading-scoped 1790542, leading-page 1790542, pricing-ready 1790950, last-rows 1790950, rates-ready 1791170, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 854, filter-runs 2, filter-rows 37409, filter-yields 21, filter-ms 119, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 37 |
| 87 | /watchlist | 15 | -2 | 12/17 | 81 | 699 |  |
| 88 | /market | 15 | -2198 | 11/16 | 69 | 703 |  |
| 89 | /tools | 2732 | -37 | 21/29 | 400 | 276 | 1 errors |
| 90 | /trends | 15 | 0 | 16/31 | 77 | 241 |  |
| 91 | /search | 25 | -2 | 33/46 | 133 | 607 | boot js-start 1816279, layout-mounted 1816457, hydrated 1816457, splash-hide 1816457, cache-read 1818500, core-ready 1818544, rows-prepared 1818788, search-index-idle 1818788, detail-filters-idle 1818788, last-intent 1818788, manifest 1822133, resolved 1822160, post-refresh-wait 1822544, leading-requested 1842461, last-pricing 1842649, leading-scoped 1843730, leading-page 1843730, pricing-ready 1844252, last-rows 1844252, rates-ready 1844416, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 1058, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 69, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 21 |
| 92 | /banks | 19 | 0 | 26/32 | 125 | 623 |  |
| 93 | /bank-behaviour | 16 | 0 | 24/33 | 101 | 630 |  |
| 94 | /bank-rates | 21958 | +21923 | 16/28 | 61 | 641 | no settle |
| 95 | /categories | 18 | -2 | 38/52 | 81 | 650 |  |
| 96 | /catalogue | 14 | -2 | 28/45 | 93 | 705 |  |
| 97 | /compare | 4563 | +2242 | 13/17 | 93 | 564 |  |
| 98 | /matches | 14 | -4 | 31/50 | 85 | 553 |  |
| 99 | /calculator | 95 | -92 | 15/27 | 150 | 250 | 1 errors |
| 100 | /projections | 7195 | -839 | 18/26 | 250 | 254 | 1 errors |
| 101 | /profile | 14 | -2 | 11/23 | 53 | 272 |  |
| 102 | /research | 2240 | -31 | 16/30 | 73 | 328 |  |
| 103 | /rba | 13 | -1 | 12/24 | 97 | 339 |  |
| 104 | /rba-response | 14 | -1 | 18/31 | 65 | 338 |  |
| 105 | /settings | 15 | -2 | 15/26 | 57 | 349 |  |
| 106 | /about | 13 | -5 | 12/26 | 65 | 345 |  |
| 107 | /terms | 14 | -4 | 11/26 | 48 | 347 |  |
| 108 | /privacy | 13 | -5 |  |  | 346 |  |
| 109 | /third-party-notices | 14 | -2 | 10/25 | 61 | 350 |  |
| 110 | /node | 22393 | +20118 | 22/33 | 129 | 690 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 111 | /passthrough | 18 | -5 | 32/51 | 85 | 703 |  |
| 112 | /calculation-receipt | 16 | -3 | 11/23 | 73 | 708 |  |
| 113 | /rate-receipt | 18 | +1 | 7/12 | 48 | 639 |  |
| 114 | warm resume | 757 | +431 | 4/5 | 150 | 723 |  |
| 115 | cold relaunch | 4224 | -507 | 33/47 | 200 | 329 | 1 errors; start 1197ms |
| 116 | about | 14 | -4 | 10/22 | 53 | 325 |  |
| 117 | audit screen | 39 | 0 | 90/235 | 53 | 317 |  |
| 118 | audit 0 min | 0 | 0 | 23/27 | 77 | 788 |  |
| 119 | audit 2 min | 0 | 0 | 1180/1428 | 97 | 961 | 80 errors |
| 120 | audit 4 min | 0 | 0 | 641/774 | 105 | 1232 | 80 errors |
| 121 | audit 5 min | 0 | 0 | 640/802 | 93 | 1475 | 80 errors |
| 122 | audit 7 min | 0 | 0 | 873/1046 | 105 | 1306 | 80 errors |
| 123 | audit 9 min | 0 | 0 | 764/922 | 101 | 1328 | 80 errors |
| 124 | audit 10 min | 0 | 0 | 321/396 | 85 | 1431 | 80 errors |
| 125 | audit 11 min | 0 |  | 740/909 | 101 | 1405 | 80 errors |
| 126 | audit 13 min | 0 | 0 | 185/248 | 34 | 1451 |  |
| 127 | audit 14 min | 0 |  | 36/46 | 69 | 1443 |  |
| 128 | audit 15 min | 0 | 0 | 5/6 | 17 | 1472 |  |
| 129 | audit finished | 0 | 0 | 77/185 | 57 | 1446 | no uploaded log URL (result upload uncertain) |
| 130 | audit result 1 | 0 | 0 | 79/175 | 57 | 1451 |  |
| 131 | audit result 2 | 0 | 0 | 25/57 | 61 | 1449 |  |
| 132 | audit result 3 | 0 | 0 | 26/58 | 53 | 1451 |  |
| 133 | audit result 4 | 0 | 0 | 27/61 | 57 | 1449 |  |
| 134 | audit result 5 | 0 | 0 | 23/60 | 57 | 1449 |  |
| 135 | audit result 6 | 0 | 0 | 14/36 | 46 | 1452 |  |
| 136 | audit result 7 | 0 | 0 | 12/29 | 61 | 1450 |  |
| 137 | audit result 8 | 0 | 0 | 11/29 | 53 | 1450 |  |
| 138 | audit result 9 | 0 | 0 | 11/27 | 46 | 1453 |  |
| 139 | audit result 10 | 0 | 0 | 12/29 | 57 | 1451 |  |
| 140 | audit result 11 | 0 | 0 | 13/29 | 61 | 1451 |  |
| 141 | audit result 12 | 0 | 0 | 11/30 | 61 | 1455 |  |
| 142 | about for debug log | 14 | -3 | 24/56 | 53 | 1467 |  |
| 143 | debug log screen | 12 | -11 | 91/238 | 53 | 1478 |  |
| 144 | debug log uploaded | 0 | 0 | 25/28 | 121 | 1503 | debug log upload URL not shown |

## Fatal lines
```
64 E/unknown:MountItemDispatcher(21876): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8420 for commandId: blur
```

## Errors

### 1 open app
```
12-19 04:18:42.275 E/australianrates(15844): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 04:26:49.875 E/australianrates(21876): Not starting debugger since process cannot load the jdwp agent.
```

### 61 verify Macquarie result
```
12-19 04:29:19.921 E/FrameTracker(21876): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 04:29:21.683 E/FrameTracker(21876): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 64 start filter rollback
```
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	... 19 more
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at B3.h.doFrame(SourceFile:1)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.os.Looper.loop(Looper.java:294)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 04:29:42.466 E/unknown:MountItemDispatcher(21876): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 79 reset empty savings view
```
12-19 04:33:20.774 E/FrameTracker(21876): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 85 cold start
```
12-19 04:34:13.434 E/australianrates(27254): Not starting debugger since process cannot load the jdwp agent.
```

### 89 /tools
```
12-19 04:34:54.308 E/australianrates(27861): Not starting debugger since process cannot load the jdwp agent.
```

### 99 /calculator
```
12-19 04:37:00.588 E/australianrates(29430): Not starting debugger since process cannot load the jdwp agent.
```

### 100 /projections
```
12-19 04:37:15.990 E/australianrates(29692): Not starting debugger since process cannot load the jdwp agent.
```

### 115 cold relaunch
```
12-19 04:40:33.698 E/australianrates(32192): Not starting debugger since process cannot load the jdwp agent.
```

### 119 audit 2 min
```
12-19 04:41:48.028 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":10561,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":215.9,"liveStage:revision:verified:ms":50,"liveStage:Core asset:downloaded:ms":158.3,"liveStage:Core asset:hash-verified:ms":8,"liveStage:Core asset:native-inflated-and-text-decoded:ms":409.9,"liveStage:Core asset:inflated:ms":0.9,"liveStage:Core asset:text-decoded:ms":1.8,"liveStage:Core asset:decoded:ms":169.6,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":606.3,"liveStage:Details asset:downloaded:ms":1466,"liveStage:Details asset:hash-verified:ms":36.9,"liveStage:Details asset:native-inflated-and-text-…
12-19 04:41:48.030 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:41:48.030 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:41:48.030 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:41:48.030 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:41:48.030 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:41:48.030 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:41:48.030 E/unknown:ReactNative(32192): _next@1:598254
```

### 120 audit 4 min
```
12-19 04:44:19.016 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-first-pass.route.rates.search.sort.next","label":"route.rates: search.sort.next (first-pass)","kind":"journey","status":"fail","durationMs":1232.1,"metrics":{"journeyId":"route.rates.search.sort.next","journeyLabel":"route.rates: search.sort.next","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.sort.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":2,"actionRevisionAfter":3,"renderRevisionBefore":"state-19","renderRevisionAfter":"state-26","actionMs":71.5,"preActionWaitMs":1,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeated…
12-19 04:44:19.018 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:44:19.018 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:44:19.018 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:44:19.018 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:44:19.018 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:44:19.018 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:44:19.018 E/unknown:ReactNative(32192): _next@1:598254
```

### 121 audit 5 min
```
12-19 04:46:02.432 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-first-pass.route.lender.lender.product.first","label":"route.lender: lender.product.first (first-pass)","kind":"journey","status":"fail","durationMs":1433.1,"metrics":{"journeyId":"route.lender.lender.product.first","journeyLabel":"route.lender: lender.product.first","iteration":"cold","passId":"first-pass","scenarioId":"route.lender","semanticActionId":"lender.product.first","depth":2,"plannedExpectedPath":"/product/Suncorp%20Bank%7CKS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CKids%20Savings","expectedPath":"/product/Suncorp%20Bank%7CKS%7CTRANS_AND_SAVINGS_ACCOUNTS%7CKids%20Savings","expectedSurface":"product.details","actionSource":"lender.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":4,"actionRevisionAfter":5,"renderRevisionBefore":"Suncorp Bank:6:1:7:rich:25:8391e010df53…:Suncorp Bank:Savings:2026-12-19:221:1:7:rich:25:8391e…
12-19 04:46:02.433 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:46:02.433 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:46:02.433 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:46:02.433 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:46:02.433 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:46:02.433 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:46:02.433 E/unknown:ReactNative(32192): _next@1:598254
```

### 122 audit 7 min
```
12-19 04:47:21.867 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-19 04:47:21.868 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:47:21.868 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:47:21.868 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:47:21.868 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:47:21.868 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:47:21.868 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:47:21.868 E/unknown:ReactNative(32192): _next@1:598254
```

### 123 audit 9 min
```
12-19 04:49:22.088 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10020.6,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":41,"actionRevisionAfter":42,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":71.2,"preActionWaitMs":658.1,"preActionQuietWindowReused":false,"preActio…
12-19 04:49:22.090 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:49:22.090 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:49:22.090 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:49:22.090 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:49:22.090 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:49:22.090 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:49:22.090 E/unknown:ReactNative(32192): _next@1:598254
```

### 124 audit 10 min
```
12-19 04:51:01.665 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":1026.2,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-19:d38217486a1e…:state-13","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":238.1,"preActionWaitMs":1.1,"preActionQuietWindowReused":true,…
12-19 04:51:01.666 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:51:01.666 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:51:01.666 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:51:01.666 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:51:01.666 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:51:01.666 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:51:01.666 E/unknown:ReactNative(32192): _next@1:598254
```

### 125 audit 11 min
```
12-19 04:51:46.015 E/ReactNativeJS(32192): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxtxjrpn-2c83b790b3f3ddd6","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.5,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-19 04:51:46.016 E/unknown:ReactNative(32192): ?anon_0_@1:3956718
12-19 04:51:46.016 E/unknown:ReactNative(32192): ?anon_0_@1:3962523
12-19 04:51:46.016 E/unknown:ReactNative(32192): SyntheticError@1:166251
12-19 04:51:46.016 E/unknown:ReactNative(32192): Wrapper@1:166766
12-19 04:51:46.016 E/unknown:ReactNative(32192): _callSuper@1:151630
12-19 04:51:46.016 E/unknown:ReactNative(32192): _construct@1:167114
12-19 04:51:46.016 E/unknown:ReactNative(32192): _next@1:598254
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings detail_differs, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5184, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 343, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

