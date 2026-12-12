# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 9 slower**

- Friction: Nothing to read for 7.4 s on "open app"
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 8.7 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: Dropped frames 48% to 63% on "scroll rates 1"
- Slower: Dropped frames 84% to 100% on "scroll lenders"
- Slower: Dropped frames 48% to 74% on "return from bank response fact sheet"
- Slower: "inspect term deposit quote" content 3.2 s to 8.3 s
- Slower: "restore home loans" content 2.7 s to 4.6 s
- Slower: "start search from rates" content 0.0 s to 3.0 s
- Slower: "remove saved rate" content 2.4 s to 6.8 s
- Slower: "open two-rate comparison" content 3.3 s to 7.1 s
- Slower: Dropped frames 40% to 58% on "leave savings profile"

**Initial Rates readiness:** 110.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 10.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 26136 | 0 | 322/492 | 81 | 330 | 1 errors; start 4007ms |
| 2 | open Rates from Market | 92 | +25 | 156/241 | 77 | 409 |  |
| 3 | open product | 102 | +28 | 18/25 | 121 | 444 |  |
| 4 | scroll product | 774 | -22 | 34/68 | 73 | 425 |  |
| 5 | scroll open fees and features | 761 | -34 | 28/58 | 65 | 386 |  |
| 6 | scroll open eligibility and constraints | 746 | -5 | 28/58 | 61 | 386 |  |
| 7 | scroll product sources | 736 | -18 | 43/83 | 77 | 475 |  |
| 8 | scroll past attributes to history | 788 | +53 | 14/29 | 65 | 486 |  |
| 9 | back to rates | 34 | -12 | 14/22 | 61 | 487 |  |
| 10 | scroll rates 1 | 3302 | +2543 | 43/68 | 69 | 509 | boot js-start 76400, layout-mounted 76844, cache-read 77093, hydrated 77322, splash-hide 77322, manifest 78497, resolved 79308, core-fetched 91495, core-saved 93170, details-start 93662, details-fetched 98994, suitability-built 100415, post-refresh-wait 101703, rows-prepared 109926, search-index-idle 109926, detail-filters-idle 109926, leading-requested 109926, last-intent 109926, last-pricing 110436, leading-scoped 117560, leading-page 117560, details-saved 121022, refresh-done 127961, pricing-ready 186846, last-rows 186846, rates-ready 187250, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 273, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 22533, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 154, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 25 |
| 11 | scroll rates 2 | 809 | +39 | 22/40 | 89 | 515 |  |
| 12 | scroll rates back | 682 | -11 |  |  | 511 |  |
| 13 | restore rates list after scrolls | 12 | -2 | 25/42 | 69 | 542 |  |
| 14 | open lenders | 33 | -6 | 22/26 | 200 | 529 |  |
| 15 | scroll lenders | 830 | -6 | 22/22 | 121 | 527 |  |
| 16 | back from lenders | 40 | +1 | 6/10 | 121 | 535 |  |
| 17 | switch to savings and see a priced account | 38 | -4 | 36/53 | 77 | 549 |  |
| 18 | open savings published catalogue from rates | 38 | -10 | 19/32 | 89 | 542 |  |
| 19 | back from savings catalogue | 39 | +1 | 23/33 | 85 | 561 |  |
| 20 | switch to term deposits and see a priced offer | 37 | -10 | 73/122 | 73 | 577 |  |
| 21 | open td published catalogue from rates | 34 | -9 | 21/36 | 105 | 576 |  |
| 22 | back from td catalogue | 39 | -8 | 21/31 | 85 | 590 |  |
| 23 | switch to home loans | 34 | -6 | 9/13 | 65 | 619 |  |
| 24 | open filters | 35 | -8 | 22/26 | 133 | 620 |  |
| 25 | close filters | 32 | -7 | 7/9 | 105 | 621 |  |
| 26 | open market from rates changes | 35 | -25 | 14/31 | 53 | 618 |  |
| 27 | return to rates after changes | 32 | -12 | 21/34 | 65 | 661 |  |
| 28 | open market | 37 | -6 | 15/28 | 57 | 657 |  |
| 29 | open bank behaviour | 42 | 0 | 21/33 | 121 | 654 |  |
| 30 | compare responses to cuts | 36 | -6 | 7/14 | 42 | 651 |  |
| 31 | return from bank behaviour | 43 | +2 | 19/31 | 77 | 670 |  |
| 32 | open bank response fact sheet | 38 | -8 | 34/67 | 69 | 640 |  |
| 33 | verify and dismiss native bank response share | 12 | -3 | 7/11 | 150 | 651 |  |
| 34 | return from bank response fact sheet | 41 | +2 | 17/23 | 77 | 678 |  |
| 35 | open rba | 2655 | +171 | 54/80 | 53 | 666 |  |
| 36 | scroll rba | 796 | +8 | 28/57 | 65 | 670 |  |
| 37 | back from rba | 37 | -6 | 10/19 | 61 | 699 |  |
| 38 | collapse market movers before sharing | 44 | 0 | 9/15 | 61 | 694 |  |
| 39 | collapse customer benefit before sharing | 38 | +4 | 7/14 | 73 | 680 |  |
| 40 | verify and dismiss native Market changes share | 13 | -2 | 28/57 | 69 | 672 |  |
| 41 | scroll market | 781 | +20 | 22/43 | 69 | 671 |  |
| 42 | open saved | 33 | -19 | 13/23 | 69 | 673 |  |
| 43 | return to rates | 32 | -11 | 17/34 | 65 | 655 |  |
| 44 | verify Income Plus rate history | 107 | -25 | 205/314 | 77 | 249 | 1 errors |
| 45 | start category switch | 17 | -2 | 73/117 | 97 | 306 |  |
| 46 | open term deposits | 47 | +9 | 57/92 | 77 | 328 | boot js-start 436595, layout-mounted 437095, hydrated 437633, cache-read 438337, core-ready 439007, splash-hide 439219, manifest 441783, resolved 442197, details-cache-read 448964, suitability-built 448965, post-refresh-wait 449193, rows-prepared 452522, search-index-idle 452522, detail-filters-idle 452522, leading-requested 452522, last-intent 452522, last-pricing 453045, leading-scoped 456231, leading-page 456231, pricing-ready 462080, last-rows 462080, rates-ready 464284, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 158, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 3, pricing-scope-ms 8635, filter-ms 553, sort-runs 1, sort-rows 3058, sort-yields 5, sort-ms 151 |
| 47 | verify term deposit rates | 773 | +2 | 31/58 | 65 | 420 |  |
| 48 | inspect term deposit quote | 4606 | +4559 | 29/51 | 65 | 425 |  |
| 49 | return from term deposit quote | 33 | -11 | 15/26 | 65 | 419 |  |
| 50 | restore home loans | 44 | -7 | 55/88 | 73 | 435 |  |
| 51 | start search from rates | 13 | -3 | 15/25 | 57 | 472 |  |
| 52 | open savings search | 39 | -8 | 58/88 | 77 | 469 |  |
| 53 | inspect savings quote | 35 | -13 | 24/48 | 65 | 462 |  |
| 54 | return from savings quote | 41 | -9 | 12/23 | 69 | 459 |  |
| 55 | search Macquarie | 186 | +87 | 68/87 | 150 | 478 |  |
| 56 | verify Macquarie result | 14 | -2 | 14/15 | 17 | 467 | 2 errors |
| 57 | clear query and restore results | 40 | -6 | 20/32 | 81 | 481 |  |
| 58 | return from savings search | 32 | -7 | 13/21 | 46 | 484 |  |
| 59 | start filter rollback | 14 | -2 | 17/30 | 81 | 500 | 29 errors |
| 60 | open mortgage filter draft | 34 | -5 | 24/27 | 350 | 507 |  |
| 61 | select fixed in draft | 32 | -15 | 5/9 | 150 | 500 |  |
| 62 | discard unsaved filter draft | 32 | -9 | 10/10 | 129 | 501 |  |
| 63 | verify fixed was not applied | 39 | -6 | 21/25 | 150 | 506 |  |
| 64 | close verified filter draft | 31 | -6 | 8/9 | 113 | 505 |  |
| 65 | start save from rates | 12 | -3 | 1/1 | 16 | 502 |  |
| 66 | open unsaved rate | 33 | -14 | 15/29 | 65 | 517 |  |
| 67 | save a rate | 34 | -10 | 18/21 | 200 | 510 |  |
| 68 | keep alerts off | 38 | +2 | 4/5 | 150 | 510 |  |
| 69 | leave saved product | 38 | -5 | 11/22 | 65 | 516 |  |
| 70 | restart with a saved rate | 5194 | -31 | 59/96 | 81 | 228 | 1 errors; start 4945ms |
| 71 | verify saved rate after restart | 38 | -19 | 26/50 | 101 | 209 |  |
| 72 | dismiss update before saved product | 17 | +2 |  |  | 319 |  |
| 73 | open product from saved rates | 33 | -32 | 156/249 | 73 | 408 |  |
| 74 | remove saved rate | 4486 | +4442 | 7/15 | 46 | 424 |  |
| 75 | leave removed product | 37 | -10 | 6/11 | 69 | 411 |  |
| 76 | follow browse rates recovery | 35 | -4379 | 76/119 | 77 | 434 |  |
| 77 | start compare from rates | 13 | -2 | 15/26 | 57 | 462 | boot js-start 586348, layout-mounted 586659, hydrated 587757, cache-read 588505, core-ready 589144, splash-hide 589206, manifest 591224, resolved 592138, post-refresh-wait 592282, details-cache-read 631253, suitability-built 631256, rows-prepared 646552, search-index-idle 646552, detail-filters-idle 646552, leading-requested 646552, last-intent 646552, last-pricing 647235, leading-scoped 649661, leading-page 649661, pricing-ready 656234, last-rows 656234, rates-ready 656631, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 160, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8390, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 160, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 21 |
| 78 | enter selection mode | 32 | -12 | 8/14 | 61 | 467 |  |
| 79 | select first comparison rate | 43 | -1 | 9/15 | 53 | 493 |  |
| 80 | select second comparison rate | 29 | -20 | 9/16 | 48 | 487 |  |
| 81 | open two-rate comparison | 4437 | +4389 | 20/32 | 150 | 486 |  |
| 82 | return from two-rate comparison | 31 | -2315 | 19/31 | 93 | 492 |  |
| 83 | open savings profile | 12 | -1 | 11/24 | 61 | 490 |  |
| 84 | open savings features | 30 | -14 | 23/31 | 200 | 486 |  |
| 85 | require Card access | 35 | -11 | 13/15 | 77 | 493 |  |
| 86 | require PayID | 8724 | -199 | 12/15 | 73 | 527 |  |
| 87 | require Unlimited transactions | 32 | -8 | 11/15 | 69 | 548 |  |
| 88 | require Bill payment | 10865 | +1954 | 13/14 | 89 | 534 |  |
| 89 | save four savings features | 30 | -19 | 9/15 | 97 | 527 |  |
| 90 | open savings rate kinds | 11016 | +2154 | 19/24 | 150 | 535 |  |
| 91 | choose ongoing savings | 37 | +5 | 17/19 | 150 | 541 |  |
| 92 | reconcile saved savings matches | 4432 | -126 | 35/61 | 73 | 563 |  |
| 93 | narrow saved accounts to an empty search | 74 | -38 | 97/116 | 150 | 559 |  |
| 94 | reset empty savings view | 32 | -6 | 20/26 | 89 | 564 |  |
| 95 | open a priced matching account | 33 | -8 | 19/35 | 69 | 568 | 1 errors |
| 96 | restore audit profile | 11 | -2 | 11/23 | 61 | 565 |  |
| 97 | clear audit requirements | 36 | -15 | 32/61 | 73 | 573 |  |
| 98 | leave savings profile | 10938 | +2113 | 15/26 | 65 | 562 |  |
| 99 | restore home loans rates | 16 | -1 | 76/114 | 73 | 572 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11344): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8244 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:31:50.058 E/australianrates( 5148): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:37:51.222 E/australianrates(11344): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:39:23.775 E/FrameTracker(11344): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 12:39:26.414 E/FrameTracker(11344): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	... 19 more
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at B3.h.doFrame(SourceFile:1)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:39:36.634 E/unknown:MountItemDispatcher(11344): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:40:21.513 E/australianrates(13486): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:43:35.293 E/FrameTracker(13486): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 7 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 332, bank response unavailable 12
CDR values within rate type and published term: value present 4906, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

