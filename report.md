# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 11 friction, 25 slower**

- Friction: Nothing to read for 9.8 s on "open app"
- Friction: No reaction for at least 4.5 s after "back to rates"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 8.6 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.6 s after "leave savings profile"
- Slower: "open Rates from Market" content 8.3 s to 15.5 s
- Slower: Dropped frames 32% to 50% on "scroll open fees and features"
- Slower: Dropped frames 35% to 53% on "scroll open eligibility and constraints"
- Slower: Dropped frames 46% to 62% on "scroll past attributes to history"
- Slower: "back to rates" content 2.4 s to 8.8 s
- Slower: "back to rates" reaction from 2.4 s to at least 4.5 s
- Slower: Dropped frames 45% to 67% on "switch to savings and see a priced account"
- Slower: Dropped frames 45% to 65% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 46% to 67% on "open td published catalogue from rates"
- Slower: Dropped frames 49% to 68% on "back from td catalogue"
- Slower: Dropped frames 34% to 52% on "open market from rates changes"
- Slower: Dropped frames 58% to 73% on "return from bank behaviour"
- Slower: Dropped frames 51% to 79% on "open rba"
- Slower: Dropped frames 33% to 53% on "scroll rba"
- Slower: Dropped frames 48% to 64% on "verify Income Plus rate history"
- Slower: Dropped frames 43% to 65% on "verify term deposit rates"
- Slower: "inspect term deposit quote" content 3.3 s to 8.9 s
- Slower: Dropped frames 44% to 61% on "return from term deposit quote"
- Slower: "restore home loans" content 2.5 s to 4.4 s
- Slower: "start search from rates" content 0.0 s to 3.3 s
- Slower: Dropped frames 44% to 61% on "inspect savings quote"
- Slower: "open product from saved rates" content 9.2 s to 14.4 s
- Slower: "open two-rate comparison" content 2.7 s to 6.8 s
- Slower: Dropped frames 47% to 68% on "open a priced matching account"
- Slower: Dropped frames 32% to 51% on "clear audit requirements"

**Initial Rates readiness:** 128.1 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 15.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 99 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.534

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 31285 | +7553 | 354/534 | 81 | 349 | 1 errors; start 3569ms |
| 2 | open Rates from Market | 142 | +102 | 251/386 | 85 | 378 |  |
| 3 | open product | 80 | +44 | 13/23 | 150 | 446 |  |
| 4 | scroll product | 801 | +19 | 32/68 | 69 | 436 |  |
| 5 | scroll open fees and features | 757 | +45 | 29/58 | 65 | 407 |  |
| 6 | scroll open eligibility and constraints | 743 | -5 | 31/58 | 65 | 397 |  |
| 7 | scroll product sources | 810 | +56 | 30/56 | 61 | 397 |  |
| 8 | scroll past attributes to history | 3395 | +2638 | 54/87 | 73 | 474 |  |
| 9 | back to rates | 6716 | +6674 | 14/24 | 61 | 518 |  |
| 10 | scroll rates 1 | 3461 | +70 | 47/71 | 65 | 515 | boot js-start 71280, layout-mounted 71693, cache-read 71868, hydrated 72126, splash-hide 72126, manifest 73981, resolved 74594, core-fetched 87264, core-saved 89030, details-start 89711, details-fetched 96194, suitability-built 98719, post-refresh-wait 100603, rows-prepared 109288, search-index-idle 109288, detail-filters-idle 109288, leading-requested 109288, last-intent 109288, last-pricing 110383, details-saved 119605, leading-scoped 121962, leading-page 121963, refresh-done 131376, pricing-ready 198922, last-rows 198922, rates-ready 199387, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 304, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 26068, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 205, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 43 |
| 11 | scroll rates 2 | 747 | -34 | 24/43 | 73 | 517 |  |
| 12 | scroll rates back | 681 | -1 |  |  | 513 |  |
| 13 | restore rates list after scrolls | 12 | 0 | 23/44 | 57 | 541 |  |
| 14 | open lenders | 32 | +1 | 18/25 | 200 | 528 |  |
| 15 | scroll lenders | 848 | -5 | 24/25 | 129 | 536 |  |
| 16 | back from lenders | 33 | +4 | 6/9 | 150 | 540 |  |
| 17 | switch to savings and see a priced account | 36 | +1 | 45/67 | 73 | 540 |  |
| 18 | open savings published catalogue from rates | 34 | -16 | 19/32 | 125 | 542 |  |
| 19 | back from savings catalogue | 41 | +13 | 21/31 | 89 | 559 |  |
| 20 | switch to term deposits and see a priced offer | 36 | +2 | 72/111 | 69 | 570 |  |
| 21 | open td published catalogue from rates | 34 | -1 | 24/36 | 89 | 578 |  |
| 22 | back from td catalogue | 47 | +17 | 21/31 | 89 | 592 |  |
| 23 | switch to home loans | 35 | +6 | 8/14 | 65 | 615 |  |
| 24 | open filters | 38 | +9 | 24/28 | 150 | 620 |  |
| 25 | close filters | 38 | +7 | 8/9 | 150 | 621 |  |
| 26 | open market from rates changes | 39 | +11 | 15/29 | 53 | 618 |  |
| 27 | return to rates after changes | 32 | +3 | 19/34 | 53 | 662 |  |
| 28 | open market | 44 | +10 | 14/29 | 57 | 659 |  |
| 29 | open bank behaviour | 39 | +6 | 19/33 | 89 | 650 |  |
| 30 | compare responses to cuts | 42 | +12 | 6/14 | 34 | 645 |  |
| 31 | return from bank behaviour | 36 | -4 | 22/30 | 81 | 674 |  |
| 32 | open bank response fact sheet | 40 | +6 | 47/80 | 69 | 644 |  |
| 33 | verify and dismiss native bank response share | 12 | +2 | 9/14 | 125 | 654 |  |
| 34 | return from bank response fact sheet | 39 | +4 | 14/24 | 73 | 680 |  |
| 35 | open rba | 2649 | +302 | 83/105 | 57 | 672 |  |
| 36 | scroll rba | 747 | -79 | 30/57 | 69 | 670 |  |
| 37 | back from rba | 39 | +5 | 9/20 | 53 | 700 |  |
| 38 | collapse market movers before sharing | 35 | -2 | 6/14 | 48 | 695 |  |
| 39 | collapse customer benefit before sharing | 37 | +7 | 6/13 | 48 | 685 |  |
| 40 | verify and dismiss native Market changes share | 12 | +1 | 31/61 | 61 | 673 |  |
| 41 | scroll market | 771 | -12 | 26/43 | 77 | 671 |  |
| 42 | open saved | 30 | -2 | 9/16 | 81 | 674 |  |
| 43 | return to rates | 31 | -8 | 14/31 | 65 | 713 |  |
| 44 | verify Income Plus rate history | 99 | +46 | 185/291 | 77 | 263 | 1 errors |
| 45 | start category switch | 12 | +1 | 82/130 | 85 | 303 |  |
| 46 | open term deposits | 35 | -1 | 50/81 | 69 | 353 | boot js-start 449970, layout-mounted 450707, hydrated 451170, cache-read 451854, core-ready 452510, splash-hide 452714, manifest 453636, resolved 454792, details-cache-read 462220, suitability-built 462221, post-refresh-wait 462391, rows-prepared 465662, search-index-idle 465662, detail-filters-idle 465662, leading-requested 465662, last-intent 465662, last-pricing 466525, leading-scoped 469618, leading-page 469618, pricing-ready 475508, last-rows 475508, rates-ready 477482, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 155, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 5, pricing-scope-ms 8501, filter-ms 395, sort-runs 1, sort-rows 3058, sort-yields 4, sort-ms 133 |
| 47 | verify term deposit rates | 728 | -18 | 36/55 | 69 | 401 |  |
| 48 | inspect term deposit quote | 6632 | +6597 | 17/30 | 73 | 400 |  |
| 49 | return from term deposit quote | 37 | +5 | 14/23 | 73 | 407 |  |
| 50 | restore home loans | 38 | +3 | 47/77 | 73 | 442 |  |
| 51 | start search from rates | 16 | +3 | 16/29 | 89 | 458 |  |
| 52 | open savings search | 37 | +3 | 45/72 | 73 | 467 |  |
| 53 | inspect savings quote | 33 | +1 | 28/46 | 73 | 467 |  |
| 54 | return from savings quote | 38 | +8 | 12/24 | 65 | 464 |  |
| 55 | search Macquarie | 194 | +157 | 62/78 | 150 | 482 |  |
| 56 | verify Macquarie result | 13 | -1 | 12/15 | 16 | 472 | 1 errors |
| 57 | clear query and restore results | 40 | +6 | 26/38 | 73 | 486 |  |
| 58 | return from savings search | 33 | -6 | 13/20 | 57 | 490 |  |
| 59 | start filter rollback | 15 | +3 | 18/30 | 57 | 509 | 29 errors |
| 60 | open mortgage filter draft | 51 | +14 | 26/29 | 250 | 537 |  |
| 61 | select fixed in draft | 31 | -5 | 12/13 | 109 | 489 |  |
| 62 | discard unsaved filter draft | 32 | +3 | 7/10 | 113 | 490 |  |
| 63 | verify fixed was not applied | 36 | +2 | 21/24 | 129 | 492 |  |
| 64 | close verified filter draft | 34 | -5 | 10/10 | 150 | 492 |  |
| 65 | start save from rates | 14 | +1 | 1/1 | 16 | 489 |  |
| 66 | open unsaved rate | 38 | -1 | 17/29 | 61 | 500 |  |
| 67 | save a rate | 40 | +2 | 20/22 | 200 | 493 |  |
| 68 | keep alerts off | 31 | +2 | 5/7 | 93 | 492 |  |
| 69 | leave saved product | 36 | +6 | 13/23 | 69 | 497 |  |
| 70 | restart with a saved rate | 5475 | +2316 | 54/85 | 93 | 263 | 1 errors; start 4967ms |
| 71 | verify saved rate after restart | 39 | +5 | 22/41 | 133 | 226 |  |
| 72 | dismiss update before saved product | 11 | -10 |  |  | 317 |  |
| 73 | open product from saved rates | 31 | -9 | 201/344 | 73 | 390 |  |
| 74 | remove saved rate | 4457 | -83 | 5/15 | 48 | 409 |  |
| 75 | leave removed product | 33 | -6 | 6/10 | 69 | 392 |  |
| 76 | follow browse rates recovery | 31 | -8 | 67/110 | 69 | 414 |  |
| 77 | start compare from rates | 16 | +1 | 15/27 | 69 | 454 | boot js-start 598933, layout-mounted 599318, hydrated 599704, cache-read 601200, core-ready 601806, splash-hide 601860, manifest 603871, resolved 604447, post-refresh-wait 604558, details-cache-read 645618, suitability-built 645624, rows-prepared 663897, search-index-idle 663897, detail-filters-idle 663897, leading-requested 663897, last-intent 663897, last-pricing 664843, leading-scoped 666577, leading-page 666577, pricing-ready 673180, last-rows 673180, rates-ready 673570, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 156, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7936, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 150, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 23 |
| 78 | enter selection mode | 36 | 0 | 9/14 | 53 | 476 |  |
| 79 | select first comparison rate | 36 | -2 | 8/13 | 65 | 474 |  |
| 80 | select second comparison rate | 30 | -4337 | 9/15 | 53 | 479 |  |
| 81 | open two-rate comparison | 4420 | +4382 | 17/31 | 93 | 490 |  |
| 82 | return from two-rate comparison | 30 | -8 | 20/31 | 85 | 489 |  |
| 83 | open savings profile | 12 | 0 | 10/24 | 65 | 487 |  |
| 84 | open savings features | 29 | -20 | 20/22 | 150 | 483 |  |
| 85 | require Card access | 33 | +2 | 11/15 | 101 | 490 |  |
| 86 | require PayID | 10848 | +2134 | 11/16 | 93 | 510 |  |
| 87 | require Unlimited transactions | 33 | +2 | 10/16 | 61 | 522 |  |
| 88 | require Bill payment | 8664 | +110 | 12/15 | 93 | 530 |  |
| 89 | save four savings features | 35 | +3 | 9/13 | 73 | 542 |  |
| 90 | open savings rate kinds | 11003 | +2360 | 23/25 | 150 | 534 |  |
| 91 | choose ongoing savings | 33 | -6 | 19/25 | 69 | 537 |  |
| 92 | reconcile saved savings matches | 4441 | +28 | 30/61 | 73 | 555 |  |
| 93 | narrow saved accounts to an empty search | 72 | -66 | 100/129 | 133 | 555 |  |
| 94 | reset empty savings view | 33 | 0 | 25/35 | 77 | 560 | 1 errors |
| 95 | open a priced matching account | 31 | +2 | 27/40 | 69 | 565 | 1 errors |
| 96 | restore audit profile | 11 | +1 | 10/25 | 65 | 561 |  |
| 97 | clear audit requirements | 30 | +3 | 30/59 | 65 | 562 |  |
| 98 | leave savings profile | 10790 | +2191 | 12/25 | 61 | 585 |  |
| 99 | restore home loans rates | 13 | 0 | 80/128 | 69 | 595 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11501): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8310 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:35:31.602 E/australianrates( 5062): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 12:41:50.906 E/australianrates(11501): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:43:24.814 E/FrameTracker(11501): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	... 19 more
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at B3.h.doFrame(SourceFile:1)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:43:34.831 E/unknown:MountItemDispatcher(11501): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:44:20.380 E/australianrates(13652): Not starting debugger since process cannot load the jdwp agent.
```

### 94 reset empty savings view
```
12-12 12:47:33.408 E/FrameTracker(13652): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 95 open a priced matching account
```
12-12 12:47:38.053 E/FrameTracker(13652): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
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
Direct bank CDR product checks: read 332, bank response unavailable 12
CDR values within rate type and published term: value present 4906, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

