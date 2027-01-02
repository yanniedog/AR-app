# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 2 broken, 11 friction, 4 slower**

- Broken: 15.1 s loading capture window · loading samples at least 13.1 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: 16.7 s loading capture window · loading samples at least 10.6 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "open mortgage filter draft again" needed a second tap
- Friction: No reaction for at least 4.3 s after "open savings profile"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Unlimited transactions"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: Dropped frames 61% to 81% on "scroll product sources"
- Slower: "back to rates" content 2.6 s to 5.2 s
- Slower: "return from bank behaviour" content 2.5 s to 4.8 s
- Slower: "start category switch" content 0.1 s to 2.4 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 58.3 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 16.8 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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
| 1 | open app | 22341 | -22147 | 329/511 | 81 | 565 | 1 errors; start 3363ms |
| 2 | open Rates from Market | 12922 | -7870 | 266/407 | 77 | 596 |  |
| 3 | open product | 100 | -40 | 21/31 | 81 | 630 | boot js-start 69521, layout-mounted 69845, cache-read 69939, hydrated 70082, splash-hide 70082, manifest 71544, resolved 71624, core-fetched 83670, core-saved 85722, browse-ready 85933, market-core 86324, details-start 91763, rows-prepared 103332, search-index-idle 103332, detail-filters-idle 103332, leading-requested 103332, last-intent 103332, last-pricing 103591, leading-scoped 116479, leading-page 116479, pricing-ready 125798, last-rows 125798, rates-ready 127839, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 55, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20793, filter-runs 2, filter-rows 34851, filter-yields 24, filter-ms 1450, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 404 |
| 4 | scroll product | 806 | -172 | 32/48 | 65 | 627 |  |
| 5 | scroll open fees and features | 820 | -99 | 28/48 | 77 | 668 |  |
| 6 | scroll open eligibility and constraints | 835 | -3 | 37/67 | 77 | 733 |  |
| 7 | scroll product sources | 828 | -2600 | 26/32 | 85 | 745 |  |
| 8 | scroll past attributes to history | 5529 | +4753 | 35/54 | 81 | 808 |  |
| 9 | back to rates | 2397 | +2340 | 59/93 | 77 | 600 |  |
| 10 | scroll rates 1 | 769 | -3639 | 32/53 | 69 | 605 |  |
| 11 | scroll rates 2 | 752 | -54 | 25/38 | 81 | 697 |  |
| 12 | scroll rates back | 697 | -26 |  |  | 693 |  |
| 13 | restore rates list after scrolls | 18 | -3 | 27/42 | 57 | 695 |  |
| 14 | open lenders | 50 | -6808 | 21/23 | 150 | 708 |  |
| 15 | scroll lenders | 839 | -101 | 19/21 | 125 | 720 |  |
| 16 | back from lenders | 44 | -15 | 7/10 | 150 | 716 |  |
| 17 | switch to savings and see a priced account | 42 | -3384 | 34/54 | 73 | 728 |  |
| 18 | open savings published catalogue from rates | 46 | -4672 | 23/36 | 89 | 723 |  |
| 19 | back from savings catalogue | 39 | -14 | 21/32 | 97 | 742 |  |
| 20 | switch to term deposits and see a priced offer | 3204 | -1861 | 60/86 | 77 | 751 |  |
| 21 | open td published catalogue from rates | 42 | -14 | 21/36 | 93 | 715 |  |
| 22 | back from td catalogue | 42 | -16 | 21/33 | 89 | 730 |  |
| 23 | switch to home loans | 43 | -22 | 8/9 | 129 | 781 |  |
| 24 | open filters | 57 | -2 | 26/31 | 150 | 791 |  |
| 25 | close filters | 38 | -14 | 7/9 | 121 | 763 |  |
| 26 | open market from rates changes | 40 | -33 | 25/45 | 77 | 753 |  |
| 27 | return to rates after changes | 37 | -21 | 19/27 | 93 | 765 |  |
| 28 | open market | 47 | -9 | 21/32 | 85 | 770 |  |
| 29 | open bank behaviour | 37 | -21 | 20/34 | 97 | 774 |  |
| 30 | compare responses to other RBA direction | 794 | -21 | 21/35 | 73 | 771 |  |
| 31 | return from bank behaviour | 2235 | +2174 | 16/32 | 81 | 792 |  |
| 32 | open bank response fact sheet | 41 | -2943 | 33/53 | 65 | 781 |  |
| 33 | verify and dismiss native bank response share | 15 | -4 | 12/19 | 150 | 775 |  |
| 34 | return from bank response fact sheet | 44 | -15 | 12/24 | 77 | 778 |  |
| 35 | open rba | 2706 | -468 | 57/79 | 65 | 792 |  |
| 36 | scroll rba | 824 | +33 | 32/53 | 69 | 785 |  |
| 37 | back from rba | 43 | -12 | 9/18 | 77 | 788 |  |
| 38 | collapse market movers before sharing | 42 | -57 | 7/13 | 48 | 783 |  |
| 39 | open customer benefit ranks | 41 | -12 | 7/14 | 53 | 786 |  |
| 40 | collapse customer benefit before sharing | 53 | -18 | 7/15 | 65 | 784 |  |
| 41 | verify and dismiss native Market changes share | 16 | -6 | 27/56 | 73 | 787 |  |
| 42 | scroll market | 779 | -43 | 28/43 | 81 | 785 |  |
| 43 | open saved | 39 | -25 | 25/35 | 73 | 788 |  |
| 44 | open saved bonus planner | 42 | -20 | 7/13 | 61 | 786 |  |
| 45 | inspect savings switch costs | 42 | -23 | 9/11 | 57 | 787 |  |
| 46 | collapse savings switch costs | 43 | -35 | 8/15 | 53 | 788 |  |
| 47 | return to rates | 39 | -14 | 18/22 | 97 | 776 |  |
| 48 | verify Income Plus rate history | 2927 | +2842 | 20/33 | 250 | 427 | 1 errors |
| 49 | start category switch | 27 | -53 | 89/133 | 81 | 418 | boot js-start 582098, layout-mounted 582588, hydrated 582867, splash-hide 582867, cache-read 585411, core-ready 585429, manifest 589542, resolved 589862, rows-prepared 594949, search-index-idle 594949, detail-filters-idle 594949, leading-requested 594949, last-intent 594949, last-pricing 595909, leading-scoped 598790, leading-page 598790, pricing-ready 599958, last-rows 599958, rates-ready 600549, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3163, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 303, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 114 |
| 50 | open term deposits | 7167 | -6530 | 141/211 | 77 | 467 |  |
| 51 | verify term deposit rates | 791 | -170 | 29/47 | 81 | 467 |  |
| 52 | inspect term deposit quote | 43 | -13 | 18/28 | 81 | 483 |  |
| 53 | return from term deposit quote | 44 | -13 | 16/23 | 73 | 488 |  |
| 54 | restore home loans | 40 | -10 | 18/29 | 65 | 535 |  |
| 55 | start search from rates | 16 | -4 | 16/24 | 61 | 559 |  |
| 56 | open savings search | 3070 | -1284 | 69/102 | 73 | 618 |  |
| 57 | inspect savings quote | 43 | -7 | 20/29 | 73 | 618 |  |
| 58 | return from savings quote | 8931 | +8875 | 23/41 | 81 | 482 |  |
| 59 | search Macquarie | 124 | +31 | 59/67 | 150 | 497 |  |
| 60 | verify Macquarie result | 14 | -12 | 14/15 | 16 | 487 | 2 errors |
| 61 | clear query and restore results | 44 | -7025 | 24/35 | 73 | 503 |  |
| 62 | return from savings search | 2942 | -1507 | 47/77 | 69 | 587 |  |
| 63 | start filter rollback | 17 | -14 | 16/27 | 57 | 648 | 29 errors |
| 64 | open mortgage filter draft | 22333 | -100 | 17/17 | 350 | 624 | no settle; 1 UI dump failures |
| 65 | open mortgage filter draft again | 2204 | -12206 | 6/6 | 32 | 633 |  |
| 66 | select fixed in draft | 39 | -17 | 9/10 | 150 | 642 |  |
| 67 | discard unsaved filter draft | 43 | -7 | 6/8 | 125 | 650 |  |
| 68 | verify fixed was not applied | 45 | -8 | 20/27 | 200 | 623 |  |
| 69 | close verified filter draft | 37 | -22 | 6/8 | 150 | 629 |  |
| 70 | start save from rates | 18 | -3 | 1/1 | 16 | 642 |  |
| 71 | open unsaved rate | 46 | -26 | 18/29 | 73 | 656 |  |
| 72 | save a rate | 37 | -18 | 24/32 | 150 | 648 |  |
| 73 | keep alerts off | 41 | -7 | 4/4 | 150 | 648 |  |
| 74 | leave saved product | 39 | -17 | 13/22 | 81 | 628 |  |
| 75 | restart with a saved rate | 6620 | -7713 | 76/122 | 97 | 317 | 1 errors; start 2913ms |
| 76 | verify saved rate after restart | 43 | -4837 | 36/63 | 85 | 305 |  |
| 77 | dismiss update before saved product | 14 | -7 |  |  | 304 |  |
| 78 | open product from saved rates | 37 | -71 | 18/27 | 89 | 478 |  |
| 79 | remove saved rate | 40 | -20 | 7/12 | 77 | 481 |  |
| 80 | leave removed product | 39 | -29 | 16/24 | 73 | 481 |  |
| 81 | follow browse rates recovery | 3749 | -8686 | 106/160 | 73 | 505 |  |
| 82 | start compare from rates | 14 | -5 | 15/27 | 65 | 526 | boot js-start 834806, layout-mounted 835365, hydrated 836329, splash-hide 836329, cache-read 838928, core-ready 838988, market-core 839150, manifest 840688, resolved 840716, post-refresh-wait 841478, rows-prepared 897669, search-index-idle 897669, detail-filters-idle 897669, leading-requested 897669, last-intent 897669, last-pricing 898491, leading-scoped 902311, leading-page 902311, pricing-ready 905181, last-rows 905181, rates-ready 906707, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5747, filter-runs 2, filter-rows 34851, filter-yields 22, filter-ms 1022, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 354 |
| 83 | enter selection mode | 42 | -15 | 7/13 | 46 | 528 |  |
| 84 | select first comparison rate | 36 | -17 | 7/17 | 53 | 532 |  |
| 85 | select second comparison rate | 46 | -11 | 10/16 | 53 | 538 |  |
| 86 | open two-rate comparison | 38 | -19 | 23/30 | 113 | 551 |  |
| 87 | return from two-rate comparison | 36 | -11 | 20/29 | 85 | 638 |  |
| 88 | open savings profile | 14 | -6 | 16/27 | 65 | 674 |  |
| 89 | open savings features | 39 | -11621 | 23/26 | 125 | 682 |  |
| 90 | require Card access | 37 | -42 | 10/15 | 89 | 682 |  |
| 91 | require PayID | 6510 | -369 | 11/13 | 97 | 566 |  |
| 92 | require Unlimited transactions | 6616 | -250 | 11/15 | 125 | 579 |  |
| 93 | require Bill payment | 6503 | -2771 | 12/15 | 89 | 677 |  |
| 94 | save four savings features | 6724 | -5711 | 12/14 | 121 | 675 |  |
| 95 | open savings rate kinds | 38 | -86 | 23/27 | 150 | 667 |  |
| 96 | choose ongoing savings | 42 | -4796 | 16/18 | 85 | 669 |  |
| 97 | reconcile saved savings matches | 22299 | -112 | 32/55 | 73 | 701 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 98 | restore audit profile | 15 | -4 | 13/25 | 57 | 688 |  |
| 99 | clear audit requirements | 41 | -10 | 31/60 | 61 | 680 |  |
| 100 | leave savings profile | 8720 | -3747 | 30/50 | 69 | 671 |  |
| 101 | restore home loans rates | 44 | -73 | 72/116 | 77 | 707 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12190): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8436 for commandId: blur
```

## Errors

### 1 open app
```
01-02 00:20:42.062 E/australianrates( 4819): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 00:29:15.102 E/australianrates(12190): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 00:31:13.272 E/FrameTracker(12190): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
01-02 00:31:15.775 E/FrameTracker(12190): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	... 19 more
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.os.Looper.loop(Looper.java:294)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 00:31:36.751 E/unknown:MountItemDispatcher(12190): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 75 restart with a saved rate
```
01-02 00:33:28.302 E/australianrates(15460): Not starting debugger since process cannot load the jdwp agent.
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

