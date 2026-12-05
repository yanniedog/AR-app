# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 1 broken, 8 friction, 5 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "start compare from rates"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: Dropped frames 75% to 93% on "verify fixed was not applied"
- Slower: "open product from saved rates" content 0.0 s to 5.0 s
- Slower: "require Bill payment" content 0.0 s to 8.1 s
- Slower: "save four savings features" reaction from 2.4 s to at least 4.4 s
- Slower: "open savings rate kinds" content 0.0 s to 2.5 s

**Initial Rates readiness:** 52.0 s from JS start (at or above the 3 s target) · last blocker: rows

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
| 1 | open app | 3749 | -57148 | 801/1349 | 69 | 494 | 1 errors; start 3574ms |
| 2 | scroll rates 1 | 808 | -62 | 33/60 | 69 | 502 | boot js-start 78071, layout-mounted 78460, cache-read 78636, hydrated 78835, splash-hide 78835, manifest 80137, resolved 80733, core-fetched 90891, core-saved 92488, pricing-wait-suitability 93009, search-index-idle 93009, details-start 93401, details-fetched 106613, rows-prepared 112369, detail-filters-idle 112369, leading-requested 112369, last-pricing 112369, suitability-built 113989, post-refresh-wait 115129, leading-scoped 120254, leading-page 120254, pricing-ready 129555, last-rows 129555, rates-ready 130034, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 199, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 15869, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 171, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 41 |
| 3 | scroll rates 2 | 814 | +17 | 17/31 | 65 | 549 |  |
| 4 | scroll rates back | 712 | -42 |  |  | 534 |  |
| 5 | open product | 97 | -2273 | 14/28 | 73 | 551 |  |
| 6 | scroll product | 781 | -27 | 50/93 | 69 | 638 |  |
| 7 | expand visible fees | 43 | +1 | 7/16 | 48 | 652 |  |
| 8 | expand product facts | 41 | +1 | 88/192 | 69 | 647 |  |
| 9 | scroll product fees | 766 | -41 | 26/62 | 65 | 672 |  |
| 10 | scroll product eligibility | 746 | -13 | 12/31 | 65 | 646 |  |
| 11 | expand eligibility | 14 | -1 | 195/323 | 73 | 643 |  |
| 12 | expand constraints | 38 | -2253 | 7/16 | 57 | 637 |  |
| 13 | scroll product sources | 778 | +17 | 20/38 | 77 | 640 |  |
| 14 | back to rates | 41 | -1 | 13/25 | 57 | 636 |  |
| 15 | open lenders | 39 | -1 | 20/23 | 200 | 642 |  |
| 16 | scroll lenders | 807 | -47 | 23/24 | 121 | 637 |  |
| 17 | back from lenders | 37 | -1 | 7/9 | 125 | 642 |  |
| 18 | switch to savings and see a priced account | 55 | +15 | 33/49 | 81 | 652 |  |
| 19 | switch to term deposits and see a priced offer | 45 | -8 | 51/92 | 73 | 659 |  |
| 20 | switch to home loans | 39 | -7 | 12/31 | 48 | 675 |  |
| 21 | open filters | 52 | +6 | 22/25 | 150 | 670 |  |
| 22 | close filters | 39 | -5 | 7/10 | 200 | 669 |  |
| 23 | open market | 48 | +7 | 19/33 | 61 | 671 |  |
| 24 | open rba | 2550 | -247 | 63/90 | 53 | 686 |  |
| 25 | scroll rba | 765 | -23 | 29/58 | 61 | 680 |  |
| 26 | back from rba | 37 | -4 | 9/20 | 48 | 681 |  |
| 27 | scroll market | 821 | +21 | 25/49 | 65 | 680 |  |
| 28 | open saved | 42 | 0 | 13/23 | 77 | 685 |  |
| 29 | return to rates | 47 | +6 | 17/32 | 65 | 686 |  |
| 30 | verify Income Plus rate history | 51 | -2 | 12/23 | 53 | 694 |  |
| 31 | start category switch | 45 | 0 | 12/24 | 73 | 696 |  |
| 32 | open term deposits | 39 | -7 | 15/32 | 48 | 709 |  |
| 33 | verify term deposit rates | 772 | +5 | 36/59 | 69 | 712 |  |
| 34 | inspect term deposit quote | 44 | +5 | 15/29 | 77 | 720 |  |
| 35 | return from term deposit quote | 40 | +3 | 13/27 | 57 | 720 |  |
| 36 | restore home loans | 41 | -6 | 11/29 | 53 | 749 |  |
| 37 | start search from rates | 58 | +9 |  |  | 743 |  |
| 38 | open savings search | 38 | -4 | 14/30 | 57 | 759 |  |
| 39 | inspect savings quote | 40 | +4 | 14/30 | 77 | 766 |  |
| 40 | return from savings quote | 41 | +1 | 15/24 | 73 | 766 |  |
| 41 | search Macquarie | 1940 | +275 | 60/69 | 150 | 809 |  |
| 42 | verify Macquarie result | 15 | -17 | 9/16 | 16 | 793 | 1 errors |
| 43 | clear query and restore results | 40 | -11 | 27/31 | 125 | 809 |  |
| 44 | return from savings search | 41 | -4 | 28/41 | 77 | 821 |  |
| 45 | start filter rollback | 40 | -149 | 12/16 | 16 | 739 |  |
| 46 | open mortgage filter draft | 40 | 0 | 21/25 | 200 | 744 |  |
| 47 | select fixed in draft | 38 | -1 | 9/13 | 89 | 742 |  |
| 48 | discard unsaved filter draft | 36 | -4 | 13/15 | 97 | 744 |  |
| 49 | verify fixed was not applied | 38 | -2 | 26/28 | 250 | 747 | 1 errors |
| 50 | close verified filter draft | 37 | 0 | 15/15 | 93 | 746 |  |
| 51 | start save from rates | 47 | -10 | 13/16 | 22 | 743 |  |
| 52 | open unsaved rate | 54 | +15 | 16/28 | 97 | 750 | 2 errors |
| 53 | save a rate | 41 | -2 | 8/14 | 53 | 749 | 1 errors |
| 54 | leave saved product | 36 | -8 | 11/25 | 69 | 751 |  |
| 55 | restart with a saved rate | 15132 | -1970 | 225/391 | 73 | 384 | 1 errors; start 5534ms; boot js-start 643955, layout-mounted 644615, hydrated 644861, cache-read 646098, core-ready 646655, rows-prepared 646793, search-index-idle 646793, detail-filters-idle 646793, leading-requested 646793, last-pricing 646793, splash-hide 646794, manifest 649422, resolved 650108, leading-scoped 651774, leading-page 651774, pricing-ready 652351, last-rows 652351, rates-ready 654652, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 69, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 4521, filter-runs 3, filter-rows 50434, filter-yields 9, filter-cancels 1, filter-ms 464, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 20 |
| 56 | verify saved rate after restart | 35 | -20 | 20/36 | 65 | 457 |  |
| 57 | open product from saved rates | 2231 | +2191 | 12/30 | 81 | 459 |  |
| 58 | remove saved rate | 41 | -3 | 6/15 | 38 | 451 |  |
| 59 | leave removed product | 45 | +7 | 7/9 | 85 | 450 |  |
| 60 | follow browse rates recovery | 35 | -2 | 12/30 | 69 | 460 |  |
| 61 | start compare from rates | 49 | -2239 |  |  | 467 |  |
| 62 | enter selection mode | 38 | -1 | 7/14 | 48 | 471 |  |
| 63 | select first comparison rate | 39 | +2 | 7/15 | 57 | 472 |  |
| 64 | select second comparison rate | 37 | -7 | 8/13 | 61 | 477 |  |
| 65 | open two-rate comparison | 34 | -5 | 19/32 | 97 | 499 |  |
| 66 | return from two-rate comparison | 37 | -5 | 18/31 | 81 | 501 |  |
| 67 | open savings profile | 46 | 0 | 10/24 | 69 | 502 |  |
| 68 | open savings features | 39 | +1 | 18/22 | 200 | 500 |  |
| 69 | require Card access | 45 | +8 | 12/13 | 81 | 488 |  |
| 70 | require PayID | 35 | -3 |  |  | 500 |  |
| 71 | require Unlimited transactions | 41 | -4 | 26/31 | 73 | 532 |  |
| 72 | require Bill payment | 4419 | +4381 | 13/15 | 85 | 529 |  |
| 73 | save four savings features | 35 | -6 |  |  | 538 |  |
| 74 | open savings rate kinds | 37 | -7 | 30/39 | 150 | 540 |  |
| 75 | choose ongoing savings | 43 | +4 | 17/21 | 89 | 554 |  |
| 76 | reconcile saved savings matches | 4502 | -104 | 22/43 | 69 | 549 |  |
| 77 | narrow saved accounts to an empty search | 4670 | -885 | 87/109 | 133 | 561 | UI assertion failed: missing ["No matching products"], still visible [] |
| 78 | restore audit profile | 107 | +3 | 38/54 | 57 | 557 | 1 errors |
| 79 | clear audit requirements | 49 | +11 | 26/61 | 61 | 561 |  |
| 80 | leave savings profile | 55 | +9 | 8/9 | 93 | 571 |  |

## Errors

### 1 open app
```
12-05 11:39:57.890 E/australianrates( 5134): Not starting debugger since process cannot load the jdwp agent.
```

### 42 verify Macquarie result
```
12-05 11:47:49.930 E/FrameTracker( 5134): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 11:48:51.194 E/FrameTracker( 5134): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 11:49:03.959 E/FrameTracker( 5134): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 11:49:05.161 E/ImeBackDispatcher( 5134): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 37113146
```

### 53 save a rate
```
12-05 11:49:15.624 E/FrameTracker( 5134): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 11:49:24.720 E/australianrates(13196): Not starting debugger since process cannot load the jdwp agent.
```

### 78 restore audit profile
```
12-05 11:53:03.221 E/FrameTracker(13196): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 10 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 347, register brand unresolved 2
CDR values within rate type and published term: value present 4991, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

