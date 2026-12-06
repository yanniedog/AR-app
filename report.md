# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 3 broken, 10 friction, 7 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 6.2 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.8 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 72% to 88% on "scroll rates 1"
- Slower: "scroll rates back" reaction from 2.9 s to at least 6.2 s
- Slower: Dropped frames 38% to 61% on "scroll product fees"
- Slower: Dropped frames 52% to 70% on "open market"
- Slower: Dropped frames 67% to 88% on "open rba"
- Slower: Dropped frames 43% to 59% on "scroll market"
- Slower: "reconcile saved savings matches" content 4.4 s to 7.4 s

**Initial Rates readiness:** 79.3 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 52288 | +29 | 1168/1718 | 85 | 478 | 1 UI dump failures; 1 errors; start 4001ms |
| 2 | scroll rates 1 | 6177 | +5305 | 22/25 | 73 | 681 | boot js-start 72587, layout-mounted 72952, cache-read 73155, hydrated 73480, splash-hide 73480, manifest 75343, resolved 76065, core-fetched 83981, core-saved 85055, pricing-wait-suitability 85630, search-index-idle 85630, details-start 86695, details-fetched 100094, rows-prepared 110739, detail-filters-idle 110739, leading-requested 110739, last-pricing 110739, suitability-built 111335, post-refresh-wait 114022, leading-scoped 132898, leading-page 132898, refresh-done 147966, pricing-ready 151186, last-rows 151186, rates-ready 151875, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 258, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 37648, filter-runs 2, filter-rows 36482, filter-yields 14, filter-ms 293, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 83 |
| 3 | scroll rates 2 | 825 | +27 | 32/46 | 81 | 785 |  |
| 4 | scroll rates back | 737 | +47 |  |  | 581 |  |
| 5 | open product | 40 | -2 | 13/25 | 57 | 567 |  |
| 6 | scroll product | 733 | -58 | 12/29 | 65 | 549 |  |
| 7 | expand visible fees | 14 | -2264 |  |  | 551 |  |
| 8 | expand product facts | 3707 | +3668 | 55/104 | 65 | 648 |  |
| 9 | scroll product fees | 895 | +30 | 31/51 | 73 | 701 |  |
| 10 | scroll product eligibility | 779 | -18 | 31/58 | 69 | 684 |  |
| 11 | expand eligibility | 41 | +2 | 21/46 | 61 | 675 |  |
| 12 | expand constraints | 35 | 0 | 10/16 | 61 | 660 |  |
| 13 | scroll product sources | 781 | -2597 | 17/30 | 81 | 667 |  |
| 14 | back to rates | 39 | -12 | 14/24 | 69 | 659 |  |
| 15 | open lenders | 35 | -1 | 19/22 | 250 | 666 |  |
| 16 | scroll lenders | 757 | -77 | 21/23 | 125 | 662 |  |
| 17 | back from lenders | 51 | +15 | 7/9 | 150 | 665 |  |
| 18 | switch to savings and see a priced account | 44 | +3 | 61/95 | 81 | 680 |  |
| 19 | switch to term deposits and see a priced offer | 40 | +4 | 51/77 | 73 | 687 |  |
| 20 | switch to home loans | 43 | +3 | 15/29 | 69 | 708 |  |
| 21 | open filters | 36 | -1 | 21/26 | 117 | 701 |  |
| 22 | close filters | 43 | +8 | 9/10 | 101 | 699 |  |
| 23 | open market | 41 | +4 | 21/30 | 89 | 710 |  |
| 24 | open bank response | 34 | -14 | 21/37 | 77 | 715 |  |
| 25 | back from bank response | 46 | +7 | 14/25 | 65 | 710 |  |
| 26 | open rba | 2689 | +108 | 84/96 | 65 | 729 |  |
| 27 | scroll rba | 768 | +17 | 32/57 | 77 | 721 |  |
| 28 | back from rba | 43 | +7 | 10/20 | 57 | 721 |  |
| 29 | scroll market | 743 | -26 | 33/56 | 77 | 720 |  |
| 30 | open saved | 34 | -8 | 11/23 | 81 | 723 |  |
| 31 | return to rates | 41 | +5 | 18/34 | 77 | 726 |  |
| 32 | verify Income Plus rate history | 65 | +27 | 14/24 | 65 | 734 |  |
| 33 | start category switch | 53 | +10 | 16/24 | 65 | 735 |  |
| 34 | open term deposits | 40 | -10 | 14/27 | 65 | 755 |  |
| 35 | verify term deposit rates | 764 | +36 | 31/53 | 77 | 751 |  |
| 36 | inspect term deposit quote | 39 | -1 | 15/28 | 85 | 753 |  |
| 37 | return from term deposit quote | 38 | -2 | 14/23 | 69 | 751 |  |
| 38 | restore home loans | 53 | +7 | 14/28 | 65 | 768 |  |
| 39 | start search from rates | 53 | -15 |  |  | 764 |  |
| 40 | open savings search | 45 | +2 | 16/30 | 61 | 784 |  |
| 41 | inspect savings quote | 38 | -13 | 13/28 | 77 | 778 |  |
| 42 | return from savings quote | 37 | -5 | 14/24 | 65 | 775 |  |
| 43 | search Macquarie | 2409 | +688 | 78/87 | 150 | 807 | 1 errors |
| 44 | verify Macquarie result | 14 | -1 | 14/15 | 16 | 788 |  |
| 45 | clear query and restore results | 48 | +3 | 47/59 | 150 | 806 |  |
| 46 | return from savings search | 34 | -6 | 31/38 | 93 | 824 |  |
| 47 | start filter rollback | 63 | +15 | 10/16 | 32 | 809 |  |
| 48 | open mortgage filter draft | 42 | -6 | 23/27 | 300 | 814 |  |
| 49 | select fixed in draft | 38 | -4 | 9/13 | 125 | 810 |  |
| 50 | discard unsaved filter draft | 38 | +3 | 11/12 | 121 | 811 |  |
| 51 | verify fixed was not applied | 50 | +11 | 23/29 | 150 | 816 | 1 errors |
| 52 | close verified filter draft | 36 | -2 | 12/14 | 97 | 815 |  |
| 53 | start save from rates | 44 | 0 | 15/16 | 20 | 812 |  |
| 54 | open unsaved rate | 52 | +13 | 2/4 | 40 | 814 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 84 | +42 |  |  | 817 | 1 errors |
| 56 | enter selection mode | 31 | -9 | 7/14 | 65 | 831 |  |
| 57 | select first comparison rate | 38 | -6 | 10/16 | 53 | 824 |  |
| 58 | select second comparison rate | 34 | -5 | 11/14 | 57 | 827 |  |
| 59 | open two-rate comparison | 50 | +14 | 17/30 | 105 | 841 |  |
| 60 | return from two-rate comparison | 49 | +6 | 18/27 | 93 | 840 |  |
| 61 | open savings profile | 48 | +2 | 13/28 | 77 | 840 |  |
| 62 | open savings features | 38 | -2 | 24/27 | 133 | 837 |  |
| 63 | require Card access | 45 | 0 | 9/15 | 73 | 765 |  |
| 64 | require PayID | 37 | -2 |  |  | 761 |  |
| 65 | require Unlimited transactions | 37 | -8 | 22/29 | 109 | 782 |  |
| 66 | require Bill payment | 46 | -7 |  |  | 798 |  |
| 67 | save four savings features | 39 | -6 | 23/29 | 105 | 782 |  |
| 68 | open savings rate kinds | 36 | -4 |  |  | 784 |  |
| 69 | choose ongoing savings | 39 | -2 | 42/54 | 150 | 787 |  |
| 70 | reconcile saved savings matches | 4493 | +2112 | 39/67 | 77 | 795 |  |
| 71 | narrow saved accounts to an empty search | 5224 | +248 | 124/147 | 150 | 794 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 104 | +6 | 40/55 | 57 | 794 | 1 errors |
| 73 | clear audit requirements | 36 | -13 | 33/60 | 77 | 812 |  |
| 74 | leave savings profile | 68 | +13 |  |  | 816 |  |

## Errors

### 1 open app
```
12-06 07:31:11.578 E/australianrates( 4727): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-06 07:39:15.814 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 07:40:20.955 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 07:40:34.137 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 07:40:45.124 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 07:43:21.611 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 07:43:27.010 E/FrameTracker( 4727): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 135 | 11 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 339
CDR values within rate type and published term: value present 4753, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

