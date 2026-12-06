# App explorer: 1.0.505 (561)

**Real-use session FAIL vs 1.0.503: 3 broken, 8 friction, 7 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.3 s after "start search from rates"
- Friction: No reaction for at least 4.3 s after "start filter rollback"
- Friction: No reaction for at least 4.3 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open unsaved rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.2 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "expand visible fees" content 0.0 s to 6.7 s
- Slower: "expand constraints" content 0.0 s to 2.3 s
- Slower: "scroll product sources" content 0.8 s to 3.0 s
- Slower: "select second comparison rate" content 0.0 s to 2.3 s
- Slower: "require Bill payment" content 0.0 s to 6.9 s
- Slower: "save four savings features" reaction from 2.5 s to at least 4.2 s
- Slower: "open savings rate kinds" content 0.0 s to 2.3 s

**Initial Rates readiness:** 49.4 s from JS start (at or above the 3 s target) · last blocker: rows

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
Baseline 1.0.503

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 4408 | -50634 | 663/1230 | 73 | 477 | 1 errors; start 4081ms |
| 2 | scroll rates 1 | 791 | -5274 | 34/54 | 69 | 527 | boot js-start 60904, layout-mounted 61345, cache-read 61549, hydrated 62087, splash-hide 62087, manifest 63407, resolved 64076, core-fetched 69892, core-saved 71556, pricing-wait-suitability 72098, search-index-idle 72098, details-start 73318, details-fetched 87389, rows-prepared 92881, detail-filters-idle 92881, leading-requested 92881, last-pricing 92881, suitability-built 93012, post-refresh-wait 94363, leading-scoped 100368, leading-page 100368, pricing-ready 109845, last-rows 109845, rates-ready 110265, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 166, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15616, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 159, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 45 |
| 3 | scroll rates 2 | 739 | -145 | 17/40 | 129 | 768 |  |
| 4 | scroll rates back | 749 | +57 |  |  | 643 |  |
| 5 | open product | 32 | -26 | 11/29 | 57 | 635 |  |
| 6 | scroll product | 749 | -2615 | 38/105 | 53 | 623 |  |
| 7 | expand visible fees | 4371 | +4329 | 5/17 | 42 | 638 |  |
| 8 | expand product facts | 33 | -7 | 67/214 | 61 | 639 |  |
| 9 | scroll product fees | 745 | -39 | 19/69 | 61 | 652 |  |
| 10 | scroll product eligibility | 757 | -51 | 17/47 | 65 | 631 |  |
| 11 | expand eligibility | 10 | -4 | 164/370 | 65 | 620 |  |
| 12 | expand constraints | 25 | +10 | 3/18 | 32 | 619 |  |
| 13 | scroll product sources | 744 | -19 | 16/43 | 65 | 621 |  |
| 14 | back to rates | 29 | -12 | 9/26 | 53 | 617 |  |
| 15 | open lenders | 29 | -14 | 19/24 | 150 | 626 |  |
| 16 | scroll lenders | 821 | -99 | 25/27 | 109 | 624 |  |
| 17 | back from lenders | 27 | -14 | 6/10 | 133 | 628 |  |
| 18 | switch to savings and see a priced account | 33 | -9 | 20/48 | 65 | 652 |  |
| 19 | switch to term deposits and see a priced offer | 35 | -23 | 42/77 | 65 | 670 |  |
| 20 | switch to home loans | 33 | -8 | 11/33 | 40 | 705 |  |
| 21 | open filters | 28 | -25 | 18/27 | 97 | 701 |  |
| 22 | close filters | 30 | -13 | 8/12 | 85 | 700 |  |
| 23 | open market | 34 | -8 | 16/40 | 57 | 716 |  |
| 24 | open bank response | 29 | -17 | 16/35 | 53 | 722 |  |
| 25 | back from bank response | 38 | -11 | 9/27 | 53 | 719 |  |
| 26 | open rba | 2343 | -74 | 43/91 | 48 | 743 |  |
| 27 | scroll rba | 745 | -48 | 18/68 | 53 | 735 |  |
| 28 | back from rba | 36 | -3 | 5/22 | 34 | 735 |  |
| 29 | scroll market | 704 | -26 | 20/65 | 53 | 734 |  |
| 30 | open saved | 30 | -11 | 14/31 | 65 | 738 |  |
| 31 | return to rates | 31 | -15 | 11/37 | 61 | 745 |  |
| 32 | verify Income Plus rate history | 49 | -2 | 10/24 | 61 | 757 |  |
| 33 | start category switch | 39 | -14 | 10/27 | 65 | 762 |  |
| 34 | open term deposits | 37 | -59 | 11/34 | 42 | 787 |  |
| 35 | verify term deposit rates | 724 | -46 | 24/61 | 61 | 790 |  |
| 36 | inspect term deposit quote | 30 | -10 | 15/32 | 65 | 758 |  |
| 37 | return from term deposit quote | 32 | -16 | 12/26 | 61 | 735 |  |
| 38 | restore home loans | 37 | -13 | 12/30 | 48 | 748 |  |
| 39 | start search from rates | 42 | -6 |  |  | 740 |  |
| 40 | open savings search | 30 | -10 | 11/33 | 42 | 753 |  |
| 41 | inspect savings quote | 28 | -13 | 12/29 | 53 | 751 |  |
| 42 | return from savings quote | 30 | -16 | 10/27 | 53 | 749 |  |
| 43 | search Macquarie | 1572 | +197 | 52/69 | 133 | 771 |  |
| 44 | verify Macquarie result | 12 | -3 | 15/15 | 17 | 754 | 1 errors |
| 45 | clear query and restore results | 31 | -10 | 31/43 | 117 | 767 |  |
| 46 | return from savings search | 33 | -6 | 29/41 | 77 | 780 |  |
| 47 | start filter rollback | 36 | -15 | 13/15 | 17 | 768 |  |
| 48 | open mortgage filter draft | 30 | -17 | 28/32 | 133 | 773 |  |
| 49 | select fixed in draft | 26 | -9 | 10/14 | 97 | 771 |  |
| 50 | discard unsaved filter draft | 28 | -9 | 9/14 | 57 | 772 |  |
| 51 | verify fixed was not applied | 30 | -10 | 22/29 | 89 | 776 |  |
| 52 | close verified filter draft | 28 | -11 | 9/13 | 101 | 775 | 1 errors |
| 53 | start save from rates | 46 | -6 | 12/15 | 16 | 773 |  |
| 54 | open unsaved rate | 30 | -7 | 1/3 | 16 | 772 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 30 | -31 |  |  | 775 | 1 errors |
| 56 | enter selection mode | 28 | -9 | 6/17 | 40 | 782 |  |
| 57 | select first comparison rate | 31 | -6 | 7/17 | 40 | 782 |  |
| 58 | select second comparison rate | 27 | +13 | 6/16 | 46 | 784 |  |
| 59 | open two-rate comparison | 27 |  | 18/38 | 81 | 799 |  |
| 60 | return from two-rate comparison | 26 |  | 14/37 | 65 | 797 |  |
| 61 | open savings profile | 34 | -20 | 9/28 | 53 | 796 |  |
| 62 | open savings features | 25 | -10 | 25/30 | 150 | 793 |  |
| 63 | require Card access | 30 | -7 | 10/16 | 73 | 808 |  |
| 64 | require PayID | 32 | -5 |  |  | 810 |  |
| 65 | require Unlimited transactions | 26 | -18 | 19/31 | 57 | 792 |  |
| 66 | require Bill payment | 4272 | +4235 | 12/16 | 53 | 790 |  |
| 67 | save four savings features | 29 | -10 |  |  | 805 |  |
| 68 | open savings rate kinds | 28 | -10 | 28/43 | 129 | 780 |  |
| 69 | choose ongoing savings | 24 | -22 | 18/26 | 65 | 805 |  |
| 70 | reconcile saved savings matches | 34 | -15 | 17/44 | 57 | 799 |  |
| 71 | narrow saved accounts to an empty search | 2256 | -422 | 52/66 | 97 | 787 | UI assertion failed: missing ["No matching products"], still visible [] |
| 72 | restore audit profile | 40 | -78 | 32/56 | 36 | 785 | 1 errors |
| 73 | clear audit requirements | 22 | -20 | 22/74 | 53 | 803 |  |
| 74 | leave savings profile | 34 | -11 | 24/57 | 65 | 816 |  |

## Errors

### 1 open app
```
12-06 08:55:25.822 E/australianrates( 4944): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 09:03:09.764 E/FrameTracker( 4944): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-06 09:04:07.991 E/FrameTracker( 4944): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 09:04:19.422 E/FrameTracker( 4944): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 09:04:29.844 E/FrameTracker( 4944): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 09:06:48.176 E/FrameTracker( 4944): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 55
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 337, bank response unavailable 1
CDR values within rate type and published term: value present 4741, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

