# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.585: 3 broken, 11 friction, 1 slower**

- Broken: 15.6 s loading capture window · loading samples at least 13.5 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: 20.4 s loading capture window · loading samples at least 15.0 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 20.0 s after "start save from rates"
- Friction: No reaction for at least 20.1 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 43% to 61% on "verify and dismiss native bank response share"

**Initial Rates readiness:** 70.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 33.9 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 26314 | +12682 | 386/662 | 73 | 645 | 1 errors; start 3625ms |
| 2 | open Rates from Market | 30745 | +18298 | 609/979 | 73 | 706 | boot js-start 75309, layout-mounted 75776, cache-read 75930, hydrated 76096, splash-hide 76096, manifest 78118, resolved 78176, core-fetched 93593, core-saved 95340, browse-ready 95506, market-core 95762, details-start 100970, rows-prepared 111580, search-index-idle 111580, detail-filters-idle 111580, leading-requested 111580, last-intent 111580, last-pricing 111956, leading-scoped 142808, leading-page 142808, pricing-ready 144225, last-rows 144225, rates-ready 145508, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 31738, filter-runs 2, filter-rows 37409, filter-yields 20, filter-ms 797, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 357 |
| 3 | open product | 110 | +66 | 13/22 | 65 | 730 |  |
| 4 | scroll product | 719 | -52 | 28/52 | 61 | 731 |  |
| 5 | scroll open fees and features | 727 | -44 | 29/56 | 69 | 797 |  |
| 6 | scroll open eligibility and constraints | 737 | +24 | 33/56 | 69 | 837 |  |
| 7 | scroll product sources | 5770 | +194 | 43/65 | 65 | 905 |  |
| 8 | scroll past attributes to history | 770 | +27 | 30/59 | 73 | 921 |  |
| 9 | back to rates | 43 | +4 | 41/71 | 61 | 662 |  |
| 10 | scroll rates 1 | 772 | +9 | 34/55 | 69 | 677 |  |
| 11 | scroll rates 2 | 749 | -39 | 23/41 | 73 | 762 |  |
| 12 | scroll rates back | 696 | -12 |  |  | 776 |  |
| 13 | restore rates list after scrolls | 15 | 0 | 25/43 | 81 | 790 |  |
| 14 | open lenders | 44 | +2 | 22/25 | 150 | 807 |  |
| 15 | scroll lenders | 781 | -32 | 21/23 | 133 | 779 |  |
| 16 | back from lenders | 38 | -6 | 6/10 | 150 | 775 |  |
| 17 | switch to savings and see a priced account | 43 | -1 | 33/58 | 73 | 787 |  |
| 18 | open savings published catalogue from rates | 41 | +2 | 25/36 | 109 | 788 |  |
| 19 | back from savings catalogue | 40 | +4 | 18/32 | 85 | 800 |  |
| 20 | switch to term deposits and see a priced offer | 43 | -2896 | 39/71 | 65 | 846 |  |
| 21 | open td published catalogue from rates | 41 | +2 | 23/39 | 85 | 825 |  |
| 22 | back from td catalogue | 41 | -2 | 18/32 | 93 | 859 |  |
| 23 | switch to home loans | 45 | -14 | 6/11 | 109 | 899 |  |
| 24 | open filters | 42 | -9 | 25/31 | 129 | 895 |  |
| 25 | close filters | 96 | +52 | 9/9 | 150 | 867 |  |
| 26 | open market from rates changes | 46 | -33 | 33/60 | 69 | 875 |  |
| 27 | return to rates after changes | 43 | +6 | 18/31 | 69 | 890 |  |
| 28 | open market | 47 | -12 | 15/28 | 77 | 895 |  |
| 29 | open bank behaviour | 42 | +4 | 24/39 | 93 | 903 |  |
| 30 | compare responses to cuts | 40 | -2199 | 8/14 | 53 | 912 |  |
| 31 | return from bank behaviour | 46 | +2 | 15/31 | 73 | 916 |  |
| 32 | open bank response fact sheet | 41 | -4 | 24/47 | 61 | 858 |  |
| 33 | verify and dismiss native bank response share | 14 | 0 | 14/23 | 69 | 851 |  |
| 34 | return from bank response fact sheet | 42 | -4 | 11/24 | 69 | 853 |  |
| 35 | open rba | 2721 | +151 | 56/93 | 57 | 865 |  |
| 36 | scroll rba | 717 | -139 | 10/28 | 53 | 858 |  |
| 37 | back from rba | 47 | +8 | 9/18 | 65 | 861 |  |
| 38 | collapse market movers before sharing | 54 | +3 | 9/14 | 61 | 857 |  |
| 39 | open customer benefit ranks | 38 | -2 | 8/12 | 61 | 860 |  |
| 40 | collapse customer benefit before sharing | 39 | -3 | 9/15 | 61 | 858 |  |
| 41 | verify and dismiss native Market changes share | 13 | -1 | 29/62 | 69 | 861 |  |
| 42 | scroll market | 769 | +59 | 24/47 | 69 | 859 |  |
| 43 | open saved | 42 | -2 | 18/31 | 69 | 862 |  |
| 44 | open saved bonus planner | 44 | +2 | 7/14 | 48 | 860 |  |
| 45 | inspect savings switch costs | 51 | +11 | 8/14 | 61 | 861 |  |
| 46 | collapse savings switch costs | 45 | +10 | 6/13 | 61 | 862 |  |
| 47 | return to rates | 45 | +6 | 17/27 | 93 | 881 |  |
| 48 | verify Income Plus rate history | 45 | -1 | 19/30 | 200 | 669 | 1 errors |
| 49 | start category switch | 58 | -25 | 150/252 | 69 | 442 |  |
| 50 | open term deposits | 5908 | -3275 | 128/198 | 69 | 496 | boot js-start 599953, layout-mounted 600292, hydrated 600830, splash-hide 600830, cache-read 602456, core-ready 602476, manifest 606575, resolved 606590, rows-prepared 608581, search-index-idle 608581, detail-filters-idle 608581, leading-requested 608581, last-intent 608581, last-pricing 609530, leading-scoped 615254, leading-page 615254, pricing-ready 616043, last-rows 616043, rates-ready 616421, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 19, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5906, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 246, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 79 |
| 51 | verify term deposit rates | 783 | +24 | 33/52 | 73 | 503 |  |
| 52 | inspect term deposit quote | 38 | -4 | 18/32 | 69 | 513 |  |
| 53 | return from term deposit quote | 38 | -4 | 15/23 | 65 | 520 |  |
| 54 | restore home loans | 41 | -34 | 17/27 | 65 | 563 |  |
| 55 | start search from rates | 17 | +2 | 14/24 | 57 | 592 |  |
| 56 | open savings search | 3789 | +735 | 60/101 | 69 | 600 |  |
| 57 | inspect savings quote | 43 | -22307 | 23/35 | 97 | 683 |  |
| 58 | return from savings quote | 6759 | +6715 | 22/37 | 69 | 566 |  |
| 59 | search Macquarie | 89 | +50 | 54/64 | 150 | 576 |  |
| 60 | verify Macquarie result | 16 | 0 | 12/16 | 16 | 567 | 1 errors |
| 61 | clear query and restore results | 52 | +6 | 19/27 | 61 | 579 |  |
| 62 | return from savings search | 2824 | -85 | 52/84 | 65 | 607 |  |
| 63 | start filter rollback | 18 | -1 | 17/26 | 61 | 707 | 29 errors |
| 64 | open mortgage filter draft | 22345 | -44 | 20/26 | 200 | 690 | no settle; 1 UI dump failures |
| 65 | start save from rates | 22239 | -114 | 2/2 | 26 | 728 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 66 | start compare from rates | 22348 | +52 | 39/42 | 150 | 719 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | open savings profile | 14 | 0 | 17/29 | 150 | 715 |  |
| 68 | open savings features | 33 | -6 | 24/26 | 150 | 706 |  |
| 69 | require Card access | 33 | -6 | 11/14 | 89 | 712 |  |
| 70 | require PayID | 4585 | +37 | 11/14 | 97 | 714 |  |
| 71 | require Unlimited transactions | 6682 | +15 | 12/16 | 81 | 693 |  |
| 72 | require Bill payment | 6628 | -8 | 14/15 | 85 | 692 |  |
| 73 | save four savings features | 6567 | -2279 | 13/16 | 81 | 711 |  |
| 74 | open savings rate kinds | 35 | -7 | 24/28 | 150 | 706 |  |
| 75 | choose ongoing savings | 38 | -2 | 14/20 | 105 | 711 |  |
| 76 | reconcile saved savings matches | 14 | -1 | 22/48 | 69 | 718 |  |
| 77 | narrow saved accounts to an empty search | 2342 | +24 | 51/70 | 85 | 726 |  |
| 78 | reset empty savings view | 46 | +2 | 18/29 | 69 | 727 | 2 errors |
| 79 | open a priced matching account | 41 | -3 | 19/32 | 57 | 731 |  |
| 80 | restore audit profile | 13 | -1 | 11/25 | 53 | 729 |  |
| 81 | clear audit requirements | 37 | 0 | 25/60 | 65 | 731 |  |
| 82 | leave savings profile | 6599 | -34 | 11/26 | 53 | 721 |  |
| 83 | restore home loans rates | 17 | -10 | 49/91 | 73 | 744 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12263): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 05:45:27.165 E/australianrates( 5097): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 05:54:11.814 E/australianrates(12263): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 05:56:07.148 E/FrameTracker(12263): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	... 19 more
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at B3.h.doFrame(SourceFile:1)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.os.Looper.loop(Looper.java:294)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 05:56:28.066 E/unknown:MountItemDispatcher(12263): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 78 reset empty savings view
```
12-19 06:00:00.347 E/FrameTracker(12263): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 06:00:02.764 E/FrameTracker(12263): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 7 / 84 | 7 / 593 |

Visible tier observations: matched 64, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 341, bank response unavailable 3
CDR values within rate type and published term: value present 5187, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

