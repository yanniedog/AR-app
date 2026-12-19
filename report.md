# App explorer: 1.0.585 (641)

**Real-use session ATTENTION vs 1.0.585: 0 broken, 8 friction, 2 slower**

- Friction: 18.6 s loading capture window · loading samples at least 13.1 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "save four savings features"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: Layout moved 3 times after content showed on "restore home loans rates"
- Slower: "return from savings quote" content 2.1 s to 6.6 s
- Slower: "start filter rollback" content 0.0 s to 2.1 s

**Initial Rates readiness:** 68.7 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 33.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 103 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 24109 | -2205 | 313/585 | 69 | 530 | 1 errors; start 3344ms |
| 2 | open Rates from Market | 31270 | +525 | 566/1017 | 69 | 553 | boot js-start 61784, layout-mounted 62300, cache-read 62367, hydrated 62540, splash-hide 62540, manifest 63833, resolved 63879, core-fetched 76476, core-saved 78740, browse-ready 78853, market-core 79100, details-start 87188, rows-prepared 97401, search-index-idle 97401, detail-filters-idle 97401, leading-requested 97401, last-intent 97401, last-pricing 97675, leading-scoped 128018, leading-page 128018, pricing-ready 129488, last-rows 129488, rates-ready 130522, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 73, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 30729, filter-runs 2, filter-rows 37409, filter-yields 19, filter-ms 708, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 198 |
| 3 | open product | 88 | -22 | 16/27 | 81 | 576 |  |
| 4 | scroll product | 765 | +46 | 25/60 | 53 | 578 |  |
| 5 | scroll open fees and features | 773 | +46 | 42/96 | 65 | 658 |  |
| 6 | scroll open eligibility and constraints | 715 | -22 | 26/60 | 61 | 670 |  |
| 7 | scroll product sources | 2982 | -2788 | 30/50 | 65 | 892 |  |
| 8 | scroll past attributes to history | 746 | -24 | 25/58 | 73 | 873 |  |
| 9 | back to rates | 40 | -3 | 39/73 | 65 | 648 |  |
| 10 | scroll rates 1 | 780 | +8 | 35/59 | 77 | 662 |  |
| 11 | scroll rates 2 | 786 | +37 | 28/56 | 65 | 741 |  |
| 12 | scroll rates back | 693 | -3 |  |  | 792 |  |
| 13 | restore rates list after scrolls | 13 | -2 | 21/42 | 53 | 816 |  |
| 14 | open lenders | 37 | -7 | 18/28 | 133 | 806 |  |
| 15 | scroll lenders | 825 | +44 | 25/27 | 105 | 803 |  |
| 16 | back from lenders | 35 | -3 | 6/9 | 129 | 805 |  |
| 17 | switch to savings and see a priced account | 36 | -7 | 21/45 | 61 | 808 |  |
| 18 | open savings published catalogue from rates | 31 | -10 | 22/38 | 85 | 814 |  |
| 19 | back from savings catalogue | 45 | +5 | 16/34 | 81 | 836 |  |
| 20 | switch to term deposits and see a priced offer | 2898 | +2855 | 40/79 | 81 | 879 |  |
| 21 | open td published catalogue from rates | 35 | -6 | 22/40 | 73 | 860 |  |
| 22 | back from td catalogue | 35 | -6 | 19/33 | 81 | 898 |  |
| 23 | switch to home loans | 52 | +7 | 7/13 | 81 | 943 |  |
| 24 | open filters | 34 | -8 | 22/27 | 105 | 928 |  |
| 25 | close filters | 32 | -64 | 7/8 | 129 | 925 |  |
| 26 | open market from rates changes | 34 | -12 | 29/66 | 57 | 932 |  |
| 27 | return to rates after changes | 33 | -10 | 16/23 | 73 | 934 |  |
| 28 | open market | 33 | -14 | 17/34 | 81 | 935 |  |
| 29 | open bank behaviour | 35 | -7 | 19/39 | 81 | 951 |  |
| 30 | compare responses to cuts | 40 | 0 | 6/15 | 38 | 947 |  |
| 31 | return from bank behaviour | 36 | -10 | 17/34 | 69 | 946 |  |
| 32 | open bank response fact sheet | 38 | -3 | 22/54 | 57 | 950 |  |
| 33 | verify and dismiss native bank response share | 13 | -1 | 8/16 | 200 | 948 |  |
| 34 | return from bank response fact sheet | 33 | -9 | 12/25 | 65 | 950 |  |
| 35 | open rba | 2382 | -339 | 46/80 | 57 | 969 |  |
| 36 | scroll rba | 782 | +65 | 25/62 | 57 | 961 |  |
| 37 | back from rba | 35 | -12 | 9/23 | 48 | 963 |  |
| 38 | collapse market movers before sharing | 32 | -22 | 7/14 | 48 | 960 |  |
| 39 | open customer benefit ranks | 40 | +2 | 8/14 | 73 | 962 |  |
| 40 | collapse customer benefit before sharing | 35 | -4 | 7/14 | 44 | 961 |  |
| 41 | verify and dismiss native Market changes share | 12 | -1 | 24/64 | 61 | 964 |  |
| 42 | scroll market | 696 | -73 | 22/53 | 61 | 962 |  |
| 43 | open saved | 41 | -1 | 16/31 | 53 | 965 |  |
| 44 | open saved bonus planner | 39 | -5 | 8/14 | 46 | 965 |  |
| 45 | inspect savings switch costs | 34 | -17 | 8/13 | 53 | 965 |  |
| 46 | collapse savings switch costs | 31 | -14 | 7/15 | 42 | 965 |  |
| 47 | return to rates | 38 | -7 | 16/22 | 85 | 971 |  |
| 48 | verify Income Plus rate history | 74 | +29 | 23/38 | 150 | 450 | 1 errors |
| 49 | start category switch | 48 | -10 | 120/235 | 69 | 474 |  |
| 50 | open term deposits | 6091 | +183 | 116/227 | 61 | 529 | boot js-start 565005, layout-mounted 565577, hydrated 566512, splash-hide 566512, cache-read 567812, core-ready 567830, manifest 572515, resolved 572529, rows-prepared 574259, search-index-idle 574259, detail-filters-idle 574259, leading-requested 574259, last-intent 574259, last-pricing 575276, leading-scoped 580361, leading-page 580361, pricing-ready 581115, last-rows 581115, rates-ready 581487, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4753, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 235, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 79 |
| 51 | verify term deposit rates | 746 | -37 | 30/54 | 69 | 530 |  |
| 52 | inspect term deposit quote | 34 | -4 | 18/34 | 65 | 541 |  |
| 53 | return from term deposit quote | 38 | 0 | 13/24 | 65 | 547 |  |
| 54 | restore home loans | 40 | -1 | 15/29 | 65 | 593 |  |
| 55 | start search from rates | 24 | +7 | 12/22 | 61 | 616 |  |
| 56 | open savings search | 38 | -3751 | 40/85 | 65 | 687 |  |
| 57 | inspect savings quote | 30 | -13 | 12/26 | 73 | 537 |  |
| 58 | return from savings quote | 4338 | -2421 | 12/26 | 57 | 546 |  |
| 59 | search Macquarie | 277 | +188 | 40/53 | 125 | 547 |  |
| 60 | verify Macquarie result | 12 | -4 | 9/15 | 16 | 539 | 1 errors |
| 61 | clear query and restore results | 38 | -14 | 18/27 | 65 | 551 |  |
| 62 | return from savings search | 2696 | -128 | 43/86 | 65 | 603 |  |
| 63 | start filter rollback | 16 | -2 | 13/22 | 57 | 717 | 29 errors |
| 64 | open mortgage filter draft | 44 | -22301 | 20/27 | 150 | 746 |  |
| 65 | select fixed in draft | 32 |  | 10/12 | 105 | 728 |  |
| 66 | discard unsaved filter draft | 37 |  | 7/8 | 133 | 736 |  |
| 67 | verify fixed was not applied | 32 |  | 19/26 | 150 | 749 |  |
| 68 | close verified filter draft | 32 |  | 6/9 | 69 | 743 |  |
| 69 | start save from rates | 13 | -22226 | 0/1 | 13 | 739 |  |
| 70 | open unsaved rate | 33 |  | 14/31 | 69 | 754 |  |
| 71 | save a rate | 36 |  | 24/28 | 150 | 746 |  |
| 72 | keep alerts off | 35 |  | 6/6 | 129 | 746 |  |
| 73 | leave saved product | 38 |  | 11/25 | 61 | 752 |  |
| 74 | restart with a saved rate | 3342 |  | 63/127 | 85 | 333 | 1 errors; start 2956ms |
| 75 | verify saved rate after restart | 34 |  | 18/37 | 150 | 341 |  |
| 76 | dismiss update before saved product | 12 |  |  |  | 318 |  |
| 77 | open product from saved rates | 29 |  | 14/27 | 65 | 685 |  |
| 78 | remove saved rate | 38 |  | 7/13 | 48 | 689 |  |
| 79 | leave removed product | 37 |  | 13/24 | 65 | 690 |  |
| 80 | follow browse rates recovery | 9934 |  | 209/414 | 65 | 722 | boot js-start 759851, layout-mounted 760352, hydrated 761660, splash-hide 761660, cache-read 763535, core-ready 763613, market-core 763756, manifest 764989, resolved 765076, post-refresh-wait 765942, rows-prepared 820079, search-index-idle 820079, detail-filters-idle 820079, leading-requested 820079, last-intent 820079, last-pricing 820985, leading-scoped 830935, leading-page 830935, pricing-ready 831824, last-rows 831824, rates-ready 832750, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 50, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10263, filter-runs 2, filter-rows 37409, filter-yields 18, filter-ms 618, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 192 |
| 81 | start compare from rates | 13 | -22335 | 13/29 | 53 | 738 |  |
| 82 | enter selection mode | 32 |  | 8/19 | 44 | 743 |  |
| 83 | select first comparison rate | 55 |  | 9/19 | 44 | 748 |  |
| 84 | select second comparison rate | 33 |  | 11/19 | 61 | 662 |  |
| 85 | open two-rate comparison | 162 |  | 64/116 | 77 | 771 |  |
| 86 | return from two-rate comparison | 4535 |  | 40/81 | 69 | 851 |  |
| 87 | open savings profile | 13 | -1 | 9/26 | 53 | 839 |  |
| 88 | open savings features | 36 | +3 | 20/26 | 150 | 634 |  |
| 89 | require Card access | 33 | 0 | 10/14 | 65 | 621 |  |
| 90 | require PayID | 35 | -4550 | 12/15 | 73 | 606 |  |
| 91 | require Unlimited transactions | 8726 | +2044 | 12/16 | 85 | 616 |  |
| 92 | require Bill payment | 6467 | -161 | 10/15 | 57 | 681 |  |
| 93 | save four savings features | 8717 | +2150 | 11/18 | 101 | 768 |  |
| 94 | open savings rate kinds | 45 | +10 | 23/27 | 129 | 747 |  |
| 95 | choose ongoing savings | 29 | -9 | 20/24 | 97 | 752 |  |
| 96 | reconcile saved savings matches | 13 | -1 | 24/56 | 65 | 759 |  |
| 97 | narrow saved accounts to an empty search | 4451 | +2109 | 56/72 | 93 | 772 |  |
| 98 | reset empty savings view | 41 | -5 | 12/21 | 32 | 767 | 1 errors |
| 99 | open a priced matching account | 40 | -1 | 20/34 | 61 | 779 |  |
| 100 | restore audit profile | 13 | 0 | 11/26 | 61 | 774 |  |
| 101 | clear audit requirements | 28 | -9 | 21/65 | 69 | 774 |  |
| 102 | leave savings profile | 32 | -6567 | 12/25 | 61 | 791 |  |
| 103 | restore home loans rates | 10777 | +10760 | 191/361 | 69 | 594 | 1 errors; boot js-start 1023859, layout-mounted 1024237, hydrated 1025413, splash-hide 1025413, cache-read 1027925, core-ready 1027996, rows-prepared 1028825, search-index-idle 1028825, detail-filters-idle 1028825, leading-requested 1028825, last-pricing 1028825, leading-scoped 1032348, leading-page 1032348, manifest 1032757, resolved 1032800, pricing-ready 1033013, last-rows 1033013, rates-ready 1036645, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 54, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4582, filter-runs 2, filter-rows 25322, filter-yields 10, filter-cancels 1, filter-ms 1848, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 22 |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12341): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 06:10:41.376 E/australianrates( 4947): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 06:19:05.240 E/australianrates(12341): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 06:20:51.775 E/FrameTracker(12341): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	... 19 more
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at B3.h.doFrame(SourceFile:1)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.os.Looper.loop(Looper.java:294)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 06:21:11.126 E/unknown:MountItemDispatcher(12341): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 06:22:20.623 E/australianrates(15173): Not starting debugger since process cannot load the jdwp agent.
```

### 98 reset empty savings view
```
12-19 06:26:05.237 E/FrameTracker(15173): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-19 06:26:44.363 E/australianrates(18776): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 9 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 58, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 336, bank response unavailable 6
CDR values within rate type and published term: value present 5012, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 318, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

