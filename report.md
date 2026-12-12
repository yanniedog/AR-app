# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 1 slower**

- Friction: Nothing to read for 11.5 s on "open app"
- Friction: No reaction for at least 4.9 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "follow browse rates recovery" content 5.7 s to 9.0 s

**Initial Rates readiness:** 107.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 7.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 27935 | +2710 | 221/470 | 69 | 321 | 3 errors; start 3129ms |
| 2 | open Rates from Market | 73 | +15 | 83/197 | 57 | 386 |  |
| 3 | open product | 95 | +9 | 14/23 | 150 | 428 |  |
| 4 | scroll product | 813 | +35 | 24/67 | 57 | 529 |  |
| 5 | scroll open fees and features | 748 | +35 | 19/70 | 48 | 500 |  |
| 6 | scroll open eligibility and constraints | 739 | -30 | 23/68 | 53 | 490 |  |
| 7 | scroll product sources | 774 | +51 | 41/98 | 73 | 501 |  |
| 8 | scroll past attributes to history | 758 | -62 | 27/77 | 61 | 506 |  |
| 9 | back to rates | 33 | -26 | 13/22 | 61 | 513 |  |
| 10 | scroll rates 1 | 730 | -2990 | 17/32 | 57 | 536 | boot js-start 57361, layout-mounted 58324, cache-read 58585, hydrated 58785, splash-hide 58785, manifest 59663, resolved 60496, core-fetched 69246, core-saved 71541, details-start 71819, details-fetched 79906, suitability-built 81475, post-refresh-wait 83548, rows-prepared 92935, search-index-idle 92935, detail-filters-idle 92935, leading-requested 92935, last-intent 92935, last-pricing 93308, leading-scoped 97737, leading-page 97737, details-saved 101881, refresh-done 107337, pricing-ready 164086, last-rows 164086, rates-ready 164410, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 309, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 18224, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 111, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 38 |
| 11 | scroll rates 2 | 710 | -45 | 23/63 | 57 | 540 |  |
| 12 | scroll rates back | 685 | -1 |  |  | 536 |  |
| 13 | restore rates list after scrolls | 10 | -2 | 15/43 | 46 | 564 |  |
| 14 | open lenders | 27 | -6 | 20/28 | 150 | 556 |  |
| 15 | scroll lenders | 794 | +7 | 20/26 | 97 | 554 |  |
| 16 | back from lenders | 25 | -12 | 8/11 | 101 | 566 |  |
| 17 | switch to savings and see a priced account | 32 | -2 | 21/48 | 61 | 577 |  |
| 18 | open savings published catalogue from rates | 28 | -9 | 18/42 | 65 | 570 |  |
| 19 | back from savings catalogue | 29 | -7 | 17/36 | 85 | 588 |  |
| 20 | switch to term deposits and see a priced offer | 31 | -3 | 38/93 | 57 | 600 |  |
| 21 | open td published catalogue from rates | 27 | -8 | 22/41 | 65 | 606 |  |
| 22 | back from td catalogue | 26 | -10 | 15/35 | 65 | 616 |  |
| 23 | switch to home loans | 31 | -2543 | 7/13 | 48 | 642 |  |
| 24 | open filters | 28 | -11 | 21/29 | 101 | 644 |  |
| 25 | close filters | 26 | -7 | 7/10 | 150 | 647 |  |
| 26 | open market from rates changes | 31 | -4 | 13/35 | 46 | 647 |  |
| 27 | return to rates after changes | 26 | -6 | 17/35 | 57 | 642 |  |
| 28 | open market | 33 | -5 | 11/30 | 61 | 632 |  |
| 29 | open bank behaviour | 29 | -3 | 17/38 | 77 | 619 |  |
| 30 | compare responses to cuts | 29 | -6 | 6/14 | 44 | 616 |  |
| 31 | return from bank behaviour | 31 | -3 | 16/33 | 69 | 631 |  |
| 32 | open bank response fact sheet | 33 | -4 | 26/68 | 53 | 602 |  |
| 33 | verify and dismiss native bank response share | 10 | -2 | 10/15 | 150 | 612 |  |
| 34 | return from bank response fact sheet | 90 | +59 | 11/24 | 57 | 636 |  |
| 35 | open rba | 2383 | -176 | 45/102 | 53 | 617 |  |
| 36 | scroll rba | 714 | -92 | 20/65 | 57 | 619 |  |
| 37 | back from rba | 33 | -2 | 7/20 | 38 | 646 |  |
| 38 | collapse market movers before sharing | 29 | -7 | 4/16 | 32 | 643 |  |
| 39 | collapse customer benefit before sharing | 32 | +1 | 8/13 | 48 | 643 |  |
| 40 | verify and dismiss native Market changes share | 9 | -3 | 22/69 | 48 | 619 |  |
| 41 | scroll market | 739 | -2 | 19/52 | 48 | 618 |  |
| 42 | open saved | 30 | -4 | 9/23 | 48 | 621 |  |
| 43 | return to rates | 27 | -9 | 14/32 | 48 | 651 |  |
| 44 | verify Income Plus rate history | 92 | -3 | 93/220 | 65 | 249 | 1 errors |
| 45 | start category switch | 11 | -6 | 51/116 | 65 | 334 | boot js-start 410314, layout-mounted 410987, hydrated 411309, cache-read 412532, core-ready 413114, splash-hide 413281, manifest 414005, resolved 414778, details-cache-read 419300, suitability-built 419301, post-refresh-wait 419582, rows-prepared 422825, search-index-idle 422825, detail-filters-idle 422825, leading-requested 422825, last-intent 422825, last-pricing 423199, leading-scoped 425638, leading-page 425638, pricing-ready 429442, last-rows 429442, rates-ready 429726, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 122, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5401, filter-runs 2, filter-rows 37601, filter-yields 6, filter-ms 104, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 17 |
| 46 | open term deposits | 29 | -9 | 38/86 | 65 | 367 |  |
| 47 | verify term deposit rates | 739 | +34 | 26/64 | 48 | 423 |  |
| 48 | inspect term deposit quote | 30 | -6757 | 17/48 | 65 | 434 |  |
| 49 | return from term deposit quote | 29 | -7 | 10/28 | 57 | 427 |  |
| 50 | restore home loans | 27 | -12 | 14/30 | 53 | 457 |  |
| 51 | start search from rates | 12 | -1 | 11/25 | 48 | 475 |  |
| 52 | open savings search | 32 | -16 | 22/53 | 53 | 501 |  |
| 53 | inspect savings quote | 29 | -4 | 20/60 | 57 | 478 |  |
| 54 | return from savings quote | 32 | -9 | 11/27 | 57 | 472 |  |
| 55 | search Macquarie | 93 | +26 | 52/73 | 150 | 491 |  |
| 56 | verify Macquarie result | 11 | -2 | 13/15 | 16 | 480 | 2 errors |
| 57 | clear query and restore results | 30 | -7 | 16/25 | 61 | 495 |  |
| 58 | return from savings search | 35 | +2 | 12/20 | 48 | 496 |  |
| 59 | start filter rollback | 10 | -6 | 12/30 | 46 | 513 | 29 errors |
| 60 | open mortgage filter draft | 30 | -11 | 20/25 | 150 | 506 |  |
| 61 | select fixed in draft | 38 | +5 | 8/11 | 105 | 503 |  |
| 62 | discard unsaved filter draft | 30 | 0 | 6/9 | 81 | 505 |  |
| 63 | verify fixed was not applied | 26 | -11 | 25/29 | 125 | 509 |  |
| 64 | close verified filter draft | 26 | -5 | 7/10 | 129 | 508 |  |
| 65 | start save from rates | 9 | -3 | 1/1 | 16 | 505 |  |
| 66 | open unsaved rate | 29 | -5 | 12/34 | 48 | 518 |  |
| 67 | save a rate | 31 | -15 | 25/29 | 150 | 512 |  |
| 68 | keep alerts off | 33 | +2 | 5/6 | 97 | 512 |  |
| 69 | leave saved product | 31 | -5 | 9/27 | 53 | 516 |  |
| 70 | restart with a saved rate | 4133 | +164 | 27/70 | 117 | 281 | 1 errors; start 3976ms |
| 71 | verify saved rate after restart | 32 | -1 | 9/30 | 150 | 210 |  |
| 72 | dismiss update before saved product | 11 | -1 |  |  | 312 |  |
| 73 | open product from saved rates | 29 | -4 | 87/192 | 61 | 389 |  |
| 74 | remove saved rate | 26 | -6662 | 5/16 | 36 | 364 |  |
| 75 | leave removed product | 28 | -7 | 5/11 | 57 | 322 |  |
| 76 | follow browse rates recovery | 4396 | +4361 | 48/121 | 57 | 429 |  |
| 77 | start compare from rates | 11 | -2 | 12/27 | 46 | 448 | boot js-start 540427, layout-mounted 540746, hydrated 541160, cache-read 542478, core-ready 542920, splash-hide 542951, manifest 544006, resolved 544415, post-refresh-wait 544476, details-cache-read 579632, suitability-built 579632, rows-prepared 593653, search-index-idle 593653, detail-filters-idle 593653, leading-requested 593653, last-intent 593653, last-pricing 594435, leading-scoped 596230, leading-page 596230, pricing-ready 600400, last-rows 600400, rates-ready 600689, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 130, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5535, filter-runs 2, filter-rows 37601, filter-yields 6, filter-ms 105, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 17 |
| 78 | enter selection mode | 29 | -7 | 8/17 | 48 | 469 |  |
| 79 | select first comparison rate | 30 | -7 | 6/16 | 42 | 467 |  |
| 80 | select second comparison rate | 27 | -4 | 5/16 | 38 | 487 |  |
| 81 | open two-rate comparison | 2170 | -2386 | 19/36 | 101 | 513 |  |
| 82 | return from two-rate comparison | 28 | -3 | 16/36 | 61 | 516 |  |
| 83 | open savings profile | 10 | -1 | 9/26 | 46 | 499 |  |
| 84 | open savings features | 25 | -11 | 18/25 | 150 | 491 |  |
| 85 | require Card access | 25 | -4 | 10/16 | 53 | 500 |  |
| 86 | require PayID | 6406 | -2317 | 11/17 | 77 | 507 |  |
| 87 | require Unlimited transactions | 28 | -6 | 11/15 | 48 | 537 |  |
| 88 | require Bill payment | 6383 | -2309 | 10/14 | 48 | 530 |  |
| 89 | save four savings features | 29 | -1 | 10/16 | 73 | 528 |  |
| 90 | open savings rate kinds | 8492 | -2392 | 21/28 | 150 | 548 |  |
| 91 | choose ongoing savings | 26 | -12 | 15/23 | 48 | 549 |  |
| 92 | reconcile saved savings matches | 2170 | -2167 | 23/60 | 53 | 554 |  |
| 93 | narrow saved accounts to an empty search | 43 | +10 | 89/131 | 121 | 568 |  |
| 94 | reset empty savings view | 36 | +6 | 12/23 | 48 | 563 |  |
| 95 | open a priced matching account | 28 | -5 | 16/43 | 42 | 571 | 1 errors |
| 96 | restore audit profile | 10 | -1 | 10/26 | 48 | 568 |  |
| 97 | clear audit requirements | 31 | +2 | 18/67 | 53 | 579 |  |
| 98 | leave savings profile | 8513 | -2320 | 11/28 | 57 | 563 |  |
| 99 | restore home loans rates | 12 | -1 | 43/92 | 61 | 592 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11062): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8776 for commandId: blur
```

## Errors

### 1 open app
```
12-12 12:03:54.591 E/australianrates( 4843): Not starting debugger since process cannot load the jdwp agent.
12-12 12:04:10.645 W/ReactNativeJS( 4843): [AR warn] degrade: fetch.httpError status=503 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-2026-12-11-r000001/details-2026-12-11-24bb0dd7323… ctx=download
12-12 12:04:10.646 W/ReactNativeJS( 4843): [AR warn] degrade: fetch.httpError status=503 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-2026-12-11-r000001/bank-history-2026-12-11-855245… ctx=download
```

### 44 verify Income Plus rate history
```
12-12 12:09:47.488 E/australianrates(11062): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 12:11:05.666 E/FrameTracker(11062): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 12:11:07.282 E/FrameTracker(11062): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	... 19 more
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at B3.h.doFrame(SourceFile:1)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.os.Looper.loop(Looper.java:294)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 12:11:15.931 E/unknown:MountItemDispatcher(11062): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 12:11:58.290 E/australianrates(13244): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 12:14:46.150 E/FrameTracker(13244): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 138 | 11 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 8 / 591 |

Visible tier observations: matched 68
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 333, bank response unavailable 14
CDR values within rate type and published term: value present 5054, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

