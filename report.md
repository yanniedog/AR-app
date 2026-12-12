# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 12 friction, 71 slower**

- Friction: Nothing to read for 10.1 s on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "inspect term deposit quote"
- Friction: No reaction for at least 4.6 s after "remove saved rate"
- Friction: No reaction for at least 4.7 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 11.1 s after "require PayID"
- Friction: No reaction for at least 11.1 s after "require Bill payment"
- Friction: No reaction for at least 11.0 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 11.1 s after "leave savings profile"
- Slower: Dropped frames 45% to 76% on "open app"
- Slower: "open app" content 14.9 s to 31.9 s
- Slower: "open app" reaction from 10.6 s to 21.7 s
- Slower: Dropped frames 47% to 73% on "open Rates from Market"
- Slower: "open Rates from Market" content 5.0 s to 28.6 s
- Slower: Dropped frames 50% to 75% on "open product"
- Slower: Dropped frames 38% to 64% on "scroll product"
- Slower: Dropped frames 32% to 70% on "scroll open fees and features"
- Slower: Dropped frames 33% to 48% on "scroll open eligibility and constraints"
- Slower: Dropped frames 42% to 58% on "scroll product sources"
- Slower: Dropped frames 61% to 76% on "back to rates"
- Slower: Dropped frames 48% to 67% on "scroll rates 1"
- Slower: Dropped frames 46% to 69% on "scroll rates 2"
- Slower: Dropped frames 53% to 71% on "switch to savings and see a priced account"
- Slower: Dropped frames 51% to 69% on "back from savings catalogue"
- Slower: Dropped frames 49% to 70% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 53% to 72% on "back from td catalogue"
- Slower: Dropped frames 79% to 95% on "open filters"
- Slower: Dropped frames 39% to 73% on "open market from rates changes"
- Slower: Dropped frames 44% to 68% on "return to rates after changes"
- Slower: Dropped frames 35% to 52% on "open market"
- Slower: Dropped frames 44% to 70% on "open bank behaviour"
- Slower: Dropped frames 45% to 75% on "open bank response fact sheet"
- Slower: Dropped frames 46% to 71% on "return from bank response fact sheet"
- Slower: Dropped frames 53% to 81% on "open rba"
- Slower: Dropped frames 35% to 60% on "scroll rba"
- Slower: Dropped frames 38% to 60% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 45% to 63% on "scroll market"
- Slower: Dropped frames 50% to 68% on "open saved"
- Slower: Dropped frames 46% to 64% on "return to rates"
- Slower: Dropped frames 46% to 70% on "verify Income Plus rate history"
- Slower: "verify Income Plus rate history" content 8.2 s to 14.7 s
- Slower: Dropped frames 50% to 76% on "start category switch"
- Slower: Dropped frames 50% to 73% on "open term deposits"
- Slower: Dropped frames 46% to 66% on "verify term deposit rates"
- Slower: Dropped frames 49% to 67% on "inspect term deposit quote"
- Slower: "inspect term deposit quote" content 3.6 s to 12.0 s
- Slower: Dropped frames 48% to 71% on "return from term deposit quote"
- Slower: Dropped frames 57% to 78% on "restore home loans"
- Slower: "restore home loans" content 2.7 s to 5.6 s
- Slower: Dropped frames 49% to 73% on "open savings search"
- Slower: Dropped frames 37% to 65% on "inspect savings quote"
- Slower: Dropped frames 44% to 70% on "return from savings quote"
- Slower: Dropped frames 56% to 72% on "clear query and restore results"
- Slower: Dropped frames 47% to 67% on "start filter rollback"
- Slower: Dropped frames 68% to 91% on "open mortgage filter draft"
- Slower: Dropped frames 42% to 57% on "open unsaved rate"
- Slower: Dropped frames 50% to 73% on "leave saved product"
- Slower: Dropped frames 39% to 68% on "restart with a saved rate"
- Slower: Dropped frames 29% to 69% on "verify saved rate after restart"
- Slower: Dropped frames 43% to 72% on "open product from saved rates"
- Slower: "open product from saved rates" content 7.3 s to 13.8 s
- Slower: Dropped frames 47% to 73% on "follow browse rates recovery"
- Slower: Dropped frames 52% to 78% on "start compare from rates"
- Slower: Dropped frames 47% to 64% on "open two-rate comparison"
- Slower: Dropped frames 41% to 76% on "return from two-rate comparison"
- Slower: "return from two-rate comparison" content 2.2 s to 9.9 s
- Slower: "return from two-rate comparison" reaction from 2.2 s to at least 4.7 s
- Slower: Dropped frames 34% to 72% on "open savings profile"
- Slower: "require PayID" content 9.8 s to 15.6 s
- Slower: "require Bill payment" content 10.5 s to 16.1 s
- Slower: Dropped frames 37% to 64% on "reconcile saved savings matches"
- Slower: "reconcile saved savings matches" content 5.6 s to 10.1 s
- Slower: Dropped frames 70% to 87% on "narrow saved accounts to an empty search"
- Slower: Dropped frames 52% to 85% on "reset empty savings view"
- Slower: Dropped frames 40% to 67% on "open a priced matching account"
- Slower: Dropped frames 33% to 68% on "restore audit profile"
- Slower: Dropped frames 34% to 60% on "clear audit requirements"
- Slower: Dropped frames 39% to 63% on "leave savings profile"
- Slower: "leave savings profile" content 10.8 s to 16.1 s
- Slower: Dropped frames 52% to 75% on "restore home loans rates"

**Initial Rates readiness:** 138.4 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 28.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 29583 | +16624 | 308/403 | 97 | 328 | 1 errors; start 3724ms |
| 2 | open Rates from Market | 111 | +79 | 492/678 | 89 | 423 |  |
| 3 | open product | 79 | +44 | 18/24 | 200 | 451 |  |
| 4 | scroll product | 845 | +129 | 32/50 | 69 | 406 |  |
| 5 | scroll open fees and features | 764 | +59 | 40/57 | 73 | 398 |  |
| 6 | scroll open eligibility and constraints | 708 | -21 | 12/25 | 61 | 394 |  |
| 7 | scroll product sources | 720 | -9 | 15/26 | 61 | 393 |  |
| 8 | scroll past attributes to history | 793 | +65 | 29/54 | 69 | 395 |  |
| 9 | back to rates | 46 | +16 | 16/21 | 77 | 410 |  |
| 10 | scroll rates 1 | 6060 | +5352 | 42/63 | 89 | 482 | boot js-start 82828, layout-mounted 83229, cache-read 83426, hydrated 83799, splash-hide 83799, manifest 85032, resolved 85805, core-fetched 96269, core-saved 98685, details-start 98930, details-fetched 105341, suitability-built 107510, post-refresh-wait 109953, rows-prepared 120687, search-index-idle 120687, detail-filters-idle 120687, leading-requested 120687, last-intent 120687, last-pricing 123225, details-saved 130834, leading-scoped 145702, leading-page 145702, refresh-done 156606, pricing-ready 220605, last-rows 220605, rates-ready 221191, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 334, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 36919, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 215, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 49 |
| 11 | scroll rates 2 | 786 | +52 | 22/32 | 65 | 484 |  |
| 12 | scroll rates back | 695 | 0 |  |  | 481 |  |
| 13 | restore rates list after scrolls | 17 | +6 | 23/41 | 77 | 514 |  |
| 14 | open lenders | 44 | +11 | 23/25 | 250 | 503 |  |
| 15 | scroll lenders | 953 | +149 | 21/22 | 150 | 499 |  |
| 16 | back from lenders | 37 | +9 | 7/9 | 113 | 507 |  |
| 17 | switch to savings and see a priced account | 40 | +3 | 51/72 | 81 | 517 |  |
| 18 | open savings published catalogue from rates | 46 | +14 | 27/35 | 93 | 515 |  |
| 19 | back from savings catalogue | 43 | +15 | 20/29 | 101 | 532 |  |
| 20 | switch to term deposits and see a priced offer | 56 | +21 | 88/126 | 85 | 550 |  |
| 21 | open td published catalogue from rates | 44 | +14 | 26/38 | 89 | 549 |  |
| 22 | back from td catalogue | 49 | +19 | 21/29 | 105 | 564 |  |
| 23 | switch to home loans | 2417 | +2386 | 9/13 | 73 | 604 |  |
| 24 | open filters | 110 | +81 | 19/20 | 150 | 606 |  |
| 25 | close filters | 46 | +19 | 7/9 | 109 | 607 |  |
| 26 | open market from rates changes | 48 | +16 | 19/26 | 77 | 607 |  |
| 27 | return to rates after changes | 50 | +20 | 21/31 | 77 | 612 |  |
| 28 | open market | 58 | +20 | 13/25 | 77 | 596 |  |
| 29 | open bank behaviour | 42 | +8 | 23/33 | 129 | 588 |  |
| 30 | compare responses to cuts | 42 | +14 | 7/14 | 61 | 581 |  |
| 31 | return from bank behaviour | 40 | +10 | 17/27 | 101 | 604 |  |
| 32 | open bank response fact sheet | 52 | +18 | 68/91 | 77 | 574 |  |
| 33 | verify and dismiss native bank response share | 17 | +6 | 12/19 | 150 | 586 |  |
| 34 | return from bank response fact sheet | 49 | +17 | 17/24 | 73 | 608 |  |
| 35 | open rba | 2714 | +231 | 83/102 | 65 | 593 |  |
| 36 | scroll rba | 801 | +65 | 32/53 | 69 | 592 |  |
| 37 | back from rba | 41 | +6 | 13/19 | 69 | 616 |  |
| 38 | collapse market movers before sharing | 57 | -44 | 9/13 | 61 | 604 |  |
| 39 | collapse customer benefit before sharing | 41 | +13 | 7/14 | 53 | 599 |  |
| 40 | verify and dismiss native Market changes share | 16 | +5 | 35/58 | 69 | 591 |  |
| 41 | scroll market | 811 | +81 | 26/41 | 77 | 590 |  |
| 42 | open saved | 55 | +23 | 17/25 | 101 | 592 |  |
| 43 | return to rates | 41 | +13 | 21/33 | 69 | 620 |  |
| 44 | verify Income Plus rate history | 159 | +126 | 253/362 | 81 | 289 | 1 errors |
| 45 | start category switch | 22 | +9 | 90/119 | 85 | 274 |  |
| 46 | open term deposits | 65 | +21 | 86/118 | 89 | 352 | boot js-start 491936, layout-mounted 492601, hydrated 493268, cache-read 494193, core-ready 494490, splash-hide 494767, manifest 498022, resolved 498610, details-cache-read 507521, suitability-built 507522, post-refresh-wait 507901, rows-prepared 511251, search-index-idle 511251, detail-filters-idle 511251, leading-requested 511251, last-intent 511251, last-pricing 511730, leading-scoped 515505, leading-page 515505, pricing-ready 521854, last-rows 521854, rates-ready 525196, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 146, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 8, pricing-scope-ms 9419, filter-ms 815, sort-runs 1, sort-rows 3058, sort-yields 8, sort-ms 331 |
| 47 | verify term deposit rates | 791 | +6 | 35/53 | 85 | 392 |  |
| 48 | inspect term deposit quote | 6830 | +6790 | 42/63 | 77 | 401 |  |
| 49 | return from term deposit quote | 44 | -2 | 15/21 | 81 | 403 |  |
| 50 | restore home loans | 45 | +3 | 80/102 | 81 | 410 |  |
| 51 | start search from rates | 20 | +6 | 16/30 | 65 | 419 |  |
| 52 | open savings search | 54 | +19 | 54/74 | 77 | 437 |  |
| 53 | inspect savings quote | 48 | +6 | 39/60 | 77 | 440 |  |
| 54 | return from savings quote | 41 | +5 | 16/23 | 69 | 436 |  |
| 55 | search Macquarie | 100 | +32 | 83/99 | 150 | 459 |  |
| 56 | verify Macquarie result | 16 | +3 | 13/16 | 16 | 448 |  |
| 57 | clear query and restore results | 44 | +14 | 28/39 | 77 | 465 |  |
| 58 | return from savings search | 47 | +10 | 13/18 | 65 | 485 |  |
| 59 | start filter rollback | 22 | +11 | 22/33 | 85 | 506 | 29 errors |
| 60 | open mortgage filter draft | 58 | +18 | 21/23 | 500 | 452 |  |
| 61 | select fixed in draft | 61 | +29 | 13/14 | 89 | 456 |  |
| 62 | discard unsaved filter draft | 38 | +7 | 6/8 | 250 | 454 |  |
| 63 | verify fixed was not applied | 48 | +19 | 22/25 | 200 | 457 |  |
| 64 | close verified filter draft | 37 | +9 | 10/10 | 150 | 456 |  |
| 65 | start save from rates | 15 | +5 | 1/1 | 48 | 457 |  |
| 66 | open unsaved rate | 45 | +12 | 16/28 | 69 | 470 |  |
| 67 | save a rate | 46 | +15 | 20/23 | 200 | 462 |  |
| 68 | keep alerts off | 47 | +21 | 3/4 | 150 | 461 |  |
| 69 | leave saved product | 44 | +10 | 16/22 | 81 | 466 |  |
| 70 | restart with a saved rate | 5167 | +749 | 46/68 | 81 | 198 | 1 errors; start 4957ms |
| 71 | verify saved rate after restart | 41 | +12 | 36/52 | 150 | 208 |  |
| 72 | dismiss update before saved product | 16 | +3 |  |  | 314 |  |
| 73 | open product from saved rates | 63 | +30 | 226/315 | 77 | 365 |  |
| 74 | remove saved rate | 6860 | +2430 | 8/15 | 48 | 345 |  |
| 75 | leave removed product | 45 | +16 | 8/11 | 65 | 335 |  |
| 76 | follow browse rates recovery | 48 | -11 | 94/128 | 85 | 380 |  |
| 77 | start compare from rates | 16 | +3 | 18/23 | 89 | 433 |  |
| 78 | enter selection mode | 40 | +7 | 9/13 | 73 | 460 | boot js-start 659266, layout-mounted 660024, hydrated 660429, cache-read 661848, core-ready 662139, splash-hide 662214, manifest 664252, resolved 665118, post-refresh-wait 665200, details-cache-read 707948, suitability-built 707948, rows-prepared 727677, search-index-idle 727677, detail-filters-idle 727678, leading-requested 727678, last-intent 727678, last-pricing 728690, leading-scoped 731414, leading-page 731414, pricing-ready 740211, last-rows 740211, rates-ready 740836, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 192, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10610, filter-runs 2, filter-rows 37601, filter-yields 12, filter-ms 258, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 48 |
| 79 | select first comparison rate | 38 | +13 | 10/14 | 57 | 447 |  |
| 80 | select second comparison rate | 38 | -2142 | 10/13 | 69 | 448 |  |
| 81 | open two-rate comparison | 76 | +50 | 18/28 | 150 | 463 |  |
| 82 | return from two-rate comparison | 10068 | +10028 | 22/29 | 89 | 460 |  |
| 83 | open savings profile | 15 | +5 | 18/25 | 93 | 456 |  |
| 84 | open savings features | 54 | -6 | 19/21 | 250 | 453 |  |
| 85 | require Card access | 46 | +19 | 14/15 | 105 | 498 |  |
| 86 | require PayID | 13344 | +6892 | 12/15 | 77 | 477 |  |
| 87 | require Unlimited transactions | 42 | +3 | 13/14 | 69 | 480 |  |
| 88 | require Bill payment | 13274 | +4708 | 11/14 | 93 | 508 |  |
| 89 | save four savings features | 41 | +10 | 10/12 | 150 | 496 |  |
| 90 | open savings rate kinds | 13291 | +4706 | 22/24 | 200 | 507 |  |
| 91 | choose ongoing savings | 41 | +4 | 23/28 | 81 | 501 |  |
| 92 | reconcile saved savings matches | 6713 | +4571 | 54/84 | 77 | 532 |  |
| 93 | narrow saved accounts to an empty search | 127 | +42 | 96/110 | 150 | 524 |  |
| 94 | reset empty savings view | 54 | +27 | 29/34 | 97 | 525 | 1 errors |
| 95 | open a priced matching account | 48 | +21 | 24/36 | 77 | 528 | 1 errors |
| 96 | restore audit profile | 14 | +3 | 17/25 | 73 | 525 |  |
| 97 | clear audit requirements | 43 | +10 | 32/53 | 77 | 530 |  |
| 98 | leave savings profile | 13302 | +4751 | 15/24 | 65 | 549 |  |
| 99 | restore home loans rates | 16 | +2 | 108/144 | 81 | 539 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11152): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8310 for commandId: blur
```

## Errors

### 1 open app
```
12-12 05:46:17.472 E/australianrates( 4926): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 05:53:06.691 E/australianrates(11152): Not starting debugger since process cannot load the jdwp agent.
```

### 59 start filter rollback
```
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	... 19 more
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at B3.h.doFrame(SourceFile:1)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.os.Looper.loop(Looper.java:294)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 05:55:06.064 E/unknown:MountItemDispatcher(11152): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 05:55:54.832 E/australianrates(13327): Not starting debugger since process cannot load the jdwp agent.
```

### 94 reset empty savings view
```
12-12 05:59:34.744 E/FrameTracker(13327): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 95 open a priced matching account
```
12-12 05:59:40.953 E/FrameTracker(13327): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 138 | 10 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 68
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 334, bank response unavailable 12
CDR values within rate type and published term: value present 5075, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

