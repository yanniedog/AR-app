# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.585: 3 broken, 10 friction, 29 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Friction: 15.1 s loading capture window · loading samples at least 9.9 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 20.0 s after "start save from rates"
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 43% to 63% on "scroll open eligibility and constraints"
- Slower: Dropped frames 43% to 70% on "scroll past attributes to history"
- Slower: "back to rates" content 2.7 s to 5.7 s
- Slower: Dropped frames 50% to 67% on "scroll rates 2"
- Slower: Dropped frames 50% to 67% on "restore rates list after scrolls"
- Slower: Dropped frames 64% to 84% on "open lenders"
- Slower: Dropped frames 47% to 69% on "back from savings catalogue"
- Slower: Dropped frames 51% to 68% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 55% to 71% on "open td published catalogue from rates"
- Slower: Dropped frames 41% to 63% on "open bank response fact sheet"
- Slower: Dropped frames 40% to 56% on "scroll rba"
- Slower: Dropped frames 38% to 53% on "verify and dismiss native Market changes share"
- Slower: "verify Income Plus rate history" content 3.2 s to 5.0 s
- Slower: Dropped frames 51% to 66% on "start category switch"
- Slower: Dropped frames 52% to 69% on "restore home loans"
- Slower: Dropped frames 47% to 63% on "open savings search"
- Slower: Dropped frames 46% to 76% on "return from savings quote"
- Slower: "clear query and restore results" content 2.6 s to 8.1 s
- Slower: "start save from rates" content 0.0 s to 22.2 s
- Slower: "start save from rates" reaction from 2.0 s to at least 20.0 s
- Slower: Dropped frames 45% to 84% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 22.3 s
- Slower: "start compare from rates" reaction from 2.0 s to at least 20.2 s
- Slower: Dropped frames 35% to 72% on "open savings profile"
- Slower: "require PayID" content 2.5 s to 7.5 s
- Slower: Dropped frames 32% to 47% on "clear audit requirements"
- Slower: "leave savings profile" content 2.2 s to 11.3 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.6 s
- Slower: Dropped frames 53% to 69% on "restore home loans rates"

**Initial Rates readiness:** 76.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 45.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 19683 | -4426 | 278/427 | 81 | 658 | 1 errors; start 3348ms |
| 2 | open Rates from Market | 43171 | +11901 | 824/1296 | 73 | 699 |  |
| 3 | open product | 44 | -44 | 14/29 | 65 | 716 | boot js-start 82020, layout-mounted 82322, cache-read 82440, hydrated 82612, splash-hide 82612, manifest 83691, resolved 83845, core-fetched 93461, core-saved 95152, browse-ready 95247, market-core 95445, details-start 101135, rows-prepared 112154, search-index-idle 112154, detail-filters-idle 112154, leading-requested 112154, last-intent 112154, last-pricing 112512, leading-scoped 154052, leading-page 154052, pricing-ready 155953, last-rows 155953, rates-ready 158236, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 78, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 42281, filter-runs 2, filter-rows 37409, filter-yields 30, filter-ms 1671, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 478 |
| 4 | scroll product | 754 | -11 | 26/57 | 61 | 718 |  |
| 5 | scroll open fees and features | 803 | +30 | 30/56 | 65 | 759 |  |
| 6 | scroll open eligibility and constraints | 851 | +136 | 44/70 | 81 | 829 |  |
| 7 | scroll product sources | 711 | -2271 | 21/38 | 61 | 831 |  |
| 8 | scroll past attributes to history | 5658 | +4912 | 32/46 | 73 | 879 |  |
| 9 | back to rates | 2384 | +2344 | 46/68 | 77 | 676 |  |
| 10 | scroll rates 1 | 755 | -25 | 20/28 | 57 | 673 |  |
| 11 | scroll rates 2 | 728 | -58 | 31/46 | 81 | 711 |  |
| 12 | scroll rates back | 699 | +6 |  |  | 760 |  |
| 13 | restore rates list after scrolls | 14 | +1 | 24/36 | 81 | 794 |  |
| 14 | open lenders | 40 | +3 | 21/25 | 150 | 792 |  |
| 15 | scroll lenders | 891 | +66 | 22/22 | 150 | 811 |  |
| 16 | back from lenders | 36 | +1 | 8/10 | 150 | 796 |  |
| 17 | switch to savings and see a priced account | 40 | +4 | 29/48 | 77 | 806 |  |
| 18 | open savings published catalogue from rates | 40 | +9 | 24/35 | 113 | 805 |  |
| 19 | back from savings catalogue | 44 | -1 | 22/32 | 97 | 818 |  |
| 20 | switch to term deposits and see a priced offer | 4259 | +1361 | 67/99 | 73 | 861 |  |
| 21 | open td published catalogue from rates | 44 | +9 | 27/38 | 85 | 844 |  |
| 22 | back from td catalogue | 45 | +10 | 21/30 | 93 | 876 |  |
| 23 | switch to home loans | 45 | -7 | 7/11 | 121 | 904 |  |
| 24 | open filters | 2890 | +2856 | 23/26 | 150 | 880 |  |
| 25 | close filters | 42 | +10 | 8/9 | 117 | 884 |  |
| 26 | open market from rates changes | 46 | +12 | 32/55 | 65 | 893 |  |
| 27 | return to rates after changes | 38 | +5 | 17/25 | 89 | 860 |  |
| 28 | open market | 43 | +10 | 19/31 | 93 | 856 |  |
| 29 | open bank behaviour | 35 | 0 | 22/35 | 113 | 866 |  |
| 30 | compare responses to cuts | 42 | +2 | 9/14 | 53 | 860 |  |
| 31 | return from bank behaviour | 38 | +2 | 17/32 | 73 | 862 |  |
| 32 | open bank response fact sheet | 54 | +16 | 32/51 | 73 | 873 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 11/22 | 150 | 866 |  |
| 34 | return from bank response fact sheet | 39 | +6 | 15/25 | 73 | 866 |  |
| 35 | open rba | 2569 | +187 | 48/69 | 65 | 880 |  |
| 36 | scroll rba | 758 | -24 | 30/54 | 69 | 872 |  |
| 37 | back from rba | 45 | +10 | 9/20 | 65 | 874 |  |
| 38 | collapse market movers before sharing | 45 | +13 | 9/14 | 57 | 871 |  |
| 39 | open customer benefit ranks | 39 | -1 | 10/16 | 61 | 873 |  |
| 40 | collapse customer benefit before sharing | 37 | +2 | 8/14 | 48 | 871 |  |
| 41 | verify and dismiss native Market changes share | 13 | +1 | 21/40 | 85 | 874 |  |
| 42 | scroll market | 767 | +71 | 27/52 | 65 | 872 |  |
| 43 | open saved | 39 | -2 | 20/36 | 77 | 874 |  |
| 44 | open saved bonus planner | 37 | -2 | 9/14 | 65 | 873 |  |
| 45 | inspect savings switch costs | 37 | +3 | 9/12 | 73 | 874 |  |
| 46 | collapse savings switch costs | 49 | +18 | 8/13 | 53 | 874 |  |
| 47 | return to rates | 36 | -2 | 16/19 | 89 | 892 |  |
| 48 | verify Income Plus rate history | 2897 | +2823 | 31/48 | 200 | 564 | 1 errors |
| 49 | start category switch | 84 | +36 | 162/245 | 81 | 598 |  |
| 50 | open term deposits | 9185 | +3094 | 222/358 | 73 | 652 | boot js-start 617485, layout-mounted 617695, hydrated 617695, splash-hide 617695, cache-read 619904, core-ready 619925, manifest 623181, resolved 623212, rows-prepared 628516, search-index-idle 628516, detail-filters-idle 628516, leading-requested 628516, last-intent 628516, last-pricing 629716, leading-scoped 637532, leading-page 637532, pricing-ready 638259, last-rows 638259, rates-ready 638797, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 21, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7674, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 307, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 100 |
| 51 | verify term deposit rates | 798 | +52 | 32/49 | 77 | 650 |  |
| 52 | inspect term deposit quote | 34 | 0 | 18/28 | 101 | 662 |  |
| 53 | return from term deposit quote | 41 | +3 | 16/24 | 77 | 667 |  |
| 54 | restore home loans | 35 | -5 | 18/26 | 73 | 714 |  |
| 55 | start search from rates | 16 | -8 | 12/20 | 65 | 743 |  |
| 56 | open savings search | 3167 | +3129 | 71/112 | 69 | 610 |  |
| 57 | inspect savings quote | 35 | +5 | 20/33 | 69 | 575 |  |
| 58 | return from savings quote | 42 | -4296 | 16/21 | 65 | 573 |  |
| 59 | search Macquarie | 54 | -223 | 111/159 | 77 | 587 |  |
| 60 | verify Macquarie result | 2247 | +2235 | 34/52 | 73 | 542 | 1 errors |
| 61 | clear query and restore results | 4481 | +4443 | 33/59 | 69 | 557 |  |
| 62 | return from savings search | 3844 | +1148 | 67/110 | 69 | 589 |  |
| 63 | start filter rollback | 19 | +3 | 18/28 | 69 | 686 | 29 errors |
| 64 | open mortgage filter draft | 22384 | +22340 | 21/28 | 200 | 736 | no settle; 1 UI dump failures |
| 65 | start save from rates | 22232 | +22219 | 6/8 | 65 | 713 | no settle; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 66 | start compare from rates | 22329 | +22316 | 43/51 | 200 | 705 | no settle; 1 UI dump failures; UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 67 | open savings profile | 12 | -1 | 21/29 | 150 | 716 |  |
| 68 | open savings features | 53 | +17 | 20/22 | 200 | 708 |  |
| 69 | require Card access | 38 | +5 | 11/15 | 73 | 713 |  |
| 70 | require PayID | 4433 | +4398 | 12/16 | 101 | 706 |  |
| 71 | require Unlimited transactions | 8690 | -36 | 11/16 | 85 | 682 |  |
| 72 | require Bill payment | 8720 | +2253 | 13/16 | 77 | 684 |  |
| 73 | save four savings features | 8754 | +37 | 11/15 | 81 | 685 |  |
| 74 | open savings rate kinds | 37 | -8 | 23/24 | 150 | 680 |  |
| 75 | choose ongoing savings | 35 | +6 | 17/21 | 101 | 683 |  |
| 76 | reconcile saved savings matches | 16 | +3 | 30/55 | 69 | 695 |  |
| 77 | narrow saved accounts to an empty search | 4517 | +66 | 56/72 | 93 | 695 |  |
| 78 | reset empty savings view | 36 | -5 | 15/23 | 46 | 698 | 2 errors |
| 79 | open a priced matching account | 35 | -5 | 22/33 | 69 | 706 |  |
| 80 | restore audit profile | 13 | 0 | 13/27 | 65 | 704 |  |
| 81 | clear audit requirements | 40 | +12 | 28/59 | 65 | 705 |  |
| 82 | leave savings profile | 8727 | +8695 | 12/25 | 57 | 695 |  |
| 83 | restore home loans rates | 49 | -10728 | 70/102 | 73 | 714 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12505): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 06:32:38.875 E/australianrates( 5606): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 06:41:35.611 E/australianrates(12505): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 06:43:27.101 E/FrameTracker(12505): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	... 19 more
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at B3.h.doFrame(SourceFile:1)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.os.Looper.loop(Looper.java:294)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 06:43:59.284 E/unknown:MountItemDispatcher(12505): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 78 reset empty savings view
```
12-19 06:47:44.419 E/FrameTracker(12505): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 06:47:46.898 E/FrameTracker(12505): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 65, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 341, bank response unavailable 3
CDR values within rate type and published term: value present 5187, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

