# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.491: 1 broken, 9 friction, 4 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: No reaction for at least 6.0 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: "expand constraints" content 2.5 s to 6.9 s
- Slower: "open product from saved rates" content 0.0 s to 7.7 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 77.2 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 52988 | -1912 | 1179/1817 | 81 | 466 | 1 UI dump failures; 1 errors; start 3688ms |
| 2 | scroll rates 1 | 3664 | -246 | 33/52 | 73 | 637 | boot js-start 68412, layout-mounted 69238, cache-read 69510, hydrated 69886, splash-hide 69886, manifest 71051, resolved 71866, core-fetched 81781, core-saved 83733, pricing-wait-suitability 84266, search-index-idle 84266, details-start 84597, details-fetched 102055, rows-prepared 113427, detail-filters-idle 113427, leading-requested 113427, last-pricing 113427, suitability-built 114023, post-refresh-wait 119060, leading-scoped 130992, leading-page 130992, refresh-done 143639, pricing-ready 145130, last-rows 145130, rates-ready 145611, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 239, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 27180, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 180, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 46 |
| 3 | scroll rates 2 | 854 | +82 | 18/30 | 73 | 652 |  |
| 4 | scroll rates back | 740 | -23 |  |  | 553 |  |
| 5 | open product | 33 | -11 | 13/26 | 73 | 565 |  |
| 6 | scroll product | 735 | -67 | 14/28 | 57 | 555 |  |
| 7 | expand visible fees | 13 | -26 |  |  | 560 |  |
| 8 | expand product facts | 2930 | +2883 | 61/100 | 77 | 655 |  |
| 9 | scroll product fees | 697 | -94 | 14/27 | 61 | 674 |  |
| 10 | scroll product eligibility | 768 | -9 | 30/56 | 73 | 670 |  |
| 11 | expand eligibility | 40 | +23 | 40/73 | 73 | 682 |  |
| 12 | expand constraints | 4494 | +4453 | 9/14 | 81 | 649 |  |
| 13 | scroll product sources | 763 | -133 | 28/44 | 77 | 659 |  |
| 14 | back to rates | 41 | -1 | 16/24 | 73 | 642 |  |
| 15 | open lenders | 35 | -2 | 20/24 | 200 | 647 |  |
| 16 | scroll lenders | 778 | -161 | 21/24 | 125 | 643 |  |
| 17 | back from lenders | 39 | -9 | 7/8 | 150 | 647 |  |
| 18 | switch to savings and see a priced account | 48 | -3 | 34/49 | 81 | 656 |  |
| 19 | switch to term deposits and see a priced offer | 40 | -2 | 51/78 | 73 | 667 |  |
| 20 | switch to home loans | 52 | -22 | 16/31 | 53 | 683 |  |
| 21 | open filters | 39 | -6 | 19/22 | 150 | 685 |  |
| 22 | close filters | 31 | -8 | 8/10 | 150 | 685 |  |
| 23 | open market | 34 | -8 | 16/32 | 57 | 690 |  |
| 24 | open rba | 2553 | -37 | 68/81 | 61 | 710 |  |
| 25 | scroll rba | 713 | -80 | 15/27 | 69 | 704 |  |
| 26 | back from rba | 35 | -16 | 10/21 | 53 | 705 |  |
| 27 | scroll market | 804 | -21 | 25/42 | 69 | 704 |  |
| 28 | open saved | 37 | -6 | 14/21 | 65 | 709 |  |
| 29 | return to rates | 32 | -13 | 16/30 | 61 | 714 |  |
| 30 | verify Income Plus rate history | 44 | -28 | 13/25 | 65 | 728 |  |
| 31 | start category switch | 38 | -19 | 16/25 | 73 | 733 |  |
| 32 | open term deposits | 40 | -48 | 14/30 | 69 | 753 |  |
| 33 | verify term deposit rates | 801 | +41 | 33/57 | 73 | 759 |  |
| 34 | inspect term deposit quote | 39 | -2 | 15/29 | 69 | 767 |  |
| 35 | return from term deposit quote | 36 | -9 | 13/26 | 65 | 766 |  |
| 36 | restore home loans | 42 | -2 | 15/26 | 65 | 792 |  |
| 37 | start search from rates | 49 | -4 |  |  | 789 |  |
| 38 | open savings search | 54 | +2 | 14/27 | 69 | 806 |  |
| 39 | inspect savings quote | 34 | -6 | 16/29 | 65 | 811 |  |
| 40 | return from savings quote | 35 | -13 | 14/24 | 85 | 811 |  |
| 41 | search Macquarie | 2693 | -699 | 82/106 | 150 | 769 |  |
| 42 | verify Macquarie result | 14 | -3 | 12/15 | 16 | 750 |  |
| 43 | clear query and restore results | 39 | -7 | 34/39 | 150 | 763 |  |
| 44 | return from savings search | 36 | -16 | 30/41 | 89 | 768 |  |
| 45 | start filter rollback | 50 | -16 | 13/15 | 16 | 763 |  |
| 46 | open mortgage filter draft | 37 | -7 | 21/27 | 150 | 768 |  |
| 47 | select fixed in draft | 45 | +2 | 9/13 | 101 | 767 |  |
| 48 | discard unsaved filter draft | 38 | -5 | 12/13 | 61 | 768 |  |
| 49 | verify fixed was not applied | 35 | -5 | 26/30 | 150 | 773 | 1 errors |
| 50 | close verified filter draft | 35 | -3 | 10/12 | 73 | 771 |  |
| 51 | start save from rates | 40 | -7 | 9/15 | 16 | 770 |  |
| 52 | open unsaved rate | 43 | +1 | 21/31 | 69 | 777 | 2 errors |
| 53 | save a rate | 33 | -22 | 8/14 | 65 | 772 | 1 errors |
| 54 | leave saved product | 42 | -12 | 15/23 | 61 | 774 |  |
| 55 | restart with a saved rate | 18397 | -2970 | 224/337 | 81 | 334 | 1 errors; start 5856ms; boot js-start 624154, layout-mounted 624855, hydrated 625068, cache-read 626087, core-ready 626716, rows-prepared 626866, search-index-idle 626866, detail-filters-idle 626866, leading-requested 626866, last-pricing 626866, splash-hide 626866, manifest 629675, resolved 630215, leading-scoped 631879, leading-page 631879, pricing-ready 632455, last-rows 632455, rates-ready 634384, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3455, filter-runs 3, filter-rows 50434, filter-yields 16, filter-cancels 1, filter-ms 893, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 48 |
| 56 | verify saved rate after restart | 34 | -17 | 20/32 | 65 | 426 |  |
| 57 | open product from saved rates | 4434 | +4385 | 16/29 | 65 | 438 |  |
| 58 | remove saved rate | 40 | -5 | 7/14 | 53 | 431 |  |
| 59 | leave removed product | 39 | -9 | 5/9 | 65 | 431 |  |
| 60 | follow browse rates recovery | 40 | -1 | 15/27 | 81 | 442 |  |
| 61 | start compare from rates | 75 | -2256 | 2/2 | 16 | 472 |  |
| 62 | enter selection mode | 38 | -23 | 9/13 | 57 | 468 |  |
| 63 | select first comparison rate | 37 | -15 | 9/16 | 48 | 468 |  |
| 64 | select second comparison rate | 34 | -14 | 9/16 | 61 | 467 |  |
| 65 | open two-rate comparison | 36 | -12 | 21/34 | 93 | 484 |  |
| 66 | return from two-rate comparison | 39 | -7 | 18/31 | 81 | 483 |  |
| 67 | open savings profile | 52 | +2 | 16/29 | 65 | 481 |  |
| 68 | open savings features | 39 | -3 | 19/22 | 250 | 481 |  |
| 69 | require Card access | 35 | -10 | 13/16 | 93 | 511 |  |
| 70 | require PayID | 50 | +9 |  |  | 518 |  |
| 71 | require Unlimited transactions | 32 |  | 21/28 | 89 | 521 |  |
| 72 | require Bill payment | 53 |  |  |  | 527 |  |
| 73 | save four savings features | 34 |  | 27/31 | 101 | 544 |  |
| 74 | open savings rate kinds | 45 |  |  |  | 550 |  |
| 75 | choose ongoing savings | 46 |  | 44/52 | 150 | 548 |  |
| 76 | reconcile saved savings matches | 2221 |  | 33/52 | 73 | 550 |  |
| 77 | narrow saved accounts to an empty search | 5618 |  | 103/114 | 150 | 561 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 110 | +47 | 37/58 | 57 | 563 | 1 errors |
| 79 | clear audit requirements | 29 | +12 | 31/64 | 65 | 556 |  |
| 80 | leave savings profile | 38 |  |  |  | 555 |  |

## Errors

### 1 open app
```
12-05 13:02:15.130 E/australianrates( 4951): Not starting debugger since process cannot load the jdwp agent.
```

### 49 verify fixed was not applied
```
12-05 13:10:58.181 E/FrameTracker( 4951): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 13:11:10.471 E/FrameTracker( 4951): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 13:11:11.557 E/ImeBackDispatcher( 4951): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 145697596
```

### 53 save a rate
```
12-05 13:11:22.039 E/FrameTracker( 4951): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 13:11:30.728 E/australianrates(12821): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 13:15:09.305 E/FrameTracker(12821): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 13:15:14.846 E/FrameTracker(12821): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 66
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 333, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4889, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

