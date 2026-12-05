# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 1 broken, 9 friction, 3 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.6 s after "start compare from rates"
- Friction: No reaction for at least 4.6 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "open lenders" content 3.2 s to 7.6 s
- Slower: "open product from saved rates" content 0.0 s to 7.5 s
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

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

Mode session | 80 steps | crashes 0 | step failures 1 | settle timeouts 0 | steps with JS/native errors 7
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53730 | -801 | 1159/1720 | 81 | 491 | 1 UI dump failures; 1 errors; start 3485ms |
| 2 | scroll rates 1 | 3774 | -2422 | 39/68 | 69 | 479 | boot js-start 82811, layout-mounted 83098, cache-read 83277, hydrated 83713, splash-hide 83713, manifest 85044, resolved 85922, core-fetched 92917, core-saved 94242, pricing-wait-suitability 95003, search-index-idle 95003, details-start 95994, details-fetched 106909, rows-prepared 121381, detail-filters-idle 121381, leading-requested 121381, last-pricing 121381, suitability-built 129217, post-refresh-wait 131229, leading-scoped 142712, leading-page 142712, refresh-done 154854, pricing-ready 156630, last-rows 156630, rates-ready 157354, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 278, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 30123, filter-runs 2, filter-rows 37686, filter-yields 14, filter-ms 296, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 95 |
| 3 | scroll rates 2 | 841 | +87 | 23/29 | 81 | 642 |  |
| 4 | scroll rates back | 696 | -2 |  |  | 563 |  |
| 5 | open product | 42 | 0 | 12/25 | 73 | 551 |  |
| 6 | scroll product | 752 | -10 | 53/82 | 81 | 644 |  |
| 7 | expand visible fees | 48 | -4 | 8/15 | 48 | 652 |  |
| 8 | expand product facts | 49 | +10 | 100/189 | 77 | 649 |  |
| 9 | scroll product fees | 793 | -26 | 29/56 | 73 | 660 |  |
| 10 | scroll product eligibility | 723 | -107 | 13/29 | 53 | 633 |  |
| 11 | expand eligibility | 44 | -6 | 8/16 | 53 | 629 |  |
| 12 | expand constraints | 39 | -11 | 7/16 | 57 | 628 |  |
| 13 | scroll product sources | 820 | +21 | 22/36 | 77 | 636 |  |
| 14 | back to rates | 46 | -4599 | 15/23 | 61 | 637 |  |
| 15 | open lenders | 4489 | +4442 | 16/23 | 250 | 634 |  |
| 16 | scroll lenders | 744 | -149 | 21/22 | 117 | 634 |  |
| 17 | back from lenders | 38 | +1 | 7/9 | 150 | 634 |  |
| 18 | switch to savings and see a priced account | 46 | +2 | 37/60 | 77 | 646 |  |
| 19 | switch to term deposits and see a priced offer | 45 | +2 | 62/100 | 77 | 654 |  |
| 20 | switch to home loans | 42 | +1 | 13/31 | 48 | 667 |  |
| 21 | open filters | 37 | -13 | 22/27 | 121 | 665 |  |
| 22 | close filters | 37 | -7 | 9/9 | 150 | 663 |  |
| 23 | open market | 37 | -3 | 17/32 | 53 | 665 |  |
| 24 | open rba | 2606 | -72 | 96/121 | 57 | 682 |  |
| 25 | scroll rba | 875 | +85 | 31/56 | 65 | 674 |  |
| 26 | back from rba | 44 | -22273 | 10/21 | 57 | 675 |  |
| 27 | scroll market | 853 | +21 | 29/44 | 65 | 674 |  |
| 28 | open saved | 43 | -13 | 14/28 | 69 | 678 |  |
| 29 | return to rates | 37 | -18 | 18/33 | 65 | 679 |  |
| 30 | verify Income Plus rate history | 56 | -5 | 12/24 | 65 | 687 |  |
| 31 | start category switch | 51 | -20 | 13/24 | 65 | 690 |  |
| 32 | open term deposits | 37 | -19 | 13/29 | 53 | 708 |  |
| 33 | verify term deposit rates | 747 | +3 | 19/29 | 69 | 706 |  |
| 34 | inspect term deposit quote | 40 | -7 | 17/29 | 69 | 717 |  |
| 35 | return from term deposit quote | 43 | -4 | 12/24 | 73 | 718 |  |
| 36 | restore home loans | 45 | -5 | 14/29 | 61 | 746 |  |
| 37 | start search from rates | 49 | +5 |  |  | 743 |  |
| 38 | open savings search | 55 | -2 | 14/28 | 65 | 759 |  |
| 39 | inspect savings quote | 48 | +9 | 16/29 | 65 | 763 |  |
| 40 | return from savings quote | 43 | +2 | 14/25 | 69 | 762 |  |
| 41 | search Macquarie | 2711 | -274 | 94/102 | 150 | 796 | 1 errors |
| 42 | verify Macquarie result | 15 | 0 | 13/16 | 36 | 788 |  |
| 43 | clear query and restore results | 48 | +8 | 54/65 | 133 | 807 |  |
| 44 | return from savings search | 42 | 0 | 29/41 | 89 | 737 |  |
| 45 | start filter rollback | 42 | -16 | 12/15 | 16 | 731 |  |
| 46 | open mortgage filter draft | 38 | 0 | 26/31 | 250 | 737 |  |
| 47 | select fixed in draft | 52 | +10 | 12/14 | 121 | 734 |  |
| 48 | discard unsaved filter draft | 39 | +2 | 11/14 | 69 | 735 |  |
| 49 | verify fixed was not applied | 40 | -1 | 24/30 | 150 | 738 | 1 errors |
| 50 | close verified filter draft | 41 | +3 | 13/14 | 85 | 737 |  |
| 51 | start save from rates | 53 | -6 | 13/16 | 32 | 734 |  |
| 52 | open unsaved rate | 41 | -8 | 18/29 | 133 | 741 | 2 errors |
| 53 | save a rate | 42 | -7 | 10/15 | 53 | 737 | 1 errors |
| 54 | leave saved product | 48 | +7 | 14/24 | 81 | 742 |  |
| 55 | restart with a saved rate | 16374 | -1183 | 255/409 | 77 | 347 | 1 errors; start 6046ms; boot js-start 636974, layout-mounted 637565, hydrated 637760, cache-read 638937, core-ready 639573, rows-prepared 639738, search-index-idle 639738, detail-filters-idle 639738, leading-requested 639738, last-pricing 639738, splash-hide 639740, manifest 641964, resolved 642589, leading-scoped 644495, leading-page 644495, pricing-ready 645172, last-rows 645172, rates-ready 648554, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 76, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 5362, filter-runs 3, filter-rows 50434, filter-yields 12, filter-cancels 1, filter-ms 584, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 46 |
| 56 | verify saved rate after restart | 39 | -8 | 19/33 | 65 | 435 |  |
| 57 | open product from saved rates | 4469 | +4432 | 16/27 | 73 | 438 |  |
| 58 | remove saved rate | 38 | -3 | 8/13 | 48 | 436 |  |
| 59 | leave removed product | 58 | +20 | 6/10 | 65 | 435 |  |
| 60 | follow browse rates recovery | 37 | +1 | 18/29 | 101 | 449 |  |
| 61 | start compare from rates | 50 | -2218 |  |  | 463 |  |
| 62 | enter selection mode | 57 | +10 | 7/13 | 53 | 469 |  |
| 63 | select first comparison rate | 37 | -2 | 10/15 | 65 | 471 |  |
| 64 | select second comparison rate | 40 | +4 | 12/15 | 57 | 476 |  |
| 65 | open two-rate comparison | 47 | -10 | 21/31 | 150 | 498 |  |
| 66 | return from two-rate comparison | 41 | +4 | 19/29 | 105 | 500 |  |
| 67 | open savings profile | 53 | -5 | 15/25 | 85 | 481 |  |
| 68 | open savings features | 47 | +10 | 20/21 | 300 | 478 |  |
| 69 | require Card access | 50 | +4 | 13/16 | 113 | 493 |  |
| 70 | require PayID | 50 | +6 |  |  | 492 |  |
| 71 | require Unlimited transactions | 40 |  | 23/31 | 77 | 533 |  |
| 72 | require Bill payment | 41 |  |  |  | 529 |  |
| 73 | save four savings features | 40 |  | 24/28 | 109 | 536 |  |
| 74 | open savings rate kinds | 47 |  |  |  | 544 |  |
| 75 | choose ongoing savings | 46 |  | 42/50 | 150 | 547 |  |
| 76 | reconcile saved savings matches | 2254 |  | 31/48 | 81 | 542 |  |
| 77 | narrow saved accounts to an empty search | 4851 |  | 86/97 | 150 | 547 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 96 | +38 | 37/56 | 57 | 545 | 1 errors |
| 79 | clear audit requirements | 35 | +20 | 32/54 | 77 | 574 |  |
| 80 | leave savings profile | 44 |  |  |  | 567 |  |

## Errors

### 1 open app
```
12-05 11:44:16.810 E/australianrates( 5037): Not starting debugger since process cannot load the jdwp agent.
```

### 41 search Macquarie
```
12-05 11:51:51.791 E/FrameTracker( 5037): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 11:52:57.379 E/FrameTracker( 5037): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 11:53:10.343 E/FrameTracker( 5037): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 11:53:11.580 E/ImeBackDispatcher( 5037): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 48119869
```

### 53 save a rate
```
12-05 11:53:22.064 E/FrameTracker( 5037): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 11:53:31.174 E/australianrates(12763): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 11:57:15.744 E/FrameTracker(12763): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 7 / 85 | 7 / 595 |

Visible tier observations: matched 57
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 10
Direct bank CDR product checks: read 344, bank response unavailable 1, register brand unresolved 2
CDR values within rate type and published term: value present 4973, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

