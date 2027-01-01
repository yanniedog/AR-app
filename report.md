# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 1 broken, 7 friction, 3 slower**

- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "Refresh failed · Observed: 1 Jan 2027" shown on "restart with a saved rate"
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.8 s after "require PayID"
- Friction: No reaction for at least 6.4 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "open td published catalogue from rates" content 3.2 s to 6.2 s
- Slower: "inspect savings quote" content 3.3 s to 6.5 s
- Slower: "return from two-rate comparison" content 3.3 s to 5.3 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 41.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 11.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode session | 100 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 6
Baseline 1.0.611

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 17418 | -24319 | 230/461 | 69 | 568 | 1 errors; start 2843ms |
| 2 | open Rates from Market | 8188 | -18425 | 168/316 | 65 | 614 |  |
| 3 | open product | 70 | -24 | 15/26 | 89 | 632 | boot js-start 59683, layout-mounted 60342, cache-read 60533, hydrated 60762, splash-hide 60762, manifest 62036, resolved 62066, core-fetched 71934, core-saved 73541, browse-ready 73661, market-core 73853, details-start 78674, rows-prepared 89328, search-index-idle 89328, detail-filters-idle 89328, leading-requested 89328, last-intent 89328, last-pricing 89953, leading-scoped 98185, leading-page 98185, pricing-ready 100144, last-rows 100144, rates-ready 101349, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 8560, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 691, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 336 |
| 4 | scroll product | 786 | -51 | 26/59 | 57 | 636 |  |
| 5 | scroll open fees and features | 722 | -157 | 39/89 | 73 | 723 |  |
| 6 | scroll open eligibility and constraints | 5530 | -1038 | 44/82 | 65 | 578 |  |
| 7 | scroll product sources | 754 | -44 | 26/60 | 57 | 577 |  |
| 8 | scroll past attributes to history | 770 | -108 | 28/57 | 73 | 601 |  |
| 9 | back to rates | 41 | -119 | 32/58 | 61 | 570 |  |
| 10 | scroll rates 1 | 775 | -85 | 33/51 | 81 | 660 |  |
| 11 | scroll rates 2 | 769 | -66 | 28/51 | 69 | 698 |  |
| 12 | scroll rates back | 694 | -17 |  |  | 704 |  |
| 13 | restore rates list after scrolls | 16 | -9 | 24/41 | 61 | 716 |  |
| 14 | open lenders | 45 | -3729 | 20/25 | 250 | 734 |  |
| 15 | scroll lenders | 869 | -91 | 28/29 | 113 | 732 |  |
| 16 | back from lenders | 33 | -45 | 7/8 | 89 | 736 |  |
| 17 | switch to savings and see a priced account | 63 | +5 | 36/63 | 69 | 696 |  |
| 18 | open savings published catalogue from rates | 41 | -7029 | 20/36 | 89 | 689 |  |
| 19 | back from savings catalogue | 37 | -16 | 20/32 | 89 | 703 |  |
| 20 | switch to term deposits and see a priced offer | 41 | -3456 | 35/69 | 65 | 739 |  |
| 21 | open td published catalogue from rates | 2233 | +2176 | 22/38 | 85 | 734 |  |
| 22 | back from td catalogue | 40 | -18 | 20/32 | 85 | 765 |  |
| 23 | switch to home loans | 68 | -13 | 9/11 | 101 | 806 |  |
| 24 | open filters | 33 | -33 | 24/29 | 121 | 794 |  |
| 25 | close filters | 37 | -24 | 9/11 | 109 | 793 |  |
| 26 | open market from rates changes | 41 | -29 | 27/54 | 61 | 799 |  |
| 27 | return to rates after changes | 38 | -18 | 16/24 | 101 | 801 |  |
| 28 | open market | 34 | -50 | 18/29 | 101 | 801 |  |
| 29 | open bank behaviour | 41 | -48 | 19/35 | 97 | 808 |  |
| 30 | compare responses to other RBA direction | 787 | -166 | 25/37 | 73 | 806 |  |
| 31 | return from bank behaviour | 50 | -13 | 18/35 | 77 | 811 |  |
| 32 | open bank response fact sheet | 40 | -19 | 24/46 | 65 | 814 |  |
| 33 | verify and dismiss native bank response share | 15 | -5 | 11/20 | 200 | 812 |  |
| 34 | return from bank response fact sheet | 41 | -15 | 13/25 | 65 | 814 |  |
| 35 | open rba | 2556 | -345 | 48/74 | 48 | 834 |  |
| 36 | scroll rba | 798 | -11 | 22/61 | 61 | 824 |  |
| 37 | back from rba | 34 | -21 | 9/21 | 61 | 827 |  |
| 38 | collapse market movers before sharing | 34 | -26 | 5/10 | 69 | 823 |  |
| 39 | open customer benefit ranks | 41 | -13 | 7/15 | 57 | 826 |  |
| 40 | collapse customer benefit before sharing | 36 | -20 | 7/14 | 53 | 824 |  |
| 41 | verify and dismiss native Market changes share | 14 | -7 | 25/62 | 57 | 827 |  |
| 42 | scroll market | 772 | -30 | 19/46 | 73 | 825 |  |
| 43 | open saved | 43 | -12 | 17/35 | 57 | 829 |  |
| 44 | open saved bonus planner | 35 | -33 | 8/15 | 65 | 827 |  |
| 45 | inspect savings switch costs | 31 | -28 | 6/14 | 57 | 828 |  |
| 46 | collapse savings switch costs | 33 | -20 | 8/14 | 44 | 828 |  |
| 47 | return to rates | 30 | -23 | 18/27 | 89 | 836 |  |
| 48 | verify Income Plus rate history | 87 | -2628 | 19/35 | 200 | 430 | 1 errors |
| 49 | start category switch | 11 | -89 | 47/102 | 65 | 437 | 2 errors; boot js-start 543339, layout-mounted 543743, hydrated 544008, splash-hide 544008, cache-read 546145, core-ready 546160, manifest 551290, resolved 551389, rows-prepared 552016, search-index-idle 552016, detail-filters-idle 552016, leading-requested 552016, last-intent 552016, last-pricing 552515, leading-scoped 553785, leading-page 553785, pricing-ready 554728, last-rows 554728, rates-ready 555057, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1755, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 152, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 69 |
| 50 | open term deposits | 3776 | -10119 | 68/134 | 65 | 480 |  |
| 51 | verify term deposit rates | 703 | -62 | 18/26 | 73 | 480 |  |
| 52 | inspect term deposit quote | 38 | -21 | 15/33 | 61 | 492 |  |
| 53 | return from term deposit quote | 33 | -16 | 10/22 | 69 | 499 |  |
| 54 | restore home loans | 38 | -12 | 19/32 | 65 | 599 |  |
| 55 | start search from rates | 14 | -14 | 10/22 | 53 | 471 |  |
| 56 | open savings search | 47 | -9760 | 26/50 | 61 | 585 |  |
| 57 | inspect savings quote | 4374 | +4322 | 13/31 | 69 | 624 |  |
| 58 | return from savings quote | 33 | -22 | 12/26 | 65 | 622 |  |
| 59 | search Macquarie | 55 | -38 | 54/83 | 150 | 653 |  |
| 60 | verify Macquarie result | 13 | -10 | 10/15 | 16 | 642 | 1 errors |
| 61 | clear query and restore results | 34 | -30 | 17/28 | 65 | 663 |  |
| 62 | return from savings search | 31 | -3231 | 14/21 | 48 | 663 |  |
| 63 | start filter rollback | 14 | -14 | 14/26 | 57 | 682 | 29 errors |
| 64 | open mortgage filter draft | 34 | -22431 | 21/27 | 150 | 683 |  |
| 65 | select fixed in draft | 35 |  | 9/13 | 113 | 664 |  |
| 66 | discard unsaved filter draft | 33 |  | 5/9 | 150 | 677 |  |
| 67 | verify fixed was not applied | 34 |  | 18/23 | 150 | 680 |  |
| 68 | close verified filter draft | 32 |  | 7/9 | 117 | 671 |  |
| 69 | start save from rates | 12 | -14 | 1/1 | 16 | 667 |  |
| 70 | open unsaved rate | 34 | -65 | 15/28 | 77 | 681 |  |
| 71 | save a rate | 36 | -17 | 22/28 | 150 | 674 |  |
| 72 | keep alerts off | 29 | -28 | 5/5 | 133 | 673 |  |
| 73 | leave saved product | 30 | -22 | 10/25 | 65 | 677 |  |
| 74 | restart with a saved rate | 6158 | -7348 | 82/166 | 81 | 323 | 20 errors; start 2631ms |
| 75 | verify saved rate after restart | 33 | -4683 | 19/33 | 105 | 323 |  |
| 76 | dismiss update before saved product | 13 | -7 |  |  | 311 |  |
| 77 | open product from saved rates | 37 | -35 | 14/29 | 65 | 611 |  |
| 78 | remove saved rate | 39 | -21 | 6/15 | 85 | 611 |  |
| 79 | leave removed product | 33 | -32 | 10/23 | 57 | 611 |  |
| 80 | follow browse rates recovery | 3124 | -3312 | 71/139 | 61 | 640 | boot js-start 731200, layout-mounted 731682, hydrated 732491, splash-hide 732491, cache-read 734881, core-ready 734929, market-core 735029, rows-prepared 793013, search-index-idle 793013, detail-filters-idle 793013, leading-requested 793013, last-intent 793013, last-pricing 793505, leading-scoped 796602, leading-page 796602, pricing-ready 798080, last-rows 798080, rates-ready 798961, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3625, filter-runs 2, filter-rows 34851, filter-yields 15, filter-ms 524, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 219 |
| 81 | start compare from rates | 13 | -10 | 13/30 | 57 | 655 |  |
| 82 | enter selection mode | 38 | -25 | 9/19 | 46 | 662 |  |
| 83 | select first comparison rate | 38 | -30 | 9/17 | 34 | 667 |  |
| 84 | select second comparison rate | 49 | -5 | 73/138 | 73 | 684 |  |
| 85 | open two-rate comparison | 46 | -24 | 25/38 | 89 | 586 |  |
| 86 | return from two-rate comparison | 2260 | +2189 | 22/31 | 81 | 590 |  |
| 87 | open savings profile | 13 | -10 | 11/29 | 65 | 587 |  |
| 88 | open savings features | 37 | -11571 | 18/24 | 150 | 581 |  |
| 89 | require Card access | 40 | -66 | 12/16 | 73 | 598 |  |
| 90 | require PayID | 8985 | +1977 | 13/17 | 81 | 664 |  |
| 91 | require Unlimited transactions | 4367 | -2612 | 11/16 | 57 | 676 |  |
| 92 | require Bill payment | 8620 | -911 | 12/17 | 65 | 690 |  |
| 93 | save four savings features | 4354 | -5051 | 11/16 | 113 | 685 |  |
| 94 | open savings rate kinds | 36 | -27 | 22/24 | 150 | 663 |  |
| 95 | choose ongoing savings | 41 | -4652 | 16/23 | 81 | 684 |  |
| 96 | reconcile saved savings matches | 22259 | -138 | 20/44 | 57 | 692 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 97 | restore audit profile | 12 | -9 | 9/26 | 46 | 675 |  |
| 98 | clear audit requirements | 37 | -56 | 20/68 | 53 | 674 |  |
| 99 | leave savings profile | 33 | -9209 | 17/36 | 65 | 691 |  |
| 100 | restore home loans rates | 3020 | +2973 | 38/89 | 65 | 706 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(11668): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9876 for commandId: blur
```

## Errors

### 1 open app
```
01-01 22:23:03.003 E/australianrates( 4589): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 22:31:06.867 E/australianrates(11668): Not starting debugger since process cannot load the jdwp agent.
```

### 49 start category switch
```
01-01 22:31:14.416 W/ReactNativeJS(11668): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
01-01 22:31:15.233 W/ReactNativeJS(11668): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-2027-01-01-r000001/manifest.json ctx=manifest
```

### 60 verify Macquarie result
```
01-01 22:32:48.503 E/FrameTracker(11668): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	... 19 more
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.os.Looper.loop(Looper.java:294)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 22:33:06.309 E/unknown:MountItemDispatcher(11668): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 74 restart with a saved rate
```
01-01 22:34:14.944 E/australianrates(14421): Not starting debugger since process cannot load the jdwp agent.
01-01 22:34:20.645 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
01-01 22:34:21.381 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
01-01 22:34:22.837 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
01-01 22:34:22.916 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
01-01 22:34:23.746 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
01-01 22:34:24.475 E/ReactNativeJS(14421): [AR error] store: refresh failed: asset HTTP 502
01-01 22:34:24.475 W/ReactNativeJS(14421): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 2 / 116 | 3 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 60
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11, history unavailable 2
Direct bank CDR product checks: read 257, bank response unavailable 19
CDR values within rate type and published term: value present 4531, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment unverified 256, source payment conflict 30, retail payment corroborated 24, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

