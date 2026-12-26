# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.601: 1 broken, 15 friction, 33 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Friction: 22.8 s loading capture window · loading samples at least 15.1 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "open savings published catalogue from rates"
- Friction: No reaction for at least 4.6 s after "clear query and restore results"
- Friction: No reaction for at least 8.9 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "require Card access"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "save four savings features"
- Friction: No reaction for at least 4.5 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 11.1 s after "leave savings profile"
- Slower: Dropped frames 54% to 75% on "open product"
- Slower: Dropped frames 63% to 80% on "scroll product"
- Slower: Dropped frames 52% to 74% on "scroll product sources"
- Slower: "scroll lenders" content 0.8 s to 3.4 s
- Slower: "open savings published catalogue from rates" content 3.2 s to 9.0 s
- Slower: Dropped frames 54% to 77% on "return from bank response fact sheet"
- Slower: Dropped frames 49% to 64% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 60% to 77% on "open saved"
- Slower: Dropped frames 62% to 79% on "verify Income Plus rate history"
- Slower: Dropped frames 62% to 79% on "open term deposits"
- Slower: Dropped frames 69% to 85% on "restore home loans"
- Slower: Dropped frames 58% to 77% on "start search from rates"
- Slower: Dropped frames 60% to 83% on "open savings search"
- Slower: Dropped frames 75% to 90% on "return from savings quote"
- Slower: "search Macquarie" content 2.2 s to 4.1 s
- Slower: Dropped frames 59% to 75% on "clear query and restore results"
- Slower: "clear query and restore results" content 2.9 s to 10.6 s
- Slower: "clear query and restore results" reaction from 2.9 s to at least 4.6 s
- Slower: "open mortgage filter draft again" content 2.6 s to 13.9 s
- Slower: "open mortgage filter draft again" reaction from 2.6 s to at least 8.9 s
- Slower: Dropped frames 59% to 81% on "open unsaved rate"
- Slower: Dropped frames 65% to 81% on "restart with a saved rate"
- Slower: "verify saved rate after restart" content 2.6 s to 8.0 s
- Slower: Dropped frames 61% to 86% on "leave removed product"
- Slower: "require Card access" content 2.8 s to 11.4 s
- Slower: "require Card access" reaction from 2.8 s to at least 6.7 s
- Slower: Dropped frames 50% to 80% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 2.2 s to 11.5 s
- Slower: "reconcile saved savings matches" reaction from 2.2 s to at least 4.5 s
- Slower: Dropped frames 52% to 80% on "open a priced matching account"
- Slower: Dropped frames 52% to 70% on "restore audit profile"
- Slower: Dropped frames 50% to 71% on "clear audit requirements"
- Slower: Dropped frames 54% to 73% on "leave savings profile"

**Initial Rates readiness:** 72.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 26.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.601

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 29058 | +16538 | 443/628 | 85 | 494 | 4 errors; start 4181ms |
| 2 | open Rates from Market | 24111 | +20663 | 477/620 | 85 | 646 |  |
| 3 | open product | 104 | +63 | 18/24 | 65 | 677 | boot js-start 74160, layout-mounted 74496, cache-read 74627, hydrated 74972, splash-hide 74972, manifest 76689, resolved 76818, core-fetched 92743, core-saved 96045, browse-ready 96177, market-core 96713, details-start 102872, rows-prepared 114788, search-index-idle 114788, detail-filters-idle 114788, leading-requested 114788, last-intent 114788, last-pricing 115538, leading-scoped 137471, leading-page 137471, pricing-ready 144356, last-rows 144356, rates-ready 146856, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 62, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26168, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1822, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 406 |
| 4 | scroll product | 883 | +96 | 36/45 | 81 | 673 |  |
| 5 | scroll open fees and features | 3696 | +2969 | 33/44 | 73 | 710 |  |
| 6 | scroll open eligibility and constraints | 3351 | +2590 | 38/59 | 81 | 770 |  |
| 7 | scroll product sources | 813 | +85 | 29/39 | 97 | 779 |  |
| 8 | scroll past attributes to history | 789 | -4777 | 31/46 | 89 | 785 |  |
| 9 | back to rates | 44 | -2454 | 16/21 | 77 | 790 |  |
| 10 | scroll rates 1 | 4727 | +3942 | 103/144 | 89 | 814 |  |
| 11 | scroll rates 2 | 801 | +23 | 35/45 | 89 | 591 |  |
| 12 | scroll rates back | 709 | +14 |  |  | 599 |  |
| 13 | restore rates list after scrolls | 18 | -1 | 23/32 | 81 | 734 |  |
| 14 | open lenders | 3591 | +3547 | 33/38 | 150 | 761 |  |
| 15 | scroll lenders | 819 | +28 | 23/25 | 150 | 774 |  |
| 16 | back from lenders | 44 | +3 | 6/6 | 250 | 732 |  |
| 17 | switch to savings and see a priced account | 53 | +1 | 40/52 | 89 | 740 |  |
| 18 | open savings published catalogue from rates | 6852 | +6813 | 23/30 | 109 | 756 |  |
| 19 | back from savings catalogue | 43 | -1 | 18/28 | 150 | 767 |  |
| 20 | switch to term deposits and see a priced offer | 3694 | +320 | 67/93 | 85 | 809 |  |
| 21 | open td published catalogue from rates | 50 | +8 | 25/34 | 97 | 791 |  |
| 22 | back from td catalogue | 41 | +1 | 21/28 | 105 | 826 |  |
| 23 | switch to home loans | 59 | +13 | 6/9 | 150 | 860 |  |
| 24 | open filters | 60 | +6 | 21/24 | 150 | 831 |  |
| 25 | close filters | 44 | +6 | 6/6 | 150 | 837 |  |
| 26 | open market from rates changes | 51 | +9 | 33/50 | 85 | 845 |  |
| 27 | return to rates after changes | 49 | +11 | 20/25 | 150 | 821 |  |
| 28 | open market | 56 | +9 | 22/30 | 150 | 813 |  |
| 29 | open bank behaviour | 47 | +1 | 21/32 | 117 | 822 |  |
| 30 | compare responses to cuts | 45 | -6 | 9/13 | 65 | 819 |  |
| 31 | return from bank behaviour | 53 | +12 | 21/28 | 129 | 818 |  |
| 32 | open bank response fact sheet | 2757 | +491 | 45/58 | 89 | 821 |  |
| 33 | verify and dismiss native bank response share | 17 | +2 | 15/20 | 113 | 819 |  |
| 34 | return from bank response fact sheet | 50 | +10 | 17/22 | 93 | 822 |  |
| 35 | open rba | 2752 | +84 | 53/63 | 81 | 835 |  |
| 36 | scroll rba | 775 | +18 | 34/50 | 81 | 828 |  |
| 37 | back from rba | 50 | +1 | 11/17 | 89 | 831 |  |
| 38 | collapse market movers before sharing | 66 | +25 | 7/12 | 101 | 828 |  |
| 39 | open customer benefit ranks | 54 | +3 | 11/12 | 77 | 830 |  |
| 40 | collapse customer benefit before sharing | 47 | +2 | 8/13 | 69 | 828 |  |
| 41 | verify and dismiss native Market changes share | 18 | +1 | 34/53 | 85 | 831 |  |
| 42 | scroll market | 840 | +114 | 28/39 | 85 | 829 |  |
| 43 | open saved | 43 | -1 | 27/35 | 81 | 832 |  |
| 44 | open saved bonus planner | 62 | +24 | 11/13 | 81 | 830 |  |
| 45 | inspect savings switch costs | 55 | +8 | 8/11 | 81 | 831 |  |
| 46 | collapse savings switch costs | 42 | -9 | 9/12 | 65 | 831 |  |
| 47 | return to rates | 43 | +2 | 17/22 | 121 | 847 |  |
| 48 | verify Income Plus rate history | 41 | -2926 | 23/29 | 300 | 443 | 1 errors |
| 49 | start category switch | 21 | -34 | 76/103 | 97 | 446 | boot js-start 613625, layout-mounted 614311, hydrated 615010, splash-hide 615010, cache-read 616779, core-ready 616803, manifest 620862, resolved 620880, rows-prepared 623854, search-index-idle 623854, detail-filters-idle 623854, leading-requested 623854, last-intent 623854, last-pricing 625121, leading-scoped 627199, leading-page 627199, pricing-ready 628811, last-rows 628811, rates-ready 629546, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 12, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3084, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 417, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 106 |
| 50 | open term deposits | 14173 | +3843 | 291/370 | 93 | 503 |  |
| 51 | verify term deposit rates | 789 | +3 | 24/30 | 81 | 499 |  |
| 52 | inspect term deposit quote | 59 | +17 | 17/26 | 97 | 509 |  |
| 53 | return from term deposit quote | 59 | +24 | 15/21 | 85 | 514 |  |
| 54 | restore home loans | 50 | +11 | 22/26 | 93 | 552 |  |
| 55 | start search from rates | 19 | +4 | 20/26 | 105 | 605 |  |
| 56 | open savings search | 3972 | +794 | 111/134 | 93 | 654 |  |
| 57 | inspect savings quote | 49 | +7 | 23/28 | 97 | 659 |  |
| 58 | return from savings quote | 54 | +8 | 19/21 | 85 | 666 |  |
| 59 | search Macquarie | 59 | -8930 | 121/142 | 150 | 584 |  |
| 60 | verify Macquarie result | 7241 | +7227 | 41/48 | 81 | 501 | 1 errors |
| 61 | clear query and restore results | 7012 | +6977 | 57/76 | 89 | 510 |  |
| 62 | return from savings search | 3022 | +117 | 66/80 | 85 | 542 |  |
| 63 | start filter rollback | 21 | +3 | 18/24 | 73 | 621 | 29 errors |
| 64 | open mortgage filter draft | 22339 | +89 | 21/22 | 300 | 672 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 14043 | +14009 | 5/6 | 65 | 680 |  |
| 66 | select fixed in draft | 55 | +16 | 7/9 | 300 | 649 |  |
| 67 | discard unsaved filter draft | 45 | -5 | 7/8 | 150 | 654 |  |
| 68 | verify fixed was not applied | 48 | +7 | 19/26 | 150 | 661 |  |
| 69 | close verified filter draft | 45 | +3 | 7/8 | 150 | 663 |  |
| 70 | start save from rates | 19 | +2 | 1/1 | 16 | 673 |  |
| 71 | open unsaved rate | 69 | +27 | 21/26 | 101 | 650 |  |
| 72 | save a rate | 47 | +4 | 21/25 | 250 | 642 |  |
| 73 | keep alerts off | 56 | +16 | 4/5 | 150 | 641 |  |
| 74 | leave saved product | 47 | +4 | 16/20 | 109 | 656 |  |
| 75 | restart with a saved rate | 13301 | +3555 | 164/203 | 101 | 333 | 1 errors; start 3286ms |
| 76 | verify saved rate after restart | 4552 | +4477 | 28/43 | 109 | 323 |  |
| 77 | dismiss update before saved product | 15 | 0 |  |  | 317 |  |
| 78 | open product from saved rates | 42 | -3 | 16/25 | 93 | 643 |  |
| 79 | remove saved rate | 48 | +8 | 9/14 | 69 | 645 |  |
| 80 | leave removed product | 45 | +4 | 18/21 | 69 | 645 |  |
| 81 | follow browse rates recovery | 6346 | +1582 | 146/209 | 85 | 671 |  |
| 82 | start compare from rates | 22 | +5 | 18/25 | 85 | 690 | boot js-start 900196, layout-mounted 900973, hydrated 901312, splash-hide 901312, cache-read 907718, core-ready 907774, market-core 908162, manifest 910483, resolved 910515, post-refresh-wait 911327, rows-prepared 972963, search-index-idle 972963, detail-filters-idle 972963, leading-requested 972963, last-intent 972963, last-pricing 973940, leading-scoped 979657, leading-page 979657, pricing-ready 982567, last-rows 982567, rates-ready 984267, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 41, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7657, filter-runs 2, filter-rows 36294, filter-yields 24, filter-ms 1166, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 376 |
| 83 | enter selection mode | 43 | -10 | 11/15 | 65 | 697 |  |
| 84 | select first comparison rate | 47 | +2 | 14/16 | 73 | 698 |  |
| 85 | select second comparison rate | 46 | +4 | 9/13 | 53 | 703 |  |
| 86 | open two-rate comparison | 42 | -3 | 21/28 | 150 | 716 |  |
| 87 | return from two-rate comparison | 44 | -4 | 21/26 | 121 | 721 |  |
| 88 | open savings profile | 23 | +2 | 14/20 | 77 | 729 |  |
| 89 | open savings features | 53 | -6662 | 19/22 | 200 | 698 |  |
| 90 | require Card access | 8978 | +8935 | 10/13 | 89 | 720 |  |
| 91 | require PayID | 8807 | +2179 | 12/14 | 150 | 589 |  |
| 92 | require Unlimited transactions | 8981 | +2346 | 13/14 | 77 | 612 |  |
| 93 | require Bill payment | 8901 | -48 | 12/15 | 101 | 725 |  |
| 94 | save four savings features | 8972 | +220 | 12/14 | 129 | 716 |  |
| 95 | open savings rate kinds | 50 | +6 | 21/22 | 200 | 698 |  |
| 96 | choose ongoing savings | 51 | -4348 | 19/21 | 109 | 703 |  |
| 97 | reconcile saved savings matches | 9350 | +9334 | 55/69 | 97 | 725 |  |
| 98 | narrow saved accounts to an empty search | 4756 | -1900 | 59/67 | 105 | 713 |  |
| 99 | reset empty savings view | 47 | -3 | 23/29 | 105 | 721 | 1 errors |
| 100 | open a priced matching account | 53 | +5 | 24/30 | 93 | 730 |  |
| 101 | restore audit profile | 16 | -1 | 16/23 | 73 | 728 |  |
| 102 | clear audit requirements | 57 | +9 | 37/52 | 77 | 729 |  |
| 103 | leave savings profile | 13372 | +2274 | 16/22 | 77 | 711 |  |
| 104 | restore home loans rates | 109 | +92 | 110/130 | 101 | 730 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12386): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8360 for commandId: blur
```

## Errors

### 1 open app
```
12-26 02:08:03.139 E/australianrates( 4913): Not starting debugger since process cannot load the jdwp agent.
12-26 02:08:06.110 E/unknown:IntBufferBatchMountItem( 4913): Skipping batch of MountItems; was stopped [1].
12-26 02:08:06.110 E/unknown:SurfaceMountingManager( 4913): Stopping surface [1]
12-26 02:08:06.214 E/unknown:SurfaceMountingManager( 4913): Surface [1] was stopped on SurfaceMountingManager.
```

### 48 verify Income Plus rate history
```
12-26 02:17:03.568 E/australianrates(12386): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 02:19:04.139 E/FrameTracker(12386): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	... 19 more
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at B3.h.doFrame(SourceFile:1)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.os.Looper.loop(Looper.java:294)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 02:19:42.665 E/unknown:MountItemDispatcher(12386): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-26 02:21:50.953 E/australianrates(15900): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-26 02:26:17.951 E/FrameTracker(15900): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 126 | 8 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 6 / 73 | 6 / 560 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 293, bank response unavailable 16
CDR values within rate type and published term: value present 4095, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 433, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

