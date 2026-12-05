# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 1 broken, 13 friction, 2 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "open lenders"
- Friction: "open lenders again" needed a second tap
- Friction: No reaction for at least 5.8 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "start compare from rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.5 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: Dropped frames 57% to 73% on "scroll market"

**Initial Rates readiness:** 113.5 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 81 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54172 | -53370 | 1784/2443 | 85 | 503 | 1 UI dump failures; 5 errors; start 4154ms |
| 2 | scroll rates 1 | 899 | +25 | 40/52 | 73 | 540 | boot js-start 87081, layout-mounted 88001, cache-read 88261, hydrated 88542, splash-hide 88542, manifest 89817, resolved 90364, core-fetched 107508, core-saved 110089, pricing-wait-suitability 112244, search-index-idle 112244, details-start 113464, details-fetched 140771, rows-prepared 157074, detail-filters-idle 157074, leading-requested 157074, last-pricing 157074, suitability-built 157966, post-refresh-wait 163631, leading-scoped 179213, leading-page 179213, refresh-done 198430, pricing-ready 199779, last-rows 199779, rates-ready 200535, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 295, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 37229, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 232, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 78 |
| 3 | scroll rates 2 | 970 | -53 | 28/45 | 85 | 714 |  |
| 4 | scroll rates back | 698 | -66 |  |  | 495 |  |
| 5 | open product | 51 | -4900 | 15/27 | 81 | 566 |  |
| 6 | scroll product | 858 | +108 | 57/79 | 81 | 633 |  |
| 7 | expand visible fees | 43 | -10 | 7/13 | 69 | 644 |  |
| 8 | expand product facts | 53 | -5 | 91/150 | 81 | 673 |  |
| 9 | scroll product fees | 784 | -13 | 18/28 | 73 | 642 |  |
| 10 | scroll product eligibility | 850 | +82 | 35/45 | 97 | 663 |  |
| 11 | expand eligibility | 40 | +13 | 10/15 | 73 | 637 |  |
| 12 | expand constraints | 44 | -18 | 11/14 | 65 | 639 |  |
| 13 | scroll product sources | 780 | -26 | 15/28 | 73 | 645 |  |
| 14 | back to rates | 46 | -15 | 15/24 | 69 | 635 |  |
| 15 | open lenders | 47 | -12 |  |  | 642 |  |
| 16 | open lenders again | 159 |  | 19/27 | 250 | 639 |  |
| 17 | scroll lenders | 959 | +107 | 19/20 | 200 | 640 |  |
| 18 | back from lenders | 40 | -13 | 5/8 | 250 | 641 |  |
| 19 | switch to savings and see a priced account | 42 | -86 | 47/60 | 81 | 653 |  |
| 20 | switch to term deposits and see a priced offer | 56 | -29 | 70/97 | 89 | 664 |  |
| 21 | switch to home loans | 46 | -21 | 16/28 | 69 | 672 |  |
| 22 | open filters | 44 | -22 | 16/20 | 150 | 670 |  |
| 23 | close filters | 40 | -11 | 8/9 | 133 | 670 |  |
| 24 | open market | 64 | -11 | 18/30 | 57 | 672 |  |
| 25 | open rba | 3061 | -338 | 95/110 | 53 | 688 |  |
| 26 | scroll rba | 745 | -47 | 31/51 | 73 | 681 |  |
| 27 | back from rba | 42 | -19 | 11/19 | 73 | 682 |  |
| 28 | scroll market | 805 | +69 | 32/44 | 85 | 681 |  |
| 29 | open saved | 41 | -9 | 15/21 | 81 | 685 |  |
| 30 | return to rates | 49 | -12 | 19/34 | 73 | 686 |  |
| 31 | verify Income Plus rate history | 66 | -2 | 13/22 | 77 | 694 |  |
| 32 | start category switch | 55 | -9 | 16/24 | 81 | 696 |  |
| 33 | open term deposits | 52 | -43 | 14/28 | 69 | 709 |  |
| 34 | verify term deposit rates | 820 | -16 | 33/52 | 77 | 707 |  |
| 35 | inspect term deposit quote | 48 | -79 | 21/28 | 85 | 712 |  |
| 36 | return from term deposit quote | 41 | -12 | 16/24 | 81 | 713 |  |
| 37 | restore home loans | 44 | -16 | 13/25 | 65 | 739 |  |
| 38 | start search from rates | 58 | -6 |  |  | 735 |  |
| 39 | open savings search | 88 | +34 | 13/27 | 93 | 752 |  |
| 40 | inspect savings quote | 53 | -6 | 17/27 | 85 | 757 |  |
| 41 | return from savings quote | 52 | -4 | 16/24 | 69 | 758 |  |
| 42 | search Macquarie | 2493 | +202 | 114/126 | 150 | 792 |  |
| 43 | verify Macquarie result | 16 | -22 | 15/16 | 16 | 784 |  |
| 44 | clear query and restore results | 48 | -7 | 31/38 | 125 | 803 |  |
| 45 | return from savings search | 73 | +18 | 29/41 | 77 | 809 |  |
| 46 | start filter rollback | 63 | -2 | 15/16 | 32 | 738 |  |
| 47 | open mortgage filter draft | 45 | -15 | 23/25 | 250 | 744 |  |
| 48 | select fixed in draft | 60 | -4 | 12/13 | 121 | 745 |  |
| 49 | discard unsaved filter draft | 47 | -2 | 9/11 | 117 | 745 |  |
| 50 | verify fixed was not applied | 43 | -13 | 27/30 | 300 | 749 | 1 errors |
| 51 | close verified filter draft | 35 | -11 | 9/12 | 133 | 748 |  |
| 52 | start save from rates | 45 | -22 | 13/16 | 16 | 747 |  |
| 53 | open unsaved rate | 38 | -17 | 20/30 | 97 | 753 | 2 errors |
| 54 | save a rate | 36 | -44 | 7/14 | 48 | 748 | 1 errors |
| 55 | leave saved product | 44 | -13 | 12/22 | 61 | 751 |  |
| 56 | restart with a saved rate | 17733 | -4491 | 352/468 | 85 | 353 | 3 errors; start 6111ms; boot js-start 684760, layout-mounted 684963, hydrated 685253, cache-read 686552, core-ready 687409, rows-prepared 687599, search-index-idle 687599, detail-filters-idle 687599, leading-requested 687599, last-pricing 687599, splash-hide 687600, manifest 690563, resolved 691389, leading-scoped 693607, leading-page 693607, pricing-ready 694402, last-rows 694402, rates-ready 697920, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 74, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5845, filter-runs 3, filter-rows 50434, filter-yields 12, filter-cancels 1, filter-ms 767, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 31 |
| 57 | verify saved rate after restart | 53 | -7 | 22/33 | 81 | 443 |  |
| 58 | open product from saved rates | 45 | -14 |  |  | 447 |  |
| 59 | remove saved rate | 40 | -13 | 22/42 | 65 | 447 |  |
| 60 | leave removed product | 43 | -6 | 8/11 | 61 | 446 |  |
| 61 | follow browse rates recovery | 47 | -12 | 14/24 | 77 | 452 |  |
| 62 | start compare from rates | 47 | -2425 |  |  | 460 |  |
| 63 | enter selection mode | 41 | -11 | 8/13 | 57 | 466 |  |
| 64 | select first comparison rate | 40 | -15 | 9/14 | 48 | 462 |  |
| 65 | select second comparison rate | 39 | -16 | 10/16 | 61 | 465 |  |
| 66 | open two-rate comparison | 40 | -21 | 19/29 | 150 | 487 |  |
| 67 | return from two-rate comparison | 43 | -21 | 20/28 | 97 | 487 |  |
| 68 | open savings profile | 48 | -13 | 16/25 | 85 | 488 |  |
| 69 | open savings features | 54 | -18 | 23/27 | 300 | 487 |  |
| 70 | require Card access | 52 | +5 | 12/14 | 93 | 493 |  |
| 71 | require PayID | 51 | +3 |  |  | 493 |  |
| 72 | require Unlimited transactions | 44 | -31 | 20/25 | 89 | 521 |  |
| 73 | require Bill payment | 43 | -16 |  |  | 526 |  |
| 74 | save four savings features | 40 | -25 | 19/26 | 105 | 529 |  |
| 75 | open savings rate kinds | 39 | -20 |  |  | 526 |  |
| 76 | choose ongoing savings | 41 | -20 | 42/54 | 150 | 540 |  |
| 77 | reconcile saved savings matches | 2232 | -2470 | 34/53 | 77 | 541 |  |
| 78 | narrow saved accounts to an empty search | 4947 | -682 | 88/101 | 150 | 545 | UI assertion failed: missing ["No matching products"], still visible [] |
| 79 | restore audit profile | 105 | +49 | 40/53 | 57 | 544 | 1 errors |
| 80 | clear audit requirements | 42 | -14 | 32/56 | 77 | 560 |  |
| 81 | leave savings profile | 49 | -13 |  |  | 546 |  |

## Errors

### 1 open app
```
12-05 12:37:28.793 E/australianrates( 5006): Not starting debugger since process cannot load the jdwp agent.
12-05 12:37:30.079 E/unknown:ReactNative( 5006): Tried to remove non-existent frame callback
12-05 12:37:30.208 E/unknown:SurfaceMountingManager( 5006): Stopping surface [1]
12-05 12:37:30.218 E/unknown:IntBufferBatchMountItem( 5006): Skipping batch of MountItems; was stopped [1].
12-05 12:37:30.224 E/unknown:SurfaceMountingManager( 5006): Surface [1] was stopped on SurfaceMountingManager.
```

### 50 verify fixed was not applied
```
12-05 12:46:53.248 E/FrameTracker( 5006): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 open unsaved rate
```
12-05 12:47:06.131 E/FrameTracker( 5006): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:47:07.622 E/ImeBackDispatcher( 5006): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 81820535
```

### 54 save a rate
```
12-05 12:47:18.073 E/FrameTracker( 5006): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 56 restart with a saved rate
```
12-05 12:47:26.936 E/australianrates(12902): Not starting debugger since process cannot load the jdwp agent.
12-05 12:47:32.728 E/SurfaceSyncGroup(12902): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 12:47:32.728 E/SurfaceSyncGroup(12902): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 79 restore audit profile
```
12-05 12:51:26.873 E/FrameTracker(12902): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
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
Direct bank CDR product checks: read 331, bank response unavailable 16, register brand unresolved 2
CDR values within rate type and published term: value present 4852, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

