# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 3 broken, 9 friction, 4 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand visible fees" content 0.0 s to 2.4 s
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: Dropped frames 70% to 86% on "open filters"
- Slower: "open savings rate kinds" content 0.0 s to 7.7 s

**Initial Rates readiness:** 60.4 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 52816 | -589 | 968/1599 | 73 | 505 | 1 UI dump failures; 1 errors; start 3481ms |
| 2 | scroll rates 1 | 820 | -2757 | 33/59 | 65 | 665 | boot js-start 70218, layout-mounted 70707, cache-read 70912, hydrated 71237, splash-hide 71237, manifest 72497, resolved 73071, core-fetched 82864, core-saved 84195, pricing-wait-suitability 84869, search-index-idle 84870, details-start 85622, details-fetched 100838, rows-prepared 107939, detail-filters-idle 107939, leading-requested 107939, last-pricing 107939, suitability-built 108432, post-refresh-wait 111510, leading-scoped 121565, leading-page 121565, pricing-ready 129985, last-rows 129985, rates-ready 130657, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 186, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19476, filter-runs 2, filter-rows 36482, filter-yields 15, filter-ms 314, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 87 |
| 3 | scroll rates 2 | 776 | -6 | 22/41 | 61 | 619 |  |
| 4 | scroll rates back | 698 | +9 |  |  | 634 |  |
| 5 | open product | 45 | +1 | 14/26 | 109 | 646 |  |
| 6 | scroll product | 791 | +44 | 54/90 | 77 | 605 |  |
| 7 | expand visible fees | 40 | +25 | 7/13 | 69 | 635 |  |
| 8 | expand product facts | 45 | +8 | 96/188 | 69 | 608 |  |
| 9 | scroll product fees | 756 | -11 | 26/56 | 69 | 642 |  |
| 10 | scroll product eligibility | 764 | -11 | 13/32 | 65 | 618 |  |
| 11 | expand eligibility | 40 | +27 | 9/16 | 53 | 616 |  |
| 12 | expand constraints | 39 | 0 | 8/15 | 69 | 613 |  |
| 13 | scroll product sources | 784 | +32 | 24/39 | 65 | 618 |  |
| 14 | back to rates | 42 | -8 | 12/26 | 77 | 621 |  |
| 15 | open lenders | 37 | -4 | 20/23 | 150 | 630 |  |
| 16 | scroll lenders | 795 | -29 | 24/25 | 109 | 628 |  |
| 17 | back from lenders | 43 | -2 | 8/9 | 150 | 632 |  |
| 18 | switch to savings and see a priced account | 67 | +25 | 47/83 | 77 | 659 |  |
| 19 | switch to term deposits and see a priced offer | 49 | +9 | 56/93 | 73 | 675 |  |
| 20 | switch to home loans | 46 | -7 | 15/29 | 65 | 709 |  |
| 21 | open filters | 45 | +7 | 25/29 | 150 | 705 |  |
| 22 | close filters | 36 | -3 | 8/11 | 89 | 704 |  |
| 23 | open market | 38 | -1 | 17/30 | 57 | 719 |  |
| 24 | open bank response | 41 | -23 | 24/50 | 69 | 726 |  |
| 25 | back from bank response | 40 | +3 | 13/25 | 57 | 722 |  |
| 26 | open rba | 2520 | -50 | 48/75 | 65 | 748 |  |
| 27 | scroll rba | 761 | -26 | 28/60 | 65 | 740 |  |
| 28 | back from rba | 41 | -2 | 8/19 | 48 | 740 |  |
| 29 | scroll market | 760 | +47 | 26/62 | 57 | 739 |  |
| 30 | open saved | 38 | -6 | 15/26 | 65 | 745 |  |
| 31 | return to rates | 46 | -3 | 14/29 | 57 | 749 |  |
| 32 | verify Income Plus rate history | 54 | -13 | 12/24 | 69 | 745 |  |
| 33 | start category switch | 44 | +1 | 13/26 | 77 | 714 |  |
| 34 | open term deposits | 42 | -1 | 13/29 | 57 | 729 |  |
| 35 | verify term deposit rates | 746 | -24 | 30/55 | 65 | 726 |  |
| 36 | inspect term deposit quote | 38 | -4 | 15/28 | 61 | 727 |  |
| 37 | return from term deposit quote | 39 | 0 | 13/25 | 65 | 724 |  |
| 38 | restore home loans | 42 | +1 | 13/28 | 53 | 740 |  |
| 39 | start search from rates | 49 | +3 |  |  | 732 |  |
| 40 | open savings search | 38 | -4 | 14/30 | 65 | 746 |  |
| 41 | inspect savings quote | 42 | +1 | 15/29 | 69 | 741 |  |
| 42 | return from savings quote | 45 | +3 | 12/21 | 73 | 739 |  |
| 43 | search Macquarie | 2066 | +222 | 57/78 | 109 | 765 |  |
| 44 | verify Macquarie result | 15 | 0 | 12/15 | 16 | 746 | 1 errors |
| 45 | clear query and restore results | 39 | 0 | 32/44 | 77 | 757 |  |
| 46 | return from savings search | 40 | -4 | 28/45 | 48 | 774 |  |
| 47 | start filter rollback | 47 | +2 | 12/16 | 17 | 764 |  |
| 48 | open mortgage filter draft | 39 | -3 | 23/29 | 129 | 770 |  |
| 49 | select fixed in draft | 39 | +2 | 9/11 | 113 | 768 |  |
| 50 | discard unsaved filter draft | 35 | +1 | 12/14 | 85 | 769 |  |
| 51 | verify fixed was not applied | 46 | +8 | 25/30 | 150 | 773 | 1 errors |
| 52 | close verified filter draft | 35 | -10 | 11/14 | 105 | 771 |  |
| 53 | start save from rates | 44 | -3 | 13/16 | 34 | 770 |  |
| 54 | open unsaved rate | 36 | 0 | 3/4 | 48 | 769 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 43 | -11 |  |  | 772 | 1 errors |
| 56 | enter selection mode | 38 | -9 | 7/15 | 48 | 787 |  |
| 57 | select first comparison rate | 36 | -2 | 7/15 | 48 | 782 |  |
| 58 | select second comparison rate | 40 | +3 | 8/12 | 61 | 784 |  |
| 59 | open two-rate comparison | 37 | -2 | 21/34 | 89 | 798 |  |
| 60 | return from two-rate comparison | 33 | -8 | 15/28 | 93 | 796 |  |
| 61 | open savings profile | 41 | -10 | 13/28 | 73 | 796 |  |
| 62 | open savings features | 37 | -9 | 22/26 | 150 | 793 |  |
| 63 | require Card access | 36 | -6 | 12/15 | 85 | 828 |  |
| 64 | require PayID | 43 | +4 |  |  | 837 |  |
| 65 | require Unlimited transactions | 36 | -2 | 22/31 | 61 | 799 |  |
| 66 | require Bill payment | 36 | +1 | 8/10 | 85 | 787 |  |
| 67 | save four savings features | 39 | -3 | 13/16 | 150 | 793 |  |
| 68 | open savings rate kinds | 4409 | +4368 | 23/26 | 150 | 777 |  |
| 69 | choose ongoing savings | 33 | -41 | 20/28 | 89 | 806 |  |
| 70 | reconcile saved savings matches | 2267 | +16 | 16/32 | 69 | 810 |  |
| 71 | narrow saved accounts to an empty search | 4185 | -716 | 86/101 | 121 | 796 | UI assertion failed: missing ["No matching products"], still visible [] |
| 72 | restore audit profile | 111 | -1 | 32/58 | 57 | 787 | 1 errors |
| 73 | clear audit requirements | 33 | -6 | 31/67 | 61 | 811 |  |
| 74 | leave savings profile | 53 | -5 |  |  | 812 |  |

## Errors

### 1 open app
```
12-06 01:34:29.870 E/australianrates( 4974): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 01:42:07.708 E/FrameTracker( 4974): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 01:43:07.329 E/FrameTracker( 4974): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 01:43:20.113 E/FrameTracker( 4974): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 01:43:31.358 E/FrameTracker( 4974): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 01:46:04.265 E/FrameTracker( 4974): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 7 / 95 | 8 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 61
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 14
Direct bank CDR product checks: read 338, bank response unavailable 1
CDR values within rate type and published term: value present 4757, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

