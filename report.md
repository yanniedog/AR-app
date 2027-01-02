# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 3 broken, 9 friction, 4 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "scroll market"
- Broken: 15.4 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 20.5 s loading capture window · loading samples at least 13.1 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "save four savings features"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: Dropped frames 63% to 85% on "verify and dismiss native Market changes share"
- Slower: "verify and dismiss native Market changes share" content 0.0 s to 2.1 s
- Slower: "start category switch" content 0.1 s to 2.1 s
- Slower: "restore home loans rates" content 2.1 s to 5.3 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41, #42)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 63.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 23.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 101 steps | crashes 0 | step failures 1 | settle timeouts 2 | steps with JS/native errors 5
Baseline 1.0.611

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 25407 | +11342 | 396/567 | 81 | 587 | 1 errors; start 3404ms |
| 2 | open Rates from Market | 20043 | +15705 | 391/560 | 85 | 602 |  |
| 3 | open product | 73 | +30 | 20/30 | 93 | 635 | boot js-start 75862, layout-mounted 76214, cache-read 76285, hydrated 76464, splash-hide 76464, manifest 77935, resolved 78040, core-fetched 91463, core-saved 94797, browse-ready 95096, market-core 95426, details-start 102018, rows-prepared 112842, search-index-idle 112842, detail-filters-idle 112842, leading-requested 112842, last-intent 112842, last-pricing 113577, leading-scoped 132732, leading-page 132732, pricing-ready 137069, last-rows 137069, rates-ready 139120, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20582, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1406, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 485 |
| 4 | scroll product | 778 | +56 | 14/24 | 65 | 631 |  |
| 5 | scroll open fees and features | 732 | -37 | 30/52 | 73 | 665 |  |
| 6 | scroll open eligibility and constraints | 816 | -2560 | 47/78 | 77 | 722 |  |
| 7 | scroll product sources | 809 | -60 | 30/50 | 69 | 744 |  |
| 8 | scroll past attributes to history | 5580 | -254 | 30/39 | 117 | 803 |  |
| 9 | back to rates | 42 | -2291 | 48/70 | 81 | 582 |  |
| 10 | scroll rates 1 | 776 | +2 | 35/50 | 77 | 592 |  |
| 11 | scroll rates 2 | 796 | -14 | 27/34 | 81 | 698 |  |
| 12 | scroll rates back | 700 | -7 |  |  | 690 |  |
| 13 | restore rates list after scrolls | 15 | -2 | 30/39 | 73 | 693 |  |
| 14 | open lenders | 41 | -10575 | 20/23 | 200 | 708 |  |
| 15 | scroll lenders | 857 | +14 | 21/22 | 125 | 681 |  |
| 16 | back from lenders | 39 | -15 | 9/10 | 150 | 713 |  |
| 17 | switch to savings and see a priced account | 40 | -17 | 21/35 | 77 | 723 |  |
| 18 | open savings published catalogue from rates | 36 | -6 | 19/30 | 129 | 718 |  |
| 19 | back from savings catalogue | 35 | -6 | 24/31 | 89 | 688 |  |
| 20 | switch to term deposits and see a priced offer | 3139 | -785 | 65/96 | 85 | 722 |  |
| 21 | open td published catalogue from rates | 42 | -8 | 23/35 | 89 | 714 |  |
| 22 | back from td catalogue | 40 | -9 | 22/29 | 109 | 740 |  |
| 23 | switch to home loans | 43 | -1 | 8/10 | 121 | 777 |  |
| 24 | open filters | 45 | -16 | 19/25 | 150 | 804 |  |
| 25 | close filters | 44 | -23 | 9/9 | 129 | 755 |  |
| 26 | open market from rates changes | 38 | -12 | 29/48 | 77 | 759 |  |
| 27 | return to rates after changes | 34 | -12 | 19/27 | 129 | 772 |  |
| 28 | open market | 60 | +15 | 24/28 | 105 | 777 |  |
| 29 | open bank behaviour | 38 | -5 | 23/30 | 105 | 782 |  |
| 30 | compare responses to other RBA direction | 851 | +113 | 25/35 | 85 | 792 |  |
| 31 | return from bank behaviour | 2237 | -2262 | 19/24 | 93 | 782 |  |
| 32 | open bank response fact sheet | 48 | -3 | 34/53 | 81 | 789 |  |
| 33 | verify and dismiss native bank response share | 16 | +1 | 12/18 | 121 | 784 |  |
| 34 | return from bank response fact sheet | 39 | +1 | 16/20 | 101 | 786 |  |
| 35 | open rba | 2588 | -83 | 54/67 | 73 | 799 |  |
| 36 | scroll rba | 845 | +87 | 34/53 | 73 | 793 |  |
| 37 | back from rba | 47 | -1 | 12/16 | 93 | 796 |  |
| 38 | collapse market movers before sharing | 37 | -4 | 9/11 | 105 | 792 |  |
| 39 | open customer benefit ranks | 35 | -16 | 11/11 | 89 | 794 |  |
| 40 | collapse customer benefit before sharing | 39 | -6 | 8/9 | 101 | 793 |  |
| 41 | verify and dismiss native Market changes share | 17 | +2 | 35/41 | 89 | 796 |  |
| 42 | scroll market | 714 | -34 | 17/19 | 101 | 794 |  |
| 43 | open saved | 49 | +10 | 20/28 | 85 | 796 |  |
| 44 | open saved bonus planner | 44 | +5 | 9/12 | 65 | 795 |  |
| 45 | inspect savings switch costs | 43 | -32 | 9/12 | 65 | 796 |  |
| 46 | collapse savings switch costs | 40 | +1 | 9/12 | 73 | 796 |  |
| 47 | return to rates | 69 | +27 | 16/19 | 129 | 779 |  |
| 48 | verify Income Plus rate history | 2908 | +56 | 18/26 | 450 | 412 | 1 errors |
| 49 | start category switch | 16 | -67 | 63/87 | 85 | 414 | boot js-start 594545, layout-mounted 595144, hydrated 595389, splash-hide 595389, cache-read 597601, core-ready 597622, manifest 601659, resolved 601765, rows-prepared 606906, search-index-idle 606906, detail-filters-idle 606906, leading-requested 606906, last-intent 606906, last-pricing 607848, leading-scoped 609776, leading-page 609776, pricing-ready 611082, last-rows 611082, rates-ready 611814, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2349, filter-runs 1, filter-rows 11569, filter-yields 4, filter-ms 465, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 113 |
| 50 | open term deposits | 7433 | +2648 | 171/240 | 85 | 467 |  |
| 51 | verify term deposit rates | 758 | -154 | 33/43 | 81 | 468 |  |
| 52 | inspect term deposit quote | 43 | +3 | 21/28 | 81 | 480 |  |
| 53 | return from term deposit quote | 38 | -9 | 14/21 | 65 | 485 |  |
| 54 | restore home loans | 47 | -20105 | 18/27 | 77 | 530 |  |
| 55 | start search from rates | 16 | 0 | 13/23 | 61 | 556 |  |
| 56 | open savings search | 3330 | -739 | 85/117 | 77 | 566 |  |
| 57 | inspect savings quote | 42 | -8 | 18/31 | 85 | 530 |  |
| 58 | return from savings quote | 2702 | +2652 | 40/61 | 85 | 493 |  |
| 59 | search Macquarie | 4876 | +4746 | 41/50 | 129 | 490 |  |
| 60 | verify Macquarie result | 15 | -3024 | 10/15 | 16 | 480 | 2 errors |
| 61 | clear query and restore results | 67 | -6828 | 24/33 | 69 | 492 |  |
| 62 | return from savings search | 2963 | -938 | 53/70 | 77 | 581 |  |
| 63 | start filter rollback | 14 | -6 | 15/23 | 61 | 638 | 29 errors |
| 64 | open mortgage filter draft | 22363 | -36 | 22/24 | 300 | 622 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 40 | -14402 | 6/6 | 23 | 631 |  |
| 66 | select fixed in draft | 52 | +12 | 11/12 | 105 | 638 |  |
| 67 | discard unsaved filter draft | 47 | +1 | 6/9 | 250 | 646 |  |
| 68 | verify fixed was not applied | 49 | -7 | 22/26 | 150 | 654 |  |
| 69 | close verified filter draft | 40 | +1 | 8/9 | 125 | 631 |  |
| 70 | start save from rates | 17 | -6 | 0/1 | 12 | 642 |  |
| 71 | open unsaved rate | 60 | +4 | 18/27 | 81 | 656 |  |
| 72 | save a rate | 33 | -16 | 23/30 | 150 | 647 |  |
| 73 | keep alerts off | 38 | +1 | 4/4 | 150 | 647 |  |
| 74 | leave saved product | 38 | -3 | 16/21 | 89 | 662 |  |
| 75 | restart with a saved rate | 9466 | -265 | 101/150 | 113 | 323 | 1 errors; start 2380ms |
| 76 | verify saved rate after restart | 51 | +5 | 28/47 | 101 | 321 |  |
| 77 | dismiss update before saved product | 12 | -3 |  |  | 320 |  |
| 78 | open product from saved rates | 41 | 0 | 13/25 | 77 | 604 |  |
| 79 | remove saved rate | 41 | +1 | 8/16 | 46 | 607 |  |
| 80 | leave removed product | 36 | -13 | 15/22 | 89 | 607 |  |
| 81 | follow browse rates recovery | 6894 | -395 | 120/179 | 77 | 634 |  |
| 82 | start compare from rates | 16 | 0 | 15/27 | 65 | 654 | boot js-start 844377, layout-mounted 844889, hydrated 845227, splash-hide 845227, cache-read 849800, core-ready 849838, market-core 849909, manifest 851459, resolved 851478, post-refresh-wait 852295, rows-prepared 908009, search-index-idle 908009, detail-filters-idle 908009, leading-requested 908009, last-intent 908009, last-pricing 908531, leading-scoped 913506, leading-page 913506, pricing-ready 916473, last-rows 916473, rates-ready 918146, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7153, filter-runs 2, filter-rows 34851, filter-yields 25, filter-ms 1235, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 276 |
| 83 | enter selection mode | 32 | -24 | 10/14 | 42 | 655 |  |
| 84 | select first comparison rate | 33 | -15 | 8/16 | 48 | 659 |  |
| 85 | select second comparison rate | 37 | -4 | 9/14 | 61 | 664 |  |
| 86 | open two-rate comparison | 36 | -5 | 22/33 | 97 | 677 |  |
| 87 | return from two-rate comparison | 31 | -10 | 21/28 | 81 | 576 |  |
| 88 | open savings profile | 13 | -5 | 39/56 | 81 | 691 |  |
| 89 | open savings features | 37 | -35 | 23/27 | 133 | 684 |  |
| 90 | require Card access | 36 | -6607 | 12/13 | 81 | 686 |  |
| 91 | require PayID | 6590 | -2346 | 9/14 | 61 | 563 |  |
| 92 | require Unlimited transactions | 6915 | -2095 | 10/15 | 150 | 565 |  |
| 93 | require Bill payment | 6546 | -2450 | 11/14 | 109 | 687 |  |
| 94 | save four savings features | 6606 | -2396 | 11/16 | 97 | 679 |  |
| 95 | open savings rate kinds | 39 | -36 | 20/23 | 150 | 659 |  |
| 96 | choose ongoing savings | 40 | -8 | 14/21 | 150 | 677 |  |
| 97 | reconcile saved savings matches | 22296 | -59 | 34/60 | 73 | 670 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 12 | -5 | 12/26 | 53 | 673 |  |
| 99 | clear audit requirements | 34 | -18 | 29/58 | 69 | 673 |  |
| 100 | leave savings profile | 30 | -11009 | 23/38 | 73 | 681 |  |
| 101 | restore home loans rates | 5401 | +5378 | 47/76 | 73 | 715 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12071): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8436 for commandId: blur
```

## Errors

### 1 open app
```
01-02 09:49:30.144 E/australianrates( 4927): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 09:58:09.578 E/australianrates(12071): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 10:00:00.711 E/FrameTracker(12071): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
01-02 10:00:02.003 E/FrameTracker(12071): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	... 19 more
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.os.Looper.loop(Looper.java:294)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 10:00:29.046 E/unknown:MountItemDispatcher(12071): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 10:02:19.723 E/australianrates(15410): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 116 | 6 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 7 / 63 | 7 / 495 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 261, bank response unavailable 19
CDR values within rate type and published term: value present 4628, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

