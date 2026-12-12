# App explorer: 1.0.533 (589)

**Real-use session ATTENTION vs 1.0.533: 0 broken, 8 friction, 1 slower**

- Friction: Nothing to read for 7.2 s on "open app"
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 6.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.4 s after "leave savings profile"
- Slower: "open Rates from Market" content 8.2 s to 14.5 s

**Initial Rates readiness:** 47.2 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 14.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 25249 | +8140 | 255/499 | 65 | 342 | 1 errors; start 3222ms |
| 2 | open Rates from Market | 164 | +119 | 180/336 | 69 | 464 |  |
| 3 | open product | 32 | -23 | 17/28 | 125 | 528 | boot js-start 66175, layout-mounted 66597, cache-read 66703, hydrated 66868, splash-hide 66868, manifest 68094, resolved 68832, core-fetched 78846, core-saved 80913, details-start 81166, details-fetched 86225, suitability-built 87919, post-refresh-wait 89256, rows-prepared 97960, search-index-idle 97960, detail-filters-idle 97960, leading-requested 97960, last-intent 97960, last-pricing 99055, leading-scoped 107302, leading-page 107302, details-saved 108469, refresh-done 112833, pricing-ready 113068, last-rows 113068, rates-ready 113395, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 137, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11845, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 136, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 15 |
| 4 | scroll product | 739 | -68 | 29/75 | 57 | 467 |  |
| 5 | scroll open fees and features | 735 | -44 | 20/66 | 53 | 451 |  |
| 6 | scroll open eligibility and constraints | 720 | -50 | 24/63 | 61 | 451 |  |
| 7 | scroll product sources | 748 | +33 | 43/100 | 65 | 489 |  |
| 8 | scroll past attributes to history | 738 | -49 | 26/65 | 53 | 542 |  |
| 9 | back to rates | 37 | -2342 | 14/24 | 65 | 521 |  |
| 10 | scroll rates 1 | 746 | -2863 | 29/61 | 65 | 529 |  |
| 11 | scroll rates 2 | 830 | +50 | 18/52 | 69 | 525 |  |
| 12 | scroll rates back | 678 | -20 |  |  | 523 |  |
| 13 | restore rates list after scrolls | 11 | -4 | 10/31 | 36 | 546 |  |
| 14 | open lenders | 27 | -11 | 24/29 | 150 | 542 |  |
| 15 | scroll lenders | 850 | +67 | 25/26 | 105 | 539 |  |
| 16 | back from lenders | 34 | -1 | 6/9 | 150 | 556 |  |
| 17 | switch to savings and see a priced account | 36 | -6748 | 23/49 | 61 | 566 |  |
| 18 | open savings published catalogue from rates | 26 | -26 | 20/41 | 65 | 558 |  |
| 19 | back from savings catalogue | 34 | -5 | 15/36 | 69 | 575 |  |
| 20 | switch to term deposits and see a priced offer | 39 | -5 | 54/118 | 61 | 603 |  |
| 21 | open td published catalogue from rates | 30 | -24 | 21/40 | 73 | 608 |  |
| 22 | back from td catalogue | 38 | -2 | 19/37 | 65 | 578 |  |
| 23 | switch to home loans | 35 | -2348 | 6/14 | 48 | 599 |  |
| 24 | open filters | 29 | -11 | 23/30 | 121 | 598 |  |
| 25 | close filters | 28 | -16 | 9/12 | 73 | 600 |  |
| 26 | open market from rates changes | 29 | -11 | 11/35 | 46 | 595 |  |
| 27 | return to rates after changes | 31 | -16 | 15/32 | 65 | 627 |  |
| 28 | open market | 32 | -16 | 13/36 | 53 | 626 |  |
| 29 | open bank behaviour | 42 | -5 | 20/36 | 97 | 621 |  |
| 30 | compare responses to cuts | 29 | -9 | 6/15 | 44 | 618 |  |
| 31 | return from bank behaviour | 29 | -12 | 19/34 | 73 | 641 |  |
| 32 | open bank response fact sheet | 31 | -10 | 26/61 | 61 | 627 |  |
| 33 | verify and dismiss native bank response share | 11 | -3 | 10/21 | 150 | 621 |  |
| 34 | return from bank response fact sheet | 51 | +14 | 10/23 | 65 | 646 |  |
| 35 | open rba | 2368 | -330 | 43/84 | 61 | 627 |  |
| 36 | scroll rba | 724 | -86 | 22/65 | 53 | 629 |  |
| 37 | back from rba | 33 | -4 | 7/20 | 38 | 654 |  |
| 38 | collapse market movers before sharing | 31 | -22 | 6/16 | 34 | 651 |  |
| 39 | collapse customer benefit before sharing | 116 | +76 | 6/14 | 48 | 646 |  |
| 40 | verify and dismiss native Market changes share | 10 | -4 | 22/61 | 53 | 630 |  |
| 41 | scroll market | 781 | -27 | 18/51 | 61 | 629 |  |
| 42 | open saved | 28 | -15 | 7/18 | 77 | 632 |  |
| 43 | return to rates | 31 | -10 | 13/34 | 53 | 659 |  |
| 44 | verify Income Plus rate history | 42 | -88 | 117/251 | 65 | 266 | 1 errors |
| 45 | start category switch | 14 | -7 | 49/97 | 69 | 319 | boot js-start 412087, layout-mounted 412497, hydrated 413637, cache-read 414168, core-ready 414640, splash-hide 414795, manifest 416261, resolved 416730, details-cache-read 421796, suitability-built 421797, post-refresh-wait 421901, rows-prepared 425049, search-index-idle 425049, detail-filters-idle 425049, leading-requested 425049, last-intent 425049, last-pricing 425290, leading-scoped 427584, leading-page 427584, pricing-ready 431623, last-rows 431623, rates-ready 431955, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 125, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5652, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 113, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 46 | open term deposits | 34 | -16 | 53/120 | 65 | 378 |  |
| 47 | verify term deposit rates | 739 | -39 | 29/57 | 61 | 417 |  |
| 48 | inspect term deposit quote | 36 | -8904 | 23/41 | 77 | 431 |  |
| 49 | return from term deposit quote | 33 | -10 | 12/25 | 73 | 418 |  |
| 50 | restore home loans | 30 | -19 | 13/30 | 48 | 445 |  |
| 51 | start search from rates | 11 | -4 | 11/24 | 44 | 459 |  |
| 52 | open savings search | 33 | -20 | 27/58 | 61 | 472 |  |
| 53 | inspect savings quote | 34 | -22 | 26/56 | 61 | 476 |  |
| 54 | return from savings quote | 43 | +3 | 10/26 | 57 | 472 |  |
| 55 | search Macquarie | 148 | +66 | 64/84 | 133 | 495 |  |
| 56 | verify Macquarie result | 12 | -3 | 12/15 | 16 | 483 | 2 errors |
| 57 | clear query and restore results | 34 | -31 | 26/44 | 61 | 498 |  |
| 58 | return from savings search | 31 | -9 | 11/22 | 48 | 503 |  |
| 59 | start filter rollback | 10 | -10 | 16/31 | 61 | 516 | 29 errors |
| 60 | open mortgage filter draft | 27 | -16 | 19/25 | 150 | 513 |  |
| 61 | select fixed in draft | 31 | -17 | 10/11 | 113 | 510 |  |
| 62 | discard unsaved filter draft | 30 | -6 | 7/8 | 150 | 512 |  |
| 63 | verify fixed was not applied | 35 | -8 | 17/24 | 150 | 516 |  |
| 64 | close verified filter draft | 28 | -14 | 8/8 | 101 | 515 |  |
| 65 | start save from rates | 11 | -3 | 0/1 | 13 | 512 |  |
| 66 | open unsaved rate | 31 | -14 | 13/31 | 61 | 527 |  |
| 67 | save a rate | 34 | -2 | 23/26 | 150 | 521 |  |
| 68 | keep alerts off | 29 | -7 | 4/5 | 85 | 520 |  |
| 69 | leave saved product | 35 | -12 | 10/26 | 69 | 525 |  |
| 70 | restart with a saved rate | 4386 | -2041 | 32/76 | 65 | 241 | 1 errors; start 4048ms |
| 71 | verify saved rate after restart | 53 | +13 | 10/35 | 150 | 214 |  |
| 72 | dismiss update before saved product | 10 | -10 |  |  | 321 |  |
| 73 | open product from saved rates | 28 | -26 | 88/215 | 57 | 359 |  |
| 74 | remove saved rate | 4394 | -4758 | 3/16 | 24 | 403 |  |
| 75 | leave removed product | 29 | -12 | 6/10 | 57 | 390 |  |
| 76 | follow browse rates recovery | 29 | -27 | 37/109 | 57 | 445 |  |
| 77 | start compare from rates | 11 | -4 | 13/24 | 53 | 451 | boot js-start 546778, layout-mounted 546995, hydrated 548082, cache-read 548693, core-ready 549149, splash-hide 549192, manifest 550443, resolved 550933, post-refresh-wait 551030, details-cache-read 586770, suitability-built 586771, rows-prepared 601524, search-index-idle 601524, detail-filters-idle 601524, leading-requested 601524, last-intent 601524, last-pricing 602150, leading-scoped 603518, leading-page 603518, pricing-ready 607994, last-rows 607994, rates-ready 608315, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 121, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5516, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 121, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 19 |
| 78 | enter selection mode | 29 | -16 | 11/17 | 61 | 471 |  |
| 79 | select first comparison rate | 29 | -9 | 6/15 | 42 | 469 |  |
| 80 | select second comparison rate | 30 | -13 | 7/16 | 38 | 469 |  |
| 81 | open two-rate comparison | 31 | -24 | 15/35 | 101 | 496 |  |
| 82 | return from two-rate comparison | 30 | -7269 | 19/36 | 69 | 498 |  |
| 83 | open savings profile | 9 | -5 | 9/26 | 48 | 504 |  |
| 84 | open savings features | 25 | -17 | 21/25 | 150 | 495 |  |
| 85 | require Card access | 28 | -13 | 9/15 | 65 | 527 |  |
| 86 | require PayID | 6425 | -6983 | 11/15 | 61 | 504 |  |
| 87 | require Unlimited transactions | 28 | -14 | 11/16 | 69 | 506 |  |
| 88 | require Bill payment | 6406 | -6834 | 10/15 | 53 | 537 |  |
| 89 | save four savings features | 25 | -17 | 13/18 | 85 | 535 |  |
| 90 | open savings rate kinds | 8624 | -4602 | 22/31 | 121 | 546 |  |
| 91 | choose ongoing savings | 26 | -16 | 17/25 | 69 | 560 |  |
| 92 | reconcile saved savings matches | 2180 | -4549 | 27/57 | 69 | 562 |  |
| 93 | narrow saved accounts to an empty search | 73 | -23 | 82/114 | 113 | 555 |  |
| 94 | reset empty savings view | 31 | -11 | 14/24 | 48 | 559 |  |
| 95 | open a priced matching account | 27 | -8 | 14/33 | 65 | 567 | 1 errors |
| 96 | restore audit profile | 10 | -4 | 7/27 | 46 | 563 | 1 errors |
| 97 | clear audit requirements | 28 | -10 | 23/64 | 53 | 564 |  |
| 98 | leave savings profile | 8544 | -4727 | 9/27 | 46 | 563 |  |
| 99 | restore home loans rates | 15 | -6 | 45/96 | 61 | 577 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11387): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 01:53:07.245 E/australianrates( 5525): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 01:58:54.248 E/australianrates(11387): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 02:00:13.657 E/FrameTracker(11387): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-12 02:00:15.944 E/FrameTracker(11387): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	... 19 more
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at B3.h.doFrame(SourceFile:1)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.os.Looper.loop(Looper.java:294)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 02:00:25.309 E/unknown:MountItemDispatcher(11387): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 02:01:08.922 E/australianrates(13519): Not starting debugger since process cannot load the jdwp agent.
```

### 95 open a priced matching account
```
12-12 02:03:54.580 E/FrameTracker(13519): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 96 restore audit profile
```
12-12 02:03:58.308 E/FrameTracker(13519): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-11-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 3 / 138 | 8 / 1761 |
| Savings | 6 / 98 | 6 / 729 |
| TD | 8 / 84 | 9 / 591 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 336, bank response unavailable 9
CDR values within rate type and published term: value present 4927, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

