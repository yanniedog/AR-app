# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 5 broken, 9 friction, 28 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: Search keyboard reopened after "discard unsaved filter draft"
- Broken: Search keyboard reopened after "close verified filter draft"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.7 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.9 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.6 s after "open savings rate kinds"
- Friction: No reaction for at least 4.6 s after "leave savings profile"
- Slower: Dropped frames 61% to 79% on "open app"
- Slower: "open app" content 56.5 s to 95.5 s
- Slower: "open app" reaction from 56.5 s to 95.5 s
- Slower: Dropped frames 56% to 84% on "scroll rates 1"
- Slower: Dropped frames 54% to 80% on "scroll rates 2"
- Slower: Dropped frames 46% to 69% on "scroll product fees"
- Slower: Dropped frames 57% to 73% on "switch to savings and see a priced account"
- Slower: Dropped frames 60% to 86% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 64% to 94% on "open rba"
- Slower: Dropped frames 47% to 63% on "scroll rba"
- Slower: Dropped frames 42% to 73% on "scroll market"
- Slower: Dropped frames 50% to 70% on "verify Income Plus rate history"
- Slower: Dropped frames 50% to 82% on "start category switch"
- Slower: Dropped frames 45% to 62% on "open term deposits"
- Slower: Dropped frames 55% to 70% on "verify term deposit rates"
- Slower: Dropped frames 52% to 86% on "return from term deposit quote"
- Slower: Dropped frames 46% to 73% on "restore home loans"
- Slower: Dropped frames 47% to 64% on "open savings search"
- Slower: Dropped frames 57% to 86% on "return from savings quote"
- Slower: Dropped frames 73% to 94% on "search Macquarie"
- Slower: "search Macquarie" content 5.2 s to 8.3 s
- Slower: "clear query and restore results" content 3.0 s to 4.9 s
- Slower: Dropped frames 62% to 80% on "return from savings search"
- Slower: Dropped frames 54% to 89% on "return from two-rate comparison"
- Slower: Dropped frames 46% to 71% on "open savings profile"
- Slower: Dropped frames 50% to 80% on "reconcile saved savings matches"
- Slower: Dropped frames 55% to 71% on "restore audit profile"
- Slower: Dropped frames 46% to 63% on "clear audit requirements"

**Initial Rates readiness:** 105.5 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 54786 | +1970 | 1661/2106 | 97 | 490 | 1 UI dump failures; 1 errors; start 3781ms |
| 2 | scroll rates 1 | 4063 | +3243 | 27/32 | 101 | 686 | boot js-start 87152, layout-mounted 87444, cache-read 87658, hydrated 87998, splash-hide 87998, manifest 89834, resolved 90558, core-fetched 101113, core-saved 104096, pricing-wait-suitability 105298, search-index-idle 105298, details-start 107080, details-fetched 131163, rows-prepared 148430, detail-filters-idle 148430, leading-requested 148430, last-pricing 148430, suitability-built 149567, post-refresh-wait 153828, leading-scoped 175460, leading-page 175460, refresh-done 187466, pricing-ready 191956, last-rows 191956, rates-ready 192653, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 267, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 39794, filter-runs 2, filter-rows 36482, filter-yields 13, filter-ms 241, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 84 |
| 3 | scroll rates 2 | 815 | +39 | 16/20 | 121 | 537 |  |
| 4 | scroll rates back | 753 | +55 |  |  | 544 |  |
| 5 | open product | 50 | +5 | 17/25 | 101 | 548 |  |
| 6 | scroll product | 877 | +86 | 58/79 | 89 | 598 |  |
| 7 | expand visible fees | 62 | +22 | 8/12 | 65 | 670 |  |
| 8 | expand product facts | 58 | +13 | 100/162 | 85 | 654 |  |
| 9 | scroll product fees | 847 | +91 | 33/48 | 89 | 679 |  |
| 10 | scroll product eligibility | 759 | -5 | 16/29 | 89 | 667 |  |
| 11 | expand eligibility | 17 | -23 | 197/259 | 97 | 667 |  |
| 12 | expand constraints | 49 | +10 | 9/14 | 69 | 659 |  |
| 13 | scroll product sources | 799 | +15 | 21/30 | 101 | 662 |  |
| 14 | back to rates | 59 | +17 | 13/18 | 89 | 658 |  |
| 15 | open lenders | 55 | +18 | 19/22 | 250 | 662 |  |
| 16 | scroll lenders | 1050 | +255 | 20/21 | 150 | 660 |  |
| 17 | back from lenders | 54 | +11 | 8/8 | 250 | 663 |  |
| 18 | switch to savings and see a priced account | 82 | +15 | 75/103 | 89 | 678 |  |
| 19 | switch to term deposits and see a priced offer | 67 | +18 | 85/99 | 89 | 688 |  |
| 20 | switch to home loans | 50 | +4 | 15/26 | 65 | 702 |  |
| 21 | open filters | 51 | +6 | 21/24 | 150 | 698 |  |
| 22 | close filters | 46 | +10 | 8/9 | 200 | 696 |  |
| 23 | open market | 48 | +10 | 21/31 | 73 | 707 |  |
| 24 | open bank response | 67 | +26 | 22/35 | 81 | 711 |  |
| 25 | back from bank response | 52 | +12 | 14/22 | 65 | 706 |  |
| 26 | open rba | 2918 | +398 | 95/101 | 69 | 724 |  |
| 27 | scroll rba | 806 | +45 | 30/48 | 81 | 718 |  |
| 28 | back from rba | 56 | +15 | 13/19 | 89 | 718 |  |
| 29 | scroll market | 776 | +16 | 35/48 | 81 | 718 |  |
| 30 | open saved | 49 | +11 | 15/21 | 89 | 720 |  |
| 31 | return to rates | 62 | +16 | 17/27 | 81 | 722 |  |
| 32 | verify Income Plus rate history | 83 | +29 | 14/20 | 105 | 731 |  |
| 33 | start category switch | 58 | +14 | 18/22 | 105 | 731 |  |
| 34 | open term deposits | 73 | +31 | 16/26 | 65 | 749 |  |
| 35 | verify term deposit rates | 708 | -38 | 19/27 | 77 | 743 |  |
| 36 | inspect term deposit quote | 52 | +14 | 14/26 | 81 | 749 |  |
| 37 | return from term deposit quote | 58 | +19 | 19/22 | 101 | 746 |  |
| 38 | restore home loans | 54 | +12 | 19/26 | 65 | 771 |  |
| 39 | start search from rates | 76 | +27 |  |  | 761 |  |
| 40 | open savings search | 56 | +18 | 16/25 | 65 | 780 |  |
| 41 | inspect savings quote | 48 | +6 | 15/28 | 85 | 773 |  |
| 42 | return from savings quote | 48 | +3 | 18/21 | 77 | 771 |  |
| 43 | search Macquarie | 3069 | +1003 | 87/93 | 150 | 806 | 1 errors |
| 44 | verify Macquarie result | 19 | +4 | 12/16 | 28 | 787 |  |
| 45 | clear query and restore results | 44 | +5 | 51/63 | 150 | 804 |  |
| 46 | return from savings search | 47 | +7 | 32/40 | 105 | 818 |  |
| 47 | start filter rollback | 82 | +35 | 14/16 | 38 | 808 |  |
| 48 | open mortgage filter draft | 47 | +8 | 26/29 | 150 | 813 |  |
| 49 | select fixed in draft | 54 | +15 | 10/11 | 200 | 809 |  |
| 50 | discard unsaved filter draft | 45 | +10 | 11/13 | 121 | 812 |  |
| 51 | verify fixed was not applied | 45 | -1 | 20/24 | 450 | 816 | 1 errors |
| 52 | close verified filter draft | 47 | +12 | 12/13 | 109 | 814 |  |
| 53 | start save from rates | 89 | +45 | 12/16 | 17 | 813 |  |
| 54 | open unsaved rate | 75 | +39 | 4/4 | 250 | 811 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 60 | +17 |  |  | 814 | 1 errors |
| 56 | enter selection mode | 46 | +8 | 8/11 | 69 | 829 |  |
| 57 | select first comparison rate | 48 | +12 | 12/14 | 65 | 822 |  |
| 58 | select second comparison rate | 46 | +6 | 10/15 | 73 | 830 |  |
| 59 | open two-rate comparison | 48 | +11 | 23/30 | 133 | 847 |  |
| 60 | return from two-rate comparison | 51 | +18 | 24/27 | 117 | 849 |  |
| 61 | open savings profile | 54 | +13 | 17/24 | 85 | 851 |  |
| 62 | open savings features | 50 | +13 | 21/24 | 200 | 848 |  |
| 63 | require Card access | 46 | +10 | 13/14 | 85 | 768 |  |
| 64 | require PayID | 50 | +7 |  |  | 767 |  |
| 65 | require Unlimited transactions | 58 | +22 | 22/27 | 97 | 784 |  |
| 66 | require Bill payment | 57 | +21 |  |  | 801 |  |
| 67 | save four savings features | 52 | +13 | 22/27 | 150 | 795 |  |
| 68 | open savings rate kinds | 55 | -4354 |  |  | 792 |  |
| 69 | choose ongoing savings | 45 | +12 | 37/44 | 150 | 809 |  |
| 70 | reconcile saved savings matches | 4640 | +2373 | 41/51 | 93 | 803 |  |
| 71 | narrow saved accounts to an empty search | 5629 | +1444 | 112/124 | 150 | 793 | UI assertion failed: missing ["No matching products"], still visible [] |
| 72 | restore audit profile | 123 | +12 | 37/52 | 61 | 795 | 1 errors |
| 73 | clear audit requirements | 49 | +16 | 35/56 | 81 | 807 |  |
| 74 | leave savings profile | 63 | +10 |  |  | 808 |  |

## Errors

### 1 open app
```
12-06 05:10:55.434 E/australianrates( 4898): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-06 05:20:15.422 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 05:21:23.236 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 05:21:36.519 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 05:21:47.979 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 05:24:36.291 E/FrameTracker( 4898): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 135 | 13 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 7 / 81 | 7 / 621 |

Visible tier observations: matched 69
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 339, bank response unavailable 1
CDR values within rate type and published term: value present 4621, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

