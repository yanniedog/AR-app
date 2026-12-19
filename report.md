# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.585: 1 broken, 12 friction, 16 slower**

- Broken: 15.3 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Friction: 18.0 s loading capture window · loading samples at least 11.8 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "open savings features"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: Layout moved 3 times after content showed on "restore home loans rates"
- Slower: Dropped frames 46% to 64% on "scroll product"
- Slower: Dropped frames 59% to 74% on "back from td catalogue"
- Slower: Dropped frames 61% to 76% on "return to rates after changes"
- Slower: Dropped frames 65% to 89% on "open market"
- Slower: Dropped frames 61% to 78% on "return from bank behaviour"
- Slower: "open bank response fact sheet" content 3.0 s to 5.4 s
- Slower: Dropped frames 48% to 80% on "return from bank response fact sheet"
- Slower: Dropped frames 48% to 81% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 54% to 85% on "scroll market"
- Slower: Dropped frames 62% to 79% on "return to rates"
- Slower: Dropped frames 59% to 86% on "return from savings quote"
- Slower: "clear query and restore results" content 2.8 s to 7.6 s
- Slower: "open savings features" content 2.4 s to 11.0 s
- Slower: "open savings features" reaction from 2.4 s to at least 6.6 s
- Slower: "reconcile saved savings matches" content 0.0 s to 4.3 s
- Slower: Dropped frames 44% to 63% on "leave savings profile"

**Initial Rates readiness:** 76.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 40.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 23934 | +10302 | 362/533 | 81 | 496 | 1 errors; start 3664ms |
| 2 | open Rates from Market | 37644 | +25197 | 755/1123 | 73 | 547 |  |
| 3 | open product | 43 | -1 | 15/23 | 77 | 576 | boot js-start 80331, layout-mounted 80973, cache-read 81083, hydrated 81192, splash-hide 81192, manifest 82513, resolved 82689, core-fetched 95499, core-saved 97855, browse-ready 97948, market-core 98204, details-start 104307, rows-prepared 115889, search-index-idle 115889, detail-filters-idle 115889, leading-requested 115889, last-intent 115889, last-pricing 116270, leading-scoped 152064, leading-page 152064, pricing-ready 154927, last-rows 154927, rates-ready 157141, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 80, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 36775, filter-runs 2, filter-rows 37409, filter-yields 27, filter-ms 1572, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 488 |
| 4 | scroll product | 856 | +85 | 14/22 | 61 | 569 |  |
| 5 | scroll open fees and features | 740 | -31 | 28/54 | 65 | 610 |  |
| 6 | scroll open eligibility and constraints | 792 | +79 | 49/81 | 77 | 678 |  |
| 7 | scroll product sources | 749 | -4827 | 34/53 | 85 | 691 |  |
| 8 | scroll past attributes to history | 858 | +115 | 20/35 | 89 | 785 |  |
| 9 | back to rates | 9106 | +9067 | 52/79 | 81 | 658 |  |
| 10 | scroll rates 1 | 772 | +9 | 38/56 | 77 | 656 |  |
| 11 | scroll rates 2 | 697 | -91 | 17/29 | 61 | 748 |  |
| 12 | scroll rates back | 690 | -18 |  |  | 761 |  |
| 13 | restore rates list after scrolls | 15 | 0 | 28/41 | 65 | 788 |  |
| 14 | open lenders | 37 | -5 | 24/25 | 200 | 789 |  |
| 15 | scroll lenders | 874 | +61 | 18/21 | 133 | 770 |  |
| 16 | back from lenders | 38 | -6 | 6/8 | 150 | 796 |  |
| 17 | switch to savings and see a priced account | 54 | +10 | 35/56 | 81 | 803 |  |
| 18 | open savings published catalogue from rates | 44 | +5 | 21/33 | 85 | 802 |  |
| 19 | back from savings catalogue | 41 | +5 | 20/31 | 81 | 816 |  |
| 20 | switch to term deposits and see a priced offer | 3140 | +201 | 52/86 | 77 | 859 |  |
| 21 | open td published catalogue from rates | 37 | -2 | 21/34 | 85 | 842 |  |
| 22 | back from td catalogue | 34 | -9 | 23/31 | 89 | 819 |  |
| 23 | switch to home loans | 40 | -19 | 7/11 | 109 | 856 |  |
| 24 | open filters | 44 | -7 | 25/32 | 113 | 870 |  |
| 25 | close filters | 39 | -5 | 7/9 | 200 | 836 |  |
| 26 | open market from rates changes | 37 | -42 | 29/54 | 73 | 830 |  |
| 27 | return to rates after changes | 46 | +9 | 19/25 | 101 | 843 |  |
| 28 | open market | 49 | -10 | 25/28 | 77 | 848 |  |
| 29 | open bank behaviour | 38 | 0 | 19/29 | 129 | 856 |  |
| 30 | compare responses to cuts | 39 | -2200 | 7/15 | 48 | 853 |  |
| 31 | return from bank behaviour | 36 | -8 | 21/27 | 105 | 855 |  |
| 32 | open bank response fact sheet | 2406 | +2361 | 44/71 | 69 | 859 |  |
| 33 | verify and dismiss native bank response share | 13 | -1 | 9/20 | 133 | 858 |  |
| 34 | return from bank response fact sheet | 40 | -6 | 16/20 | 89 | 858 |  |
| 35 | open rba | 2735 | +165 | 66/89 | 65 | 874 |  |
| 36 | scroll rba | 751 | -105 | 33/57 | 69 | 866 |  |
| 37 | back from rba | 37 | -2 | 15/16 | 89 | 868 |  |
| 38 | collapse market movers before sharing | 37 | -14 | 9/10 | 97 | 865 |  |
| 39 | open customer benefit ranks | 32 | -8 | 10/11 | 89 | 868 |  |
| 40 | collapse customer benefit before sharing | 37 | -5 | 9/12 | 93 | 866 |  |
| 41 | verify and dismiss native Market changes share | 12 | -2 | 35/43 | 121 | 869 |  |
| 42 | scroll market | 783 | +73 | 28/33 | 101 | 867 |  |
| 43 | open saved | 33 | -11 | 19/35 | 65 | 870 |  |
| 44 | open saved bonus planner | 44 | +2 | 7/14 | 48 | 868 |  |
| 45 | inspect savings switch costs | 47 | +7 | 6/11 | 61 | 870 |  |
| 46 | collapse savings switch costs | 32 | -3 | 9/14 | 44 | 870 |  |
| 47 | return to rates | 32 | -7 | 19/24 | 117 | 888 |  |
| 48 | verify Income Plus rate history | 126 | +80 | 18/27 | 200 | 656 | 1 errors |
| 49 | start category switch | 33 | -50 | 153/244 | 73 | 459 |  |
| 50 | open term deposits | 9916 | +733 | 243/367 | 77 | 497 | boot js-start 620821, layout-mounted 621062, hydrated 621162, splash-hide 621162, cache-read 623056, core-ready 623076, manifest 626953, resolved 626971, rows-prepared 631922, search-index-idle 631922, detail-filters-idle 631922, leading-requested 631922, last-intent 631922, last-pricing 633110, leading-scoped 639355, leading-page 639355, pricing-ready 640197, last-rows 640197, rates-ready 640735, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6257, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 307, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 98 |
| 51 | verify term deposit rates | 837 | +78 | 34/49 | 73 | 492 |  |
| 52 | inspect term deposit quote | 37 | -5 | 23/30 | 69 | 500 |  |
| 53 | return from term deposit quote | 37 | -5 | 14/20 | 69 | 502 |  |
| 54 | restore home loans | 41 | -34 | 15/24 | 85 | 547 |  |
| 55 | start search from rates | 16 | +1 | 14/22 | 65 | 576 |  |
| 56 | open savings search | 3477 | +423 | 72/112 | 73 | 644 |  |
| 57 | inspect savings quote | 32 | -22318 | 21/33 | 81 | 656 |  |
| 58 | return from savings quote | 31 | -13 | 18/21 | 81 | 667 |  |
| 59 | search Macquarie | 103 | +64 | 76/99 | 150 | 683 |  |
| 60 | verify Macquarie result | 14 | -2 | 14/15 | 16 | 777 | 1 errors |
| 61 | clear query and restore results | 4564 | +4518 | 43/69 | 69 | 566 |  |
| 62 | return from savings search | 3322 | +413 | 68/103 | 73 | 589 |  |
| 63 | start filter rollback | 13 | -6 | 13/21 | 57 | 634 | 29 errors |
| 64 | open mortgage filter draft | 22298 | -91 | 19/23 | 150 | 718 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 39 |  | 4/6 | 26 | 717 |  |
| 66 | select fixed in draft | 46 |  | 11/13 | 150 | 722 |  |
| 67 | discard unsaved filter draft | 34 |  | 8/9 | 97 | 727 |  |
| 68 | verify fixed was not applied | 37 |  | 30/32 | 150 | 697 |  |
| 69 | close verified filter draft | 41 |  | 6/7 | 150 | 704 |  |
| 70 | start save from rates | 20 | -22333 |  |  | 715 |  |
| 71 | open unsaved rate | 43 |  | 16/28 | 85 | 732 |  |
| 72 | save a rate | 40 |  | 24/28 | 150 | 723 |  |
| 73 | keep alerts off | 34 |  | 3/6 | 117 | 722 |  |
| 74 | leave saved product | 35 |  | 12/20 | 73 | 700 |  |
| 75 | restart with a saved rate | 9444 |  | 105/160 | 93 | 340 | 1 errors; start 2846ms |
| 76 | verify saved rate after restart | 40 |  | 21/36 | 150 | 339 |  |
| 77 | dismiss update before saved product | 12 |  |  |  | 335 |  |
| 78 | open product from saved rates | 35 |  | 16/25 | 73 | 686 |  |
| 79 | remove saved rate | 34 |  | 8/16 | 65 | 688 |  |
| 80 | leave removed product | 38 |  | 14/22 | 73 | 688 |  |
| 81 | follow browse rates recovery | 15556 |  | 331/528 | 77 | 715 |  |
| 82 | start compare from rates | 16 | -22280 | 13/24 | 77 | 738 | boot js-start 871266, layout-mounted 871699, hydrated 872825, splash-hide 872825, cache-read 876315, core-ready 876349, market-core 876619, manifest 878433, resolved 878546, post-refresh-wait 879412, rows-prepared 934528, search-index-idle 934528, detail-filters-idle 934528, leading-requested 934528, last-intent 934528, last-pricing 935602, leading-scoped 950546, leading-page 950546, pricing-ready 951997, last-rows 951997, rates-ready 953738, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 59, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15462, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1244, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 351 |
| 83 | enter selection mode | 35 |  | 10/17 | 48 | 740 |  |
| 84 | select first comparison rate | 37 |  | 12/17 | 48 | 745 |  |
| 85 | select second comparison rate | 36 |  | 10/17 | 38 | 750 |  |
| 86 | open two-rate comparison | 40 |  | 22/32 | 109 | 763 |  |
| 87 | return from two-rate comparison | 34 |  | 22/30 | 85 | 767 |  |
| 88 | open savings profile | 13 | -1 | 14/26 | 77 | 686 |  |
| 89 | open savings features | 8824 | +8785 | 24/27 | 133 | 754 |  |
| 90 | require Card access | 38 | -1 | 13/16 | 89 | 780 |  |
| 91 | require PayID | 6647 | +2099 | 13/15 | 69 | 628 |  |
| 92 | require Unlimited transactions | 6631 | -36 | 9/14 | 73 | 625 |  |
| 93 | require Bill payment | 6571 | -65 | 11/16 | 77 | 710 |  |
| 94 | save four savings features | 6614 | -2232 | 11/15 | 105 | 772 |  |
| 95 | open savings rate kinds | 33 | -9 | 24/25 | 121 | 760 |  |
| 96 | choose ongoing savings | 32 | -8 | 14/19 | 113 | 771 |  |
| 97 | reconcile saved savings matches | 2311 | +2296 | 33/56 | 69 | 772 |  |
| 98 | narrow saved accounts to an empty search | 39 | -2279 | 65/81 | 133 | 779 |  |
| 99 | reset empty savings view | 63 | +19 | 16/21 | 40 | 776 |  |
| 100 | open a priced matching account | 32 | -12 | 21/33 | 61 | 789 | 1 errors |
| 101 | restore audit profile | 12 | -2 | 10/24 | 61 | 786 |  |
| 102 | clear audit requirements | 34 | -3 | 27/59 | 69 | 786 |  |
| 103 | leave savings profile | 37 | -6596 | 15/24 | 73 | 786 |  |
| 104 | restore home loans rates | 13574 | +13547 | 296/451 | 77 | 599 | 1 errors; boot js-start 1153610, layout-mounted 1154052, hydrated 1154250, splash-hide 1154250, cache-read 1159805, core-ready 1159952, rows-prepared 1161089, search-index-idle 1161089, detail-filters-idle 1161089, leading-requested 1161089, last-pricing 1161089, leading-scoped 1163563, leading-page 1163563, manifest 1164370, resolved 1164395, pricing-ready 1164908, last-rows 1164908, rates-ready 1170254, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4851, filter-runs 2, filter-rows 25322, filter-yields 8, filter-cancels 1, filter-ms 2943, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 25 |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12525): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 05:47:19.599 E/australianrates( 5221): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 05:56:21.631 E/australianrates(12525): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 05:58:14.809 E/FrameTracker(12525): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	... 19 more
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at B3.h.doFrame(SourceFile:1)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.os.Looper.loop(Looper.java:294)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 05:58:41.605 E/unknown:MountItemDispatcher(12525): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 06:00:31.934 E/australianrates(15789): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-19 06:04:37.044 E/FrameTracker(15789): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 104 restore home loans rates
```
12-19 06:05:13.963 E/australianrates(19515): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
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

