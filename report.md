# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 1 broken, 10 friction, 10 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.7 s after "scroll rates back"
- Friction: No reaction for at least 5.9 s after "scroll lenders"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.8 s after "start filter rollback"
- Friction: No reaction for at least 4.9 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open product from saved rates"
- Friction: No reaction for at least 4.7 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: Dropped frames 60% to 76% on "scroll product eligibility"
- Slower: Dropped frames 53% to 83% on "open market"
- Slower: Dropped frames 70% to 86% on "scroll market"
- Slower: Dropped frames 50% to 74% on "return to rates"
- Slower: Dropped frames 48% to 68% on "open term deposits"
- Slower: Dropped frames 50% to 81% on "inspect term deposit quote"
- Slower: Dropped frames 58% to 86% on "return from term deposit quote"
- Slower: Dropped frames 48% to 73% on "restore home loans"
- Slower: Dropped frames 52% to 77% on "return from savings quote"
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 102.2 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 9
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54308 | -223 | 1570/1935 | 97 | 490 | 1 UI dump failures; 3 errors; start 3937ms |
| 2 | scroll rates 1 | 6444 | +248 | 17/21 | 89 | 457 | boot js-start 86064, layout-mounted 86541, cache-read 86832, hydrated 87280, splash-hide 87280, manifest 89659, resolved 90804, core-fetched 100490, core-saved 101942, pricing-wait-suitability 102883, search-index-idle 102883, details-start 104625, details-fetched 128697, rows-prepared 149355, detail-filters-idle 149355, leading-requested 149355, last-pricing 149355, suitability-built 155718, post-refresh-wait 156069, leading-scoped 168533, leading-page 168533, refresh-done 184021, pricing-ready 187135, last-rows 187135, rates-ready 188217, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 295, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 32436, filter-runs 2, filter-rows 37686, filter-yields 22, filter-ms 555, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 80 |
| 3 | scroll rates 2 | 803 | +49 | 40/49 | 85 | 632 |  |
| 4 | scroll rates back | 769 | +71 |  |  | 588 |  |
| 5 | open product | 53 | +11 | 17/25 | 97 | 591 |  |
| 6 | scroll product | 823 | +61 | 52/74 | 85 | 639 |  |
| 7 | expand visible fees | 53 | +1 | 11/13 | 65 | 657 |  |
| 8 | expand product facts | 55 | +16 | 104/150 | 97 | 645 |  |
| 9 | scroll product fees | 777 | -42 | 19/27 | 77 | 641 |  |
| 10 | scroll product eligibility | 759 | -71 | 19/25 | 69 | 639 |  |
| 11 | expand eligibility | 77 | +27 | 10/13 | 73 | 635 |  |
| 12 | expand constraints | 55 | +5 | 9/13 | 89 | 630 |  |
| 13 | scroll product sources | 935 | +136 | 25/37 | 69 | 645 |  |
| 14 | back to rates | 53 | -4592 | 13/20 | 101 | 632 |  |
| 15 | open lenders | 53 | +6 | 21/23 | 250 | 642 |  |
| 16 | scroll lenders | 785 | -108 | 18/19 | 150 | 638 |  |
| 17 | back from lenders | 56 | +19 | 7/8 | 200 | 641 |  |
| 18 | switch to savings and see a priced account | 88 | +44 | 56/67 | 97 | 659 |  |
| 19 | switch to term deposits and see a priced offer | 55 | +12 | 80/104 | 101 | 679 |  |
| 20 | switch to home loans | 86 | +45 | 18/26 | 69 | 706 |  |
| 21 | open filters | 53 | +3 | 23/24 | 150 | 705 |  |
| 22 | close filters | 52 | +8 | 8/10 | 150 | 705 |  |
| 23 | open market | 94 | +54 | 24/29 | 81 | 710 |  |
| 24 | open rba | 3376 | +698 | 87/92 | 81 | 732 |  |
| 25 | scroll rba | 867 | +77 | 32/48 | 85 | 726 |  |
| 26 | back from rba | 56 | -22261 | 13/18 | 61 | 726 |  |
| 27 | scroll market | 779 | -53 | 31/36 | 93 | 726 |  |
| 28 | open saved | 57 | +1 | 18/25 | 101 | 730 |  |
| 29 | return to rates | 63 | +8 | 25/34 | 81 | 735 |  |
| 30 | verify Income Plus rate history | 82 | +21 | 14/21 | 101 | 747 |  |
| 31 | start category switch | 61 | -10 | 16/21 | 93 | 752 |  |
| 32 | open term deposits | 54 | -2 | 17/25 | 77 | 760 |  |
| 33 | verify term deposit rates | 796 | +52 | 38/49 | 85 | 713 |  |
| 34 | inspect term deposit quote | 65 | +18 | 21/26 | 89 | 717 |  |
| 35 | return from term deposit quote | 60 | +13 | 19/22 | 85 | 715 |  |
| 36 | restore home loans | 63 | +13 | 19/26 | 85 | 727 |  |
| 37 | start search from rates | 72 | +28 |  |  | 721 |  |
| 38 | open savings search | 66 | +9 | 19/26 | 61 | 729 |  |
| 39 | inspect savings quote | 78 | +39 | 19/27 | 97 | 730 |  |
| 40 | return from savings quote | 58 | +17 | 17/22 | 85 | 728 |  |
| 41 | search Macquarie | 3779 | +794 | 88/99 | 150 | 742 | 1 errors |
| 42 | verify Macquarie result | 19 | +4 | 13/17 | 29 | 736 |  |
| 43 | clear query and restore results | 55 | +15 | 40/45 | 150 | 748 |  |
| 44 | return from savings search | 166 | +124 | 32/40 | 113 | 754 |  |
| 45 | start filter rollback | 57 | -1 | 9/17 | 26 | 749 |  |
| 46 | open mortgage filter draft | 53 | +15 | 22/30 | 150 | 756 |  |
| 47 | select fixed in draft | 61 | +19 | 9/11 | 133 | 754 |  |
| 48 | discard unsaved filter draft | 47 | +10 | 11/12 | 150 | 755 |  |
| 49 | verify fixed was not applied | 54 | +13 | 20/21 | 200 | 759 | 1 errors |
| 50 | close verified filter draft | 44 | +6 | 11/13 | 109 | 758 |  |
| 51 | start save from rates | 66 | +7 | 13/17 | 32 | 757 | 1 errors |
| 52 | open unsaved rate | 52 | +3 | 22/27 | 129 | 764 | 1 errors |
| 53 | save a rate | 47 | -2 | 8/14 | 77 | 760 | 1 errors |
| 54 | leave saved product | 46 | +5 | 17/21 | 81 | 763 |  |
| 55 | restart with a saved rate | 19943 | +2386 | 331/410 | 93 | 343 | 3 errors; start 5634ms; boot js-start 705654, layout-mounted 705878, hydrated 706118, cache-read 707596, core-ready 708365, rows-prepared 708547, search-index-idle 708547, detail-filters-idle 708547, leading-requested 708547, last-pricing 708547, splash-hide 708548, manifest 712282, resolved 712879, leading-scoped 714772, leading-page 714772, pricing-ready 715450, last-rows 715450, rates-ready 718969, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 80, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5452, filter-runs 3, filter-rows 50434, filter-yields 13, filter-cancels 1, filter-ms 841, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 48 |
| 56 | verify saved rate after restart | 77 | +30 | 16/26 | 85 | 427 |  |
| 57 | open product from saved rates | 59 | +22 |  |  | 426 |  |
| 58 | remove saved rate | 54 | +13 | 23/34 | 93 | 434 |  |
| 59 | leave removed product | 53 | +15 | 6/9 | 69 | 428 |  |
| 60 | follow browse rates recovery | 51 | +15 | 17/25 | 77 | 436 |  |
| 61 | start compare from rates | 56 | -2212 | 2/2 | 32 | 475 |  |
| 62 | enter selection mode | 46 | -1 | 9/12 | 81 | 478 |  |
| 63 | select first comparison rate | 54 | +15 | 10/14 | 69 | 464 |  |
| 64 | select second comparison rate | 71 | +35 | 9/10 | 109 | 466 |  |
| 65 | open two-rate comparison | 54 | -3 | 21/28 | 150 | 481 |  |
| 66 | return from two-rate comparison | 51 | +14 | 23/27 | 125 | 479 |  |
| 67 | open savings profile | 62 | +4 | 19/24 | 93 | 478 |  |
| 68 | open savings features | 48 | +11 | 18/19 | 350 | 476 |  |
| 69 | require Card access | 125 | +79 | 9/11 | 113 | 518 |  |
| 70 | require PayID | 65 | +21 |  |  | 508 |  |
| 71 | require Unlimited transactions | 54 |  | 25/27 | 105 | 518 |  |
| 72 | require Bill payment | 52 |  |  |  | 520 |  |
| 73 | save four savings features | 49 |  | 28/29 | 113 | 540 |  |
| 74 | open savings rate kinds | 47 |  |  |  | 534 |  |
| 75 | choose ongoing savings | 57 |  | 38/45 | 200 | 544 |  |
| 76 | reconcile saved savings matches | 2347 |  | 36/51 | 89 | 546 |  |
| 77 | narrow saved accounts to an empty search | 5655 |  | 90/100 | 150 | 549 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 52 | -6 | 35/55 | 65 | 547 | 1 errors |
| 79 | clear audit requirements | 57 | +42 | 33/50 | 81 | 554 |  |
| 80 | leave savings profile | 54 |  |  |  | 557 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4883): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
1 W/ReactNativeJS( 4883): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
```

## Errors

### 1 open app
```
12-05 11:46:15.400 E/australianrates( 4883): Not starting debugger since process cannot load the jdwp agent.
12-05 11:46:46.337 W/ReactNativeJS( 4883): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
12-05 11:46:46.355 W/ReactNativeJS( 4883): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
```

### 41 search Macquarie
```
12-05 11:54:51.746 E/FrameTracker( 4883): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 11:56:00.700 E/FrameTracker( 4883): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 11:56:13.898 E/FrameTracker( 4883): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 11:56:15.977 E/ImeBackDispatcher( 4883): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 254908580
```

### 53 save a rate
```
12-05 11:56:26.447 E/FrameTracker( 4883): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 11:56:36.205 E/australianrates(12656): Not starting debugger since process cannot load the jdwp agent.
12-05 11:56:41.439 E/SurfaceSyncGroup(12656): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 11:56:41.449 E/SurfaceSyncGroup(12656): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 77 narrow saved accounts to an empty search
```
12-05 12:00:32.158 E/FrameTracker(12656): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 12:00:37.811 E/FrameTracker(12656): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 347, register brand unresolved 2
CDR values within rate type and published term: value present 4988, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

