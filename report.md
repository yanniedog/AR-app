# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.601: 1 broken, 9 friction, 3 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Friction: 15.0 s loading capture window · loading samples at least 9.4 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 6.8 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.7 s after "leave savings profile"
- Slower: "compare responses to cuts" content 2.3 s to 4.4 s
- Slower: Dropped frames 58% to 75% on "open saved"
- Slower: "close leftover temporary filters" content 2.0 s to 4.9 s

**Initial Rates readiness:** 44.1 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 9.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode session | 100 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.601

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 20929 | -5852 | 280/449 | 81 | 493 | 1 errors; start 3209ms |
| 2 | open Rates from Market | 6479 | -16785 | 138/216 | 77 | 523 |  |
| 3 | open product | 98 | -77 | 16/26 | 85 | 547 | boot js-start 66936, layout-mounted 67877, cache-read 68033, hydrated 68238, splash-hide 68238, manifest 69925, resolved 69966, core-fetched 79763, core-saved 81224, browse-ready 81442, market-core 81647, details-start 88032, rows-prepared 99634, search-index-idle 99634, detail-filters-idle 99634, leading-requested 99634, last-intent 99634, last-pricing 99926, leading-scoped 106618, leading-page 106618, pricing-ready 109235, last-rows 109235, rates-ready 111075, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 36, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8131, filter-runs 2, filter-rows 36294, filter-yields 25, filter-ms 1373, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 230 |
| 4 | scroll product | 867 | +56 | 30/56 | 57 | 542 |  |
| 5 | scroll open fees and features | 10913 | +10100 | 41/85 | 65 | 635 |  |
| 6 | scroll open eligibility and constraints | 10297 | +9485 | 51/79 | 69 | 772 |  |
| 7 | scroll product sources | 742 | -65 | 34/77 | 61 | 573 |  |
| 8 | scroll past attributes to history | 788 | +40 | 28/57 | 69 | 599 |  |
| 9 | back to rates | 48 | -15 | 35/56 | 73 | 586 |  |
| 10 | scroll rates 1 | 756 | +4 | 35/53 | 69 | 664 |  |
| 11 | scroll rates 2 | 756 | -76 | 22/34 | 93 | 713 |  |
| 12 | scroll rates back | 704 | +5 |  |  | 729 |  |
| 13 | restore rates list after scrolls | 16 | +1 | 27/37 | 69 | 744 |  |
| 14 | open lenders | 52 | +9 | 21/27 | 150 | 733 |  |
| 15 | scroll lenders | 893 | +72 | 21/23 | 117 | 749 |  |
| 16 | back from lenders | 50 | +7 | 7/9 | 129 | 760 |  |
| 17 | switch to savings and see a priced account | 47 | +8 | 38/57 | 81 | 727 |  |
| 18 | open savings published catalogue from rates | 54 | -4456 | 22/37 | 93 | 717 |  |
| 19 | back from savings catalogue | 44 | +6 | 22/31 | 97 | 732 |  |
| 20 | switch to term deposits and see a priced offer | 3481 | +419 | 63/106 | 69 | 768 |  |
| 21 | open td published catalogue from rates | 46 | -4 | 24/38 | 97 | 754 |  |
| 22 | back from td catalogue | 42 | +2 | 17/29 | 101 | 788 |  |
| 23 | switch to home loans | 49 | +6 | 5/11 | 133 | 846 |  |
| 24 | open filters | 3000 | +2945 | 19/23 | 150 | 832 |  |
| 25 | close filters | 44 | -2 | 10/11 | 85 | 805 |  |
| 26 | open market from rates changes | 46 | +5 | 31/54 | 73 | 813 |  |
| 27 | return to rates after changes | 46 | -77 | 17/24 | 113 | 826 |  |
| 28 | open market | 50 | +12 | 18/31 | 97 | 832 |  |
| 29 | open bank behaviour | 56 | +4 | 25/35 | 117 | 811 |  |
| 30 | compare responses to cuts | 2317 | +2276 | 6/15 | 46 | 808 |  |
| 31 | return from bank behaviour | 47 | +6 | 17/30 | 85 | 797 |  |
| 32 | open bank response fact sheet | 45 | +4 | 25/47 | 85 | 797 |  |
| 33 | verify and dismiss native bank response share | 15 | +1 | 13/22 | 73 | 794 |  |
| 34 | return from bank response fact sheet | 45 | -2270 | 11/22 | 73 | 796 |  |
| 35 | open rba | 2547 | -118 | 48/70 | 65 | 809 |  |
| 36 | scroll rba | 739 | -3 | 28/57 | 61 | 802 |  |
| 37 | back from rba | 45 | +7 | 8/19 | 65 | 805 |  |
| 38 | collapse market movers before sharing | 50 | +17 | 6/15 | 42 | 801 |  |
| 39 | open customer benefit ranks | 36 | 0 | 8/14 | 53 | 803 |  |
| 40 | collapse customer benefit before sharing | 51 | +17 | 7/15 | 48 | 801 |  |
| 41 | verify and dismiss native Market changes share | 15 | +1 | 24/58 | 57 | 804 |  |
| 42 | scroll market | 823 | +75 | 25/45 | 73 | 802 |  |
| 43 | open saved | 43 | +7 | 21/28 | 73 | 804 |  |
| 44 | open saved bonus planner | 57 | +24 | 6/13 | 48 | 803 |  |
| 45 | inspect savings switch costs | 46 | +9 | 9/13 | 65 | 804 |  |
| 46 | collapse savings switch costs | 45 | +9 | 8/12 | 69 | 804 |  |
| 47 | return to rates | 50 | +15 | 16/21 | 77 | 824 |  |
| 48 | verify Income Plus rate history | 78 | +28 | 23/37 | 129 | 478 | 1 errors |
| 49 | start category switch | 18 | -22216 | 65/116 | 73 | 456 | boot js-start 587796, layout-mounted 588415, hydrated 589461, splash-hide 589461, cache-read 591117, core-ready 591137, manifest 594899, resolved 594995, rows-prepared 599789, search-index-idle 599789, detail-filters-idle 599789, leading-requested 599789, last-intent 599789, last-pricing 600927, leading-scoped 602523, leading-page 602523, pricing-ready 603592, last-rows 603592, rates-ready 604070, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1988, filter-runs 2, filter-rows 36294, filter-yields 4, filter-ms 260, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 88 |
| 50 | open term deposits | 6106 |  | 139/230 | 73 | 502 |  |
| 51 | verify term deposit rates | 764 |  | 28/48 | 77 | 506 |  |
| 52 | inspect term deposit quote | 39 |  | 17/30 | 69 | 519 |  |
| 53 | return from term deposit quote | 48 |  | 13/20 | 65 | 524 |  |
| 54 | restore home loans | 77 |  | 17/31 | 57 | 572 |  |
| 55 | start search from rates | 15 | -22348 | 13/25 | 65 | 621 |  |
| 56 | open savings search | 178 |  | 60/95 | 77 | 473 |  |
| 57 | inspect savings quote | 4471 |  | 14/25 | 73 | 537 |  |
| 58 | return from savings quote | 42 |  | 14/23 | 61 | 530 |  |
| 59 | search Macquarie | 35 |  | 67/87 | 133 | 563 |  |
| 60 | verify Macquarie result | 17 |  | 13/15 | 16 | 552 | 1 errors |
| 61 | clear query and restore results | 52 |  | 19/32 | 53 | 572 |  |
| 62 | return from savings search | 45 |  | 44/79 | 65 | 643 |  |
| 63 | start filter rollback | 17 | -22310 | 14/24 | 53 | 687 | 29 errors |
| 64 | open mortgage filter draft | 22343 |  | 20/25 | 200 | 667 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4915 | +2894 |  |  |  |  |
| 66 | start save from rates | 19 | -23675 | 18/24 | 113 | 685 |  |
| 67 | open unsaved rate | 43 |  | 12/27 | 85 | 691 |  |
| 68 | save a rate | 80 |  | 19/26 | 200 | 682 |  |
| 69 | keep alerts off | 41 |  | 4/4 | 150 | 682 |  |
| 70 | leave saved product | 41 |  | 17/20 | 85 | 661 |  |
| 71 | restart with a saved rate | 6707 |  | 74/139 | 77 | 333 | 1 errors; start 2993ms |
| 72 | verify saved rate after restart | 50 |  | 23/44 | 117 | 334 |  |
| 73 | dismiss update before saved product | 15 |  |  |  | 323 |  |
| 74 | open product from saved rates | 44 |  | 15/27 | 73 | 652 |  |
| 75 | remove saved rate | 42 |  | 6/14 | 48 | 655 |  |
| 76 | leave removed product | 40 |  | 16/26 | 61 | 655 |  |
| 77 | follow browse rates recovery | 6120 |  | 117/180 | 77 | 681 |  |
| 78 | start compare from rates | 15 | -24545 | 16/26 | 73 | 699 | boot js-start 798708, layout-mounted 799114, hydrated 800176, splash-hide 800176, cache-read 802313, core-ready 802361, market-core 802501, manifest 803826, resolved 804067, post-refresh-wait 804628, rows-prepared 861683, search-index-idle 861683, detail-filters-idle 861683, leading-requested 861683, last-intent 861683, last-pricing 862393, leading-scoped 867033, leading-page 867033, pricing-ready 868855, last-rows 868855, rates-ready 869936, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5369, filter-runs 2, filter-rows 36294, filter-yields 19, filter-ms 625, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 309 |
| 79 | enter selection mode | 47 |  | 10/15 | 48 | 704 |  |
| 80 | select first comparison rate | 43 |  | 10/16 | 48 | 709 |  |
| 81 | select second comparison rate | 41 |  | 10/16 | 69 | 715 |  |
| 82 | open two-rate comparison | 46 |  | 20/33 | 105 | 690 |  |
| 83 | return from two-rate comparison | 4584 |  | 41/63 | 73 | 802 |  |
| 84 | open savings profile | 17 | -20878 | 10/24 | 53 | 805 |  |
| 85 | open savings features | 41 |  | 20/24 | 150 | 608 |  |
| 86 | require Card access | 42 |  | 14/16 | 85 | 595 |  |
| 87 | require PayID | 8849 |  | 10/16 | 97 | 610 |  |
| 88 | require Unlimited transactions | 6689 |  | 13/15 | 117 | 664 |  |
| 89 | require Bill payment | 9015 |  | 10/16 | 69 | 735 |  |
| 90 | save four savings features | 9064 |  | 10/14 | 117 | 729 |  |
| 91 | open savings rate kinds | 50 |  | 20/22 | 150 | 722 |  |
| 92 | choose ongoing savings | 43 |  | 21/23 | 133 | 727 |  |
| 93 | reconcile saved savings matches | 16 |  | 36/62 | 69 | 740 |  |
| 94 | narrow saved accounts to an empty search | 4711 |  | 62/76 | 97 | 760 |  |
| 95 | reset empty savings view | 72 |  | 18/32 | 65 | 746 | 1 errors |
| 96 | open a priced matching account | 91 |  | 16/30 | 81 | 741 |  |
| 97 | restore audit profile | 16 | -22458 | 10/23 | 65 | 728 |  |
| 98 | clear audit requirements | 49 |  | 28/59 | 61 | 729 |  |
| 99 | leave savings profile | 8949 |  | 11/25 | 61 | 744 |  |
| 100 | restore home loans rates | 18 |  | 42/74 | 77 | 760 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(11852): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-25 15:08:56.085 E/australianrates( 4606): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 15:17:36.858 E/australianrates(11852): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-25 15:19:30.056 E/FrameTracker(11852): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	... 19 more
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at B3.h.doFrame(SourceFile:1)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.os.Handler.handleCallback(Handler.java:958)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.os.Looper.loop(Looper.java:294)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.os.Looper.loopOnce(Looper.java:205)
12-25 15:19:49.821 E/unknown:MountItemDispatcher(11852): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 71 restart with a saved rate
```
12-25 15:21:08.395 E/australianrates(14561): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-25 15:25:05.457 E/FrameTracker(14561): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 625 |
| TD | 9 / 73 | 9 / 560 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 296, bank response unavailable 16
Bank rate evidence within rate type and published term (CDR plus exact retail corroboration): value present 4094, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

