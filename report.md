# App explorer: 1.0.492 (548)

**Real-use session FAIL vs 1.0.491: 1 broken, 9 friction, 35 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "start search from rates"
- Friction: No reaction for at least 4.8 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.6 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "open app" content 3.8 s to 80.5 s
- Slower: "open app" reaction from 31.4 s to 80.5 s
- Slower: Dropped frames 52% to 75% on "scroll rates 1"
- Slower: "scroll rates 1" content 0.8 s to 4.0 s
- Slower: "scroll rates 2" content 0.7 s to 3.6 s
- Slower: "open product" content 0.0 s to 2.8 s
- Slower: "scroll product" content 0.7 s to 3.3 s
- Slower: "expand visible fees" content 0.0 s to 2.5 s
- Slower: Dropped frames 41% to 62% on "expand product facts"
- Slower: "expand product facts" content 0.0 s to 2.5 s
- Slower: "scroll product fees" content 0.7 s to 3.1 s
- Slower: "scroll product eligibility" content 0.7 s to 3.2 s
- Slower: "expand eligibility" content 0.0 s to 2.5 s
- Slower: "expand constraints" content 0.0 s to 2.5 s
- Slower: "scroll product sources" content 0.8 s to 3.2 s
- Slower: "open lenders" content 0.0 s to 3.5 s
- Slower: "back from lenders" content 0.0 s to 2.6 s
- Slower: "switch to savings and see a priced account" content 0.0 s to 4.5 s
- Slower: "switch to term deposits and see a priced offer" content 0.0 s to 5.4 s
- Slower: "switch to home loans" content 0.0 s to 3.1 s
- Slower: "open filters" content 0.0 s to 2.9 s
- Slower: "open market" content 0.0 s to 3.2 s
- Slower: "open rba" content 0.0 s to 2.6 s
- Slower: "scroll rba" content 0.9 s to 3.0 s
- Slower: "scroll market" content 0.9 s to 3.1 s
- Slower: "open saved" content 0.0 s to 2.9 s
- Slower: "return to rates" content 0.0 s to 2.8 s
- Slower: "search Macquarie" content 5.3 s to 9.5 s
- Slower: Dropped frames 56% to 73% on "follow browse rates recovery"
- Slower: "start compare from rates" content 0.1 s to 4.4 s
- Slower: Dropped frames 45% to 64% on "open savings profile"
- Slower: "save four savings features" content 0.0 s to 2.6 s
- Slower: "open savings rate kinds" reaction from 2.6 s to at least 4.5 s
- Slower: "reconcile saved savings matches" content 3.0 s to 7.7 s
- Slower: Dropped frames 61% to 80% on "restore audit profile"

**Initial Rates readiness:** no complete boot trace captured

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
| 1 | open app | 53391 | +49625 | 1403/1856 | 89 | 505 | 1 UI dump failures; 4 errors; start 3592ms; boot js-start 90297, layout-mounted 90605, cache-read 90804, hydrated 91018, splash-hide 91018, manifest 92528, resolved 93480, core-fetched 101631, load-failed 104124 |
| 2 | scroll rates 1 | 6998 | +6216 | 18/24 | 101 | 725 |  |
| 3 | scroll rates 2 | 841 | +130 | 33/52 | 77 | 493 |  |
| 4 | scroll rates back | 709 | +14 |  |  | 557 |  |
| 5 | open product | 51 | +36 | 15/26 | 77 | 579 |  |
| 6 | scroll product | 912 | +183 | 51/85 | 81 | 652 |  |
| 7 | expand visible fees | 45 | +30 | 12/15 | 81 | 644 |  |
| 8 | expand product facts | 60 | +46 | 106/170 | 81 | 677 |  |
| 9 | scroll product fees | 727 | +4 | 13/27 | 53 | 646 |  |
| 10 | scroll product eligibility | 786 | +80 | 31/52 | 89 | 668 |  |
| 11 | expand eligibility | 44 | +30 | 9/15 | 61 | 642 |  |
| 12 | expand constraints | 48 | +33 | 11/15 | 65 | 641 |  |
| 13 | scroll product sources | 795 | +29 | 21/34 | 93 | 642 |  |
| 14 | back to rates | 2325 | -20001 | 13/23 | 65 | 646 |  |
| 15 | open lenders | 48 | +33 | 20/23 | 250 | 641 |  |
| 16 | scroll lenders | 855 | +11 | 20/22 | 129 | 639 |  |
| 17 | back from lenders | 50 | +8 | 5/6 | 150 | 640 |  |
| 18 | switch to savings and see a priced account | 73 | +60 | 51/73 | 85 | 652 |  |
| 19 | switch to term deposits and see a priced offer | 47 | +33 | 73/99 | 89 | 659 |  |
| 20 | switch to home loans | 49 | +34 | 15/27 | 65 | 672 |  |
| 21 | open filters | 49 | +35 | 17/20 | 200 | 667 |  |
| 22 | close filters | 40 | -22284 | 8/9 | 150 | 666 |  |
| 23 | open market | 52 | +38 | 20/28 | 65 | 669 |  |
| 24 | open rba | 2740 | +2725 | 96/117 | 61 | 684 |  |
| 25 | scroll rba | 728 | -216 | 12/26 | 53 | 678 |  |
| 26 | back from rba | 42 | -22265 | 10/20 | 61 | 678 |  |
| 27 | scroll market | 785 | -146 | 26/42 | 81 | 676 |  |
| 28 | open saved | 48 | +35 | 26/31 | 65 | 678 |  |
| 29 | return to rates | 43 | +30 | 17/31 | 77 | 681 |  |
| 30 | verify Income Plus rate history | 64 | -3766 | 13/22 | 77 | 690 |  |
| 31 | start category switch | 52 | -10902 | 16/24 | 77 | 690 |  |
| 32 | open term deposits | 51 | +8 | 18/29 | 65 | 701 |  |
| 33 | verify term deposit rates | 794 | +57 | 29/53 | 77 | 703 |  |
| 34 | inspect term deposit quote | 50 | +14 | 18/30 | 77 | 711 |  |
| 35 | return from term deposit quote | 48 | +8 | 14/22 | 77 | 713 |  |
| 36 | restore home loans | 42 | -4 | 16/25 | 65 | 736 |  |
| 37 | start search from rates | 54 | +9 |  |  | 735 |  |
| 38 | open savings search | 48 | +2 | 14/27 | 65 | 753 |  |
| 39 | inspect savings quote | 42 | +6 | 18/27 | 89 | 756 |  |
| 40 | return from savings quote | 46 | +5 | 14/23 | 65 | 757 |  |
| 41 | search Macquarie | 3033 | +1252 | 108/123 | 150 | 788 | 1 errors |
| 42 | verify Macquarie result | 17 | -5 | 14/16 | 23 | 780 |  |
| 43 | clear query and restore results | 49 | +10 | 40/47 | 150 | 799 |  |
| 44 | return from savings search | 50 | +10 | 32/40 | 81 | 796 |  |
| 45 | start filter rollback | 59 | +15 | 15/16 | 16 | 726 |  |
| 46 | open mortgage filter draft | 50 | +11 | 26/30 | 150 | 731 |  |
| 47 | select fixed in draft | 59 | +24 | 12/13 | 150 | 730 |  |
| 48 | discard unsaved filter draft | 44 | +6 | 10/12 | 133 | 732 |  |
| 49 | verify fixed was not applied | 41 | 0 | 19/22 | 150 | 738 | 1 errors |
| 50 | close verified filter draft | 44 | +5 | 12/14 | 117 | 737 |  |
| 51 | start save from rates | 55 | +9 | 14/16 | 36 | 735 |  |
| 52 | open unsaved rate | 42 | +3 | 17/29 | 133 | 742 | 2 errors |
| 53 | save a rate | 48 | +9 | 7/13 | 46 | 739 | 1 errors |
| 54 | leave saved product | 48 | +2 | 16/23 | 97 | 741 |  |
| 55 | restart with a saved rate | 20752 | +8701 | 337/459 | 89 | 342 | 3 errors; start 6151ms; boot js-start 681690, layout-mounted 682261, hydrated 682509, cache-read 683898, core-ready 684706, rows-prepared 684888, search-index-idle 684888, detail-filters-idle 684888, leading-requested 684888, last-pricing 684888, splash-hide 684891, manifest 687421, resolved 688347, leading-scoped 689883, leading-page 689883, pricing-ready 690582, last-rows 690582, rates-ready 694569, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 80, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5135, filter-runs 3, filter-rows 50434, filter-yields 21, filter-cancels 1, filter-ms 1202, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 92 |
| 56 | verify saved rate after restart | 61 | +21 | 20/29 | 101 | 421 |  |
| 57 | open product from saved rates | 47 | -2222 |  |  | 424 |  |
| 58 | remove saved rate | 55 | +7 | 22/40 | 77 | 431 |  |
| 59 | leave removed product | 40 | 0 | 8/11 | 61 | 423 |  |
| 60 | follow browse rates recovery | 40 | +1 | 16/22 | 89 | 428 |  |
| 61 | start compare from rates | 2292 | +2242 | 2/2 | 17 | 460 |  |
| 62 | enter selection mode | 60 | +20 | 10/13 | 65 | 476 |  |
| 63 | select first comparison rate | 42 | +4 | 8/15 | 53 | 463 |  |
| 64 | select second comparison rate | 57 | +18 | 10/12 | 69 | 465 |  |
| 65 | open two-rate comparison | 58 | +18 | 22/32 | 150 | 478 |  |
| 66 | return from two-rate comparison | 44 | +7 | 21/27 | 121 | 476 |  |
| 67 | open savings profile | 51 | -25 | 16/25 | 93 | 475 |  |
| 68 | open savings features | 38 | -8 | 22/23 | 350 | 473 |  |
| 69 | require Card access | 40 | -11 | 11/14 | 81 | 509 |  |
| 70 | require PayID | 41 | -9 |  |  | 509 |  |
| 71 | require Unlimited transactions | 39 | -1 | 20/30 | 109 | 509 |  |
| 72 | require Bill payment | 48 | -4444 |  |  | 513 |  |
| 73 | save four savings features | 40 | +4 | 26/31 | 101 | 529 |  |
| 74 | open savings rate kinds | 41 | -3 |  |  | 530 |  |
| 75 | choose ongoing savings | 42 | +1 | 47/51 | 150 | 538 |  |
| 76 | reconcile saved savings matches | 4472 | +4409 | 34/52 | 81 | 543 |  |
| 77 | narrow saved accounts to an empty search | 5734 | +1529 | 109/125 | 150 | 549 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 138 | +40 | 44/55 | 65 | 547 | 1 errors |
| 79 | clear audit requirements | 41 | +2 | 30/57 | 69 | 543 |  |
| 80 | leave savings profile | 53 | +9 |  |  | 543 |  |

## Errors

### 1 open app
```
12-05 13:15:09.539 E/australianrates( 5012): Not starting debugger since process cannot load the jdwp agent.
12-05 13:15:22.464 E/unknown:SurfaceMountingManager( 5012): Stopping surface [1]
12-05 13:15:22.470 E/unknown:SurfaceMountingManager( 5012): Surface [1] was stopped on SurfaceMountingManager.
12-05 13:15:22.480 E/unknown:IntBufferBatchMountItem( 5012): Skipping batch of MountItems; was stopped [1].
```

### 41 search Macquarie
```
12-05 13:23:19.914 E/FrameTracker( 5012): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 13:24:27.857 E/FrameTracker( 5012): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 13:24:40.820 E/FrameTracker( 5012): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 13:24:42.281 E/ImeBackDispatcher( 5012): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 10837373
```

### 53 save a rate
```
12-05 13:24:52.805 E/FrameTracker( 5012): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 13:25:01.549 E/australianrates(13065): Not starting debugger since process cannot load the jdwp agent.
12-05 13:25:07.515 E/SurfaceSyncGroup(13065): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 13:25:07.516 E/SurfaceSyncGroup(13065): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 78 restore audit profile
```
12-05 13:29:07.597 E/FrameTracker(13065): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 139 | 12 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 332, bank response unavailable 16, register brand unresolved 2
CDR values within rate type and published term: value present 4884, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

