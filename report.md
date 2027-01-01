# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 4 broken, 14 friction, 55 slower**

- Broken: 97% dropped frames on "open rba"
- Broken: 16.0 s loading capture window · loading samples at least 13.8 s apart on "open mortgage filter draft"
- Broken: 20.0 s loading capture window · loading samples at least 13.9 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 33.7 s loading capture window · loading samples at least 28.1 s apart on "open app"
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: Settle budget exceeded on "open mortgage filter draft again" · destination verified afterwards
- Friction: No reaction for at least 13.8 s after "open mortgage filter draft again"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.6 s after "open savings profile"
- Friction: No reaction for at least 9.3 s after "open savings features"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Unlimited transactions"
- Friction: No reaction for at least 7.1 s after "require Bill payment"
- Friction: No reaction for at least 4.7 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 7.0 s after "leave savings profile"
- Slower: Dropped frames 63% to 79% on "open app"
- Slower: Dropped frames 64% to 82% on "open Rates from Market"
- Slower: "open Rates from Market" content 4.2 s to 7.4 s
- Slower: Dropped frames 66% to 85% on "open product"
- Slower: Dropped frames 52% to 70% on "scroll product"
- Slower: Dropped frames 57% to 77% on "scroll open fees and features"
- Slower: Dropped frames 49% to 86% on "scroll open eligibility and constraints"
- Slower: Dropped frames 59% to 81% on "back to rates"
- Slower: Dropped frames 60% to 76% on "scroll rates 1"
- Slower: "scroll lenders" content 0.8 s to 3.5 s
- Slower: Dropped frames 63% to 82% on "switch to savings and see a priced account"
- Slower: Dropped frames 63% to 85% on "back from savings catalogue"
- Slower: Dropped frames 60% to 82% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 69% to 88% on "back from td catalogue"
- Slower: Dropped frames 52% to 71% on "open market from rates changes"
- Slower: Dropped frames 68% to 84% on "return to rates after changes"
- Slower: Dropped frames 60% to 77% on "open market"
- Slower: Dropped frames 61% to 77% on "open bank behaviour"
- Slower: Dropped frames 55% to 74% on "compare responses to other RBA direction"
- Slower: Dropped frames 61% to 88% on "return from bank behaviour"
- Slower: Dropped frames 60% to 85% on "open bank response fact sheet"
- Slower: Dropped frames 52% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 47% to 74% on "scroll rba"
- Slower: Dropped frames 51% to 68% on "verify and dismiss native Market changes share"
- Slower: Dropped frames 45% to 74% on "scroll market"
- Slower: Dropped frames 53% to 80% on "open saved"
- Slower: Dropped frames 64% to 90% on "return to rates"
- Slower: Dropped frames 53% to 75% on "verify Income Plus rate history"
- Slower: Dropped frames 63% to 80% on "start category switch"
- Slower: Dropped frames 59% to 78% on "open term deposits"
- Slower: Dropped frames 63% to 81% on "inspect term deposit quote"
- Slower: Dropped frames 63% to 84% on "restore home loans"
- Slower: Dropped frames 62% to 78% on "start search from rates"
- Slower: Dropped frames 60% to 84% on "open savings search"
- Slower: Dropped frames 62% to 82% on "inspect savings quote"
- Slower: "search Macquarie" content 2.8 s to 4.7 s
- Slower: Dropped frames 54% to 77% on "clear query and restore results"
- Slower: Dropped frames 60% to 81% on "start filter rollback"
- Slower: Dropped frames 54% to 74% on "open unsaved rate"
- Slower: Dropped frames 67% to 95% on "leave saved product"
- Slower: Dropped frames 56% to 81% on "restart with a saved rate"
- Slower: "verify saved rate after restart" content 2.9 s to 8.1 s
- Slower: Dropped frames 57% to 81% on "follow browse rates recovery"
- Slower: "follow browse rates recovery" content 3.3 s to 6.3 s
- Slower: Dropped frames 52% to 81% on "start compare from rates"
- Slower: Dropped frames 64% to 84% on "open two-rate comparison"
- Slower: Dropped frames 66% to 81% on "return from two-rate comparison"
- Slower: "open savings features" content 2.5 s to 14.3 s
- Slower: "open savings features" reaction from 2.5 s to at least 9.3 s
- Slower: "choose ongoing savings" content 2.8 s to 7.4 s
- Slower: Dropped frames 48% to 80% on "reconcile saved savings matches"
- Slower: Dropped frames 36% to 83% on "restore audit profile"
- Slower: Dropped frames 51% to 67% on "clear audit requirements"
- Slower: Dropped frames 50% to 76% on "leave savings profile"
- Slower: Dropped frames 52% to 85% on "restore home loans rates"

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 249.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 31.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 98 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 5
Baseline 1.0.611

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 41737 | +22504 | 611/778 | 105 | 562 | 1 errors; start 4369ms |
| 2 | open Rates from Market | 26613 | +18604 | 547/666 | 93 | 597 |  |
| 3 | open product | 94 | -3 | 17/20 | 150 | 611 |  |
| 4 | scroll product | 837 | +31 | 31/44 | 77 | 612 |  |
| 5 | scroll open fees and features | 879 | +82 | 33/43 | 81 | 646 |  |
| 6 | scroll open eligibility and constraints | 6568 | +5728 | 38/44 | 125 | 696 |  |
| 7 | scroll product sources | 798 | +8 | 16/24 | 89 | 714 |  |
| 8 | scroll past attributes to history | 878 | +122 | 29/40 | 101 | 626 |  |
| 9 | back to rates | 160 | +115 | 108/133 | 97 | 686 |  |
| 10 | scroll rates 1 | 860 | +53 | 34/45 | 109 | 521 |  |
| 11 | scroll rates 2 | 835 | +108 | 18/21 | 101 | 539 |  |
| 12 | scroll rates back | 711 | +1 |  |  | 639 |  |
| 13 | restore rates list after scrolls | 25 | +6 | 19/26 | 73 | 691 |  |
| 14 | open lenders | 3774 | +3724 | 25/30 | 250 | 670 | boot js-start 84920, layout-mounted 85834, cache-read 86013, hydrated 86199, splash-hide 86199, manifest 89118, resolved 89336, core-fetched 115199, core-saved 118469, browse-ready 118512, market-core 119053, details-start 126912, rows-prepared 138945, search-index-idle 138945, detail-filters-idle 138945, leading-requested 138945, last-intent 138945, last-pricing 141238, leading-scoped 166489, leading-page 166489, pricing-ready 177431, last-rows 177431, details-fetched 260727, suitability-built 262355, details-saved 262472, post-refresh-wait 262568, refresh-done 270005, rates-ready 334197, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4656, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 101841, filter-runs 4, filter-rows 69702, filter-yields 42, filter-cancels 2, filter-ms 5180, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 52 |
| 15 | scroll lenders | 960 | +149 | 18/20 | 150 | 676 |  |
| 16 | back from lenders | 78 | +31 | 7/8 | 109 | 681 |  |
| 17 | switch to savings and see a priced account | 58 | -5 | 46/56 | 109 | 696 |  |
| 18 | open savings published catalogue from rates | 7070 | +7030 | 21/29 | 117 | 667 |  |
| 19 | back from savings catalogue | 53 | +10 | 23/27 | 105 | 679 |  |
| 20 | switch to term deposits and see a priced offer | 3497 | +3455 | 84/103 | 97 | 704 |  |
| 21 | open td published catalogue from rates | 57 | +16 | 22/30 | 150 | 698 |  |
| 22 | back from td catalogue | 58 | +5 | 23/26 | 117 | 724 |  |
| 23 | switch to home loans | 81 | +38 | 5/7 | 200 | 778 |  |
| 24 | open filters | 66 | +20 | 20/25 | 200 | 766 |  |
| 25 | close filters | 61 | +22 | 8/9 | 300 | 745 |  |
| 26 | open market from rates changes | 70 | +27 | 22/31 | 105 | 750 |  |
| 27 | return to rates after changes | 56 | +10 | 21/25 | 93 | 764 |  |
| 28 | open market | 84 | +39 | 23/30 | 109 | 765 |  |
| 29 | open bank behaviour | 89 | +47 | 20/26 | 200 | 770 |  |
| 30 | compare responses to other RBA direction | 953 | +124 | 23/31 | 93 | 768 |  |
| 31 | return from bank behaviour | 63 | +12 | 22/25 | 121 | 767 |  |
| 32 | open bank response fact sheet | 59 | -4 | 45/53 | 97 | 779 |  |
| 33 | verify and dismiss native bank response share | 20 | +5 | 14/16 | 85 | 786 |  |
| 34 | return from bank response fact sheet | 56 | +13 | 15/20 | 150 | 775 |  |
| 35 | open rba | 2901 | +339 | 108/111 | 69 | 742 |  |
| 36 | scroll rba | 809 | +41 | 35/47 | 81 | 735 |  |
| 37 | back from rba | 55 | +15 | 12/17 | 105 | 738 |  |
| 38 | collapse market movers before sharing | 60 | +20 | 7/12 | 77 | 733 |  |
| 39 | open customer benefit ranks | 54 | +15 | 9/13 | 77 | 736 |  |
| 40 | collapse customer benefit before sharing | 56 | +23 | 8/12 | 77 | 734 |  |
| 41 | verify and dismiss native Market changes share | 21 | +8 | 32/47 | 89 | 736 |  |
| 42 | scroll market | 802 | +27 | 29/39 | 89 | 734 |  |
| 43 | open saved | 55 | +14 | 24/30 | 109 | 736 |  |
| 44 | open saved bonus planner | 68 | +28 | 8/12 | 65 | 738 |  |
| 45 | inspect savings switch costs | 59 | +15 | 10/10 | 89 | 739 |  |
| 46 | collapse savings switch costs | 53 | +10 | 8/12 | 69 | 739 |  |
| 47 | return to rates | 53 | +1 | 18/20 | 121 | 754 |  |
| 48 | verify Income Plus rate history | 2715 | +2646 | 21/28 | 250 | 491 | 1 errors |
| 49 | start category switch | 100 | +66 | 167/208 | 101 | 518 |  |
| 50 | open term deposits | 13895 | +9977 | 275/353 | 101 | 562 | boot js-start 677200, layout-mounted 677842, hydrated 678535, splash-hide 678535, cache-read 680532, core-ready 680556, manifest 684169, resolved 684297, rows-prepared 689543, search-index-idle 689543, detail-filters-idle 689543, leading-requested 689543, last-intent 689543, last-pricing 690977, leading-scoped 697376, leading-page 697376, pricing-ready 699261, last-rows 699261, rates-ready 700078, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7062, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 534, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 115 |
| 51 | verify term deposit rates | 765 | -11 | 19/23 | 93 | 558 |  |
| 52 | inspect term deposit quote | 59 | +13 | 21/26 | 113 | 569 |  |
| 53 | return from term deposit quote | 49 | +8 | 14/18 | 113 | 575 |  |
| 54 | restore home loans | 50 | +10 | 21/25 | 85 | 618 |  |
| 55 | start search from rates | 28 | -27 | 32/41 | 101 | 459 |  |
| 56 | open savings search | 9807 | +9751 | 182/217 | 101 | 503 |  |
| 57 | inspect savings quote | 52 | -4474 | 23/28 | 117 | 511 |  |
| 58 | return from savings quote | 55 | +19 | 14/18 | 113 | 514 |  |
| 59 | search Macquarie | 93 | +8 | 68/81 | 101 | 628 |  |
| 60 | verify Macquarie result | 23 | -3 | 14/17 | 32 | 701 | 1 errors |
| 61 | clear query and restore results | 64 | +27 | 40/52 | 93 | 723 |  |
| 62 | return from savings search | 3262 | +3219 | 62/81 | 93 | 598 |  |
| 63 | start filter rollback | 28 | +13 | 21/26 | 77 | 602 | 29 errors |
| 64 | open mortgage filter draft | 22465 | +108 | 19/21 | 200 | 649 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 22357 |  | 6/6 | 48 | 656 | no settle |
| 66 | close leftover temporary filters | 5118 | +376 |  |  |  |  |
| 67 | start save from rates | 26 | +11 | 10/14 | 150 | 672 |  |
| 68 | open unsaved rate | 99 | +56 | 20/27 | 101 | 683 |  |
| 69 | save a rate | 53 | +11 | 24/29 | 250 | 676 |  |
| 70 | keep alerts off | 57 | +11 | 6/6 | 129 | 676 |  |
| 71 | leave saved product | 52 | +13 | 19/20 | 93 | 692 |  |
| 72 | restart with a saved rate | 13506 | +6963 | 157/193 | 105 | 321 | 1 errors; start 3643ms |
| 73 | verify saved rate after restart | 4716 | +4667 | 29/43 | 150 | 314 |  |
| 74 | dismiss update before saved product | 20 | +7 |  |  | 310 |  |
| 75 | open product from saved rates | 72 | +31 | 17/24 | 89 | 615 |  |
| 76 | remove saved rate | 60 | +24 | 11/13 | 73 | 601 |  |
| 77 | leave removed product | 65 | +23 | 16/21 | 89 | 601 |  |
| 78 | follow browse rates recovery | 6436 | +2968 | 165/203 | 101 | 622 |  |
| 79 | start compare from rates | 23 | +10 | 21/26 | 101 | 653 | boot js-start 947898, layout-mounted 948591, hydrated 949257, splash-hide 949257, cache-read 955180, core-ready 955381, market-core 955757, manifest 958070, resolved 958101, post-refresh-wait 959044, rows-prepared 1024091, search-index-idle 1024091, detail-filters-idle 1024091, leading-requested 1024091, last-intent 1024091, last-pricing 1025811, leading-scoped 1031996, leading-page 1031996, pricing-ready 1036134, last-rows 1036134, rates-ready 1038401, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 43, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9256, filter-runs 2, filter-rows 34851, filter-yields 27, filter-ms 1639, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 441 |
| 80 | enter selection mode | 63 | +27 | 10/12 | 73 | 649 |  |
| 81 | select first comparison rate | 68 | +33 | 14/14 | 69 | 653 |  |
| 82 | select second comparison rate | 54 | +19 | 9/13 | 77 | 658 |  |
| 83 | open two-rate comparison | 70 | +29 | 21/25 | 150 | 671 |  |
| 84 | return from two-rate comparison | 71 | -2270 | 17/21 | 117 | 676 |  |
| 85 | open savings profile | 23 | +9 | 12/18 | 109 | 603 |  |
| 86 | open savings features | 11608 | +11574 | 18/22 | 150 | 692 |  |
| 87 | require Card access | 106 | +70 | 10/14 | 85 | 709 |  |
| 88 | require PayID | 7008 | +300 | 12/15 | 97 | 563 |  |
| 89 | require Unlimited transactions | 6979 | +2557 | 14/15 | 105 | 577 |  |
| 90 | require Bill payment | 9531 | +2995 | 12/14 | 101 | 674 |  |
| 91 | save four savings features | 9405 | +5018 | 11/12 | 150 | 681 |  |
| 92 | open savings rate kinds | 63 | +23 | 19/20 | 250 | 672 |  |
| 93 | choose ongoing savings | 4693 | +4658 | 19/23 | 101 | 671 |  |
| 94 | reconcile saved savings matches | 22397 | +93 | 52/65 | 89 | 692 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 21 | +8 | 19/23 | 65 | 677 |  |
| 96 | clear audit requirements | 93 | +52 | 35/52 | 93 | 676 |  |
| 97 | leave savings profile | 9242 | +2634 | 44/58 | 93 | 687 |  |
| 98 | restore home loans rates | 47 | +29 | 102/120 | 97 | 712 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12168): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8428 for commandId: blur
```

## Errors

### 1 open app
```
01-01 21:50:45.512 E/australianrates( 4664): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 22:00:38.429 E/australianrates(12168): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 22:02:50.683 E/FrameTracker(12168): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	... 19 more
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.os.Looper.loop(Looper.java:294)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 22:03:16.790 E/unknown:MountItemDispatcher(12168): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 72 restart with a saved rate
```
01-01 22:05:09.298 E/australianrates(15258): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 259, bank response unavailable 19
CDR values within rate type and published term: value present 4660, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 30, retail payment corroborated 24, source payment unverified 129, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

