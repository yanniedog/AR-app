# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 2 slower**

- Friction: Nothing to read for 8.1 s on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.7 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "follow browse rates recovery" content 5.7 s to 11.0 s
- Slower: "return from two-rate comparison" content 2.4 s to 4.7 s

**Initial Rates readiness:** 56.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 17.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 26136 | +911 | 282/491 | 73 | 329 | 1 errors; start 3392ms |
| 2 | open Rates from Market | 67 | +9 | 284/499 | 69 | 431 |  |
| 3 | open product | 74 | -12 | 16/27 | 93 | 387 | boot js-start 68288, layout-mounted 69012, cache-read 69208, hydrated 69472, splash-hide 69472, manifest 70581, resolved 71457, core-fetched 81895, core-saved 83818, details-start 84466, details-fetched 90835, suitability-built 91914, post-refresh-wait 93614, rows-prepared 102023, search-index-idle 102023, detail-filters-idle 102023, leading-requested 102023, last-intent 102023, last-pricing 103258, details-saved 114058, leading-scoped 116627, leading-page 116627, refresh-done 121932, pricing-ready 123803, last-rows 123803, rates-ready 124283, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 185, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 17953, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 132, sort-runs 1, sort-rows 2122, sort-yields 2, sort-ms 65 |
| 4 | scroll product | 796 | +18 | 33/67 | 57 | 467 |  |
| 5 | scroll open fees and features | 795 | +82 | 24/64 | 48 | 441 |  |
| 6 | scroll open eligibility and constraints | 751 | -18 | 29/60 | 69 | 429 |  |
| 7 | scroll product sources | 754 | +31 | 48/91 | 69 | 519 |  |
| 8 | scroll past attributes to history | 735 | -85 | 34/74 | 61 | 539 |  |
| 9 | back to rates | 46 | -13 | 14/20 | 81 | 521 |  |
| 10 | scroll rates 1 | 759 | -2961 | 29/61 | 61 | 530 |  |
| 11 | scroll rates 2 | 770 | +15 | 28/45 | 73 | 525 |  |
| 12 | scroll rates back | 693 | +7 |  |  | 523 |  |
| 13 | restore rates list after scrolls | 14 | +2 | 14/26 | 48 | 545 |  |
| 14 | open lenders | 39 | +6 | 22/24 | 200 | 535 |  |
| 15 | scroll lenders | 836 | +49 | 21/25 | 113 | 532 |  |
| 16 | back from lenders | 39 | +2 | 6/8 | 121 | 544 |  |
| 17 | switch to savings and see a priced account | 42 | +8 | 29/47 | 65 | 557 |  |
| 18 | open savings published catalogue from rates | 48 | +11 | 23/35 | 77 | 552 |  |
| 19 | back from savings catalogue | 38 | +2 | 17/30 | 93 | 570 |  |
| 20 | switch to term deposits and see a priced offer | 47 | +13 | 54/113 | 69 | 579 |  |
| 21 | open td published catalogue from rates | 43 | +8 | 25/33 | 93 | 586 |  |
| 22 | back from td catalogue | 47 | +11 | 19/32 | 81 | 597 |  |
| 23 | switch to home loans | 40 | -2534 | 9/12 | 65 | 625 |  |
| 24 | open filters | 43 | +4 | 23/29 | 101 | 627 |  |
| 25 | close filters | 39 | +6 | 10/10 | 200 | 629 |  |
| 26 | open market from rates changes | 60 | +25 | 15/32 | 53 | 626 |  |
| 27 | return to rates after changes | 44 | +12 | 17/29 | 57 | 670 |  |
| 28 | open market | 43 | +5 | 13/26 | 65 | 666 |  |
| 29 | open bank behaviour | 42 | +10 | 22/35 | 97 | 658 |  |
| 30 | compare responses to cuts | 42 | +7 | 7/15 | 46 | 655 |  |
| 31 | return from bank behaviour | 41 | +7 | 21/31 | 77 | 681 |  |
| 32 | open bank response fact sheet | 46 | +9 | 33/71 | 65 | 650 |  |
| 33 | verify and dismiss native bank response share | 15 | +3 | 9/15 | 150 | 662 |  |
| 34 | return from bank response fact sheet | 39 | +8 | 11/23 | 65 | 690 |  |
| 35 | open rba | 2484 | -75 | 51/85 | 65 | 675 |  |
| 36 | scroll rba | 788 | -18 | 25/64 | 57 | 678 |  |
| 37 | back from rba | 43 | +8 | 8/20 | 48 | 706 |  |
| 38 | collapse market movers before sharing | 44 | +8 | 8/12 | 57 | 693 |  |
| 39 | collapse customer benefit before sharing | 34 | +3 | 7/15 | 40 | 689 |  |
| 40 | verify and dismiss native Market changes share | 15 | +3 | 19/39 | 61 | 682 |  |
| 41 | scroll market | 761 | +20 | 25/51 | 65 | 681 |  |
| 42 | open saved | 52 | +18 | 10/21 | 61 | 683 |  |
| 43 | return to rates | 43 | +7 | 16/36 | 48 | 664 |  |
| 44 | verify Income Plus rate history | 132 | +37 | 184/353 | 65 | 259 | 1 errors |
| 45 | start category switch | 19 | +2 | 58/103 | 73 | 291 |  |
| 46 | open term deposits | 38 | 0 | 54/93 | 73 | 380 | boot js-start 437802, layout-mounted 438226, hydrated 438528, cache-read 439823, core-ready 440369, splash-hide 440559, manifest 442920, resolved 443301, details-cache-read 450538, suitability-built 450540, post-refresh-wait 450743, rows-prepared 456571, search-index-idle 456571, detail-filters-idle 456571, leading-requested 456571, last-intent 456571, last-pricing 456853, leading-scoped 459368, leading-page 459368, pricing-ready 464145, last-rows 464145, rates-ready 464543, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 140, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6663, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 160, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 18 |
| 47 | verify term deposit rates | 771 | +66 | 27/61 | 57 | 394 |  |
| 48 | inspect term deposit quote | 47 | -6740 | 24/50 | 85 | 420 |  |
| 49 | return from term deposit quote | 44 | +8 | 12/25 | 69 | 413 |  |
| 50 | restore home loans | 51 | +12 | 15/29 | 61 | 453 |  |
| 51 | start search from rates | 16 | +3 | 16/23 | 57 | 471 |  |
| 52 | open savings search | 47 | -1 | 41/71 | 61 | 460 |  |
| 53 | inspect savings quote | 48 | +15 | 27/51 | 69 | 462 |  |
| 54 | return from savings quote | 50 | +9 | 14/23 | 69 | 459 |  |
| 55 | search Macquarie | 99 | +32 | 50/67 | 133 | 476 |  |
| 56 | verify Macquarie result | 16 | +3 | 11/15 | 16 | 467 | 2 errors |
| 57 | clear query and restore results | 46 | +9 | 21/32 | 77 | 482 |  |
| 58 | return from savings search | 39 | +6 | 10/19 | 57 | 486 |  |
| 59 | start filter rollback | 16 | 0 | 14/28 | 61 | 503 | 29 errors |
| 60 | open mortgage filter draft | 39 | -2 | 22/25 | 200 | 496 |  |
| 61 | select fixed in draft | 47 | +14 | 12/13 | 89 | 493 |  |
| 62 | discard unsaved filter draft | 41 | +11 | 7/9 | 150 | 495 |  |
| 63 | verify fixed was not applied | 45 | +8 | 20/26 | 109 | 503 |  |
| 64 | close verified filter draft | 37 | +6 | 9/10 | 200 | 502 |  |
| 65 | start save from rates | 15 | +3 | 1/1 | 18 | 501 |  |
| 66 | open unsaved rate | 47 | +13 | 14/29 | 69 | 521 |  |
| 67 | save a rate | 44 | -2 | 22/23 | 200 | 515 |  |
| 68 | keep alerts off | 36 | +5 | 4/5 | 200 | 514 |  |
| 69 | leave saved product | 43 | +7 | 15/24 | 61 | 521 |  |
| 70 | restart with a saved rate | 5225 | +1256 | 37/70 | 150 | 264 | 1 errors; start 4872ms |
| 71 | verify saved rate after restart | 57 | +24 | 16/43 | 85 | 226 |  |
| 72 | dismiss update before saved product | 15 | +3 |  |  | 318 |  |
| 73 | open product from saved rates | 65 | +32 | 149/309 | 65 | 343 |  |
| 74 | remove saved rate | 44 | -6644 | 6/15 | 46 | 340 |  |
| 75 | leave removed product | 47 | +12 | 5/11 | 57 | 354 |  |
| 76 | follow browse rates recovery | 4414 | +4379 | 68/138 | 69 | 414 |  |
| 77 | start compare from rates | 15 | +2 | 15/22 | 61 | 457 | boot js-start 587286, layout-mounted 587739, hydrated 588109, cache-read 589545, core-ready 590084, splash-hide 590138, manifest 591619, resolved 592144, post-refresh-wait 592206, details-cache-read 632299, suitability-built 632300, rows-prepared 648443, search-index-idle 648443, detail-filters-idle 648443, leading-requested 648443, last-intent 648443, last-pricing 649372, leading-scoped 651749, leading-page 651749, pricing-ready 657362, last-rows 657362, rates-ready 657711, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 149, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7256, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 129, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 78 | enter selection mode | 44 | +8 | 9/15 | 61 | 482 |  |
| 79 | select first comparison rate | 44 | +7 | 8/13 | 53 | 471 |  |
| 80 | select second comparison rate | 49 | +18 | 6/12 | 65 | 471 |  |
| 81 | open two-rate comparison | 48 | -4508 | 19/33 | 101 | 495 |  |
| 82 | return from two-rate comparison | 2346 | +2315 | 19/31 | 81 | 502 |  |
| 83 | open savings profile | 13 | +2 | 11/26 | 65 | 486 |  |
| 84 | open savings features | 44 | +8 | 22/25 | 200 | 482 |  |
| 85 | require Card access | 46 | +17 | 12/15 | 85 | 513 |  |
| 86 | require PayID | 8923 | +200 | 13/15 | 65 | 505 |  |
| 87 | require Unlimited transactions | 40 | +6 | 12/14 | 61 | 519 |  |
| 88 | require Bill payment | 8911 | +219 | 13/16 | 73 | 531 |  |
| 89 | save four savings features | 49 | +19 | 14/17 | 89 | 549 |  |
| 90 | open savings rate kinds | 8862 | -2022 | 18/26 | 150 | 534 |  |
| 91 | choose ongoing savings | 32 | -6 | 14/18 | 73 | 537 |  |
| 92 | reconcile saved savings matches | 4558 | +221 | 30/54 | 69 | 570 |  |
| 93 | narrow saved accounts to an empty search | 112 | +79 | 83/97 | 150 | 564 |  |
| 94 | reset empty savings view | 38 | +8 | 17/23 | 65 | 564 |  |
| 95 | open a priced matching account | 41 | +8 | 21/37 | 73 | 568 | 1 errors |
| 96 | restore audit profile | 13 | +2 | 12/27 | 57 | 565 |  |
| 97 | clear audit requirements | 51 | +22 | 27/58 | 57 | 568 |  |
| 98 | leave savings profile | 8825 | -2008 | 10/25 | 65 | 598 |  |
| 99 | restore home loans rates | 17 | +4 | 61/102 | 69 | 586 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11042): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:08:57.726 E/australianrates( 4944): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:15:07.578 E/australianrates(11042): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:16:39.024 E/FrameTracker(11042): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 12:16:40.999 E/FrameTracker(11042): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	... 19 more
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at B3.h.doFrame(SourceFile:1)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:16:51.130 E/unknown:MountItemDispatcher(11042): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:17:37.465 E/australianrates(13196): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:20:47.010 E/FrameTracker(13196): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 332, bank response unavailable 12
CDR values within rate type and published term: value present 4906, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

