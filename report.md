# App explorer: 1.0.503 (559)

**Real-use session FAIL vs 1.0.503: 3 broken, 8 friction, 2 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 5.8 s after "start search from rates"
- Friction: No reaction for at least 5.9 s after "start filter rollback"
- Friction: No reaction for at least 5.1 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open unsaved rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "expand constraints" content 2.4 s to 7.0 s
- Slower: "clear audit requirements" content 0.0 s to 2.1 s

**Initial Rates readiness:** 42.8 s from JS start (at or above the 3 s target) · last blocker: rows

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
Baseline 1.0.503

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 4917 | -49298 | 565/973 | 69 | 510 | 1 errors; start 4785ms |
| 2 | scroll rates 1 | 811 | -26 | 20/32 | 65 | 540 | boot js-start 73489, layout-mounted 73960, cache-read 74297, hydrated 74828, splash-hide 74828, manifest 76465, resolved 77174, core-fetched 83811, core-saved 85246, pricing-wait-suitability 85486, search-index-idle 85487, details-start 85732, details-fetched 96609, rows-prepared 101526, detail-filters-idle 101526, leading-requested 101526, last-pricing 101526, suitability-built 101793, post-refresh-wait 103247, leading-scoped 105638, leading-page 105638, pricing-ready 115808, last-rows 115808, rates-ready 116257, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 166, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 12974, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 155, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 21 |
| 3 | scroll rates 2 | 781 | +22 | 26/60 | 65 | 564 |  |
| 4 | scroll rates back | 708 | -95 |  |  | 556 |  |
| 5 | open product | 36 | -5218 | 13/27 | 69 | 555 |  |
| 6 | scroll product | 748 | -16 | 51/92 | 69 | 589 |  |
| 7 | expand visible fees | 35 | -12 | 7/15 | 53 | 683 |  |
| 8 | expand product facts | 31 | -9 | 94/199 | 65 | 665 |  |
| 9 | scroll product fees | 738 | +11 | 25/57 | 65 | 706 |  |
| 10 | scroll product eligibility | 715 | -83 | 12/29 | 61 | 688 |  |
| 11 | expand eligibility | 38 | -7 | 8/17 | 40 | 679 |  |
| 12 | expand constraints | 4437 | +4392 | 7/17 | 42 | 669 |  |
| 13 | scroll product sources | 711 | -76 | 16/39 | 65 | 671 |  |
| 14 | back to rates | 34 | -9181 | 12/25 | 61 | 658 |  |
| 15 | open lenders | 35 | -10 | 20/24 | 150 | 662 |  |
| 16 | scroll lenders | 901 | +67 | 21/23 | 117 | 659 |  |
| 17 | back from lenders | 33 | -23 | 6/9 | 150 | 663 |  |
| 18 | switch to savings and see a priced account | 34 | -28 | 35/64 | 69 | 674 |  |
| 19 | switch to term deposits and see a priced offer | 31 | -16 | 42/81 | 65 | 685 |  |
| 20 | switch to home loans | 36 | -15 | 13/30 | 53 | 704 |  |
| 21 | open filters | 36 | -12 | 21/26 | 150 | 696 |  |
| 22 | close filters | 31 | -17 | 8/9 | 150 | 694 |  |
| 23 | open market | 31 | -28 | 16/34 | 48 | 705 |  |
| 24 | open bank response | 35 | -24 | 18/38 | 57 | 710 |  |
| 25 | back from bank response | 42 | -3 | 13/27 | 57 | 706 |  |
| 26 | open rba | 2538 | -150 | 82/132 | 48 | 723 |  |
| 27 | scroll rba | 748 | -32 | 26/62 | 61 | 717 |  |
| 28 | back from rba | 40 | -15 | 8/21 | 53 | 717 |  |
| 29 | scroll market | 781 | -16 | 24/64 | 57 | 716 |  |
| 30 | open saved | 36 | -15 | 13/26 | 133 | 721 |  |
| 31 | return to rates | 38 | -10 | 12/33 | 48 | 721 |  |
| 32 | verify Income Plus rate history | 9826 | +9755 | 16/32 | 61 | 739 |  |
| 33 | start category switch | 38 | -10 | 13/26 | 65 | 750 |  |
| 34 | open term deposits | 36 | -12 | 14/33 | 48 | 758 |  |
| 35 | verify term deposit rates | 776 | -51 | 33/60 | 73 | 755 |  |
| 36 | inspect term deposit quote | 38 | -19 | 14/30 | 69 | 759 |  |
| 37 | return from term deposit quote | 32 | -27 | 11/26 | 69 | 761 |  |
| 38 | restore home loans | 36 | -12 | 10/28 | 48 | 782 |  |
| 39 | start search from rates | 47 | -11 | 2/2 | 16 | 781 |  |
| 40 | open savings search | 35 | -12 | 14/31 | 44 | 790 |  |
| 41 | inspect savings quote | 39 | -4 | 16/31 | 61 | 787 |  |
| 42 | return from savings quote | 32 | -11 | 13/27 | 77 | 786 |  |
| 43 | search Macquarie | 2640 | +272 | 82/95 | 150 | 825 |  |
| 44 | verify Macquarie result | 13 | -4 | 10/15 | 16 | 803 | 1 errors |
| 45 | clear query and restore results | 34 | -10 | 32/40 | 113 | 815 |  |
| 46 | return from savings search | 33 | -15 | 29/41 | 77 | 827 |  |
| 47 | start filter rollback | 41 | -24 | 13/20 | 16 | 833 |  |
| 48 | open mortgage filter draft | 31 | -10 | 28/35 | 150 | 826 |  |
| 49 | select fixed in draft | 30 | -17 | 11/14 | 93 | 824 |  |
| 50 | discard unsaved filter draft | 28 | -11 | 11/13 | 93 | 825 |  |
| 51 | verify fixed was not applied | 31 | -17 | 24/31 | 150 | 830 |  |
| 52 | close verified filter draft | 31 | -10 | 12/14 | 125 | 829 | 1 errors |
| 53 | start save from rates | 44 | -24 | 16/18 | 16 | 842 |  |
| 54 | open unsaved rate | 33 | -6 | 2/4 | 101 | 826 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 40 | -15 | 2/2 | 17 | 833 | 1 errors |
| 56 | enter selection mode | 51 | +12 | 5/14 | 42 | 841 |  |
| 57 | select first comparison rate | 43 | -15 | 10/17 | 61 | 839 |  |
| 58 | select second comparison rate | 39 | -10 | 9/18 | 48 | 843 |  |
| 59 | open two-rate comparison | 37 | -9 | 22/37 | 105 | 857 |  |
| 60 | return from two-rate comparison | 41 | +2 | 17/35 | 73 | 856 |  |
| 61 | open savings profile | 40 | -15 | 11/25 | 61 | 869 |  |
| 62 | open savings features | 35 | -3 | 21/25 | 150 | 856 |  |
| 63 | require Card access | 41 | -6 | 10/15 | 65 | 905 |  |
| 64 | require PayID | 49 | +4 |  |  | 791 |  |
| 65 | require Unlimited transactions | 27 |  | 22/30 | 73 | 797 |  |
| 66 | require Bill payment | 4286 |  | 9/16 | 69 | 795 |  |
| 67 | save four savings features | 29 |  |  |  | 805 |  |
| 68 | open savings rate kinds | 39 |  | 32/38 | 150 | 789 |  |
| 69 | choose ongoing savings | 27 |  | 16/21 | 81 | 792 |  |
| 70 | reconcile saved savings matches | 4315 |  | 21/45 | 61 | 799 |  |
| 71 | narrow saved accounts to an empty search | 4382 |  | 89/101 | 133 | 809 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 92 | +44 | 40/57 | 53 | 815 | 1 errors |
| 73 | clear audit requirements | 27 | +11 | 16/37 | 57 | 814 |  |
| 74 | leave savings profile | 43 |  |  |  | 817 |  |

## Errors

### 1 open app
```
12-06 08:19:08.177 E/australianrates( 5352): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 08:26:37.511 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-06 08:27:39.942 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 08:27:51.958 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 08:28:03.427 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 08:30:34.247 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 08:30:38.624 E/FrameTracker( 5352): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 135 | 11 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 55
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 338
CDR values within rate type and published term: value present 4743, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

