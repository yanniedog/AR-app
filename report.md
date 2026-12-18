# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.584: 3 broken, 11 friction, 8 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: 15.3 s loading capture window · loading samples at least 10.1 s apart on "open app"
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "inspect savings quote"
- Friction: No reaction for at least 20.2 s after "start save from rates"
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open bank behaviour" content 3.1 s to 6.1 s
- Slower: "start category switch" content 0.1 s to 4.5 s
- Slower: Dropped frames 61% to 82% on "start search from rates"
- Slower: "inspect savings quote" content 3.2 s to 9.9 s
- Slower: "start save from rates" content 0.0 s to 22.4 s
- Slower: "start save from rates" reaction from 2.1 s to at least 20.2 s
- Slower: "start compare from rates" content 0.0 s to 22.4 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.2 s

**Initial Rates readiness:** 81.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 45.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 83 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 5
Baseline 1.0.584

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 22781 | +5898 | 308/512 | 77 | 642 | 1 errors; start 3750ms |
| 2 | open Rates from Market | 43462 | +19396 | 824/1383 | 69 | 702 |  |
| 3 | open product | 85 | +39 | 15/24 | 101 | 728 | boot js-start 69354, layout-mounted 69826, cache-read 69967, hydrated 70291, splash-hide 70291, manifest 72152, resolved 72218, core-fetched 82903, core-saved 84744, browse-ready 84840, market-core 85248, details-start 90799, rows-prepared 103925, search-index-idle 103925, detail-filters-idle 103925, leading-requested 103925, last-intent 103925, last-pricing 104674, leading-scoped 146786, leading-page 146786, pricing-ready 149365, last-rows 149365, rates-ready 151184, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 86, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 43016, filter-runs 2, filter-rows 37409, filter-yields 24, filter-ms 1406, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 243 |
| 4 | scroll product | 777 | +38 | 26/53 | 48 | 725 |  |
| 5 | scroll open fees and features | 7856 | +7063 | 47/88 | 69 | 814 |  |
| 6 | scroll open eligibility and constraints | 3370 | +2396 | 36/66 | 85 | 762 |  |
| 7 | scroll product sources | 814 | -21 | 36/70 | 65 | 898 |  |
| 8 | scroll past attributes to history | 777 | -2590 | 30/56 | 81 | 923 |  |
| 9 | back to rates | 57 | -2417 | 39/73 | 69 | 952 |  |
| 10 | scroll rates 1 | 771 | -38 | 35/52 | 77 | 681 |  |
| 11 | scroll rates 2 | 770 | -39 | 21/35 | 77 | 743 |  |
| 12 | scroll rates back | 705 | -8 |  |  | 784 |  |
| 13 | restore rates list after scrolls | 19 | -1 | 24/38 | 73 | 802 |  |
| 14 | open lenders | 51 | -14 | 24/26 | 150 | 816 |  |
| 15 | scroll lenders | 853 | -2 | 22/24 | 109 | 786 |  |
| 16 | back from lenders | 51 | +5 | 7/10 | 133 | 836 |  |
| 17 | switch to savings and see a priced account | 49 | -3026 | 38/62 | 69 | 790 |  |
| 18 | open savings published catalogue from rates | 45 | -4 | 21/31 | 85 | 788 |  |
| 19 | back from savings catalogue | 41 | -14 | 19/30 | 101 | 804 |  |
| 20 | switch to term deposits and see a priced offer | 3332 | -290 | 58/84 | 77 | 848 |  |
| 21 | open td published catalogue from rates | 49 | -2 | 23/38 | 85 | 829 |  |
| 22 | back from td catalogue | 47 | -6 | 20/30 | 109 | 862 |  |
| 23 | switch to home loans | 51 | -13 | 6/12 | 117 | 919 |  |
| 24 | open filters | 48 | -3 | 21/25 | 150 | 898 |  |
| 25 | close filters | 100 | +50 | 7/8 | 117 | 870 |  |
| 26 | open market from rates changes | 53 | -27 | 36/60 | 65 | 875 |  |
| 27 | return to rates after changes | 49 | -14 | 19/23 | 109 | 889 |  |
| 28 | open market | 89 | -41 | 19/33 | 77 | 893 |  |
| 29 | open bank behaviour | 2382 | +2327 | 19/33 | 97 | 909 |  |
| 30 | compare responses to cuts | 44 | -10 | 8/13 | 48 | 899 |  |
| 31 | return from bank behaviour | 44 | -11 | 16/29 | 109 | 900 |  |
| 32 | open bank response fact sheet | 45 | -2430 | 32/54 | 65 | 904 |  |
| 33 | verify and dismiss native bank response share | 17 | -2 | 11/18 | 200 | 902 |  |
| 34 | return from bank response fact sheet | 58 | +9 | 14/22 | 73 | 904 |  |
| 35 | open rba | 2608 | -80 | 60/79 | 65 | 919 |  |
| 36 | scroll rba | 779 | -11 | 29/57 | 65 | 911 |  |
| 37 | back from rba | 50 | +1 | 10/19 | 65 | 913 |  |
| 38 | collapse market movers before sharing | 61 | +4 | 8/15 | 48 | 910 |  |
| 39 | open customer benefit ranks | 52 | +1 | 9/16 | 69 | 913 |  |
| 40 | collapse customer benefit before sharing | 43 | -22 | 6/15 | 42 | 911 |  |
| 41 | verify and dismiss native Market changes share | 16 | -2 | 25/60 | 81 | 914 |  |
| 42 | scroll market | 773 | -47 | 25/48 | 69 | 912 |  |
| 43 | open saved | 45 | -15 | 23/41 | 69 | 914 |  |
| 44 | open saved bonus planner | 48 | -2 | 9/14 | 61 | 913 |  |
| 45 | inspect savings switch costs | 58 | +10 | 8/11 | 65 | 914 |  |
| 46 | collapse savings switch costs | 50 | -16 | 9/12 | 69 | 914 |  |
| 47 | return to rates | 57 | -2 | 16/21 | 133 | 896 |  |
| 48 | verify Income Plus rate history | 51 | -11 | 23/38 | 150 | 566 | 1 errors |
| 49 | start category switch | 55 | -17 | 119/204 | 73 | 616 | boot js-start 625675, layout-mounted 626260, hydrated 626833, splash-hide 626833, cache-read 628633, core-ready 628654, manifest 632479, resolved 632626, rows-prepared 637592, search-index-idle 637592, detail-filters-idle 637592, leading-requested 637592, last-intent 637592, last-pricing 638914, leading-scoped 643182, leading-page 643182, pricing-ready 643790, last-rows 643790, rates-ready 644214, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4238, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 231, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 78 |
| 50 | open term deposits | 6477 | -575 | 124/220 | 69 | 664 |  |
| 51 | verify term deposit rates | 766 | -121 | 30/50 | 73 | 662 |  |
| 52 | inspect term deposit quote | 44 | -6 | 17/30 | 81 | 674 |  |
| 53 | return from term deposit quote | 49 | -1 | 17/21 | 73 | 680 |  |
| 54 | restore home loans | 40 | -20119 | 18/30 | 65 | 726 |  |
| 55 | start search from rates | 17 | -2 | 18/22 | 65 | 754 |  |
| 56 | open savings search | 46 | -3309 | 34/61 | 73 | 477 |  |
| 57 | inspect savings quote | 6689 | +6624 | 14/25 | 97 | 548 |  |
| 58 | return from savings quote | 43 | -11 | 12/22 | 77 | 552 |  |
| 59 | search Macquarie | 110 | +46 | 54/72 | 133 | 583 |  |
| 60 | verify Macquarie result | 16 | -7 | 8/15 | 16 | 573 | 2 errors |
| 61 | clear query and restore results | 44 | -8 | 20/31 | 65 | 593 |  |
| 62 | return from savings search | 2909 | -1374 | 58/101 | 69 | 689 |  |
| 63 | start filter rollback | 16 | -14 | 14/19 | 65 | 718 | 29 errors |
| 64 | open mortgage filter draft | 22396 | -11 | 22/25 | 150 | 711 | no settle; 1 UI dump failures |
| 65 | start save from rates | 22396 | +22375 | 2/2 | 23 | 704 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 66 | start compare from rates | 22440 | +22420 | 40/48 | 150 | 692 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | open savings profile | 14 | -5 | 17/30 | 105 | 687 |  |
| 68 | open savings features | 41 | -9102 | 23/26 | 150 | 678 |  |
| 69 | require Card access | 47 | -5 | 11/15 | 65 | 689 |  |
| 70 | require PayID | 4808 | -2101 | 11/16 | 85 | 686 |  |
| 71 | require Unlimited transactions | 6730 | -118 | 10/14 | 48 | 701 |  |
| 72 | require Bill payment | 6692 | -215 | 11/16 | 73 | 705 |  |
| 73 | save four savings features | 8902 | +2053 | 10/15 | 89 | 708 |  |
| 74 | open savings rate kinds | 41 | -10 | 19/25 | 121 | 705 |  |
| 75 | choose ongoing savings | 48 | -4551 | 14/19 | 150 | 709 |  |
| 76 | reconcile saved savings matches | 15 | -14 | 22/39 | 69 | 710 |  |
| 77 | narrow saved accounts to an empty search | 2385 | -2280 | 54/70 | 101 | 719 |  |
| 78 | reset empty savings view | 51 | +1 | 19/32 | 73 | 710 | 2 errors |
| 79 | open a priced matching account | 40 | -5 | 20/32 | 69 | 718 |  |
| 80 | restore audit profile | 15 | -3 | 12/23 | 65 | 717 |  |
| 81 | clear audit requirements | 46 | -1 | 30/60 | 65 | 719 |  |
| 82 | leave savings profile | 6638 | -4785 | 13/25 | 57 | 720 |  |
| 83 | restore home loans rates | 17 | -73 | 53/86 | 81 | 746 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12497): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-18 21:46:56.967 E/australianrates( 4766): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-18 21:56:13.229 E/australianrates(12497): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-18 21:58:09.571 E/FrameTracker(12497): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-18 21:58:11.672 E/FrameTracker(12497): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	... 19 more
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at B3.h.doFrame(SourceFile:1)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.os.Handler.handleCallback(Handler.java:958)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.os.Looper.loop(Looper.java:294)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.os.Looper.loopOnce(Looper.java:205)
12-18 21:58:32.740 E/unknown:MountItemDispatcher(12497): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 78 reset empty savings view
```
12-18 22:02:08.521 E/FrameTracker(12497): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-18 22:02:11.143 E/FrameTracker(12497): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 65, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5188, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

