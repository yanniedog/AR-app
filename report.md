# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 42 slower**

- Friction: Nothing to read for 10.1 s on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.7 s after "require Bill payment"
- Friction: No reaction for at least 6.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.7 s after "leave savings profile"
- Slower: "open app" content 21.4 s to 34.4 s
- Slower: "open app" reaction from 14.6 s to 24.3 s
- Slower: "open Rates from Market" content 4.3 s to 18.0 s
- Slower: Dropped frames 33% to 58% on "scroll product"
- Slower: Dropped frames 25% to 43% on "scroll open fees and features"
- Slower: Dropped frames 31% to 53% on "scroll open eligibility and constraints"
- Slower: Dropped frames 38% to 53% on "scroll past attributes to history"
- Slower: Dropped frames 44% to 63% on "back to rates"
- Slower: "back to rates" content 2.2 s to 7.5 s
- Slower: Dropped frames 41% to 58% on "scroll rates 1"
- Slower: Dropped frames 33% to 62% on "scroll rates 2"
- Slower: Dropped frames 41% to 58% on "switch to savings and see a priced account"
- Slower: Dropped frames 49% to 74% on "open savings published catalogue from rates"
- Slower: Dropped frames 43% to 67% on "back from td catalogue"
- Slower: Dropped frames 35% to 57% on "open market from rates changes"
- Slower: Dropped frames 28% to 48% on "open market"
- Slower: Dropped frames 47% to 71% on "open bank behaviour"
- Slower: Dropped frames 50% to 66% on "return from bank behaviour"
- Slower: Dropped frames 54% to 71% on "open rba"
- Slower: Dropped frames 30% to 47% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 32% to 56% on "return to rates"
- Slower: Dropped frames 43% to 60% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 9.2 s to 14.2 s
- Slower: Dropped frames 43% to 61% on "start category switch"
- Slower: Dropped frames 36% to 56% on "verify term deposit rates"
- Slower: Dropped frames 38% to 65% on "inspect term deposit quote"
- Slower: "inspect term deposit quote" content 3.2 s to 8.9 s
- Slower: Dropped frames 36% to 61% on "return from term deposit quote"
- Slower: Dropped frames 37% to 60% on "restore home loans"
- Slower: Dropped frames 41% to 67% on "start search from rates"
- Slower: Dropped frames 36% to 55% on "return from savings quote"
- Slower: Dropped frames 40% to 63% on "start filter rollback"
- Slower: Dropped frames 71% to 93% on "verify fixed was not applied"
- Slower: Dropped frames 41% to 61% on "open unsaved rate"
- Slower: Dropped frames 36% to 52% on "verify saved rate after restart"
- Slower: Dropped frames 48% to 69% on "start compare from rates"
- Slower: "start compare from rates" content 0.0 s to 2.4 s
- Slower: Dropped frames 44% to 63% on "open two-rate comparison"
- Slower: Dropped frames 44% to 62% on "return from two-rate comparison"
- Slower: "return from two-rate comparison" content 2.3 s to 6.9 s
- Slower: Dropped frames 25% to 42% on "open savings profile"
- Slower: Dropped frames 26% to 50% on "restore audit profile"

**Initial Rates readiness:** 133.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 18.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 30872 | +13431 | 363/592 | 81 | 346 | 1 errors; start 3054ms |
| 2 | open Rates from Market | 122 | +90 | 288/492 | 69 | 400 |  |
| 3 | open product | 84 | -4 | 16/23 | 113 | 480 |  |
| 4 | scroll product | 771 | +7 | 40/69 | 61 | 429 |  |
| 5 | scroll open fees and features | 733 | +23 | 25/58 | 61 | 403 |  |
| 6 | scroll open eligibility and constraints | 792 | +65 | 29/55 | 65 | 403 |  |
| 7 | scroll product sources | 780 | +10 | 29/59 | 65 | 404 |  |
| 8 | scroll past attributes to history | 3416 | +2678 | 44/83 | 77 | 490 |  |
| 9 | back to rates | 4712 | +4668 | 15/24 | 65 | 503 |  |
| 10 | scroll rates 1 | 3373 | +2603 | 41/71 | 69 | 515 | boot js-start 89523, layout-mounted 90172, cache-read 90385, hydrated 90611, splash-hide 90611, manifest 91902, resolved 92707, core-fetched 106249, core-saved 109144, details-start 109767, details-fetched 117776, suitability-built 119265, post-refresh-wait 120556, rows-prepared 129372, search-index-idle 129372, detail-filters-idle 129372, leading-requested 129372, last-intent 129372, last-pricing 131026, details-saved 140009, leading-scoped 143891, leading-page 143891, refresh-done 151177, pricing-ready 222140, last-rows 222140, rates-ready 222520, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 307, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 27321, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 135, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 26 |
| 11 | scroll rates 2 | 743 | +13 | 24/39 | 69 | 527 |  |
| 12 | scroll rates back | 689 | 0 |  |  | 519 |  |
| 13 | restore rates list after scrolls | 16 | +6 | 23/41 | 65 | 552 |  |
| 14 | open lenders | 50 | +22 | 18/23 | 200 | 537 |  |
| 15 | scroll lenders | 839 | +14 | 22/22 | 125 | 540 |  |
| 16 | back from lenders | 42 | +16 | 7/9 | 150 | 538 |  |
| 17 | switch to savings and see a priced account | 52 | +21 | 52/89 | 73 | 552 |  |
| 18 | open savings published catalogue from rates | 49 | +22 | 26/35 | 105 | 553 |  |
| 19 | back from savings catalogue | 47 | +13 | 18/29 | 93 | 569 |  |
| 20 | switch to term deposits and see a priced offer | 47 | +18 | 75/135 | 65 | 584 |  |
| 21 | open td published catalogue from rates | 43 | +15 | 22/37 | 89 | 586 |  |
| 22 | back from td catalogue | 46 | +16 | 20/30 | 81 | 601 |  |
| 23 | switch to home loans | 41 | +10 | 9/12 | 65 | 629 |  |
| 24 | open filters | 42 | +10 | 24/30 | 150 | 630 |  |
| 25 | close filters | 40 | +14 | 9/9 | 117 | 632 |  |
| 26 | open market from rates changes | 49 | +14 | 16/28 | 61 | 629 |  |
| 27 | return to rates after changes | 45 | +20 | 18/36 | 57 | 672 |  |
| 28 | open market | 42 | +11 | 14/29 | 57 | 669 |  |
| 29 | open bank behaviour | 48 | +22 | 24/34 | 93 | 661 |  |
| 30 | compare responses to cuts | 48 | +16 | 7/14 | 48 | 658 |  |
| 31 | return from bank behaviour | 45 | +12 | 19/29 | 81 | 673 |  |
| 32 | open bank response fact sheet | 49 | +20 | 30/57 | 65 | 659 |  |
| 33 | verify and dismiss native bank response share | 23 | +13 | 9/14 | 150 | 654 |  |
| 34 | return from bank response fact sheet | 51 | +19 | 13/23 | 65 | 680 |  |
| 35 | open rba | 2641 | +117 | 60/85 | 61 | 664 |  |
| 36 | scroll rba | 779 | +70 | 27/61 | 61 | 665 |  |
| 37 | back from rba | 47 | +17 | 10/19 | 65 | 692 |  |
| 38 | collapse market movers before sharing | 48 | +16 | 6/14 | 48 | 680 |  |
| 39 | collapse customer benefit before sharing | 51 | +24 | 9/14 | 61 | 675 |  |
| 40 | verify and dismiss native Market changes share | 16 | -1 | 26/55 | 65 | 668 |  |
| 41 | scroll market | 776 | +63 | 20/47 | 69 | 667 |  |
| 42 | open saved | 46 | +14 | 14/24 | 85 | 670 |  |
| 43 | return to rates | 48 | +19 | 20/36 | 53 | 705 |  |
| 44 | verify Income Plus rate history | 153 | +86 | 187/311 | 73 | 255 | 1 errors |
| 45 | start category switch | 19 | +8 | 61/100 | 81 | 317 |  |
| 46 | open term deposits | 49 | +17 | 58/101 | 69 | 365 | boot js-start 482907, layout-mounted 483113, hydrated 483729, cache-read 484519, core-ready 485158, splash-hide 485385, manifest 486771, resolved 487458, details-cache-read 495327, suitability-built 495328, post-refresh-wait 495495, rows-prepared 501329, search-index-idle 501329, detail-filters-idle 501329, leading-requested 501329, last-intent 501329, last-pricing 501570, leading-scoped 504338, leading-page 504338, pricing-ready 509762, last-rows 509762, rates-ready 510217, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 148, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7240, filter-runs 2, filter-rows 37601, filter-yields 10, filter-ms 174, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 44 |
| 47 | verify term deposit rates | 755 | +16 | 34/61 | 57 | 403 |  |
| 48 | inspect term deposit quote | 4619 | +4585 | 42/65 | 73 | 410 |  |
| 49 | return from term deposit quote | 47 | +7 | 14/23 | 57 | 411 |  |
| 50 | restore home loans | 53 | +25 | 15/25 | 65 | 449 |  |
| 51 | start search from rates | 20 | +9 | 18/27 | 93 | 466 |  |
| 52 | open savings search | 45 | +17 | 37/64 | 73 | 447 |  |
| 53 | inspect savings quote | 50 | +19 | 34/63 | 69 | 462 |  |
| 54 | return from savings quote | 54 | +23 | 12/22 | 69 | 458 |  |
| 55 | search Macquarie | 53 | -160 | 90/119 | 125 | 485 |  |
| 56 | verify Macquarie result | 28 | +16 | 13/16 | 16 | 470 | 2 errors |
| 57 | clear query and restore results | 65 | +38 | 28/46 | 65 | 486 |  |
| 58 | return from savings search | 52 | +21 | 11/19 | 57 | 490 |  |
| 59 | start filter rollback | 16 | +6 | 17/27 | 61 | 504 | 29 errors |
| 60 | open mortgage filter draft | 43 | +10 | 21/25 | 150 | 501 |  |
| 61 | select fixed in draft | 48 | +17 | 11/12 | 85 | 499 |  |
| 62 | discard unsaved filter draft | 45 | +20 | 8/10 | 133 | 502 |  |
| 63 | verify fixed was not applied | 47 | +14 | 25/27 | 200 | 510 |  |
| 64 | close verified filter draft | 40 | +14 | 9/9 | 150 | 510 |  |
| 65 | start save from rates | 15 | +5 |  |  | 508 |  |
| 66 | open unsaved rate | 90 | +63 | 17/28 | 93 | 528 |  |
| 67 | save a rate | 45 | +3 | 24/27 | 350 | 523 |  |
| 68 | keep alerts off | 48 | +23 | 5/5 | 117 | 526 |  |
| 69 | leave saved product | 42 | +12 | 11/23 | 61 | 534 |  |
| 70 | restart with a saved rate | 5652 | +1620 | 41/73 | 81 | 289 | 1 errors; start 5068ms |
| 71 | verify saved rate after restart | 44 | +17 | 34/66 | 85 | 219 |  |
| 72 | dismiss update before saved product | 18 | +7 |  |  | 330 |  |
| 73 | open product from saved rates | 45 | +19 | 155/304 | 65 | 371 |  |
| 74 | remove saved rate | 46 | +20 | 8/15 | 48 | 365 |  |
| 75 | leave removed product | 47 | +16 | 7/11 | 73 | 338 |  |
| 76 | follow browse rates recovery | 4467 | +163 | 61/113 | 73 | 436 |  |
| 77 | start compare from rates | 17 | +2 | 18/26 | 81 | 459 | boot js-start 639328, layout-mounted 639799, hydrated 641093, cache-read 641967, core-ready 642537, splash-hide 642586, manifest 644242, resolved 644648, post-refresh-wait 645276, details-cache-read 685243, suitability-built 685244, rows-prepared 701615, search-index-idle 701615, detail-filters-idle 701615, leading-requested 701615, last-intent 701615, last-pricing 702361, leading-scoped 704503, leading-page 704503, pricing-ready 710732, last-rows 710732, rates-ready 711175, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 155, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7734, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 159, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 18 |
| 78 | enter selection mode | 52 | +8 | 8/13 | 48 | 464 |  |
| 79 | select first comparison rate | 48 | +22 | 9/14 | 57 | 461 |  |
| 80 | select second comparison rate | 56 | +31 | 10/15 | 73 | 463 |  |
| 81 | open two-rate comparison | 41 | -4403 | 20/32 | 150 | 492 |  |
| 82 | return from two-rate comparison | 4856 | +4823 | 18/29 | 105 | 505 |  |
| 83 | open savings profile | 14 | +4 | 11/26 | 65 | 502 |  |
| 84 | open savings features | 43 | +19 | 19/24 | 200 | 498 |  |
| 85 | require Card access | 48 | +3 | 12/15 | 125 | 523 |  |
| 86 | require PayID | 8958 | +205 | 11/14 | 61 | 508 |  |
| 87 | require Unlimited transactions | 50 | +5 | 9/14 | 93 | 535 |  |
| 88 | require Bill payment | 8903 | +270 | 10/16 | 81 | 532 |  |
| 89 | save four savings features | 48 | +9 | 10/15 | 105 | 529 |  |
| 90 | open savings rate kinds | 8931 | -1986 | 21/24 | 150 | 537 |  |
| 91 | choose ongoing savings | 44 | +10 | 17/27 | 81 | 539 |  |
| 92 | reconcile saved savings matches | 4489 | +2269 | 23/42 | 77 | 555 |  |
| 93 | narrow saved accounts to an empty search | 54 | -14 | 65/84 | 121 | 560 |  |
| 94 | reset empty savings view | 73 | +34 | 24/34 | 69 | 560 |  |
| 95 | open a priced matching account | 42 | +9 | 16/33 | 77 | 562 | 1 errors |
| 96 | restore audit profile | 14 | +4 | 12/24 | 57 | 559 |  |
| 97 | clear audit requirements | 49 | +23 | 31/63 | 61 | 576 |  |
| 98 | leave savings profile | 8911 | +328 | 12/26 | 57 | 551 |  |
| 99 | restore home loans rates | 19 | +7 | 59/102 | 69 | 575 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11367): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8948 for commandId: blur
```

## Errors

### 1 open app
```
12-12 09:50:23.638 E/australianrates( 5704): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 09:56:57.246 E/australianrates(11367): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 09:58:31.354 E/FrameTracker(11367): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 09:58:33.671 E/FrameTracker(11367): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	... 19 more
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at B3.h.doFrame(SourceFile:1)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.os.Looper.loop(Looper.java:294)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 09:58:45.924 E/unknown:MountItemDispatcher(11367): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 09:59:33.685 E/australianrates(13550): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 10:02:47.404 E/FrameTracker(13550): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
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

