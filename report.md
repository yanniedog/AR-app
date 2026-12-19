# App explorer: 1.0.586 (642)

**Real-use session FAIL vs 1.0.585: 1 broken, 9 friction, 4 slower**

- Broken: 19.6 s loading capture window · loading samples at least 17.6 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "return from savings quote"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 50% to 65% on "verify and dismiss native bank response share"
- Slower: "return from savings quote" content 2.2 s to 8.9 s
- Slower: "return from savings quote" reaction from 2.2 s to at least 4.5 s
- Slower: "reset empty savings view" content 2.8 s to 6.5 s

**Initial Rates readiness:** 67.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 35.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 100 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 18218 | -1465 | 268/407 | 77 | 656 | 1 errors; start 3000ms |
| 2 | open Rates from Market | 32208 | -10963 | 665/1035 | 73 | 699 |  |
| 3 | open product | 72 | +28 | 14/26 | 65 | 724 | boot js-start 66583, layout-mounted 67317, cache-read 67445, hydrated 67628, splash-hide 67628, manifest 68915, resolved 69036, core-fetched 78171, core-saved 79660, browse-ready 79769, market-core 80043, details-start 85036, rows-prepared 97096, search-index-idle 97096, detail-filters-idle 97096, leading-requested 97096, last-intent 97096, last-pricing 97622, leading-scoped 130005, leading-page 130005, pricing-ready 131965, last-rows 131965, rates-ready 134247, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 33380, filter-runs 2, filter-rows 37409, filter-yields 29, filter-ms 1793, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 312 |
| 4 | scroll product | 740 | -14 | 28/55 | 65 | 725 |  |
| 5 | scroll open fees and features | 722 | -81 | 43/85 | 69 | 797 |  |
| 6 | scroll open eligibility and constraints | 766 | -85 | 30/51 | 73 | 831 |  |
| 7 | scroll product sources | 738 | +27 | 30/49 | 73 | 745 |  |
| 8 | scroll past attributes to history | 758 | -4900 | 28/57 | 61 | 891 |  |
| 9 | back to rates | 45 | -2339 | 37/55 | 73 | 655 |  |
| 10 | scroll rates 1 | 748 | -7 | 28/54 | 73 | 672 |  |
| 11 | scroll rates 2 | 835 | +107 | 25/39 | 81 | 775 |  |
| 12 | scroll rates back | 695 | -4 |  |  | 777 |  |
| 13 | restore rates list after scrolls | 18 | +4 | 21/36 | 65 | 778 |  |
| 14 | open lenders | 37 | -3 | 23/27 | 200 | 801 |  |
| 15 | scroll lenders | 786 | -105 | 20/24 | 117 | 772 |  |
| 16 | back from lenders | 40 | +4 | 7/9 | 250 | 775 |  |
| 17 | switch to savings and see a priced account | 39 | -1 | 33/55 | 81 | 783 |  |
| 18 | open savings published catalogue from rates | 43 | +3 | 19/37 | 101 | 781 |  |
| 19 | back from savings catalogue | 40 | -4 | 18/32 | 93 | 799 |  |
| 20 | switch to term deposits and see a priced offer | 3132 | -1127 | 49/98 | 65 | 842 |  |
| 21 | open td published catalogue from rates | 61 | +17 | 24/38 | 97 | 824 |  |
| 22 | back from td catalogue | 39 | -6 | 24/33 | 105 | 857 |  |
| 23 | switch to home loans | 38 | -7 | 9/10 | 129 | 914 |  |
| 24 | open filters | 39 | -2851 | 25/29 | 150 | 895 |  |
| 25 | close filters | 45 | +3 | 9/11 | 129 | 866 |  |
| 26 | open market from rates changes | 42 | -4 | 30/58 | 69 | 872 |  |
| 27 | return to rates after changes | 44 | +6 | 17/29 | 117 | 885 |  |
| 28 | open market | 43 | 0 | 23/35 | 81 | 890 |  |
| 29 | open bank behaviour | 44 | +9 | 20/33 | 109 | 899 |  |
| 30 | compare responses to cuts | 42 | 0 | 7/14 | 46 | 895 |  |
| 31 | return from bank behaviour | 42 | +4 | 17/33 | 81 | 905 |  |
| 32 | open bank response fact sheet | 2350 | +2296 | 23/45 | 61 | 896 |  |
| 33 | verify and dismiss native bank response share | 13 | -2 | 15/23 | 133 | 902 |  |
| 34 | return from bank response fact sheet | 37 | -2 | 12/24 | 61 | 900 |  |
| 35 | open rba | 2805 | +236 | 72/120 | 61 | 913 |  |
| 36 | scroll rba | 814 | +56 | 28/61 | 61 | 907 |  |
| 37 | back from rba | 39 | -6 | 10/20 | 69 | 910 |  |
| 38 | collapse market movers before sharing | 37 | -8 | 8/12 | 48 | 906 |  |
| 39 | open customer benefit ranks | 47 | +8 | 7/14 | 53 | 909 |  |
| 40 | collapse customer benefit before sharing | 39 | +2 | 8/14 | 46 | 907 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 19/40 | 65 | 910 |  |
| 42 | scroll market | 739 | -28 | 27/53 | 65 | 908 |  |
| 43 | open saved | 37 | -2 | 21/34 | 69 | 863 |  |
| 44 | open saved bonus planner | 53 | +16 | 8/15 | 53 | 852 |  |
| 45 | inspect savings switch costs | 37 | 0 | 7/13 | 61 | 853 |  |
| 46 | collapse savings switch costs | 44 | -5 | 7/14 | 61 | 853 |  |
| 47 | return to rates | 37 | +1 | 19/26 | 117 | 871 |  |
| 48 | verify Income Plus rate history | 2867 | -30 | 25/33 | 200 | 657 | 1 errors |
| 49 | start category switch | 70 | -14 | 133/239 | 69 | 455 |  |
| 50 | open term deposits | 6754 | -2431 | 133/230 | 69 | 495 | boot js-start 586011, layout-mounted 586286, hydrated 586466, splash-hide 586466, cache-read 588506, core-ready 588525, manifest 592267, resolved 592311, rows-prepared 597593, search-index-idle 597593, detail-filters-idle 597593, leading-requested 597593, last-intent 597593, last-pricing 598431, leading-scoped 604559, leading-page 604559, pricing-ready 605434, last-rows 605434, rates-ready 605813, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6031, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 242, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 77 |
| 51 | verify term deposit rates | 826 | +28 | 32/55 | 65 | 491 |  |
| 52 | inspect term deposit quote | 43 | +9 | 21/31 | 65 | 502 |  |
| 53 | return from term deposit quote | 37 | -4 | 17/22 | 69 | 506 |  |
| 54 | restore home loans | 39 | +4 | 16/31 | 61 | 543 |  |
| 55 | start search from rates | 16 | 0 | 14/22 | 53 | 573 |  |
| 56 | open savings search | 3017 | -150 | 46/85 | 69 | 703 |  |
| 57 | inspect savings quote | 244 | +209 | 39/58 | 77 | 541 |  |
| 58 | return from savings quote | 6709 | +6667 | 13/23 | 57 | 613 |  |
| 59 | search Macquarie | 62 | +8 | 51/62 | 129 | 673 |  |
| 60 | verify Macquarie result | 15 | -2232 | 10/16 | 28 | 631 | 1 errors |
| 61 | clear query and restore results | 44 | -4437 | 23/37 | 61 | 650 |  |
| 62 | return from savings search | 2967 | -877 | 55/85 | 69 | 635 |  |
| 63 | start filter rollback | 18 | -1 | 16/26 | 57 | 661 | 29 errors |
| 64 | open mortgage filter draft | 22243 | -141 | 21/24 | 200 | 663 | no settle |
| 65 | close leftover temporary filters | 4826 |  |  |  |  |  |
| 66 | start save from rates | 15 | -22217 | 10/14 | 89 | 671 |  |
| 67 | open unsaved rate | 42 |  | 12/29 | 65 | 677 |  |
| 68 | save a rate | 40 |  | 20/21 | 150 | 666 |  |
| 69 | keep alerts off | 34 |  | 4/6 | 117 | 665 |  |
| 70 | leave saved product | 36 |  | 13/23 | 65 | 684 |  |
| 71 | restart with a saved rate | 8861 |  | 113/207 | 77 | 337 | 1 errors; start 2615ms |
| 72 | verify saved rate after restart | 38 |  | 26/45 | 117 | 332 |  |
| 73 | dismiss update before saved product | 13 |  |  |  | 317 |  |
| 74 | open product from saved rates | 37 |  | 14/27 | 69 | 677 |  |
| 75 | remove saved rate | 39 |  | 6/16 | 42 | 680 |  |
| 76 | leave removed product | 38 |  | 14/24 | 89 | 681 |  |
| 77 | follow browse rates recovery | 10582 |  | 206/362 | 69 | 711 | boot js-start 799222, layout-mounted 799752, hydrated 799752, splash-hide 799752, cache-read 804836, core-ready 804861, market-core 804977, manifest 806297, resolved 806354, post-refresh-wait 807058, rows-prepared 862780, search-index-idle 862780, detail-filters-idle 862780, leading-requested 862780, last-intent 862780, last-pricing 863828, leading-scoped 872708, leading-page 872708, pricing-ready 873624, last-rows 873624, rates-ready 874678, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9198, filter-runs 2, filter-rows 37409, filter-yields 19, filter-ms 687, sort-runs 1, sort-rows 2125, sort-yields 3, sort-ms 246 |
| 78 | start compare from rates | 13 | -22316 | 13/23 | 61 | 724 |  |
| 79 | enter selection mode | 40 |  | 8/16 | 53 | 730 |  |
| 80 | select first comparison rate | 36 |  | 12/18 | 48 | 735 |  |
| 81 | select second comparison rate | 40 |  | 8/15 | 48 | 742 |  |
| 82 | open two-rate comparison | 41 |  | 24/33 | 97 | 712 |  |
| 83 | return from two-rate comparison | 37 |  | 39/66 | 81 | 726 |  |
| 84 | open savings profile | 13 | +1 | 11/26 | 77 | 843 |  |
| 85 | open savings features | 36 | -17 | 20/25 | 150 | 839 |  |
| 86 | require Card access | 40 | +2 | 11/15 | 85 | 847 |  |
| 87 | require PayID | 6578 | +2145 | 9/12 | 77 | 677 |  |
| 88 | require Unlimited transactions | 4460 | -4230 | 10/15 | 77 | 686 |  |
| 89 | require Bill payment | 6780 | -1940 | 13/16 | 73 | 729 |  |
| 90 | save four savings features | 6573 | -2181 | 10/15 | 81 | 796 |  |
| 91 | open savings rate kinds | 33 | -4 | 22/24 | 150 | 774 |  |
| 92 | choose ongoing savings | 36 | +1 | 15/20 | 109 | 778 |  |
| 93 | reconcile saved savings matches | 16 | 0 | 25/49 | 69 | 785 |  |
| 94 | narrow saved accounts to an empty search | 4496 | -21 | 56/68 | 81 | 800 |  |
| 95 | reset empty savings view | 4444 | +4408 | 17/31 | 48 | 793 | 1 errors |
| 96 | open a priced matching account | 38 | +3 | 19/32 | 77 | 805 |  |
| 97 | restore audit profile | 13 | 0 | 9/24 | 53 | 801 |  |
| 98 | clear audit requirements | 37 | -3 | 29/63 | 69 | 802 |  |
| 99 | leave savings profile | 8773 | +46 | 11/25 | 48 | 821 |  |
| 100 | restore home loans rates | 95 | +46 | 76/135 | 73 | 809 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(11966): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 06:59:37.185 E/australianrates( 4873): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 07:08:16.151 E/australianrates(11966): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 07:10:12.745 E/FrameTracker(11966): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	... 19 more
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at B3.h.doFrame(SourceFile:1)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.os.Looper.loop(Looper.java:294)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 07:10:33.653 E/unknown:MountItemDispatcher(11966): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-19 07:11:49.874 E/australianrates(14768): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-19 07:15:33.999 E/FrameTracker(14768): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding date_only

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 6 / 84 | 6 / 593 |

Visible tier observations: date only match 61, ambiguous identity 3
List-to-detail quotes: Mortgage date_only_match, Savings date_only_match, TD date_only_match
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 340, bank response unavailable 3
CDR values within rate type and published term: value present 5167, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 344, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

