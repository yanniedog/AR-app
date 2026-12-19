# App explorer: 1.0.584 (640)

**Real-use session FAIL vs 1.0.584: 1 broken, 10 friction, 8 slower**

- Broken: 17.3 s loading capture window · loading samples at least 15.2 s apart on "open mortgage filter draft"
- Friction: 18.1 s loading capture window · loading samples at least 12.7 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "open savings features"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 12.7 s after "restore home loans rates"
- Slower: Dropped frames 44% to 62% on "verify and dismiss native bank response share"
- Slower: Dropped frames 50% to 66% on "inspect term deposit quote"
- Slower: Dropped frames 60% to 76% on "verify Macquarie result"
- Slower: "verify Macquarie result" content 2.5 s to 4.1 s
- Slower: Dropped frames 69% to 88% on "verify fixed was not applied"
- Slower: "restore audit profile" content 0.0 s to 2.8 s
- Slower: "restore home loans rates" content 3.3 s to 17.6 s
- Slower: "restore home loans rates" reaction from 3.3 s to at least 12.7 s

**Initial Rates readiness:** 98.7 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 63.4 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode session | 104 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 7
Baseline 1.0.584

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 22994 | -3019 | 334/477 | 81 | 653 | 1 errors; start 4355ms |
| 2 | open Rates from Market | 60153 | +16508 | 1204/1777 | 77 | 699 | 1 UI dump failures |
| 3 | open product | 107 | -93 | 15/25 | 113 | 724 | boot js-start 68568, layout-mounted 69221, hydrated 69898, splash-hide 69898, cache-read 70610, manifest 72533, resolved 72675, core-fetched 82291, core-saved 84346, browse-ready 84606, market-core 85620, details-start 91813, rows-prepared 102571, search-index-idle 102571, detail-filters-idle 102571, leading-requested 102571, last-intent 102571, last-pricing 103386, leading-scoped 163304, leading-page 163304, pricing-ready 165089, last-rows 165089, rates-ready 167236, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 90, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 60339, filter-runs 2, filter-rows 37409, filter-yields 25, filter-ms 1638, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 371 |
| 4 | scroll product | 792 | +26 | 29/50 | 69 | 719 |  |
| 5 | scroll open fees and features | 752 | +35 | 31/53 | 65 | 757 |  |
| 6 | scroll open eligibility and constraints | 835 | +71 | 35/56 | 81 | 822 |  |
| 7 | scroll product sources | 788 | +16 | 17/31 | 73 | 836 |  |
| 8 | scroll past attributes to history | 867 | +128 | 22/32 | 93 | 707 |  |
| 9 | back to rates | 41 | -1 | 85/125 | 77 | 771 |  |
| 10 | scroll rates 1 | 838 | -20 | 33/49 | 89 | 899 |  |
| 11 | scroll rates 2 | 734 | -58 | 25/35 | 93 | 636 |  |
| 12 | scroll rates back | 703 | +1 |  |  | 642 |  |
| 13 | restore rates list after scrolls | 15 | +2 | 12/23 | 65 | 824 |  |
| 14 | open lenders | 2798 | +2752 | 23/26 | 250 | 776 |  |
| 15 | scroll lenders | 768 | -52 | 20/23 | 129 | 790 |  |
| 16 | back from lenders | 36 | +1 | 5/6 | 200 | 776 |  |
| 17 | switch to savings and see a priced account | 71 | +26 | 34/48 | 85 | 791 |  |
| 18 | open savings published catalogue from rates | 4486 | -1 | 24/36 | 117 | 770 |  |
| 19 | back from savings catalogue | 39 | -5 | 19/29 | 93 | 780 |  |
| 20 | switch to term deposits and see a priced offer | 3376 | -31 | 63/102 | 73 | 819 |  |
| 21 | open td published catalogue from rates | 56 | +19 | 27/36 | 105 | 799 |  |
| 22 | back from td catalogue | 35 | +1 | 22/33 | 101 | 832 |  |
| 23 | switch to home loans | 37 | -5 | 7/10 | 117 | 879 |  |
| 24 | open filters | 89 | +51 | 19/23 | 150 | 886 |  |
| 25 | close filters | 39 | -6 | 7/10 | 150 | 860 |  |
| 26 | open market from rates changes | 49 | +7 | 35/56 | 69 | 837 |  |
| 27 | return to rates after changes | 42 | -1 | 17/25 | 101 | 850 |  |
| 28 | open market | 49 | +6 | 23/35 | 81 | 852 |  |
| 29 | open bank behaviour | 45 | +2 | 24/33 | 109 | 862 |  |
| 30 | compare responses to cuts | 41 | +3 | 10/14 | 65 | 858 |  |
| 31 | return from bank behaviour | 41 | +3 | 19/30 | 85 | 858 |  |
| 32 | open bank response fact sheet | 43 | +6 | 30/46 | 69 | 862 |  |
| 33 | verify and dismiss native bank response share | 16 | +3 | 13/21 | 133 | 866 |  |
| 34 | return from bank response fact sheet | 47 | +7 | 15/23 | 73 | 862 |  |
| 35 | open rba | 2749 | +93 | 64/84 | 61 | 878 |  |
| 36 | scroll rba | 800 | +69 | 28/52 | 65 | 870 |  |
| 37 | back from rba | 43 | 0 | 11/19 | 65 | 873 |  |
| 38 | collapse market movers before sharing | 44 | -7 | 7/15 | 61 | 869 |  |
| 39 | open customer benefit ranks | 40 | +5 | 8/11 | 65 | 872 |  |
| 40 | collapse customer benefit before sharing | 40 | +3 | 9/14 | 61 | 870 |  |
| 41 | verify and dismiss native Market changes share | 17 | +4 | 26/55 | 109 | 873 |  |
| 42 | scroll market | 728 | -14 | 14/26 | 61 | 871 |  |
| 43 | open saved | 36 | 0 | 22/38 | 81 | 874 |  |
| 44 | open saved bonus planner | 37 | -4 | 9/12 | 53 | 872 |  |
| 45 | inspect savings switch costs | 38 | -3 | 9/13 | 65 | 873 |  |
| 46 | collapse savings switch costs | 40 | -2 | 7/13 | 48 | 873 |  |
| 47 | return to rates | 38 | +2 | 14/19 | 105 | 891 |  |
| 48 | verify Income Plus rate history | 2854 | -77 | 20/33 | 150 | 486 | 1 errors |
| 49 | start category switch | 46 | -75 | 186/274 | 73 | 468 |  |
| 50 | open term deposits | 10224 | +912 | 208/315 | 77 | 513 | boot js-start 617000, layout-mounted 617215, hydrated 617215, splash-hide 617215, cache-read 619425, core-ready 619486, manifest 623388, resolved 623442, rows-prepared 628533, search-index-idle 628533, detail-filters-idle 628533, leading-requested 628533, last-intent 628533, last-pricing 629894, leading-scoped 639234, leading-page 639234, pricing-ready 640522, last-rows 640522, rates-ready 641090, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 24, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9801, filter-runs 1, filter-rows 12661, filter-yields 3, filter-ms 311, sort-runs 1, sort-rows 2125, sort-yields 1, sort-ms 101 |
| 51 | verify term deposit rates | 776 | +42 | 34/48 | 73 | 511 |  |
| 52 | inspect term deposit quote | 41 | -1 | 21/32 | 65 | 524 |  |
| 53 | return from term deposit quote | 44 | +9 | 16/21 | 69 | 528 |  |
| 54 | restore home loans | 43 | +3 | 21/27 | 77 | 578 |  |
| 55 | start search from rates | 17 | +3 | 16/29 | 61 | 606 |  |
| 56 | open savings search | 3830 | +217 | 80/117 | 77 | 644 |  |
| 57 | inspect savings quote | 44 | +2 | 20/32 | 69 | 577 |  |
| 58 | return from savings quote | 42 | +6 | 16/23 | 85 | 580 |  |
| 59 | search Macquarie | 94 | +33 | 91/126 | 101 | 596 |  |
| 60 | verify Macquarie result | 17 | -49 | 38/50 | 77 | 509 | 1 errors |
| 61 | clear query and restore results | 4485 | +37 | 34/48 | 73 | 549 |  |
| 62 | return from savings search | 3597 | +617 | 58/90 | 73 | 631 |  |
| 63 | start filter rollback | 15 | 0 | 14/24 | 53 | 683 | 29 errors |
| 64 | open mortgage filter draft | 22297 | -32 | 21/26 | 250 | 671 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 33 | -1 | 3/6 | 32 | 674 |  |
| 66 | select fixed in draft | 37 | -15 | 11/12 | 97 | 685 |  |
| 67 | discard unsaved filter draft | 42 | +8 | 8/10 | 117 | 692 |  |
| 68 | verify fixed was not applied | 47 | +10 | 23/26 | 150 | 704 |  |
| 69 | close verified filter draft | 38 | +4 | 9/11 | 105 | 682 |  |
| 70 | start save from rates | 14 | 0 | 1/1 | 16 | 682 |  |
| 71 | open unsaved rate | 37 | -1 | 16/27 | 77 | 699 |  |
| 72 | save a rate | 43 | +8 | 22/31 | 150 | 690 |  |
| 73 | keep alerts off | 39 | +4 | 5/5 | 150 | 690 |  |
| 74 | leave saved product | 35 | +1 | 16/23 | 73 | 706 |  |
| 75 | restart with a saved rate | 8924 | -16 | 102/165 | 81 | 335 | 1 errors; start 2933ms |
| 76 | verify saved rate after restart | 35 | -6 | 28/51 | 81 | 317 |  |
| 77 | dismiss update before saved product | 13 | +1 |  |  | 316 |  |
| 78 | open product from saved rates | 34 | -3 | 16/28 | 73 | 680 |  |
| 79 | remove saved rate | 37 | -2 | 7/13 | 61 | 684 |  |
| 80 | leave removed product | 38 | -2 | 15/22 | 69 | 684 |  |
| 81 | follow browse rates recovery | 20152 | +4025 | 423/646 | 77 | 712 | 1 UI dump failures |
| 82 | start compare from rates | 14 | -1 | 17/26 | 77 | 733 | boot js-start 869996, layout-mounted 870604, hydrated 871726, splash-hide 871726, cache-read 874713, core-ready 874875, market-core 875023, manifest 876794, resolved 876857, post-refresh-wait 877901, rows-prepared 933729, search-index-idle 933729, detail-filters-idle 933729, leading-requested 933729, last-intent 933729, last-pricing 934946, leading-scoped 953530, leading-page 953530, pricing-ready 955121, last-rows 955121, rates-ready 956848, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19380, filter-runs 2, filter-rows 37409, filter-yields 26, filter-ms 1230, sort-runs 1, sort-rows 2125, sort-yields 4, sort-ms 350 |
| 83 | enter selection mode | 34 | -11 | 13/17 | 57 | 736 |  |
| 84 | select first comparison rate | 42 | +8 | 7/17 | 48 | 740 |  |
| 85 | select second comparison rate | 41 | -1 | 9/17 | 65 | 746 |  |
| 86 | open two-rate comparison | 39 | 0 | 21/33 | 109 | 759 |  |
| 87 | return from two-rate comparison | 35 | -6 | 19/28 | 97 | 763 |  |
| 88 | open savings profile | 15 | 0 | 14/27 | 69 | 679 |  |
| 89 | open savings features | 8744 | -52 | 17/19 | 150 | 752 |  |
| 90 | require Card access | 33 | -5 | 13/16 | 129 | 769 |  |
| 91 | require PayID | 6491 | -198 | 12/15 | 97 | 612 |  |
| 92 | require Unlimited transactions | 6525 | -34 | 11/15 | 89 | 629 |  |
| 93 | require Bill payment | 8758 | +2249 | 10/15 | 81 | 728 |  |
| 94 | save four savings features | 6596 | -57 | 11/15 | 105 | 744 |  |
| 95 | open savings rate kinds | 46 | +8 | 23/25 | 150 | 739 |  |
| 96 | choose ongoing savings | 40 | +3 | 16/19 | 101 | 745 |  |
| 97 | reconcile saved savings matches | 15 | -1 | 37/67 | 73 | 757 |  |
| 98 | narrow saved accounts to an empty search | 4498 | -93 | 52/65 | 97 | 766 |  |
| 99 | reset empty savings view | 46 | +8 | 18/26 | 69 | 760 | 1 errors |
| 100 | open a priced matching account | 44 | -4388 | 21/36 | 65 | 769 |  |
| 101 | restore audit profile | 2917 | +2903 | 32/50 | 250 | 488 | 1 errors |
| 102 | clear audit requirements | 37 | -1 | 29/51 | 69 | 441 |  |
| 103 | leave savings profile | 2716 | +2682 | 33/49 | 81 | 459 |  |
| 104 | restore home loans rates | 15614 | +8952 | 404/622 | 77 | 511 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12425): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8398 for commandId: blur
```

## Errors

### 1 open app
```
12-19 01:45:23.403 E/australianrates( 4833): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-19 01:54:33.332 E/australianrates(12425): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-19 01:56:28.006 E/FrameTracker(12425): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	... 19 more
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at B3.h.doFrame(SourceFile:1)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.os.Handler.handleCallback(Handler.java:958)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.os.Looper.loop(Looper.java:294)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.os.Looper.loopOnce(Looper.java:205)
12-19 01:56:57.473 E/unknown:MountItemDispatcher(12425): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
```

### 75 restart with a saved rate
```
12-19 01:58:46.533 E/australianrates(15693): Not starting debugger since process cannot load the jdwp agent.
```

### 99 reset empty savings view
```
12-19 02:02:55.586 E/FrameTracker(15693): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 restore audit profile
```
12-19 02:03:11.382 E/australianrates(19086): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-19-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 137 | 11 / 1855 |
| Savings | 6 / 98 | 6 / 723 |
| TD | 8 / 84 | 8 / 593 |

Visible tier observations: matched 62, ambiguous identity 1
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 344
CDR values within rate type and published term: value present 5186, retail scope differs 9, retail scope unverified 15, source payment conflict 7, source payment unverified 358, unmatched scope 17
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

