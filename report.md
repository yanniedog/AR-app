# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.533: 0 broken, 8 friction, 19 slower**

- Friction: Nothing to read for 12.1 s on "open app"
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 4.9 s after "remove saved rate"
- Friction: No reaction for at least 5.0 s after "return from two-rate comparison"
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 11.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 11.5 s after "save four savings features"
- Friction: No reaction for at least 4.6 s after "restore audit profile"
- Slower: "open app" content 20.3 s to 43.9 s
- Slower: "open app" reaction from 13.9 s to 31.8 s
- Slower: "open Rates from Market" content 8.2 s to 32.4 s
- Slower: Dropped frames 53% to 69% on "scroll open fees and features"
- Slower: Dropped frames 60% to 79% on "scroll open eligibility and constraints"
- Slower: Dropped frames 62% to 84% on "return to rates after changes"
- Slower: Dropped frames 56% to 83% on "open market"
- Slower: Dropped frames 67% to 85% on "open saved"
- Slower: Dropped frames 46% to 75% on "inspect term deposit quote"
- Slower: Dropped frames 59% to 80% on "return from term deposit quote"
- Slower: Dropped frames 61% to 85% on "leave saved product"
- Slower: Dropped frames 65% to 83% on "restart with a saved rate"
- Slower: "require Unlimited transactions" content 2.8 s to 16.3 s
- Slower: "require Unlimited transactions" reaction from 2.8 s to at least 11.6 s
- Slower: "save four savings features" content 2.5 s to 16.1 s
- Slower: "save four savings features" reaction from 2.5 s to at least 11.5 s
- Slower: "narrow saved accounts to an empty search" content 3.1 s to 51.4 s
- Slower: Dropped frames 70% to 86% on "reset empty savings view"
- Slower: "restore home loans rates" content 0.0 s to 15.1 s

**Initial Rates readiness:** 158.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 32.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
Baseline 1.0.533

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 40632 | +23523 | 461/580 | 97 | 384 | 1 errors; start 3928ms |
| 2 | open Rates from Market | 235 | +190 | 555/681 | 101 | 412 |  |
| 3 | open product | 99 | +44 | 17/26 | 150 | 469 |  |
| 4 | scroll product | 776 | -31 | 15/23 | 81 | 444 |  |
| 5 | scroll open fees and features | 901 | +122 | 24/35 | 77 | 434 |  |
| 6 | scroll open eligibility and constraints | 874 | +104 | 33/42 | 81 | 420 |  |
| 7 | scroll product sources | 868 | +153 | 32/47 | 77 | 420 |  |
| 8 | scroll past attributes to history | 818 | +31 | 34/49 | 77 | 422 |  |
| 9 | back to rates | 62 | -2317 | 15/20 | 93 | 426 |  |
| 10 | scroll rates 1 | 6545 | +2936 | 47/54 | 97 | 464 | boot js-start 96706, layout-mounted 97124, cache-read 97308, hydrated 97576, splash-hide 97576, manifest 99120, resolved 100434, core-fetched 119298, core-saved 120952, details-start 121551, details-fetched 128207, suitability-built 132952, post-refresh-wait 136380, rows-prepared 146470, search-index-idle 146470, detail-filters-idle 146470, leading-requested 146470, last-intent 146470, last-pricing 149732, details-saved 157364, leading-scoped 175233, leading-page 175233, refresh-done 179512, pricing-ready 254830, last-rows 254830, rates-ready 255461, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 354, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 40836, filter-runs 2, filter-rows 37601, filter-yields 13, filter-ms 290, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 48 |
| 11 | scroll rates 2 | 834 | +54 | 28/34 | 121 | 507 |  |
| 12 | scroll rates back | 702 | +4 |  |  | 492 |  |
| 13 | restore rates list after scrolls | 20 | +5 | 32/39 | 81 | 522 |  |
| 14 | open lenders | 63 | +25 | 21/23 | 250 | 511 |  |
| 15 | scroll lenders | 835 | +52 | 16/19 | 150 | 510 |  |
| 16 | back from lenders | 52 | +17 | 7/8 | 200 | 526 |  |
| 17 | switch to savings and see a priced account | 67 | -6717 | 86/105 | 101 | 524 |  |
| 18 | open savings published catalogue from rates | 65 | +13 | 25/32 | 121 | 524 |  |
| 19 | back from savings catalogue | 60 | +21 | 22/27 | 117 | 541 |  |
| 20 | switch to term deposits and see a priced offer | 69 | +25 | 116/143 | 93 | 562 |  |
| 21 | open td published catalogue from rates | 68 | +14 | 23/28 | 125 | 560 |  |
| 22 | back from td catalogue | 60 | +20 | 22/28 | 125 | 575 |  |
| 23 | switch to home loans | 2579 | +196 | 6/10 | 121 | 607 |  |
| 24 | open filters | 58 | +18 | 22/23 | 150 | 605 |  |
| 25 | close filters | 57 | +13 | 5/7 | 129 | 604 |  |
| 26 | open market from rates changes | 84 | +44 | 19/29 | 69 | 603 |  |
| 27 | return to rates after changes | 70 | +23 | 26/31 | 77 | 643 |  |
| 28 | open market | 73 | +25 | 20/24 | 77 | 640 |  |
| 29 | open bank behaviour | 73 | +26 | 23/32 | 109 | 618 |  |
| 30 | compare responses to cuts | 69 | +31 | 10/14 | 61 | 631 |  |
| 31 | return from bank behaviour | 61 | +20 | 18/25 | 113 | 654 |  |
| 32 | open bank response fact sheet | 66 | +25 | 66/86 | 89 | 627 |  |
| 33 | verify and dismiss native bank response share | 21 | +7 | 9/12 | 200 | 636 |  |
| 34 | return from bank response fact sheet | 57 | +20 | 14/20 | 113 | 662 |  |
| 35 | open rba | 3686 | +988 | 82/88 | 85 | 646 |  |
| 36 | scroll rba | 711 | -99 | 14/23 | 73 | 648 |  |
| 37 | back from rba | 54 | +17 | 14/18 | 101 | 668 |  |
| 38 | collapse market movers before sharing | 58 | +5 | 10/12 | 65 | 666 |  |
| 39 | collapse customer benefit before sharing | 62 | +22 | 8/13 | 48 | 657 |  |
| 40 | verify and dismiss native Market changes share | 19 | +5 | 34/47 | 85 | 648 |  |
| 41 | scroll market | 830 | +22 | 29/39 | 97 | 646 |  |
| 42 | open saved | 53 | +10 | 22/26 | 129 | 648 |  |
| 43 | return to rates | 53 | +12 | 20/28 | 121 | 683 |  |
| 44 | verify Income Plus rate history | 198 | +68 | 326/414 | 97 | 254 | 1 errors |
| 45 | start category switch | 20 | -1 | 131/163 | 97 | 312 |  |
| 46 | open term deposits | 85 | +35 | 101/132 | 97 | 370 | boot js-start 539042, layout-mounted 539391, hydrated 540109, cache-read 541105, core-ready 541450, splash-hide 541769, manifest 544429, resolved 545317, details-cache-read 558188, suitability-built 558189, post-refresh-wait 558800, rows-prepared 562349, search-index-idle 562349, detail-filters-idle 562349, leading-requested 562349, last-intent 562349, last-pricing 563285, leading-scoped 568565, leading-page 568565, pricing-ready 575154, last-rows 575154, rates-ready 579329, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 121, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 6232, filter-yields 4, pricing-scope-ms 11119, filter-ms 867, sort-runs 1, sort-rows 3058, sort-yields 9, sort-ms 594 |
| 47 | verify term deposit rates | 869 | +91 | 32/46 | 85 | 371 |  |
| 48 | inspect term deposit quote | 56 | -8884 | 43/57 | 93 | 400 |  |
| 49 | return from term deposit quote | 64 | +21 | 16/20 | 125 | 390 |  |
| 50 | restore home loans | 59 | +10 | 117/146 | 97 | 433 |  |
| 51 | start search from rates | 27 | +12 | 19/26 | 105 | 429 |  |
| 52 | open savings search | 56 | +3 | 73/91 | 101 | 437 |  |
| 53 | inspect savings quote | 71 | +15 | 45/58 | 81 | 438 |  |
| 54 | return from savings quote | 51 | +11 | 16/21 | 89 | 434 |  |
| 55 | search Macquarie | 102 | +20 | 90/103 | 150 | 459 |  |
| 56 | verify Macquarie result | 21 | +6 | 16/16 | 16 | 446 | 1 errors |
| 57 | clear query and restore results | 52 | -13 | 43/54 | 85 | 464 |  |
| 58 | return from savings search | 53 | +13 | 15/18 | 101 | 471 |  |
| 59 | start filter rollback | 41 | +21 | 18/25 | 77 | 487 | 29 errors |
| 60 | open mortgage filter draft | 65 | +22 | 24/26 | 450 | 506 |  |
| 61 | select fixed in draft | 54 | +6 | 12/14 | 109 | 474 |  |
| 62 | discard unsaved filter draft | 48 | +12 | 6/7 | 200 | 472 |  |
| 63 | verify fixed was not applied | 61 | +18 | 22/23 | 150 | 471 |  |
| 64 | close verified filter draft | 48 | +6 | 7/8 | 250 | 470 |  |
| 65 | start save from rates | 19 | +5 | 1/1 | 16 | 467 |  |
| 66 | open unsaved rate | 59 | +14 | 16/27 | 89 | 479 |  |
| 67 | save a rate | 56 | +20 | 20/23 | 250 | 471 |  |
| 68 | keep alerts off | 65 | +29 | 4/5 | 150 | 471 |  |
| 69 | leave saved product | 58 | +11 | 17/20 | 93 | 475 |  |
| 70 | restart with a saved rate | 6998 | +571 | 39/47 | 300 | 219 | 3 errors; start 6224ms |
| 71 | verify saved rate after restart | 74 | +34 | 31/43 | 150 | 205 |  |
| 72 | dismiss update before saved product | 21 | +1 |  |  | 304 |  |
| 73 | open product from saved rates | 60 | +6 | 289/369 | 93 | 351 |  |
| 74 | remove saved rate | 7307 | -1845 | 8/13 | 57 | 360 |  |
| 75 | leave removed product | 58 | +17 | 6/8 | 113 | 346 |  |
| 76 | follow browse rates recovery | 75 | +19 | 112/144 | 97 | 382 |  |
| 77 | start compare from rates | 20 | +5 | 19/24 | 81 | 446 | boot js-start 725846, layout-mounted 726756, hydrated 727501, cache-read 728582, core-ready 728892, splash-hide 728968, manifest 730058, resolved 731482, post-refresh-wait 731806, details-cache-read 779120, suitability-built 779121, rows-prepared 799353, search-index-idle 799353, detail-filters-idle 799353, leading-requested 799353, last-intent 799353, last-pricing 800569, leading-scoped 803697, leading-page 803697, pricing-ready 812593, last-rows 812593, rates-ready 813214, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 194, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 10747, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 215, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 47 |
| 78 | enter selection mode | 74 | +29 | 11/13 | 81 | 457 |  |
| 79 | select first comparison rate | 51 | +13 | 15/18 | 61 | 442 |  |
| 80 | select second comparison rate | 61 | +18 | 8/14 | 65 | 445 |  |
| 81 | open two-rate comparison | 76 | +21 | 21/26 | 150 | 460 |  |
| 82 | return from two-rate comparison | 7656 | +357 | 19/25 | 117 | 465 |  |
| 83 | open savings profile | 19 | +5 | 14/22 | 85 | 457 |  |
| 84 | open savings features | 70 | +28 | 15/20 | 450 | 454 |  |
| 85 | require Card access | 55 | +14 | 13/15 | 150 | 464 |  |
| 86 | require PayID | 62 | -13346 | 11/12 | 69 | 499 |  |
| 87 | require Unlimited transactions | 13908 | +13866 | 10/12 | 93 | 495 |  |
| 88 | require Bill payment | 125 | -13115 | 13/14 | 81 | 483 |  |
| 89 | save four savings features | 14039 | +13997 | 10/13 | 150 | 495 |  |
| 90 | open savings rate kinds | 79 | -13147 | 22/25 | 200 | 488 |  |
| 91 | choose ongoing savings | 59 | +17 | 20/24 | 150 | 489 |  |
| 92 | reconcile saved savings matches | 20 | -6709 | 44/59 | 93 | 498 |  |
| 93 | narrow saved accounts to an empty search | 49124 | +49028 | 1161/1399 | 101 | 505 | 1 UI dump failures; 1 errors |
| 94 | reset empty savings view | 60 | +18 | 30/35 | 101 | 511 |  |
| 95 | open a priced matching account | 53 | +18 | 25/35 | 101 | 515 |  |
| 96 | restore audit profile | 23 | +9 | 16/23 | 93 | 512 |  |
| 97 | clear audit requirements | 60 | +22 | 33/52 | 89 | 511 |  |
| 98 | leave savings profile | 54 | -13217 | 15/23 | 85 | 525 |  |
| 99 | restore home loans rates | 169 | +148 | 214/261 | 101 | 296 | 3 errors; boot js-start 1019444, layout-mounted 1020119, hydrated 1021262, cache-read 1022311, core-ready 1022644, rows-prepared 1022901, search-index-idle 1022901, detail-filters-idle 1022901, leading-requested 1022901, last-pricing 1022901, splash-hide 1022902, manifest 1026689, resolved 1027474, leading-scoped 1029827, leading-page 1029827, pricing-ready 1030750, last-rows 1030750, rates-ready 1031141, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 44, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4179, filter-runs 2, filter-rows 37601, filter-yields 11, filter-ms 236, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 48 |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11092): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8228 for commandId: blur
```

## Errors

### 1 open app
```
12-12 01:49:20.920 E/australianrates( 4951): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 01:56:42.336 E/australianrates(11092): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 01:58:43.301 E/FrameTracker(11092): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	... 19 more
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at B3.h.doFrame(SourceFile:1)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.os.Looper.loop(Looper.java:294)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 01:58:57.410 E/unknown:MountItemDispatcher(11092): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 01:59:50.494 E/australianrates(13329): Not starting debugger since process cannot load the jdwp agent.
12-12 01:59:56.378 E/SurfaceSyncGroup(13329): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-12 01:59:56.378 E/SurfaceSyncGroup(13329): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 93 narrow saved accounts to an empty search
```
12-12 02:03:27.431 E/FrameTracker(13329): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 99 restore home loans rates
```
12-12 02:04:43.771 E/australianrates(16372): Not starting debugger since process cannot load the jdwp agent.
12-12 02:04:50.307 E/SurfaceSyncGroup(16372): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-12 02:04:50.308 E/SurfaceSyncGroup(16372): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 8 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 335, bank response unavailable 9
CDR values within rate type and published term: value present 4926, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

