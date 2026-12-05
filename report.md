# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 1 broken, 8 friction, 1 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open product from saved rates" content 0.1 s to 8.0 s

**Initial Rates readiness:** 81.1 s from JS start (at or above the 3 s target) · last blocker: rows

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
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52205 | -54801 | 1293/1953 | 77 | 464 | 1 UI dump failures; 1 errors; start 3740ms |
| 2 | scroll rates 1 | 849 | -3270 | 36/52 | 81 | 550 | boot js-start 72601, layout-mounted 73344, cache-read 73589, hydrated 74031, splash-hide 74031, manifest 74895, resolved 75767, core-fetched 87435, core-saved 89419, pricing-wait-suitability 90059, search-index-idle 90059, details-start 91360, details-fetched 108499, rows-prepared 125251, detail-filters-idle 125251, leading-requested 125251, last-pricing 125251, suitability-built 129615, post-refresh-wait 132212, leading-scoped 142158, leading-page 142158, pricing-ready 152544, last-rows 152544, rates-ready 153728, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 229, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 24718, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 185, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 49 |
| 3 | scroll rates 2 | 805 | -47 | 19/31 | 61 | 760 |  |
| 4 | scroll rates back | 703 | -58 |  |  | 545 |  |
| 5 | open product | 36 | -20 | 16/25 | 105 | 565 |  |
| 6 | scroll product | 788 | -103 | 54/87 | 69 | 606 |  |
| 7 | expand visible fees | 38 | -48 | 10/16 | 65 | 681 |  |
| 8 | expand product facts | 34 | -19 | 71/129 | 77 | 725 |  |
| 9 | scroll product fees | 777 | -22 | 30/58 | 73 | 705 |  |
| 10 | scroll product eligibility | 809 | +31 | 25/43 | 73 | 686 |  |
| 11 | expand eligibility | 13 | -39 | 208/303 | 77 | 666 |  |
| 12 | expand constraints | 36 | -22 | 9/17 | 48 | 671 |  |
| 13 | scroll product sources | 737 | -124 | 23/35 | 77 | 673 |  |
| 14 | back to rates | 51 | -12 | 14/24 | 73 | 669 |  |
| 15 | open lenders | 39 | -20 | 22/23 | 200 | 675 |  |
| 16 | scroll lenders | 959 | +34 | 19/21 | 129 | 670 |  |
| 17 | back from lenders | 37 | -25 | 8/9 | 200 | 674 |  |
| 18 | switch to savings and see a priced account | 37 | -43 | 33/60 | 77 | 683 |  |
| 19 | switch to term deposits and see a priced offer | 36 | -28 | 82/130 | 77 | 693 |  |
| 20 | switch to home loans | 31 | -48 | 14/30 | 57 | 705 |  |
| 21 | open filters | 34 | -25 | 20/26 | 150 | 701 |  |
| 22 | close filters | 32 | -22 | 7/9 | 97 | 699 |  |
| 23 | open market | 32 | -35 | 18/33 | 65 | 701 |  |
| 24 | open rba | 2747 | -96 | 83/114 | 61 | 717 |  |
| 25 | scroll rba | 746 | -92 | 29/57 | 65 | 710 |  |
| 26 | back from rba | 40 | -19 | 8/21 | 40 | 711 |  |
| 27 | scroll market | 791 | -20 | 26/46 | 73 | 709 |  |
| 28 | open saved | 46 | -14 | 14/24 | 69 | 714 |  |
| 29 | return to rates | 32 | -52 | 16/35 | 77 | 715 |  |
| 30 | verify Income Plus rate history | 45 | -16 | 10/23 | 65 | 723 |  |
| 31 | start category switch | 40 | -20 | 14/25 | 61 | 724 |  |
| 32 | open term deposits | 34 | -27 | 18/29 | 53 | 734 |  |
| 33 | verify term deposit rates | 755 | -44 | 30/55 | 69 | 737 |  |
| 34 | inspect term deposit quote | 34 | -65 | 17/30 | 65 | 743 |  |
| 35 | return from term deposit quote | 37 | -12 | 13/23 | 65 | 741 |  |
| 36 | restore home loans | 45 | -17 | 15/28 | 61 | 753 |  |
| 37 | start search from rates | 38 | -22 |  |  | 750 |  |
| 38 | open savings search | 33 | -29 | 16/29 | 65 | 762 |  |
| 39 | inspect savings quote | 37 | -18 | 16/29 | 69 | 761 |  |
| 40 | return from savings quote | 42 | -12 | 12/24 | 65 | 759 |  |
| 41 | search Macquarie | 2325 | -1169 | 70/75 | 133 | 788 |  |
| 42 | verify Macquarie result | 31 | +10 | 9/15 | 16 | 774 | 1 errors |
| 43 | clear query and restore results | 36 | -25 | 28/36 | 129 | 786 |  |
| 44 | return from savings search | 37 | -32 | 28/42 | 85 | 798 |  |
| 45 | start filter rollback | 48 | -20 | 13/16 | 32 | 789 |  |
| 46 | open mortgage filter draft | 72 | +15 | 21/28 | 121 | 794 |  |
| 47 | select fixed in draft | 33 | -33 | 10/13 | 97 | 793 |  |
| 48 | discard unsaved filter draft | 32 | -22 | 10/13 | 97 | 795 |  |
| 49 | verify fixed was not applied | 36 | -25 | 27/31 | 200 | 799 | 1 errors |
| 50 | close verified filter draft | 37 | -18 | 11/13 | 117 | 802 |  |
| 51 | start save from rates | 40 | -29 | 12/15 | 16 | 800 |  |
| 52 | open unsaved rate | 38 | -16 | 21/33 | 93 | 807 | 2 errors |
| 53 | save a rate | 39 | -42 | 5/14 | 48 | 804 | 1 errors |
| 54 | leave saved product | 39 | -16 | 15/25 | 53 | 807 |  |
| 55 | restart with a saved rate | 15266 | -8925 | 197/293 | 77 | 349 | 1 errors; start 6141ms; boot js-start 664064, layout-mounted 664590, hydrated 664952, cache-read 666176, core-ready 666800, rows-prepared 666944, search-index-idle 666944, detail-filters-idle 666944, leading-requested 666944, last-pricing 666944, splash-hide 666947, manifest 669282, resolved 669926, leading-scoped 671353, leading-page 671353, pricing-ready 671977, last-rows 671977, rates-ready 674710, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 64, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4108, filter-runs 3, filter-rows 50434, filter-yields 9, filter-cancels 1, filter-ms 650, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 27 |
| 56 | verify saved rate after restart | 42 | -13 | 19/33 | 77 | 431 |  |
| 57 | open product from saved rates | 4444 | +4390 | 17/30 | 81 | 437 |  |
| 58 | remove saved rate | 38 | -19 | 8/13 | 77 | 429 |  |
| 59 | leave removed product | 35 | -30 | 6/10 | 65 | 429 |  |
| 60 | follow browse rates recovery | 32 | -31 | 15/23 | 65 | 436 |  |
| 61 | start compare from rates | 68 | -2312 | 2/2 | 32 | 479 |  |
| 62 | enter selection mode | 33 | -16 | 9/14 | 48 | 480 |  |
| 63 | select first comparison rate | 37 | -19 | 9/13 | 69 | 470 |  |
| 64 | select second comparison rate | 38 | -30 | 12/15 | 69 | 468 |  |
| 65 | open two-rate comparison | 33 | -19 | 20/33 | 117 | 483 |  |
| 66 | return from two-rate comparison | 32 | -21 | 17/29 | 101 | 482 |  |
| 67 | open savings profile | 47 | -18 | 15/27 | 81 | 481 |  |
| 68 | open savings features | 48 | -5 | 18/22 | 200 | 479 |  |
| 69 | require Card access | 31 | -27 | 13/15 | 69 | 507 |  |
| 70 | require PayID | 32 | -20 |  |  | 511 |  |
| 71 | require Unlimited transactions | 38 | -79 | 24/28 | 77 | 523 |  |
| 72 | require Bill payment | 41 | -20 |  |  | 511 |  |
| 73 | save four savings features | 34 | -23 | 22/26 | 85 | 548 |  |
| 74 | open savings rate kinds | 43 | -6 | 3/3 | 81 | 536 |  |
| 75 | choose ongoing savings | 31 | -30 | 36/42 | 117 | 547 |  |
| 76 | reconcile saved savings matches | 2305 | -2472 | 36/54 | 69 | 548 |  |
| 77 | narrow saved accounts to an empty search | 4799 | -2190 | 80/95 | 150 | 557 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 86 | +28 | 38/55 | 48 | 555 | 1 errors |
| 79 | clear audit requirements | 40 | -27 | 30/58 | 77 | 558 |  |
| 80 | leave savings profile | 37 | -21 |  |  | 554 |  |

## Errors

### 1 open app
```
12-05 10:33:06.441 E/australianrates( 4869): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 10:41:22.694 E/FrameTracker( 4869): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 10:42:23.971 E/FrameTracker( 4869): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 10:42:36.505 E/FrameTracker( 4869): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 10:42:38.083 E/ImeBackDispatcher( 4869): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 161304803
```

### 53 save a rate
```
12-05 10:42:48.542 E/FrameTracker( 4869): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 10:42:57.969 E/australianrates(13359): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 10:46:31.760 E/FrameTracker(13359): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 12 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 8 / 85 | 9 / 595 |

Visible tier observations: matched 68
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 330, bank response unavailable 17, register brand unresolved 2
CDR values within rate type and published term: value present 4802, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 595, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

