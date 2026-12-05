# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.491: 1 broken, 8 friction, 3 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 64% to 95% on "scroll rates 1"
- Slower: "open product from saved rates" content 0.0 s to 6.7 s
- Slower: "clear audit requirements" content 0.0 s to 2.3 s

**Initial Rates readiness:** 61.8 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.491

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52317 | -2583 | 982/1617 | 73 | 509 | 1 UI dump failures; 1 errors; start 3808ms |
| 2 | scroll rates 1 | 880 | -3030 | 20/21 | 65 | 579 | boot js-start 73980, layout-mounted 74304, cache-read 74529, hydrated 74999, splash-hide 74999, manifest 75867, resolved 76356, core-fetched 86126, core-saved 89173, pricing-wait-suitability 89703, search-index-idle 89703, details-start 90126, details-fetched 101432, rows-prepared 113966, detail-filters-idle 113966, leading-requested 113966, last-pricing 113966, suitability-built 115362, post-refresh-wait 117931, leading-scoped 126114, leading-page 126114, pricing-ready 134744, last-rows 134744, rates-ready 135755, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 205, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 17044, filter-runs 2, filter-rows 37686, filter-yields 20, filter-ms 480, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 85 |
| 3 | scroll rates 2 | 863 | +91 | 32/50 | 81 | 662 |  |
| 4 | scroll rates back | 711 | -52 |  |  | 545 |  |
| 5 | open product | 41 | -3 | 12/27 | 65 | 544 |  |
| 6 | scroll product | 774 | -28 | 49/90 | 65 | 627 |  |
| 7 | expand visible fees | 13 | -26 |  |  | 650 |  |
| 8 | expand product facts | 40 | -7 | 63/131 | 69 | 665 |  |
| 9 | scroll product fees | 776 | -15 | 27/58 | 69 | 676 |  |
| 10 | scroll product eligibility | 788 | +11 | 20/39 | 69 | 648 |  |
| 11 | expand eligibility | 16 | -1 | 195/306 | 77 | 643 |  |
| 12 | expand constraints | 42 | +1 | 9/16 | 61 | 641 |  |
| 13 | scroll product sources | 762 | -134 | 24/33 | 77 | 643 |  |
| 14 | back to rates | 47 | +5 | 14/25 | 61 | 641 |  |
| 15 | open lenders | 60 | +23 | 22/24 | 250 | 645 |  |
| 16 | scroll lenders | 892 | -47 | 22/22 | 150 | 643 |  |
| 17 | back from lenders | 43 | -5 | 7/9 | 113 | 645 |  |
| 18 | switch to savings and see a priced account | 46 | -5 | 32/54 | 65 | 656 |  |
| 19 | switch to term deposits and see a priced offer | 35 | -7 | 45/72 | 77 | 666 |  |
| 20 | switch to home loans | 45 | -29 | 16/30 | 61 | 676 |  |
| 21 | open filters | 48 | +3 | 20/26 | 129 | 675 |  |
| 22 | close filters | 44 | +5 | 7/8 | 250 | 674 |  |
| 23 | open market | 43 | +1 | 14/30 | 65 | 676 |  |
| 24 | open rba | 2514 | -76 | 48/66 | 61 | 695 |  |
| 25 | scroll rba | 801 | +8 | 31/55 | 65 | 686 |  |
| 26 | back from rba | 67 | +16 | 9/19 | 53 | 687 |  |
| 27 | scroll market | 734 | -91 | 31/42 | 69 | 686 |  |
| 28 | open saved | 52 | +9 | 8/13 | 57 | 690 |  |
| 29 | return to rates | 56 | +11 | 16/33 | 57 | 691 |  |
| 30 | verify Income Plus rate history | 69 | -3 | 13/24 | 73 | 700 |  |
| 31 | start category switch | 43 | -14 | 11/23 | 81 | 700 |  |
| 32 | open term deposits | 60 | -28 | 19/28 | 61 | 714 |  |
| 33 | verify term deposit rates | 855 | +95 | 29/58 | 65 | 713 |  |
| 34 | inspect term deposit quote | 34 | -7 | 16/29 | 61 | 717 |  |
| 35 | return from term deposit quote | 48 | +3 | 14/23 | 65 | 714 |  |
| 36 | restore home loans | 47 | +3 | 15/27 | 53 | 728 |  |
| 37 | start search from rates | 62 | +9 |  |  | 724 |  |
| 38 | open savings search | 60 | +8 | 16/27 | 69 | 740 |  |
| 39 | inspect savings quote | 47 | +7 | 16/32 | 65 | 744 |  |
| 40 | return from savings quote | 41 | -7 | 17/25 | 73 | 744 |  |
| 41 | search Macquarie | 2660 | -732 | 79/92 | 150 | 779 | 1 errors |
| 42 | verify Macquarie result | 14 | -3 | 11/15 | 16 | 772 |  |
| 43 | clear query and restore results | 48 | +2 | 38/46 | 150 | 792 |  |
| 44 | return from savings search | 32 | -20 | 28/39 | 69 | 815 |  |
| 45 | start filter rollback | 45 | -21 | 16/16 | 16 | 809 |  |
| 46 | open mortgage filter draft | 41 | -3 | 29/32 | 200 | 818 |  |
| 47 | select fixed in draft | 87 | +44 | 12/14 | 150 | 820 |  |
| 48 | discard unsaved filter draft | 34 | -9 | 11/12 | 129 | 819 |  |
| 49 | verify fixed was not applied | 53 | +13 | 24/28 | 150 | 740 | 1 errors |
| 50 | close verified filter draft | 70 | +32 | 10/13 | 113 | 738 |  |
| 51 | start save from rates | 57 | +10 | 12/16 | 32 | 741 |  |
| 52 | open unsaved rate | 37 | -5 | 18/29 | 85 | 746 | 2 errors |
| 53 | save a rate | 39 | -16 | 8/13 | 48 | 741 | 1 errors |
| 54 | leave saved product | 39 | -15 | 16/24 | 61 | 744 |  |
| 55 | restart with a saved rate | 14484 | -6883 | 247/376 | 81 | 366 | 1 errors; start 5277ms; boot js-start 655209, layout-mounted 655934, hydrated 656169, cache-read 657079, core-ready 657621, rows-prepared 657771, search-index-idle 657771, detail-filters-idle 657771, leading-requested 657771, last-pricing 657771, splash-hide 657773, manifest 660361, resolved 661087, leading-scoped 662013, leading-page 662013, pricing-ready 662667, last-rows 662667, rates-ready 665092, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 60, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3855, filter-runs 3, filter-rows 50434, filter-yields 12, filter-cancels 1, filter-ms 515, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 46 |
| 56 | verify saved rate after restart | 53 | +2 | 17/29 | 73 | 430 |  |
| 57 | open product from saved rates | 4413 | +4364 | 13/28 | 81 | 430 |  |
| 58 | remove saved rate | 51 | +6 | 8/15 | 57 | 429 |  |
| 59 | leave removed product | 49 | +1 | 6/9 | 81 | 428 |  |
| 60 | follow browse rates recovery | 46 | +5 | 14/25 | 73 | 464 |  |
| 61 | start compare from rates | 9275 | +6944 | 6/11 | 36 | 465 |  |
| 62 | enter selection mode | 51 | -10 | 9/14 | 48 | 478 |  |
| 63 | select first comparison rate | 63 | +11 | 8/13 | 57 | 474 |  |
| 64 | select second comparison rate | 49 | +1 | 11/16 | 81 | 477 |  |
| 65 | open two-rate comparison | 41 | -7 | 19/35 | 81 | 491 |  |
| 66 | return from two-rate comparison | 37 | -9 | 19/29 | 97 | 492 |  |
| 67 | open savings profile | 47 | -3 | 18/27 | 77 | 511 |  |
| 68 | open savings features | 49 | +7 | 23/25 | 200 | 491 |  |
| 69 | require Card access | 65 | +20 | 11/14 | 93 | 540 |  |
| 70 | require PayID | 36 | -5 |  |  | 526 |  |
| 71 | require Unlimited transactions | 59 |  | 25/29 | 89 | 529 |  |
| 72 | require Bill payment | 39 |  |  |  | 535 |  |
| 73 | save four savings features | 38 |  | 24/31 | 89 | 553 |  |
| 74 | open savings rate kinds | 32 |  | 12/12 | 200 | 544 |  |
| 75 | choose ongoing savings | 38 |  | 26/34 | 101 | 552 |  |
| 76 | reconcile saved savings matches | 2333 |  | 29/54 | 65 | 575 |  |
| 77 | narrow saved accounts to an empty search | 4313 |  | 86/101 | 121 | 562 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 96 | +33 | 43/57 | 53 | 574 | 1 errors |
| 79 | clear audit requirements | 35 | +18 | 33/65 | 65 | 561 |  |
| 80 | leave savings profile | 55 |  |  |  | 559 |  |

## Errors

### 1 open app
```
12-05 13:01:19.553 E/australianrates( 5077): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 13:09:23.934 E/FrameTracker( 5077): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 13:10:27.458 E/FrameTracker( 5077): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 13:10:40.536 E/FrameTracker( 5077): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 13:10:42.037 E/ImeBackDispatcher( 5077): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 208882889
```

### 53 save a rate
```
12-05 13:10:52.503 E/FrameTracker( 5077): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 13:11:01.358 E/australianrates(13244): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 13:14:47.847 E/FrameTracker(13244): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 330, bank response unavailable 16, register brand unresolved 2
CDR values within rate type and published term: value present 4856, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 382, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

