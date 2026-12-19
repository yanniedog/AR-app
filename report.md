# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.584: 1 broken, 11 friction, 57 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: 19.6 s loading capture window · loading samples at least 14.7 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Slower: "open Rates from Market" content 4.0 s to 6.4 s
- Slower: Dropped frames 57% to 73% on "open product"
- Slower: Dropped frames 33% to 51% on "scroll product"
- Slower: Dropped frames 37% to 54% on "scroll open fees and features"
- Slower: Dropped frames 26% to 60% on "scroll product sources"
- Slower: Dropped frames 35% to 64% on "scroll past attributes to history"
- Slower: Dropped frames 40% to 67% on "back to rates"
- Slower: Dropped frames 45% to 67% on "scroll rates 1"
- Slower: Dropped frames 42% to 66% on "scroll rates 2"
- Slower: Dropped frames 51% to 68% on "restore rates list after scrolls"
- Slower: Dropped frames 82% to 100% on "scroll lenders"
- Slower: Dropped frames 44% to 68% on "switch to savings and see a priced account"
- Slower: "open savings published catalogue from rates" content 2.9 s to 8.7 s
- Slower: Dropped frames 47% to 64% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 37% to 55% on "open market from rates changes"
- Slower: Dropped frames 46% to 70% on "open market"
- Slower: Dropped frames 42% to 64% on "open bank behaviour"
- Slower: Dropped frames 35% to 58% on "open bank response fact sheet"
- Slower: Dropped frames 42% to 82% on "open rba"
- Slower: Dropped frames 29% to 57% on "scroll rba"
- Slower: Dropped frames 29% to 55% on "back from rba"
- Slower: Dropped frames 26% to 49% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 34% to 57% on "scroll market"
- Slower: Dropped frames 44% to 63% on "open saved"
- Slower: Dropped frames 41% to 65% on "start category switch"
- Slower: Dropped frames 42% to 66% on "open term deposits"
- Slower: Dropped frames 44% to 69% on "restore home loans"
- Slower: Dropped frames 44% to 62% on "start search from rates"
- Slower: Dropped frames 43% to 64% on "open savings search"
- Slower: Dropped frames 54% to 71% on "inspect savings quote"
- Slower: Dropped frames 38% to 67% on "return from savings quote"
- Slower: Dropped frames 41% to 72% on "clear query and restore results"
- Slower: "clear query and restore results" content 2.5 s to 7.5 s
- Slower: Dropped frames 42% to 72% on "return from savings search"
- Slower: Dropped frames 74% to 92% on "save a rate"
- Slower: Dropped frames 46% to 68% on "leave saved product"
- Slower: Dropped frames 46% to 67% on "restart with a saved rate"
- Slower: Dropped frames 36% to 62% on "open product from saved rates"
- Slower: Dropped frames 54% to 71% on "leave removed product"
- Slower: Dropped frames 44% to 66% on "follow browse rates recovery"
- Slower: Dropped frames 61% to 80% on "return from two-rate comparison"
- Slower: Dropped frames 30% to 63% on "open savings profile"
- Slower: "open savings features" content 2.3 s to 11.2 s
- Slower: "open savings features" reaction from 2.3 s to at least 6.6 s
- Slower: "require Unlimited transactions" content 2.5 s to 9.5 s
- Slower: "require Unlimited transactions" reaction from 2.5 s to at least 4.4 s
- Slower: "require Bill payment" content 2.5 s to 9.9 s
- Slower: "require Bill payment" reaction from 2.5 s to at least 4.4 s
- Slower: "save four savings features" content 2.2 s to 10.0 s
- Slower: "save four savings features" reaction from 2.2 s to at least 4.4 s
- Slower: Dropped frames 78% to 95% on "open savings rate kinds"
- Slower: Dropped frames 38% to 64% on "reconcile saved savings matches"
- Slower: Dropped frames 34% to 71% on "open a priced matching account"
- Slower: "open a priced matching account" content 2.4 s to 6.8 s
- Slower: Dropped frames 30% to 52% on "restore audit profile"
- Slower: Dropped frames 25% to 48% on "clear audit requirements"
- Slower: Dropped frames 45% to 67% on "restore home loans rates"

**Initial Rates readiness:** 84.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 46.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 7
Baseline 1.0.584

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 26013 | +8607 | 381/598 | 77 | 650 | 1 errors; start 3698ms |
| 2 | open Rates from Market | 43645 | +18712 | 850/1354 | 73 | 682 |  |
| 3 | open product | 200 | +64 | 19/26 | 73 | 716 | boot js-start 82046, layout-mounted 82454, cache-read 82615, hydrated 82793, splash-hide 82793, manifest 83850, resolved 84143, core-fetched 98719, core-saved 101042, browse-ready 101287, market-core 101807, details-start 106971, rows-prepared 118448, search-index-idle 118448, detail-filters-idle 118448, leading-requested 118448, last-intent 118448, last-pricing 119060, leading-scoped 161646, leading-page 161650, pricing-ready 164945, last-rows 164945, rates-ready 166938, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 88, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 43747, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1400, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 357 |
| 4 | scroll product | 766 | +60 | 28/55 | 65 | 714 |  |
| 5 | scroll open fees and features | 717 | -31 | 14/26 | 61 | 756 |  |
| 6 | scroll open eligibility and constraints | 764 | -7478 | 48/75 | 73 | 781 |  |
| 7 | scroll product sources | 772 | +58 | 34/57 | 73 | 834 |  |
| 8 | scroll past attributes to history | 739 | -5 | 21/33 | 85 | 715 |  |
| 9 | back to rates | 42 | +10 | 58/87 | 77 | 805 |  |
| 10 | scroll rates 1 | 858 | +112 | 37/55 | 77 | 935 |  |
| 11 | scroll rates 2 | 792 | +38 | 25/38 | 81 | 647 |  |
| 12 | scroll rates back | 702 | +11 |  |  | 675 |  |
| 13 | restore rates list after scrolls | 13 | +1 | 25/37 | 69 | 780 |  |
| 14 | open lenders | 46 | +16 | 18/23 | 150 | 793 |  |
| 15 | scroll lenders | 820 | -17 | 22/22 | 121 | 804 |  |
| 16 | back from lenders | 35 | -2142 | 8/9 | 150 | 789 |  |
| 17 | switch to savings and see a priced account | 45 | +11 | 42/62 | 69 | 803 |  |
| 18 | open savings published catalogue from rates | 4487 | +4454 | 22/36 | 93 | 779 |  |
| 19 | back from savings catalogue | 44 | +9 | 22/32 | 89 | 783 |  |
| 20 | switch to term deposits and see a priced offer | 3407 | +3369 | 65/102 | 69 | 825 |  |
| 21 | open td published catalogue from rates | 37 | -11 | 24/38 | 89 | 806 |  |
| 22 | back from td catalogue | 34 | -2 | 21/32 | 89 | 840 |  |
| 23 | switch to home loans | 42 | +10 | 5/9 | 133 | 887 |  |
| 24 | open filters | 38 | +7 | 22/27 | 109 | 873 |  |
| 25 | close filters | 45 | +8 | 7/8 | 150 | 849 |  |
| 26 | open market from rates changes | 42 | +6 | 31/56 | 69 | 855 |  |
| 27 | return to rates after changes | 43 | +10 | 16/22 | 113 | 867 |  |
| 28 | open market | 43 | +9 | 23/33 | 81 | 872 |  |
| 29 | open bank behaviour | 43 | +8 | 23/36 | 89 | 881 |  |
| 30 | compare responses to cuts | 38 | -12 | 8/13 | 65 | 878 |  |
| 31 | return from bank behaviour | 38 | -13 | 19/31 | 81 | 876 |  |
| 32 | open bank response fact sheet | 37 | +6 | 30/52 | 69 | 880 |  |
| 33 | verify and dismiss native bank response share | 13 | +2 | 11/25 | 77 | 879 |  |
| 34 | return from bank response fact sheet | 40 | +8 | 12/23 | 77 | 875 |  |
| 35 | open rba | 2656 | +178 | 89/108 | 65 | 890 |  |
| 36 | scroll rba | 731 | +11 | 32/56 | 65 | 883 |  |
| 37 | back from rba | 43 | +10 | 11/20 | 69 | 886 |  |
| 38 | collapse market movers before sharing | 51 | +16 | 9/14 | 53 | 883 |  |
| 39 | open customer benefit ranks | 35 | +5 | 10/16 | 73 | 885 |  |
| 40 | collapse customer benefit before sharing | 37 | +6 | 5/13 | 73 | 883 |  |
| 41 | verify and dismiss native Market changes share | 13 | +1 | 28/57 | 77 | 886 |  |
| 42 | scroll market | 742 | +24 | 29/51 | 77 | 884 |  |
| 43 | open saved | 36 | +2 | 27/43 | 69 | 887 |  |
| 44 | open saved bonus planner | 41 | +8 | 9/14 | 65 | 885 |  |
| 45 | inspect savings switch costs | 41 | +6 | 8/13 | 48 | 887 |  |
| 46 | collapse savings switch costs | 42 | +13 | 7/13 | 65 | 887 |  |
| 47 | return to rates | 36 | +5 | 17/24 | 73 | 867 |  |
| 48 | verify Income Plus rate history | 2931 | +2869 | 21/33 | 200 | 619 | 1 errors |
| 49 | start category switch | 121 | +43 | 176/269 | 77 | 599 |  |
| 50 | open term deposits | 9312 | +3682 | 205/310 | 77 | 642 | boot js-start 606338, layout-mounted 606660, hydrated 606784, splash-hide 606784, cache-read 608795, core-ready 608815, manifest 612631, resolved 612661, rows-prepared 618093, search-index-idle 618093, detail-filters-idle 618093, leading-requested 618093, last-intent 618093, last-pricing 619370, leading-scoped 627790, leading-page 627790, pricing-ready 628566, last-rows 628566, rates-ready 629797, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8494, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 309, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 783 |
| 51 | verify term deposit rates | 734 | -5 | 18/29 | 73 | 649 |  |
| 52 | inspect term deposit quote | 42 | +8 | 16/32 | 73 | 661 |  |
| 53 | return from term deposit quote | 35 | -1 | 14/22 | 85 | 666 |  |
| 54 | restore home loans | 40 | +7 | 20/29 | 81 | 716 |  |
| 55 | start search from rates | 14 | 0 | 18/29 | 81 | 745 |  |
| 56 | open savings search | 3613 | +725 | 104/163 | 69 | 552 |  |
| 57 | inspect savings quote | 42 | +12 | 22/31 | 77 | 557 |  |
| 58 | return from savings quote | 36 | -2138 | 16/24 | 65 | 556 |  |
| 59 | search Macquarie | 61 | -42 | 70/96 | 125 | 651 |  |
| 60 | verify Macquarie result | 66 | +53 | 28/47 | 65 | 529 | 2 errors |
| 61 | clear query and restore results | 4448 | +4414 | 46/64 | 85 | 563 |  |
| 62 | return from savings search | 2980 | +195 | 69/96 | 73 | 638 |  |
| 63 | start filter rollback | 15 | 0 | 12/23 | 57 | 693 | 29 errors |
| 64 | open mortgage filter draft | 22329 | +22295 | 23/27 | 200 | 677 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 34 |  | 5/7 | 26 | 683 |  |
| 66 | select fixed in draft | 52 | +20 | 11/13 | 97 | 692 |  |
| 67 | discard unsaved filter draft | 34 | 0 | 7/9 | 121 | 699 |  |
| 68 | verify fixed was not applied | 37 | +5 | 18/26 | 117 | 711 |  |
| 69 | close verified filter draft | 34 | +6 | 8/10 | 105 | 683 |  |
| 70 | start save from rates | 14 | +2 |  |  | 691 |  |
| 71 | open unsaved rate | 38 | +5 | 16/30 | 77 | 707 |  |
| 72 | save a rate | 35 | 0 | 23/25 | 200 | 699 |  |
| 73 | keep alerts off | 35 | +7 | 4/4 | 150 | 699 |  |
| 74 | leave saved product | 34 | -9 | 15/22 | 113 | 715 |  |
| 75 | restart with a saved rate | 8940 | +3038 | 83/123 | 97 | 339 | 1 errors; start 3034ms |
| 76 | verify saved rate after restart | 41 | +9 | 30/53 | 81 | 338 |  |
| 77 | dismiss update before saved product | 12 | 0 |  |  | 324 |  |
| 78 | open product from saved rates | 37 | -2 | 16/26 | 77 | 687 |  |
| 79 | remove saved rate | 39 | +9 | 9/14 | 57 | 691 |  |
| 80 | leave removed product | 40 | +9 | 15/21 | 77 | 691 |  |
| 81 | follow browse rates recovery | 16127 | +6556 | 373/564 | 73 | 718 |  |
| 82 | start compare from rates | 15 | +1 | 15/24 | 48 | 739 | boot js-start 857709, layout-mounted 858400, hydrated 859165, splash-hide 859165, cache-read 862225, core-ready 862249, market-core 862426, manifest 863979, resolved 864023, post-refresh-wait 864624, rows-prepared 920293, search-index-idle 920293, detail-filters-idle 920293, leading-requested 920293, last-intent 920293, last-pricing 921388, leading-scoped 937422, leading-page 937422, pricing-ready 938794, last-rows 938794, rates-ready 940529, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 65, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 16528, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1204, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 386 |
| 83 | enter selection mode | 45 | +13 | 12/17 | 48 | 742 |  |
| 84 | select first comparison rate | 34 | -2 | 11/17 | 46 | 746 |  |
| 85 | select second comparison rate | 42 | +12 | 11/16 | 48 | 752 |  |
| 86 | open two-rate comparison | 39 | +3 | 18/31 | 105 | 764 |  |
| 87 | return from two-rate comparison | 41 | -2151 | 24/30 | 89 | 766 |  |
| 88 | open savings profile | 15 | +4 | 15/24 | 73 | 682 |  |
| 89 | open savings features | 8796 | +8768 | 22/25 | 150 | 748 |  |
| 90 | require Card access | 38 | -1 | 10/15 | 61 | 779 |  |
| 91 | require PayID | 6689 | +208 | 13/18 | 73 | 631 |  |
| 92 | require Unlimited transactions | 6559 | +6526 | 10/16 | 85 | 638 |  |
| 93 | require Bill payment | 6509 | +6478 | 12/15 | 69 | 713 |  |
| 94 | save four savings features | 6653 | +6623 | 8/13 | 89 | 759 |  |
| 95 | open savings rate kinds | 38 | +7 | 20/21 | 150 | 748 |  |
| 96 | choose ongoing savings | 37 | +1 | 15/19 | 109 | 752 |  |
| 97 | reconcile saved savings matches | 16 | +2 | 41/64 | 73 | 766 |  |
| 98 | narrow saved accounts to an empty search | 4591 | +4538 | 55/69 | 93 | 764 |  |
| 99 | reset empty savings view | 38 | +3 | 15/22 | 53 | 769 | 1 errors |
| 100 | open a priced matching account | 4432 | +4405 | 29/41 | 61 | 779 |  |
| 101 | restore audit profile | 14 | +1 | 13/25 | 57 | 780 |  |
| 102 | clear audit requirements | 38 | +10 | 29/61 | 69 | 775 |  |
| 103 | leave savings profile | 34 | +3 | 16/24 | 65 | 785 |  |
| 104 | restore home loans rates | 6662 | +146 | 183/273 | 77 | 375 | 1 errors |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12474): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8420 for commandId: blur
```

## Errors

### 1 open app
```
12-19 01:20:36.068 E/australianrates( 5428): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 01:29:21.523 E/australianrates(12474): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 01:31:14.376 E/FrameTracker(12474): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 01:31:16.414 E/FrameTracker(12474): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	... 19 more
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at B3.h.doFrame(SourceFile:1)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.os.Looper.loop(Looper.java:294)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 01:31:42.400 E/unknown:MountItemDispatcher(12474): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 01:33:32.875 E/australianrates(15761): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-19 01:37:37.477 E/FrameTracker(15761): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 restore home loans rates
```
12-19 01:38:23.125 E/australianrates(19503): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 10 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 343
CDR values within rate type and published term: value present 5183, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 343, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

