# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 1 broken, 10 friction, 1 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open product from saved rates" content 0.1 s to 7.9 s

**Initial Rates readiness:** 73.1 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 8
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53370 | -54172 | 1203/1802 | 81 | 514 | 1 UI dump failures; 1 errors; start 3862ms |
| 2 | scroll rates 1 | 821 | -53 | 24/30 | 69 | 485 | boot js-start 73050, layout-mounted 73878, cache-read 74169, hydrated 74573, splash-hide 74573, manifest 75841, resolved 76615, core-fetched 86726, core-saved 89736, pricing-wait-suitability 90977, search-index-idle 90977, details-start 91368, details-fetched 109546, rows-prepared 121281, detail-filters-idle 121281, leading-requested 121281, last-pricing 121281, suitability-built 121944, post-refresh-wait 124236, leading-scoped 136466, leading-page 136466, pricing-ready 145183, last-rows 145183, refresh-done 145918, rates-ready 146107, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 220, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 22195, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 565, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 112 |
| 3 | scroll rates 2 | 826 | -197 | 31/51 | 89 | 699 |  |
| 4 | scroll rates back | 702 | -62 |  |  | 573 |  |
| 5 | open product | 53 | -4898 | 16/26 | 77 | 567 |  |
| 6 | scroll product | 786 | +36 | 49/81 | 81 | 646 |  |
| 7 | expand visible fees | 50 | -3 | 9/15 | 65 | 635 |  |
| 8 | expand product facts | 49 | -9 | 86/156 | 77 | 632 |  |
| 9 | scroll product fees | 782 | -15 | 28/57 | 73 | 668 |  |
| 10 | scroll product eligibility | 741 | -27 | 27/59 | 73 | 667 |  |
| 11 | expand eligibility | 13 | -14 | 217/301 | 77 | 637 |  |
| 12 | expand constraints | 34 | -28 | 9/17 | 65 | 635 |  |
| 13 | scroll product sources | 727 | -79 | 24/38 | 69 | 637 |  |
| 14 | back to rates | 41 | -20 | 14/24 | 65 | 634 |  |
| 15 | open lenders | 36 | -23 | 20/23 | 200 | 640 |  |
| 16 | scroll lenders | 817 | -35 | 19/23 | 125 | 638 |  |
| 17 | back from lenders | 33 | -20 | 8/9 | 150 | 640 |  |
| 18 | switch to savings and see a priced account | 42 | -86 | 45/74 | 77 | 653 |  |
| 19 | switch to term deposits and see a priced offer | 35 | -50 | 63/90 | 85 | 661 |  |
| 20 | switch to home loans | 40 | -27 | 15/30 | 48 | 682 |  |
| 21 | open filters | 38 | -28 | 23/28 | 125 | 682 |  |
| 22 | close filters | 35 | -16 | 7/9 | 150 | 682 |  |
| 23 | open market | 35 | -40 | 17/31 | 69 | 688 |  |
| 24 | open rba | 2601 | -798 | 84/109 | 57 | 711 |  |
| 25 | scroll rba | 748 | -44 | 34/58 | 73 | 703 |  |
| 26 | back from rba | 43 | -18 | 9/21 | 48 | 704 |  |
| 27 | scroll market | 803 | +67 | 25/46 | 73 | 703 |  |
| 28 | open saved | 40 | -10 | 16/29 | 81 | 709 |  |
| 29 | return to rates | 37 | -24 | 14/30 | 69 | 714 |  |
| 30 | verify Income Plus rate history | 60 | -8 | 14/25 | 65 | 727 |  |
| 31 | start category switch | 40 | -24 | 13/25 | 61 | 732 |  |
| 32 | open term deposits | 37 | -58 | 17/28 | 69 | 751 |  |
| 33 | verify term deposit rates | 748 | -88 | 32/53 | 73 | 754 |  |
| 34 | inspect term deposit quote | 38 | -89 | 16/31 | 69 | 763 |  |
| 35 | return from term deposit quote | 37 | -16 | 11/24 | 73 | 763 |  |
| 36 | restore home loans | 45 | -15 | 14/28 | 65 | 789 |  |
| 37 | start search from rates | 45 | -19 |  |  | 787 |  |
| 38 | open savings search | 46 | -8 | 18/30 | 65 | 806 |  |
| 39 | inspect savings quote | 35 | -24 | 15/30 | 73 | 810 |  |
| 40 | return from savings quote | 37 | -19 | 13/23 | 81 | 812 |  |
| 41 | search Macquarie | 2445 | +154 | 77/91 | 129 | 759 | 1 errors |
| 42 | verify Macquarie result | 14 | -24 | 13/15 | 16 | 744 |  |
| 43 | clear query and restore results | 36 | -19 | 40/46 | 129 | 754 |  |
| 44 | return from savings search | 43 | -12 | 32/39 | 89 | 761 |  |
| 45 | start filter rollback | 43 | -22 | 15/16 | 19 | 755 |  |
| 46 | open mortgage filter draft | 37 | -23 | 20/24 | 150 | 761 |  |
| 47 | select fixed in draft | 36 | -28 | 10/11 | 101 | 759 |  |
| 48 | discard unsaved filter draft | 32 | -17 | 11/13 | 117 | 760 |  |
| 49 | verify fixed was not applied | 43 | -13 | 23/26 | 150 | 764 |  |
| 50 | close verified filter draft | 36 | -10 | 12/13 | 150 | 763 | 1 errors |
| 51 | start save from rates | 51 | -16 | 14/15 | 16 | 765 |  |
| 52 | open unsaved rate | 36 | -19 | 19/31 | 73 | 771 | 2 errors |
| 53 | save a rate | 34 | -46 | 6/15 | 48 | 766 | 1 errors |
| 54 | leave saved product | 41 | -16 | 14/24 | 77 | 769 |  |
| 55 | restart with a saved rate | 13706 | -8518 | 223/341 | 77 | 348 | 1 errors; start 4668ms; boot js-start 656475, layout-mounted 656639, hydrated 656861, cache-read 657934, core-ready 658579, rows-prepared 658743, search-index-idle 658743, detail-filters-idle 658743, leading-requested 658743, last-pricing 658743, splash-hide 658744, manifest 660973, resolved 661606, leading-scoped 663137, leading-page 663137, pricing-ready 663740, last-rows 663740, rates-ready 666502, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 70, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4494, filter-runs 3, filter-rows 50434, filter-yields 12, filter-cancels 1, filter-ms 486, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 27 |
| 56 | verify saved rate after restart | 35 | -25 | 18/34 | 61 | 440 |  |
| 57 | open product from saved rates | 4350 | +4291 | 16/28 | 109 | 446 |  |
| 58 | remove saved rate | 67 | +14 | 7/16 | 48 | 440 |  |
| 59 | leave removed product | 40 | -9 | 7/11 | 65 | 439 |  |
| 60 | follow browse rates recovery | 33 | -26 | 16/31 | 61 | 443 |  |
| 61 | start compare from rates | 65 | -2407 |  |  | 468 |  |
| 62 | enter selection mode | 42 | -10 | 7/13 | 57 | 479 |  |
| 63 | select first comparison rate | 33 | -22 | 9/16 | 61 | 479 |  |
| 64 | select second comparison rate | 32 | -23 | 8/15 | 61 | 484 |  |
| 65 | open two-rate comparison | 34 | -27 | 19/32 | 81 | 502 |  |
| 66 | return from two-rate comparison | 36 | -28 | 21/32 | 93 | 487 |  |
| 67 | open savings profile | 49 | -12 | 16/27 | 65 | 486 |  |
| 68 | open savings features | 31 | -41 | 18/21 | 250 | 484 |  |
| 69 | require Card access | 30 | -17 | 10/14 | 81 | 494 |  |
| 70 | require PayID | 30 | -18 |  |  | 496 |  |
| 71 | require Unlimited transactions | 36 | -39 | 23/30 | 85 | 523 |  |
| 72 | require Bill payment | 44 | -15 |  |  | 526 |  |
| 73 | save four savings features | 33 | -32 | 27/32 | 113 | 539 |  |
| 74 | open savings rate kinds | 37 | -22 |  |  | 542 |  |
| 75 | choose ongoing savings | 38 | -23 | 38/48 | 150 | 541 |  |
| 76 | reconcile saved savings matches | 2208 | -2494 | 27/47 | 61 | 548 |  |
| 77 | narrow saved accounts to an empty search | 4553 | -1076 | 83/99 | 133 | 552 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 87 | +31 | 40/56 | 48 | 552 | 1 errors |
| 79 | clear audit requirements | 35 | -21 | 31/60 | 73 | 569 |  |
| 80 | leave savings profile | 36 | -26 |  |  | 554 |  |

## Errors

### 1 open app
```
12-05 12:23:56.867 E/australianrates( 4984): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 12:32:06.334 E/FrameTracker( 4984): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 50 close verified filter draft
```
12-05 12:33:09.341 E/FrameTracker( 4984): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:33:21.414 E/FrameTracker( 4984): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:33:22.565 E/ImeBackDispatcher( 4984): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 216909831
```

### 53 save a rate
```
12-05 12:33:33.060 E/FrameTracker( 4984): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:33:41.358 E/australianrates(13038): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 12:37:11.396 E/FrameTracker(13038): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 12:37:15.888 E/FrameTracker(13038): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 12 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 331, bank response unavailable 17, register brand unresolved 2
CDR values within rate type and published term: value present 4844, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

