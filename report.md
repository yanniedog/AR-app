# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 2 broken, 7 friction, 1 slower**

- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.7 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.4 s

**Initial Rates readiness:** 100.1 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode session | 72 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54900 | -52642 | 1570/2157 | 85 | 532 | 1 UI dump failures; 4 errors; start 3644ms |
| 2 | scroll rates 1 | 3910 | +3036 | 36/56 | 85 | 536 | boot js-start 86182, layout-mounted 86483, cache-read 86678, hydrated 86954, splash-hide 86954, manifest 88541, resolved 89397, core-fetched 98563, core-saved 100021, pricing-wait-suitability 100802, search-index-idle 100802, details-start 102101, details-fetched 123760, rows-prepared 153655, detail-filters-idle 153655, leading-requested 153655, last-pricing 153655, suitability-built 154762, post-refresh-wait 157265, leading-scoped 169433, leading-page 169433, refresh-done 183529, pricing-ready 185572, last-rows 185572, rates-ready 186240, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 253, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 29005, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 208, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 88 |
| 3 | scroll rates 2 | 772 | -251 | 23/30 | 89 | 726 |  |
| 4 | scroll rates back | 763 | -1 |  |  | 568 |  |
| 5 | open product | 44 | -4907 | 16/24 | 73 | 580 |  |
| 6 | scroll product | 802 | +52 | 55/80 | 81 | 593 |  |
| 7 | expand visible fees | 39 | -14 | 11/15 | 81 | 670 |  |
| 8 | expand product facts | 47 | -11 | 103/171 | 81 | 658 |  |
| 9 | scroll product fees | 791 | -6 | 29/55 | 77 | 694 |  |
| 10 | scroll product eligibility | 777 | +9 | 26/38 | 89 | 674 |  |
| 11 | expand eligibility | 17 | -10 | 211/277 | 93 | 681 |  |
| 12 | expand constraints | 41 | -21 | 7/16 | 77 | 681 |  |
| 13 | scroll product sources | 896 | +90 | 24/34 | 89 | 683 |  |
| 14 | back to rates | 42 | -19 | 14/23 | 77 | 678 |  |
| 15 | open lenders | 37 | -22 | 21/24 | 250 | 684 |  |
| 16 | scroll lenders | 939 | +87 | 21/21 | 150 | 682 |  |
| 17 | back from lenders | 48 | -5 | 6/8 | 200 | 688 |  |
| 18 | switch to savings and see a priced account | 51 | -77 | 61/83 | 81 | 669 |  |
| 19 | switch to term deposits and see a priced offer | 42 | -43 | 65/97 | 85 | 675 |  |
| 20 | switch to home loans | 74 | +7 | 16/29 | 69 | 683 |  |
| 21 | open filters | 45 | -21 | 23/24 | 113 | 683 |  |
| 22 | close filters | 39 | -12 | 7/9 | 150 | 682 |  |
| 23 | open market | 42 | -33 | 20/29 | 69 | 684 |  |
| 24 | open rba | 2590 | -809 | 69/87 | 65 | 701 |  |
| 25 | scroll rba | 793 | +1 | 31/53 | 73 | 693 |  |
| 26 | back from rba | 51 | -10 | 11/20 | 61 | 693 |  |
| 27 | scroll market | 825 | +89 | 30/43 | 77 | 691 |  |
| 28 | open saved | 43 | -7 | 13/19 | 77 | 694 |  |
| 29 | return to rates | 45 | -16 | 17/31 | 77 | 725 |  |
| 30 | verify Income Plus rate history | 72 | +4 | 13/23 | 73 | 707 |  |
| 31 | start category switch | 57 | -7 | 15/23 | 69 | 708 |  |
| 32 | open term deposits | 88 | -7 | 14/26 | 77 | 717 |  |
| 33 | verify term deposit rates | 760 | -76 | 38/51 | 85 | 718 |  |
| 34 | inspect term deposit quote | 41 | -86 | 16/31 | 61 | 723 |  |
| 35 | return from term deposit quote | 45 | -8 | 14/25 | 69 | 722 |  |
| 36 | restore home loans | 44 | -16 | 17/26 | 65 | 735 |  |
| 37 | start search from rates | 53 | -11 | 1/1 | 16 | 730 |  |
| 38 | open savings search | 52 | -2 | 15/28 | 69 | 742 |  |
| 39 | inspect savings quote | 40 | -19 | 17/27 | 81 | 741 |  |
| 40 | return from savings quote | 48 | -8 | 16/23 | 73 | 739 |  |
| 41 | search Macquarie | 3392 | +1101 | 89/103 | 150 | 763 | 1 errors |
| 42 | verify Macquarie result | 17 | -21 | 14/16 | 16 | 755 |  |
| 43 | clear query and restore results | 46 | -9 | 38/48 | 150 | 769 |  |
| 44 | return from savings search | 52 | -3 | 32/42 | 101 | 778 |  |
| 45 | start filter rollback | 66 | +1 | 15/16 | 16 | 774 |  |
| 46 | open mortgage filter draft | 44 | -16 | 30/31 | 150 | 779 |  |
| 47 | select fixed in draft | 43 | -21 | 11/13 | 105 | 779 |  |
| 48 | discard unsaved filter draft | 43 | -6 | 11/12 | 129 | 781 |  |
| 49 | verify fixed was not applied | 40 | -16 | 26/28 | 250 | 785 | 1 errors |
| 50 | close verified filter draft | 38 | -8 | 11/13 | 105 | 784 |  |
| 51 | start save from rates | 47 | -20 | 16/17 | 34 | 781 |  |
| 52 | open unsaved rate | 42 | -13 | 20/30 | 105 | 789 | 2 errors |
| 53 | save a rate | 55 | -25 | 10/14 | 61 | 788 | 1 errors |
| 54 | leave saved product | 54 | -3 | 15/23 | 77 | 790 |  |
| 55 | restart with a saved rate | 21367 | -857 | 409/543 | 89 | 374 | 1 errors; start 6375ms; boot js-start 707747, layout-mounted 707963, hydrated 708229, cache-read 709617, core-ready 710447, rows-prepared 710658, search-index-idle 710658, detail-filters-idle 710658, leading-requested 710658, last-pricing 710658, splash-hide 710660, manifest 714422, resolved 715411, leading-scoped 718305, leading-page 718305, pricing-ready 722438, last-rows 722438, rates-ready 722811, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 101, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7780, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 217, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 78 |
| 56 | verify saved rate after restart | 51 | -9 | 23/35 | 101 | 427 |  |
| 57 | open product from saved rates | 49 | -10 |  |  | 434 |  |
| 58 | remove saved rate | 45 | -8 | 25/41 | 73 | 439 |  |
| 59 | leave removed product | 48 | -1 | 9/11 | 81 | 438 |  |
| 60 | follow browse rates recovery | 41 | -18 | 14/21 | 77 | 443 |  |
| 61 | start compare from rates | 2331 | -141 | 1/2 | 32 | 454 |  |
| 62 | enter selection mode | 61 | +9 | 9/12 | 65 | 481 |  |
| 63 | select first comparison rate | 52 | -3 | 9/14 | 73 | 476 |  |
| 64 | select second comparison rate | 48 | -7 | 11/14 | 61 | 478 |  |
| 65 | open two-rate comparison | 48 | -13 | 20/29 | 150 | 498 |  |
| 66 | return from two-rate comparison | 46 | -18 | 20/28 | 105 | 502 |  |
| 67 | open savings profile | 50 | -11 | 16/26 | 81 | 501 |  |
| 68 | open savings features | 42 | -30 | 19/22 | 250 | 479 |  |
| 69 | require Card access | 45 | -2 | 11/13 | 89 | 483 |  |
| 70 | require PayID | 41 | -7 |  |  | 482 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 71 | restore audit profile | 63 | +7 | 12/17 | 121 | 519 |  |
| 72 | clear audit requirements | 17 | -39 | 46/58 | 105 | 519 | not found: {"contains":"Clear all saved requirements"} |

## Errors

### 1 open app
```
12-05 12:31:28.864 E/australianrates( 5033): Not starting debugger since process cannot load the jdwp agent.
12-05 12:31:53.619 E/unknown:SurfaceMountingManager( 5033): Stopping surface [1]
12-05 12:31:53.626 E/unknown:SurfaceMountingManager( 5033): Surface [1] was stopped on SurfaceMountingManager.
12-05 12:31:53.643 E/unknown:IntBufferBatchMountItem( 5033): Skipping batch of MountItems; was stopped [1].
```

### 41 search Macquarie
```
12-05 12:40:11.152 E/FrameTracker( 5033): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 12:41:16.662 E/FrameTracker( 5033): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:41:29.429 E/FrameTracker( 5033): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:41:31.062 E/ImeBackDispatcher( 5033): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 46816458
```

### 53 save a rate
```
12-05 12:41:41.527 E/FrameTracker( 5033): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:41:50.457 E/australianrates(13340): Not starting debugger since process cannot load the jdwp agent.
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
Direct bank CDR product checks: read 333, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4892, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

