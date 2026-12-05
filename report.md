# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 1 broken, 10 friction, 7 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.0 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.3 s after "start save from rates"
- Friction: Layout moved 2 times after content showed on "restart with a saved rate"
- Friction: No reaction for at least 4.4 s after "verify saved rate after restart"
- Friction: No reaction for at least 4.3 s after "start compare from rates"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "expand eligibility" content 0.0 s to 2.2 s
- Slower: "expand constraints" content 2.7 s to 6.4 s
- Slower: "verify saved rate after restart" reaction from 2.7 s to at least 4.4 s
- Slower: "open product from saved rates" content 0.1 s to 2.6 s
- Slower: "require Bill payment" content 0.1 s to 6.9 s
- Slower: "save four savings features" reaction from 2.6 s to at least 4.3 s
- Slower: "open savings rate kinds" content 0.1 s to 2.4 s

**Initial Rates readiness:** 51.8 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 8
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3465 | -104077 | 711/1338 | 69 | 487 | 1 errors; start 3281ms |
| 2 | scroll rates 1 | 772 | -102 | 19/31 | 65 | 597 | boot js-start 69393, layout-mounted 69698, cache-read 69905, hydrated 70122, splash-hide 70122, manifest 71355, resolved 71968, core-fetched 78821, core-saved 80461, pricing-wait-suitability 81041, search-index-idle 81041, details-start 82812, details-fetched 92323, rows-prepared 100094, detail-filters-idle 100094, leading-requested 100094, last-pricing 100094, suitability-built 100299, post-refresh-wait 101772, leading-scoped 110530, leading-page 110530, pricing-ready 120492, last-rows 120492, rates-ready 121177, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 229, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 19176, filter-runs 2, filter-rows 37686, filter-yields 15, filter-ms 317, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 49 |
| 3 | scroll rates 2 | 810 | -213 | 29/58 | 65 | 706 |  |
| 4 | scroll rates back | 703 | -61 |  |  | 554 |  |
| 5 | open product | 50 | -4901 | 14/29 | 77 | 561 |  |
| 6 | scroll product | 703 | -47 | 11/30 | 53 | 558 |  |
| 7 | expand visible fees | 11 | -42 |  |  | 559 |  |
| 8 | expand product facts | 33 | -25 | 41/107 | 57 | 678 |  |
| 9 | scroll product fees | 693 | -104 | 9/31 | 48 | 680 |  |
| 10 | scroll product eligibility | 766 | -2 | 23/65 | 65 | 691 |  |
| 11 | expand eligibility | 28 | +1 | 28/80 | 65 | 652 |  |
| 12 | expand constraints | 4412 | +4350 | 4/18 | 32 | 667 |  |
| 13 | scroll product sources | 773 | -33 | 20/54 | 57 | 682 |  |
| 14 | back to rates | 41 | -20 | 11/27 | 61 | 657 |  |
| 15 | open lenders | 35 | -24 | 21/23 | 150 | 664 |  |
| 16 | scroll lenders | 841 | -11 | 24/27 | 109 | 659 |  |
| 17 | back from lenders | 29 | -24 | 6/8 | 105 | 663 |  |
| 18 | switch to savings and see a priced account | 29 | -99 | 25/61 | 57 | 671 |  |
| 19 | switch to term deposits and see a priced offer | 30 | -55 | 38/90 | 65 | 681 |  |
| 20 | switch to home loans | 36 | -31 | 10/34 | 46 | 692 |  |
| 21 | open filters | 30 | -36 | 21/29 | 113 | 691 |  |
| 22 | close filters | 32 | -19 | 8/9 | 77 | 688 |  |
| 23 | open market | 31 | -44 | 14/33 | 46 | 691 |  |
| 24 | open rba | 2371 | -1028 | 39/84 | 48 | 708 |  |
| 25 | scroll rba | 759 | -33 | 24/63 | 61 | 700 |  |
| 26 | back from rba | 32 | -29 | 6/22 | 44 | 701 |  |
| 27 | scroll market | 749 | +13 | 19/56 | 53 | 700 |  |
| 28 | open saved | 29 | -21 | 8/20 | 61 | 703 |  |
| 29 | return to rates | 40 | -21 | 11/37 | 48 | 705 |  |
| 30 | verify Income Plus rate history | 62 | -6 | 9/27 | 48 | 713 |  |
| 31 | start category switch | 37 | -27 | 10/28 | 48 | 714 |  |
| 32 | open term deposits | 33 | -62 | 8/32 | 48 | 729 |  |
| 33 | verify term deposit rates | 788 | -48 | 21/66 | 53 | 727 |  |
| 34 | inspect term deposit quote | 29 | -98 | 13/31 | 48 | 732 |  |
| 35 | return from term deposit quote | 32 | -21 | 10/26 | 57 | 730 |  |
| 36 | restore home loans | 31 | -29 | 10/32 | 38 | 744 |  |
| 37 | start search from rates | 68 | +4 |  |  | 738 |  |
| 38 | open savings search | 29 | -25 | 12/34 | 53 | 749 |  |
| 39 | inspect savings quote | 31 | -28 | 12/32 | 57 | 750 |  |
| 40 | return from savings quote | 27 | -29 | 11/28 | 53 | 751 |  |
| 41 | search Macquarie | 1736 | -555 | 61/79 | 150 | 792 |  |
| 42 | verify Macquarie result | 12 | -26 | 10/15 | 16 | 776 | 1 errors |
| 43 | clear query and restore results | 30 | -25 | 34/39 | 121 | 795 |  |
| 44 | return from savings search | 58 | +3 | 29/42 | 65 | 817 |  |
| 45 | start filter rollback | 35 | -30 | 12/15 | 16 | 814 |  |
| 46 | open mortgage filter draft | 29 | -31 | 22/29 | 121 | 823 |  |
| 47 | select fixed in draft | 27 | -37 | 13/16 | 101 | 823 |  |
| 48 | discard unsaved filter draft | 26 | -23 | 10/14 | 93 | 826 |  |
| 49 | verify fixed was not applied | 36 | -20 | 24/30 | 300 | 834 | 1 errors |
| 50 | close verified filter draft | 27 | -19 | 14/14 | 57 | 837 |  |
| 51 | start save from rates | 53 | -14 | 11/15 | 16 | 821 |  |
| 52 | open unsaved rate | 28 | -27 | 14/31 | 69 | 755 | 2 errors |
| 53 | save a rate | 32 | -48 | 5/14 | 34 | 748 | 1 errors |
| 54 | leave saved product | 32 | -25 | 11/26 | 73 | 751 |  |
| 55 | restart with a saved rate | 21581 | -643 | 170/379 | 65 | 394 | 1 errors; start 4884ms; boot js-start 581697, layout-mounted 582044, hydrated 583136, cache-read 583722, core-ready 584198, rows-prepared 584358, search-index-idle 584358, detail-filters-idle 584358, leading-requested 584358, last-pricing 584358, splash-hide 584359, manifest 586313, resolved 586926, leading-scoped 588447, leading-page 588447, pricing-ready 590919, last-rows 590919, rates-ready 591120, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 51, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4563, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 121, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 20 |
| 56 | verify saved rate after restart | 33 | -27 |  |  | 455 |  |
| 57 | open product from saved rates | 43 | -16 | 33/81 | 65 | 468 |  |
| 58 | remove saved rate | 42 | -11 | 8/16 | 53 | 466 |  |
| 59 | leave removed product | 32 | -17 | 5/11 | 61 | 466 |  |
| 60 | follow browse rates recovery | 30 | -29 | 9/27 | 65 | 468 |  |
| 61 | start compare from rates | 38 | -2434 |  |  | 467 |  |
| 62 | enter selection mode | 31 | -21 | 8/16 | 48 | 476 |  |
| 63 | select first comparison rate | 28 | -27 | 6/17 | 36 | 475 |  |
| 64 | select second comparison rate | 32 | -23 | 6/16 | 48 | 478 |  |
| 65 | open two-rate comparison | 28 | -33 | 16/35 | 105 | 493 |  |
| 66 | return from two-rate comparison | 36 | -28 | 16/35 | 65 | 493 |  |
| 67 | open savings profile | 37 | -24 | 8/26 | 73 | 491 |  |
| 68 | open savings features | 30 | -42 | 21/23 | 200 | 490 |  |
| 69 | require Card access | 35 | -12 | 12/14 | 81 | 532 |  |
| 70 | require PayID | 34 | -14 |  |  | 516 |  |
| 71 | require Unlimited transactions | 32 | -43 | 23/30 | 81 | 528 |  |
| 72 | require Bill payment | 4271 | +4212 | 11/16 | 73 | 542 |  |
| 73 | save four savings features | 37 | -28 |  |  | 540 |  |
| 74 | open savings rate kinds | 36 | -23 | 33/41 | 105 | 533 |  |
| 75 | choose ongoing savings | 33 | -28 | 22/30 | 73 | 542 |  |
| 76 | reconcile saved savings matches | 47 | -4655 | 27/47 | 65 | 545 |  |
| 77 | narrow saved accounts to an empty search | 4410 | -1219 | 90/107 | 150 | 550 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 71 | +15 | 38/57 | 53 | 547 | 1 errors |
| 79 | clear audit requirements | 30 | -26 | 24/66 | 61 | 561 |  |
| 80 | leave savings profile | 38 | -24 | 27/52 | 69 | 564 |  |

## Errors

### 1 open app
```
12-05 12:25:29.010 E/australianrates( 5256): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 12:32:31.980 E/FrameTracker( 5256): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 12:33:30.834 E/FrameTracker( 5256): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:33:42.916 E/FrameTracker( 5256): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:33:43.478 E/ImeBackDispatcher( 5256): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 180916620
```

### 53 save a rate
```
12-05 12:33:53.943 E/FrameTracker( 5256): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:34:01.910 E/australianrates(12918): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 12:37:26.834 E/FrameTracker(12918): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 12:37:31.297 E/FrameTracker(12918): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 67
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 332, bank response unavailable 16, register brand unresolved 2
CDR values within rate type and published term: value present 4856, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

