# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 3 broken, 9 friction, 3 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.7 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "scroll rates back" content 0.8 s to 2.9 s
- Slower: "expand visible fees" content 2.4 s to 4.6 s
- Slower: "expand eligibility" content 0.0 s to 2.3 s

**Initial Rates readiness:** 60.3 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 52259 | -2527 | 981/1554 | 77 | 508 | 1 UI dump failures; 1 errors; start 3465ms |
| 2 | scroll rates 1 | 872 | -3191 | 38/53 | 89 | 653 | boot js-start 79495, layout-mounted 80051, cache-read 80277, hydrated 80528, splash-hide 80528, manifest 81831, resolved 82466, core-fetched 90316, core-saved 92176, pricing-wait-suitability 93292, search-index-idle 93292, details-start 93793, details-fetched 109674, rows-prepared 118684, detail-filters-idle 118684, leading-requested 118684, last-pricing 118684, suitability-built 118997, post-refresh-wait 121063, leading-scoped 131697, leading-page 131697, pricing-ready 139067, last-rows 139067, rates-ready 139830, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 181, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 18506, filter-runs 2, filter-rows 36482, filter-yields 12, filter-ms 219, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 135 |
| 3 | scroll rates 2 | 798 | -17 | 27/46 | 69 | 541 |  |
| 4 | scroll rates back | 690 | -63 | 4/9 | 48 | 522 |  |
| 5 | open product | 42 | -8 | 13/22 | 117 | 543 |  |
| 6 | scroll product | 791 | -86 | 49/90 | 69 | 664 |  |
| 7 | expand visible fees | 2278 | +2216 | 8/14 | 73 | 668 |  |
| 8 | expand product facts | 39 | -19 | 80/168 | 73 | 688 |  |
| 9 | scroll product fees | 865 | +18 | 24/63 | 65 | 685 |  |
| 10 | scroll product eligibility | 797 | +38 | 29/61 | 69 | 685 |  |
| 11 | expand eligibility | 39 | +22 | 8/15 | 65 | 650 |  |
| 12 | expand constraints | 35 | -14 | 9/16 | 57 | 647 |  |
| 13 | scroll product sources | 3378 | +2579 | 25/55 | 69 | 653 |  |
| 14 | back to rates | 51 | -8 | 14/23 | 77 | 651 |  |
| 15 | open lenders | 36 | -19 | 19/24 | 150 | 652 |  |
| 16 | scroll lenders | 834 | -216 | 22/24 | 113 | 650 |  |
| 17 | back from lenders | 36 | -18 | 7/9 | 117 | 654 |  |
| 18 | switch to savings and see a priced account | 41 | -41 | 35/62 | 81 | 668 |  |
| 19 | switch to term deposits and see a priced offer | 36 | -31 | 53/86 | 65 | 679 |  |
| 20 | switch to home loans | 40 | -10 | 13/30 | 65 | 697 |  |
| 21 | open filters | 37 | -14 | 24/28 | 125 | 688 |  |
| 22 | close filters | 35 | -11 | 10/10 | 150 | 686 |  |
| 23 | open market | 37 | -11 | 17/33 | 46 | 698 |  |
| 24 | open bank response | 48 | -19 | 17/37 | 48 | 704 |  |
| 25 | back from bank response | 39 | -13 | 11/25 | 57 | 699 |  |
| 26 | open rba | 2581 | -337 | 53/79 | 65 | 718 |  |
| 27 | scroll rba | 751 | -55 | 26/58 | 61 | 711 |  |
| 28 | back from rba | 36 | -20 | 8/21 | 57 | 710 |  |
| 29 | scroll market | 769 | -7 | 26/60 | 57 | 709 |  |
| 30 | open saved | 42 | -7 | 11/21 | 53 | 712 |  |
| 31 | return to rates | 36 | -26 | 17/35 | 73 | 713 |  |
| 32 | verify Income Plus rate history | 38 | -45 | 14/22 | 69 | 720 |  |
| 33 | start category switch | 43 | -15 | 14/24 | 65 | 722 |  |
| 34 | open term deposits | 50 | -23 | 15/27 | 69 | 741 |  |
| 35 | verify term deposit rates | 728 | +20 | 28/54 | 69 | 738 |  |
| 36 | inspect term deposit quote | 40 | -12 | 14/28 | 73 | 739 |  |
| 37 | return from term deposit quote | 40 | -18 | 13/26 | 81 | 738 |  |
| 38 | restore home loans | 46 | -8 | 13/24 | 65 | 754 |  |
| 39 | start search from rates | 68 | -8 |  |  | 749 |  |
| 40 | open savings search | 43 | -13 | 15/25 | 65 | 767 |  |
| 41 | inspect savings quote | 51 | +3 | 19/28 | 81 | 764 |  |
| 42 | return from savings quote | 42 | -6 | 13/23 | 57 | 762 |  |
| 43 | search Macquarie | 1721 | -1348 | 58/67 | 150 | 802 |  |
| 44 | verify Macquarie result | 15 | -4 | 11/16 | 32 | 785 | 1 errors |
| 45 | clear query and restore results | 45 | +1 | 35/46 | 150 | 807 |  |
| 46 | return from savings search | 40 | -7 | 27/40 | 81 | 835 |  |
| 47 | start filter rollback | 48 | -34 | 13/16 | 16 | 826 |  |
| 48 | open mortgage filter draft | 48 | +1 | 27/34 | 150 | 835 |  |
| 49 | select fixed in draft | 42 | -12 | 13/15 | 77 | 836 |  |
| 50 | discard unsaved filter draft | 35 | -10 | 10/14 | 105 | 838 |  |
| 51 | verify fixed was not applied | 39 | -6 | 25/29 | 150 | 846 | 1 errors |
| 52 | close verified filter draft | 38 | -9 | 9/13 | 73 | 846 |  |
| 53 | start save from rates | 44 | -45 | 11/16 | 42 | 845 |  |
| 54 | open unsaved rate | 39 | -36 | 4/4 | 69 | 844 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 42 | -18 |  |  | 848 | 1 errors |
| 56 | enter selection mode | 40 | -6 | 8/16 | 48 | 791 |  |
| 57 | select first comparison rate | 44 | -4 | 7/13 | 65 | 763 |  |
| 58 | select second comparison rate | 39 | -7 | 8/15 | 53 | 765 |  |
| 59 | open two-rate comparison | 36 | -12 | 19/34 | 89 | 777 |  |
| 60 | return from two-rate comparison | 43 | -8 | 18/30 | 89 | 774 |  |
| 61 | open savings profile | 46 | -8 | 14/25 | 65 | 773 |  |
| 62 | open savings features | 40 | -10 | 23/24 | 150 | 770 |  |
| 63 | require Card access | 45 | -1 | 13/16 | 77 | 780 |  |
| 64 | require PayID | 39 | -11 |  |  | 779 |  |
| 65 | require Unlimited transactions | 45 | -13 | 23/30 | 81 | 796 |  |
| 66 | require Bill payment | 53 | -4 | 6/6 | 57 | 809 |  |
| 67 | save four savings features | 45 | -7 | 18/24 | 81 | 790 |  |
| 68 | open savings rate kinds | 40 | -15 | 13/13 | 133 | 796 |  |
| 69 | choose ongoing savings | 41 | -4 | 28/39 | 101 | 807 |  |
| 70 | reconcile saved savings matches | 2381 | -2259 | 21/40 | 65 | 795 |  |
| 71 | narrow saved accounts to an empty search | 4976 | -653 | 91/109 | 150 | 799 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 98 | -25 | 35/54 | 61 | 789 | 1 errors |
| 73 | clear audit requirements | 49 | 0 | 31/64 | 65 | 787 |  |
| 74 | leave savings profile | 55 | -8 |  |  | 792 |  |

## Errors

### 1 open app
```
12-06 06:18:25.140 E/australianrates( 5337): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 06:25:55.866 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 06:26:58.435 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 06:27:10.522 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 06:27:21.606 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 06:29:47.547 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 06:29:52.373 E/FrameTracker( 5337): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 53
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 337, bank response unavailable 2
CDR values within rate type and published term: value present 4745, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- scroll rates 2: No visible product rows

