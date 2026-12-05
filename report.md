# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.491: 1 broken, 7 friction, 24 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "scroll rates back" content 0.7 s to 2.9 s
- Slower: Dropped frames 37% to 52% on "scroll product"
- Slower: Dropped frames 38% to 55% on "expand product facts"
- Slower: Dropped frames 29% to 44% on "scroll product fees"
- Slower: Dropped frames 37% to 53% on "scroll product sources"
- Slower: Dropped frames 41% to 59% on "switch to savings and see a priced account"
- Slower: Dropped frames 46% to 71% on "open rba"
- Slower: Dropped frames 27% to 43% on "back from rba"
- Slower: Dropped frames 30% to 50% on "return to rates"
- Slower: Dropped frames 33% to 54% on "verify Income Plus rate history"
- Slower: Dropped frames 25% to 42% on "open term deposits"
- Slower: Dropped frames 32% to 50% on "verify term deposit rates"
- Slower: Dropped frames 42% to 59% on "inspect term deposit quote"
- Slower: Dropped frames 38% to 61% on "return from term deposit quote"
- Slower: Dropped frames 31% to 46% on "restore home loans"
- Slower: Dropped frames 35% to 54% on "open savings search"
- Slower: Dropped frames 38% to 53% on "inspect savings quote"
- Slower: Dropped frames 76% to 93% on "open mortgage filter draft"
- Slower: Dropped frames 45% to 61% on "open unsaved rate"
- Slower: "verify saved rate after restart" content 0.0 s to 2.5 s
- Slower: "open product from saved rates" content 2.6 s to 5.5 s
- Slower: Dropped frames 31% to 46% on "open savings profile"
- Slower: "save four savings features" content 0.0 s to 2.3 s
- Slower: "open savings rate kinds" content 2.4 s to 7.9 s

**Initial Rates readiness:** 61.6 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.491

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53894 | +50429 | 1017/1640 | 73 | 542 | 1 UI dump failures; 3 errors; start 4086ms; boot js-start 79751, layout-mounted 80089, cache-read 80348, hydrated 81199, splash-hide 81199, manifest 81711, resolved 82784, core-fetched 96846, core-saved 99013, pricing-wait-suitability 99809, search-index-idle 99809, details-start 100446, details-fetched 116368, rows-prepared 123905, detail-filters-idle 123905, leading-requested 123905, last-pricing 123905, suitability-built 124909, post-refresh-wait 125173, leading-scoped 134164, leading-page 134164, pricing-ready 140991, last-rows 140991, rates-ready 141387, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 164, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14805, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 130, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 20 |
| 2 | scroll rates 1 | 803 | +31 | 38/55 | 81 | 686 |  |
| 3 | scroll rates 2 | 752 | -58 | 24/39 | 81 | 659 |  |
| 4 | scroll rates back | 702 | -1 | 4/10 | 57 | 632 |  |
| 5 | open product | 159 | +109 | 13/25 | 81 | 652 |  |
| 6 | scroll product | 699 | -4 | 15/29 | 53 | 647 |  |
| 7 | expand visible fees | 14 | +3 |  |  | 648 |  |
| 8 | expand product facts | 2811 | +2778 | 58/106 | 69 | 615 |  |
| 9 | scroll product fees | 695 | +2 | 12/27 | 53 | 625 |  |
| 10 | scroll product eligibility | 767 | +1 | 28/61 | 73 | 658 |  |
| 11 | expand eligibility | 40 | +12 | 33/75 | 69 | 659 |  |
| 12 | expand constraints | 37 | -4375 | 8/15 | 69 | 619 |  |
| 13 | scroll product sources | 817 | +44 | 25/47 | 73 | 628 |  |
| 14 | back to rates | 44 | +3 | 13/24 | 69 | 633 |  |
| 15 | open lenders | 41 | +6 | 18/24 | 150 | 637 |  |
| 16 | scroll lenders | 833 | -8 | 24/25 | 113 | 635 |  |
| 17 | back from lenders | 37 | +8 | 8/8 | 129 | 637 |  |
| 18 | switch to savings and see a priced account | 39 | +10 | 39/66 | 69 | 660 |  |
| 19 | switch to term deposits and see a priced offer | 45 | +15 | 45/84 | 65 | 673 |  |
| 20 | switch to home loans | 44 | +8 | 13/30 | 48 | 702 |  |
| 21 | open filters | 44 | +14 | 22/27 | 150 | 703 |  |
| 22 | close filters | 36 | +4 | 9/9 | 101 | 702 |  |
| 23 | open market | 42 | +11 | 16/33 | 53 | 708 |  |
| 24 | open rba | 2577 | +206 | 75/106 | 53 | 730 |  |
| 25 | scroll rba | 758 | -1 | 26/60 | 61 | 722 |  |
| 26 | back from rba | 41 | +9 | 9/21 | 46 | 722 |  |
| 27 | scroll market | 755 | +6 | 21/45 | 73 | 722 |  |
| 28 | open saved | 50 | +21 | 8/16 | 65 | 728 |  |
| 29 | return to rates | 37 | -3 | 15/30 | 65 | 732 |  |
| 30 | verify Income Plus rate history | 56 | -6 | 14/26 | 69 | 745 |  |
| 31 | start category switch | 52 | +15 | 12/25 | 81 | 719 |  |
| 32 | open term deposits | 57 | +24 | 13/31 | 53 | 720 |  |
| 33 | verify term deposit rates | 788 | 0 | 30/60 | 65 | 712 |  |
| 34 | inspect term deposit quote | 57 | +28 | 17/29 | 65 | 715 |  |
| 35 | return from term deposit quote | 45 | +13 | 14/23 | 69 | 712 |  |
| 36 | restore home loans | 40 | +9 | 13/28 | 53 | 724 |  |
| 37 | start search from rates | 45 | -23 |  |  | 718 |  |
| 38 | open savings search | 41 | +12 | 15/28 | 65 | 726 |  |
| 39 | inspect savings quote | 40 | +9 | 16/30 | 73 | 728 |  |
| 40 | return from savings quote | 45 | +18 | 12/26 | 65 | 725 |  |
| 41 | search Macquarie | 2140 | +404 | 58/72 | 150 | 747 |  |
| 42 | verify Macquarie result | 15 | +3 | 14/16 | 32 | 734 | 1 errors |
| 43 | clear query and restore results | 73 | +43 | 25/37 | 200 | 745 |  |
| 44 | return from savings search | 44 | -14 | 23/39 | 97 | 753 |  |
| 45 | start filter rollback | 45 | +10 | 11/16 | 16 | 747 |  |
| 46 | open mortgage filter draft | 42 | +13 | 26/28 | 200 | 752 |  |
| 47 | select fixed in draft | 39 | +12 | 9/13 | 150 | 751 |  |
| 48 | discard unsaved filter draft | 38 | +12 | 10/13 | 89 | 752 |  |
| 49 | verify fixed was not applied | 46 | +10 | 22/24 | 250 | 757 |  |
| 50 | close verified filter draft | 40 | +13 | 10/11 | 81 | 756 | 1 errors |
| 51 | start save from rates | 52 | -1 | 13/16 | 20 | 754 |  |
| 52 | open unsaved rate | 44 | +16 | 19/31 | 97 | 761 | 2 errors |
| 53 | save a rate | 50 | +18 | 7/15 | 44 | 757 | 1 errors |
| 54 | leave saved product | 44 | +12 | 13/23 | 53 | 760 |  |
| 55 | restart with a saved rate | 13128 | -8453 | 186/326 | 69 | 371 | 1 errors; start 4892ms; boot js-start 610552, layout-mounted 610723, hydrated 610888, cache-read 612082, core-ready 612663, rows-prepared 612785, search-index-idle 612785, detail-filters-idle 612785, leading-requested 612785, last-pricing 612785, splash-hide 612786, manifest 614516, resolved 615292, leading-scoped 616509, leading-page 616509, pricing-ready 617098, last-rows 617098, rates-ready 619545, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4037, filter-runs 3, filter-rows 50434, filter-yields 10, filter-cancels 1, filter-ms 659, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 22 |
| 56 | verify saved rate after restart | 39 | +6 | 13/27 | 81 | 449 |  |
| 57 | open product from saved rates | 2262 | +2219 | 14/28 | 61 | 449 |  |
| 58 | remove saved rate | 46 | +4 | 7/14 | 46 | 444 |  |
| 59 | leave removed product | 42 | +10 | 6/11 | 61 | 444 |  |
| 60 | follow browse rates recovery | 37 | +7 | 12/27 | 73 | 452 |  |
| 61 | start compare from rates | 44 | +6 |  |  | 458 |  |
| 62 | enter selection mode | 39 | +8 | 7/12 | 81 | 463 |  |
| 63 | select first comparison rate | 38 | +10 | 9/13 | 61 | 458 |  |
| 64 | select second comparison rate | 39 | +7 | 12/17 | 53 | 461 |  |
| 65 | open two-rate comparison | 36 | +8 | 19/34 | 105 | 479 |  |
| 66 | return from two-rate comparison | 39 | +3 | 18/30 | 89 | 482 |  |
| 67 | open savings profile | 54 | +17 | 11/24 | 73 | 482 |  |
| 68 | open savings features | 37 | +7 | 16/19 | 200 | 480 |  |
| 69 | require Card access | 39 | +4 | 10/15 | 109 | 480 |  |
| 70 | require PayID | 36 | +2 |  |  | 487 |  |
| 71 | require Unlimited transactions | 41 | +9 | 24/31 | 85 | 527 |  |
| 72 | require Bill payment | 37 | -4234 | 12/15 | 73 | 528 |  |
| 73 | save four savings features | 38 | +1 | 11/15 | 113 | 526 |  |
| 74 | open savings rate kinds | 4483 | +4447 | 21/25 | 150 | 531 |  |
| 75 | choose ongoing savings | 49 | +16 | 15/19 | 81 | 544 |  |
| 76 | reconcile saved savings matches | 2283 | +2236 | 20/39 | 61 | 548 |  |
| 77 | narrow saved accounts to an empty search | 4135 | -275 | 81/92 | 133 | 552 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 103 | +32 | 35/56 | 46 | 550 | 1 errors |
| 79 | clear audit requirements | 34 | +4 | 27/62 | 61 | 557 |  |
| 80 | leave savings profile | 37 | -1 |  |  | 553 |  |

## Fatal lines
```
1 W/ReactNativeJS( 5246): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
1 W/ReactNativeJS( 5246): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

## Errors

### 1 open app
```
12-05 12:54:06.904 E/australianrates( 5246): Not starting debugger since process cannot load the jdwp agent.
12-05 12:54:37.139 W/ReactNativeJS( 5246): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
12-05 12:54:37.139 W/ReactNativeJS( 5246): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

### 42 verify Macquarie result
```
12-05 13:01:24.198 E/FrameTracker( 5246): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 50 close verified filter draft
```
12-05 13:02:29.220 E/FrameTracker( 5246): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 13:02:37.778 E/FrameTracker( 5246): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 13:02:39.164 E/ImeBackDispatcher( 5246): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 173397613
```

### 53 save a rate
```
12-05 13:02:49.648 E/FrameTracker( 5246): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 13:02:58.342 E/australianrates(12728): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 13:06:31.489 E/FrameTracker(12728): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 332, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4888, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

