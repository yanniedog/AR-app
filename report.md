# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 3 broken, 9 friction, 11 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 43% to 62% on "scroll product eligibility"
- Slower: Dropped frames 51% to 69% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 45% to 61% on "open bank response"
- Slower: Dropped frames 44% to 60% on "back from bank response"
- Slower: Dropped frames 62% to 79% on "open rba"
- Slower: Dropped frames 33% to 57% on "back from rba"
- Slower: Dropped frames 40% to 56% on "scroll market"
- Slower: Dropped frames 42% to 61% on "return to rates"
- Slower: Dropped frames 43% to 61% on "open savings search"
- Slower: Dropped frames 45% to 62% on "inspect savings quote"
- Slower: Dropped frames 52% to 70% on "return from two-rate comparison"

**Initial Rates readiness:** 75.8 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 74 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.502

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53405 | -2707 | 1142/1664 | 81 | 480 | 1 UI dump failures; 1 errors; start 4180ms |
| 2 | scroll rates 1 | 3577 | +2782 | 32/43 | 150 | 584 | boot js-start 81756, layout-mounted 82351, cache-read 82516, hydrated 82645, splash-hide 82771, manifest 84251, resolved 84694, core-fetched 93144, core-saved 94988, pricing-wait-suitability 96222, search-index-idle 96222, details-start 98134, details-fetched 115416, rows-prepared 130094, detail-filters-idle 130094, leading-requested 130094, last-pricing 130094, suitability-built 130592, post-refresh-wait 133317, leading-scoped 140994, leading-page 140994, pricing-ready 157027, last-rows 157027, refresh-done 157238, rates-ready 157581, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 219, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 24619, filter-runs 2, filter-rows 36482, filter-yields 11, filter-ms 196, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 75 |
| 3 | scroll rates 2 | 782 | -28 | 34/56 | 65 | 644 |  |
| 4 | scroll rates back | 689 | +4 |  |  | 553 |  |
| 5 | open product | 44 | -12 | 12/25 | 69 | 557 |  |
| 6 | scroll product | 747 | +37 | 13/24 | 65 | 550 |  |
| 7 | expand visible fees | 15 | +2 |  |  | 554 |  |
| 8 | expand product facts | 37 | -106 | 77/128 | 81 | 647 |  |
| 9 | scroll product fees | 767 | -69 | 33/57 | 73 | 640 |  |
| 10 | scroll product eligibility | 775 | +27 | 29/47 | 81 | 652 |  |
| 11 | expand eligibility | 13 | -24 | 212/307 | 81 | 638 |  |
| 12 | expand constraints | 39 | -4463 | 9/15 | 65 | 631 |  |
| 13 | scroll product sources | 752 | -57 | 20/36 | 81 | 633 |  |
| 14 | back to rates | 50 | +9 | 13/24 | 69 | 629 |  |
| 15 | open lenders | 41 | +1 | 20/23 | 250 | 634 |  |
| 16 | scroll lenders | 824 | -8 | 23/24 | 129 | 631 |  |
| 17 | back from lenders | 45 | +10 | 5/7 | 150 | 634 |  |
| 18 | switch to savings and see a priced account | 42 | -14 | 43/62 | 73 | 646 |  |
| 19 | switch to term deposits and see a priced offer | 40 | -2 | 61/89 | 85 | 657 |  |
| 20 | switch to home loans | 53 | +16 | 16/28 | 65 | 676 |  |
| 21 | open filters | 38 | -1 | 19/27 | 150 | 667 |  |
| 22 | close filters | 39 | +4 | 6/8 | 125 | 666 |  |
| 23 | open market | 39 | -1 | 17/32 | 53 | 676 |  |
| 24 | open bank response | 64 | +28 | 27/44 | 65 | 681 |  |
| 25 | back from bank response | 37 | -1 | 15/25 | 65 | 676 |  |
| 26 | open rba | 2570 | -45 | 71/90 | 65 | 693 |  |
| 27 | scroll rba | 787 | +21 | 29/57 | 65 | 687 |  |
| 28 | back from rba | 43 | 0 | 12/21 | 61 | 687 |  |
| 29 | scroll market | 713 | -89 | 30/54 | 69 | 686 |  |
| 30 | open saved | 44 | -5 | 9/17 | 73 | 690 |  |
| 31 | return to rates | 49 | +11 | 20/33 | 61 | 691 |  |
| 32 | verify Income Plus rate history | 67 | -8 | 12/23 | 73 | 700 |  |
| 33 | start category switch | 43 | -4 | 12/23 | 53 | 705 |  |
| 34 | open term deposits | 43 | +6 | 16/30 | 61 | 727 |  |
| 35 | verify term deposit rates | 770 | +46 | 30/57 | 69 | 735 |  |
| 36 | inspect term deposit quote | 42 | -1 | 15/29 | 73 | 741 |  |
| 37 | return from term deposit quote | 39 | -1 | 14/25 | 69 | 740 |  |
| 38 | restore home loans | 41 | +2 | 14/27 | 57 | 774 |  |
| 39 | start search from rates | 46 | +1 |  |  | 766 |  |
| 40 | open savings search | 42 | +1 | 17/28 | 61 | 787 |  |
| 41 | inspect savings quote | 41 | +3 | 18/29 | 85 | 790 |  |
| 42 | return from savings quote | 42 | +6 | 12/23 | 73 | 790 |  |
| 43 | search Macquarie | 1844 | +259 | 93/114 | 150 | 822 |  |
| 44 | verify Macquarie result | 15 | 0 | 14/15 | 16 | 734 |  |
| 45 | clear query and restore results | 39 | +4 | 48/57 | 133 | 747 |  |
| 46 | return from savings search | 44 | +2 | 29/41 | 89 | 755 |  |
| 47 | start filter rollback | 45 | -6 | 13/15 | 16 | 744 |  |
| 48 | open mortgage filter draft | 42 | +1 | 23/27 | 200 | 748 |  |
| 49 | select fixed in draft | 37 | +1 | 12/13 | 85 | 752 |  |
| 50 | discard unsaved filter draft | 34 | 0 | 11/13 | 97 | 754 |  |
| 51 | verify fixed was not applied | 38 | -1 | 25/28 | 150 | 758 | 1 errors |
| 52 | close verified filter draft | 45 | +11 | 14/14 | 125 | 756 |  |
| 53 | start save from rates | 47 | -1 | 14/16 | 16 | 755 |  |
| 54 | open unsaved rate | 36 | -16 | 4/4 | 48 | 753 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 54 | +9 |  |  | 756 | 1 errors |
| 56 | enter selection mode | 47 | +14 | 8/12 | 57 | 769 |  |
| 57 | select first comparison rate | 38 | +1 | 8/13 | 48 | 760 |  |
| 58 | select second comparison rate | 37 | +1 | 8/15 | 48 | 764 |  |
| 59 | open two-rate comparison | 39 | +5 | 17/31 | 150 | 773 |  |
| 60 | return from two-rate comparison | 41 | +4 | 21/30 | 97 | 770 |  |
| 61 | open savings profile | 51 | -17 | 15/27 | 85 | 770 |  |
| 62 | open savings features | 46 | +13 | 20/22 | 150 | 767 |  |
| 63 | require Card access | 42 | +11 | 12/16 | 93 | 780 |  |
| 64 | require PayID | 39 | +7 |  |  | 791 |  |
| 65 | require Unlimited transactions | 38 | 0 | 21/29 | 85 | 771 |  |
| 66 | require Bill payment | 35 | +2 |  |  | 773 |  |
| 67 | save four savings features | 42 | -6 | 23/30 | 85 | 781 |  |
| 68 | open savings rate kinds | 41 | -4361 |  |  | 790 |  |
| 69 | choose ongoing savings | 74 | +41 | 40/51 | 150 | 808 |  |
| 70 | reconcile saved savings matches | 2251 | +45 | 22/39 | 69 | 789 |  |
| 71 | narrow saved accounts to an empty search | 4901 | +371 | 99/112 | 150 | 794 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 112 | -2 | 39/56 | 65 | 786 | 1 errors |
| 73 | clear audit requirements | 39 | +6 | 36/65 | 65 | 790 |  |
| 74 | leave savings profile | 58 | +19 |  |  | 782 |  |

## Errors

### 1 open app
```
12-06 00:24:08.149 E/australianrates( 5114): Not starting debugger since process cannot load the jdwp agent.
```

### 51 verify fixed was not applied
```
12-06 00:33:42.161 E/FrameTracker( 5114): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 00:33:54.827 E/FrameTracker( 5114): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 00:34:05.954 E/FrameTracker( 5114): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 00:36:39.414 E/FrameTracker( 5114): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 00:36:44.381 E/FrameTracker( 5114): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 11 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 11
Direct bank CDR product checks: read 340, bank response unavailable 1
CDR values within rate type and published term: value present 4748, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

