# App explorer: 1.0.504 (560)

**Real-use session FAIL vs 1.0.503: 3 broken, 10 friction, 5 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 6.1 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.4 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: Dropped frames 55% to 77% on "scroll rates 1"
- Slower: "expand visible fees" content 0.0 s to 4.6 s
- Slower: "expand constraints" content 0.0 s to 2.4 s
- Slower: "scroll product sources" content 0.8 s to 3.1 s
- Slower: "select second comparison rate" content 0.0 s to 2.6 s

**Initial Rates readiness:** 59.3 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 74 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 8
Baseline 1.0.503

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3669 | -51373 | 840/1354 | 73 | 459 | 1 errors; start 3534ms |
| 2 | scroll rates 1 | 3341 | -2724 | 24/31 | 65 | 480 | boot js-start 71133, layout-mounted 71611, cache-read 71793, hydrated 72092, splash-hide 72092, manifest 73334, resolved 73874, core-fetched 80219, core-saved 81444, pricing-wait-suitability 82363, search-index-idle 82363, details-start 83896, details-fetched 98101, rows-prepared 105192, detail-filters-idle 105192, leading-requested 105192, last-pricing 105192, suitability-built 105951, post-refresh-wait 107595, leading-scoped 115645, leading-page 115645, pricing-ready 129554, last-rows 129554, refresh-done 130106, rates-ready 130419, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 216, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 22097, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 600, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 41 |
| 3 | scroll rates 2 | 839 | -45 | 30/45 | 109 | 552 |  |
| 4 | scroll rates back | 702 | +10 |  |  | 539 |  |
| 5 | open product | 56 | -2 | 16/26 | 77 | 562 |  |
| 6 | scroll product | 738 | -2626 | 47/85 | 65 | 638 |  |
| 7 | expand visible fees | 2292 | +2250 | 8/16 | 73 | 631 |  |
| 8 | expand product facts | 46 | +6 | 82/201 | 69 | 636 |  |
| 9 | scroll product fees | 707 | -77 | 29/59 | 69 | 667 |  |
| 10 | scroll product eligibility | 806 | -2 | 22/41 | 61 | 639 |  |
| 11 | expand eligibility | 15 | +1 | 200/326 | 73 | 628 |  |
| 12 | expand constraints | 37 | +22 | 9/16 | 57 | 632 |  |
| 13 | scroll product sources | 764 | +1 | 21/35 | 65 | 635 |  |
| 14 | back to rates | 51 | +10 | 11/23 | 69 | 631 |  |
| 15 | open lenders | 39 | -4 | 18/23 | 150 | 635 |  |
| 16 | scroll lenders | 811 | -109 | 22/25 | 113 | 633 |  |
| 17 | back from lenders | 39 | -2 | 6/9 | 117 | 636 |  |
| 18 | switch to savings and see a priced account | 44 | +2 | 46/74 | 73 | 651 |  |
| 19 | switch to term deposits and see a priced offer | 43 | -15 | 40/73 | 77 | 661 |  |
| 20 | switch to home loans | 43 | +2 | 12/29 | 61 | 697 |  |
| 21 | open filters | 39 | -14 | 21/25 | 150 | 694 |  |
| 22 | close filters | 40 | -3 | 7/9 | 121 | 693 |  |
| 23 | open market | 42 | 0 | 13/32 | 65 | 708 |  |
| 24 | open bank response | 45 | -1 | 22/37 | 57 | 714 |  |
| 25 | back from bank response | 48 | -1 | 13/25 | 65 | 710 |  |
| 26 | open rba | 2746 | +329 | 91/126 | 53 | 734 |  |
| 27 | scroll rba | 726 | -67 | 28/57 | 61 | 728 |  |
| 28 | back from rba | 47 | +8 | 8/20 | 57 | 728 |  |
| 29 | scroll market | 764 | +34 | 27/57 | 53 | 727 |  |
| 30 | open saved | 49 | +8 | 18/32 | 69 | 733 |  |
| 31 | return to rates | 55 | +9 | 16/31 | 57 | 736 |  |
| 32 | verify Income Plus rate history | 4857 | +4806 | 20/35 | 65 | 769 |  |
| 33 | start category switch | 55 | +2 | 18/27 | 61 | 768 |  |
| 34 | open term deposits | 76 | -20 | 16/29 | 61 | 792 |  |
| 35 | verify term deposit rates | 771 | +1 | 33/59 | 65 | 793 |  |
| 36 | inspect term deposit quote | 46 | +6 | 17/28 | 73 | 804 |  |
| 37 | return from term deposit quote | 44 | -4 | 12/25 | 57 | 806 |  |
| 38 | restore home loans | 43 | -7 | 14/29 | 61 | 814 |  |
| 39 | start search from rates | 49 | +1 | 2/2 | 16 | 777 |  |
| 40 | open savings search | 54 | +14 | 13/30 | 65 | 769 |  |
| 41 | inspect savings quote | 38 | -3 | 17/30 | 73 | 765 |  |
| 42 | return from savings quote | 41 | -5 | 14/23 | 65 | 764 |  |
| 43 | search Macquarie | 1711 | +336 | 58/66 | 150 | 788 |  |
| 44 | verify Macquarie result | 14 | -1 | 12/15 | 16 | 770 | 1 errors |
| 45 | clear query and restore results | 37 | -4 | 33/38 | 125 | 783 |  |
| 46 | return from savings search | 37 | -2 | 28/41 | 65 | 790 |  |
| 47 | start filter rollback | 51 | 0 | 17/21 | 36 | 811 |  |
| 48 | open mortgage filter draft | 49 | +2 | 27/29 | 200 | 788 |  |
| 49 | select fixed in draft | 39 | +4 | 11/12 | 93 | 786 |  |
| 50 | discard unsaved filter draft | 36 | -1 | 11/14 | 113 | 787 |  |
| 51 | verify fixed was not applied | 37 | -3 | 26/30 | 150 | 795 | 1 errors |
| 52 | close verified filter draft | 38 | -1 | 13/14 | 133 | 793 | 1 errors |
| 53 | start save from rates | 44 | -8 | 17/19 | 16 | 817 | 1 errors |
| 54 | open unsaved rate | 36 | -1 | 3/4 | 40 | 791 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 55 | start compare from rates | 53 | -8 | 2/2 | 16 | 793 | 1 errors |
| 56 | enter selection mode | 47 | +10 | 8/14 | 53 | 802 |  |
| 57 | select first comparison rate | 37 | 0 | 7/14 | 42 | 796 |  |
| 58 | select second comparison rate | 38 | +24 | 8/18 | 57 | 799 |  |
| 59 | open two-rate comparison | 43 |  | 21/36 | 81 | 810 |  |
| 60 | return from two-rate comparison | 43 |  | 19/32 | 73 | 809 |  |
| 61 | open savings profile | 45 | -9 | 15/27 | 65 | 837 |  |
| 62 | open savings features | 32 | -3 | 23/25 | 150 | 806 |  |
| 63 | require Card access | 47 | +10 | 13/16 | 73 | 843 |  |
| 64 | require PayID | 37 | 0 |  |  | 843 |  |
| 65 | require Unlimited transactions | 83 | +39 | 21/27 | 105 | 816 |  |
| 66 | require Bill payment | 50 | +13 | 12/16 | 73 | 796 |  |
| 67 | save four savings features | 40 | +1 | 13/16 | 89 | 807 |  |
| 68 | open savings rate kinds | 35 | -3 | 15/16 | 129 | 798 |  |
| 69 | choose ongoing savings | 41 | -5 | 30/35 | 89 | 812 |  |
| 70 | reconcile saved savings matches | 2252 | +2203 | 25/37 | 73 | 807 |  |
| 71 | narrow saved accounts to an empty search | 4654 | +1976 | 92/114 | 129 | 818 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 103 | -15 | 45/57 | 48 | 816 | 1 errors |
| 73 | clear audit requirements | 41 | -1 | 33/69 | 61 | 792 |  |
| 74 | leave savings profile | 56 | +11 |  |  | 806 |  |

## Errors

### 1 open app
```
12-06 08:44:55.369 E/australianrates( 5010): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 08:53:22.542 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 08:54:25.834 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-06 08:54:29.493 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-06 08:54:38.390 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 08:54:50.270 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 08:57:16.983 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 08:57:21.570 E/FrameTracker( 5010): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 135 | 11 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 55
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 337, bank response unavailable 1
CDR values within rate type and published term: value present 4739, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

