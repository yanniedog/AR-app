# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.491: 5 broken, 7 friction, 6 slower**

- Broken: "open market" failed: UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible []
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "back from bank response" failed: Back destination was not observed
- Broken: "back from rba" failed: Back destination was not observed
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.4 s after "scroll rates back"
- Friction: No reaction for at least 6.2 s after "start search from rates"
- Friction: No reaction for at least 6.1 s after "start filter rollback"
- Friction: No reaction for at least 5.3 s after "start save from rates"
- Friction: No reaction for at least 6.0 s after "start compare from rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Slower: "open lenders" content 0.0 s to 2.9 s
- Slower: "open product from saved rates" content 0.0 s to 4.5 s
- Slower: "require Bill payment" content 0.0 s to 7.1 s
- Slower: "save four savings features" reaction from 2.3 s to at least 4.4 s
- Slower: "open savings rate kinds" content 0.0 s to 2.4 s
- Slower: "leave savings profile" content 0.0 s to 11.8 s

**Initial Rates readiness:** 43.2 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 82 steps | crashes 0 | step failures 4 | settle timeouts 2 | steps with JS/native errors 9
Baseline 1.0.491

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3743 | -50429 | 613/1098 | 69 | 486 | 1 errors; start 3534ms |
| 2 | scroll rates 1 | 876 | -23 | 32/61 | 61 | 484 | boot js-start 75279, layout-mounted 75467, cache-read 75654, hydrated 76007, splash-hide 76007, manifest 76884, resolved 77469, core-fetched 86200, core-saved 87233, pricing-wait-suitability 87570, search-index-idle 87570, details-start 88025, details-fetched 98736, rows-prepared 105071, detail-filters-idle 105071, leading-requested 105071, last-pricing 105071, suitability-built 105395, post-refresh-wait 106457, leading-scoped 108925, leading-page 108925, pricing-ready 118087, last-rows 118087, rates-ready 118441, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 166, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 11921, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 121, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 18 |
| 3 | scroll rates 2 | 742 | -228 | 20/32 | 48 | 570 |  |
| 4 | scroll rates back | 763 | +65 |  |  | 563 |  |
| 5 | open product | 49 | -2 | 14/29 | 61 | 575 |  |
| 6 | scroll product | 794 | -64 | 46/93 | 69 | 633 |  |
| 7 | expand visible fees | 41 | -2 | 7/18 | 53 | 649 |  |
| 8 | expand product facts | 37 | -16 | 79/202 | 65 | 659 |  |
| 9 | scroll product fees | 775 | -9 | 13/31 | 57 | 648 |  |
| 10 | scroll product eligibility | 732 | -118 | 11/31 | 48 | 651 |  |
| 11 | expand eligibility | 48 | +8 | 6/16 | 32 | 646 |  |
| 12 | expand constraints | 41 | -3 | 27/65 | 65 | 674 |  |
| 13 | scroll product sources | 854 | +74 | 22/41 | 65 | 647 |  |
| 14 | back to rates | 48 | +2 | 12/25 | 61 | 642 |  |
| 15 | open lenders | 50 | +3 | 20/24 | 150 | 647 |  |
| 16 | scroll lenders | 762 | -197 | 18/25 | 117 | 644 |  |
| 17 | back from lenders | 43 | +3 | 6/9 | 109 | 650 |  |
| 18 | switch to savings and see a priced account | 57 | +15 | 30/59 | 69 | 658 |  |
| 19 | switch to term deposits and see a priced offer | 50 | -6 | 58/111 | 65 | 668 |  |
| 20 | switch to home loans | 58 | +12 | 12/30 | 53 | 694 |  |
| 21 | open filters | 46 | +2 | 22/27 | 150 | 693 |  |
| 22 | close filters | 42 | +2 | 6/9 | 97 | 693 |  |
| 23 | open market | 41 | -23 | 17/30 | 61 | 698 | UI assertion failed: missing [{"label":"Hide 30-day movers"}], still visible [] |
| 24 | open bank response | 45 |  | 20/39 | 73 | 709 |  |
| 25 | back from bank response | 22352 |  | 13/26 | 65 | 705 | no settle; Back destination was not observed |
| 26 | open rba | 2705 | -356 | 52/80 | 61 | 727 |  |
| 27 | scroll rba | 740 | -5 | 28/58 | 61 | 720 |  |
| 28 | back from rba | 22350 | +22308 | 9/21 | 48 | 722 | no settle; 1 UI dump failures; Back destination was not observed |
| 29 | scroll market | 757 | -48 | 25/48 | 65 | 720 |  |
| 30 | open saved | 44 | +3 | 11/18 | 69 | 725 |  |
| 31 | return to rates | 36 | -13 | 16/34 | 57 | 729 |  |
| 32 | verify Income Plus rate history | 7739 | +7673 | 16/31 | 65 | 747 |  |
| 33 | start category switch | 44 | -11 | 16/28 | 73 | 759 |  |
| 34 | open term deposits | 47 | -5 | 14/27 | 61 | 776 |  |
| 35 | verify term deposit rates | 730 | -90 | 16/33 | 57 | 774 |  |
| 36 | inspect term deposit quote | 44 | -4 | 12/30 | 73 | 787 |  |
| 37 | return from term deposit quote | 39 | -2 | 11/25 | 61 | 789 |  |
| 38 | restore home loans | 39 | -5 | 12/29 | 53 | 761 |  |
| 39 | start search from rates | 46 | -12 | 2/2 | 16 | 745 |  |
| 40 | open savings search | 50 | -38 | 14/30 | 53 | 749 |  |
| 41 | inspect savings quote | 41 | -12 | 12/31 | 61 | 749 |  |
| 42 | return from savings quote | 38 | -14 | 13/25 | 57 | 748 |  |
| 43 | search Macquarie | 1263 | -1230 | 57/71 | 150 | 771 |  |
| 44 | verify Macquarie result | 18 | +2 | 11/16 | 16 | 754 | 1 errors |
| 45 | clear query and restore results | 44 | -4 | 30/37 | 121 | 764 |  |
| 46 | return from savings search | 44 | -29 | 32/42 | 69 | 770 |  |
| 47 | start filter rollback | 47 | -16 | 18/21 | 16 | 791 |  |
| 48 | open mortgage filter draft | 48 | +3 | 23/29 | 121 | 770 |  |
| 49 | select fixed in draft | 46 | -14 | 10/13 | 93 | 772 |  |
| 50 | discard unsaved filter draft | 36 | -11 | 9/13 | 97 | 773 |  |
| 51 | verify fixed was not applied | 36 | -7 | 21/24 | 150 | 777 | 1 errors |
| 52 | close verified filter draft | 37 | +2 | 11/14 | 89 | 776 |  |
| 53 | start save from rates | 50 | +5 | 17/18 | 16 | 785 | 1 errors |
| 54 | open unsaved rate | 39 | +1 | 16/30 | 81 | 782 | 1 errors |
| 55 | save a rate | 44 | +8 | 5/16 | 34 | 779 | 1 errors |
| 56 | leave saved product | 40 | -4 | 9/23 | 53 | 782 |  |
| 57 | restart with a saved rate | 14400 | -3333 | 175/316 | 73 | 381 | 1 errors; start 5784ms; boot js-start 680392, layout-mounted 681121, hydrated 681768, cache-read 682651, core-ready 683209, rows-prepared 683343, search-index-idle 683343, detail-filters-idle 683343, leading-requested 683343, last-pricing 683343, splash-hide 683344, manifest 684987, resolved 686053, leading-scoped 686960, leading-page 686960, pricing-ready 687552, last-rows 687552, rates-ready 690148, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 56, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3819, filter-runs 3, filter-rows 50434, filter-yields 11, filter-cancels 1, filter-ms 970, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 20 |
| 58 | verify saved rate after restart | 47 | -6 | 18/31 | 65 | 440 |  |
| 59 | open product from saved rates | 2238 | +2193 | 18/31 | 81 | 455 |  |
| 60 | remove saved rate | 44 | +4 | 6/15 | 38 | 450 |  |
| 61 | leave removed product | 44 | +1 | 8/11 | 61 | 450 |  |
| 62 | follow browse rates recovery | 42 | -5 | 13/28 | 48 | 457 |  |
| 63 | start compare from rates | 57 | +10 | 1/2 | 16 | 458 |  |
| 64 | enter selection mode | 40 | -1 | 6/16 | 48 | 460 |  |
| 65 | select first comparison rate | 44 | +4 | 7/14 | 48 | 456 |  |
| 66 | select second comparison rate | 51 | +12 | 6/14 | 53 | 459 |  |
| 67 | open two-rate comparison | 54 | +14 | 22/31 | 117 | 474 |  |
| 68 | return from two-rate comparison | 41 | -2 | 17/33 | 85 | 474 |  |
| 69 | open savings profile | 43 | -5 | 15/26 | 57 | 478 |  |
| 70 | open savings features | 35 | -19 | 22/26 | 300 | 471 |  |
| 71 | require Card access | 39 | -13 | 13/16 | 125 | 499 |  |
| 72 | require PayID | 42 | -9 | 12/14 | 81 | 499 |  |
| 73 | require Unlimited transactions | 46 | +2 | 13/15 | 77 | 525 |  |
| 74 | require Bill payment | 4548 | +4505 | 11/16 | 81 | 525 |  |
| 75 | save four savings features | 39 | -1 |  |  | 533 |  |
| 76 | open savings rate kinds | 45 | +6 | 32/42 | 150 | 529 |  |
| 77 | choose ongoing savings | 34 | -7 | 15/21 | 93 | 548 |  |
| 78 | reconcile saved savings matches | 4446 | +2214 | 23/45 | 61 | 561 |  |
| 79 | narrow saved accounts to an empty search | 4827 | -120 | 97/128 | 113 | 557 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 80 | restore audit profile | 94 | -11 | 37/55 | 46 | 557 | 1 errors |
| 81 | clear audit requirements | 46 | +4 | 28/68 | 53 | 560 |  |
| 82 | leave savings profile | 14148 | +14099 | 90/171 | 65 | 583 |  |

## Errors

### 1 open app
```
12-05 13:06:15.886 E/australianrates( 5046): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-05 13:14:45.140 E/FrameTracker( 5046): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-05 13:15:47.690 E/FrameTracker( 5046): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 53 start save from rates
```
12-05 13:15:59.891 E/FrameTracker( 5046): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-05 13:16:01.911 E/ImeBackDispatcher( 5046): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 234953021
```

### 55 save a rate
```
12-05 13:16:12.420 E/FrameTracker( 5046): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 57 restart with a saved rate
```
12-05 13:16:21.122 E/australianrates(13517): Not starting debugger since process cannot load the jdwp agent.
```

### 79 narrow saved accounts to an empty search
```
12-05 13:19:55.100 E/FrameTracker(13517): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 80 restore audit profile
```
12-05 13:19:59.850 E/FrameTracker(13517): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 6 / 85 | 6 / 595 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 7
Direct bank CDR product checks: read 329, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4848, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 382, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

