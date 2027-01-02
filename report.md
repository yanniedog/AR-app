# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 2 broken, 8 friction, 3 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 15.1 s loading capture window · loading samples at least 9.5 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "start search from rates" content 0.0 s to 2.1 s
- Slower: "inspect savings quote" content 2.8 s to 6.8 s
- Slower: "return from two-rate comparison" content 2.5 s to 4.9 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 46.4 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 11.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode session | 97 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 5
Baseline 1.0.611

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 20371 | -1970 | 287/481 | 73 | 567 | 1 errors; start 2829ms |
| 2 | open Rates from Market | 8244 | -4678 | 174/262 | 77 | 604 |  |
| 3 | open product | 85 | -15 | 16/30 | 81 | 632 | boot js-start 74252, layout-mounted 74851, cache-read 74916, hydrated 75057, splash-hide 75057, manifest 76334, resolved 76392, core-fetched 86366, core-saved 89046, browse-ready 89084, market-core 89569, details-start 94996, rows-prepared 105635, search-index-idle 105635, detail-filters-idle 105636, leading-requested 105636, last-intent 105636, last-pricing 106191, leading-scoped 114054, leading-page 114054, pricing-ready 117124, last-rows 117124, rates-ready 120667, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 37, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9609, filter-runs 2, filter-rows 34851, filter-yields 37, filter-ms 2943, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 390 |
| 4 | scroll product | 801 | -5 | 26/56 | 57 | 631 |  |
| 5 | scroll open fees and features | 768 | -52 | 43/83 | 81 | 717 |  |
| 6 | scroll open eligibility and constraints | 786 | -49 | 30/57 | 65 | 660 |  |
| 7 | scroll product sources | 753 | -75 | 30/57 | 57 | 564 |  |
| 8 | scroll past attributes to history | 732 | -4797 | 29/60 | 73 | 577 |  |
| 9 | back to rates | 42 | -2355 | 35/57 | 73 | 563 |  |
| 10 | scroll rates 1 | 732 | -37 | 33/57 | 73 | 634 |  |
| 11 | scroll rates 2 | 781 | +29 | 17/31 | 69 | 680 |  |
| 12 | scroll rates back | 693 | -4 |  |  | 701 |  |
| 13 | restore rates list after scrolls | 15 | -3 | 20/37 | 61 | 715 |  |
| 14 | open lenders | 39 | -11 | 21/23 | 150 | 702 |  |
| 15 | scroll lenders | 819 | -20 | 23/24 | 121 | 680 |  |
| 16 | back from lenders | 48 | +4 | 9/10 | 150 | 685 |  |
| 17 | switch to savings and see a priced account | 45 | +3 | 31/54 | 69 | 695 |  |
| 18 | open savings published catalogue from rates | 44 | -2 | 22/37 | 93 | 690 |  |
| 19 | back from savings catalogue | 40 | +1 | 18/32 | 81 | 710 |  |
| 20 | switch to term deposits and see a priced offer | 2844 | -360 | 41/73 | 73 | 746 |  |
| 21 | open td published catalogue from rates | 46 | +4 | 20/36 | 89 | 743 |  |
| 22 | back from td catalogue | 42 | 0 | 22/32 | 81 | 772 |  |
| 23 | switch to home loans | 40 | -3 | 9/12 | 105 | 815 |  |
| 24 | open filters | 44 | -13 | 22/27 | 150 | 802 |  |
| 25 | close filters | 47 | +9 | 7/9 | 150 | 819 |  |
| 26 | open market from rates changes | 39 | -1 | 22/55 | 69 | 806 |  |
| 27 | return to rates after changes | 44 | +7 | 19/30 | 81 | 814 |  |
| 28 | open market | 37 | -10 | 17/31 | 65 | 810 |  |
| 29 | open bank behaviour | 42 | +5 | 18/34 | 81 | 818 |  |
| 30 | compare responses to other RBA direction | 785 | -9 | 24/39 | 73 | 815 |  |
| 31 | return from bank behaviour | 60 | -2175 | 18/33 | 69 | 819 |  |
| 32 | open bank response fact sheet | 44 | +3 | 29/54 | 65 | 822 |  |
| 33 | verify and dismiss native bank response share | 14 | -1 | 11/20 | 150 | 820 |  |
| 34 | return from bank response fact sheet | 42 | -2 | 12/25 | 69 | 824 |  |
| 35 | open rba | 60 | -2646 | 37/58 | 53 | 840 |  |
| 36 | scroll rba | 819 | -5 | 28/59 | 65 | 833 |  |
| 37 | back from rba | 43 | 0 | 9/20 | 65 | 835 |  |
| 38 | collapse market movers before sharing | 40 | -2 | 5/13 | 42 | 831 |  |
| 39 | open customer benefit ranks | 40 | -1 | 7/15 | 57 | 834 |  |
| 40 | collapse customer benefit before sharing | 36 | -17 | 8/15 | 48 | 832 |  |
| 41 | verify and dismiss native Market changes share | 15 | -1 | 28/57 | 65 | 835 |  |
| 42 | scroll market | 815 | +36 | 24/45 | 69 | 833 |  |
| 43 | open saved | 45 | +6 | 15/30 | 81 | 837 |  |
| 44 | open saved bonus planner | 44 | +2 | 7/14 | 53 | 835 |  |
| 45 | inspect savings switch costs | 38 | -4 | 8/12 | 65 | 836 |  |
| 46 | collapse savings switch costs | 39 | -4 | 7/13 | 48 | 836 |  |
| 47 | return to rates | 42 | +3 | 16/20 | 150 | 827 |  |
| 48 | verify Income Plus rate history | 2718 | -209 | 22/33 | 200 | 442 | 1 errors |
| 49 | start category switch | 15 | -12 | 53/93 | 73 | 428 | boot js-start 573585, layout-mounted 573798, hydrated 573904, splash-hide 573904, cache-read 575771, core-ready 575789, manifest 579568, resolved 579639, rows-prepared 584585, search-index-idle 584585, detail-filters-idle 584585, leading-requested 584585, last-intent 584585, last-pricing 585475, leading-scoped 586636, leading-page 586636, pricing-ready 587726, last-rows 587726, rates-ready 588093, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1706, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 165, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 74 |
| 50 | open term deposits | 6088 | -1079 | 145/260 | 65 | 477 |  |
| 51 | verify term deposit rates | 814 | +23 | 30/52 | 69 | 478 |  |
| 52 | inspect term deposit quote | 45 | +2 | 19/30 | 81 | 491 |  |
| 53 | return from term deposit quote | 46 | +2 | 14/23 | 85 | 496 |  |
| 54 | restore home loans | 45 | +5 | 14/28 | 57 | 542 |  |
| 55 | start search from rates | 15 | -1 | 69/126 | 69 | 678 |  |
| 56 | open savings search | 93 | -2977 | 28/47 | 77 | 544 |  |
| 57 | inspect savings quote | 4569 | +4526 | 15/28 | 81 | 581 |  |
| 58 | return from savings quote | 38 | -8893 | 13/24 | 61 | 578 |  |
| 59 | search Macquarie | 83 | -41 | 51/64 | 150 | 608 |  |
| 60 | verify Macquarie result | 16 | +2 | 16/16 | 17 | 602 | 1 errors |
| 61 | clear query and restore results | 38 | -6 | 16/27 | 69 | 619 |  |
| 62 | return from savings search | 40 | -2902 | 35/60 | 65 | 676 |  |
| 63 | start filter rollback | 14 | -3 | 13/22 | 65 | 673 | 29 errors |
| 64 | open mortgage filter draft | 22350 | +17 | 19/20 | 300 | 670 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4772 |  |  |  |  |  |
| 66 | start save from rates | 17 | -1 | 15/18 | 121 | 676 |  |
| 67 | open unsaved rate | 42 | -4 | 15/31 | 69 | 649 |  |
| 68 | save a rate | 48 | +11 | 22/27 | 200 | 641 |  |
| 69 | keep alerts off | 36 | -5 | 3/3 | 125 | 641 |  |
| 70 | leave saved product | 37 | -2 | 12/20 | 101 | 658 |  |
| 71 | restart with a saved rate | 8283 | +1663 | 127/218 | 73 | 312 | 1 errors; start 1913ms |
| 72 | verify saved rate after restart | 41 | -2 | 20/48 | 129 | 312 |  |
| 73 | dismiss update before saved product | 14 | 0 |  |  | 302 |  |
| 74 | open product from saved rates | 42 | +5 | 15/27 | 73 | 504 |  |
| 75 | remove saved rate | 43 | +3 | 7/15 | 61 | 473 |  |
| 76 | leave removed product | 42 | +3 | 15/22 | 69 | 474 |  |
| 77 | follow browse rates recovery | 3698 | -51 | 81/128 | 73 | 500 |  |
| 78 | start compare from rates | 16 | +2 | 15/25 | 65 | 517 | boot js-start 779271, layout-mounted 779621, hydrated 779804, splash-hide 779804, cache-read 784491, core-ready 784559, market-core 784858, manifest 786106, resolved 786472, post-refresh-wait 787068, rows-prepared 844094, search-index-idle 844094, detail-filters-idle 844094, leading-requested 844094, last-intent 844094, last-pricing 844909, leading-scoped 847859, leading-page 847859, pricing-ready 849758, last-rows 849758, rates-ready 850802, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4165, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 644, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 225 |
| 79 | enter selection mode | 39 | -3 | 8/16 | 44 | 523 |  |
| 80 | select first comparison rate | 36 | 0 | 11/17 | 61 | 527 |  |
| 81 | select second comparison rate | 51 | +5 | 47/76 | 69 | 628 |  |
| 82 | open two-rate comparison | 40 | +2 | 21/32 | 117 | 577 |  |
| 83 | return from two-rate comparison | 2341 | +2305 | 21/30 | 81 | 579 |  |
| 84 | open savings profile | 14 | 0 | 11/25 | 61 | 573 |  |
| 85 | open savings features | 35 | -4 | 19/20 | 200 | 568 |  |
| 86 | require Card access | 37 | 0 | 12/14 | 77 | 583 |  |
| 87 | require PayID | 6594 | +84 | 11/16 | 65 | 621 |  |
| 88 | require Unlimited transactions | 4468 | -2148 | 11/16 | 85 | 677 |  |
| 89 | require Bill payment | 6684 | +181 | 14/17 | 73 | 676 |  |
| 90 | save four savings features | 4470 | -2254 | 13/15 | 77 | 677 |  |
| 91 | open savings rate kinds | 36 | -2 | 22/24 | 121 | 656 |  |
| 92 | choose ongoing savings | 34 | -8 | 15/19 | 129 | 661 |  |
| 93 | reconcile saved savings matches | 22328 | +29 | 29/47 | 69 | 696 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 94 | restore audit profile | 13 | -2 | 12/24 | 61 | 677 |  |
| 95 | clear audit requirements | 36 | -5 | 27/63 | 61 | 668 |  |
| 96 | leave savings profile | 6656 | -2064 | 18/29 | 61 | 687 |  |
| 97 | restore home loans rates | 14 | -30 | 53/83 | 77 | 713 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12165): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8590 for commandId: blur
```

## Errors

### 1 open app
```
01-02 00:59:14.563 E/australianrates( 5141): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 01:07:34.624 E/australianrates(12165): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 01:09:25.281 E/FrameTracker(12165): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	... 19 more
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.os.Looper.loop(Looper.java:294)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 01:09:44.498 E/unknown:MountItemDispatcher(12165): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
01-02 01:11:00.489 E/australianrates(14905): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 8 / 495 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 262, bank response unavailable 19
CDR values within rate type and published term: value present 4629, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

