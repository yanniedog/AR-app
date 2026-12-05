# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 2 broken, 9 friction, 3 slower**

- Broken: Spinner 35.7 s on "open app"
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.6 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.7 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open product from saved rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "open product" content 2.9 s to 6.2 s
- Slower: "expand constraints" content 2.6 s to 5.5 s
- Slower: Dropped frames 79% to 96% on "open filters"

**Initial Rates readiness:** 113.6 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 60897 | -46109 | 1752/2373 | 89 | 487 | 1 UI dump failures; 1 errors; start 4361ms |
| 2 | scroll rates 1 | 870 | -3249 | 33/49 | 81 | 509 |  |
| 3 | scroll rates 2 | 797 | -55 | 23/34 | 85 | 686 | boot js-start 77204, layout-mounted 77727, cache-read 77889, hydrated 78459, splash-hide 78459, manifest 79924, resolved 81148, core-fetched 93967, core-saved 95927, pricing-wait-suitability 96506, search-index-idle 96506, details-start 97533, details-fetched 116011, rows-prepared 137620, detail-filters-idle 137620, leading-requested 137620, last-pricing 137620, suitability-built 145003, post-refresh-wait 146316, leading-scoped 166966, leading-page 166966, refresh-done 184935, pricing-ready 189942, last-rows 189942, rates-ready 190835, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 314, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 46540, filter-runs 2, filter-rows 37686, filter-yields 15, filter-ms 339, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 111 |
| 4 | scroll rates back | 754 | -7 |  |  | 585 |  |
| 5 | open product | 2370 | +2314 | 15/24 | 69 | 581 |  |
| 6 | scroll product | 808 | -83 | 58/83 | 77 | 618 |  |
| 7 | expand visible fees | 42 | -44 | 9/15 | 48 | 655 |  |
| 8 | expand product facts | 40 | -13 | 93/140 | 85 | 693 |  |
| 9 | scroll product fees | 807 | +8 | 31/53 | 81 | 688 |  |
| 10 | scroll product eligibility | 759 | -19 | 32/52 | 73 | 694 |  |
| 11 | expand eligibility | 15 | -37 | 200/279 | 85 | 672 |  |
| 12 | expand constraints | 2291 | +2233 | 9/16 | 53 | 682 |  |
| 13 | scroll product sources | 761 | -100 | 22/33 | 85 | 681 |  |
| 14 | back to rates | 42 | -21 | 15/22 | 81 | 680 |  |
| 15 | open lenders | 40 | -19 | 20/23 | 250 | 690 |  |
| 16 | scroll lenders | 854 | -71 | 21/22 | 133 | 686 |  |
| 17 | back from lenders | 38 | -24 | 7/8 | 125 | 691 |  |
| 18 | switch to savings and see a priced account | 40 | -40 | 61/88 | 81 | 711 |  |
| 19 | switch to term deposits and see a priced offer | 53 | -11 | 71/96 | 89 | 709 |  |
| 20 | switch to home loans | 46 | -33 | 16/28 | 53 | 695 |  |
| 21 | open filters | 46 | -13 | 23/24 | 200 | 693 |  |
| 22 | close filters | 44 | -10 | 6/7 | 109 | 692 |  |
| 23 | open market | 41 | -26 | 18/32 | 65 | 694 |  |
| 24 | open rba | 2797 | -46 | 50/58 | 81 | 708 |  |
| 25 | scroll rba | 788 | -50 | 26/52 | 69 | 701 |  |
| 26 | back from rba | 41 | -18 | 13/20 | 57 | 702 |  |
| 27 | scroll market | 800 | -11 | 32/44 | 81 | 701 |  |
| 28 | open saved | 42 | -18 | 16/21 | 61 | 704 |  |
| 29 | return to rates | 41 | -43 | 22/35 | 85 | 706 |  |
| 30 | verify Income Plus rate history | 53 | -8 | 15/22 | 81 | 713 |  |
| 31 | start category switch | 45 | -15 | 18/24 | 65 | 714 |  |
| 32 | open term deposits | 46 | -15 | 18/28 | 65 | 726 |  |
| 33 | verify term deposit rates | 767 | -32 | 34/50 | 85 | 724 |  |
| 34 | inspect term deposit quote | 39 | -60 | 20/27 | 77 | 728 |  |
| 35 | return from term deposit quote | 37 | -12 | 15/24 | 73 | 726 |  |
| 36 | restore home loans | 47 | -15 | 18/26 | 65 | 738 |  |
| 37 | start search from rates | 49 | -11 |  |  | 735 |  |
| 38 | open savings search | 42 | -20 | 17/28 | 61 | 747 |  |
| 39 | inspect savings quote | 36 | -19 | 18/28 | 73 | 747 |  |
| 40 | return from savings quote | 40 | -14 | 17/23 | 77 | 744 |  |
| 41 | search Macquarie | 1665 | -1829 | 61/68 | 150 | 774 |  |
| 42 | verify Macquarie result | 32 | +11 | 14/15 | 16 | 758 |  |
| 43 | clear query and restore results | 51 | -10 | 42/49 | 150 | 771 |  |
| 44 | return from savings search | 45 | -24 | 33/42 | 97 | 780 |  |
| 45 | start filter rollback | 189 | +121 | 15/16 | 16 | 777 |  |
| 46 | open mortgage filter draft | 40 | -17 | 26/28 | 200 | 784 |  |
| 47 | select fixed in draft | 39 | -27 | 9/11 | 93 | 782 |  |
| 48 | discard unsaved filter draft | 40 | -14 | 11/13 | 89 | 784 |  |
| 49 | verify fixed was not applied | 40 | -21 | 21/28 | 150 | 788 | 1 errors |
| 50 | close verified filter draft | 37 | -18 | 9/11 | 85 | 786 |  |
| 51 | start save from rates | 57 | -12 | 15/16 | 34 | 786 |  |
| 52 | open unsaved rate | 39 | -15 | 18/27 | 113 | 793 | 2 errors |
| 53 | save a rate | 43 | -38 | 9/14 | 57 | 789 | 1 errors |
| 54 | leave saved product | 44 | -11 | 16/22 | 77 | 792 |  |
| 55 | restart with a saved rate | 17102 | -7089 | 303/395 | 85 | 355 | 3 errors; start 6678ms; boot js-start 708856, layout-mounted 709275, hydrated 709506, cache-read 710943, core-ready 711789, rows-prepared 711951, search-index-idle 711951, detail-filters-idle 711951, leading-requested 711951, last-pricing 711951, splash-hide 711953, manifest 714341, resolved 715406, leading-scoped 716783, leading-page 716783, pricing-ready 717522, last-rows 717522, rates-ready 721003, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 81, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5149, filter-runs 3, filter-rows 50434, filter-yields 14, filter-cancels 1, filter-ms 676, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 65 |
| 56 | verify saved rate after restart | 55 | 0 | 24/36 | 97 | 436 |  |
| 57 | open product from saved rates | 40 | -14 |  |  | 432 |  |
| 58 | remove saved rate | 44 | -13 | 24/42 | 77 | 439 |  |
| 59 | leave removed product | 38 | -27 | 6/9 | 69 | 436 |  |
| 60 | follow browse rates recovery | 37 | -26 | 18/26 | 73 | 443 |  |
| 61 | start compare from rates | 2288 | -92 | 2/2 | 32 | 455 |  |
| 62 | enter selection mode | 39 | -10 | 10/16 | 53 | 495 |  |
| 63 | select first comparison rate | 37 | -19 | 6/14 | 57 | 472 |  |
| 64 | select second comparison rate | 44 | -24 | 9/12 | 81 | 470 |  |
| 65 | open two-rate comparison | 39 | -13 | 20/31 | 150 | 483 |  |
| 66 | return from two-rate comparison | 42 | -11 | 21/27 | 97 | 481 |  |
| 67 | open savings profile | 46 | -19 | 18/26 | 85 | 479 |  |
| 68 | open savings features | 38 | -15 | 17/21 | 250 | 478 |  |
| 69 | require Card access | 37 | -21 | 13/17 | 101 | 502 |  |
| 70 | require PayID | 38 | -14 |  |  | 507 |  |
| 71 | require Unlimited transactions | 45 | -72 | 22/27 | 77 | 544 |  |
| 72 | require Bill payment | 38 | -23 |  |  | 525 |  |
| 73 | save four savings features | 41 | -16 | 23/28 | 101 | 555 |  |
| 74 | open savings rate kinds | 44 | -5 |  |  | 547 |  |
| 75 | choose ongoing savings | 39 | -22 | 41/50 | 150 | 551 |  |
| 76 | reconcile saved savings matches | 4606 | -171 | 39/55 | 101 | 553 |  |
| 77 | narrow saved accounts to an empty search | 5555 | -1434 | 89/105 | 150 | 560 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 104 | +46 | 40/53 | 53 | 557 | 1 errors |
| 79 | clear audit requirements | 38 | -29 | 33/56 | 73 | 554 |  |
| 80 | leave savings profile | 46 | -12 |  |  | 558 |  |

## Errors

### 1 open app
```
12-05 10:36:06.150 E/australianrates( 4785): Not starting debugger since process cannot load the jdwp agent.
```

### 49 verify fixed was not applied
```
12-05 10:46:04.513 E/FrameTracker( 4785): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 10:46:17.645 E/FrameTracker( 4785): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 10:46:18.870 E/ImeBackDispatcher( 4785): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 237060427
```

### 53 save a rate
```
12-05 10:46:29.397 E/FrameTracker( 4785): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 10:46:38.291 E/australianrates(13150): Not starting debugger since process cannot load the jdwp agent.
12-05 10:46:44.626 E/SurfaceSyncGroup(13150): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 10:46:44.626 E/SurfaceSyncGroup(13150): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 78 restore audit profile
```
12-05 10:50:36.215 E/FrameTracker(13150): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 59
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 346, bank response unavailable 2, register brand unresolved 2
CDR values within rate type and published term: value present 4982, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

