# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.601: 1 broken, 9 friction, 1 slower**

- Broken: 17.2 s loading capture window · loading samples at least 15.2 s apart on "open mortgage filter draft"
- Friction: 19.7 s loading capture window · loading samples at least 12.7 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: "open savings features" content 3.3 s to 9.3 s

**Initial Rates readiness:** 63.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 24.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode session | 100 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 8
Baseline 1.0.601

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 24498 | -4560 | 365/582 | 81 | 610 | 1 errors; start 3207ms |
| 2 | open Rates from Market | 22413 | -1698 | 451/654 | 77 | 652 |  |
| 3 | open product | 77 | -27 | 16/28 | 97 | 681 | boot js-start 72209, layout-mounted 72924, cache-read 73016, hydrated 73114, splash-hide 73114, manifest 74219, resolved 74365, core-fetched 88103, core-saved 90546, browse-ready 90792, market-core 91267, details-start 98440, rows-prepared 108388, search-index-idle 108388, detail-filters-idle 108388, leading-requested 108388, last-intent 108388, last-pricing 109114, leading-scoped 129950, leading-page 129950, pricing-ready 133982, last-rows 133982, rates-ready 135897, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 23575, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1345, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 397 |
| 4 | scroll product | 841 | -42 | 32/54 | 57 | 676 |  |
| 5 | scroll open fees and features | 12566 | +8870 | 48/81 | 65 | 762 |  |
| 6 | scroll open eligibility and constraints | 783 | -2568 | 33/54 | 73 | 774 |  |
| 7 | scroll product sources | 775 | -38 | 26/43 | 77 | 689 |  |
| 8 | scroll past attributes to history | 794 | +5 | 38/64 | 77 | 854 |  |
| 9 | back to rates | 42 | -2 | 42/66 | 77 | 613 |  |
| 10 | scroll rates 1 | 810 | -3917 | 36/57 | 69 | 630 |  |
| 11 | scroll rates 2 | 796 | -5 | 25/37 | 85 | 721 |  |
| 12 | scroll rates back | 693 | -16 |  |  | 731 |  |
| 13 | restore rates list after scrolls | 17 | -1 | 31/50 | 73 | 779 |  |
| 14 | open lenders | 47 | -3544 | 23/27 | 150 | 757 |  |
| 15 | scroll lenders | 874 | +55 | 21/23 | 121 | 770 |  |
| 16 | back from lenders | 44 | 0 | 5/7 | 150 | 755 |  |
| 17 | switch to savings and see a priced account | 45 | -8 | 27/41 | 73 | 767 |  |
| 18 | open savings published catalogue from rates | 55 | -6797 | 20/34 | 93 | 763 |  |
| 19 | back from savings catalogue | 36 | -7 | 21/31 | 85 | 779 |  |
| 20 | switch to term deposits and see a priced offer | 44 | -3650 | 56/87 | 77 | 824 |  |
| 21 | open td published catalogue from rates | 38 | -12 | 23/37 | 89 | 805 |  |
| 22 | back from td catalogue | 37 | -4 | 17/30 | 105 | 843 |  |
| 23 | switch to home loans | 38 | -21 | 5/10 | 109 | 868 |  |
| 24 | open filters | 38 | -22 | 21/27 | 150 | 840 |  |
| 25 | close filters | 37 | -7 | 8/10 | 125 | 845 |  |
| 26 | open market from rates changes | 43 | -8 | 32/54 | 73 | 853 |  |
| 27 | return to rates after changes | 36 | -13 | 19/26 | 117 | 823 |  |
| 28 | open market | 44 | -12 | 19/27 | 117 | 825 |  |
| 29 | open bank behaviour | 37 | -10 | 19/35 | 113 | 832 |  |
| 30 | compare responses to cuts | 38 | -7 | 5/13 | 57 | 828 |  |
| 31 | return from bank behaviour | 38 | -15 | 20/32 | 77 | 829 |  |
| 32 | open bank response fact sheet | 2358 | -399 | 41/74 | 69 | 830 |  |
| 33 | verify and dismiss native bank response share | 14 | -3 | 14/23 | 150 | 830 |  |
| 34 | return from bank response fact sheet | 35 | -15 | 12/23 | 69 | 832 |  |
| 35 | open rba | 2505 | -247 | 49/69 | 69 | 846 |  |
| 36 | scroll rba | 732 | -43 | 31/53 | 65 | 839 |  |
| 37 | back from rba | 42 | -8 | 11/20 | 65 | 842 |  |
| 38 | collapse market movers before sharing | 37 | -29 | 9/13 | 48 | 838 |  |
| 39 | open customer benefit ranks | 35 | -19 | 9/14 | 73 | 840 |  |
| 40 | collapse customer benefit before sharing | 35 | -12 | 6/15 | 61 | 838 |  |
| 41 | verify and dismiss native Market changes share | 14 | -4 | 29/57 | 85 | 841 |  |
| 42 | scroll market | 741 | -99 | 24/43 | 73 | 839 |  |
| 43 | open saved | 37 | -6 | 21/36 | 85 | 842 |  |
| 44 | open saved bonus planner | 44 | -18 | 8/14 | 53 | 841 |  |
| 45 | inspect savings switch costs | 37 | -18 | 7/13 | 69 | 842 |  |
| 46 | collapse savings switch costs | 41 | -1 | 9/15 | 48 | 842 |  |
| 47 | return to rates | 41 | -2 | 20/24 | 89 | 859 |  |
| 48 | verify Income Plus rate history | 98 | +57 | 18/31 | 200 | 611 | 1 errors |
| 49 | start category switch | 15 | -6 | 86/131 | 77 | 424 | boot js-start 582519, layout-mounted 583082, hydrated 583733, splash-hide 583733, cache-read 585193, core-ready 585213, manifest 589185, resolved 589218, rows-prepared 591519, search-index-idle 591519, detail-filters-idle 591519, leading-requested 591519, last-intent 591519, last-pricing 592363, leading-scoped 594993, leading-page 594993, pricing-ready 596175, last-rows 596175, rates-ready 596732, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2819, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 315, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 103 |
| 50 | open term deposits | 12043 | -2130 | 240/369 | 73 | 468 |  |
| 51 | verify term deposit rates | 775 | -14 | 34/47 | 85 | 467 |  |
| 52 | inspect term deposit quote | 46 | -13 | 19/29 | 73 | 482 |  |
| 53 | return from term deposit quote | 37 | -22 | 15/22 | 69 | 488 |  |
| 54 | restore home loans | 43 | -7 | 20/31 | 61 | 533 |  |
| 55 | start search from rates | 19 | 0 | 15/27 | 61 | 560 |  |
| 56 | open savings search | 3245 | -727 | 67/107 | 73 | 629 |  |
| 57 | inspect savings quote | 37 | -12 | 23/31 | 73 | 641 |  |
| 58 | return from savings quote | 41 | -13 | 16/23 | 69 | 652 |  |
| 59 | search Macquarie | 92 | +33 | 129/166 | 109 | 664 |  |
| 60 | verify Macquarie result | 57 | -7184 | 32/44 | 81 | 511 | 1 errors |
| 61 | clear query and restore results | 4428 | -2584 | 34/55 | 69 | 517 |  |
| 62 | return from savings search | 2877 | -145 | 44/69 | 73 | 563 |  |
| 63 | start filter rollback | 15 | -6 | 11/20 | 57 | 663 | 29 errors |
| 64 | open mortgage filter draft | 22305 | -34 | 24/26 | 150 | 656 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4627 |  |  |  |  |  |
| 66 | start save from rates | 14 | -5 | 17/20 | 89 | 661 |  |
| 67 | open unsaved rate | 38 | -31 | 17/30 | 77 | 666 |  |
| 68 | save a rate | 34 | -13 | 24/26 | 150 | 657 |  |
| 69 | keep alerts off | 39 | -17 | 5/6 | 150 | 657 |  |
| 70 | leave saved product | 36 | -11 | 16/22 | 65 | 673 |  |
| 71 | restart with a saved rate | 6797 | -6504 | 96/148 | 85 | 331 | 1 errors; start 3077ms |
| 72 | verify saved rate after restart | 41 | -4511 | 28/42 | 81 | 327 |  |
| 73 | dismiss update before saved product | 13 | -2 |  |  | 331 |  |
| 74 | open product from saved rates | 41 | -1 | 16/26 | 93 | 648 |  |
| 75 | remove saved rate | 38 | -10 | 8/15 | 53 | 651 |  |
| 76 | leave removed product | 35 | -10 | 13/24 | 61 | 651 |  |
| 77 | follow browse rates recovery | 4008 | -2338 | 111/168 | 73 | 675 |  |
| 78 | start compare from rates | 15 | -7 | 14/23 | 57 | 697 | boot js-start 800301, layout-mounted 800914, hydrated 801782, splash-hide 801782, cache-read 804394, core-ready 804446, market-core 804575, manifest 805629, resolved 805647, post-refresh-wait 807865, rows-prepared 863628, search-index-idle 863628, detail-filters-idle 863628, leading-requested 863628, last-intent 863628, last-pricing 865039, leading-scoped 868733, leading-page 868733, pricing-ready 871413, last-rows 871413, rates-ready 872910, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5726, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 1087, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 273 |
| 79 | enter selection mode | 36 | -7 | 10/13 | 46 | 698 |  |
| 80 | select first comparison rate | 34 | -13 | 12/17 | 48 | 702 |  |
| 81 | select second comparison rate | 38 | -8 | 8/16 | 48 | 708 |  |
| 82 | open two-rate comparison | 38 | -4 | 21/32 | 89 | 720 |  |
| 83 | return from two-rate comparison | 38 | -6 | 21/30 | 81 | 723 |  |
| 84 | open savings profile | 13 | -10 | 15/25 | 65 | 617 |  |
| 85 | open savings features | 6512 | +6459 | 22/26 | 150 | 735 |  |
| 86 | require Card access | 33 | -8945 | 12/16 | 97 | 727 |  |
| 87 | require PayID | 6528 | -2279 | 11/16 | 81 | 590 |  |
| 88 | require Unlimited transactions | 6521 | -2460 | 13/16 | 73 | 590 |  |
| 89 | require Bill payment | 6545 | -2356 | 12/14 | 77 | 723 |  |
| 90 | save four savings features | 6642 | -2330 | 11/16 | 89 | 727 |  |
| 91 | open savings rate kinds | 45 | -5 | 24/25 | 150 | 704 |  |
| 92 | choose ongoing savings | 33 | -18 | 17/22 | 85 | 726 |  |
| 93 | reconcile saved savings matches | 102 | -9248 | 39/61 | 69 | 726 |  |
| 94 | narrow saved accounts to an empty search | 75 | -4681 | 69/90 | 133 | 730 |  |
| 95 | reset empty savings view | 33 | -14 | 17/26 | 65 | 737 | 1 errors |
| 96 | open a priced matching account | 34 | -19 | 21/33 | 65 | 739 | 1 errors |
| 97 | restore audit profile | 14 | -2 | 12/24 | 65 | 740 |  |
| 98 | clear audit requirements | 37 | -20 | 19/48 | 57 | 740 |  |
| 99 | leave savings profile | 45 | -13327 | 14/22 | 73 | 718 |  |
| 100 | restore home loans rates | 6137 | +6028 | 135/219 | 85 | 602 | 1 errors; boot js-start 1067154, layout-mounted 1067619, hydrated 1069025, splash-hide 1069025, cache-read 1072152, core-ready 1072225, rows-prepared 1073142, search-index-idle 1073142, detail-filters-idle 1073142, leading-requested 1073142, last-pricing 1073142, leading-scoped 1074399, leading-page 1074399, pricing-ready 1075308, last-rows 1075308, rates-ready 1075576, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 15, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1627, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 120, sort-runs 1, sort-rows 1997, sort-yields 2, sort-ms 49 |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12354): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-26 03:12:53.979 E/australianrates( 5067): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 03:21:24.407 E/australianrates(12354): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 03:23:15.891 E/FrameTracker(12354): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	... 19 more
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at B3.h.doFrame(SourceFile:1)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.os.Looper.loop(Looper.java:294)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 03:23:42.862 E/unknown:MountItemDispatcher(12354): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-26 03:25:02.821 E/australianrates(15174): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-26 03:28:49.427 E/FrameTracker(15174): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 96 open a priced matching account
```
12-26 03:28:53.701 E/FrameTracker(15174): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 100 restore home loans rates
```
12-26 03:29:29.844 E/australianrates(18783): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 296, bank response unavailable 16
CDR values within rate type and published term: value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

