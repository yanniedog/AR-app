# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.601: 4 broken, 12 friction, 36 slower**

- Broken: "verify Macquarie result" failed: UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []
- Broken: Screen never settled on "open mortgage filter draft"
- Broken: 18.0 s loading capture window · loading samples at least 15.9 s apart on "open mortgage filter draft again"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 24.6 s loading capture window · loading samples at least 17.8 s apart on "open app"
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.5 s after "open savings profile"
- Friction: No reaction for at least 4.7 s after "open savings features"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.7 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 6.9 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.5 s after "restore audit profile"
- Friction: No reaction for at least 6.9 s after "leave savings profile"
- Slower: Dropped frames 63% to 81% on "open app"
- Slower: Dropped frames 57% to 74% on "open product"
- Slower: Dropped frames 59% to 81% on "scroll open fees and features"
- Slower: Dropped frames 59% to 76% on "scroll past attributes to history"
- Slower: Dropped frames 64% to 83% on "back to rates"
- Slower: Dropped frames 63% to 81% on "scroll rates 1"
- Slower: "scroll lenders" content 0.9 s to 3.6 s
- Slower: Dropped frames 59% to 81% on "open savings published catalogue from rates"
- Slower: "open savings published catalogue from rates" content 3.1 s to 7.6 s
- Slower: Dropped frames 64% to 81% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 57% to 76% on "back from td catalogue"
- Slower: Dropped frames 59% to 83% on "open market from rates changes"
- Slower: Dropped frames 54% to 71% on "open bank behaviour"
- Slower: Dropped frames 63% to 81% on "return from bank behaviour"
- Slower: Dropped frames 52% to 75% on "return from bank response fact sheet"
- Slower: Dropped frames 71% to 92% on "open rba"
- Slower: Dropped frames 58% to 79% on "verify Income Plus rate history"
- Slower: Dropped frames 66% to 81% on "start category switch"
- Slower: "start category switch" content 2.1 s to 3.7 s
- Slower: Dropped frames 65% to 84% on "open term deposits"
- Slower: Dropped frames 66% to 82% on "inspect term deposit quote"
- Slower: Dropped frames 56% to 81% on "start search from rates"
- Slower: Dropped frames 63% to 80% on "open savings search"
- Slower: Dropped frames 55% to 80% on "start filter rollback"
- Slower: "open mortgage filter draft" content 2.5 s to 10.2 s
- Slower: "verify saved rate after restart" content 3.1 s to 8.7 s
- Slower: Dropped frames 70% to 92% on "return from two-rate comparison"
- Slower: Dropped frames 60% to 79% on "open savings profile"
- Slower: "choose ongoing savings" content 2.8 s to 7.7 s
- Slower: "reconcile saved savings matches" content 3.2 s to 22.4 s
- Slower: "reconcile saved savings matches" reaction from 3.2 s to at least 20.2 s
- Slower: Dropped frames 50% to 76% on "restore audit profile"
- Slower: Dropped frames 40% to 65% on "clear audit requirements"
- Slower: "leave savings profile" content 2.2 s to 13.0 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 6.9 s
- Slower: Dropped frames 62% to 79% on "restore home loans rates"

**Initial Rates readiness:** 217.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 31.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 5 passed, 1 failed, 2 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode session | 96 steps | crashes 0 | step failures 2 | settle timeouts 3 | steps with JS/native errors 5
Baseline 1.0.601

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 31167 | +6669 | 476/589 | 101 | 480 | 1 errors; start 4049ms |
| 2 | open Rates from Market | 28590 | +6177 | 535/664 | 97 | 506 |  |
| 3 | open product | 136 | +59 | 23/31 | 89 | 522 |  |
| 4 | scroll product | 897 | +56 | 34/46 | 89 | 521 |  |
| 5 | scroll open fees and features | 834 | -11732 | 35/43 | 93 | 564 |  |
| 6 | scroll open eligibility and constraints | 835 | +52 | 34/47 | 85 | 614 |  |
| 7 | scroll product sources | 789 | +14 | 34/46 | 85 | 645 |  |
| 8 | scroll past attributes to history | 788 | -6 | 28/37 | 97 | 745 |  |
| 9 | back to rates | 59 | +17 | 70/84 | 97 | 733 |  |
| 10 | scroll rates 1 | 862 | +52 | 38/47 | 93 | 552 |  |
| 11 | scroll rates 2 | 790 | -6 | 27/33 | 97 | 564 |  |
| 12 | scroll rates back | 714 | +21 |  |  | 662 |  |
| 13 | restore rates list after scrolls | 21 | +4 | 17/23 | 85 | 721 |  |
| 14 | open lenders | 55 | +8 | 22/24 | 150 | 736 | boot js-start 78317, layout-mounted 78711, cache-read 78831, hydrated 79038, splash-hide 79038, manifest 80718, resolved 80941, core-fetched 98618, core-saved 101803, browse-ready 102037, market-core 103124, details-start 109117, rows-prepared 121726, search-index-idle 121726, detail-filters-idle 121726, leading-requested 121726, last-intent 121726, last-pricing 121962, leading-scoped 149589, leading-page 149589, pricing-ready 158233, last-rows 158233, details-fetched 236162, suitability-built 238834, details-saved 239251, post-refresh-wait 239503, refresh-done 242141, rates-ready 295904, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 4316, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 90704, filter-runs 6, filter-rows 108882, filter-yields 76, filter-cancels 4, filter-ms 8739, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 43 |
| 15 | scroll lenders | 857 | -17 | 21/25 | 150 | 703 |  |
| 16 | back from lenders | 56 | +12 | 6/8 | 200 | 702 |  |
| 17 | switch to savings and see a priced account | 3096 | +3051 | 45/59 | 101 | 717 |  |
| 18 | open savings published catalogue from rates | 4773 | +4718 | 25/31 | 105 | 716 |  |
| 19 | back from savings catalogue | 58 | +22 | 21/28 | 129 | 739 |  |
| 20 | switch to term deposits and see a priced offer | 4264 | +4220 | 74/91 | 97 | 782 |  |
| 21 | open td published catalogue from rates | 55 | +17 | 22/33 | 113 | 763 |  |
| 22 | back from td catalogue | 53 | +16 | 19/25 | 121 | 764 |  |
| 23 | switch to home loans | 98 | +60 | 6/6 | 150 | 801 |  |
| 24 | open filters | 66 | +28 | 23/27 | 150 | 810 |  |
| 25 | close filters | 61 | +24 | 8/9 | 150 | 818 |  |
| 26 | open market from rates changes | 62 | +19 | 38/46 | 109 | 775 |  |
| 27 | return to rates after changes | 59 | +23 | 20/24 | 150 | 783 |  |
| 28 | open market | 58 | +14 | 22/28 | 117 | 787 |  |
| 29 | open bank behaviour | 59 | +22 | 22/31 | 150 | 798 |  |
| 30 | compare responses to cuts | 70 | +32 | 9/14 | 73 | 791 |  |
| 31 | return from bank behaviour | 53 | +15 | 21/26 | 109 | 788 |  |
| 32 | open bank response fact sheet | 77 | -2281 | 38/56 | 93 | 795 |  |
| 33 | verify and dismiss native bank response share | 28 | +14 | 15/20 | 101 | 790 |  |
| 34 | return from bank response fact sheet | 62 | +27 | 15/20 | 101 | 793 |  |
| 35 | open rba | 2834 | +329 | 87/95 | 73 | 809 |  |
| 36 | scroll rba | 765 | +33 | 32/48 | 89 | 801 |  |
| 37 | back from rba | 53 | +11 | 11/16 | 81 | 804 |  |
| 38 | collapse market movers before sharing | 52 | +15 | 9/13 | 81 | 801 |  |
| 39 | open customer benefit ranks | 75 | +40 | 8/14 | 69 | 803 |  |
| 40 | collapse customer benefit before sharing | 54 | +19 | 9/11 | 53 | 801 |  |
| 41 | verify and dismiss native Market changes share | 20 | +6 | 35/55 | 113 | 805 |  |
| 42 | scroll market | 822 | +81 | 28/40 | 89 | 803 |  |
| 43 | open saved | 54 | +17 | 24/35 | 93 | 805 |  |
| 44 | open saved bonus planner | 62 | +18 | 7/12 | 69 | 804 |  |
| 45 | inspect savings switch costs | 53 | +16 | 6/9 | 73 | 805 |  |
| 46 | collapse savings switch costs | 72 | +31 | 7/11 | 69 | 805 |  |
| 47 | return to rates | 58 | +17 | 18/22 | 129 | 822 |  |
| 48 | verify Income Plus rate history | 52 | -46 | 23/29 | 300 | 528 | 1 errors |
| 49 | start category switch | 111 | +96 | 98/121 | 93 | 561 | boot js-start 621400, layout-mounted 621921, hydrated 622625, splash-hide 622625, cache-read 624592, core-ready 624620, manifest 628331, resolved 628356, rows-prepared 633481, search-index-idle 633481, detail-filters-idle 633481, leading-requested 633481, last-intent 633481, last-pricing 634601, leading-scoped 638156, leading-page 638156, pricing-ready 639429, last-rows 639429, rates-ready 640235, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4196, filter-runs 1, filter-rows 12178, filter-yields 4, filter-ms 547, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 103 |
| 50 | open term deposits | 11825 | -218 | 315/375 | 97 | 612 |  |
| 51 | verify term deposit rates | 771 | -4 | 31/39 | 89 | 612 |  |
| 52 | inspect term deposit quote | 60 | +14 | 23/28 | 85 | 624 |  |
| 53 | return from term deposit quote | 50 | +13 | 15/18 | 117 | 630 |  |
| 54 | restore home loans | 50 | +7 | 19/25 | 85 | 673 |  |
| 55 | start search from rates | 20 | +1 | 22/27 | 89 | 549 |  |
| 56 | open savings search | 4328 | +1083 | 70/87 | 97 | 547 |  |
| 57 | inspect savings quote | 49 | +12 | 24/29 | 117 | 547 |  |
| 58 | return from savings quote | 46 | +5 | 18/22 | 97 | 670 |  |
| 59 | search Macquarie | 91 | -1 | 176/201 | 133 | 477 |  |
| 60 | verify Macquarie result | 99 | +42 | 301/362 | 89 | 514 | UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []; 1 errors |
| 61 | start filter rollback | 118 | +103 | 387/484 | 93 | 523 |  |
| 62 | open mortgage filter draft | 22464 | +159 | 243/296 | 93 | 646 | no settle; 1 UI dump failures; 29 errors |
| 63 | open mortgage filter draft again | 20822 |  | 19/21 | 300 | 657 | no settle |
| 64 | close leftover temporary filters | 5130 | +503 |  |  |  |  |
| 65 | start save from rates | 20 | +6 | 22/24 | 101 | 656 |  |
| 66 | open unsaved rate | 61 | +23 | 16/25 | 81 | 671 |  |
| 67 | save a rate | 53 | +19 | 25/27 | 200 | 662 |  |
| 68 | keep alerts off | 51 | +12 | 4/5 | 150 | 662 |  |
| 69 | leave saved product | 90 | +54 | 16/19 | 133 | 679 |  |
| 70 | restart with a saved rate | 11105 | +4308 | 135/173 | 101 | 301 | 1 errors; start 3592ms |
| 71 | verify saved rate after restart | 4866 | +4825 | 25/32 | 150 | 320 |  |
| 72 | dismiss update before saved product | 18 | +5 |  |  | 311 |  |
| 73 | open product from saved rates | 55 | +14 | 13/22 | 93 | 638 |  |
| 74 | remove saved rate | 57 | +19 | 9/12 | 93 | 641 |  |
| 75 | leave removed product | 56 | +21 | 16/18 | 105 | 641 |  |
| 76 | follow browse rates recovery | 8707 | +4699 | 172/213 | 93 | 666 |  |
| 77 | start compare from rates | 20 | +5 | 16/22 | 81 | 685 | boot js-start 898309, layout-mounted 899005, hydrated 899955, splash-hide 899955, cache-read 904069, core-ready 904185, market-core 904975, manifest 907814, resolved 907942, post-refresh-wait 908659, rows-prepared 974141, search-index-idle 974141, detail-filters-idle 974141, leading-requested 974141, last-intent 974141, last-pricing 975636, leading-scoped 981891, leading-page 981891, pricing-ready 985459, last-rows 985459, rates-ready 987202, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 46, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9057, filter-runs 2, filter-rows 36294, filter-yields 26, filter-ms 1228, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 354 |
| 78 | enter selection mode | 60 | +24 | 15/16 | 81 | 693 |  |
| 79 | select first comparison rate | 58 | +24 | 9/15 | 61 | 694 |  |
| 80 | select second comparison rate | 69 | +31 | 7/13 | 69 | 700 |  |
| 81 | open two-rate comparison | 63 | +25 | 18/29 | 150 | 717 |  |
| 82 | return from two-rate comparison | 55 | +17 | 22/24 | 121 | 723 |  |
| 83 | open savings profile | 20 | +7 | 19/24 | 93 | 660 |  |
| 84 | open savings features | 6903 | +391 | 18/18 | 200 | 719 |  |
| 85 | require Card access | 60 | +27 | 13/15 | 125 | 754 |  |
| 86 | require PayID | 6833 | +305 | 12/14 | 97 | 620 |  |
| 87 | require Unlimited transactions | 6954 | +433 | 11/15 | 105 | 651 |  |
| 88 | require Bill payment | 6745 | +200 | 9/12 | 81 | 671 |  |
| 89 | save four savings features | 9209 | +2567 | 5/7 | 129 | 747 |  |
| 90 | open savings rate kinds | 50 | +5 | 18/20 | 250 | 733 |  |
| 91 | choose ongoing savings | 4556 | +4523 | 20/23 | 150 | 738 |  |
| 92 | reconcile saved savings matches | 22427 | +22325 | 71/91 | 85 | 761 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 93 | restore audit profile | 19 | +5 | 16/21 | 73 | 741 |  |
| 94 | clear audit requirements | 45 | +8 | 34/52 | 77 | 740 |  |
| 95 | leave savings profile | 9103 | +9058 | 20/29 | 85 | 771 |  |
| 96 | restore home loans rates | 43 | -6094 | 93/117 | 93 | 790 |  |

## Fatal lines
```
62 E/unknown:MountItemDispatcher(12101): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
12-26 04:23:35.496 E/australianrates( 4765): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 04:32:39.479 E/australianrates(12101): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-26 04:34:44.932 E/FrameTracker(12101): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 62 open mortgage filter draft
```
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	... 19 more
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at B3.h.doFrame(SourceFile:1)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.os.Looper.loop(Looper.java:294)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 04:35:35.889 E/unknown:MountItemDispatcher(12101): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 70 restart with a saved rate
```
12-26 04:37:17.160 E/australianrates(15077): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 126 | 9 / 1662 |
| Savings | 5 / 87 | 5 / 625 |
| TD | 8 / 73 | 8 / 560 |

Visible tier observations: matched 53
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4088, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify Macquarie result: No visible product rows, UI assertion failed: missing [{"clickable":true,"containsAny":[", Macquarie Bank Limited, Rate ",", Macquarie Bank Limited, Public payable rate ",", Macquarie Bank Limited, Calculated payable rate ",", Macquarie Bank Limited, Last verified pricing "]}], still visible []
- clear query and restore results: Checkpoint missing
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

