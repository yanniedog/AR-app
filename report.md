# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 2 broken, 9 friction, 9 slower**

- Broken: 15.4 s loading capture window · loading samples at least 13.3 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 5.8 s after "scroll lenders"
- Friction: Settle budget exceeded on "open mortgage filter draft" · destination verified afterwards
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "scroll lenders" reaction from 3.2 s to at least 5.8 s
- Slower: "verify and dismiss native Market changes share" content 0.0 s to 2.1 s
- Slower: "scroll market" content 0.8 s to 3.2 s
- Slower: "start category switch" content 0.1 s to 2.5 s
- Slower: "start search from rates" content 0.0 s to 3.3 s
- Slower: "inspect savings quote" content 2.8 s to 7.0 s
- Slower: "return from two-rate comparison" content 2.6 s to 5.3 s
- Slower: "reconcile saved savings matches" content 9.6 s to 22.4 s
- Slower: "reconcile saved savings matches" reaction from 7.4 s to at least 20.2 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 42.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 9.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 19729 | +4807 | 281/472 | 73 | 564 | 1 errors; start 3164ms |
| 2 | open Rates from Market | 6557 | -1045 | 135/233 | 73 | 610 |  |
| 3 | open product | 77 | +27 | 19/27 | 81 | 640 | boot js-start 70964, layout-mounted 72063, cache-read 72189, hydrated 72343, splash-hide 72343, manifest 73963, resolved 74043, core-fetched 83994, core-saved 85186, browse-ready 85315, market-core 85885, details-start 91527, rows-prepared 102518, search-index-idle 102518, detail-filters-idle 102518, leading-requested 102518, last-intent 102518, last-pricing 102971, leading-scoped 109322, leading-page 109322, pricing-ready 111548, last-rows 111548, rates-ready 113253, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7849, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1206, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 361 |
| 4 | scroll product | 836 | -46 | 28/55 | 65 | 641 |  |
| 5 | scroll open fees and features | 730 | +4 | 45/87 | 65 | 720 |  |
| 6 | scroll open eligibility and constraints | 796 | -2611 | 27/58 | 65 | 716 |  |
| 7 | scroll product sources | 741 | -52 | 29/61 | 65 | 596 |  |
| 8 | scroll past attributes to history | 755 | -5792 | 27/57 | 65 | 620 |  |
| 9 | back to rates | 42 | -2293 | 33/58 | 65 | 594 |  |
| 10 | scroll rates 1 | 757 | +15 | 33/52 | 73 | 658 |  |
| 11 | scroll rates 2 | 743 | -65 | 26/36 | 97 | 702 |  |
| 12 | scroll rates back | 700 | -3 |  |  | 723 |  |
| 13 | restore rates list after scrolls | 15 | -5 | 20/36 | 53 | 737 |  |
| 14 | open lenders | 50 | -11591 | 24/29 | 125 | 726 |  |
| 15 | scroll lenders | 893 | +114 | 23/25 | 113 | 702 |  |
| 16 | back from lenders | 43 | -3 | 7/9 | 89 | 742 |  |
| 17 | switch to savings and see a priced account | 51 | -17 | 32/51 | 65 | 709 |  |
| 18 | open savings published catalogue from rates | 41 | -8 | 20/37 | 101 | 705 |  |
| 19 | back from savings catalogue | 47 | -5 | 21/32 | 85 | 722 |  |
| 20 | switch to term deposits and see a priced offer | 38 | -3825 | 37/67 | 73 | 767 |  |
| 21 | open td published catalogue from rates | 41 | -28 | 22/40 | 85 | 747 |  |
| 22 | back from td catalogue | 43 | -5 | 21/34 | 81 | 782 |  |
| 23 | switch to home loans | 44 | -31 | 7/11 | 117 | 821 |  |
| 24 | open filters | 55 | +7 | 23/28 | 150 | 827 |  |
| 25 | close filters | 39 | -17 | 10/11 | 93 | 799 |  |
| 26 | open market from rates changes | 43 | -19 | 26/46 | 77 | 805 |  |
| 27 | return to rates after changes | 39 | -3 | 17/26 | 93 | 783 |  |
| 28 | open market | 41 | -9 | 20/32 | 69 | 782 |  |
| 29 | open bank behaviour | 40 | -13 | 19/35 | 101 | 788 |  |
| 30 | compare responses to other RBA direction | 800 | +66 | 27/51 | 69 | 794 |  |
| 31 | return from bank behaviour | 61 | -2261 | 20/31 | 69 | 788 |  |
| 32 | open bank response fact sheet | 53 | -7 | 27/47 | 81 | 788 |  |
| 33 | verify and dismiss native bank response share | 13 | -5 | 9/14 | 150 | 786 |  |
| 34 | return from bank response fact sheet | 44 | +1 | 12/24 | 69 | 789 |  |
| 35 | open rba | 2414 | -386 | 44/72 | 61 | 802 |  |
| 36 | scroll rba | 814 | +33 | 28/59 | 61 | 795 |  |
| 37 | back from rba | 37 | -19 | 8/19 | 65 | 798 |  |
| 38 | collapse market movers before sharing | 40 | -13 | 9/16 | 53 | 793 |  |
| 39 | open customer benefit ranks | 34 | -17 | 7/15 | 57 | 795 |  |
| 40 | collapse customer benefit before sharing | 35 | -10 | 8/14 | 53 | 794 |  |
| 41 | verify and dismiss native Market changes share | 12 | -6 | 27/60 | 57 | 796 |  |
| 42 | scroll market | 818 | +16 | 24/43 | 73 | 795 |  |
| 43 | open saved | 41 | -9 | 19/36 | 73 | 797 |  |
| 44 | open saved bonus planner | 53 | -6 | 7/13 | 53 | 796 |  |
| 45 | inspect savings switch costs | 50 | -11 | 6/12 | 57 | 797 |  |
| 46 | collapse savings switch costs | 43 | -18 | 6/14 | 57 | 797 |  |
| 47 | return to rates | 44 | 0 | 17/22 | 121 | 818 |  |
| 48 | verify Income Plus rate history | 74 | -24 | 22/36 | 150 | 436 | 1 errors |
| 49 | start category switch | 17 | -55 | 57/95 | 77 | 432 | boot js-start 566682, layout-mounted 567294, hydrated 567985, splash-hide 567985, cache-read 569425, core-ready 569443, manifest 573389, resolved 573405, rows-prepared 578237, search-index-idle 578237, detail-filters-idle 578237, leading-requested 578237, last-intent 578237, last-pricing 578557, leading-scoped 580817, leading-page 580817, pricing-ready 581557, last-rows 581557, rates-ready 582029, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2041, filter-runs 2, filter-rows 34851, filter-yields 4, filter-ms 276, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 76 |
| 50 | open term deposits | 3876 | -3871 | 77/127 | 69 | 464 |  |
| 51 | verify term deposit rates | 769 | +33 | 32/50 | 77 | 474 |  |
| 52 | inspect term deposit quote | 44 | +1 | 20/33 | 61 | 485 |  |
| 53 | return from term deposit quote | 45 | -1 | 14/24 | 65 | 491 |  |
| 54 | restore home loans | 43 | -18 | 18/29 | 73 | 537 |  |
| 55 | start search from rates | 122 | +99 | 64/106 | 77 | 681 |  |
| 56 | open savings search | 37 | -3479 | 25/38 | 81 | 527 |  |
| 57 | inspect savings quote | 4512 | +4465 | 16/27 | 93 | 574 |  |
| 58 | return from savings quote | 47 | -3 | 14/24 | 69 | 578 |  |
| 59 | search Macquarie | 28 | -56 | 46/58 | 121 | 607 |  |
| 60 | verify Macquarie result | 15 | -2259 | 11/15 | 16 | 598 | 1 errors |
| 61 | clear query and restore results | 41 | -6750 | 19/32 | 65 | 618 |  |
| 62 | return from savings search | 2811 | -89 | 49/84 | 65 | 680 |  |
| 63 | start filter rollback | 19 | -4 | 16/34 | 48 | 676 | 29 errors |
| 64 | open mortgage filter draft | 22376 | +57 | 20/24 | 200 | 649 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4682 |  |  |  |  |  |
| 66 | start save from rates | 15 | -2 | 12/16 | 89 | 650 |  |
| 67 | open unsaved rate | 43 | -2 | 16/28 | 81 | 648 |  |
| 68 | save a rate | 36 | -11 | 21/23 | 200 | 642 |  |
| 69 | keep alerts off | 42 | -3 | 4/6 | 125 | 642 |  |
| 70 | leave saved product | 40 | -8 | 14/22 | 65 | 659 |  |
| 71 | restart with a saved rate | 5510 | -7375 | 127/205 | 81 | 319 | 1 errors; start 1754ms |
| 72 | verify saved rate after restart | 43 | -4 | 17/34 | 97 | 318 |  |
| 73 | dismiss update before saved product | 12 | -3 |  |  | 320 |  |
| 74 | open product from saved rates | 39 | -1 | 15/28 | 77 | 604 |  |
| 75 | remove saved rate | 41 | +1 | 7/16 | 53 | 606 |  |
| 76 | leave removed product | 40 | -7 | 13/23 | 57 | 608 |  |
| 77 | follow browse rates recovery | 3430 | -4556 | 66/110 | 73 | 635 |  |
| 78 | start compare from rates | 17 | 0 | 13/24 | 81 | 651 | boot js-start 772023, layout-mounted 772524, hydrated 772626, splash-hide 772626, cache-read 777403, core-ready 777420, market-core 777548, manifest 778776, resolved 778808, post-refresh-wait 779643, rows-prepared 836088, search-index-idle 836088, detail-filters-idle 836088, leading-requested 836088, last-intent 836088, last-pricing 836760, leading-scoped 839184, leading-page 839184, pricing-ready 840975, last-rows 840975, rates-ready 842094, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 29, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3808, filter-runs 2, filter-rows 34851, filter-yields 20, filter-ms 728, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 241 |
| 79 | enter selection mode | 50 | +11 | 10/18 | 65 | 658 |  |
| 80 | select first comparison rate | 52 | +1 | 10/14 | 48 | 662 |  |
| 81 | select second comparison rate | 39 | -6 | 43/69 | 65 | 637 |  |
| 82 | open two-rate comparison | 39 | -2 | 24/32 | 97 | 568 |  |
| 83 | return from two-rate comparison | 2278 | +2228 | 20/28 | 77 | 574 |  |
| 84 | open savings profile | 13 | -3 | 10/24 | 65 | 567 |  |
| 85 | open savings features | 39 | -1 | 18/22 | 200 | 569 |  |
| 86 | require Card access | 40 | -6631 | 14/16 | 73 | 572 |  |
| 87 | require PayID | 6724 | -2177 | 12/15 | 77 | 645 |  |
| 88 | require Unlimited transactions | 4462 | -4475 | 13/16 | 85 | 661 |  |
| 89 | require Bill payment | 6649 | -2265 | 8/15 | 69 | 659 |  |
| 90 | save four savings features | 4413 | -4785 | 11/15 | 81 | 665 |  |
| 91 | open savings rate kinds | 47 | -3 | 20/24 | 121 | 646 |  |
| 92 | choose ongoing savings | 42 | -10 | 13/20 | 121 | 668 |  |
| 93 | reconcile saved savings matches | 22375 | +22 | 26/53 | 61 | 665 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 94 | restore audit profile | 15 | -2 | 11/25 | 57 | 658 |  |
| 95 | clear audit requirements | 39 | -8 | 28/61 | 61 | 659 |  |
| 96 | leave savings profile | 6703 | -4450 | 20/38 | 73 | 666 |  |
| 97 | restore home loans rates | 16 | -2 | 47/78 | 73 | 684 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(11952): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8408 for commandId: blur
```

## Errors

### 1 open app
```
01-01 20:19:01.413 E/australianrates( 4984): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 20:27:16.821 E/australianrates(11952): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 20:29:05.496 E/FrameTracker(11952): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	... 19 more
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.os.Looper.loop(Looper.java:294)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 20:29:26.439 E/unknown:MountItemDispatcher(11952): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
01-01 20:30:43.204 E/australianrates(14656): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 8 / 63 | 8 / 495 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4628, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

