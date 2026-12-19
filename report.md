# App explorer: 1.0.587 (643)

**Real-use session FAIL vs 1.0.586: 3 broken, 13 friction, 53 slower**

- Broken: Screen never settled on "open Rates from Market"
- Broken: 15.9 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: 22.8 s loading capture window · loading samples at least 17.0 s apart on "open app"
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "clear query and restore results"
- Friction: No reaction for at least 6.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 6.8 s after "open savings features"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 6.9 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 6.9 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 9.1 s after "leave savings profile"
- Slower: Dropped frames 66% to 83% on "open app"
- Slower: Dropped frames 64% to 81% on "open Rates from Market"
- Slower: Dropped frames 54% to 80% on "open product"
- Slower: Dropped frames 51% to 78% on "scroll product"
- Slower: Dropped frames 51% to 71% on "scroll open fees and features"
- Slower: Dropped frames 49% to 82% on "scroll past attributes to history"
- Slower: Dropped frames 52% to 74% on "scroll rates 1"
- Slower: Dropped frames 58% to 75% on "restore rates list after scrolls"
- Slower: Dropped frames 60% to 85% on "switch to savings and see a priced account"
- Slower: Dropped frames 51% to 73% on "open savings published catalogue from rates"
- Slower: Dropped frames 50% to 84% on "switch to term deposits and see a priced offer"
- Slower: "switch to term deposits and see a priced offer" content 3.0 s to 4.7 s
- Slower: Dropped frames 52% to 78% on "open market from rates changes"
- Slower: Dropped frames 59% to 89% on "return to rates after changes"
- Slower: Dropped frames 66% to 83% on "open market"
- Slower: Dropped frames 52% to 77% on "return from bank behaviour"
- Slower: "return from bank behaviour" content 2.3 s to 4.8 s
- Slower: Dropped frames 51% to 79% on "open bank response fact sheet"
- Slower: Dropped frames 60% to 89% on "open rba"
- Slower: Dropped frames 46% to 80% on "scroll rba"
- Slower: Dropped frames 48% to 73% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 51% to 79% on "scroll market"
- Slower: Dropped frames 56% to 84% on "start category switch"
- Slower: Dropped frames 58% to 82% on "open term deposits"
- Slower: Dropped frames 58% to 80% on "verify term deposit rates"
- Slower: Dropped frames 52% to 74% on "restore home loans"
- Slower: Dropped frames 64% to 95% on "start search from rates"
- Slower: Dropped frames 54% to 81% on "open savings search"
- Slower: Dropped frames 67% to 85% on "inspect savings quote"
- Slower: Dropped frames 57% to 80% on "return from savings quote"
- Slower: "verify Macquarie result" content 2.1 s to 3.9 s
- Slower: "clear query and restore results" content 2.9 s to 9.8 s
- Slower: "clear query and restore results" reaction from 2.9 s to at least 4.7 s
- Slower: Dropped frames 62% to 81% on "start filter rollback"
- Slower: Dropped frames 41% to 69% on "open unsaved rate"
- Slower: Dropped frames 55% to 79% on "restart with a saved rate"
- Slower: Dropped frames 58% to 76% on "verify saved rate after restart"
- Slower: "verify saved rate after restart" content 3.0 s to 7.1 s
- Slower: Dropped frames 58% to 85% on "leave removed product"
- Slower: Dropped frames 57% to 81% on "follow browse rates recovery"
- Slower: Dropped frames 57% to 82% on "start compare from rates"
- Slower: Dropped frames 59% to 80% on "return from two-rate comparison"
- Slower: Dropped frames 42% to 80% on "open savings profile"
- Slower: "open savings features" content 2.4 s to 11.7 s
- Slower: "open savings features" reaction from 2.4 s to at least 6.8 s
- Slower: "choose ongoing savings" content 2.6 s to 8.6 s
- Slower: Dropped frames 51% to 79% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 0.0 s to 2.4 s
- Slower: Dropped frames 55% to 84% on "reset empty savings view"
- Slower: Dropped frames 38% to 67% on "restore audit profile"
- Slower: Dropped frames 46% to 65% on "clear audit requirements"
- Slower: Dropped frames 44% to 67% on "leave savings profile"
- Slower: Dropped frames 56% to 82% on "restore home loans rates"

**Initial Rates readiness:** 135.5 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 89.1 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 3 | steps with JS/native errors 6
Baseline 1.0.586

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 29378 | +11160 | 399/481 | 101 | 648 | 1 errors; start 3845ms |
| 2 | open Rates from Market | 63552 | +31344 | 1251/1544 | 101 | 657 | no settle; 1 UI dump failures |
| 3 | open product | 121 | +49 | 304/382 | 101 | 719 | boot js-start 91135, layout-mounted 91840, cache-read 92009, hydrated 92213, splash-hide 92213, manifest 93943, resolved 94063, core-fetched 108228, core-saved 111149, browse-ready 111335, market-core 111956, details-start 119829, rows-prepared 136410, search-index-idle 136410, detail-filters-idle 136410, leading-requested 136410, last-intent 136410, last-pricing 136744, leading-scoped 221860, leading-page 221860, pricing-ready 224043, last-rows 224043, rates-ready 226626, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 106, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 84855, filter-runs 2, filter-rows 37409, filter-yields 31, filter-ms 1631, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 789 |
| 4 | scroll product | 878 | +138 | 35/45 | 81 | 718 |  |
| 5 | scroll open fees and features | 838 | +116 | 32/45 | 85 | 758 |  |
| 6 | scroll open eligibility and constraints | 772 | +6 | 22/31 | 117 | 808 |  |
| 7 | scroll product sources | 738 | 0 | 22/31 | 89 | 834 |  |
| 8 | scroll past attributes to history | 806 | +48 | 31/38 | 117 | 782 |  |
| 9 | back to rates | 9538 | +9493 | 66/84 | 93 | 940 |  |
| 10 | scroll rates 1 | 727 | -21 | 20/27 | 81 | 670 |  |
| 11 | scroll rates 2 | 819 | -16 | 20/29 | 89 | 683 |  |
| 12 | scroll rates back | 714 | +19 |  |  | 753 |  |
| 13 | restore rates list after scrolls | 21 | +3 | 21/28 | 85 | 803 |  |
| 14 | open lenders | 75 | +38 | 19/21 | 200 | 820 |  |
| 15 | scroll lenders | 823 | +37 | 16/17 | 150 | 780 |  |
| 16 | back from lenders | 52 | +12 | 6/6 | 121 | 802 |  |
| 17 | switch to savings and see a priced account | 3349 | +3310 | 50/59 | 101 | 815 |  |
| 18 | open savings published catalogue from rates | 66 | +23 | 24/33 | 105 | 814 |  |
| 19 | back from savings catalogue | 53 | +13 | 16/24 | 101 | 830 |  |
| 20 | switch to term deposits and see a priced offer | 4827 | +1695 | 102/121 | 93 | 875 |  |
| 21 | open td published catalogue from rates | 56 | -5 | 27/35 | 125 | 856 |  |
| 22 | back from td catalogue | 62 | +23 | 21/26 | 129 | 890 |  |
| 23 | switch to home loans | 56 | +18 | 7/7 | 150 | 912 |  |
| 24 | open filters | 66 | +27 | 23/24 | 200 | 880 |  |
| 25 | close filters | 55 | +10 | 9/9 | 250 | 887 |  |
| 26 | open market from rates changes | 55 | +13 | 31/40 | 93 | 893 |  |
| 27 | return to rates after changes | 104 | +60 | 24/27 | 117 | 863 |  |
| 28 | open market | 66 | +23 | 24/29 | 97 | 860 |  |
| 29 | open bank behaviour | 67 | +23 | 21/30 | 150 | 867 |  |
| 30 | compare responses to cuts | 57 | +15 | 7/12 | 65 | 872 |  |
| 31 | return from bank behaviour | 2369 | +2327 | 20/26 | 97 | 884 |  |
| 32 | open bank response fact sheet | 2801 | +451 | 56/71 | 77 | 872 |  |
| 33 | verify and dismiss native bank response share | 22 | +9 | 11/14 | 150 | 867 |  |
| 34 | return from bank response fact sheet | 59 | +22 | 13/19 | 93 | 869 |  |
| 35 | open rba | 2815 | +10 | 55/62 | 73 | 882 |  |
| 36 | scroll rba | 795 | -19 | 37/46 | 89 | 875 |  |
| 37 | back from rba | 69 | +30 | 11/18 | 85 | 878 |  |
| 38 | collapse market movers before sharing | 73 | +36 | 9/11 | 53 | 874 |  |
| 39 | open customer benefit ranks | 56 | +9 | 9/12 | 65 | 877 |  |
| 40 | collapse customer benefit before sharing | 56 | +17 | 8/13 | 65 | 879 |  |
| 41 | verify and dismiss native Market changes share | 20 | +6 | 37/51 | 93 | 882 |  |
| 42 | scroll market | 897 | +158 | 31/39 | 85 | 880 |  |
| 43 | open saved | 55 | +18 | 24/34 | 93 | 883 |  |
| 44 | open saved bonus planner | 65 | +12 | 8/11 | 69 | 881 |  |
| 45 | inspect savings switch costs | 52 | +15 | 9/11 | 81 | 882 |  |
| 46 | collapse savings switch costs | 56 | +12 | 10/12 | 101 | 883 |  |
| 47 | return to rates | 58 | +21 | 18/22 | 133 | 899 |  |
| 48 | verify Income Plus rate history | 2834 | -33 | 23/29 | 350 | 558 | 1 errors |
| 49 | start category switch | 89 | +19 | 183/219 | 97 | 591 |  |
| 50 | open term deposits | 14041 | +7287 | 314/382 | 97 | 643 | boot js-start 726166, layout-mounted 726389, hydrated 726526, splash-hide 726526, cache-read 728917, core-ready 728969, manifest 732414, resolved 732448, rows-prepared 737563, search-index-idle 737563, detail-filters-idle 737563, leading-requested 737563, last-intent 737563, last-pricing 739012, leading-scoped 747929, leading-page 747929, pricing-ready 748934, last-rows 748934, rates-ready 750556, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8720, filter-runs 2, filter-rows 37409, filter-yields 7, filter-ms 1189, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 187 |
| 51 | verify term deposit rates | 814 | -12 | 33/41 | 93 | 641 |  |
| 52 | inspect term deposit quote | 59 | +16 | 23/31 | 85 | 653 |  |
| 53 | return from term deposit quote | 58 | +21 | 16/18 | 150 | 658 |  |
| 54 | restore home loans | 55 | +16 | 20/27 | 97 | 706 |  |
| 55 | start search from rates | 25 | +9 | 21/22 | 85 | 726 |  |
| 56 | open savings search | 7189 | +4172 | 129/160 | 101 | 581 |  |
| 57 | inspect savings quote | 105 | -139 | 23/27 | 81 | 573 |  |
| 58 | return from savings quote | 57 | -6652 | 16/20 | 77 | 573 |  |
| 59 | search Macquarie | 109 | +47 | 107/123 | 150 | 589 |  |
| 60 | verify Macquarie result | 22 | +7 | 42/51 | 89 | 550 | 1 errors |
| 61 | clear query and restore results | 6974 | +6930 | 53/69 | 105 | 586 |  |
| 62 | return from savings search | 4295 | +1328 | 87/110 | 93 | 650 |  |
| 63 | start filter rollback | 25 | +7 | 25/31 | 73 | 691 | 29 errors |
| 64 | open mortgage filter draft | 22481 | +238 | 21/25 | 250 | 704 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 12092 |  | 6/7 | 38 | 684 |  |
| 66 | select fixed in draft | 52 |  | 11/11 | 150 | 689 |  |
| 67 | discard unsaved filter draft | 49 |  | 7/8 | 133 | 699 |  |
| 68 | verify fixed was not applied | 65 |  | 23/25 | 200 | 704 |  |
| 69 | close verified filter draft | 59 |  | 9/9 | 300 | 708 |  |
| 70 | start save from rates | 21 | +6 |  |  | 683 |  |
| 71 | open unsaved rate | 129 | +87 | 18/26 | 97 | 693 |  |
| 72 | save a rate | 74 | +34 | 24/26 | 250 | 686 |  |
| 73 | keep alerts off | 55 | +21 | 4/4 | 150 | 686 |  |
| 74 | leave saved product | 47 | +11 | 13/19 | 89 | 700 |  |
| 75 | restart with a saved rate | 11873 | +3012 | 185/234 | 101 | 337 | 1 errors; start 1696ms |
| 76 | verify saved rate after restart | 4763 | +4725 | 25/33 | 150 | 328 |  |
| 77 | dismiss update before saved product | 19 | +6 |  |  | 321 |  |
| 78 | open product from saved rates | 64 | +27 | 16/25 | 105 | 674 |  |
| 79 | remove saved rate | 57 | +18 | 9/14 | 42 | 677 |  |
| 80 | leave removed product | 47 | +9 | 17/20 | 89 | 677 |  |
| 81 | follow browse rates recovery | 23494 | +12912 | 518/642 | 93 | 698 | no settle; 1 UI dump failures |
| 82 | start compare from rates | 20 | +7 | 23/28 | 97 | 730 | boot js-start 1018754, layout-mounted 1018951, hydrated 1019070, splash-hide 1019070, cache-read 1025699, core-ready 1025762, market-core 1026046, manifest 1027932, resolved 1028102, post-refresh-wait 1029689, rows-prepared 1092362, search-index-idle 1092362, detail-filters-idle 1092362, leading-requested 1092362, last-intent 1092362, last-pricing 1094173, leading-scoped 1119056, leading-page 1119056, pricing-ready 1121096, last-rows 1121096, rates-ready 1123087, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 78, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26041, filter-runs 2, filter-rows 37409, filter-yields 29, filter-ms 1322, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 472 |
| 83 | enter selection mode | 51 | +11 | 11/13 | 65 | 728 |  |
| 84 | select first comparison rate | 59 | +23 | 11/15 | 65 | 732 |  |
| 85 | select second comparison rate | 59 | +19 | 9/14 | 65 | 739 |  |
| 86 | open two-rate comparison | 96 | +55 | 30/35 | 150 | 756 |  |
| 87 | return from two-rate comparison | 61 | +24 | 20/25 | 93 | 763 |  |
| 88 | open savings profile | 25 | +12 | 16/20 | 89 | 695 |  |
| 89 | open savings features | 9136 | +9100 | 18/24 | 200 | 752 |  |
| 90 | require Card access | 60 | +20 | 13/16 | 150 | 782 |  |
| 91 | require PayID | 6842 | +264 | 12/14 | 97 | 890 |  |
| 92 | require Unlimited transactions | 9294 | +4834 | 12/15 | 89 | 680 |  |
| 93 | require Bill payment | 9285 | +2505 | 13/13 | 73 | 688 |  |
| 94 | save four savings features | 9198 | +2625 | 12/13 | 121 | 770 |  |
| 95 | open savings rate kinds | 51 | +18 | 16/18 | 250 | 755 |  |
| 96 | choose ongoing savings | 4695 | +4659 | 18/23 | 105 | 766 |  |
| 97 | reconcile saved savings matches | 23 | +7 | 59/75 | 81 | 798 |  |
| 98 | narrow saved accounts to an empty search | 6968 | +2472 | 66/78 | 113 | 780 | 1 errors |
| 99 | reset empty savings view | 54 | -4390 | 27/32 | 89 | 784 |  |
| 100 | open a priced matching account | 84 | +46 | 18/30 | 109 | 790 |  |
| 101 | restore audit profile | 19 | +6 | 14/21 | 97 | 787 |  |
| 102 | clear audit requirements | 50 | +13 | 32/49 | 77 | 789 |  |
| 103 | leave savings profile | 11379 | +2606 | 14/21 | 73 | 799 |  |
| 104 | restore home loans rates | 41 | -54 | 98/120 | 93 | 819 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12672): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 07:28:58.176 E/australianrates( 4960): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 07:39:33.965 E/australianrates(12672): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 07:41:44.600 E/FrameTracker(12672): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	... 19 more
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at B3.h.doFrame(SourceFile:1)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.os.Looper.loop(Looper.java:294)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 07:42:18.281 E/unknown:MountItemDispatcher(12672): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 07:44:27.148 E/australianrates(16074): Not starting debugger since process cannot load the jdwp agent.
```

### 98 narrow saved accounts to an empty search
```
12-19 07:49:14.696 E/FrameTracker(16074): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 9 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 61, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 340, bank response unavailable 3
CDR values within rate type and published term: value present 5019, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

