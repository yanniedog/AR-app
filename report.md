# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.585: 4 broken, 11 friction, 30 slower**

- Broken: Screen never settled on "open Rates from Market"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.8 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: 21.7 s loading capture window · loading samples at least 15.1 s apart on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.8 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 9.2 s after "leave savings profile"
- Slower: Dropped frames 52% to 77% on "scroll open fees and features"
- Slower: Dropped frames 60% to 76% on "scroll open eligibility and constraints"
- Slower: Dropped frames 57% to 76% on "scroll past attributes to history"
- Slower: "back to rates" content 2.1 s to 6.6 s
- Slower: Dropped frames 59% to 75% on "scroll rates 2"
- Slower: Dropped frames 68% to 83% on "restore rates list after scrolls"
- Slower: "restore rates list after scrolls" content 0.0 s to 3.3 s
- Slower: Dropped frames 63% to 82% on "switch to savings and see a priced account"
- Slower: Dropped frames 65% to 86% on "back from savings catalogue"
- Slower: Dropped frames 60% to 81% on "switch to term deposits and see a priced offer"
- Slower: "switch to term deposits and see a priced offer" content 3.0 s to 4.8 s
- Slower: Dropped frames 54% to 76% on "open market from rates changes"
- Slower: "return from bank behaviour" content 2.3 s to 4.7 s
- Slower: Dropped frames 45% to 70% on "verify and dismiss native bank response share"
- Slower: Dropped frames 63% to 81% on "start category switch"
- Slower: Dropped frames 69% to 88% on "verify term deposit rates"
- Slower: Dropped frames 63% to 81% on "restore home loans"
- Slower: Dropped frames 64% to 80% on "start search from rates"
- Slower: Dropped frames 62% to 79% on "start filter rollback"
- Slower: "open mortgage filter draft again" content 0.0 s to 8.9 s
- Slower: Dropped frames 58% to 76% on "verify saved rate after restart"
- Slower: "verify saved rate after restart" content 2.9 s to 6.6 s
- Slower: Dropped frames 63% to 80% on "follow browse rates recovery"
- Slower: Dropped frames 73% to 88% on "return from two-rate comparison"
- Slower: Dropped frames 54% to 76% on "open savings profile"
- Slower: "choose ongoing savings" content 2.7 s to 8.4 s
- Slower: Dropped frames 42% to 65% on "restore audit profile"
- Slower: Dropped frames 46% to 69% on "clear audit requirements"
- Slower: "leave savings profile" content 2.3 s to 13.6 s
- Slower: "leave savings profile" reaction from 2.3 s to at least 9.2 s

**Initial Rates readiness:** 126.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 84.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 4 | steps with JS/native errors 8
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 26423 | +2489 | 398/514 | 93 | 642 | 1 errors; start 3878ms |
| 2 | open Rates from Market | 64467 | +26823 | 1307/1661 | 97 | 651 | no settle; 1 UI dump failures |
| 3 | open product | 70 | +27 | 165/217 | 89 | 715 | boot js-start 86163, layout-mounted 86560, cache-read 86639, hydrated 86947, splash-hide 86947, manifest 88479, resolved 88598, core-fetched 104099, core-saved 105942, browse-ready 106059, market-core 106306, details-start 112755, rows-prepared 125942, search-index-idle 125942, detail-filters-idle 125942, leading-requested 125942, last-intent 125942, last-pricing 127044, leading-scoped 206574, leading-page 206574, pricing-ready 209867, last-rows 209867, rates-ready 212334, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 99, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 80148, filter-runs 2, filter-rows 37409, filter-yields 31, filter-ms 1840, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 350 |
| 4 | scroll product | 815 | -41 | 16/19 | 85 | 712 |  |
| 5 | scroll open fees and features | 770 | +30 | 36/47 | 77 | 752 |  |
| 6 | scroll open eligibility and constraints | 794 | +2 | 39/51 | 85 | 812 |  |
| 7 | scroll product sources | 815 | +66 | 31/45 | 85 | 809 |  |
| 8 | scroll past attributes to history | 5755 | +4897 | 31/41 | 77 | 873 |  |
| 9 | back to rates | 2608 | -6498 | 62/77 | 101 | 639 |  |
| 10 | scroll rates 1 | 850 | +78 | 34/47 | 77 | 652 |  |
| 11 | scroll rates 2 | 773 | +76 | 24/32 | 101 | 696 |  |
| 12 | scroll rates back | 707 | +17 |  |  | 809 |  |
| 13 | restore rates list after scrolls | 25 | +10 | 20/24 | 65 | 786 |  |
| 14 | open lenders | 51 | +14 | 20/22 | 200 | 812 |  |
| 15 | scroll lenders | 944 | +70 | 19/21 | 150 | 768 |  |
| 16 | back from lenders | 54 | +16 | 6/8 | 250 | 795 |  |
| 17 | switch to savings and see a priced account | 2979 | +2925 | 41/50 | 97 | 806 |  |
| 18 | open savings published catalogue from rates | 53 | +9 | 19/30 | 113 | 762 |  |
| 19 | back from savings catalogue | 55 | +14 | 24/28 | 113 | 769 |  |
| 20 | switch to term deposits and see a priced offer | 59 | -3081 | 75/93 | 89 | 806 |  |
| 21 | open td published catalogue from rates | 54 | +17 | 26/34 | 109 | 793 |  |
| 22 | back from td catalogue | 57 | +23 | 21/25 | 133 | 829 |  |
| 23 | switch to home loans | 55 | +15 | 6/8 | 150 | 881 |  |
| 24 | open filters | 78 | +34 | 24/27 | 300 | 890 |  |
| 25 | close filters | 50 | +11 | 7/9 | 150 | 859 |  |
| 26 | open market from rates changes | 56 | +19 | 34/45 | 109 | 833 |  |
| 27 | return to rates after changes | 61 | +15 | 19/27 | 113 | 845 |  |
| 28 | open market | 74 | +25 | 26/30 | 121 | 850 |  |
| 29 | open bank behaviour | 69 | +31 | 23/33 | 129 | 856 |  |
| 30 | compare responses to cuts | 77 | +38 | 9/13 | 65 | 862 |  |
| 31 | return from bank behaviour | 2329 | +2293 | 15/26 | 113 | 872 |  |
| 32 | open bank response fact sheet | 72 | -2334 | 45/60 | 81 | 863 |  |
| 33 | verify and dismiss native bank response share | 18 | +5 | 14/20 | 200 | 857 |  |
| 34 | return from bank response fact sheet | 56 | +16 | 13/20 | 97 | 859 |  |
| 35 | open rba | 2974 | +239 | 61/70 | 73 | 873 |  |
| 36 | scroll rba | 809 | +58 | 29/49 | 81 | 866 |  |
| 37 | back from rba | 54 | +17 | 12/18 | 81 | 869 |  |
| 38 | collapse market movers before sharing | 52 | +15 | 9/13 | 65 | 866 |  |
| 39 | open customer benefit ranks | 49 | +17 | 9/14 | 77 | 868 |  |
| 40 | collapse customer benefit before sharing | 53 | +16 | 9/13 | 65 | 866 |  |
| 41 | verify and dismiss native Market changes share | 19 | +7 | 23/35 | 133 | 870 |  |
| 42 | scroll market | 767 | -16 | 37/49 | 81 | 871 |  |
| 43 | open saved | 54 | +21 | 20/31 | 89 | 874 |  |
| 44 | open saved bonus planner | 59 | +15 | 9/13 | 73 | 873 |  |
| 45 | inspect savings switch costs | 74 | +27 | 9/10 | 105 | 874 |  |
| 46 | collapse savings switch costs | 58 | +26 | 9/14 | 65 | 874 |  |
| 47 | return to rates | 49 | +17 | 18/22 | 113 | 891 |  |
| 48 | verify Income Plus rate history | 2847 | +2721 | 21/26 | 250 | 563 | 1 errors |
| 49 | start category switch | 78 | +45 | 168/208 | 101 | 590 |  |
| 50 | open term deposits | 6829 | -3087 | 145/179 | 101 | 635 | boot js-start 693355, layout-mounted 693583, hydrated 693707, splash-hide 693707, cache-read 696045, core-ready 696121, manifest 699712, resolved 699834, rows-prepared 705421, search-index-idle 705421, detail-filters-idle 705421, leading-requested 705421, last-intent 705421, last-pricing 706731, leading-scoped 716926, leading-page 716926, pricing-ready 719004, last-rows 719004, rates-ready 725071, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6333, filter-yields 5, pricing-scope-ms 11514, filter-ms 1857, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 2811 |
| 51 | verify term deposit rates | 774 | -63 | 21/24 | 105 | 633 |  |
| 52 | inspect term deposit quote | 62 | +25 | 19/27 | 81 | 644 |  |
| 53 | return from term deposit quote | 50 | +13 | 14/19 | 93 | 649 |  |
| 54 | restore home loans | 23066 | +23025 | 469/578 | 93 | 695 | no settle; 1 UI dump failures; 1 errors |
| 55 | start search from rates | 21 | +5 | 20/25 | 93 | 557 |  |
| 56 | open savings search | 4014 | +537 | 103/131 | 93 | 575 |  |
| 57 | inspect savings quote | 58 | +26 | 22/28 | 97 | 575 |  |
| 58 | return from savings quote | 59 | +28 | 17/21 | 81 | 717 |  |
| 59 | search Macquarie | 14048 | +13945 | 86/104 | 121 | 551 | 1 errors |
| 60 | verify Macquarie result | 18 | +4 | 11/16 | 16 | 537 |  |
| 61 | clear query and restore results | 63 | -4501 | 23/34 | 105 | 558 |  |
| 62 | return from savings search | 3447 | +125 | 97/120 | 101 | 630 |  |
| 63 | start filter rollback | 21 | +8 | 22/28 | 73 | 717 | 29 errors |
| 64 | open mortgage filter draft | 22471 | +173 | 19/23 | 250 | 719 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 9047 | +9008 | 4/5 | 101 | 724 |  |
| 66 | select fixed in draft | 73 | +27 | 10/12 | 105 | 694 |  |
| 67 | discard unsaved filter draft | 62 | +28 | 6/9 | 200 | 698 |  |
| 68 | verify fixed was not applied | 53 | +16 | 22/25 | 150 | 704 |  |
| 69 | close verified filter draft | 58 | +17 | 8/10 | 133 | 710 |  |
| 70 | start save from rates | 20 | 0 |  |  | 689 |  |
| 71 | open unsaved rate | 83 | +40 | 15/26 | 81 | 697 |  |
| 72 | save a rate | 60 | +20 | 25/29 | 250 | 689 |  |
| 73 | keep alerts off | 47 | +13 | 4/4 | 150 | 689 |  |
| 74 | leave saved product | 51 | +16 | 13/18 | 113 | 704 |  |
| 75 | restart with a saved rate | 12713 | +3269 | 170/222 | 101 | 328 | 1 errors; start 3032ms |
| 76 | verify saved rate after restart | 2330 | +2290 | 35/46 | 93 | 335 |  |
| 77 | dismiss update before saved product | 19 | +7 |  |  | 325 |  |
| 78 | open product from saved rates | 50 | +15 | 18/26 | 85 | 690 |  |
| 79 | remove saved rate | 55 | +21 | 9/14 | 61 | 692 |  |
| 80 | leave removed product | 51 | +13 | 15/21 | 97 | 692 |  |
| 81 | follow browse rates recovery | 23434 | +7878 | 499/626 | 93 | 714 | no settle; 1 UI dump failures; 1 errors |
| 82 | start compare from rates | 21 | +5 | 22/32 | 73 | 744 | boot js-start 1001445, layout-mounted 1002133, hydrated 1002395, splash-hide 1002395, cache-read 1008553, core-ready 1008659, market-core 1008804, manifest 1010785, resolved 1011167, post-refresh-wait 1012221, rows-prepared 1074503, search-index-idle 1074503, detail-filters-idle 1074503, leading-requested 1074503, last-intent 1074503, last-pricing 1075468, leading-scoped 1097878, leading-page 1097878, pricing-ready 1099921, last-rows 1099921, rates-ready 1101717, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 77, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 23882, filter-runs 2, filter-rows 37409, filter-yields 27, filter-ms 1148, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 495 |
| 83 | enter selection mode | 54 | +19 | 12/14 | 61 | 743 |  |
| 84 | select first comparison rate | 52 | +15 | 10/14 | 69 | 748 |  |
| 85 | select second comparison rate | 58 | +22 | 12/15 | 89 | 753 |  |
| 86 | open two-rate comparison | 58 | +18 | 21/28 | 150 | 766 |  |
| 87 | return from two-rate comparison | 54 | +20 | 23/26 | 105 | 768 |  |
| 88 | open savings profile | 26 | +13 | 16/21 | 77 | 753 |  |
| 89 | open savings features | 2338 | -6486 | 20/21 | 150 | 750 |  |
| 90 | require Card access | 60 | +22 | 13/15 | 105 | 779 |  |
| 91 | require PayID | 6836 | +189 | 11/14 | 81 | 623 |  |
| 92 | require Unlimited transactions | 9028 | +2397 | 10/14 | 101 | 634 |  |
| 93 | require Bill payment | 9005 | +2434 | 13/15 | 85 | 732 |  |
| 94 | save four savings features | 9023 | +2409 | 11/13 | 125 | 765 |  |
| 95 | open savings rate kinds | 58 | +25 | 18/21 | 250 | 747 |  |
| 96 | choose ongoing savings | 4598 | +4566 | 17/21 | 105 | 754 |  |
| 97 | reconcile saved savings matches | 20 | -2291 | 49/68 | 89 | 761 |  |
| 98 | narrow saved accounts to an empty search | 6967 | +6928 | 69/76 | 113 | 762 | 1 errors |
| 99 | reset empty savings view | 76 | +13 | 20/28 | 77 | 768 |  |
| 100 | open a priced matching account | 48 | +16 | 24/33 | 77 | 777 |  |
| 101 | restore audit profile | 19 | +7 | 15/23 | 85 | 774 |  |
| 102 | clear audit requirements | 61 | +27 | 37/54 | 85 | 774 |  |
| 103 | leave savings profile | 11469 | +11432 | 14/23 | 65 | 770 |  |
| 104 | restore home loans rates | 21 | -13553 | 79/104 | 89 | 772 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12389): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7780 for commandId: blur
```

## Errors

### 1 open app
```
12-19 06:22:18.619 E/australianrates( 4975): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 06:32:26.557 E/australianrates(12389): Not starting debugger since process cannot load the jdwp agent.
```

### 54 restore home loans
```
12-19 06:33:51.064 E/IPCThreadState(12389): Binder transaction failure: 937143/29189/-3
```

### 59 search Macquarie
```
12-19 06:34:50.499 E/FrameTracker(12389): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	... 19 more
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at B3.h.doFrame(SourceFile:1)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.os.Looper.loop(Looper.java:294)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 06:35:29.704 E/unknown:MountItemDispatcher(12389): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 06:37:34.764 E/australianrates(16073): Not starting debugger since process cannot load the jdwp agent.
```

### 81 follow browse rates recovery
```
12-19 06:39:09.403 E/IPCThreadState(16073): Binder transaction failure: 1081145/29189/-22
```

### 98 narrow saved accounts to an empty search
```
12-19 06:42:12.878 E/FrameTracker(16073): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 6 / 84 | 6 / 593 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 340, bank response unavailable 3
CDR values within rate type and published term: value present 5166, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 333, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

