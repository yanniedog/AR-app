# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 6 broken, 7 friction, 4 slower**

- Broken: "open market" failed: UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible []
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "back from bank response" failed: Back destination was not observed
- Broken: "back from rba" failed: Back destination was not observed
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.3 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.7 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: "back to rates" content 2.4 s to 7.7 s
- Slower: "start compare from rates" content 0.1 s to 4.4 s
- Slower: Dropped frames 63% to 82% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.4 s

**Initial Rates readiness:** 108.5 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 74 steps | crashes 0 | step failures 5 | settle timeouts 2 | steps with JS/native errors 7
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54531 | -118 | 1749/2366 | 85 | 494 | 1 UI dump failures; 1 errors; start 4325ms |
| 2 | scroll rates 1 | 6196 | +2016 | 29/43 | 93 | 706 | boot js-start 87881, layout-mounted 88263, cache-read 88427, hydrated 88580, splash-hide 88759, manifest 90364, resolved 91117, core-fetched 103346, core-saved 104682, pricing-wait-suitability 105646, search-index-idle 105652, details-start 106258, details-fetched 136362, rows-prepared 156251, detail-filters-idle 156251, leading-requested 156251, last-pricing 156251, suitability-built 159772, post-refresh-wait 161611, leading-scoped 176518, leading-page 176518, refresh-done 192901, pricing-ready 195521, last-rows 195521, rates-ready 196331, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 300, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 37107, filter-runs 2, filter-rows 37686, filter-yields 15, filter-ms 353, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 76 |
| 3 | scroll rates 2 | 754 | -105 | 18/27 | 85 | 644 |  |
| 4 | scroll rates back | 698 | -7 |  |  | 552 |  |
| 5 | open product | 42 | -96 | 15/27 | 81 | 559 |  |
| 6 | scroll product | 762 | -31 | 58/80 | 73 | 645 |  |
| 7 | expand visible fees | 52 | -36 | 9/15 | 48 | 634 |  |
| 8 | expand product facts | 39 | -12 | 92/148 | 81 | 674 |  |
| 9 | scroll product fees | 819 | +100 | 31/52 | 77 | 660 |  |
| 10 | scroll product eligibility | 830 | +26 | 33/55 | 81 | 660 |  |
| 11 | expand eligibility | 50 | +3 | 11/15 | 57 | 633 |  |
| 12 | expand constraints | 50 | -10 | 10/16 | 65 | 633 |  |
| 13 | scroll product sources | 799 | -106 | 24/35 | 73 | 635 |  |
| 14 | back to rates | 4645 | +4594 | 17/23 | 61 | 640 |  |
| 15 | open lenders | 47 | 0 | 18/21 | 250 | 639 |  |
| 16 | scroll lenders | 893 | +34 | 22/23 | 133 | 637 |  |
| 17 | back from lenders | 37 | -7 | 7/9 | 150 | 637 |  |
| 18 | switch to savings and see a priced account | 44 | -9 | 59/74 | 97 | 648 |  |
| 19 | switch to term deposits and see a priced offer | 43 | -23 | 76/104 | 81 | 655 |  |
| 20 | switch to home loans | 41 | -51 | 16/29 | 57 | 667 |  |
| 21 | open filters | 50 | -3 | 24/27 | 150 | 665 |  |
| 22 | close filters | 44 | -7 | 7/9 | 200 | 663 |  |
| 23 | open market | 40 | -13 | 17/32 | 61 | 666 | UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible [] |
| 24 | open bank response | 39 |  | 30/41 | 77 | 674 |  |
| 25 | back from bank response | 22353 |  | 15/24 | 61 | 670 | no settle; 1 UI dump failures; Back destination was not observed |
| 26 | open rba | 2678 | -461 | 64/78 | 69 | 688 |  |
| 27 | scroll rba | 790 | -12 | 29/52 | 69 | 680 |  |
| 28 | back from rba | 22317 | +22261 | 11/19 | 61 | 681 | no settle; 1 UI dump failures; Back destination was not observed |
| 29 | scroll market | 832 | +60 | 31/44 | 77 | 679 |  |
| 30 | open saved | 56 | +7 | 18/26 | 73 | 682 |  |
| 31 | return to rates | 55 | +4 | 16/32 | 73 | 683 |  |
| 32 | verify Income Plus rate history | 61 | +4 | 17/28 | 61 | 695 |  |
| 33 | start category switch | 71 | +18 | 15/22 | 89 | 698 |  |
| 34 | open term deposits | 56 | -4 | 13/27 | 57 | 717 |  |
| 35 | verify term deposit rates | 744 | -59 | 22/32 | 69 | 715 |  |
| 36 | inspect term deposit quote | 47 | -4 | 14/28 | 77 | 727 |  |
| 37 | return from term deposit quote | 47 | -2 | 14/24 | 69 | 727 |  |
| 38 | restore home loans | 50 | -7 | 14/29 | 65 | 755 |  |
| 39 | start search from rates | 44 | -14 |  |  | 751 |  |
| 40 | open savings search | 57 | +7 | 17/29 | 57 | 767 |  |
| 41 | inspect savings quote | 39 | -12 | 20/28 | 81 | 774 |  |
| 42 | return from savings quote | 41 | -13 | 12/23 | 61 | 775 |  |
| 43 | search Macquarie | 2985 | +97 | 82/92 | 150 | 816 | 1 errors |
| 44 | verify Macquarie result | 15 | -3 | 12/16 | 16 | 801 |  |
| 45 | clear query and restore results | 40 | -9 | 34/42 | 150 | 819 |  |
| 46 | return from savings search | 42 | -9 | 29/40 | 89 | 752 |  |
| 47 | start filter rollback | 58 | +3 | 13/16 | 26 | 743 |  |
| 48 | open mortgage filter draft | 38 | -7 | 25/27 | 150 | 748 |  |
| 49 | select fixed in draft | 42 | -3 | 12/14 | 101 | 747 |  |
| 50 | discard unsaved filter draft | 37 | -16 | 10/13 | 109 | 748 |  |
| 51 | verify fixed was not applied | 41 | -6 | 24/26 | 250 | 751 | 1 errors |
| 52 | close verified filter draft | 38 | -6 | 11/13 | 89 | 750 |  |
| 53 | start save from rates | 59 | -2 | 11/16 | 16 | 748 |  |
| 54 | open unsaved rate | 49 | -27 | 19/28 | 121 | 755 | 2 errors |
| 55 | save a rate | 49 | +4 | 8/15 | 69 | 750 | 1 errors |
| 56 | leave saved product | 41 | -8 | 16/23 | 77 | 752 |  |
| 57 | restart with a saved rate | 17557 | +14 | 316/426 | 85 | 347 | 3 errors; start 6443ms; boot js-start 756790, layout-mounted 757170, hydrated 757406, cache-read 758923, core-ready 759770, rows-prepared 759963, search-index-idle 759963, detail-filters-idle 759963, leading-requested 759963, last-pricing 759963, splash-hide 759966, manifest 762730, resolved 763934, leading-scoped 765293, leading-page 765293, pricing-ready 769418, last-rows 769418, rates-ready 769768, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 84, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 6149, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 215, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 50 |
| 58 | verify saved rate after restart | 47 | -5 | 19/32 | 85 | 423 |  |
| 59 | open product from saved rates | 37 | -9 |  |  | 418 |  |
| 60 | remove saved rate | 41 | -41 | 25/44 | 65 | 423 |  |
| 61 | leave removed product | 38 | -9 | 7/11 | 65 | 424 |  |
| 62 | follow browse rates recovery | 36 | -58 | 17/28 | 125 | 431 |  |
| 63 | start compare from rates | 2268 | +2204 | 2/2 | 32 | 477 |  |
| 64 | enter selection mode | 47 | +2 | 8/12 | 69 | 478 |  |
| 65 | select first comparison rate | 39 | -12 | 9/15 | 48 | 464 |  |
| 66 | select second comparison rate | 36 | -8 | 9/15 | 61 | 466 |  |
| 67 | open two-rate comparison | 57 | +8 | 19/31 | 117 | 481 |  |
| 68 | return from two-rate comparison | 37 | -17 | 19/27 | 113 | 479 |  |
| 69 | open savings profile | 58 | +2 | 17/24 | 69 | 478 |  |
| 70 | open savings features | 37 | -10 | 22/23 | 300 | 476 |  |
| 71 | require Card access | 46 | -1 | 10/14 | 77 | 505 |  |
| 72 | require PayID | 44 | -18 |  |  | 509 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 73 | restore audit profile | 58 | -49 | 14/16 | 97 | 507 | 13 errors |
| 74 | clear audit requirements | 15 | -29 | 46/56 | 109 | 508 | not found: {"contains":"Clear all saved requirements"} |

## Errors

### 1 open app
```
12-05 11:02:27.775 E/australianrates( 5056): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-05 11:11:57.730 E/FrameTracker( 5056): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-05 11:13:02.981 E/FrameTracker( 5056): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 11:13:16.055 E/FrameTracker( 5056): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 11:13:17.706 E/ImeBackDispatcher( 5056): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 200796910
```

### 55 save a rate
```
12-05 11:13:28.197 E/FrameTracker( 5056): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 57 restart with a saved rate
```
12-05 11:13:37.161 E/australianrates(13461): Not starting debugger since process cannot load the jdwp agent.
12-05 11:13:43.463 E/SurfaceSyncGroup(13461): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 11:13:43.469 E/SurfaceSyncGroup(13461): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 73 restore audit profile
```
12-05 11:16:24.106 E/ReactNativeJS(13461): [AR error] app-update: check failed: APK manifest request timed out after 5000 ms
12-05 11:16:24.107 E/unknown:ReactNative(13461): ?anon_0_@1:2772508
12-05 11:16:24.107 E/unknown:ReactNative(13461): SyntheticError@1:163572
12-05 11:16:24.107 E/unknown:ReactNative(13461): Wrapper@1:164087
12-05 11:16:24.107 E/unknown:ReactNative(13461): _callSuper@1:148960
12-05 11:16:24.107 E/unknown:ReactNative(13461): _construct@1:164435
12-05 11:16:24.107 E/unknown:ReactNative(13461): _next@1:595425
12-05 11:16:24.107 E/unknown:ReactNative(13461): append@1:864500
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 7 / 85 | 7 / 595 |

Visible tier observations: matched 63
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 345, register brand unresolved 2
CDR values within rate type and published term: value present 4979, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

