# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 3 broken, 9 friction, 30 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.9 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: Dropped frames 63% to 79% on "open app"
- Slower: "open app" content 57.3 s to 87.9 s
- Slower: "open app" reaction from 57.3 s to 87.9 s
- Slower: Dropped frames 59% to 93% on "scroll rates 2"
- Slower: "scroll rates back" reaction from 2.9 s to at least 5.9 s
- Slower: Dropped frames 48% to 67% on "expand product facts"
- Slower: Dropped frames 38% to 70% on "scroll product fees"
- Slower: Dropped frames 48% to 69% on "scroll product eligibility"
- Slower: Dropped frames 45% to 67% on "scroll product sources"
- Slower: Dropped frames 61% to 82% on "back to rates"
- Slower: Dropped frames 56% to 79% on "switch to savings and see a priced account"
- Slower: Dropped frames 52% to 67% on "open market"
- Slower: Dropped frames 46% to 73% on "open bank response"
- Slower: Dropped frames 44% to 64% on "back from bank response"
- Slower: Dropped frames 67% to 84% on "open rba"
- Slower: Dropped frames 45% to 69% on "scroll rba"
- Slower: Dropped frames 38% to 55% on "back from rba"
- Slower: Dropped frames 43% to 76% on "scroll market"
- Slower: Dropped frames 49% to 68% on "return to rates"
- Slower: Dropped frames 52% to 74% on "verify term deposit rates"
- Slower: Dropped frames 50% to 68% on "inspect term deposit quote"
- Slower: Dropped frames 50% to 70% on "return from term deposit quote"
- Slower: Dropped frames 57% to 73% on "return from savings quote"
- Slower: "search Macquarie" content 5.6 s to 10.2 s
- Slower: Dropped frames 68% to 85% on "return from savings search"
- Slower: Dropped frames 56% to 76% on "open two-rate comparison"
- Slower: Dropped frames 60% to 78% on "return from two-rate comparison"
- Slower: Dropped frames 72% to 93% on "choose ongoing savings"
- Slower: Dropped frames 65% to 82% on "restore audit profile"
- Slower: Dropped frames 48% to 64% on "clear audit requirements"

**Initial Rates readiness:** no complete boot trace captured

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode session | 74 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.502

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53852 | +1593 | 1550/1951 | 93 | 455 | 1 UI dump failures; 6 errors; start 3488ms; boot js-start 82930, layout-mounted 83301, cache-read 83475, hydrated 83741, splash-hide 83741, manifest 85160, resolved 86376, core-fetched 93951, load-failed 96061 |
| 2 | scroll rates 1 | 3820 | +2948 | 34/41 | 65 | 564 |  |
| 3 | scroll rates 2 | 854 | +56 | 37/40 | 121 | 649 |  |
| 4 | scroll rates back | 759 | +69 |  |  | 523 |  |
| 5 | open product | 91 | +49 | 15/25 | 85 | 547 |  |
| 6 | scroll product | 741 | -50 | 15/25 | 77 | 531 |  |
| 7 | expand visible fees | 19 | -2259 |  |  | 536 |  |
| 8 | expand product facts | 48 | +9 | 60/89 | 81 | 636 |  |
| 9 | scroll product fees | 820 | -45 | 32/46 | 85 | 662 |  |
| 10 | scroll product eligibility | 824 | +27 | 35/51 | 97 | 666 |  |
| 11 | expand eligibility | 50 | +11 | 10/14 | 81 | 630 |  |
| 12 | expand constraints | 45 | +10 | 8/13 | 65 | 630 |  |
| 13 | scroll product sources | 822 | -2556 | 22/33 | 85 | 630 |  |
| 14 | back to rates | 50 | -1 | 18/22 | 89 | 627 |  |
| 15 | open lenders | 53 | +17 | 18/22 | 200 | 630 |  |
| 16 | scroll lenders | 978 | +144 | 18/20 | 150 | 628 |  |
| 17 | back from lenders | 45 | +9 | 9/10 | 150 | 629 |  |
| 18 | switch to savings and see a priced account | 67 | +26 | 62/78 | 89 | 646 |  |
| 19 | switch to term deposits and see a priced offer | 94 | +58 | 79/106 | 89 | 653 |  |
| 20 | switch to home loans | 49 | +9 | 15/26 | 65 | 668 |  |
| 21 | open filters | 55 | +18 | 23/25 | 150 | 664 |  |
| 22 | close filters | 47 | +12 | 7/9 | 150 | 663 |  |
| 23 | open market | 55 | +18 | 20/30 | 73 | 674 |  |
| 24 | open bank response | 51 | +3 | 30/41 | 85 | 678 |  |
| 25 | back from bank response | 55 | +16 | 14/22 | 81 | 673 |  |
| 26 | open rba | 2612 | +31 | 59/70 | 85 | 690 |  |
| 27 | scroll rba | 746 | -5 | 33/48 | 89 | 683 |  |
| 28 | back from rba | 52 | +16 | 11/20 | 73 | 683 |  |
| 29 | scroll market | 811 | +42 | 38/50 | 81 | 681 |  |
| 30 | open saved | 63 | +21 | 9/12 | 53 | 684 |  |
| 31 | return to rates | 48 | +12 | 21/31 | 65 | 686 |  |
| 32 | verify Income Plus rate history | 77 | +39 | 15/20 | 97 | 695 |  |
| 33 | start category switch | 56 | +13 | 16/22 | 73 | 696 |  |
| 34 | open term deposits | 82 | +32 | 15/25 | 73 | 713 |  |
| 35 | verify term deposit rates | 800 | +72 | 34/46 | 85 | 710 |  |
| 36 | inspect term deposit quote | 61 | +21 | 19/28 | 93 | 713 |  |
| 37 | return from term deposit quote | 49 | +9 | 16/23 | 77 | 715 |  |
| 38 | restore home loans | 52 | +6 | 16/25 | 69 | 746 |  |
| 39 | start search from rates | 60 | -8 |  |  | 739 |  |
| 40 | open savings search | 48 | +5 | 18/26 | 73 | 762 |  |
| 41 | inspect savings quote | 51 | 0 | 18/26 | 77 | 765 |  |
| 42 | return from savings quote | 45 | +3 | 16/22 | 77 | 765 |  |
| 43 | search Macquarie | 3413 | +1692 | 113/122 | 150 | 804 | 1 errors |
| 44 | verify Macquarie result | 19 | +4 | 12/16 | 32 | 793 |  |
| 45 | clear query and restore results | 54 | +9 | 44/50 | 150 | 817 |  |
| 46 | return from savings search | 57 | +17 | 33/39 | 97 | 762 |  |
| 47 | start filter rollback | 52 | +4 | 13/16 | 22 | 730 |  |
| 48 | open mortgage filter draft | 52 | +4 | 22/25 | 200 | 740 |  |
| 49 | select fixed in draft | 48 | +6 | 12/12 | 150 | 736 |  |
| 50 | discard unsaved filter draft | 45 | +10 | 10/12 | 129 | 737 |  |
| 51 | verify fixed was not applied | 47 | +8 | 25/30 | 350 | 740 | 1 errors |
| 52 | close verified filter draft | 42 | +4 | 8/12 | 113 | 740 |  |
| 53 | start save from rates | 54 | +10 | 12/16 | 16 | 738 |  |
| 54 | open unsaved rate | 45 | +6 | 3/4 | 69 | 737 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 65 | +23 |  |  | 740 | 1 errors |
| 56 | enter selection mode | 51 | +11 | 10/14 | 61 | 751 |  |
| 57 | select first comparison rate | 50 | +6 | 10/14 | 73 | 743 |  |
| 58 | select second comparison rate | 49 | +10 | 10/14 | 65 | 747 |  |
| 59 | open two-rate comparison | 62 | +26 | 25/33 | 121 | 758 |  |
| 60 | return from two-rate comparison | 41 | -2 | 21/27 | 117 | 757 |  |
| 61 | open savings profile | 63 | +17 | 15/26 | 93 | 754 |  |
| 62 | open savings features | 43 | +3 | 20/25 | 250 | 753 |  |
| 63 | require Card access | 55 | +10 | 10/13 | 57 | 768 |  |
| 64 | require PayID | 46 | +7 |  |  | 783 |  |
| 65 | require Unlimited transactions | 50 | +5 | 19/27 | 73 | 765 |  |
| 66 | require Bill payment | 53 | 0 |  |  | 766 |  |
| 67 | save four savings features | 44 | -1 | 25/29 | 117 | 764 |  |
| 68 | open savings rate kinds | 42 | +2 |  |  | 768 |  |
| 69 | choose ongoing savings | 58 | +17 | 41/44 | 150 | 772 |  |
| 70 | reconcile saved savings matches | 2329 | -52 | 25/38 | 85 | 779 |  |
| 71 | narrow saved accounts to an empty search | 6103 | +1127 | 116/124 | 150 | 774 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 97 | -1 | 47/57 | 77 | 772 | 1 errors |
| 73 | clear audit requirements | 47 | -2 | 38/59 | 81 | 771 |  |
| 74 | leave savings profile | 50 | -5 |  |  | 780 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4851): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
1 W/ReactNativeJS( 4851): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
```

## Errors

### 1 open app
```
12-06 07:31:40.035 E/australianrates( 4851): Not starting debugger since process cannot load the jdwp agent.
12-06 07:31:52.789 E/unknown:SurfaceMountingManager( 4851): Stopping surface [1]
12-06 07:31:52.796 E/unknown:SurfaceMountingManager( 4851): Surface [1] was stopped on SurfaceMountingManager.
12-06 07:31:52.824 E/unknown:IntBufferBatchMountItem( 4851): Skipping batch of MountItems; was stopped [1].
12-06 07:32:14.527 W/ReactNativeJS( 4851): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
12-06 07:32:14.528 W/ReactNativeJS( 4851): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
```

### 43 search Macquarie
```
12-06 07:40:12.709 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 07:41:22.409 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 07:41:35.513 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 07:41:46.831 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 07:44:25.558 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 07:44:31.855 E/FrameTracker( 4851): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 135 | 12 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 339
CDR values within rate type and published term: value present 4744, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

