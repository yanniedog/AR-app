# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.601: 5 broken, 12 friction, 4 slower**

- Broken: 21.7 s loading capture window · loading samples at least 14.2 s apart on "open Rates from Market"
- Broken: 20.3 s loading capture window · loading samples at least 16.8 s apart on "search Macquarie"
- Broken: 15.8 s loading capture window · loading samples at least 10.3 s apart on "start filter rollback"
- Broken: 15.3 s loading capture window · loading samples at least 13.2 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 18.6 s loading capture window · loading samples at least 13.4 s apart on "open app"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 9.9 s after "start filter rollback"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.6 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 8.8 s after "leave savings profile"
- Slower: "scroll lenders" reaction from 3.6 s to at least 5.6 s
- Slower: "start filter rollback" content 0.1 s to 16.9 s
- Slower: "start filter rollback" reaction from 3.1 s to at least 9.9 s
- Slower: "open mortgage filter draft again" content 2.7 s to 6.4 s

**Initial Rates readiness:** 68.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 25.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 4 passed, 1 failed, 3 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode session | 98 steps | crashes 0 | step failures 1 | settle timeouts 3 | steps with JS/native errors 5
Baseline 1.0.601

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 26155 | -5012 | 353/528 | 85 | 616 | 1 errors; start 3905ms |
| 2 | open Rates from Market | 21537 | -7053 | 445/659 | 81 | 510 |  |
| 3 | open product | 95 | -41 | 22/30 | 89 | 541 | boot js-start 83310, layout-mounted 83719, cache-read 83889, hydrated 84059, splash-hide 84059, manifest 85869, resolved 85967, core-fetched 98454, core-saved 101502, browse-ready 101712, market-core 102058, details-start 108128, rows-prepared 121881, search-index-idle 121881, detail-filters-idle 121881, leading-requested 121881, last-intent 121881, last-pricing 122676, leading-scoped 144681, leading-page 144681, pricing-ready 148808, last-rows 148808, rates-ready 151482, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 22365, filter-runs 2, filter-rows 36294, filter-yields 32, filter-ms 1905, sort-runs 1, sort-rows 1997, sort-yields 5, sort-ms 567 |
| 4 | scroll product | 825 | -72 | 27/52 | 69 | 538 |  |
| 5 | scroll open fees and features | 736 | -98 | 32/51 | 77 | 578 |  |
| 6 | scroll open eligibility and constraints | 924 | +89 | 50/75 | 77 | 603 |  |
| 7 | scroll product sources | 700 | -89 | 13/30 | 57 | 655 |  |
| 8 | scroll past attributes to history | 773 | -15 | 19/30 | 89 | 717 |  |
| 9 | back to rates | 3163 | +3104 | 46/68 | 85 | 773 |  |
| 10 | scroll rates 1 | 804 | -58 | 33/52 | 77 | 592 |  |
| 11 | scroll rates 2 | 802 | +12 | 26/36 | 85 | 601 |  |
| 12 | scroll rates back | 696 | -18 |  |  | 692 |  |
| 13 | restore rates list after scrolls | 20 | -1 | 29/39 | 69 | 743 |  |
| 14 | open lenders | 53 | -2 | 20/23 | 200 | 770 |  |
| 15 | scroll lenders | 774 | -83 | 19/21 | 133 | 736 |  |
| 16 | back from lenders | 36 | -20 | 8/9 | 113 | 767 |  |
| 17 | switch to savings and see a priced account | 47 | -3049 | 30/46 | 73 | 729 |  |
| 18 | open savings published catalogue from rates | 4581 | -192 | 25/38 | 97 | 738 |  |
| 19 | back from savings catalogue | 37 | -21 | 20/30 | 101 | 740 |  |
| 20 | switch to term deposits and see a priced offer | 3354 | -910 | 50/78 | 77 | 782 |  |
| 21 | open td published catalogue from rates | 37 | -18 | 25/33 | 101 | 766 |  |
| 22 | back from td catalogue | 41 | -12 | 19/30 | 89 | 801 |  |
| 23 | switch to home loans | 39 | -59 | 7/10 | 150 | 848 |  |
| 24 | open filters | 52 | -14 | 25/30 | 150 | 821 |  |
| 25 | close filters | 38 | -23 | 7/7 | 150 | 828 |  |
| 26 | open market from rates changes | 39 | -23 | 29/48 | 73 | 836 |  |
| 27 | return to rates after changes | 36 | -23 | 19/27 | 117 | 809 |  |
| 28 | open market | 46 | -12 | 24/34 | 73 | 807 |  |
| 29 | open bank behaviour | 47 | -12 | 21/35 | 121 | 816 |  |
| 30 | compare responses to cuts | 46 | -24 | 8/13 | 53 | 813 |  |
| 31 | return from bank behaviour | 37 | -16 | 20/31 | 81 | 812 |  |
| 32 | open bank response fact sheet | 41 | -36 | 34/59 | 77 | 814 |  |
| 33 | verify and dismiss native bank response share | 13 | -15 | 12/22 | 150 | 815 |  |
| 34 | return from bank response fact sheet | 36 | -26 | 12/24 | 73 | 815 |  |
| 35 | open rba | 2937 | +103 | 70/89 | 53 | 830 |  |
| 36 | scroll rba | 796 | +31 | 31/59 | 65 | 823 |  |
| 37 | back from rba | 44 | -9 | 10/20 | 65 | 826 |  |
| 38 | collapse market movers before sharing | 48 | -4 | 6/13 | 48 | 822 |  |
| 39 | open customer benefit ranks | 45 | -30 | 4/13 | 48 | 824 |  |
| 40 | collapse customer benefit before sharing | 41 | -13 | 8/14 | 61 | 823 |  |
| 41 | verify and dismiss native Market changes share | 13 | -7 | 29/58 | 81 | 825 |  |
| 42 | scroll market | 749 | -73 | 24/42 | 73 | 823 |  |
| 43 | open saved | 36 | -18 | 20/33 | 73 | 826 |  |
| 44 | open saved bonus planner | 40 | -22 | 8/13 | 65 | 824 |  |
| 45 | inspect savings switch costs | 51 | -2 | 7/12 | 48 | 825 |  |
| 46 | collapse savings switch costs | 52 | -20 | 9/13 | 61 | 825 |  |
| 47 | return to rates | 33 | -25 | 15/22 | 77 | 843 |  |
| 48 | verify Income Plus rate history | 210 | +158 | 18/29 | 200 | 443 | 1 errors |
| 49 | start category switch | 98 | -13 | 91/132 | 77 | 450 | boot js-start 598291, layout-mounted 598467, hydrated 598567, splash-hide 598567, cache-read 600448, core-ready 600469, manifest 604411, resolved 604430, rows-prepared 609309, search-index-idle 609309, detail-filters-idle 609309, leading-requested 609309, last-intent 609309, last-pricing 610608, leading-scoped 613464, leading-page 613464, pricing-ready 614643, last-rows 614643, rates-ready 615306, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3464, filter-runs 2, filter-rows 36294, filter-yields 5, filter-ms 429, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 100 |
| 50 | open term deposits | 10681 | -1144 | 204/318 | 73 | 505 |  |
| 51 | verify term deposit rates | 749 | -22 | 29/48 | 81 | 502 |  |
| 52 | inspect term deposit quote | 36 | -24 | 23/33 | 73 | 514 |  |
| 53 | return from term deposit quote | 43 | -7 | 13/23 | 65 | 520 |  |
| 54 | restore home loans | 38 | -12 | 18/32 | 65 | 566 |  |
| 55 | start search from rates | 15 | -5 | 16/20 | 61 | 594 |  |
| 56 | open savings search | 3721 | -607 | 93/132 | 73 | 662 |  |
| 57 | inspect savings quote | 39 | -10 | 19/32 | 65 | 610 |  |
| 58 | return from savings quote | 34 | -12 | 14/21 | 61 | 628 |  |
| 59 | search Macquarie | 23693 | +23602 | 541/812 | 77 | 498 | no settle; 2 errors |
| 60 | start filter rollback | 17016 | +16898 | 442/692 | 73 | 553 | 29 errors |
| 61 | open mortgage filter draft | 22355 | -109 | 23/25 | 250 | 665 | no settle; 1 UI dump failures |
| 62 | open mortgage filter draft again | 6574 | -14248 | 5/6 | 32 | 679 |  |
| 63 | select fixed in draft | 57 |  | 10/13 | 89 | 649 |  |
| 64 | discard unsaved filter draft | 38 |  | 8/10 | 125 | 652 |  |
| 65 | verify fixed was not applied | 42 |  | 24/27 | 125 | 661 |  |
| 66 | close verified filter draft | 46 |  | 8/10 | 300 | 671 |  |
| 67 | start save from rates | 19 | -1 |  |  | 649 |  |
| 68 | open unsaved rate | 47 | -14 | 14/28 | 101 | 661 |  |
| 69 | save a rate | 49 | -4 | 21/25 | 250 | 651 |  |
| 70 | keep alerts off | 41 | -10 | 6/6 | 109 | 651 |  |
| 71 | leave saved product | 48 | -42 | 17/22 | 73 | 666 |  |
| 72 | restart with a saved rate | 9638 | -1467 | 152/232 | 81 | 332 | 1 errors; start 2714ms |
| 73 | verify saved rate after restart | 42 | -4824 | 33/53 | 85 | 330 |  |
| 74 | dismiss update before saved product | 15 | -3 |  |  | 313 |  |
| 75 | open product from saved rates | 44 | -11 | 15/27 | 97 | 647 |  |
| 76 | remove saved rate | 49 | -8 | 7/15 | 42 | 650 |  |
| 77 | leave removed product | 43 | -13 | 16/22 | 73 | 650 |  |
| 78 | follow browse rates recovery | 6961 | -1746 | 114/186 | 69 | 678 |  |
| 79 | start compare from rates | 17 | -3 | 15/24 | 81 | 693 | boot js-start 866962, layout-mounted 867482, hydrated 867966, splash-hide 867966, cache-read 873316, core-ready 873367, market-core 873526, manifest 875538, resolved 875576, post-refresh-wait 876658, rows-prepared 933215, search-index-idle 933215, detail-filters-idle 933215, leading-requested 933215, last-intent 933215, last-pricing 934348, leading-scoped 938783, leading-page 938783, pricing-ready 941850, last-rows 941850, rates-ready 943386, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6425, filter-runs 2, filter-rows 36294, filter-yields 23, filter-ms 1117, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 264 |
| 80 | enter selection mode | 52 | -8 | 10/16 | 57 | 698 |  |
| 81 | select first comparison rate | 40 | -18 | 11/16 | 57 | 702 |  |
| 82 | select second comparison rate | 37 | -32 | 9/12 | 44 | 709 |  |
| 83 | open two-rate comparison | 45 | -18 | 19/30 | 105 | 721 |  |
| 84 | return from two-rate comparison | 40 | -15 | 22/29 | 93 | 724 |  |
| 85 | open savings profile | 16 | -4 | 14/26 | 57 | 725 |  |
| 86 | open savings features | 2416 | -4487 | 20/23 | 150 | 715 |  |
| 87 | require Card access | 40 | -20 | 12/14 | 97 | 747 |  |
| 88 | require PayID | 6597 | -236 | 10/17 | 81 | 597 |  |
| 89 | require Unlimited transactions | 6649 | -305 | 11/16 | 65 | 617 |  |
| 90 | require Bill payment | 8895 | +2150 | 11/14 | 61 | 716 |  |
| 91 | save four savings features | 6647 | -2562 | 10/14 | 125 | 729 |  |
| 92 | open savings rate kinds | 47 | -3 | 22/24 | 150 | 707 |  |
| 93 | choose ongoing savings | 46 | -4510 | 16/19 | 150 | 722 |  |
| 94 | reconcile saved savings matches | 22335 | -92 | 40/65 | 77 | 720 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 95 | restore audit profile | 17 | -2 | 11/23 | 69 | 723 |  |
| 96 | clear audit requirements | 42 | -3 | 31/58 | 73 | 723 |  |
| 97 | leave savings profile | 10993 | +1890 | 37/54 | 89 | 721 |  |
| 98 | restore home loans rates | 21 | -22 | 81/124 | 73 | 755 |  |

## Fatal lines
```
60 E/unknown:MountItemDispatcher(12340): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-26 05:16:49.937 E/australianrates( 5172): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-26 05:25:26.368 E/australianrates(12340): Not starting debugger since process cannot load the jdwp agent.
```

### 59 search Macquarie
```
12-26 05:27:17.086 E/FrameTracker(12340): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-26 05:27:19.038 E/FrameTracker(12340): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 60 start filter rollback
```
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	... 19 more
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at B3.h.doFrame(SourceFile:1)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.os.Handler.handleCallback(Handler.java:958)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.os.Looper.loop(Looper.java:294)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.os.Looper.loopOnce(Looper.java:205)
12-26 05:27:56.919 E/unknown:MountItemDispatcher(12340): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 72 restart with a saved rate
```
12-26 05:29:55.297 E/australianrates(15470): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-26-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 5 / 87 | 5 / 625 |
| TD | 9 / 73 | 9 / 560 |

Visible tier observations: matched 56
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4088, retail scope differs 9, retail scope unverified 15, source payment conflict 5, retail payment corroborated 24, source payment unverified 446, unmatched scope 14
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `GBP Term Deposit` · 5 gaps · `P2M 5000–49999`, `P12M 5000–49999`, `P3M 50000–99999`, `P6M 50000–99999`, `P1M 50000–99999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

