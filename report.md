# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.584: 1 broken, 11 friction, 11 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: 15.0 s loading capture window · loading samples at least 8.9 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 6.6 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "open Rates from Market" content 3.4 s to 5.8 s
- Slower: Dropped frames 53% to 78% on "scroll past attributes to history"
- Slower: Dropped frames 51% to 73% on "back to rates"
- Slower: "back to rates" content 2.6 s to 5.7 s
- Slower: Dropped frames 52% to 69% on "switch to savings and see a priced account"
- Slower: Dropped frames 65% to 80% on "open rba"
- Slower: Dropped frames 50% to 66% on "open saved"
- Slower: "clear query and restore results" content 2.9 s to 7.8 s
- Slower: "open savings features" content 2.5 s to 11.5 s
- Slower: "open savings features" reaction from 2.5 s to at least 6.6 s
- Slower: Dropped frames 47% to 66% on "reconcile saved savings matches"

**Initial Rates readiness:** 94.3 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 62.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.584

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 19935 | +6588 | 292/448 | 81 | 652 | 1 errors; start 3153ms |
| 2 | open Rates from Market | 60153 | +44816 | 1125/1653 | 81 | 692 | 1 UI dump failures; boot js-start 70060, layout-mounted 70634, cache-read 70713, hydrated 70897, splash-hide 70897, manifest 72005, resolved 72097, core-fetched 82331, core-saved 84191, browse-ready 84332, market-core 84599, details-start 91177, rows-prepared 102029, search-index-idle 102029, detail-filters-idle 102029, leading-requested 102029, last-intent 102029, last-pricing 102723, leading-scoped 160319, leading-page 160319, pricing-ready 162514, last-rows 162514, rates-ready 164387, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 82, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 57397, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1201, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 452 |
| 3 | open product | 95 | +33 | 16/25 | 97 | 719 |  |
| 4 | scroll product | 792 | +13 | 28/51 | 69 | 714 |  |
| 5 | scroll open fees and features | 802 | -6907 | 28/54 | 61 | 756 |  |
| 6 | scroll open eligibility and constraints | 794 | -5721 | 19/38 | 85 | 815 |  |
| 7 | scroll product sources | 5672 | +4917 | 33/63 | 85 | 816 |  |
| 8 | scroll past attributes to history | 3268 | +2488 | 31/40 | 81 | 877 |  |
| 9 | back to rates | 2433 | +2389 | 45/62 | 81 | 680 |  |
| 10 | scroll rates 1 | 801 | +50 | 33/53 | 81 | 673 |  |
| 11 | scroll rates 2 | 762 | +36 | 26/36 | 81 | 714 |  |
| 12 | scroll rates back | 716 | +12 |  |  | 762 |  |
| 13 | restore rates list after scrolls | 15 | 0 | 23/40 | 69 | 790 |  |
| 14 | open lenders | 49 | +3 | 23/27 | 150 | 791 |  |
| 15 | scroll lenders | 795 | -45 | 20/21 | 133 | 812 |  |
| 16 | back from lenders | 40 | +1 | 6/6 | 150 | 798 |  |
| 17 | switch to savings and see a priced account | 53 | +9 | 31/45 | 77 | 806 |  |
| 18 | open savings published catalogue from rates | 36 | -6 | 22/36 | 101 | 804 |  |
| 19 | back from savings catalogue | 37 | -5 | 21/30 | 97 | 819 |  |
| 20 | switch to term deposits and see a priced offer | 3396 | +422 | 51/76 | 69 | 863 |  |
| 21 | open td published catalogue from rates | 40 | -3 | 22/37 | 93 | 846 |  |
| 22 | back from td catalogue | 44 | +1 | 21/31 | 89 | 880 |  |
| 23 | switch to home loans | 49 | +3 | 6/9 | 105 | 906 |  |
| 24 | open filters | 3593 | +3550 | 21/24 | 150 | 880 |  |
| 25 | close filters | 45 | +5 | 9/11 | 101 | 884 |  |
| 26 | open market from rates changes | 48 | +1 | 30/48 | 85 | 892 |  |
| 27 | return to rates after changes | 50 | +8 | 19/29 | 117 | 860 |  |
| 28 | open market | 53 | +7 | 21/30 | 101 | 857 |  |
| 29 | open bank behaviour | 46 | +6 | 23/31 | 101 | 866 |  |
| 30 | compare responses to cuts | 58 | +17 | 9/14 | 77 | 860 |  |
| 31 | return from bank behaviour | 39 | +2 | 20/29 | 93 | 861 |  |
| 32 | open bank response fact sheet | 49 | +10 | 32/57 | 77 | 875 |  |
| 33 | verify and dismiss native bank response share | 20 | +5 | 16/23 | 105 | 863 |  |
| 34 | return from bank response fact sheet | 52 | +11 | 16/25 | 81 | 865 |  |
| 35 | open rba | 2757 | +38 | 56/70 | 65 | 879 |  |
| 36 | scroll rba | 740 | -29 | 28/56 | 69 | 871 |  |
| 37 | back from rba | 44 | +2 | 8/18 | 69 | 874 |  |
| 38 | collapse market movers before sharing | 42 | -4 | 9/14 | 53 | 871 |  |
| 39 | open customer benefit ranks | 38 | -2 | 9/13 | 93 | 873 |  |
| 40 | collapse customer benefit before sharing | 35 | -7 | 8/15 | 57 | 871 |  |
| 41 | verify and dismiss native Market changes share | 14 | -1 | 30/60 | 77 | 874 |  |
| 42 | scroll market | 775 | +21 | 27/44 | 69 | 872 |  |
| 43 | open saved | 36 | -7 | 21/32 | 81 | 875 |  |
| 44 | open saved bonus planner | 35 | -8 | 8/14 | 65 | 874 |  |
| 45 | inspect savings switch costs | 35 | -10 | 8/13 | 73 | 875 |  |
| 46 | collapse savings switch costs | 36 | -5 | 8/13 | 73 | 875 |  |
| 47 | return to rates | 34 | -7 | 13/18 | 133 | 893 |  |
| 48 | verify Income Plus rate history | 234 | +171 | 20/35 | 150 | 660 | 1 errors |
| 49 | start category switch | 87 | +31 | 170/258 | 81 | 461 |  |
| 50 | open term deposits | 9327 | +3062 | 199/306 | 73 | 492 | boot js-start 636370, layout-mounted 636988, hydrated 637670, splash-hide 637670, cache-read 639455, core-ready 639476, manifest 643290, resolved 643406, rows-prepared 648395, search-index-idle 648395, detail-filters-idle 648395, leading-requested 648395, last-intent 648395, last-pricing 649690, leading-scoped 659236, leading-page 659236, pricing-ready 660652, last-rows 660652, rates-ready 661195, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 25, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9992, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 311, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 98 |
| 51 | verify term deposit rates | 791 | -41 | 32/51 | 77 | 487 |  |
| 52 | inspect term deposit quote | 41 | -4 | 19/31 | 69 | 494 |  |
| 53 | return from term deposit quote | 39 | -3 | 15/22 | 77 | 497 |  |
| 54 | restore home loans | 43 | -6 | 22/30 | 69 | 539 |  |
| 55 | start search from rates | 17 | -2 | 17/24 | 65 | 566 |  |
| 56 | open savings search | 3123 | +155 | 70/100 | 73 | 570 |  |
| 57 | inspect savings quote | 40 | -4 | 21/33 | 65 | 647 |  |
| 58 | return from savings quote | 33 | -4507 | 16/22 | 73 | 654 |  |
| 59 | search Macquarie | 115 | -16 | 98/127 | 133 | 685 |  |
| 60 | verify Macquarie result | 18 | +2 | 30/44 | 73 | 771 | 1 errors |
| 61 | clear query and restore results | 4440 | +4394 | 51/72 | 65 | 569 |  |
| 62 | return from savings search | 2754 | -303 | 46/69 | 73 | 591 |  |
| 63 | start filter rollback | 17 | -1 | 14/26 | 61 | 626 | 29 errors |
| 64 | open mortgage filter draft | 22376 | +6 | 18/19 | 200 | 712 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 39 |  | 4/6 | 48 | 710 |  |
| 66 | select fixed in draft | 35 |  | 10/11 | 150 | 715 |  |
| 67 | discard unsaved filter draft | 48 |  | 8/11 | 150 | 721 |  |
| 68 | verify fixed was not applied | 38 |  | 22/27 | 150 | 693 |  |
| 69 | close verified filter draft | 37 |  | 7/8 | 150 | 698 |  |
| 70 | start save from rates | 16 | -22318 | 1/1 | 16 | 712 |  |
| 71 | open unsaved rate | 44 |  | 16/29 | 85 | 729 |  |
| 72 | save a rate | 38 |  | 21/24 | 250 | 719 |  |
| 73 | keep alerts off | 38 |  | 4/4 | 150 | 719 |  |
| 74 | leave saved product | 37 |  | 13/23 | 69 | 700 |  |
| 75 | restart with a saved rate | 6874 |  | 76/122 | 101 | 341 | 1 errors; start 2986ms |
| 76 | verify saved rate after restart | 79 |  | 19/32 | 150 | 339 |  |
| 77 | dismiss update before saved product | 13 |  |  |  | 321 |  |
| 78 | open product from saved rates | 47 |  | 17/28 | 81 | 684 |  |
| 79 | remove saved rate | 41 |  | 8/16 | 48 | 687 |  |
| 80 | leave removed product | 41 |  | 16/22 | 69 | 687 |  |
| 81 | follow browse rates recovery | 20152 |  | 407/592 | 77 | 715 | 1 UI dump failures; boot js-start 888586, layout-mounted 889067, hydrated 889892, splash-hide 889892, cache-read 892557, core-ready 892650, market-core 892864, manifest 894459, resolved 894508, post-refresh-wait 895478, rows-prepared 952649, search-index-idle 952649, detail-filters-idle 952649, leading-requested 952649, last-intent 952649, last-pricing 954150, leading-scoped 971183, leading-page 971183, pricing-ready 972671, last-rows 972671, rates-ready 974387, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 63, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 17449, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1205, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 346 |
| 82 | start compare from rates | 13 | -22341 | 13/20 | 73 | 735 |  |
| 83 | enter selection mode | 40 |  | 11/17 | 48 | 738 |  |
| 84 | select first comparison rate | 33 |  | 10/17 | 53 | 742 |  |
| 85 | select second comparison rate | 42 |  | 9/15 | 53 | 748 |  |
| 86 | open two-rate comparison | 45 |  | 23/30 | 109 | 760 |  |
| 87 | return from two-rate comparison | 39 |  | 21/31 | 81 | 764 |  |
| 88 | open savings profile | 14 | 0 | 13/25 | 73 | 679 |  |
| 89 | open savings features | 8851 | +8804 | 22/25 | 200 | 760 |  |
| 90 | require Card access | 44 | +1 | 12/14 | 65 | 761 |  |
| 91 | require PayID | 6521 | +1982 | 9/14 | 69 | 604 |  |
| 92 | require Unlimited transactions | 6641 | -2120 | 13/15 | 97 | 628 |  |
| 93 | require Bill payment | 8799 | +2169 | 10/15 | 73 | 737 |  |
| 94 | save four savings features | 8828 | -205 | 13/15 | 105 | 762 |  |
| 95 | open savings rate kinds | 39 | -7 | 24/24 | 200 | 740 |  |
| 96 | choose ongoing savings | 37 | -5 | 20/23 | 105 | 753 |  |
| 97 | reconcile saved savings matches | 2840 | +606 | 40/61 | 73 | 767 |  |
| 98 | narrow saved accounts to an empty search | 4424 | +4364 | 63/76 | 117 | 758 |  |
| 99 | reset empty savings view | 40 | -17 | 18/27 | 73 | 762 | 1 errors |
| 100 | open a priced matching account | 35 | -2 | 22/33 | 65 | 770 |  |
| 101 | restore audit profile | 15 | 0 | 13/28 | 61 | 769 |  |
| 102 | clear audit requirements | 50 | +11 | 29/57 | 73 | 770 |  |
| 103 | leave savings profile | 10959 | +4303 | 13/24 | 48 | 769 |  |
| 104 | restore home loans rates | 102 | +80 | 100/135 | 73 | 780 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12723): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 00:41:18.446 E/australianrates( 4902): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 00:50:44.992 E/australianrates(12723): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 00:52:40.022 E/FrameTracker(12723): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	... 19 more
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at B3.h.doFrame(SourceFile:1)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.os.Looper.loop(Looper.java:294)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 00:53:07.481 E/unknown:MountItemDispatcher(12723): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 00:54:57.826 E/australianrates(16033): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-19 00:59:11.296 E/FrameTracker(16033): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5188, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

