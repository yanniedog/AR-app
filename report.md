# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 10 friction, 52 slower**

- Friction: Nothing to read for 7.2 s on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.5 s after "remove saved rate"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.7 s after "leave savings profile"
- Slower: Dropped frames 48% to 66% on "open app"
- Slower: Dropped frames 44% to 69% on "open Rates from Market"
- Slower: "open Rates from Market" content 4.3 s to 19.2 s
- Slower: Dropped frames 33% to 49% on "scroll product"
- Slower: Dropped frames 25% to 54% on "scroll open fees and features"
- Slower: Dropped frames 31% to 53% on "scroll open eligibility and constraints"
- Slower: Dropped frames 38% to 55% on "scroll product sources"
- Slower: Dropped frames 38% to 57% on "scroll past attributes to history"
- Slower: Dropped frames 44% to 61% on "back to rates"
- Slower: Dropped frames 41% to 65% on "scroll rates 1"
- Slower: Dropped frames 33% to 66% on "scroll rates 2"
- Slower: Dropped frames 41% to 66% on "switch to savings and see a priced account"
- Slower: Dropped frames 48% to 69% on "back from savings catalogue"
- Slower: Dropped frames 42% to 65% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 43% to 61% on "back from td catalogue"
- Slower: Dropped frames 35% to 52% on "open market from rates changes"
- Slower: Dropped frames 28% to 47% on "open market"
- Slower: Dropped frames 50% to 70% on "return from bank behaviour"
- Slower: Dropped frames 44% to 62% on "open bank response fact sheet"
- Slower: Dropped frames 54% to 86% on "open rba"
- Slower: Dropped frames 29% to 50% on "scroll rba"
- Slower: Dropped frames 30% to 48% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 35% to 56% on "scroll market"
- Slower: Dropped frames 32% to 57% on "return to rates"
- Slower: Dropped frames 43% to 63% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 9.2 s to 13.9 s
- Slower: Dropped frames 43% to 64% on "start category switch"
- Slower: Dropped frames 43% to 59% on "open term deposits"
- Slower: Dropped frames 36% to 64% on "verify term deposit rates"
- Slower: Dropped frames 38% to 55% on "inspect term deposit quote"
- Slower: "inspect term deposit quote" content 3.2 s to 9.2 s
- Slower: Dropped frames 36% to 67% on "return from term deposit quote"
- Slower: Dropped frames 37% to 64% on "restore home loans"
- Slower: "restore home loans" content 2.6 s to 4.6 s
- Slower: "start search from rates" content 0.0 s to 3.1 s
- Slower: Dropped frames 44% to 67% on "open savings search"
- Slower: Dropped frames 50% to 66% on "inspect savings quote"
- Slower: Dropped frames 36% to 56% on "return from savings quote"
- Slower: Dropped frames 63% to 79% on "search Macquarie"
- Slower: Dropped frames 61% to 77% on "clear query and restore results"
- Slower: Dropped frames 40% to 63% on "start filter rollback"
- Slower: Dropped frames 38% to 57% on "leave saved product"
- Slower: Dropped frames 43% to 62% on "restart with a saved rate"
- Slower: "remove saved rate" content 2.3 s to 8.7 s
- Slower: "remove saved rate" reaction from 2.3 s to at least 4.5 s
- Slower: Dropped frames 44% to 67% on "follow browse rates recovery"
- Slower: "start compare from rates" content 0.0 s to 2.8 s
- Slower: Dropped frames 44% to 63% on "open two-rate comparison"
- Slower: Dropped frames 44% to 65% on "return from two-rate comparison"
- Slower: Dropped frames 25% to 48% on "open savings profile"
- Slower: Dropped frames 26% to 48% on "restore audit profile"
- Slower: Dropped frames 46% to 66% on "restore home loans rates"

**Initial Rates readiness:** 117.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 19.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 25225 | +7784 | 288/435 | 81 | 317 | 1 errors; start 3219ms |
| 2 | open Rates from Market | 58 | +26 | 330/477 | 85 | 408 |  |
| 3 | open product | 86 | -2 | 16/24 | 150 | 456 |  |
| 4 | scroll product | 778 | +14 | 34/69 | 65 | 446 |  |
| 5 | scroll open fees and features | 713 | +3 | 31/57 | 65 | 416 |  |
| 6 | scroll open eligibility and constraints | 769 | +42 | 30/57 | 61 | 408 |  |
| 7 | scroll product sources | 723 | -47 | 46/84 | 77 | 460 |  |
| 8 | scroll past attributes to history | 820 | +82 | 33/58 | 69 | 525 |  |
| 9 | back to rates | 59 | +15 | 14/23 | 61 | 495 |  |
| 10 | scroll rates 1 | 3720 | +2950 | 37/57 | 77 | 512 | boot js-start 75964, layout-mounted 76679, cache-read 76802, hydrated 76982, splash-hide 76982, manifest 78012, resolved 78781, core-fetched 89566, core-saved 90804, details-start 91232, details-fetched 96330, suitability-built 97933, post-refresh-wait 99474, rows-prepared 108879, search-index-idle 108879, detail-filters-idle 108879, leading-requested 108879, last-intent 108879, last-pricing 109978, details-saved 120955, leading-scoped 124930, leading-page 124930, refresh-done 133693, pricing-ready 192548, last-rows 192548, rates-ready 192990, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 313, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 28574, filter-runs 2, filter-rows 37601, filter-yields 9, filter-ms 175, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 24 |
| 11 | scroll rates 2 | 755 | +25 | 27/41 | 81 | 532 |  |
| 12 | scroll rates back | 686 | -3 |  |  | 533 |  |
| 13 | restore rates list after scrolls | 12 | +2 | 23/44 | 65 | 549 |  |
| 14 | open lenders | 33 | +5 | 21/25 | 200 | 536 |  |
| 15 | scroll lenders | 787 | -38 | 21/23 | 133 | 535 |  |
| 16 | back from lenders | 37 | +11 | 7/8 | 113 | 544 |  |
| 17 | switch to savings and see a priced account | 34 | +3 | 33/50 | 81 | 558 |  |
| 18 | open savings published catalogue from rates | 37 | +10 | 22/35 | 97 | 555 |  |
| 19 | back from savings catalogue | 36 | +2 | 20/29 | 101 | 567 |  |
| 20 | switch to term deposits and see a priced offer | 34 | +5 | 66/102 | 69 | 583 |  |
| 21 | open td published catalogue from rates | 35 | +7 | 25/39 | 85 | 588 |  |
| 22 | back from td catalogue | 36 | +6 | 20/33 | 93 | 596 |  |
| 23 | switch to home loans | 2574 | +2543 | 10/14 | 61 | 631 |  |
| 24 | open filters | 39 | +7 | 20/25 | 129 | 626 |  |
| 25 | close filters | 33 | +7 | 8/9 | 121 | 628 |  |
| 26 | open market from rates changes | 35 | 0 | 17/33 | 48 | 627 |  |
| 27 | return to rates after changes | 32 | +7 | 19/38 | 53 | 668 |  |
| 28 | open market | 38 | +7 | 14/30 | 61 | 644 |  |
| 29 | open bank behaviour | 32 | +6 | 21/35 | 125 | 658 |  |
| 30 | compare responses to cuts | 35 | +3 | 8/15 | 46 | 654 |  |
| 31 | return from bank behaviour | 34 | +1 | 19/27 | 121 | 673 |  |
| 32 | open bank response fact sheet | 37 | +8 | 37/60 | 81 | 658 |  |
| 33 | verify and dismiss native bank response share | 12 | +2 | 14/20 | 200 | 653 |  |
| 34 | return from bank response fact sheet | 31 | -1 | 14/24 | 65 | 681 |  |
| 35 | open rba | 2559 | +35 | 71/83 | 65 | 661 |  |
| 36 | scroll rba | 806 | +97 | 30/60 | 61 | 663 |  |
| 37 | back from rba | 35 | +5 | 10/19 | 57 | 687 |  |
| 38 | collapse market movers before sharing | 36 | +4 | 7/13 | 57 | 679 |  |
| 39 | collapse customer benefit before sharing | 31 | +4 | 8/14 | 65 | 672 |  |
| 40 | verify and dismiss native Market changes share | 12 | -5 | 23/48 | 61 | 662 |  |
| 41 | scroll market | 741 | +28 | 23/41 | 73 | 662 |  |
| 42 | open saved | 34 | +2 | 11/19 | 57 | 666 |  |
| 43 | return to rates | 36 | +7 | 20/35 | 65 | 700 |  |
| 44 | verify Income Plus rate history | 95 | +28 | 193/308 | 77 | 251 | 1 errors |
| 45 | start category switch | 17 | +6 | 70/110 | 85 | 314 |  |
| 46 | open term deposits | 38 | +6 | 59/100 | 65 | 360 | boot js-start 442537, layout-mounted 443236, hydrated 443895, cache-read 444566, core-ready 445233, splash-hide 445439, manifest 447918, resolved 448472, details-cache-read 455217, suitability-built 455218, post-refresh-wait 455396, rows-prepared 461053, search-index-idle 461053, detail-filters-idle 461053, leading-requested 461053, last-intent 461053, last-pricing 461603, leading-scoped 464380, leading-page 464380, pricing-ready 470369, last-rows 470369, rates-ready 472584, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 151, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 3, pricing-scope-ms 8481, filter-ms 514, sort-runs 1, sort-rows 3058, sort-yields 6, sort-ms 274 |
| 47 | verify term deposit rates | 705 | -34 | 18/28 | 69 | 396 |  |
| 48 | inspect term deposit quote | 6787 | +6753 | 16/29 | 150 | 400 |  |
| 49 | return from term deposit quote | 36 | -4 | 16/24 | 69 | 400 |  |
| 50 | restore home loans | 39 | +11 | 54/84 | 73 | 437 |  |
| 51 | start search from rates | 13 | +2 | 16/29 | 53 | 456 |  |
| 52 | open savings search | 48 | +20 | 39/58 | 77 | 464 |  |
| 53 | inspect savings quote | 33 | +2 | 33/50 | 85 | 465 |  |
| 54 | return from savings quote | 41 | +10 | 15/27 | 69 | 463 |  |
| 55 | search Macquarie | 67 | -146 | 63/80 | 125 | 479 |  |
| 56 | verify Macquarie result | 13 | +1 | 15/15 | 18 | 469 | 1 errors |
| 57 | clear query and restore results | 37 | +10 | 24/31 | 81 | 485 |  |
| 58 | return from savings search | 33 | +2 | 15/22 | 53 | 488 |  |
| 59 | start filter rollback | 16 | +6 | 19/30 | 57 | 505 | 29 errors |
| 60 | open mortgage filter draft | 41 | +8 | 22/27 | 250 | 535 |  |
| 61 | select fixed in draft | 33 | +2 | 9/12 | 150 | 490 |  |
| 62 | discard unsaved filter draft | 30 | +5 | 4/7 | 133 | 491 |  |
| 63 | verify fixed was not applied | 37 | +4 | 23/27 | 150 | 494 |  |
| 64 | close verified filter draft | 31 | +5 | 9/10 | 125 | 493 |  |
| 65 | start save from rates | 12 | +2 | 1/1 | 16 | 490 |  |
| 66 | open unsaved rate | 34 | +7 | 16/29 | 77 | 501 |  |
| 67 | save a rate | 46 | +4 | 21/22 | 200 | 493 |  |
| 68 | keep alerts off | 31 | +6 | 4/5 | 113 | 493 |  |
| 69 | leave saved product | 36 | +6 | 13/23 | 73 | 497 |  |
| 70 | restart with a saved rate | 3969 | -63 | 36/58 | 97 | 263 | 1 errors; start 3720ms |
| 71 | verify saved rate after restart | 33 | +6 | 22/47 | 150 | 226 |  |
| 72 | dismiss update before saved product | 12 | +1 |  |  | 312 |  |
| 73 | open product from saved rates | 33 | +7 | 153/260 | 73 | 384 |  |
| 74 | remove saved rate | 6688 | +6662 | 7/15 | 48 | 403 |  |
| 75 | leave removed product | 35 | +4 | 6/11 | 69 | 396 |  |
| 76 | follow browse rates recovery | 35 | -4269 | 80/119 | 77 | 416 |  |
| 77 | start compare from rates | 13 | -2 | 18/33 | 73 | 451 | boot js-start 593350, layout-mounted 593540, hydrated 593541, cache-read 594694, core-ready 595337, splash-hide 595393, manifest 596370, resolved 597039, post-refresh-wait 597518, details-cache-read 636499, suitability-built 636500, rows-prepared 653582, search-index-idle 653582, detail-filters-idle 653582, leading-requested 653582, last-intent 653582, last-pricing 654541, leading-scoped 656726, leading-page 656726, pricing-ready 663253, last-rows 663253, rates-ready 663648, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 155, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7952, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 150, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 22 |
| 78 | enter selection mode | 36 | -8 | 8/14 | 65 | 472 |  |
| 79 | select first comparison rate | 37 | +11 | 8/16 | 57 | 475 |  |
| 80 | select second comparison rate | 31 | +6 | 10/16 | 73 | 482 |  |
| 81 | open two-rate comparison | 4556 | +112 | 20/32 | 133 | 488 |  |
| 82 | return from two-rate comparison | 31 | -2 | 20/31 | 81 | 492 |  |
| 83 | open savings profile | 11 | +1 | 13/27 | 53 | 493 |  |
| 84 | open savings features | 36 | +12 | 19/22 | 200 | 487 |  |
| 85 | require Card access | 29 | -16 | 12/14 | 85 | 494 |  |
| 86 | require PayID | 8723 | -30 | 13/15 | 105 | 522 |  |
| 87 | require Unlimited transactions | 34 | -11 | 10/15 | 85 | 522 |  |
| 88 | require Bill payment | 8692 | +59 | 13/16 | 77 | 541 |  |
| 89 | save four savings features | 30 | -9 | 8/13 | 125 | 534 |  |
| 90 | open savings rate kinds | 10884 | -33 | 21/23 | 150 | 534 |  |
| 91 | choose ongoing savings | 38 | +4 | 14/19 | 101 | 535 |  |
| 92 | reconcile saved savings matches | 4337 | +2117 | 37/64 | 77 | 565 |  |
| 93 | narrow saved accounts to an empty search | 33 | -35 | 92/108 | 133 | 561 |  |
| 94 | reset empty savings view | 30 | -9 | 20/32 | 69 | 559 |  |
| 95 | open a priced matching account | 33 | 0 | 22/39 | 65 | 563 | 1 errors |
| 96 | restore audit profile | 11 | +1 | 12/25 | 69 | 560 |  |
| 97 | clear audit requirements | 29 | +3 | 29/61 | 77 | 561 |  |
| 98 | leave savings profile | 10833 | +2250 | 12/25 | 65 | 582 |  |
| 99 | restore home loans rates | 13 | +1 | 67/102 | 77 | 590 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(10894): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 7622 for commandId: blur
```

## Errors

### 1 open app
```
12-12 09:52:30.652 E/australianrates( 5408): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 09:58:37.481 E/australianrates(10894): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 10:00:13.780 E/FrameTracker(10894): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	... 19 more
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at B3.h.doFrame(SourceFile:1)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.os.Looper.loop(Looper.java:294)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 10:00:23.732 E/unknown:MountItemDispatcher(10894): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 10:01:09.200 E/australianrates(13051): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 10:04:22.032 E/FrameTracker(13051): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 8 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 6 / 84 | 6 / 591 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 326, bank response unavailable 15
CDR values within rate type and published term: value present 4852, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 24, source payment unverified 572, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

