# App explorer: 1.0.585 (641)

**Real-use session FAIL vs 1.0.585: 3 broken, 12 friction, 42 slower**

- Broken: Screen never settled on "restore home loans"
- Broken: 15.9 s loading capture window · loading samples at least 13.7 s apart on "open mortgage filter draft"
- Broken: Screen never settled on "follow browse rates recovery"
- Friction: 20.2 s loading capture window · loading samples at least 12.6 s apart on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.9 s after "scroll lenders"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.7 s after "require PayID"
- Friction: No reaction for at least 4.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "choose ongoing savings"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 6.8 s after "leave savings profile"
- Slower: Dropped frames 56% to 74% on "open app"
- Slower: Dropped frames 58% to 78% on "open Rates from Market"
- Slower: "open Rates from Market" content 3.5 s to 5.8 s
- Slower: Dropped frames 50% to 72% on "open product"
- Slower: Dropped frames 43% to 69% on "scroll product"
- Slower: Dropped frames 53% to 74% on "scroll open fees and features"
- Slower: Dropped frames 39% to 73% on "scroll product sources"
- Slower: Dropped frames 52% to 78% on "scroll past attributes to history"
- Slower: Dropped frames 54% to 78% on "back to rates"
- Slower: Dropped frames 62% to 78% on "scroll rates 1"
- Slower: Dropped frames 55% to 74% on "scroll rates 2"
- Slower: "restore rates list after scrolls" content 0.0 s to 3.5 s
- Slower: Dropped frames 58% to 80% on "switch to savings and see a priced account"
- Slower: Dropped frames 63% to 81% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 51% to 72% on "open market from rates changes"
- Slower: Dropped frames 63% to 81% on "open bank behaviour"
- Slower: Dropped frames 55% to 81% on "return from bank behaviour"
- Slower: Dropped frames 56% to 93% on "open rba"
- Slower: Dropped frames 44% to 64% on "scroll rba"
- Slower: Dropped frames 44% to 62% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 48% to 71% on "scroll market"
- Slower: Dropped frames 60% to 75% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 3.4 s to 5.2 s
- Slower: Dropped frames 56% to 77% on "start category switch"
- Slower: Dropped frames 60% to 76% on "open term deposits"
- Slower: Dropped frames 64% to 80% on "verify term deposit rates"
- Slower: Dropped frames 61% to 80% on "inspect term deposit quote"
- Slower: Dropped frames 57% to 80% on "restore home loans"
- Slower: Dropped frames 64% to 79% on "start search from rates"
- Slower: Dropped frames 60% to 83% on "open savings search"
- Slower: Dropped frames 62% to 77% on "inspect savings quote"
- Slower: Dropped frames 62% to 82% on "return from savings search"
- Slower: "open savings features" content 2.4 s to 4.8 s
- Slower: Dropped frames 65% to 91% on "choose ongoing savings"
- Slower: "choose ongoing savings" content 2.7 s to 9.3 s
- Slower: "choose ongoing savings" reaction from 2.7 s to at least 4.5 s
- Slower: "reconcile saved savings matches" content 0.0 s to 9.4 s
- Slower: "narrow saved accounts to an empty search" content 2.2 s to 3.7 s
- Slower: Dropped frames 64% to 80% on "reset empty savings view"
- Slower: Dropped frames 53% to 75% on "open a priced matching account"
- Slower: Dropped frames 42% to 58% on "restore audit profile"
- Slower: Dropped frames 38% to 64% on "leave savings profile"

**Initial Rates readiness:** 108.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 63.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 5 passed, 1 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 11 passed, 1 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 3 | steps with JS/native errors 5
Baseline 1.0.585

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 25861 | +12865 | 397/535 | 89 | 666 | 1 errors; start 3345ms |
| 2 | open Rates from Market | 60154 | +47208 | 1188/1531 | 89 | 527 | 1 UI dump failures |
| 3 | open product | 110 | +74 | 21/29 | 133 | 563 | boot js-start 80968, layout-mounted 81952, cache-read 82073, hydrated 82239, splash-hide 82240, manifest 83704, resolved 83740, core-fetched 98555, core-saved 100890, browse-ready 101217, market-core 101763, details-start 107872, rows-prepared 120179, search-index-idle 120179, detail-filters-idle 120179, leading-requested 120179, last-intent 120179, last-pricing 121289, leading-scoped 179756, leading-page 179756, pricing-ready 185591, last-rows 185591, rates-ready 189611, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 95, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 60661, filter-runs 2, filter-rows 37409, filter-yields 39, filter-ms 3034, sort-runs 1, sort-rows 2125, sort-yields 6, sort-ms 717 |
| 4 | scroll product | 920 | +191 | 34/49 | 73 | 561 |  |
| 5 | scroll open fees and features | 833 | -6978 | 17/23 | 53 | 607 |  |
| 6 | scroll open eligibility and constraints | 801 | -5235 | 53/74 | 85 | 673 |  |
| 7 | scroll product sources | 6110 | +5386 | 37/51 | 81 | 685 |  |
| 8 | scroll past attributes to history | 5719 | +4989 | 31/40 | 97 | 885 |  |
| 9 | back to rates | 59 | +19 | 84/108 | 81 | 636 |  |
| 10 | scroll rates 1 | 795 | -25 | 39/50 | 97 | 638 |  |
| 11 | scroll rates 2 | 793 | +85 | 25/34 | 93 | 710 |  |
| 12 | scroll rates back | 710 | +13 |  |  | 746 |  |
| 13 | restore rates list after scrolls | 26 | +12 | 20/28 | 73 | 784 |  |
| 14 | open lenders | 61 | +17 | 18/21 | 300 | 757 |  |
| 15 | scroll lenders | 967 | +124 | 19/19 | 150 | 766 |  |
| 16 | back from lenders | 61 | +22 | 7/8 | 200 | 756 |  |
| 17 | switch to savings and see a priced account | 84 | +42 | 43/54 | 85 | 768 |  |
| 18 | open savings published catalogue from rates | 52 | +14 | 21/33 | 101 | 767 |  |
| 19 | back from savings catalogue | 51 | +14 | 23/30 | 121 | 782 |  |
| 20 | switch to term deposits and see a priced offer | 3236 | +3193 | 81/100 | 85 | 828 |  |
| 21 | open td published catalogue from rates | 51 | +15 | 23/34 | 97 | 811 |  |
| 22 | back from td catalogue | 59 | +25 | 21/27 | 105 | 842 |  |
| 23 | switch to home loans | 83 | +41 | 6/10 | 150 | 898 |  |
| 24 | open filters | 58 | +13 | 25/27 | 250 | 874 |  |
| 25 | close filters | 57 | +15 | 10/10 | 117 | 846 |  |
| 26 | open market from rates changes | 61 | +13 | 34/47 | 85 | 850 |  |
| 27 | return to rates after changes | 57 | +22 | 18/26 | 105 | 863 |  |
| 28 | open market | 50 | 0 | 21/32 | 109 | 868 |  |
| 29 | open bank behaviour | 56 | +20 | 26/32 | 117 | 877 |  |
| 30 | compare responses to cuts | 55 | +18 | 10/13 | 85 | 872 |  |
| 31 | return from bank behaviour | 60 | +18 | 21/26 | 109 | 873 |  |
| 32 | open bank response fact sheet | 67 | +34 | 34/55 | 77 | 882 |  |
| 33 | verify and dismiss native bank response share | 20 | +7 | 14/18 | 150 | 875 |  |
| 34 | return from bank response fact sheet | 44 | +5 | 12/19 | 113 | 877 |  |
| 35 | open rba | 2895 | +368 | 100/108 | 77 | 850 |  |
| 36 | scroll rba | 827 | +51 | 30/47 | 93 | 831 |  |
| 37 | back from rba | 45 | +8 | 12/18 | 121 | 834 |  |
| 38 | collapse market movers before sharing | 52 | +14 | 8/12 | 61 | 830 |  |
| 39 | open customer benefit ranks | 45 | +11 | 8/14 | 77 | 832 |  |
| 40 | collapse customer benefit before sharing | 63 | +27 | 9/13 | 57 | 831 |  |
| 41 | verify and dismiss native Market changes share | 19 | +6 | 32/52 | 81 | 833 |  |
| 42 | scroll market | 797 | +29 | 30/42 | 85 | 831 |  |
| 43 | open saved | 49 | +8 | 20/29 | 97 | 833 |  |
| 44 | open saved bonus planner | 48 | +8 | 9/12 | 97 | 831 |  |
| 45 | inspect savings switch costs | 52 | +15 | 8/13 | 69 | 835 |  |
| 46 | collapse savings switch costs | 48 | +9 | 8/14 | 73 | 836 |  |
| 47 | return to rates | 48 | +11 | 17/21 | 97 | 851 |  |
| 48 | verify Income Plus rate history | 2959 | +2826 | 21/28 | 350 | 563 | 1 errors |
| 49 | start category switch | 75 | -13 | 180/234 | 89 | 579 |  |
| 50 | open term deposits | 8367 | +2278 | 231/304 | 89 | 606 | boot js-start 665457, layout-mounted 666058, hydrated 666404, splash-hide 666404, cache-read 668900, core-ready 668941, manifest 672591, resolved 672810, rows-prepared 678014, search-index-idle 678015, detail-filters-idle 678015, leading-requested 678015, last-intent 678015, last-pricing 679524, pricing-ready 694280, last-rows 694280, rates-ready 702002, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 22, pricing-tier-scan 1, filter-runs 1, filter-rows 6333, filter-yields 9, pricing-scope-ms 13818, filter-ms 4818, sort-runs 1, sort-rows 3186, sort-yields 5, sort-ms 1638 |
| 51 | verify term deposit rates | 800 | +36 | 33/41 | 81 | 611 |  |
| 52 | inspect term deposit quote | 53 | +8 | 24/30 | 89 | 624 |  |
| 53 | return from term deposit quote | 51 | +12 | 14/19 | 150 | 630 |  |
| 54 | restore home loans | 23393 | +23350 | 479/597 | 89 | 530 | no settle; 1 UI dump failures |
| 55 | start search from rates | 23 | +9 | 23/29 | 105 | 536 |  |
| 56 | open savings search | 3407 | -169 | 116/139 | 89 | 563 |  |
| 57 | inspect savings quote | 51 | +11 | 20/26 | 77 | 563 |  |
| 58 | return from savings quote | 46 | -6711 | 16/22 | 81 | 721 |  |
| 59 | search Macquarie | 14401 | +14329 | 70/91 | 93 | 521 |  |
| 60 | verify Macquarie result | 18 | +2 | 13/16 | 16 | 520 |  |
| 61 | clear query and restore results | 54 | +9 | 23/31 | 113 | 541 |  |
| 62 | return from savings search | 2971 | -299 | 69/84 | 89 | 617 |  |
| 63 | start filter rollback | 22 | +6 | 14/25 | 65 | 710 | 29 errors |
| 64 | open mortgage filter draft | 22371 | +21 | 22/25 | 250 | 731 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 4880 |  | 5/6 | 36 | 719 |  |
| 66 | select fixed in draft | 47 |  | 12/14 | 200 | 690 |  |
| 67 | discard unsaved filter draft | 52 |  | 8/10 | 150 | 694 |  |
| 68 | verify fixed was not applied | 50 |  | 14/17 | 250 | 698 |  |
| 69 | close verified filter draft | 50 |  | 9/9 | 150 | 704 |  |
| 70 | start save from rates | 23 | -22265 | 1/1 | 16 | 685 |  |
| 71 | open unsaved rate | 54 |  | 18/26 | 85 | 693 |  |
| 72 | save a rate | 86 |  | 24/27 | 300 | 686 |  |
| 73 | keep alerts off | 49 |  | 5/5 | 133 | 686 |  |
| 74 | leave saved product | 58 |  | 16/19 | 117 | 702 |  |
| 75 | restart with a saved rate | 10543 |  | 112/151 | 101 | 339 | 1 errors; start 3459ms |
| 76 | verify saved rate after restart | 48 |  | 28/42 | 85 | 333 |  |
| 77 | dismiss update before saved product | 17 |  |  |  | 317 |  |
| 78 | open product from saved rates | 45 |  | 21/26 | 85 | 694 |  |
| 79 | remove saved rate | 50 |  | 9/11 | 65 | 683 |  |
| 80 | leave removed product | 51 |  | 16/21 | 93 | 683 |  |
| 81 | follow browse rates recovery | 23603 |  | 489/628 | 89 | 705 | no settle; 1 UI dump failures |
| 82 | start compare from rates | 19 | -22996 | 20/25 | 65 | 732 | boot js-start 971144, layout-mounted 971904, hydrated 972843, splash-hide 972843, cache-read 976636, core-ready 976902, market-core 977304, manifest 978919, resolved 978987, post-refresh-wait 980205, rows-prepared 1038729, search-index-idle 1038729, detail-filters-idle 1038729, leading-requested 1038729, last-intent 1038729, last-pricing 1039934, leading-scoped 1061249, leading-page 1061249, pricing-ready 1063089, last-rows 1063089, rates-ready 1064861, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 2, pricing-yields 72, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 22006, filter-runs 2, filter-rows 37409, filter-yields 27, filter-ms 1165, sort-runs 1, sort-rows 2125, sort-yields 5, sort-ms 451 |
| 83 | enter selection mode | 56 |  | 13/18 | 61 | 731 |  |
| 84 | select first comparison rate | 52 |  | 8/15 | 69 | 736 |  |
| 85 | select second comparison rate | 78 |  | 11/15 | 65 | 741 |  |
| 86 | open two-rate comparison | 53 |  | 20/30 | 109 | 754 |  |
| 87 | return from two-rate comparison | 50 |  | 22/28 | 117 | 759 |  |
| 88 | open savings profile | 18 | +4 | 16/22 | 77 | 734 |  |
| 89 | open savings features | 2304 | +2266 | 23/26 | 150 | 745 |  |
| 90 | require Card access | 46 | +9 | 12/13 | 150 | 770 |  |
| 91 | require PayID | 6947 | +2397 | 13/14 | 85 | 603 |  |
| 92 | require Unlimited transactions | 6965 | +291 | 12/15 | 101 | 630 |  |
| 93 | require Bill payment | 6876 | +208 | 14/14 | 77 | 728 |  |
| 94 | save four savings features | 6868 | +249 | 12/15 | 133 | 760 |  |
| 95 | open savings rate kinds | 55 | +19 | 21/25 | 150 | 740 |  |
| 96 | choose ongoing savings | 7063 | +7017 | 21/23 | 113 | 746 |  |
| 97 | reconcile saved savings matches | 7336 | +7322 | 48/68 | 81 | 766 |  |
| 98 | narrow saved accounts to an empty search | 135 | -2194 | 113/133 | 150 | 762 |  |
| 99 | reset empty savings view | 50 | +11 | 20/25 | 109 | 765 |  |
| 100 | open a priced matching account | 45 | +5 | 24/32 | 65 | 773 | 1 errors |
| 101 | restore audit profile | 17 | +3 | 14/24 | 73 | 773 |  |
| 102 | clear audit requirements | 49 | +8 | 26/48 | 65 | 773 |  |
| 103 | leave savings profile | 9110 | +2472 | 14/22 | 65 | 750 |  |
| 104 | restore home loans rates | 35 | +21 | 94/120 | 101 | 779 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12302): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 6584 for commandId: blur
```

## Errors

### 1 open app
```
12-19 04:04:43.685 E/australianrates( 4927): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 04:14:27.835 E/australianrates(12302): Not starting debugger since process cannot load the jdwp agent.
```

### 63 start filter rollback
```
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	... 19 more
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at B3.h.doFrame(SourceFile:1)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.os.Looper.loop(Looper.java:294)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 04:17:33.958 E/unknown:MountItemDispatcher(12302): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 04:19:34.150 E/australianrates(15839): Not starting debugger since process cannot load the jdwp agent.
```

### 100 open a priced matching account
```
12-19 04:24:11.391 E/FrameTracker(15839): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5193, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 356, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

