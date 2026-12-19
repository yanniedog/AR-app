# App explorer: 1.0.586 (642)

**Real-use session FAIL vs 1.0.585: 5 broken, 14 friction, 2 slower**

- Broken: Screen never settled on "open Rates from Market"
- Broken: Screen never settled on "restore home loans"
- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: 19.0 s loading capture window · loading samples at least 13.2 s apart on "open mortgage filter draft again"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: 18.8 s loading capture window · loading samples at least 13.3 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 13.1 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 9.1 s after "save a rate"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 8.8 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 11.1 s after "leave savings profile"
- Slower: "reconcile saved savings matches" content 0.0 s to 9.6 s
- Slower: "reconcile saved savings matches" reaction from 2.1 s to at least 4.4 s

**Initial Rates readiness:** 143.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 104.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 101 steps | crashes 0 | step failures 0 | settle timeouts 5 | steps with JS/native errors 7
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 25685 | -6750 | 379/508 | 85 | 682 | 1 errors; start 3879ms |
| 2 | open Rates from Market | 65174 | +1771 | 1316/1769 | 89 | 656 | no settle; 1 UI dump failures |
| 3 | open product | 85 | -74 | 599/795 | 89 | 718 | boot js-start 82284, layout-mounted 82680, cache-read 82780, hydrated 82914, splash-hide 82914, manifest 84112, resolved 84234, core-fetched 97078, core-saved 99570, browse-ready 99654, market-core 100278, details-start 107935, rows-prepared 119061, search-index-idle 119061, detail-filters-idle 119061, leading-requested 119061, last-intent 119061, last-pricing 120088, leading-scoped 219706, leading-page 219706, pricing-ready 223070, last-rows 223071, rates-ready 225935, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 113, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 101119, filter-runs 2, filter-rows 37409, filter-yields 32, filter-ms 1818, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 845 |
| 4 | scroll product | 803 | -5 | 33/53 | 69 | 717 |  |
| 5 | scroll open fees and features | 710 | +2 | 15/26 | 69 | 749 |  |
| 6 | scroll open eligibility and constraints | 3315 | -2408 | 49/76 | 73 | 814 |  |
| 7 | scroll product sources | 755 | -38 | 30/51 | 69 | 827 |  |
| 8 | scroll past attributes to history | 772 | -24 | 25/39 | 81 | 829 |  |
| 9 | back to rates | 76 | +25 | 17/23 | 73 | 883 |  |
| 10 | scroll rates 1 | 9625 | -640 | 193/255 | 81 | 846 |  |
| 11 | scroll rates 2 | 795 | +14 | 35/47 | 89 | 621 |  |
| 12 | scroll rates back | 705 | -18 |  |  | 623 |  |
| 13 | restore rates list after scrolls | 39 | +21 | 25/34 | 69 | 761 |  |
| 14 | open lenders | 9680 | -11461 | 37/41 | 200 | 800 |  |
| 15 | scroll lenders | 893 | +112 | 19/23 | 133 | 808 |  |
| 16 | back from lenders | 52 | +4 | 6/6 | 300 | 813 |  |
| 17 | switch to savings and see a priced account | 3233 | +3177 | 50/66 | 89 | 779 |  |
| 18 | open savings published catalogue from rates | 6934 | -2210 | 23/33 | 105 | 781 |  |
| 19 | back from savings catalogue | 41 | -2 | 17/26 | 109 | 793 |  |
| 20 | switch to term deposits and see a priced offer | 3872 | -199 | 95/114 | 77 | 822 |  |
| 21 | open td published catalogue from rates | 54 | +10 | 25/35 | 105 | 814 |  |
| 22 | back from td catalogue | 50 | +1 | 21/30 | 105 | 848 |  |
| 23 | switch to home loans | 2665 | +2614 | 8/9 | 150 | 904 |  |
| 24 | open filters | 3037 | +2991 | 21/23 | 200 | 893 |  |
| 25 | close filters | 48 | -9 | 9/10 | 250 | 874 |  |
| 26 | open market from rates changes | 47 | -7 | 38/45 | 101 | 879 |  |
| 27 | return to rates after changes | 43 | -8 | 20/26 | 133 | 891 |  |
| 28 | open market | 68 | +15 | 24/31 | 89 | 893 |  |
| 29 | open bank behaviour | 56 | +12 | 22/32 | 133 | 903 |  |
| 30 | compare responses to cuts | 50 | -5 | 9/14 | 61 | 899 |  |
| 31 | return from bank behaviour | 42 | -11 | 19/30 | 93 | 898 |  |
| 32 | open bank response fact sheet | 2775 | +2715 | 45/77 | 81 | 902 |  |
| 33 | verify and dismiss native bank response share | 21 | +4 | 14/17 | 150 | 908 |  |
| 34 | return from bank response fact sheet | 45 | -17 | 15/24 | 65 | 903 |  |
| 35 | open rba | 2872 | -2616 | 93/107 | 65 | 918 |  |
| 36 | scroll rba | 836 | +21 | 37/53 | 77 | 911 |  |
| 37 | back from rba | 46 | +4 | 11/19 | 77 | 914 |  |
| 38 | collapse market movers before sharing | 50 | +3 | 9/14 | 77 | 910 |  |
| 39 | open customer benefit ranks | 69 | +25 | 9/15 | 65 | 913 |  |
| 40 | collapse customer benefit before sharing | 45 | 0 | 10/14 | 65 | 911 |  |
| 41 | verify and dismiss native Market changes share | 16 | -1 | 35/56 | 101 | 917 |  |
| 42 | scroll market | 858 | +97 | 29/43 | 81 | 915 |  |
| 43 | open saved | 43 | +1 | 24/37 | 93 | 918 |  |
| 44 | open saved bonus planner | 91 | +44 | 7/13 | 53 | 916 |  |
| 45 | inspect savings switch costs | 45 | +3 | 9/11 | 77 | 917 |  |
| 46 | collapse savings switch costs | 45 | +2 | 9/13 | 65 | 918 |  |
| 47 | return to rates | 44 | -2 | 23/30 | 105 | 892 |  |
| 48 | verify Income Plus rate history | 55 | -2910 | 24/32 | 200 | 554 | 1 errors |
| 49 | start category switch | 85 | -18 | 202/277 | 85 | 568 |  |
| 50 | open term deposits | 8024 | -666 | 253/338 | 85 | 610 | boot js-start 704340, layout-mounted 704918, hydrated 705537, splash-hide 705537, cache-read 707445, core-ready 707472, manifest 712674, resolved 712715, rows-prepared 714334, search-index-idle 714334, detail-filters-idle 714334, leading-requested 714334, last-intent 714334, last-pricing 716229, pricing-ready 731541, last-rows 731541, rates-ready 738654, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6333, filter-yields 8, pricing-scope-ms 14800, filter-ms 3554, sort-runs 1, sort-rows 3186, sort-yields 6, sort-ms 2610 |
| 51 | verify term deposit rates | 827 | +89 | 35/44 | 73 | 618 |  |
| 52 | inspect term deposit quote | 46 | -10 | 20/26 | 89 | 630 |  |
| 53 | return from term deposit quote | 41 | -2 | 16/21 | 77 | 636 |  |
| 54 | restore home loans | 23741 | +320 | 546/738 | 81 | 650 | no settle; 1 UI dump failures; 1 errors |
| 55 | start search from rates | 17 | -2 | 129/175 | 93 | 545 |  |
| 56 | open savings search | 4469 | +135 | 118/165 | 81 | 559 |  |
| 57 | inspect savings quote | 46 | 0 | 22/31 | 65 | 565 |  |
| 58 | return from savings quote | 51 | +10 | 17/21 | 69 | 567 |  |
| 59 | search Macquarie | 122 | +55 | 139/176 | 109 | 590 |  |
| 60 | verify Macquarie result | 19 | -1 | 12/16 | 31 | 585 | 1 errors |
| 61 | clear query and restore results | 2747 | +2700 | 39/54 | 89 | 741 |  |
| 62 | return from savings search | 4166 | -11670 | 135/197 | 81 | 534 |  |
| 63 | start filter rollback | 17 | -2 | 20/28 | 69 | 547 | 29 errors |
| 64 | open mortgage filter draft | 22359 | -4 | 20/22 | 200 | 647 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 21244 | +344 | 6/6 | 32 | 665 | no settle |
| 66 | close leftover temporary filters | 5004 |  |  |  |  |  |
| 67 | start save from rates | 22 | -22329 | 11/13 | 150 | 682 |  |
| 68 | open unsaved rate | 67 |  | 18/25 | 85 | 651 |  |
| 69 | save a rate | 11433 |  | 22/25 | 200 | 648 |  |
| 70 | keep alerts off | 40 |  | 5/6 | 150 | 643 |  |
| 71 | leave saved product | 48 |  | 16/22 | 73 | 656 |  |
| 72 | restart with a saved rate | 12930 |  | 182/258 | 89 | 335 | 1 errors; start 2581ms |
| 73 | verify saved rate after restart | 4463 |  | 33/53 | 105 | 330 |  |
| 74 | dismiss update before saved product | 16 |  |  |  | 323 |  |
| 75 | open product from saved rates | 43 |  | 17/26 | 89 | 675 |  |
| 76 | remove saved rate | 42 |  | 9/15 | 57 | 678 |  |
| 77 | leave removed product | 40 |  | 15/20 | 85 | 678 |  |
| 78 | follow browse rates recovery | 23155 |  | 546/713 | 85 | 693 | no settle; 1 UI dump failures |
| 79 | start compare from rates | 17 | -22368 | 33/43 | 89 | 723 | boot js-start 1002856, layout-mounted 1003348, hydrated 1003485, splash-hide 1003485, cache-read 1010778, core-ready 1010897, market-core 1011110, manifest 1013145, resolved 1013173, post-refresh-wait 1014200, rows-prepared 1076249, search-index-idle 1076249, detail-filters-idle 1076249, leading-requested 1076249, last-intent 1076249, last-pricing 1077823, leading-scoped 1105204, leading-page 1105204, pricing-ready 1107289, last-rows 1107289, rates-ready 1109649, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 81, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 28190, filter-runs 2, filter-rows 37409, filter-yields 30, filter-ms 1616, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 563 |
| 80 | enter selection mode | 44 |  | 13/17 | 53 | 726 |  |
| 81 | select first comparison rate | 52 |  | 13/17 | 48 | 730 |  |
| 82 | select second comparison rate | 47 |  | 10/14 | 57 | 735 |  |
| 83 | open two-rate comparison | 43 |  | 23/32 | 125 | 754 |  |
| 84 | return from two-rate comparison | 41 |  | 20/26 | 85 | 759 |  |
| 85 | open savings profile | 25 | +8 | 17/25 | 73 | 769 |  |
| 86 | open savings features | 45 | -5 | 24/28 | 200 | 768 |  |
| 87 | require Card access | 49 | +4 | 14/17 | 105 | 703 |  |
| 88 | require PayID | 10928 | +1881 | 11/14 | 57 | 776 |  |
| 89 | require Unlimited transactions | 8820 | -4675 | 13/15 | 93 | 672 |  |
| 90 | require Bill payment | 8886 | -4518 | 12/13 | 89 | 662 |  |
| 91 | save four savings features | 8840 | -4714 | 12/15 | 133 | 684 |  |
| 92 | open savings rate kinds | 46 | -25 | 21/27 | 150 | 670 |  |
| 93 | choose ongoing savings | 39 | -10 | 21/26 | 97 | 675 |  |
| 94 | reconcile saved savings matches | 6930 | +6912 | 50/70 | 77 | 804 |  |
| 95 | narrow saved accounts to an empty search | 47 | -6935 | 79/87 | 150 | 778 |  |
| 96 | reset empty savings view | 49 | -2 | 28/37 | 69 | 769 |  |
| 97 | open a priced matching account | 44 | -6 | 23/33 | 73 | 779 | 1 errors |
| 98 | restore audit profile | 16 | -3 | 13/25 | 73 | 777 |  |
| 99 | clear audit requirements | 40 | -23 | 31/55 | 73 | 775 |  |
| 100 | leave savings profile | 13369 | +2337 | 13/24 | 73 | 783 |  |
| 101 | restore home loans rates | 60 | -11131 | 121/155 | 89 | 807 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12655): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6588 for commandId: blur
```

## Errors

### 1 open app
```
12-19 07:02:06.884 E/australianrates( 4919): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 07:12:29.709 E/australianrates(12655): Not starting debugger since process cannot load the jdwp agent.
```

### 54 restore home loans
```
12-19 07:13:54.790 E/IPCThreadState(12655): Binder transaction failure: 995608/29189/-22
```

### 60 verify Macquarie result
```
12-19 07:15:01.270 E/FrameTracker(12655): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	... 19 more
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at B3.h.doFrame(SourceFile:1)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.os.Looper.loop(Looper.java:294)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 07:15:30.956 E/unknown:MountItemDispatcher(12655): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-19 07:17:28.567 E/australianrates(16008): Not starting debugger since process cannot load the jdwp agent.
```

### 97 open a priced matching account
```
12-19 07:22:13.606 E/FrameTracker(16008): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 137 | 8 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: date only match 59, ambiguous identity 3
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 339, bank response unavailable 3
CDR values within rate type and published term: value present 5175, retail scope differs 9, retail scope unverified 15, source payment conflict 7, retail payment corroborated 24, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

