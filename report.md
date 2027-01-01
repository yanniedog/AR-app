# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 2 broken, 9 friction, 3 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: Settle budget exceeded on "open mortgage filter draft" · destination verified afterwards
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 47% to 63% on "scroll past attributes to history"
- Slower: Dropped frames 54% to 71% on "open savings published catalogue from rates"
- Slower: "restore home loans rates" content 0.0 s to 2.1 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 45.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 12.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 19233 | -496 | 288/456 | 81 | 584 | 1 errors; start 3030ms |
| 2 | open Rates from Market | 8009 | +1452 | 174/270 | 77 | 607 |  |
| 3 | open product | 97 | +20 | 19/29 | 85 | 641 | boot js-start 68482, layout-mounted 69002, cache-read 69109, hydrated 69205, splash-hide 69205, manifest 70780, resolved 70933, core-fetched 80900, core-saved 82390, browse-ready 82553, market-core 82906, details-start 87322, rows-prepared 99457, search-index-idle 99457, detail-filters-idle 99457, leading-requested 99457, last-intent 99457, last-pricing 99592, leading-scoped 108472, leading-page 108472, pricing-ready 111120, last-rows 111120, rates-ready 114340, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9858, filter-runs 2, filter-rows 34851, filter-yields 30, filter-ms 2520, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 453 |
| 4 | scroll product | 806 | -30 | 12/23 | 77 | 635 |  |
| 5 | scroll open fees and features | 797 | +67 | 47/82 | 69 | 715 |  |
| 6 | scroll open eligibility and constraints | 840 | +44 | 29/59 | 65 | 683 |  |
| 7 | scroll product sources | 790 | +49 | 41/72 | 69 | 840 |  |
| 8 | scroll past attributes to history | 756 | +1 | 32/51 | 69 | 845 |  |
| 9 | back to rates | 45 | +3 | 29/49 | 69 | 606 |  |
| 10 | scroll rates 1 | 807 | +50 | 33/55 | 73 | 649 |  |
| 11 | scroll rates 2 | 727 | -16 | 20/28 | 85 | 698 |  |
| 12 | scroll rates back | 710 | +10 |  |  | 727 |  |
| 13 | restore rates list after scrolls | 19 | +4 | 26/43 | 65 | 734 |  |
| 14 | open lenders | 50 | 0 | 23/25 | 200 | 724 |  |
| 15 | scroll lenders | 811 | -82 | 18/20 | 129 | 700 |  |
| 16 | back from lenders | 47 | +4 | 7/7 | 150 | 698 |  |
| 17 | switch to savings and see a priced account | 63 | +12 | 32/51 | 73 | 705 |  |
| 18 | open savings published catalogue from rates | 40 | -1 | 24/34 | 101 | 698 |  |
| 19 | back from savings catalogue | 43 | -4 | 20/32 | 113 | 715 |  |
| 20 | switch to term deposits and see a priced offer | 42 | +4 | 37/62 | 73 | 754 |  |
| 21 | open td published catalogue from rates | 41 | 0 | 25/36 | 93 | 738 |  |
| 22 | back from td catalogue | 53 | +10 | 20/29 | 105 | 773 |  |
| 23 | switch to home loans | 43 | -1 | 7/9 | 117 | 825 |  |
| 24 | open filters | 46 | -9 | 24/27 | 150 | 807 |  |
| 25 | close filters | 39 | 0 | 10/10 | 200 | 803 |  |
| 26 | open market from rates changes | 43 | 0 | 26/50 | 81 | 810 |  |
| 27 | return to rates after changes | 46 | +7 | 17/25 | 93 | 817 |  |
| 28 | open market | 45 | +4 | 21/35 | 81 | 819 |  |
| 29 | open bank behaviour | 42 | +2 | 20/33 | 101 | 822 |  |
| 30 | compare responses to other RBA direction | 829 | +29 | 22/40 | 73 | 820 |  |
| 31 | return from bank behaviour | 51 | -10 | 19/31 | 85 | 824 |  |
| 32 | open bank response fact sheet | 63 | +10 | 31/52 | 65 | 826 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 14/22 | 150 | 825 |  |
| 34 | return from bank response fact sheet | 43 | -1 | 12/23 | 73 | 828 |  |
| 35 | open rba | 2562 | +148 | 55/74 | 53 | 845 |  |
| 36 | scroll rba | 768 | -46 | 28/59 | 61 | 838 |  |
| 37 | back from rba | 40 | +3 | 9/19 | 65 | 840 |  |
| 38 | collapse market movers before sharing | 40 | 0 | 7/14 | 93 | 836 |  |
| 39 | open customer benefit ranks | 39 | +5 | 8/14 | 65 | 838 |  |
| 40 | collapse customer benefit before sharing | 33 | -2 | 7/14 | 48 | 836 |  |
| 41 | verify and dismiss native Market changes share | 13 | +1 | 30/59 | 73 | 840 |  |
| 42 | scroll market | 775 | -43 | 21/47 | 69 | 837 |  |
| 43 | open saved | 41 | 0 | 18/34 | 65 | 840 |  |
| 44 | open saved bonus planner | 40 | -13 | 6/12 | 69 | 839 |  |
| 45 | inspect savings switch costs | 44 | -6 | 7/11 | 65 | 840 |  |
| 46 | collapse savings switch costs | 43 | 0 | 9/14 | 57 | 840 |  |
| 47 | return to rates | 52 | +8 | 18/28 | 105 | 847 |  |
| 48 | verify Income Plus rate history | 69 | -5 | 18/34 | 150 | 433 | 1 errors |
| 49 | start category switch | 34 | +17 | 57/90 | 73 | 428 | boot js-start 568646, layout-mounted 569079, hydrated 569780, splash-hide 569780, cache-read 571146, core-ready 571164, manifest 574894, resolved 575013, rows-prepared 579883, search-index-idle 579883, detail-filters-idle 579883, leading-requested 579883, last-intent 579883, last-pricing 580241, leading-scoped 582425, leading-page 582425, pricing-ready 583349, last-rows 583349, rates-ready 583778, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2066, filter-runs 2, filter-rows 34851, filter-yields 4, filter-ms 239, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 75 |
| 50 | open term deposits | 3918 | +42 | 116/196 | 73 | 461 |  |
| 51 | verify term deposit rates | 776 | +7 | 33/48 | 73 | 471 |  |
| 52 | inspect term deposit quote | 46 | +2 | 20/32 | 61 | 483 |  |
| 53 | return from term deposit quote | 41 | -4 | 13/21 | 85 | 489 |  |
| 54 | restore home loans | 40 | -3 | 17/27 | 73 | 530 |  |
| 55 | start search from rates | 55 | -67 | 60/97 | 77 | 657 |  |
| 56 | open savings search | 56 | +19 | 31/52 | 65 | 494 |  |
| 57 | inspect savings quote | 4526 | +14 | 18/29 | 81 | 534 |  |
| 58 | return from savings quote | 36 | -11 | 13/21 | 89 | 537 |  |
| 59 | search Macquarie | 85 | +57 | 43/55 | 150 | 563 |  |
| 60 | verify Macquarie result | 26 | +11 | 12/15 | 16 | 555 | 1 errors |
| 61 | clear query and restore results | 37 | -4 | 13/24 | 61 | 576 |  |
| 62 | return from savings search | 43 | -2768 | 39/62 | 69 | 652 |  |
| 63 | start filter rollback | 15 | -4 | 15/25 | 53 | 650 | 29 errors |
| 64 | open mortgage filter draft | 22357 | -19 | 19/25 | 300 | 657 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4742 | +60 |  |  |  |  |
| 66 | start save from rates | 15 | 0 | 11/16 | 125 | 628 |  |
| 67 | open unsaved rate | 43 | 0 | 15/28 | 81 | 632 |  |
| 68 | save a rate | 42 | +6 | 22/25 | 150 | 624 |  |
| 69 | keep alerts off | 46 | +4 | 4/4 | 117 | 623 |  |
| 70 | leave saved product | 39 | -1 | 16/24 | 65 | 641 |  |
| 71 | restart with a saved rate | 6543 | +1033 | 89/158 | 73 | 317 | 1 errors; start 3008ms |
| 72 | verify saved rate after restart | 49 | +6 | 22/35 | 117 | 317 |  |
| 73 | dismiss update before saved product | 13 | +1 |  |  | 318 |  |
| 74 | open product from saved rates | 41 | +2 | 16/25 | 81 | 475 |  |
| 75 | remove saved rate | 36 | -5 | 7/15 | 48 | 479 |  |
| 76 | leave removed product | 42 | +2 | 15/24 | 57 | 480 |  |
| 77 | follow browse rates recovery | 3468 | +38 | 64/112 | 69 | 507 |  |
| 78 | start compare from rates | 13 | -4 | 14/27 | 61 | 538 | boot js-start 771765, layout-mounted 772101, hydrated 773049, splash-hide 773049, cache-read 776070, core-ready 776090, market-core 776370, manifest 777673, resolved 777705, post-refresh-wait 778205, rows-prepared 835054, search-index-idle 835054, detail-filters-idle 835054, leading-requested 835054, last-intent 835054, last-pricing 835926, leading-scoped 838022, leading-page 838022, pricing-ready 839849, last-rows 839849, rates-ready 840884, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3374, filter-runs 2, filter-rows 34851, filter-yields 17, filter-ms 632, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 243 |
| 79 | enter selection mode | 36 | -14 | 10/17 | 57 | 530 |  |
| 80 | select first comparison rate | 35 | -17 | 11/16 | 53 | 534 |  |
| 81 | select second comparison rate | 35 | -4 | 46/83 | 65 | 626 |  |
| 82 | open two-rate comparison | 41 | +2 | 21/33 | 113 | 759 |  |
| 83 | return from two-rate comparison | 2341 | +63 | 21/32 | 77 | 587 |  |
| 84 | open savings profile | 14 | +1 | 12/25 | 53 | 581 |  |
| 85 | open savings features | 34 | -5 | 19/22 | 129 | 586 |  |
| 86 | require Card access | 36 | -4 | 11/15 | 69 | 584 |  |
| 87 | require PayID | 6708 | -16 | 11/16 | 85 | 615 |  |
| 88 | require Unlimited transactions | 4422 | -40 | 12/15 | 65 | 674 |  |
| 89 | require Bill payment | 6536 | -113 | 11/16 | 101 | 686 |  |
| 90 | save four savings features | 4387 | -26 | 14/18 | 101 | 689 |  |
| 91 | open savings rate kinds | 40 | -7 | 20/25 | 150 | 671 |  |
| 92 | choose ongoing savings | 35 | -7 | 17/23 | 93 | 679 |  |
| 93 | reconcile saved savings matches | 22304 | -71 | 29/60 | 65 | 688 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 94 | restore audit profile | 13 | -2 | 9/25 | 48 | 670 |  |
| 95 | clear audit requirements | 41 | +2 | 31/61 | 69 | 662 |  |
| 96 | leave savings profile | 6608 | -95 | 19/38 | 61 | 693 |  |
| 97 | restore home loans rates | 18 | +2 | 48/92 | 65 | 704 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(11901): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8436 for commandId: blur
```

## Errors

### 1 open app
```
01-01 21:21:17.139 E/australianrates( 4942): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 21:29:37.444 E/australianrates(11901): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 21:31:25.191 E/FrameTracker(11901): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	... 19 more
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.os.Looper.loop(Looper.java:294)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 21:31:44.564 E/unknown:MountItemDispatcher(11901): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
01-01 21:33:00.844 E/australianrates(14592): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 8 / 495 |

Visible tier observations: matched 68
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 261, bank response unavailable 20
CDR values within rate type and published term: value present 4621, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

