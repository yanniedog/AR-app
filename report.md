# App explorer: 1.0.534 (590)

**Real-use session ATTENTION vs 1.0.534: 0 broken, 8 friction, 2 slower**

- Friction: Nothing to read for 6.8 s on "open app"
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.6 s after "require PayID"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 8.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Friction: No reaction for at least 6.5 s after "leave savings profile"
- Slower: "follow browse rates recovery" content 5.1 s to 8.8 s
- Slower: "open two-rate comparison" content 2.8 s to 7.0 s

**Initial Rates readiness:** 32.8 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 4.3 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 17441 | +4482 | 155/322 | 69 | 334 | 1 errors; start 3432ms |
| 2 | open Rates from Market | 32 | 0 | 38/86 | 65 | 374 |  |
| 3 | open product | 88 | +53 | 16/28 | 101 | 392 | boot js-start 70084, layout-mounted 70716, cache-read 70825, hydrated 70925, splash-hide 71003, manifest 71902, resolved 72554, core-fetched 78450, core-saved 79384, details-start 79833, details-fetched 84952, suitability-built 86328, post-refresh-wait 87838, rows-prepared 95926, search-index-idle 95926, detail-filters-idle 95926, leading-requested 95926, last-intent 95926, last-pricing 96223, leading-scoped 97866, leading-page 97866, pricing-ready 102497, last-rows 102497, rates-ready 102870, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 127, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5928, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 175, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 24 |
| 4 | scroll product | 764 | +48 | 26/78 | 53 | 451 |  |
| 5 | scroll open fees and features | 710 | +5 | 17/69 | 48 | 414 |  |
| 6 | scroll open eligibility and constraints | 727 | -2 | 20/64 | 53 | 414 |  |
| 7 | scroll product sources | 770 | +41 | 40/104 | 61 | 511 |  |
| 8 | scroll past attributes to history | 738 | +10 | 29/77 | 48 | 526 |  |
| 9 | back to rates | 44 | +14 | 11/25 | 65 | 502 |  |
| 10 | scroll rates 1 | 770 | +62 | 27/66 | 53 | 534 |  |
| 11 | scroll rates 2 | 730 | -4 | 19/57 | 65 | 524 |  |
| 12 | scroll rates back | 689 | -6 |  |  | 521 |  |
| 13 | restore rates list after scrolls | 10 | -1 | 11/25 | 36 | 543 |  |
| 14 | open lenders | 28 | -5 | 23/27 | 150 | 534 |  |
| 15 | scroll lenders | 825 | +21 | 25/28 | 125 | 535 |  |
| 16 | back from lenders | 26 | -2 | 6/7 | 150 | 546 |  |
| 17 | switch to savings and see a priced account | 31 | -6 | 25/61 | 65 | 548 |  |
| 18 | open savings published catalogue from rates | 27 | -5 | 19/39 | 77 | 550 |  |
| 19 | back from savings catalogue | 34 | +6 | 16/33 | 85 | 568 |  |
| 20 | switch to term deposits and see a priced offer | 29 | -6 | 39/92 | 57 | 600 |  |
| 21 | open td published catalogue from rates | 28 | -2 | 21/36 | 77 | 583 |  |
| 22 | back from td catalogue | 30 | 0 | 15/35 | 69 | 597 |  |
| 23 | switch to home loans | 31 | 0 | 7/15 | 46 | 619 |  |
| 24 | open filters | 32 | +3 | 23/28 | 85 | 625 |  |
| 25 | close filters | 26 | -1 | 9/10 | 129 | 628 |  |
| 26 | open market from rates changes | 35 | +3 | 12/34 | 48 | 624 |  |
| 27 | return to rates after changes | 25 | -5 | 13/35 | 53 | 668 |  |
| 28 | open market | 31 | -7 | 9/32 | 44 | 666 |  |
| 29 | open bank behaviour | 26 | -8 | 18/38 | 73 | 656 |  |
| 30 | compare responses to cuts | 32 | +4 | 6/15 | 38 | 651 |  |
| 31 | return from bank behaviour | 33 | +3 | 16/32 | 65 | 674 |  |
| 32 | open bank response fact sheet | 29 | -5 | 21/48 | 65 | 673 |  |
| 33 | verify and dismiss native bank response share | 10 | -1 | 9/16 | 150 | 655 |  |
| 34 | return from bank response fact sheet | 32 | 0 | 11/25 | 57 | 683 |  |
| 35 | open rba | 2524 | +41 | 75/139 | 48 | 671 |  |
| 36 | scroll rba | 709 | -27 | 20/68 | 57 | 669 |  |
| 37 | back from rba | 30 | -5 | 9/22 | 57 | 699 |  |
| 38 | collapse market movers before sharing | 32 | -69 | 5/15 | 34 | 694 |  |
| 39 | collapse customer benefit before sharing | 27 | -1 | 6/16 | 34 | 679 |  |
| 40 | verify and dismiss native Market changes share | 17 | +6 | 20/66 | 48 | 670 |  |
| 41 | scroll market | 713 | -17 | 18/52 | 53 | 670 |  |
| 42 | open saved | 32 | 0 | 7/15 | 48 | 672 |  |
| 43 | return to rates | 29 | +1 | 12/37 | 48 | 713 |  |
| 44 | verify Income Plus rate history | 67 | +34 | 118/276 | 61 | 245 | 1 errors |
| 45 | start category switch | 11 | -2 | 42/97 | 65 | 326 | boot js-start 404457, layout-mounted 404741, hydrated 404890, cache-read 405653, core-ready 406142, splash-hide 406297, manifest 408002, resolved 408415, details-cache-read 413750, suitability-built 413750, post-refresh-wait 413977, rows-prepared 417101, search-index-idle 417101, detail-filters-idle 417101, leading-requested 417101, last-intent 417101, last-pricing 417450, leading-scoped 419465, leading-page 419465, pricing-ready 423247, last-rows 423247, rates-ready 423561, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 120, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5120, filter-runs 2, filter-rows 37601, filter-yields 8, filter-ms 110, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 38 |
| 46 | open term deposits | 32 | -12 | 49/114 | 65 | 374 |  |
| 47 | verify term deposit rates | 739 | -46 | 24/66 | 57 | 416 |  |
| 48 | inspect term deposit quote | 34 | -6 | 17/45 | 69 | 428 |  |
| 49 | return from term deposit quote | 40 | -6 | 9/25 | 53 | 420 |  |
| 50 | restore home loans | 28 | -14 | 11/30 | 53 | 433 |  |
| 51 | start search from rates | 11 | -3 | 11/27 | 42 | 465 |  |
| 52 | open savings search | 28 | -7 | 25/57 | 69 | 473 |  |
| 53 | inspect savings quote | 31 | -11 | 19/38 | 57 | 480 |  |
| 54 | return from savings quote | 31 | -5 | 9/25 | 53 | 475 |  |
| 55 | search Macquarie | 213 | +145 | 42/67 | 101 | 490 |  |
| 56 | verify Macquarie result | 12 | -1 | 15/15 | 16 | 481 | 1 errors |
| 57 | clear query and restore results | 27 | -3 | 20/33 | 65 | 496 |  |
| 58 | return from savings search | 31 | -6 | 12/22 | 48 | 500 |  |
| 59 | start filter rollback | 10 | -1 | 12/30 | 44 | 517 | 29 errors |
| 60 | open mortgage filter draft | 33 | -7 | 18/26 | 150 | 510 |  |
| 61 | select fixed in draft | 31 | -1 | 10/13 | 85 | 507 |  |
| 62 | discard unsaved filter draft | 25 | -6 | 6/7 | 109 | 509 |  |
| 63 | verify fixed was not applied | 33 | +4 | 20/28 | 150 | 513 |  |
| 64 | close verified filter draft | 26 | -2 | 8/11 | 93 | 512 |  |
| 65 | start save from rates | 10 | 0 |  |  | 509 |  |
| 66 | open unsaved rate | 27 | -6 | 13/32 | 53 | 523 |  |
| 67 | save a rate | 42 | +11 | 18/19 | 250 | 517 |  |
| 68 | keep alerts off | 25 | -1 | 5/5 | 117 | 517 |  |
| 69 | leave saved product | 30 | -4 | 10/26 | 48 | 521 |  |
| 70 | restart with a saved rate | 4032 | -386 | 35/81 | 61 | 266 | 1 errors; start 3839ms |
| 71 | verify saved rate after restart | 27 | -2 | 14/39 | 109 | 214 |  |
| 72 | dismiss update before saved product | 11 | -2 |  |  | 320 |  |
| 73 | open product from saved rates | 26 | -7 | 89/196 | 57 | 367 |  |
| 74 | remove saved rate | 26 | -4404 | 4/16 | 32 | 360 |  |
| 75 | leave removed product | 31 | +2 | 6/11 | 61 | 332 |  |
| 76 | follow browse rates recovery | 4304 | +4245 | 45/103 | 61 | 452 |  |
| 77 | start compare from rates | 15 | +2 | 12/25 | 46 | 446 | boot js-start 534774, layout-mounted 535077, hydrated 535986, cache-read 536686, core-ready 537134, splash-hide 537171, manifest 538242, resolved 538610, post-refresh-wait 538716, details-cache-read 574053, suitability-built 574063, rows-prepared 588243, search-index-idle 588243, detail-filters-idle 588243, leading-requested 588243, last-intent 588243, last-pricing 589073, leading-scoped 590575, leading-page 590575, pricing-ready 595033, last-rows 595033, rates-ready 595341, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 129, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5548, filter-runs 2, filter-rows 37601, filter-yields 7, filter-ms 115, sort-runs 1, sort-rows 2122, sort-yields 1, sort-ms 16 |
| 78 | enter selection mode | 44 | +11 | 8/15 | 57 | 465 |  |
| 79 | select first comparison rate | 26 | +1 | 7/17 | 40 | 458 |  |
| 80 | select second comparison rate | 25 | -2155 | 5/16 | 32 | 466 |  |
| 81 | open two-rate comparison | 4444 | +4418 | 15/34 | 117 | 491 |  |
| 82 | return from two-rate comparison | 33 | -7 | 16/36 | 57 | 499 |  |
| 83 | open savings profile | 10 | 0 | 7/28 | 48 | 505 |  |
| 84 | open savings features | 24 | -36 | 22/25 | 150 | 499 |  |
| 85 | require Card access | 45 | +18 | 10/17 | 81 | 527 |  |
| 86 | require PayID | 8753 | +2301 | 11/16 | 69 | 496 |  |
| 87 | require Unlimited transactions | 45 | +6 | 13/15 | 61 | 519 |  |
| 88 | require Bill payment | 8633 | +67 | 13/16 | 69 | 522 |  |
| 89 | save four savings features | 39 | +8 | 15/16 | 85 | 528 |  |
| 90 | open savings rate kinds | 10917 | +2332 | 25/29 | 150 | 538 |  |
| 91 | choose ongoing savings | 34 | -3 | 18/24 | 117 | 535 |  |
| 92 | reconcile saved savings matches | 2220 | +78 | 27/58 | 65 | 550 |  |
| 93 | narrow saved accounts to an empty search | 68 | -17 | 93/121 | 125 | 553 |  |
| 94 | reset empty savings view | 39 | +12 | 19/31 | 61 | 556 | 1 errors |
| 95 | open a priced matching account | 33 | +6 | 18/40 | 53 | 561 | 1 errors |
| 96 | restore audit profile | 10 | -1 | 7/27 | 34 | 558 |  |
| 97 | clear audit requirements | 26 | -7 | 24/65 | 53 | 561 |  |
| 98 | leave savings profile | 8583 | +32 | 9/27 | 57 | 569 |  |
| 99 | restore home loans rates | 12 | -2 | 45/98 | 65 | 576 |  |

## Fatal lines
```
59 E/unknown:MountItemDispatcher(11561): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8710 for commandId: blur
```

## Errors

### 1 open app
```
12-12 05:53:25.683 E/australianrates( 6071): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Income Plus rate history
```
12-12 05:59:01.166 E/australianrates(11561): Not starting debugger since process cannot load the jdwp agent.
```

### 56 verify Macquarie result
```
12-12 06:00:19.959 E/FrameTracker(11561): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 59 start filter rollback
```
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	... 19 more
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at B3.h.doFrame(SourceFile:1)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.os.Handler.handleCallback(Handler.java:958)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.os.Looper.loop(Looper.java:294)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.os.Looper.loopOnce(Looper.java:205)
12-12 06:00:28.871 E/unknown:MountItemDispatcher(11561): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-12 06:01:11.291 E/australianrates(13708): Not starting debugger since process cannot load the jdwp agent.
```

### 94 reset empty savings view
```
12-12 06:04:09.055 E/FrameTracker(13708): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 95 open a priced matching account
```
12-12 06:04:12.967 E/FrameTracker(13708): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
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
Direct bank CDR product checks: read 333, bank response unavailable 12
CDR values within rate type and published term: value present 4907, value absent 20, retail scope differs 9, retail scope unverified 15, source payment conflict 2, retail payment corroborated 24, source payment unverified 577, unmatched scope 5
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open app: No visible product rows

