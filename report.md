# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 5 broken, 10 friction, 5 slower**

- Broken: "open market" failed: UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible []
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "back from bank response" failed: Back destination was not observed
- Broken: "back from rba" failed: Back destination was not observed
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll lenders"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Bill payment"
- Friction: No reaction for at least 4.4 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "expand eligibility" content 0.0 s to 2.4 s
- Slower: Dropped frames 44% to 61% on "leave saved product"
- Slower: "open product from saved rates" content 5.0 s to 7.9 s
- Slower: "save four savings features" content 0.0 s to 2.3 s
- Slower: "open savings rate kinds" reaction from 2.5 s to at least 4.4 s

**Initial Rates readiness:** 74.5 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 82 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 7
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52901 | +49152 | 1137/1683 | 81 | 485 | 1 UI dump failures; 1 errors; start 3914ms |
| 2 | scroll rates 1 | 3988 | +3180 | 34/54 | 73 | 608 | boot js-start 67685, layout-mounted 68132, cache-read 68312, hydrated 68514, splash-hide 68689, manifest 69613, resolved 70453, core-fetched 81032, core-saved 83021, pricing-wait-suitability 83894, search-index-idle 83894, details-start 84968, details-fetched 100616, rows-prepared 110486, detail-filters-idle 110486, leading-requested 110486, last-pricing 110486, suitability-built 111502, post-refresh-wait 115024, leading-scoped 126449, leading-page 126450, refresh-done 140862, pricing-ready 141665, last-rows 141665, rates-ready 142147, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 233, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26987, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 180, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 27 |
| 3 | scroll rates 2 | 780 | -34 | 19/30 | 150 | 680 |  |
| 4 | scroll rates back | 744 | +32 |  |  | 533 |  |
| 5 | open product | 37 | -60 | 16/27 | 77 | 542 |  |
| 6 | scroll product | 768 | -13 | 54/83 | 73 | 618 |  |
| 7 | expand visible fees | 33 | -10 | 11/16 | 65 | 654 |  |
| 8 | expand product facts | 55 | +14 | 88/158 | 77 | 660 |  |
| 9 | scroll product fees | 695 | -71 | 12/26 | 57 | 670 |  |
| 10 | scroll product eligibility | 707 | -39 | 30/56 | 81 | 694 |  |
| 11 | expand eligibility | 39 | +25 | 9/15 | 61 | 664 |  |
| 12 | expand constraints | 32 | -6 | 34/68 | 77 | 660 |  |
| 13 | scroll product sources | 799 | +21 | 26/50 | 85 | 665 |  |
| 14 | back to rates | 41 | 0 | 15/25 | 65 | 663 |  |
| 15 | open lenders | 40 | +1 | 21/24 | 200 | 671 |  |
| 16 | scroll lenders | 841 | +34 | 23/24 | 133 | 669 |  |
| 17 | back from lenders | 39 | +2 | 9/10 | 200 | 668 |  |
| 18 | switch to savings and see a priced account | 35 | -20 | 38/56 | 81 | 679 |  |
| 19 | switch to term deposits and see a priced offer | 35 | -10 | 48/70 | 81 | 685 |  |
| 20 | switch to home loans | 36 | -3 | 14/31 | 48 | 696 |  |
| 21 | open filters | 33 | -19 | 21/24 | 125 | 697 |  |
| 22 | close filters | 30 | -9 | 7/9 | 150 | 695 |  |
| 23 | open market | 32 | -16 | 16/30 | 61 | 698 | UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible [] |
| 24 | open bank response | 39 |  | 18/35 | 73 | 706 |  |
| 25 | back from bank response | 22320 |  | 12/23 | 69 | 702 | no settle; 1 UI dump failures; Back destination was not observed |
| 26 | open rba | 2692 | +142 | 79/106 | 65 | 719 |  |
| 27 | scroll rba | 728 | -37 | 30/57 | 65 | 713 |  |
| 28 | back from rba | 22297 | +22260 | 10/21 | 48 | 713 | no settle; 1 UI dump failures; Back destination was not observed |
| 29 | scroll market | 790 | -31 | 28/47 | 65 | 711 |  |
| 30 | open saved | 31 | -11 | 14/25 | 81 | 715 |  |
| 31 | return to rates | 37 | -10 | 16/37 | 65 | 717 |  |
| 32 | verify Income Plus rate history | 54 | +3 | 13/23 | 77 | 724 |  |
| 33 | start category switch | 38 | -7 | 13/24 | 65 | 726 |  |
| 34 | open term deposits | 35 | -4 | 15/30 | 61 | 739 |  |
| 35 | verify term deposit rates | 747 | -25 | 34/59 | 69 | 739 |  |
| 36 | inspect term deposit quote | 37 | -7 | 18/31 | 65 | 743 |  |
| 37 | return from term deposit quote | 39 | -1 | 14/25 | 69 | 740 |  |
| 38 | restore home loans | 36 | -5 | 14/29 | 57 | 754 |  |
| 39 | start search from rates | 36 | -22 |  |  | 749 |  |
| 40 | open savings search | 47 | +9 | 16/27 | 61 | 761 |  |
| 41 | inspect savings quote | 34 | -6 | 16/29 | 61 | 760 |  |
| 42 | return from savings quote | 42 | +1 | 13/26 | 69 | 757 |  |
| 43 | search Macquarie | 3293 | +1353 | 91/104 | 150 | 780 | 1 errors |
| 44 | verify Macquarie result | 13 | -2 | 15/15 | 16 | 773 |  |
| 45 | clear query and restore results | 40 | 0 | 34/43 | 121 | 787 |  |
| 46 | return from savings search | 35 | -6 | 30/40 | 69 | 798 |  |
| 47 | start filter rollback | 40 | 0 | 10/15 | 16 | 789 |  |
| 48 | open mortgage filter draft | 35 | -5 | 25/30 | 150 | 795 |  |
| 49 | select fixed in draft | 34 | -4 | 11/13 | 101 | 796 |  |
| 50 | discard unsaved filter draft | 31 | -5 | 10/13 | 150 | 797 |  |
| 51 | verify fixed was not applied | 31 | -7 | 26/31 | 250 | 804 | 1 errors |
| 52 | close verified filter draft | 39 | +2 | 11/13 | 101 | 804 |  |
| 53 | start save from rates | 38 | -9 | 13/15 | 16 | 802 |  |
| 54 | open unsaved rate | 38 | -16 | 19/31 | 85 | 816 | 2 errors |
| 55 | save a rate | 32 | -9 | 7/15 | 44 | 812 | 1 errors |
| 56 | leave saved product | 34 | -2 | 14/23 | 77 | 817 |  |
| 57 | restart with a saved rate | 15517 | +385 | 242/369 | 77 | 357 | 1 errors; start 6004ms; boot js-start 679290, layout-mounted 679831, hydrated 680090, cache-read 681153, core-ready 681804, rows-prepared 681942, search-index-idle 681942, detail-filters-idle 681942, leading-requested 681942, last-pricing 681942, splash-hide 681943, manifest 684453, resolved 685233, leading-scoped 686643, leading-page 686643, pricing-ready 687212, last-rows 687212, rates-ready 690056, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 65, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4345, filter-runs 3, filter-rows 50434, filter-yields 11, filter-cancels 1, filter-ms 755, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 26 |
| 58 | verify saved rate after restart | 43 | +8 | 21/33 | 73 | 443 |  |
| 59 | open product from saved rates | 4390 | +2159 | 13/29 | 73 | 453 |  |
| 60 | remove saved rate | 36 | -5 | 6/15 | 53 | 446 |  |
| 61 | leave removed product | 36 | -9 | 5/10 | 73 | 445 |  |
| 62 | follow browse rates recovery | 36 | +1 | 14/30 | 73 | 451 |  |
| 63 | start compare from rates | 50 | +1 |  |  | 459 |  |
| 64 | enter selection mode | 35 | -3 | 7/14 | 57 | 462 |  |
| 65 | select first comparison rate | 34 | -5 | 7/13 | 44 | 460 |  |
| 66 | select second comparison rate | 31 | -6 | 11/18 | 48 | 466 |  |
| 67 | open two-rate comparison | 46 | +12 | 22/33 | 150 | 488 |  |
| 68 | return from two-rate comparison | 39 | +2 | 19/30 | 93 | 489 |  |
| 69 | open savings profile | 46 | 0 | 13/25 | 65 | 489 |  |
| 70 | open savings features | 31 | -8 | 18/24 | 200 | 488 |  |
| 71 | require Card access | 34 | -11 | 13/14 | 65 | 489 |  |
| 72 | require PayID | 37 | +2 |  |  | 495 |  |
| 73 | require Unlimited transactions | 35 | -6 | 21/30 | 85 | 523 |  |
| 74 | require Bill payment | 45 | -4374 |  |  | 529 |  |
| 75 | save four savings features | 32 | -3 | 23/29 | 97 | 528 |  |
| 76 | open savings rate kinds | 50 | +13 |  |  | 529 |  |
| 77 | choose ongoing savings | 38 | -5 | 40/49 | 150 | 540 |  |
| 78 | reconcile saved savings matches | 2217 | -2285 | 29/55 | 69 | 546 |  |
| 79 | narrow saved accounts to an empty search | 4123 | -547 | 79/91 | 150 | 545 | UI assertion failed: missing ["No matching products"], still visible [] |
| 80 | restore audit profile | 104 | -3 | 42/56 | 48 | 546 | 1 errors |
| 81 | clear audit requirements | 38 | -11 | 31/61 | 65 | 558 |  |
| 82 | leave savings profile | 49 | -6 |  |  | 558 |  |

## Errors

### 1 open app
```
12-05 12:12:46.538 E/australianrates( 4866): Not starting debugger since process cannot load the jdwp agent.
```

### 43 search Macquarie
```
12-05 12:21:23.284 E/FrameTracker( 4866): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-05 12:22:25.827 E/FrameTracker( 4866): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 12:22:38.482 E/FrameTracker( 4866): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:22:39.407 E/ImeBackDispatcher( 4866): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 147037765
```

### 55 save a rate
```
12-05 12:22:49.978 E/FrameTracker( 4866): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 57 restart with a saved rate
```
12-05 12:22:58.172 E/australianrates(13530): Not starting debugger since process cannot load the jdwp agent.
```

### 80 restore audit profile
```
12-05 12:26:34.842 E/FrameTracker(13530): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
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
Direct bank CDR product checks: read 332, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4888, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

