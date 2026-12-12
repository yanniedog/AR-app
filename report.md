# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 1 slower**

- Friction: Nothing to read for 7.9 s on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 6.4 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: "select second comparison rate" content 2.5 s to 6.9 s

**Initial Rates readiness:** 102.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 8.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 23732 | -1493 | 219/400 | 73 | 328 | 1 errors; start 3996ms |
| 2 | open Rates from Market | 40 | -18 | 107/193 | 73 | 378 |  |
| 3 | open product | 36 | -50 | 13/27 | 97 | 456 |  |
| 4 | scroll product | 782 | +4 | 24/65 | 61 | 434 |  |
| 5 | scroll open fees and features | 712 | -1 | 21/66 | 53 | 406 |  |
| 6 | scroll open eligibility and constraints | 748 | -21 | 22/63 | 57 | 396 |  |
| 7 | scroll product sources | 754 | +31 | 42/99 | 61 | 487 |  |
| 8 | scroll past attributes to history | 757 | -63 | 27/59 | 65 | 520 |  |
| 9 | back to rates | 42 | -17 | 15/23 | 65 | 489 |  |
| 10 | scroll rates 1 | 3391 | -329 | 41/74 | 65 | 521 | boot js-start 69482, layout-mounted 70081, cache-read 70371, hydrated 70592, splash-hide 70592, manifest 71692, resolved 72702, core-fetched 80739, core-saved 82150, details-start 82640, details-fetched 88504, suitability-built 89610, post-refresh-wait 91191, rows-prepared 99529, search-index-idle 99529, detail-filters-idle 99529, leading-requested 99529, last-intent 99529, last-pricing 100317, leading-scoped 104763, leading-page 104763, details-saved 110065, refresh-done 113914, pricing-ready 171293, last-rows 171293, rates-ready 171632, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 284, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 18863, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 122, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 17 |
| 11 | scroll rates 2 | 781 | +26 | 21/46 | 53 | 516 |  |
| 12 | scroll rates back | 682 | -4 |  |  | 514 |  |
| 13 | restore rates list after scrolls | 12 | 0 | 18/44 | 48 | 543 |  |
| 14 | open lenders | 31 | -2 | 21/25 | 150 | 534 |  |
| 15 | scroll lenders | 853 | +66 | 23/25 | 129 | 533 |  |
| 16 | back from lenders | 29 | -8 | 6/8 | 93 | 539 |  |
| 17 | switch to savings and see a priced account | 35 | +1 | 29/64 | 65 | 546 |  |
| 18 | open savings published catalogue from rates | 50 | +13 | 22/40 | 85 | 552 |  |
| 19 | back from savings catalogue | 28 | -8 | 18/32 | 85 | 568 |  |
| 20 | switch to term deposits and see a priced offer | 34 | 0 | 47/105 | 65 | 580 |  |
| 21 | open td published catalogue from rates | 35 | 0 | 19/41 | 69 | 584 |  |
| 22 | back from td catalogue | 30 | -6 | 17/35 | 77 | 599 |  |
| 23 | switch to home loans | 29 | -2545 | 7/15 | 48 | 627 |  |
| 24 | open filters | 29 | -10 | 20/27 | 101 | 626 |  |
| 25 | close filters | 31 | -2 | 8/11 | 101 | 629 |  |
| 26 | open market from rates changes | 28 | -7 | 11/32 | 46 | 626 |  |
| 27 | return to rates after changes | 29 | -3 | 18/35 | 69 | 671 |  |
| 28 | open market | 34 | -4 | 12/30 | 48 | 670 |  |
| 29 | open bank behaviour | 33 | +1 | 18/37 | 121 | 666 |  |
| 30 | compare responses to cuts | 30 | -5 | 5/15 | 38 | 664 |  |
| 31 | return from bank behaviour | 40 | +6 | 19/33 | 81 | 683 |  |
| 32 | open bank response fact sheet | 34 | -3 | 31/61 | 65 | 675 |  |
| 33 | verify and dismiss native bank response share | 10 | -2 | 8/13 | 150 | 669 |  |
| 34 | return from bank response fact sheet | 35 | +4 | 12/23 | 69 | 696 |  |
| 35 | open rba | 2347 | -212 | 38/74 | 48 | 685 |  |
| 36 | scroll rba | 826 | +20 | 22/66 | 53 | 633 |  |
| 37 | back from rba | 34 | -1 | 9/20 | 65 | 643 |  |
| 38 | collapse market movers before sharing | 37 | +1 | 5/14 | 40 | 640 |  |
| 39 | collapse customer benefit before sharing | 30 | -1 | 6/15 | 44 | 627 |  |
| 40 | verify and dismiss native Market changes share | 11 | -1 | 25/65 | 53 | 618 |  |
| 41 | scroll market | 783 | +42 | 24/45 | 61 | 617 |  |
| 42 | open saved | 32 | -2 | 7/20 | 48 | 619 |  |
| 43 | return to rates | 39 | +3 | 15/34 | 57 | 645 |  |
| 44 | verify Income Plus rate history | 53 | -42 | 171/359 | 65 | 258 | 1 errors |
| 45 | start category switch | 11 | -6 | 45/89 | 85 | 316 |  |
| 46 | open term deposits | 36 | -2 | 71/140 | 65 | 377 | boot js-start 414965, layout-mounted 415737, hydrated 416296, cache-read 416873, core-ready 417411, splash-hide 417611, manifest 420001, resolved 420558, details-cache-read 427378, suitability-built 427378, post-refresh-wait 427568, rows-prepared 433162, search-index-idle 433162, detail-filters-idle 433162, leading-requested 433162, last-intent 433162, last-pricing 433411, leading-scoped 435613, leading-page 435613, pricing-ready 439905, last-rows 439905, rates-ready 440344, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 126, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5760, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 182, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 45 |
| 47 | verify term deposit rates | 746 | +41 | 25/58 | 61 | 417 |  |
| 48 | inspect term deposit quote | 35 | -6752 | 30/62 | 65 | 425 |  |
| 49 | return from term deposit quote | 32 | -4 | 12/27 | 57 | 419 |  |
| 50 | restore home loans | 35 | -4 | 13/27 | 53 | 441 |  |
| 51 | start search from rates | 13 | 0 | 15/32 | 65 | 486 |  |
| 52 | open savings search | 34 | -14 | 38/74 | 69 | 471 |  |
| 53 | inspect savings quote | 32 | -1 | 23/52 | 53 | 475 |  |
| 54 | return from savings quote | 30 | -11 | 10/26 | 61 | 470 |  |
| 55 | search Macquarie | 37 | -30 | 69/102 | 150 | 491 |  |
| 56 | verify Macquarie result | 14 | +1 | 15/15 | 16 | 480 | 2 errors |
| 57 | clear query and restore results | 34 | -3 | 24/44 | 61 | 494 |  |
| 58 | return from savings search | 39 | +6 | 12/22 | 48 | 498 |  |
| 59 | start filter rollback | 12 | -4 | 13/27 | 48 | 513 | 29 errors |
| 60 | open mortgage filter draft | 37 | -4 | 20/25 | 200 | 509 |  |
| 61 | select fixed in draft | 36 | +3 | 12/14 | 125 | 506 |  |
| 62 | discard unsaved filter draft | 29 | -1 | 7/9 | 150 | 508 |  |
| 63 | verify fixed was not applied | 34 | -3 | 28/31 | 117 | 511 |  |
| 64 | close verified filter draft | 39 | +8 | 8/9 | 150 | 511 |  |
| 65 | start save from rates | 13 | +1 | 1/1 | 25 | 508 |  |
| 66 | open unsaved rate | 39 | +5 | 15/31 | 69 | 522 |  |
| 67 | save a rate | 38 | -8 | 19/21 | 250 | 516 |  |
| 68 | keep alerts off | 29 | -2 | 6/7 | 89 | 515 |  |
| 69 | leave saved product | 30 | -6 | 11/26 | 77 | 520 |  |
| 70 | restart with a saved rate | 3159 | -810 | 40/74 | 77 | 247 | 1 errors; start 2982ms |
| 71 | verify saved rate after restart | 34 | +1 | 18/36 | 129 | 208 |  |
| 72 | dismiss update before saved product | 21 | +9 |  |  | 317 |  |
| 73 | open product from saved rates | 40 | +7 | 134/265 | 61 | 399 |  |
| 74 | remove saved rate | 4540 | -2148 | 5/15 | 34 | 417 |  |
| 75 | leave removed product | 39 | +4 | 4/10 | 81 | 401 |  |
| 76 | follow browse rates recovery | 39 | +4 | 64/135 | 65 | 423 |  |
| 77 | start compare from rates | 15 | +2 | 14/24 | 53 | 453 | boot js-start 558424, layout-mounted 558590, hydrated 558590, cache-read 559539, core-ready 560058, splash-hide 560102, manifest 561319, resolved 561905, post-refresh-wait 561984, details-cache-read 600077, suitability-built 600078, rows-prepared 614804, search-index-idle 614804, detail-filters-idle 614804, leading-requested 614804, last-intent 614804, last-pricing 615769, leading-scoped 617985, leading-page 617985, pricing-ready 622856, last-rows 622856, rates-ready 623585, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 138, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6402, filter-runs 2, filter-rows 37601, filter-yields 17, filter-ms 302, sort-runs 1, sort-rows 2122, sort-yields 4, sort-ms 202 |
| 78 | enter selection mode | 36 | 0 | 9/15 | 53 | 463 |  |
| 79 | select first comparison rate | 38 | +1 | 8/13 | 65 | 478 |  |
| 80 | select second comparison rate | 4367 | +4336 | 7/16 | 44 | 484 |  |
| 81 | open two-rate comparison | 38 | -4518 | 15/33 | 129 | 495 |  |
| 82 | return from two-rate comparison | 38 | +7 | 21/34 | 73 | 493 |  |
| 83 | open savings profile | 12 | +1 | 11/25 | 65 | 495 |  |
| 84 | open savings features | 49 | +13 | 22/25 | 150 | 489 |  |
| 85 | require Card access | 31 | +2 | 9/14 | 57 | 495 |  |
| 86 | require PayID | 8714 | -9 | 10/14 | 69 | 540 |  |
| 87 | require Unlimited transactions | 31 | -3 | 11/15 | 69 | 517 |  |
| 88 | require Bill payment | 8554 | -138 | 13/16 | 61 | 529 |  |
| 89 | save four savings features | 32 | +2 | 12/15 | 133 | 525 |  |
| 90 | open savings rate kinds | 8643 | -2241 | 23/27 | 129 | 542 |  |
| 91 | choose ongoing savings | 39 | +1 | 17/23 | 77 | 543 |  |
| 92 | reconcile saved savings matches | 4413 | +76 | 32/69 | 65 | 556 |  |
| 93 | narrow saved accounts to an empty search | 138 | +105 | 85/117 | 125 | 568 |  |
| 94 | reset empty savings view | 33 | +3 | 21/32 | 65 | 552 |  |
| 95 | open a priced matching account | 29 | -4 | 17/36 | 65 | 556 | 1 errors |
| 96 | restore audit profile | 10 | -1 | 11/29 | 57 | 552 |  |
| 97 | clear audit requirements | 27 | -2 | 21/65 | 61 | 553 |  |
| 98 | leave savings profile | 8599 | -2234 | 11/27 | 53 | 575 |  |
| 99 | restore home loans rates | 13 | 0 | 45/83 | 77 | 581 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11387): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8598 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:18:34.447 E/australianrates( 5318): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:24:20.894 E/australianrates(11387): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:25:48.068 E/FrameTracker(11387): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 12:25:50.178 E/FrameTracker(11387): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	... 19 more
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at B3.h.doFrame(SourceFile:1)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:26:00.302 E/unknown:MountItemDispatcher(11387): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:26:45.186 E/australianrates(13549): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:29:47.921 E/FrameTracker(13549): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 331, bank response unavailable 13
CDR values within rate type and published term: value present 4865, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 579, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- Bank of Sydney · GBP Term Deposit · 5 gaps · P2M 5000–49999, P12M 5000–49999, P3M 50000–99999, P6M 50000–99999, P1M 50000–99999
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

