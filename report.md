# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.611: 1 broken, 7 friction, 3 slower**

- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.4 s after "scroll lenders"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.2 s after "restore audit profile"
- Slower: "verify and dismiss native Market changes share" content 0.0 s to 2.0 s
- Slower: "scroll market" content 0.8 s to 3.0 s
- Slower: "restore home loans rates" content 2.1 s to 3.9 s

**Market data coverage warnings (informational; not a screen failure)**

- Last 7 days · Unavailable · Partial (observed on #41)
- Distinct banks · Unavailable (observed on #41)
- Banks with 2+ move days · Unavailable (observed on #42)
- 1 Jan 2027 · Unavailable (observed on #42)

**Initial Rates readiness:** 40.0 s from JS start (at or above the 3 s target) · last blocker: rows
**First verified priced Rates card:** 9.2 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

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

Mode session | 100 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 5
Baseline 1.0.611

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 19724 | +7154 | 258/500 | 65 | 574 | 1 errors; start 2807ms |
| 2 | open Rates from Market | 7048 | +3123 | 110/217 | 65 | 618 | boot js-start 62726, layout-mounted 63500, cache-read 63597, hydrated 63726, splash-hide 63726, manifest 65243, resolved 65293, core-fetched 75044, core-saved 76691, browse-ready 76979, market-core 77394, details-start 81626, rows-prepared 93697, search-index-idle 93697, detail-filters-idle 93697, leading-requested 93697, last-intent 93697, last-pricing 94035, leading-scoped 99680, leading-page 99680, pricing-ready 101662, last-rows 101662, rates-ready 102727, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7249, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 726, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 202 |
| 3 | open product | 72 | +27 | 14/27 | 77 | 639 |  |
| 4 | scroll product | 813 | +67 | 12/27 | 53 | 642 |  |
| 5 | scroll open fees and features | 771 | 0 | 36/96 | 65 | 724 |  |
| 6 | scroll open eligibility and constraints | 5491 | +4646 | 34/89 | 53 | 816 |  |
| 7 | scroll product sources | 759 | -9 | 33/76 | 65 | 604 |  |
| 8 | scroll past attributes to history | 717 | -32 | 21/61 | 69 | 616 |  |
| 9 | back to rates | 43 | -13 | 35/68 | 61 | 597 |  |
| 10 | scroll rates 1 | 771 | +35 | 31/61 | 61 | 631 |  |
| 11 | scroll rates 2 | 699 | -78 | 15/33 | 57 | 746 |  |
| 12 | scroll rates back | 713 | 0 |  |  | 743 |  |
| 13 | restore rates list after scrolls | 12 | -6 | 18/47 | 48 | 765 |  |
| 14 | open lenders | 34 | -14 | 20/25 | 150 | 755 |  |
| 15 | scroll lenders | 848 | -30 | 23/27 | 109 | 751 |  |
| 16 | back from lenders | 33 | -8 | 7/9 | 89 | 756 |  |
| 17 | switch to savings and see a priced account | 38 | -3 | 19/33 | 65 | 767 |  |
| 18 | open savings published catalogue from rates | 35 | -9 | 20/39 | 81 | 766 |  |
| 19 | back from savings catalogue | 34 | -14 | 18/33 | 89 | 781 |  |
| 20 | switch to term deposits and see a priced offer | 2801 | -199 | 38/84 | 61 | 823 |  |
| 21 | open td published catalogue from rates | 38 | -1 | 24/38 | 85 | 814 |  |
| 22 | back from td catalogue | 33 | -11 | 20/33 | 85 | 844 |  |
| 23 | switch to home loans | 55 | -2607 | 6/12 | 93 | 890 |  |
| 24 | open filters | 39 | -5 | 24/29 | 150 | 875 |  |
| 25 | close filters | 31 | -2206 | 8/10 | 93 | 873 |  |
| 26 | open market from rates changes | 32 | -11 | 22/54 | 57 | 879 |  |
| 27 | return to rates after changes | 32 | -13 | 15/25 | 85 | 882 |  |
| 28 | open market | 40 | -4 | 13/35 | 65 | 883 |  |
| 29 | open bank behaviour | 33 | -14 | 18/37 | 89 | 890 |  |
| 30 | compare responses to other RBA direction | 759 | -99 | 17/42 | 61 | 888 |  |
| 31 | return from bank behaviour | 32 | -27 | 18/34 | 65 | 892 |  |
| 32 | open bank response fact sheet | 33 | -34 | 20/44 | 61 | 895 |  |
| 33 | verify and dismiss native bank response share | 13 | -2 | 10/23 | 97 | 891 |  |
| 34 | return from bank response fact sheet | 37 | -5 | 10/25 | 65 | 894 |  |
| 35 | open rba | 2803 | +123 | 53/95 | 53 | 912 |  |
| 36 | scroll rba | 815 | +56 | 20/67 | 53 | 904 |  |
| 37 | back from rba | 34 | -12 | 9/22 | 48 | 906 |  |
| 38 | collapse market movers before sharing | 45 | -27 | 6/17 | 48 | 902 |  |
| 39 | open customer benefit ranks | 46 | +1 | 7/15 | 46 | 906 |  |
| 40 | collapse customer benefit before sharing | 42 | +1 | 7/15 | 53 | 903 |  |
| 41 | verify and dismiss native Market changes share | 16 | +1 | 21/55 | 61 | 906 |  |
| 42 | scroll market | 788 | -21 | 21/46 | 73 | 904 |  |
| 43 | open saved | 29 | -8 | 14/32 | 65 | 906 |  |
| 44 | open saved bonus planner | 33 | -7 | 8/13 | 48 | 907 |  |
| 45 | inspect savings switch costs | 39 | -9 | 7/13 | 57 | 907 |  |
| 46 | collapse savings switch costs | 34 | -28 | 8/15 | 48 | 907 |  |
| 47 | return to rates | 33 | -8 | 18/26 | 77 | 882 |  |
| 48 | verify Income Plus rate history | 46 | -22 | 18/35 | 200 | 433 | 1 errors |
| 49 | start category switch | 13 | -45 | 46/91 | 69 | 429 | boot js-start 542025, layout-mounted 542526, hydrated 542765, splash-hide 542765, cache-read 544867, core-ready 544883, manifest 548722, resolved 548833, rows-prepared 553696, search-index-idle 553696, detail-filters-idle 553696, leading-requested 553696, last-intent 553696, last-pricing 554170, leading-scoped 555750, leading-page 555750, pricing-ready 556546, last-rows 556546, rates-ready 556912, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 7, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1785, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 165, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 96 |
| 50 | open term deposits | 3106 | +40 | 74/175 | 61 | 483 |  |
| 51 | verify term deposit rates | 722 | -39 | 30/54 | 73 | 487 |  |
| 52 | inspect term deposit quote | 36 | -4 | 20/35 | 73 | 498 |  |
| 53 | return from term deposit quote | 37 | -4 | 15/22 | 65 | 504 |  |
| 54 | restore home loans | 42 | -1 | 27/53 | 65 | 613 |  |
| 55 | start search from rates | 14 | -3 | 9/21 | 40 | 730 |  |
| 56 | open savings search | 39 | +2 | 21/46 | 69 | 553 |  |
| 57 | inspect savings quote | 2194 | -55 | 14/28 | 53 | 578 |  |
| 58 | return from savings quote | 31 | -9 | 12/25 | 69 | 581 |  |
| 59 | search Macquarie | 49 | +5 | 48/62 | 150 | 608 |  |
| 60 | verify Macquarie result | 13 | -3 | 12/15 | 16 | 600 | 2 errors |
| 61 | clear query and restore results | 32 | -8 | 12/25 | 61 | 620 |  |
| 62 | return from savings search | 33 | -2771 | 11/22 | 53 | 690 |  |
| 63 | start filter rollback | 17 | 0 | 15/26 | 61 | 728 | 29 errors |
| 64 | open mortgage filter draft | 34 | -13842 | 24/28 | 150 | 697 |  |
| 65 | select fixed in draft | 38 | -11 | 11/14 | 129 | 710 |  |
| 66 | discard unsaved filter draft | 34 | -12 | 7/9 | 150 | 680 |  |
| 67 | verify fixed was not applied | 29 | -12 | 17/22 | 150 | 678 |  |
| 68 | close verified filter draft | 28 | -15 | 6/10 | 85 | 677 |  |
| 69 | start save from rates | 11 | -5 | 1/1 | 16 | 674 |  |
| 70 | open unsaved rate | 35 | -16 | 11/28 | 65 | 687 |  |
| 71 | save a rate | 45 | -10 | 24/32 | 150 | 679 |  |
| 72 | keep alerts off | 44 | +7 | 4/4 | 121 | 679 |  |
| 73 | leave saved product | 37 | -7 | 10/25 | 69 | 684 |  |
| 74 | restart with a saved rate | 6175 | +408 | 47/104 | 117 | 318 | 1 errors; start 2622ms |
| 75 | verify saved rate after restart | 34 | -22 | 24/60 | 85 | 316 |  |
| 76 | dismiss update before saved product | 11 | -6 |  |  | 320 |  |
| 77 | open product from saved rates | 34 | -12 | 13/27 | 65 | 481 |  |
| 78 | remove saved rate | 40 | 0 | 7/15 | 46 | 484 |  |
| 79 | leave removed product | 31 | -13 | 15/23 | 61 | 485 |  |
| 80 | follow browse rates recovery | 3524 | +177 | 77/155 | 65 | 513 | boot js-start 729396, layout-mounted 729795, hydrated 730765, splash-hide 730765, cache-read 732745, core-ready 732838, market-core 732953, manifest 734114, resolved 734179, post-refresh-wait 735185, rows-prepared 788995, search-index-idle 788995, detail-filters-idle 788995, leading-requested 788995, last-intent 788995, last-pricing 790034, leading-scoped 792792, leading-page 792792, pricing-ready 794260, last-rows 794260, rates-ready 795040, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 3387, filter-runs 2, filter-rows 34851, filter-yields 15, filter-ms 483, sort-runs 1, sort-rows 1836, sort-yields 3, sort-ms 183 |
| 81 | start compare from rates | 16 | 0 | 12/24 | 53 | 544 |  |
| 82 | enter selection mode | 36 | -10 | 9/15 | 57 | 537 |  |
| 83 | select first comparison rate | 37 | -12 | 8/15 | 48 | 629 |  |
| 84 | select second comparison rate | 42 | -11 | 34/64 | 61 | 670 |  |
| 85 | open two-rate comparison | 35 | -19 | 25/40 | 81 | 627 |  |
| 86 | return from two-rate comparison | 2256 | -46 | 20/33 | 73 | 612 |  |
| 87 | open savings profile | 12 | -2 | 8/27 | 57 | 614 |  |
| 88 | open savings features | 33 | -7 | 23/27 | 150 | 615 |  |
| 89 | require Card access | 32 | -11 | 9/15 | 44 | 611 |  |
| 90 | require PayID | 6489 | -125 | 10/15 | 65 | 641 |  |
| 91 | require Unlimited transactions | 4291 | -167 | 10/16 | 57 | 699 |  |
| 92 | require Bill payment | 6481 | -132 | 11/16 | 61 | 694 |  |
| 93 | save four savings features | 4321 | -237 | 12/17 | 93 | 702 |  |
| 94 | open savings rate kinds | 38 | -15 | 22/28 | 129 | 691 |  |
| 95 | choose ongoing savings | 34 | -2 | 17/23 | 81 | 696 |  |
| 96 | reconcile saved savings matches | 22264 | -52 | 30/57 | 61 | 712 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 97 | restore audit profile | 12 | -4 | 10/26 | 48 | 685 |  |
| 98 | clear audit requirements | 32 | -14 | 25/70 | 57 | 684 |  |
| 99 | leave savings profile | 41 | -6650 | 21/36 | 65 | 711 |  |
| 100 | restore home loans rates | 4027 | +4010 | 49/102 | 65 | 704 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(12235): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9884 for commandId: blur
```

## Errors

### 1 open app
```
01-02 11:18:32.630 E/australianrates( 5090): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-02 11:26:32.100 E/australianrates(12235): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-02 11:28:12.312 E/FrameTracker(12235): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
01-02 11:28:14.353 E/FrameTracker(12235): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	... 19 more
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.os.Handler.handleCallback(Handler.java:958)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.os.Looper.loop(Looper.java:294)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.os.Looper.loopOnce(Looper.java:205)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-02 11:28:31.568 E/unknown:MountItemDispatcher(12235): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 74 restart with a saved rate
```
01-02 11:29:39.981 E/australianrates(14994): Not starting debugger since process cannot load the jdwp agent.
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
CDR values within rate type and published term: value present 4630, source unit unverified 2, value absent 4, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

