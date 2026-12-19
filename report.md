# App explorer: 1.0.584 (640)

**Real-use session ATTENTION vs 1.0.584: 0 broken, 4 friction, 4 slower**

- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "back from lenders" content 2.4 s to 4.5 s
- Slower: Dropped frames 50% to 67% on "return to rates"
- Slower: "return from savings quote" content 2.2 s to 5.2 s
- Slower: Dropped frames 35% to 54% on "leave savings profile"

**Initial Rates readiness:** 54.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 27.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
Baseline 1.0.584

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17406 | +6070 | 236/458 | 69 | 552 | 1 errors; start 2669ms |
| 2 | open Rates from Market | 24933 | +16782 | 460/900 | 65 | 556 | boot js-start 69156, layout-mounted 69917, cache-read 70008, hydrated 70140, splash-hide 70140, manifest 71798, resolved 71908, core-fetched 80637, core-saved 82093, browse-ready 82143, market-core 82267, details-start 87560, rows-prepared 97388, search-index-idle 97388, detail-filters-idle 97388, leading-requested 97388, last-intent 97388, last-pricing 98104, leading-scoped 122057, leading-page 122057, pricing-ready 123127, last-rows 123127, rates-ready 124002, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 67, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 23878, filter-runs 2, filter-rows 37409, filter-yields 18, filter-ms 588, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 185 |
| 3 | open product | 136 | +105 | 16/28 | 121 | 575 |  |
| 4 | scroll product | 706 | -34 | 21/64 | 48 | 579 |  |
| 5 | scroll open fees and features | 748 | -5 | 37/100 | 65 | 663 |  |
| 6 | scroll open eligibility and constraints | 8242 | +5009 | 40/81 | 65 | 905 |  |
| 7 | scroll product sources | 714 | -47 | 18/68 | 57 | 875 |  |
| 8 | scroll past attributes to history | 744 | +8 | 22/63 | 65 | 922 |  |
| 9 | back to rates | 32 | -4 | 32/80 | 61 | 943 |  |
| 10 | scroll rates 1 | 746 | +5 | 28/62 | 69 | 702 |  |
| 11 | scroll rates 2 | 754 | -38 | 23/55 | 65 | 716 |  |
| 12 | scroll rates back | 691 | -4 |  |  | 773 |  |
| 13 | restore rates list after scrolls | 12 | +1 | 23/45 | 48 | 809 |  |
| 14 | open lenders | 30 | +3 | 20/27 | 105 | 809 |  |
| 15 | scroll lenders | 837 | +40 | 23/28 | 101 | 809 |  |
| 16 | back from lenders | 2177 | +2147 | 5/9 | 105 | 816 |  |
| 17 | switch to savings and see a priced account | 34 | -2207 | 19/43 | 61 | 842 |  |
| 18 | open savings published catalogue from rates | 33 | 0 | 22/38 | 85 | 844 |  |
| 19 | back from savings catalogue | 35 | +1 | 20/32 | 89 | 874 |  |
| 20 | switch to term deposits and see a priced offer | 38 | -3010 | 37/79 | 57 | 931 |  |
| 21 | open td published catalogue from rates | 48 | +9 | 21/41 | 77 | 917 |  |
| 22 | back from td catalogue | 36 | +3 | 18/34 | 77 | 964 |  |
| 23 | switch to home loans | 32 | -2237 | 6/13 | 81 | 927 |  |
| 24 | open filters | 31 | 0 | 21/29 | 121 | 916 |  |
| 25 | close filters | 37 | +5 | 6/9 | 150 | 914 |  |
| 26 | open market from rates changes | 36 | -2 | 25/68 | 61 | 921 |  |
| 27 | return to rates after changes | 33 | 0 | 15/23 | 101 | 922 |  |
| 28 | open market | 34 | +1 | 17/37 | 77 | 922 |  |
| 29 | open bank behaviour | 35 | -3 | 16/38 | 81 | 934 |  |
| 30 | compare responses to cuts | 50 | +11 | 6/16 | 46 | 929 |  |
| 31 | return from bank behaviour | 51 | +19 | 15/32 | 81 | 929 |  |
| 32 | open bank response fact sheet | 31 | -4 | 21/60 | 53 | 935 |  |
| 33 | verify and dismiss native bank response share | 11 | 0 | 10/25 | 105 | 932 |  |
| 34 | return from bank response fact sheet | 32 | -12 | 10/25 | 48 | 934 |  |
| 35 | open rba | 2478 | -135 | 52/124 | 48 | 950 |  |
| 36 | scroll rba | 720 | -1 | 19/65 | 48 | 943 |  |
| 37 | back from rba | 33 | -3 | 6/21 | 57 | 946 |  |
| 38 | collapse market movers before sharing | 35 | +5 | 6/17 | 44 | 942 |  |
| 39 | open customer benefit ranks | 30 | 0 | 6/15 | 48 | 945 |  |
| 40 | collapse customer benefit before sharing | 31 | -5 | 5/14 | 38 | 944 |  |
| 41 | verify and dismiss native Market changes share | 12 | 0 | 14/53 | 65 | 946 |  |
| 42 | scroll market | 718 | -32 | 20/59 | 65 | 944 |  |
| 43 | open saved | 34 | +2 | 19/43 | 48 | 947 |  |
| 44 | open saved bonus planner | 33 | 0 | 7/14 | 38 | 947 |  |
| 45 | inspect savings switch costs | 35 | -27 | 8/15 | 53 | 947 |  |
| 46 | collapse savings switch costs | 29 | -7 | 6/15 | 46 | 947 |  |
| 47 | return to rates | 31 | -3 | 16/24 | 101 | 952 |  |
| 48 | verify Income Plus rate history | 62 | +1 | 19/35 | 150 | 672 | 1 errors |
| 49 | start category switch | 78 | -11 | 91/223 | 61 | 454 |  |
| 50 | open term deposits | 5630 | -414 | 89/214 | 57 | 493 | boot js-start 546630, layout-mounted 546911, hydrated 546912, splash-hide 546912, cache-read 548521, core-ready 548538, manifest 552229, resolved 552337, rows-prepared 554268, search-index-idle 554268, detail-filters-idle 554268, leading-requested 554268, last-intent 554268, last-pricing 555042, leading-scoped 559258, leading-page 559258, pricing-ready 559726, last-rows 559726, rates-ready 560230, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4299, filter-runs 2, filter-rows 37409, filter-yields 4, filter-ms 252, sort-runs 1, sort-rows 2125, sort-yields 2, sort-ms 151 |
| 51 | verify term deposit rates | 739 | -29 | 27/55 | 65 | 491 |  |
| 52 | inspect term deposit quote | 34 | +1 | 15/34 | 48 | 501 |  |
| 53 | return from term deposit quote | 36 | 0 | 12/21 | 69 | 506 |  |
| 54 | restore home loans | 33 | +2 | 14/32 | 53 | 543 |  |
| 55 | start search from rates | 14 | 0 | 11/25 | 53 | 580 |  |
| 56 | open savings search | 2888 | +2855 | 75/176 | 61 | 470 |  |
| 57 | inspect savings quote | 30 | -6501 | 15/28 | 73 | 602 |  |
| 58 | return from savings quote | 2174 | +2147 | 10/26 | 53 | 619 |  |
| 59 | search Macquarie | 103 | -74 | 44/60 | 150 | 641 |  |
| 60 | verify Macquarie result | 13 | 0 | 14/15 | 16 | 630 | 2 errors |
| 61 | clear query and restore results | 34 | +6 | 11/27 | 48 | 649 |  |
| 62 | return from savings search | 2785 | +60 | 44/104 | 53 | 630 |  |
| 63 | start filter rollback | 15 | -3 | 15/27 | 48 | 653 | 29 errors |
| 64 | open mortgage filter draft | 34 | -11 | 21/27 | 200 | 646 |  |
| 65 | select fixed in draft | 32 | -7 | 10/13 | 73 | 648 |  |
| 66 | discard unsaved filter draft | 34 | -2 | 7/8 | 125 | 659 |  |
| 67 | verify fixed was not applied | 32 | 0 | 22/25 | 109 | 657 |  |
| 68 | close verified filter draft | 28 | 0 | 8/10 | 129 | 658 |  |
| 69 | start save from rates | 12 | 0 | 1/1 | 16 | 655 |  |
| 70 | open unsaved rate | 33 | 0 | 14/31 | 77 | 672 |  |
| 71 | save a rate | 35 | 0 | 20/27 | 150 | 664 |  |
| 72 | keep alerts off | 28 | 0 | 3/4 | 101 | 664 |  |
| 73 | leave saved product | 43 | +8 | 11/24 | 69 | 674 |  |
| 74 | restart with a saved rate | 5902 | +1301 | 72/158 | 69 | 320 | 1 errors; start 2031ms |
| 75 | verify saved rate after restart | 32 | -1 | 22/42 | 93 | 320 |  |
| 76 | dismiss update before saved product | 12 | 0 |  |  | 318 |  |
| 77 | open product from saved rates | 39 | +4 | 10/28 | 65 | 681 |  |
| 78 | remove saved rate | 30 | -4 | 6/15 | 32 | 685 |  |
| 79 | leave removed product | 31 | +1 | 13/24 | 65 | 686 |  |
| 80 | follow browse rates recovery | 9571 | -189 | 149/335 | 61 | 718 | boot js-start 735211, layout-mounted 735621, hydrated 735825, splash-hide 735825, cache-read 739217, core-ready 739241, market-core 739314, manifest 740442, resolved 740524, post-refresh-wait 741423, rows-prepared 794838, search-index-idle 794838, detail-filters-idle 794838, leading-requested 794838, last-intent 794838, last-pricing 795657, leading-scoped 803189, leading-page 803189, pricing-ready 803950, last-rows 803950, rates-ready 804845, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7794, filter-runs 2, filter-rows 37409, filter-yields 18, filter-ms 602, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 188 |
| 81 | start compare from rates | 14 | +3 | 11/20 | 57 | 744 |  |
| 82 | enter selection mode | 32 | -5 | 7/18 | 34 | 741 |  |
| 83 | select first comparison rate | 36 | +5 | 5/17 | 34 | 745 |  |
| 84 | select second comparison rate | 30 | +1 | 8/19 | 48 | 682 |  |
| 85 | open two-rate comparison | 36 | -1 | 17/35 | 85 | 813 |  |
| 86 | return from two-rate comparison | 2192 | -48 | 20/33 | 65 | 868 |  |
| 87 | open savings profile | 11 | 0 | 8/27 | 53 | 868 |  |
| 88 | open savings features | 28 | -1 | 20/27 | 150 | 867 |  |
| 89 | require Card access | 39 | -2118 | 12/16 | 69 | 881 |  |
| 90 | require PayID | 6481 | +30 | 10/16 | 42 | 678 |  |
| 91 | require Unlimited transactions | 33 | -8645 | 10/16 | 73 | 669 |  |
| 92 | require Bill payment | 31 | -8668 | 9/15 | 61 | 670 |  |
| 93 | save four savings features | 30 | -8787 | 11/15 | 81 | 670 |  |
| 94 | open savings rate kinds | 31 | -8 | 21/27 | 150 | 670 |  |
| 95 | choose ongoing savings | 36 | -6 | 14/21 | 69 | 692 |  |
| 96 | reconcile saved savings matches | 14 | -25 | 23/61 | 48 | 683 |  |
| 97 | narrow saved accounts to an empty search | 53 | +12 | 84/127 | 113 | 692 |  |
| 98 | reset empty savings view | 35 | -4 | 14/21 | 57 | 694 |  |
| 99 | open a priced matching account | 27 | -4 | 12/35 | 48 | 706 | 1 errors |
| 100 | restore audit profile | 13 | 0 | 8/27 | 44 | 708 |  |
| 101 | clear audit requirements | 28 | -12 | 16/63 | 48 | 708 |  |
| 102 | leave savings profile | 31 | -8742 | 13/24 | 57 | 835 |  |
| 103 | restore home loans rates | 6516 | +6485 | 125/279 | 65 | 591 | 1 errors; boot js-start 973871, layout-mounted 974460, hydrated 974702, splash-hide 974702, cache-read 978202, core-ready 978429, rows-prepared 979206, search-index-idle 979206, detail-filters-idle 979206, leading-requested 979206, last-pricing 979206, leading-scoped 980918, leading-page 980918, pricing-ready 981504, last-rows 981504, rates-ready 982108, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 23, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1726, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 493, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 61 |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12491): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 01:00:18.547 E/australianrates( 5536): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 01:08:16.606 E/australianrates(12491): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 01:09:56.040 E/FrameTracker(12491): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-19 01:09:57.871 E/FrameTracker(12491): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	... 19 more
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at B3.h.doFrame(SourceFile:1)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.os.Looper.loop(Looper.java:294)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 01:10:16.980 E/unknown:MountItemDispatcher(12491): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 74 restart with a saved rate
```
12-19 01:11:25.049 E/australianrates(15293): Not starting debugger since process cannot load the jdwp agent.
```

### 99 open a priced matching account
```
12-19 01:14:48.905 E/FrameTracker(15293): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 103 restore home loans rates
```
12-19 01:15:23.928 E/australianrates(18701): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 137 | 9 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 59, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 342
CDR values within rate type and published term: value present 5191, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

