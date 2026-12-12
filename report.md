# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 10 friction, 31 slower**

- Friction: Nothing to read for 7.7 s on "open app"
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "remove saved rate"
- Friction: No reaction for at least 4.7 s after "open two-rate comparison"
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 11.3 s after "require PayID"
- Friction: No reaction for at least 11.4 s after "require Bill payment"
- Friction: No reaction for at least 11.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 11.4 s after "leave savings profile"
- Slower: Dropped frames 66% to 81% on "open app"
- Slower: Dropped frames 67% to 83% on "open product"
- Slower: Dropped frames 49% to 66% on "scroll product"
- Slower: Dropped frames 54% to 76% on "scroll open fees and features"
- Slower: Dropped frames 55% to 75% on "scroll product sources"
- Slower: Dropped frames 57% to 78% on "scroll past attributes to history"
- Slower: Dropped frames 52% to 69% on "restore rates list after scrolls"
- Slower: "back from lenders" content 2.4 s to 7.3 s
- Slower: "switch to savings and see a priced account" content 3.6 s to 5.4 s
- Slower: Dropped frames 63% to 81% on "open savings published catalogue from rates"
- Slower: Dropped frames 65% to 83% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 61% to 76% on "back from td catalogue"
- Slower: Dropped frames 52% to 78% on "open market from rates changes"
- Slower: Dropped frames 47% to 76% on "open market"
- Slower: Dropped frames 58% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 50% to 77% on "scroll rba"
- Slower: Dropped frames 48% to 76% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 63% to 79% on "verify Income Plus rate history"
- Slower: Dropped frames 64% to 81% on "start category switch"
- Slower: Dropped frames 59% to 78% on "open term deposits"
- Slower: "open term deposits" content 4.8 s to 8.6 s
- Slower: Dropped frames 64% to 86% on "restore home loans"
- Slower: Dropped frames 55% to 79% on "start search from rates"
- Slower: Dropped frames 56% to 85% on "return from savings quote"
- Slower: Dropped frames 47% to 69% on "verify saved rate after restart"
- Slower: Dropped frames 59% to 79% on "open product from saved rates"
- Slower: Dropped frames 55% to 70% on "start compare from rates"
- Slower: "open two-rate comparison" content 4.4 s to 11.7 s
- Slower: Dropped frames 65% to 85% on "return from two-rate comparison"
- Slower: Dropped frames 48% to 65% on "restore audit profile"
- Slower: Dropped frames 48% to 71% on "clear audit requirements"

**Initial Rates readiness:** 143.3 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 27.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode session | 99 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.534

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 31477 | +6252 | 342/420 | 109 | 331 | 1 errors; start 4154ms |
| 2 | open Rates from Market | 100 | +42 | 475/605 | 97 | 418 |  |
| 3 | open product | 118 | +32 | 20/24 | 150 | 399 |  |
| 4 | scroll product | 816 | +38 | 23/35 | 73 | 440 |  |
| 5 | scroll open fees and features | 858 | +145 | 32/42 | 93 | 416 |  |
| 6 | scroll open eligibility and constraints | 741 | -28 | 30/46 | 81 | 407 |  |
| 7 | scroll product sources | 826 | +103 | 36/48 | 81 | 408 |  |
| 8 | scroll past attributes to history | 799 | -21 | 58/74 | 89 | 499 |  |
| 9 | back to rates | 61 | +2 | 15/19 | 93 | 489 |  |
| 10 | scroll rates 1 | 5869 | +2149 | 42/60 | 89 | 505 | boot js-start 85578, layout-mounted 85973, cache-read 86295, hydrated 86588, splash-hide 86588, manifest 88429, resolved 89098, core-fetched 102218, core-saved 104121, details-start 104715, details-fetched 111092, suitability-built 112934, post-refresh-wait 115330, rows-prepared 126586, search-index-idle 126586, detail-filters-idle 126586, leading-requested 126586, last-intent 126586, last-pricing 128074, details-saved 133992, leading-scoped 150743, leading-page 150743, refresh-done 156439, pricing-ready 228245, last-rows 228245, rates-ready 228899, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 4, pricing-yields 390, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 39047, filter-runs 2, filter-rows 37601, filter-yields 13, filter-ms 232, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 73 |
| 11 | scroll rates 2 | 789 | +34 | 28/37 | 109 | 560 |  |
| 12 | scroll rates back | 712 | +26 |  |  | 557 |  |
| 13 | restore rates list after scrolls | 19 | +7 | 27/39 | 69 | 563 |  |
| 14 | open lenders | 51 | +18 | 20/22 | 250 | 553 |  |
| 15 | scroll lenders | 906 | +119 | 18/19 | 150 | 552 |  |
| 16 | back from lenders | 4915 | +4878 | 8/9 | 150 | 564 |  |
| 17 | switch to savings and see a priced account | 50 | +16 | 67/91 | 93 | 565 |  |
| 18 | open savings published catalogue from rates | 52 | +15 | 25/31 | 105 | 572 |  |
| 19 | back from savings catalogue | 60 | +24 | 21/28 | 117 | 588 |  |
| 20 | switch to term deposits and see a priced offer | 98 | +64 | 96/116 | 97 | 606 |  |
| 21 | open td published catalogue from rates | 60 | +25 | 22/30 | 105 | 608 |  |
| 22 | back from td catalogue | 56 | +20 | 22/29 | 117 | 622 |  |
| 23 | switch to home loans | 2478 | -96 | 9/11 | 77 | 658 |  |
| 24 | open filters | 73 | +34 | 25/28 | 121 | 660 |  |
| 25 | close filters | 50 | +17 | 7/9 | 150 | 661 |  |
| 26 | open market from rates changes | 71 | +36 | 21/27 | 89 | 662 |  |
| 27 | return to rates after changes | 50 | +18 | 20/35 | 65 | 711 |  |
| 28 | open market | 57 | +19 | 19/25 | 101 | 646 |  |
| 29 | open bank behaviour | 53 | +21 | 22/31 | 117 | 637 |  |
| 30 | compare responses to cuts | 86 | +51 | 8/13 | 73 | 633 |  |
| 31 | return from bank behaviour | 55 | +21 | 21/27 | 97 | 657 |  |
| 32 | open bank response fact sheet | 57 | +20 | 50/73 | 93 | 625 |  |
| 33 | verify and dismiss native bank response share | 18 | +6 | 11/14 | 150 | 637 |  |
| 34 | return from bank response fact sheet | 52 | +21 | 15/20 | 101 | 659 |  |
| 35 | open rba | 2822 | +263 | 56/66 | 69 | 639 |  |
| 36 | scroll rba | 790 | -16 | 36/47 | 93 | 642 |  |
| 37 | back from rba | 51 | +16 | 12/19 | 73 | 669 |  |
| 38 | collapse market movers before sharing | 54 | +18 | 9/12 | 65 | 648 |  |
| 39 | collapse customer benefit before sharing | 53 | +22 | 8/14 | 48 | 655 |  |
| 40 | verify and dismiss native Market changes share | 18 | +6 | 38/50 | 93 | 641 |  |
| 41 | scroll market | 787 | +46 | 26/37 | 89 | 640 |  |
| 42 | open saved | 52 | +18 | 16/23 | 89 | 642 |  |
| 43 | return to rates | 52 | +16 | 21/32 | 73 | 671 |  |
| 44 | verify Income Plus rate history | 102 | +7 | 267/338 | 97 | 256 | 1 errors |
| 45 | start category switch | 22 | +5 | 91/113 | 101 | 299 |  |
| 46 | open term deposits | 56 | +18 | 135/173 | 101 | 359 | boot js-start 509469, layout-mounted 510197, hydrated 510914, cache-read 511822, core-ready 512627, splash-hide 512878, manifest 515309, resolved 515816, details-cache-read 526465, suitability-built 526467, post-refresh-wait 527163, rows-prepared 530572, search-index-idle 530572, detail-filters-idle 530572, leading-requested 530572, last-intent 530572, last-pricing 531076, leading-scoped 534992, leading-page 534992, pricing-ready 541522, last-rows 541522, rates-ready 547418, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 142, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 6, pricing-scope-ms 9732, filter-ms 3333, sort-runs 1, sort-rows 3058, sort-yields 5, sort-ms 511 |
| 47 | verify term deposit rates | 729 | +24 | 16/21 | 81 | 411 |  |
| 48 | inspect term deposit quote | 4793 | -1994 | 17/26 | 150 | 411 |  |
| 49 | return from term deposit quote | 61 | +25 | 17/22 | 77 | 411 |  |
| 50 | restore home loans | 52 | +13 | 89/104 | 97 | 430 |  |
| 51 | start search from rates | 20 | +7 | 22/28 | 85 | 474 |  |
| 52 | open savings search | 49 | +1 | 60/74 | 97 | 463 |  |
| 53 | inspect savings quote | 81 | +48 | 46/60 | 85 | 467 |  |
| 54 | return from savings quote | 52 | +11 | 17/20 | 129 | 463 |  |
| 55 | search Macquarie | 65 | -2 | 84/98 | 150 | 481 |  |
| 56 | verify Macquarie result | 20 | +7 | 8/17 | 16 | 472 | 2 errors |
| 57 | clear query and restore results | 50 | +13 | 44/48 | 93 | 489 |  |
| 58 | return from savings search | 54 | +21 | 13/19 | 69 | 495 |  |
| 59 | start filter rollback | 21 | +5 | 20/27 | 81 | 507 | 29 errors |
| 60 | open mortgage filter draft | 49 | +8 | 18/22 | 300 | 519 |  |
| 61 | select fixed in draft | 53 | +20 | 12/13 | 150 | 511 |  |
| 62 | discard unsaved filter draft | 57 | +27 | 7/8 | 350 | 515 |  |
| 63 | verify fixed was not applied | 51 | +14 | 19/22 | 250 | 522 |  |
| 64 | close verified filter draft | 49 | +18 | 7/8 | 300 | 523 |  |
| 65 | start save from rates | 16 | +4 | 1/1 | 19 | 522 |  |
| 66 | open unsaved rate | 51 | +17 | 17/27 | 89 | 540 |  |
| 67 | save a rate | 51 | +5 | 21/24 | 350 | 535 |  |
| 68 | keep alerts off | 45 | +14 | 4/5 | 150 | 535 |  |
| 69 | leave saved product | 54 | +18 | 15/21 | 85 | 543 |  |
| 70 | restart with a saved rate | 6748 | +2779 | 47/66 | 101 | 248 | 1 errors; start 6125ms |
| 71 | verify saved rate after restart | 54 | +21 | 29/42 | 150 | 213 |  |
| 72 | dismiss update before saved product | 18 | +6 |  |  | 319 |  |
| 73 | open product from saved rates | 52 | +19 | 238/301 | 93 | 385 |  |
| 74 | remove saved rate | 6992 | +304 | 6/14 | 61 | 425 |  |
| 75 | leave removed product | 50 | +15 | 8/10 | 81 | 408 |  |
| 76 | follow browse rates recovery | 49 | +14 | 102/126 | 97 | 435 |  |
| 77 | start compare from rates | 20 | +7 | 19/27 | 85 | 467 | boot js-start 682739, layout-mounted 683291, hydrated 684716, cache-read 685712, core-ready 686482, splash-hide 686548, manifest 688453, resolved 688792, post-refresh-wait 689672, details-cache-read 733193, suitability-built 733194, rows-prepared 752492, search-index-idle 752492, detail-filters-idle 752492, leading-requested 752492, last-intent 752492, last-pricing 753814, leading-scoped 756773, leading-page 756773, pricing-ready 764610, last-rows 764610, rates-ready 765143, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 186, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9566, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 181, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 26 |
| 78 | enter selection mode | 47 | +11 | 10/12 | 77 | 472 |  |
| 79 | select first comparison rate | 47 | +10 | 11/14 | 97 | 481 |  |
| 80 | select second comparison rate | 61 | +30 | 10/13 | 89 | 484 |  |
| 81 | open two-rate comparison | 6967 | +2411 | 19/27 | 150 | 498 |  |
| 82 | return from two-rate comparison | 49 | +18 | 23/27 | 101 | 496 |  |
| 83 | open savings profile | 19 | +8 | 11/22 | 105 | 494 |  |
| 84 | open savings features | 46 | +10 | 20/22 | 300 | 490 |  |
| 85 | require Card access | 49 | +20 | 12/13 | 150 | 500 |  |
| 86 | require PayID | 13542 | +4819 | 12/15 | 109 | 530 |  |
| 87 | require Unlimited transactions | 51 | +17 | 12/14 | 93 | 541 |  |
| 88 | require Bill payment | 13899 | +5207 | 12/14 | 85 | 531 |  |
| 89 | save four savings features | 48 | +18 | 11/14 | 125 | 526 |  |
| 90 | open savings rate kinds | 13834 | +2950 | 19/20 | 150 | 537 |  |
| 91 | choose ongoing savings | 54 | +16 | 20/24 | 150 | 540 |  |
| 92 | reconcile saved savings matches | 4548 | +211 | 40/57 | 93 | 559 |  |
| 93 | narrow saved accounts to an empty search | 101 | +68 | 136/149 | 150 | 564 |  |
| 94 | reset empty savings view | 47 | +17 | 33/43 | 89 | 563 |  |
| 95 | open a priced matching account | 51 | +18 | 23/33 | 93 | 570 | 1 errors |
| 96 | restore audit profile | 24 | +13 | 15/23 | 65 | 570 |  |
| 97 | clear audit requirements | 63 | +34 | 37/52 | 77 | 563 |  |
| 98 | leave savings profile | 13784 | +2951 | 12/22 | 85 | 557 |  |
| 99 | restore home loans rates | 24 | +11 | 109/138 | 93 | 560 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(10947): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7432 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:03:43.796 E/australianrates( 4911): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:10:47.718 E/australianrates(10947): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:12:34.474 E/FrameTracker(10947): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 12:12:37.299 E/FrameTracker(10947): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	... 19 more
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at B3.h.doFrame(SourceFile:1)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:12:50.650 E/unknown:MountItemDispatcher(10947): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:13:41.606 E/australianrates(13103): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:17:31.222 E/FrameTracker(13103): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 6 / 84 | 6 / 591 |

Visible tier observations: matched 56
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 329, bank response unavailable 12
CDR values within rate type and published term: value present 4874, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 24, source payment unverified 576, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

