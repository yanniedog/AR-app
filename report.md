# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 2 broken, 9 friction, 5 slower**

- Broken: "open product from saved rates" failed: UI assertion failed: missing [{"label":"Saved","cls":"Button","clickable":true,"selected":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: Layout moved 2 times after content showed on "restart with a saved rate"
- Friction: No reaction for at least 4.3 s after "verify saved rate after restart"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "verify saved rate after restart" reaction from 2.7 s to at least 4.3 s
- Slower: "open product from saved rates" content 0.0 s to 2.3 s
- Slower: "require Bill payment" content 0.0 s to 7.4 s
- Slower: "save four savings features" reaction from 2.4 s to at least 4.4 s
- Slower: "open savings rate kinds" content 0.0 s to 2.4 s

**Initial Rates readiness:** 30.9 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 6 passed, 1 failed, 3 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode session | 77 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 8
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 32831 | -28066 | 453/905 | 65 | 585 | 1 errors; start 2891ms; boot js-start 69219, layout-mounted 69701, cache-read 69800, hydrated 69983, splash-hide 69983, manifest 70989, resolved 71780, core-fetched 80009, core-saved 80772, pricing-wait-suitability 81412, search-index-idle 81412, details-start 81607, details-fetched 88714, rows-prepared 92165, detail-filters-idle 92165, leading-requested 92165, last-pricing 92165, suitability-built 92900, post-refresh-wait 93208, leading-scoped 95306, leading-page 95306, pricing-ready 99708, last-rows 99708, rates-ready 100077, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 138, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 6882, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 121, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 16 |
| 2 | scroll rates 1 | 840 | -30 | 31/55 | 65 | 536 |  |
| 3 | scroll rates 2 | 3514 | +2717 | 28/49 | 65 | 539 |  |
| 4 | scroll rates back | 682 | -72 |  |  | 523 |  |
| 5 | open product | 32 | -2338 | 13/28 | 97 | 541 |  |
| 6 | scroll product | 776 | -32 | 44/98 | 65 | 634 |  |
| 7 | expand visible fees | 31 | -11 | 9/13 | 61 | 672 |  |
| 8 | expand product facts | 28 | -12 | 76/212 | 61 | 654 |  |
| 9 | scroll product fees | 782 | -25 | 21/70 | 48 | 677 |  |
| 10 | scroll product eligibility | 730 | -29 | 19/42 | 57 | 648 |  |
| 11 | expand eligibility | 11 | -4 | 160/359 | 65 | 636 |  |
| 12 | expand constraints | 25 | -2266 | 3/18 | 32 | 638 |  |
| 13 | scroll product sources | 738 | -23 | 20/40 | 69 | 642 |  |
| 14 | back to rates | 55 | +13 | 12/26 | 57 | 645 |  |
| 15 | open lenders | 28 | -12 | 17/24 | 150 | 666 |  |
| 16 | scroll lenders | 859 | +5 | 26/28 | 109 | 646 |  |
| 17 | back from lenders | 107 | +69 | 5/6 | 150 | 644 |  |
| 18 | switch to savings and see a priced account | 33 | -7 | 27/57 | 61 | 657 |  |
| 19 | switch to term deposits and see a priced offer | 31 | -22 | 27/66 | 57 | 664 |  |
| 20 | switch to home loans | 48 | +2 | 11/31 | 48 | 674 |  |
| 21 | open filters | 47 | +1 | 23/27 | 150 | 674 |  |
| 22 | close filters | 36 | -8 | 9/11 | 85 | 673 |  |
| 23 | open market | 35 | -6 | 13/35 | 44 | 676 |  |
| 24 | open rba | 2554 | -243 | 50/96 | 57 | 692 |  |
| 25 | scroll rba | 766 | -22 | 23/64 | 61 | 684 |  |
| 26 | back from rba | 42 | +1 | 7/23 | 36 | 685 |  |
| 27 | scroll market | 755 | -45 | 20/51 | 61 | 684 |  |
| 28 | open saved | 26 | -16 | 7/16 | 65 | 687 |  |
| 29 | return to rates | 32 | -9 | 16/49 | 48 | 689 |  |
| 30 | verify Income Plus rate history | 49 | -4 | 9/24 | 65 | 698 |  |
| 31 | start category switch | 39 | -6 | 11/26 | 53 | 698 |  |
| 32 | open term deposits | 31 | -15 | 9/32 | 38 | 713 |  |
| 33 | verify term deposit rates | 753 | -14 | 23/65 | 57 | 712 |  |
| 34 | inspect term deposit quote | 33 | -6 | 12/33 | 57 | 716 |  |
| 35 | return from term deposit quote | 29 | -8 | 9/26 | 61 | 714 |  |
| 36 | restore home loans | 30 | -17 | 10/29 | 42 | 733 |  |
| 37 | start search from rates | 38 | -11 |  |  | 729 |  |
| 38 | open savings search | 29 | -13 | 9/33 | 48 | 747 |  |
| 39 | inspect savings quote | 31 | -5 | 13/32 | 53 | 752 |  |
| 40 | return from savings quote | 31 | -9 | 11/27 | 61 | 752 |  |
| 41 | search Macquarie | 1690 | +25 | 60/73 | 150 | 791 |  |
| 42 | verify Macquarie result | 12 | -20 | 10/15 | 16 | 776 | 1 errors |
| 43 | clear query and restore results | 34 | -17 | 29/34 | 105 | 794 |  |
| 44 | return from savings search | 31 | -14 | 30/40 | 69 | 820 |  |
| 45 | start filter rollback | 44 | -145 | 10/16 | 16 | 811 |  |
| 46 | open mortgage filter draft | 36 | -4 | 22/27 | 150 | 820 |  |
| 47 | select fixed in draft | 34 | -5 | 8/15 | 65 | 809 |  |
| 48 | discard unsaved filter draft | 28 | -12 | 9/13 | 73 | 745 |  |
| 49 | verify fixed was not applied | 38 | -2 | 24/29 | 150 | 742 |  |
| 50 | close verified filter draft | 26 | -11 | 11/14 | 65 | 740 | 1 errors |
| 51 | start save from rates | 36 | -21 | 14/15 | 16 | 738 |  |
| 52 | open unsaved rate | 30 | -9 | 16/32 | 81 | 744 | 2 errors |
| 53 | save a rate | 30 | -13 | 4/16 | 36 | 738 | 1 errors |
| 54 | leave saved product | 33 | -11 | 10/25 | 57 | 740 |  |
| 55 | restart with a saved rate | 18955 | +1853 | 119/276 | 61 | 405 | 1 errors; start 4815ms; boot js-start 595448, layout-mounted 595878, hydrated 595878, cache-read 597348, core-ready 597803, rows-prepared 597916, search-index-idle 597916, detail-filters-idle 597916, leading-requested 597916, last-pricing 597916, splash-hide 597916, manifest 599409, resolved 599870, leading-scoped 600880, leading-page 600880, pricing-ready 603213, last-rows 603213, rates-ready 603398, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3691, filter-runs 2, filter-rows 37686, filter-yields 6, filter-ms 107, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 19 |
| 56 | verify saved rate after restart | 29 | -26 |  |  | 474 |  |
| 57 | open product from saved rates | 125 | +85 | 12/37 | 65 | 483 | UI assertion failed: missing [{"label":"Saved","cls":"Button","clickable":true,"selected":true},"Calculate"], still visible [] |
| 58 | start compare from rates | 55 | -2233 | 8/23 | 46 | 476 |  |
| 59 | enter selection mode | 67 | +28 | 8/13 | 53 | 486 |  |
| 60 | select first comparison rate | 51 | +14 | 6/13 | 48 | 482 |  |
| 61 | select second comparison rate | 46 | +2 | 9/15 | 57 | 485 |  |
| 62 | open two-rate comparison | 50 | +11 | 17/32 | 109 | 500 |  |
| 63 | return from two-rate comparison | 38 | -4 | 21/34 | 77 | 502 |  |
| 64 | open savings profile | 42 | -4 | 10/25 | 73 | 502 |  |
| 65 | open savings features | 45 | +7 | 22/23 | 200 | 500 |  |
| 66 | require Card access | 35 | -2 | 12/15 | 57 | 512 |  |
| 67 | require PayID | 43 | +5 |  |  | 523 |  |
| 68 | require Unlimited transactions | 52 | +7 | 20/28 | 77 | 531 |  |
| 69 | require Bill payment | 4365 | +4327 | 12/16 | 77 | 564 |  |
| 70 | save four savings features | 45 | +4 |  |  | 552 |  |
| 71 | open savings rate kinds | 39 | -5 | 35/39 | 150 | 548 |  |
| 72 | choose ongoing savings | 58 | +19 | 22/29 | 85 | 562 |  |
| 73 | reconcile saved savings matches | 69 | -4537 | 22/46 | 61 | 561 |  |
| 74 | narrow saved accounts to an empty search | 4883 | -672 | 90/107 | 150 | 569 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 75 | restore audit profile | 94 | -10 | 33/56 | 38 | 566 | 1 errors |
| 76 | clear audit requirements | 48 | +10 | 22/64 | 65 | 584 |  |
| 77 | leave savings profile | 40 | -6 | 4/6 | 57 | 568 |  |

## Errors

### 1 open app
```
12-05 11:38:45.572 E/australianrates( 5608): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 11:46:02.414 E/FrameTracker( 5608): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 50 close verified filter draft
```
12-05 11:47:01.442 E/FrameTracker( 5608): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 11:47:13.059 E/FrameTracker( 5608): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 11:47:13.799 E/ImeBackDispatcher( 5608): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 229768644
```

### 53 save a rate
```
12-05 11:47:24.272 E/FrameTracker( 5608): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 11:47:32.198 E/australianrates(12882): Not starting debugger since process cannot load the jdwp agent.
```

### 74 narrow saved accounts to an empty search
```
12-05 11:50:44.888 E/FrameTracker(12882): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 75 restore audit profile
```
12-05 11:50:49.662 E/FrameTracker(12882): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 58
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 347, register brand unresolved 2
CDR values within rate type and published term: value present 4991, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

