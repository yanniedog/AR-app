# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 1 broken, 9 friction, 11 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.9 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.8 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open product from saved rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.7 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: Dropped frames 67% to 84% on "scroll rates 2"
- Slower: Dropped frames 56% to 71% on "open product"
- Slower: "open product" content 2.9 s to 7.3 s
- Slower: Dropped frames 55% to 73% on "switch to home loans"
- Slower: Dropped frames 56% to 77% on "scroll rba"
- Slower: Dropped frames 50% to 73% on "return to rates"
- Slower: Dropped frames 48% to 73% on "open term deposits"
- Slower: Dropped frames 50% to 73% on "inspect term deposit quote"
- Slower: Dropped frames 48% to 70% on "restore home loans"
- Slower: Dropped frames 57% to 74% on "remove saved rate"
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 137.2 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 107542 | +53011 | 2157/2676 | 93 | 491 | 2 UI dump failures; 3 errors; start 5648ms |
| 2 | scroll rates 1 | 874 | -5322 | 35/43 | 89 | 558 |  |
| 3 | scroll rates 2 | 1023 | +269 | 21/25 | 133 | 610 | boot js-start 87062, layout-mounted 87863, cache-read 88177, hydrated 88777, splash-hide 88777, manifest 91353, resolved 93377, core-fetched 110947, core-saved 113333, pricing-wait-suitability 114508, search-index-idle 114508, details-start 115712, details-fetched 163719, rows-prepared 181125, detail-filters-idle 181125, leading-requested 181125, last-pricing 181125, suitability-built 186338, post-refresh-wait 187072, leading-scoped 199472, leading-page 199472, refresh-done 219408, pricing-ready 222919, last-rows 222919, rates-ready 224268, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 330, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 38351, filter-runs 2, filter-rows 37686, filter-yields 24, filter-ms 565, sort-runs 1, sort-rows 2145, sort-yields 4, sort-ms 221 |
| 4 | scroll rates back | 764 | +66 |  |  | 477 |  |
| 5 | open product | 4951 | +4909 | 17/24 | 133 | 588 |  |
| 6 | scroll product | 750 | -12 | 54/70 | 93 | 637 |  |
| 7 | expand visible fees | 53 | +1 | 10/13 | 81 | 651 |  |
| 8 | expand product facts | 58 | +19 | 103/156 | 93 | 672 |  |
| 9 | scroll product fees | 797 | -22 | 28/47 | 97 | 653 |  |
| 10 | scroll product eligibility | 768 | -62 | 25/35 | 101 | 639 |  |
| 11 | expand eligibility | 27 | -23 | 195/258 | 93 | 628 |  |
| 12 | expand constraints | 62 | +12 | 10/15 | 69 | 639 |  |
| 13 | scroll product sources | 806 | +7 | 25/31 | 85 | 636 |  |
| 14 | back to rates | 61 | -4584 | 15/22 | 77 | 628 |  |
| 15 | open lenders | 59 | +12 | 19/20 | 300 | 633 |  |
| 16 | scroll lenders | 852 | -41 | 20/20 | 150 | 631 |  |
| 17 | back from lenders | 53 | +16 | 6/7 | 150 | 635 |  |
| 18 | switch to savings and see a priced account | 128 | +84 | 82/101 | 101 | 653 |  |
| 19 | switch to term deposits and see a priced offer | 85 | +42 | 109/141 | 93 | 673 |  |
| 20 | switch to home loans | 67 | +26 | 16/22 | 69 | 699 |  |
| 21 | open filters | 66 | +16 | 20/21 | 250 | 697 |  |
| 22 | close filters | 51 | +7 | 7/8 | 113 | 698 |  |
| 23 | open market | 75 | +35 | 20/30 | 73 | 703 |  |
| 24 | open rba | 3399 | +721 | 71/79 | 85 | 726 |  |
| 25 | scroll rba | 792 | +2 | 37/48 | 77 | 718 |  |
| 26 | back from rba | 61 | -22256 | 11/17 | 69 | 718 |  |
| 27 | scroll market | 736 | -96 | 13/23 | 77 | 718 |  |
| 28 | open saved | 50 | -6 | 16/22 | 81 | 723 |  |
| 29 | return to rates | 61 | +6 | 30/41 | 77 | 729 |  |
| 30 | verify Income Plus rate history | 68 | +7 | 14/21 | 97 | 743 |  |
| 31 | start category switch | 64 | -7 | 16/21 | 85 | 747 |  |
| 32 | open term deposits | 95 | +39 | 16/22 | 73 | 766 |  |
| 33 | verify term deposit rates | 836 | +92 | 37/47 | 85 | 755 |  |
| 34 | inspect term deposit quote | 127 | +80 | 19/26 | 93 | 717 |  |
| 35 | return from term deposit quote | 53 | +6 | 14/22 | 81 | 715 |  |
| 36 | restore home loans | 60 | +10 | 16/23 | 57 | 726 |  |
| 37 | start search from rates | 64 | +20 |  |  | 720 |  |
| 38 | open savings search | 54 | -3 | 15/24 | 81 | 731 |  |
| 39 | inspect savings quote | 59 | +20 | 21/28 | 89 | 732 |  |
| 40 | return from savings quote | 56 | +15 | 14/21 | 81 | 729 |  |
| 41 | search Macquarie | 2291 | -694 | 98/110 | 150 | 754 |  |
| 42 | verify Macquarie result | 38 | +23 | 12/16 | 24 | 737 |  |
| 43 | clear query and restore results | 55 | +15 | 47/50 | 150 | 749 |  |
| 44 | return from savings search | 55 | +13 | 31/39 | 93 | 754 |  |
| 45 | start filter rollback | 65 | +7 | 13/17 | 21 | 750 |  |
| 46 | open mortgage filter draft | 60 | +22 | 24/29 | 150 | 754 |  |
| 47 | select fixed in draft | 64 | +22 | 8/10 | 125 | 753 |  |
| 48 | discard unsaved filter draft | 49 | +12 | 11/14 | 150 | 753 |  |
| 49 | verify fixed was not applied | 56 | +15 | 22/26 | 250 | 758 | 1 errors |
| 50 | close verified filter draft | 46 | +8 | 12/13 | 150 | 757 |  |
| 51 | start save from rates | 67 | +8 | 14/17 | 24 | 755 |  |
| 52 | open unsaved rate | 55 | +6 | 17/25 | 150 | 761 | 1 errors |
| 53 | save a rate | 80 | +31 | 8/13 | 61 | 757 | 1 errors |
| 54 | leave saved product | 57 | +16 | 14/21 | 77 | 759 |  |
| 55 | restart with a saved rate | 22224 | +4667 | 392/487 | 93 | 372 | 3 errors; start 7205ms; boot js-start 773542, layout-mounted 773774, hydrated 774067, cache-read 775608, core-ready 776478, rows-prepared 776665, search-index-idle 776665, detail-filters-idle 776665, leading-requested 776665, last-pricing 776665, splash-hide 776666, manifest 781572, resolved 782524, leading-scoped 784466, leading-page 784466, pricing-ready 785157, last-rows 785157, rates-ready 789596, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 94, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 6311, filter-runs 3, filter-rows 50434, filter-yields 18, filter-cancels 1, filter-ms 851, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 85 |
| 56 | verify saved rate after restart | 60 | +13 | 19/27 | 89 | 439 |  |
| 57 | open product from saved rates | 59 | +22 |  |  | 438 |  |
| 58 | remove saved rate | 53 | +12 | 28/38 | 81 | 451 |  |
| 59 | leave removed product | 49 | +11 | 6/9 | 101 | 443 |  |
| 60 | follow browse rates recovery | 59 | +23 | 20/27 | 81 | 451 |  |
| 61 | start compare from rates | 2472 | +204 | 2/2 | 32 | 460 |  |
| 62 | enter selection mode | 52 | +5 | 14/16 | 81 | 492 |  |
| 63 | select first comparison rate | 55 | +16 | 10/14 | 65 | 470 |  |
| 64 | select second comparison rate | 55 | +19 | 7/10 | 105 | 472 |  |
| 65 | open two-rate comparison | 61 | +4 | 21/28 | 150 | 483 |  |
| 66 | return from two-rate comparison | 64 | +27 | 21/25 | 109 | 483 |  |
| 67 | open savings profile | 61 | +3 | 16/24 | 81 | 481 |  |
| 68 | open savings features | 72 | +35 | 20/23 | 300 | 479 |  |
| 69 | require Card access | 47 | +1 | 10/14 | 93 | 495 |  |
| 70 | require PayID | 48 | +4 |  |  | 506 |  |
| 71 | require Unlimited transactions | 75 |  | 23/28 | 105 | 535 |  |
| 72 | require Bill payment | 59 |  |  |  | 537 |  |
| 73 | save four savings features | 65 |  | 25/28 | 129 | 551 |  |
| 74 | open savings rate kinds | 59 |  |  |  | 543 |  |
| 75 | choose ongoing savings | 61 |  | 38/43 | 150 | 556 |  |
| 76 | reconcile saved savings matches | 4702 |  | 41/56 | 93 | 550 |  |
| 77 | narrow saved accounts to an empty search | 5629 |  | 91/101 | 150 | 556 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 56 | -2 | 38/48 | 65 | 554 | 1 errors |
| 79 | clear audit requirements | 56 | +41 | 35/50 | 89 | 565 |  |
| 80 | leave savings profile | 62 |  |  |  | 559 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4774): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
1 W/ReactNativeJS( 4774): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

## Errors

### 1 open app
```
12-05 11:53:13.747 E/australianrates( 4774): Not starting debugger since process cannot load the jdwp agent.
12-05 11:54:04.023 W/ReactNativeJS( 4774): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
12-05 11:54:04.023 W/ReactNativeJS( 4774): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

### 49 verify fixed was not applied
```
12-05 12:04:04.741 E/FrameTracker( 4774): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:04:20.072 E/ImeBackDispatcher( 4774): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 27147857
```

### 53 save a rate
```
12-05 12:04:30.518 E/FrameTracker( 4774): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:04:40.861 E/australianrates(12783): Not starting debugger since process cannot load the jdwp agent.
12-05 12:04:47.744 E/SurfaceSyncGroup(12783): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 12:04:47.746 E/SurfaceSyncGroup(12783): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 78 restore audit profile
```
12-05 12:08:53.303 E/FrameTracker(12783): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 348, register brand unresolved 2
CDR values within rate type and published term: value present 4992, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

