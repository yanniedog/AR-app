# App explorer: 1.0.505 (561)

**Real-use session FAIL vs 1.0.505: 3 broken, 7 friction, 2 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 4.9 s after "scroll rates back"
- Friction: No reaction for at least 4.9 s after "start search from rates"
- Friction: No reaction for at least 5.7 s after "start filter rollback"
- Friction: No reaction for at least 4.9 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open unsaved rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Slower: Dropped frames 72% to 93% on "clear query and restore results"
- Slower: "leave savings profile" content 0.0 s to 10.1 s

**Initial Rates readiness:** 35.2 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 74 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 5
Baseline 1.0.505

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3131 | -1277 | 425/907 | 65 | 474 | 1 errors; start 2884ms |
| 2 | scroll rates 1 | 790 | -1 | 31/62 | 61 | 470 | boot js-start 68193, layout-mounted 68556, cache-read 68992, hydrated 69344, splash-hide 69344, manifest 69849, resolved 70834, core-fetched 76590, core-saved 78379, pricing-wait-suitability 78685, search-index-idle 78685, details-start 78880, details-fetched 86395, rows-prepared 91704, detail-filters-idle 91704, leading-requested 91704, last-pricing 91704, suitability-built 92007, post-refresh-wait 92926, leading-scoped 94853, leading-page 94853, pricing-ready 102791, last-rows 102791, rates-ready 103401, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 177, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 9974, filter-runs 2, filter-rows 36482, filter-yields 10, filter-ms 273, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 53 |
| 3 | scroll rates 2 | 5378 | +4639 | 24/62 | 48 | 674 |  |
| 4 | scroll rates back | 688 | -61 |  |  | 527 |  |
| 5 | open product | 69 | +37 | 9/28 | 113 | 545 |  |
| 6 | scroll product | 780 | +31 | 41/102 | 61 | 639 |  |
| 7 | expand visible fees | 4398 | +27 | 4/18 | 30 | 631 |  |
| 8 | expand product facts | 25 | -8 | 58/223 | 53 | 634 |  |
| 9 | scroll product fees | 748 | +3 | 17/69 | 53 | 658 |  |
| 10 | scroll product eligibility | 735 | -22 | 17/44 | 65 | 634 |  |
| 11 | expand eligibility | 10 | 0 | 165/370 | 61 | 626 |  |
| 12 | expand constraints | 31 | +6 | 5/17 | 34 | 621 |  |
| 13 | scroll product sources | 766 | +22 | 21/41 | 69 | 624 |  |
| 14 | back to rates | 36 | +7 | 10/27 | 53 | 619 |  |
| 15 | open lenders | 25 | -4 | 17/26 | 150 | 624 |  |
| 16 | scroll lenders | 788 | -33 | 23/27 | 109 | 623 |  |
| 17 | back from lenders | 28 | +1 | 8/11 | 93 | 624 |  |
| 18 | switch to savings and see a priced account | 26 | -7 | 23/48 | 57 | 641 |  |
| 19 | switch to term deposits and see a priced offer | 27 | -8 | 29/72 | 61 | 648 |  |
| 20 | switch to home loans | 25 | -8 | 9/34 | 46 | 666 |  |
| 21 | open filters | 27 | -1 | 20/28 | 117 | 661 |  |
| 22 | close filters | 24 | -6 | 7/10 | 85 | 659 |  |
| 23 | open market | 26 | -8 | 9/34 | 44 | 670 |  |
| 24 | open bank response | 29 | 0 | 18/45 | 65 | 675 |  |
| 25 | back from bank response | 28 | -10 | 8/28 | 53 | 670 |  |
| 26 | open rba | 2356 | +13 | 52/122 | 48 | 690 |  |
| 27 | scroll rba | 738 | -7 | 18/68 | 48 | 682 |  |
| 28 | back from rba | 31 | -5 | 6/23 | 34 | 682 |  |
| 29 | scroll market | 700 | -4 | 16/69 | 53 | 682 |  |
| 30 | open saved | 25 | -5 | 8/21 | 48 | 687 |  |
| 31 | return to rates | 36 | +5 | 15/50 | 48 | 693 |  |
| 32 | verify Income Plus rate history | 8492 | +8443 | 14/39 | 40 | 713 |  |
| 33 | start category switch | 35 | -4 | 12/29 | 57 | 732 |  |
| 34 | open term deposits | 30 | -7 | 10/32 | 44 | 751 |  |
| 35 | verify term deposit rates | 711 | -13 | 24/60 | 61 | 756 |  |
| 36 | inspect term deposit quote | 25 | -5 | 11/34 | 44 | 765 |  |
| 37 | return from term deposit quote | 28 | -4 | 11/28 | 61 | 769 |  |
| 38 | restore home loans | 28 | -9 | 9/33 | 44 | 802 |  |
| 39 | start search from rates | 38 | -4 | 2/2 | 18 | 744 |  |
| 40 | open savings search | 25 | -5 | 11/32 | 34 | 740 |  |
| 41 | inspect savings quote | 31 | +3 | 11/32 | 61 | 736 |  |
| 42 | return from savings quote | 29 | -1 | 7/28 | 48 | 734 |  |
| 43 | search Macquarie | 1928 | +356 | 77/92 | 101 | 765 |  |
| 44 | verify Macquarie result | 11 | -1 | 12/14 | 16 | 745 |  |
| 45 | clear query and restore results | 28 | -3 | 28/30 | 93 | 757 |  |
| 46 | return from savings search | 26 | -7 | 25/41 | 65 | 769 |  |
| 47 | start filter rollback | 54 | +18 | 15/19 | 16 | 762 |  |
| 48 | open mortgage filter draft | 31 | +1 | 26/34 | 93 | 764 |  |
| 49 | select fixed in draft | 25 | -1 | 11/15 | 89 | 762 |  |
| 50 | discard unsaved filter draft | 28 | 0 | 9/14 | 61 | 763 |  |
| 51 | verify fixed was not applied | 45 | +15 | 24/31 | 133 | 767 |  |
| 52 | close verified filter draft | 25 | -3 | 11/16 | 77 | 766 | 1 errors |
| 53 | start save from rates | 56 | +10 | 16/18 | 16 | 780 |  |
| 54 | open unsaved rate | 83 | +53 | 4/4 | 40 | 763 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 29 | -1 | 1/2 | 16 | 784 | 1 errors |
| 56 | enter selection mode | 33 | +5 | 7/15 | 48 | 777 |  |
| 57 | select first comparison rate | 28 | -3 | 6/16 | 48 | 773 |  |
| 58 | select second comparison rate | 27 | 0 | 5/16 | 32 | 776 |  |
| 59 | open two-rate comparison | 27 | 0 | 16/41 | 73 | 788 |  |
| 60 | return from two-rate comparison | 25 | -1 | 16/37 | 65 | 789 |  |
| 61 | open savings profile | 34 | 0 | 9/29 | 48 | 795 |  |
| 62 | open savings features | 22 | -3 | 21/25 | 109 | 787 |  |
| 63 | require Card access | 24 | -6 | 11/16 | 81 | 805 |  |
| 64 | require PayID | 27 | -5 | 9/15 | 57 | 833 |  |
| 65 | require Unlimited transactions | 28 | +2 | 10/15 | 61 | 782 |  |
| 66 | require Bill payment | 4251 | -21 | 9/15 | 69 | 777 |  |
| 67 | save four savings features | 27 | -2 | 12/18 | 85 | 773 |  |
| 68 | open savings rate kinds | 30 | +2 | 22/29 | 150 | 784 |  |
| 69 | choose ongoing savings | 28 | +4 | 19/26 | 73 | 796 |  |
| 70 | reconcile saved savings matches | 40 | +6 | 19/45 | 53 | 778 |  |
| 71 | narrow saved accounts to an empty search | 3518 | +1262 | 77/94 | 97 | 799 | UI assertion failed: missing ["No matching products"], still visible [] |
| 72 | restore audit profile | 33 | -7 | 32/60 | 44 | 793 | 2 errors |
| 73 | clear audit requirements | 25 | +3 | 22/75 | 48 | 809 |  |
| 74 | leave savings profile | 12404 | +12370 | 49/120 | 57 | 827 |  |

## Errors

### 1 open app
```
12-06 09:12:10.392 E/australianrates( 5943): Not starting debugger since process cannot load the jdwp agent.
```

### 52 close verified filter draft
```
12-06 09:20:47.133 E/FrameTracker( 5943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 09:20:58.751 E/FrameTracker( 5943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 09:21:09.722 E/FrameTracker( 5943): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 09:23:29.101 E/FrameTracker( 5943): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-06 09:23:32.500 E/FrameTracker( 5943): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 47
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 337
CDR values within rate type and published term: value present 4742, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

