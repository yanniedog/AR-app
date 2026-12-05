# App explorer: 1.0.486 (542)

**Real-use session FAIL vs 1.0.485: 1 broken, 11 friction, 30 slower**

- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 5.5 s after "scroll product sources"
- Friction: No reaction for at least 5.6 s after "scroll lenders"
- Friction: No reaction for at least 5.5 s after "start search from rates"
- Friction: No reaction for at least 6.4 s after "start filter rollback"
- Friction: No reaction for at least 5.5 s after "start save from rates"
- Friction: No reaction for at least 4.4 s after "open product from saved rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "open app" content 35.5 s to 54.7 s
- Slower: "open app" reaction from 35.5 s to 54.7 s
- Slower: Dropped frames 60% to 83% on "scroll rates 1"
- Slower: Dropped frames 56% to 76% on "open product"
- Slower: Dropped frames 50% to 79% on "scroll product"
- Slower: Dropped frames 50% to 74% on "expand product facts"
- Slower: Dropped frames 41% to 69% on "scroll product fees"
- Slower: Dropped frames 48% to 82% on "scroll product eligibility"
- Slower: Dropped frames 57% to 82% on "scroll product sources"
- Slower: "scroll product sources" reaction from 3.2 s to at least 5.5 s
- Slower: Dropped frames 44% to 78% on "back to rates"
- Slower: "open lenders" content 2.6 s to 5.1 s
- Slower: Dropped frames 59% to 74% on "switch to savings and see a priced account"
- Slower: Dropped frames 62% to 83% on "switch to term deposits and see a priced offer"
- Slower: Dropped frames 46% to 75% on "switch to home loans"
- Slower: Dropped frames 47% to 72% on "return to rates"
- Slower: Dropped frames 64% to 82% on "verify Income Plus rate history"
- Slower: Dropped frames 58% to 75% on "verify term deposit rates"
- Slower: Dropped frames 56% to 82% on "return from term deposit quote"
- Slower: "restore home loans" content 2.8 s to 5.1 s
- Slower: Dropped frames 45% to 72% on "open savings search"
- Slower: Dropped frames 64% to 79% on "inspect savings quote"
- Slower: Dropped frames 57% to 76% on "return from savings quote"
- Slower: Dropped frames 80% to 95% on "start filter rollback"
- Slower: Dropped frames 67% to 84% on "open unsaved rate"
- Slower: "leave removed product" content 2.2 s to 4.5 s
- Slower: "start compare from rates" content 0.0 s to 3.9 s
- Slower: Dropped frames 61% to 79% on "return from two-rate comparison"
- Slower: Dropped frames 58% to 91% on "open savings profile"
- Slower: Dropped frames 64% to 81% on "reconcile saved savings matches"

**Initial Rates readiness:** 57.6 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 10 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #139 about for debug log: 18.6 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode full | 141 steps | crashes 0 | step failures 1 | settle timeouts 1 | steps with JS/native errors 20
Baseline 1.0.485
**Audit live: outcome failed | 929 s | audit log 876842 bytes (audit-log.txt) https://paste.c-net.org/a65d0d2c-22b9-0945-af87-91123457bec9 | debug log 5810412 bytes read from host https://paste.c-net.org/184ee3ca-de95-57bb-6a29-c2070cd8909c**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 52589 | +49966 | 998/1197 | 97 | 541 | 1 UI dump failures; 1 errors; start 3101ms |
| 2 | scroll rates 1 | 809 | +7 | 39/47 | 101 | 492 | boot js-start 732182, layout-mounted 732685, cache-read 732808, hydrated 732978, splash-hide 732978, manifest 734175, resolved 734712, core-fetched 741243, core-saved 742600, pricing-wait-suitability 743205, search-index-idle 743205, details-start 743561, details-fetched 756117, rows-prepared 766450, detail-filters-idle 766450, leading-requested 766450, last-pricing 766450, suitability-built 770909, post-refresh-wait 772204, leading-scoped 779955, leading-page 779955, pricing-ready 789226, last-rows 789226, rates-ready 789820, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 223, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 20365, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 275, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 27 |
| 3 | scroll rates 2 | 799 | +37 | 22/30 | 85 | 680 |  |
| 4 | scroll rates back | 698 | +14 | 10/15 | 61 | 595 |  |
| 5 | open product | 40 | +6 | 41/54 | 97 | 644 |  |
| 6 | scroll product | 765 | +36 | 37/47 | 101 | 676 |  |
| 7 | expand visible fees | 4513 | +2285 | 11/15 | 69 | 659 |  |
| 8 | expand product facts | 43 | +10 | 81/110 | 97 | 670 |  |
| 9 | scroll product fees | 748 | +47 | 33/48 | 89 | 681 |  |
| 10 | scroll product eligibility | 835 | +139 | 27/33 | 97 | 662 |  |
| 11 | expand eligibility | 15 | -18 | 221/266 | 89 | 650 |  |
| 12 | expand constraints | 15 | -34 | 216/273 | 89 | 658 |  |
| 13 | scroll product sources | 808 | -3 | 23/28 | 89 | 646 |  |
| 14 | back to rates | 43 | -4409 | 18/23 | 81 | 658 |  |
| 15 | open lenders | 2518 | +2486 | 17/21 | 250 | 660 |  |
| 16 | scroll lenders | 910 | +12 | 21/21 | 150 | 664 |  |
| 17 | back from lenders | 41 | +5 | 7/9 | 250 | 658 |  |
| 18 | switch to savings and see a priced account | 59 | +28 | 43/58 | 97 | 665 |  |
| 19 | switch to term deposits and see a priced offer | 43 | +11 | 66/80 | 97 | 679 |  |
| 20 | switch to home loans | 55 | +20 | 21/28 | 65 | 701 |  |
| 21 | open filters | 40 | +7 | 21/23 | 150 | 704 |  |
| 22 | close filters | 43 | +6 | 8/10 | 150 | 705 |  |
| 23 | open market | 41 | +7 | 18/31 | 73 | 710 |  |
| 24 | open rba | 44 | +10 | 14/26 | 65 | 731 |  |
| 25 | scroll rba | 769 | +25 | 16/25 | 77 | 726 |  |
| 26 | back from rba | 47 | +9 | 10/19 | 65 | 726 |  |
| 27 | scroll market | 796 | +34 | 16/25 | 73 | 725 |  |
| 28 | open saved | 49 | +13 | 14/23 | 85 | 732 |  |
| 29 | return to rates | 51 | +18 | 21/29 | 81 | 735 |  |
| 30 | verify Income Plus rate history | 54 | +13 | 31/38 | 97 | 787 |  |
| 31 | start category switch | 63 | +16 | 16/23 | 85 | 767 |  |
| 32 | open term deposits | 45 | +9 | 17/28 | 81 | 786 |  |
| 33 | verify term deposit rates | 774 | +52 | 36/48 | 97 | 778 |  |
| 34 | inspect term deposit quote | 56 | +23 | 212/282 | 97 | 789 | 3 errors |
| 35 | return from term deposit quote | 132 | -27 | 47/57 | 97 | 753 |  |
| 36 | restore home loans | 2297 | +2260 | 18/27 | 73 | 751 |  |
| 37 | start search from rates | 43 | -8 | 1/2 | 16 | 766 |  |
| 38 | open savings search | 44 | +12 | 21/29 | 73 | 749 |  |
| 39 | inspect savings quote | 43 | +5 | 244/308 | 97 | 783 |  |
| 40 | return from savings quote | 212 | -18 | 50/66 | 93 | 801 |  |
| 41 | search Macquarie | 3024 | +580 | 85/92 | 150 | 778 |  |
| 42 | verify Macquarie result | 16 | +4 | 14/16 | 16 | 758 |  |
| 43 | clear query and restore results | 62 | +23 | 29/33 | 150 | 768 |  |
| 44 | return from savings search | 40 | +3 | 34/39 | 97 | 776 |  |
| 45 | start filter rollback | 55 | +8 | 21/22 | 16 | 767 |  |
| 46 | open mortgage filter draft | 37 | +6 | 27/30 | 300 | 774 |  |
| 47 | select fixed in draft | 38 | +7 | 10/10 | 250 | 772 |  |
| 48 | discard unsaved filter draft | 38 | +8 | 10/12 | 97 | 773 |  |
| 49 | verify fixed was not applied | 42 | +9 | 23/26 | 150 | 777 | 1 errors |
| 50 | close verified filter draft | 40 | +10 | 11/13 | 150 | 776 |  |
| 51 | start save from rates | 49 | +9 | 18/20 | 16 | 777 | 1 errors |
| 52 | open unsaved rate | 43 | +13 | 117/140 | 97 | 813 | 1 errors |
| 53 | save a rate | 47 | +13 | 8/15 | 48 | 799 | 1 errors |
| 54 | leave saved product | 38 | -1 | 14/23 | 65 | 798 |  |
| 55 | restart with a saved rate | 20971 | +3317 | 303/373 | 97 | 353 | 3 errors; start 6418ms; boot js-start 1383045, layout-mounted 1383634, hydrated 1384248, cache-read 1385603, core-ready 1386376, rows-prepared 1386570, search-index-idle 1386570, detail-filters-idle 1386570, leading-requested 1386570, last-pricing 1386570, splash-hide 1386571, manifest 1388924, resolved 1389553, leading-scoped 1391759, leading-page 1391759, pricing-ready 1396518, last-rows 1396518, rates-ready 1396861, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 92, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 7045, filter-runs 2, filter-rows 37686, filter-yields 10, filter-ms 236, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 26 |
| 56 | verify saved rate after restart | 42 | +9 | 17/27 | 93 | 379 |  |
| 57 | open product from saved rates | 52 | -4388 |  |  | 442 |  |
| 58 | remove saved rate | 43 | -4413 | 50/69 | 101 | 483 |  |
| 59 | leave removed product | 2313 | +2280 | 9/10 | 101 | 477 |  |
| 60 | follow browse rates recovery | 49 | +18 | 18/26 | 93 | 469 |  |
| 61 | start compare from rates | 66 | +20 | 4/4 | 32 | 477 |  |
| 62 | enter selection mode | 41 | +8 | 7/13 | 57 | 493 |  |
| 63 | select first comparison rate | 40 | +8 | 7/14 | 61 | 481 |  |
| 64 | select second comparison rate | 45 | +11 | 9/13 | 89 | 487 |  |
| 65 | open two-rate comparison | 39 | +3 | 20/30 | 150 | 498 |  |
| 66 | return from two-rate comparison | 44 | +11 | 22/28 | 97 | 496 |  |
| 67 | open savings profile | 52 | +5 | 20/22 | 101 | 508 |  |
| 68 | open savings features | 55 | +25 | 20/21 | 250 | 493 |  |
| 69 | require Card access | 57 | +26 | 12/13 | 109 | 548 |  |
| 70 | require PayID | 42 | -4 |  |  | 531 |  |
| 71 | require Unlimited transactions | 43 | +11 | 21/29 | 89 | 540 |  |
| 72 | require Bill payment | 47 | +4 |  |  | 541 |  |
| 73 | save four savings features | 40 | +2 | 22/28 | 150 | 560 |  |
| 74 | open savings rate kinds | 51 | +19 |  |  | 555 |  |
| 75 | choose ongoing savings | 40 | +5 | 38/45 | 150 | 585 |  |
| 76 | reconcile saved savings matches | 4589 | +2365 | 54/67 | 85 | 578 |  |
| 77 | narrow saved accounts to an empty search | 4836 | +25 | 119/131 | 150 | 572 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 87 | +7 | 48/54 | 69 | 596 | 1 errors |
| 79 | clear audit requirements | 40 | +5 | 28/47 | 77 | 593 |  |
| 80 | leave savings profile | 45 | -18 |  |  | 587 |  |
| 81 | cold start | 16468 | +7086 | 43/58 | 113 | 375 | 19 errors; start 4563ms; boot js-start 1682867, layout-mounted 1683079, hydrated 1683179, cache-read 1684569, core-ready 1685364, rows-prepared 1685509, search-index-idle 1685509, detail-filters-idle 1685509, leading-requested 1685509, last-pricing 1685509, splash-hide 1685510, leading-scoped 1688214, leading-page 1688214, pricing-ready 1689133, last-rows 1689133, rates-ready 1689550, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 26, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1446, filter-runs 2, filter-rows 37686, filter-yields 13, filter-ms 246, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 80 |
| 82 | /browse | 65 | +20 | 2/2 | 19 | 398 |  |
| 83 | /watchlist | 43 | +8 | 3/5 | 32 | 406 |  |
| 84 | /market | 49 | -1 |  |  | 467 |  |
| 85 | /tools | 53 | -4361 | 3/6 | 77 | 463 |  |
| 86 | /trends | 120 | +82 | 36/49 | 150 | 488 |  |
| 87 | /search | 44 | -4329 | 17/22 | 133 | 486 |  |
| 88 | /banks | 3850 | +3805 | 31/41 | 97 | 519 |  |
| 89 | /bank-rates | 46 | +2 | 23/28 | 93 | 510 |  |
| 90 | /categories | 3880 | +3845 | 35/46 | 105 | 520 |  |
| 91 | /catalogue | 3475 | +3438 | 36/44 | 117 | 542 |  |
| 92 | /compare | 52 | +10 | 11/14 | 121 | 532 |  |
| 93 | /matches | 49 | +8 | 40/46 | 117 | 507 |  |
| 94 | /calculator | 2610 | +2572 | 16/20 | 125 | 513 |  |
| 95 | /projections | 51 | +15 | 23/32 | 113 | 504 |  |
| 96 | /profile | 47 | +8 | 19/24 | 73 | 504 |  |
| 97 | /research | 46 | +7 | 23/29 | 81 | 521 |  |
| 98 | /rba | 75 | +40 | 16/24 | 69 | 535 |  |
| 99 | /rba-response | 48 | +15 | 22/32 | 77 | 531 |  |
| 100 | /settings | 54 | +11 | 27/40 | 89 | 550 |  |
| 101 | /about | 53 | +18 | 17/22 | 89 | 535 |  |
| 102 | /terms | 51 | +10 | 17/22 | 69 | 541 |  |
| 103 | /privacy | 44 | -2 | 2/2 | 17 | 560 |  |
| 104 | /third-party-notices | 45 | 0 | 17/23 | 105 | 566 |  |
| 105 | /node | 3773 | +3731 | 39/44 | 97 | 551 |  |
| 106 | /passthrough | 3127 | +3085 | 35/44 | 129 | 566 |  |
| 107 | /calculation-receipt | 46 | +6 | 19/27 | 89 | 557 |  |
| 108 | /rate-receipt | 48 | +5 | 11/12 | 85 | 548 |  |
| 109 | warm resume | 429 | -434 | 7/7 | 250 | 543 |  |
| 110 | cold relaunch | 14259 | +1578 | 38/44 | 97 | 378 | 1 errors; start 4592ms; boot js-start 1951298, layout-mounted 1951484, hydrated 1951587, cache-read 1952939, core-ready 1953680, rows-prepared 1953818, search-index-idle 1953818, detail-filters-idle 1953818, leading-requested 1953818, last-pricing 1953818, splash-hide 1953819, manifest 1955989, leading-scoped 1956634, leading-page 1956634, resolved 1956672, pricing-ready 1958453, last-rows 1958453, rates-ready 1958878, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2387, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 286, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 47 |
| 111 | about | 50 | +3 | 15/21 | 97 | 397 |  |
| 112 | audit screen | 41 | +7 | 119/192 | 69 | 446 |  |
| 113 | audit 0 min | 0 | 0 | 31/34 | 61 | 632 |  |
| 114 | audit 2 min | 0 | 0 | 1239/1374 | 125 | 909 | 80 errors |
| 115 | audit 3 min | 0 | 0 | 558/619 | 125 | 949 | 80 errors |
| 116 | audit 4 min | 0 |  | 334/370 | 113 | 886 | 80 errors |
| 117 | audit 5 min | 0 | 0 | 466/524 | 121 | 997 | 80 errors |
| 118 | audit 6 min | 0 |  | 892/976 | 133 | 1038 | 80 errors |
| 119 | audit 8 min | 0 | 0 | 777/864 | 125 | 1031 | 80 errors |
| 120 | audit 9 min | 0 | 0 | 206/224 | 109 | 1047 | 80 errors |
| 121 | audit 11 min | 0 |  | 839/927 | 121 | 1105 | 80 errors |
| 122 | audit 12 min | 0 | 0 | 382/417 | 125 | 1130 | 80 errors |
| 123 | audit 13 min | 0 | 0 | 89/102 | 36 | 1147 |  |
| 124 | audit 14 min | 0 | 0 | 147/174 | 57 | 1174 |  |
| 125 | audit 15 min | 0 |  | 29/43 | 93 | 1199 |  |
| 126 | audit finished | 0 | 0 | 82/122 | 81 | 1195 |  |
| 127 | audit result 1 | 0 | 0 |  |  | 1189 |  |
| 128 | audit result 2 | 0 | 0 |  |  | 1192 |  |
| 129 | audit result 3 | 0 | 0 |  |  | 1191 |  |
| 130 | audit result 4 | 0 | 0 |  |  | 1193 |  |
| 131 | audit result 5 | 0 | 0 |  |  | 1194 |  |
| 132 | audit result 6 | 0 | 0 |  |  | 1192 |  |
| 133 | audit result 7 | 0 | 0 |  |  | 1195 |  |
| 134 | audit result 8 | 0 | 0 |  |  | 1194 |  |
| 135 | audit result 9 | 0 | 0 |  |  | 1195 |  |
| 136 | audit result 10 | 0 | 0 |  |  | 1197 |  |
| 137 | audit result 11 | 0 | 0 |  |  | 1195 |  |
| 138 | audit result 12 | 0 | 0 |  |  | 1194 |  |
| 139 | about for debug log | 22343 | +18739 | 31/48 | 69 | 1067 | no settle |
| 140 | debug log screen | 21 | +6 | 123/203 | 73 | 1062 |  |
| 141 | debug log uploaded | 0 | 0 | 25/31 | 117 | 1180 |  |

## Errors

### 1 open app
```
12-05 08:23:05.701 E/australianrates(14160): Not starting debugger since process cannot load the jdwp agent.
```

### 34 inspect term deposit quote
```
12-05 08:31:02.128 W/ReactNativeJS(14160): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 08:31:02.877 W/ReactNativeJS(14160): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 08:31:03.960 W/ReactNativeJS(14160): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```

### 49 verify fixed was not applied
```
12-05 08:33:20.723 E/FrameTracker(14160): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 start save from rates
```
12-05 08:33:33.300 E/FrameTracker(14160): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 08:33:35.798 E/ImeBackDispatcher(14160): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 28505588
```

### 53 save a rate
```
12-05 08:33:46.279 E/FrameTracker(14160): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 08:33:56.975 E/australianrates(21097): Not starting debugger since process cannot load the jdwp agent.
12-05 08:34:03.213 E/SurfaceSyncGroup(21097): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 08:34:03.213 E/SurfaceSyncGroup(21097): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```

### 77 narrow saved accounts to an empty search
```
12-05 08:37:58.705 E/FrameTracker(21097): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 08:38:03.672 E/FrameTracker(21097): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 81 cold start
```
12-05 08:38:57.728 E/australianrates(24566): Not starting debugger since process cannot load the jdwp agent.
12-05 08:39:02.141 E/SurfaceSyncGroup(24566): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 08:39:02.141 E/SurfaceSyncGroup(24566): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 08:39:03.114 W/ReactNativeJS(24566): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 08:39:04.250 W/ReactNativeJS(24566): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 08:39:05.837 E/ReactNativeJS(24566): [AR error] store: refresh failed: asset HTTP 502
12-05 08:39:05.837 W/ReactNativeJS(24566): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 08:39:05.849 E/unknown:ReactNative(24566): ?anon_0_@1:2079082
```

### 110 cold relaunch
```
12-05 08:43:25.998 E/australianrates(27916): Not starting debugger since process cannot load the jdwp agent.
```

### 114 audit 2 min
```
12-05 08:44:42.928 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":8857.6,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":226.4,"liveStage:revision:verified:ms":50.2,"liveStage:Core asset:downloaded:ms":435.4,"liveStage:Core asset:hash-verified:ms":14.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":175.8,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":200.9,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":678.4,"liveStage:Details asset:downloaded:ms":1411.5,"liveStage:Details asset:hash-verified:ms":28.6,"liveStage:Details asset:native-inflated-and…
12-05 08:44:42.930 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:44:42.930 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:44:42.930 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:44:42.930 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:44:42.930 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:44:42.930 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:44:42.930 E/unknown:ReactNative(27916): _next@1:595393
```

### 115 audit 3 min
```
12-05 08:47:13.947 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (first-pass)","kind":"journey","status":"fail","durationMs":10049.4,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-8","renderRevisionAfter":"state-11","actionMs":190.2,"preActionWaitMs":4.4,"preActionQuietWindowReused":tru…
12-05 08:47:13.949 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:47:13.949 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:47:13.949 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:47:13.949 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:47:13.949 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:47:13.949 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:47:13.949 E/unknown:ReactNative(27916): _next@1:595393
```

### 116 audit 4 min
```
12-05 08:48:21.139 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-first-pass.sample.catalogue.0.product.lender.open","label":"sample.catalogue.0: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1970.4,"metrics":{"journeyId":"sample.catalogue.0.product.lender.open","journeyLabel":"sample.catalogue.0: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.0","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Bank%20Australia","expectedPath":"/bank/Bank%20Australia","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":5,"actionRevisionAfter":6,"actionResultEvidence":"{\"expectedPath\":\"/bank/Bank%20Australia\"}","actionMs":666.4,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustified…
12-05 08:48:21.151 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:48:21.151 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:48:21.151 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:48:21.151 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:48:21.151 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:48:21.151 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:48:21.151 E/unknown:ReactNative(27916): _next@1:595393
```

### 117 audit 5 min
```
12-05 08:49:03.628 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-first-pass.route.projections.projections.open","label":"route.projections: projections.open (first-pass)","kind":"journey","status":"fail","durationMs":1027.9,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"cold","passId":"first-pass","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":318.8,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":55.7,"forwardWorkMs":55.7,"navigationCommitMs":0,"firstReadyFrameMs":55.7,"firstReadyF…
12-05 08:49:03.630 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:49:03.630 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:49:03.630 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:49:03.630 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:49:03.630 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:49:03.630 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:49:03.630 E/unknown:ReactNative(27916): _next@1:595393
```

### 118 audit 6 min
```
12-05 08:50:11.496 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-first-pass.route.saved.saved.compare.open","label":"route.saved: saved.compare.open (first-pass)","kind":"journey","status":"fail","durationMs":8060.3,"metrics":{"journeyId":"route.saved.saved.compare.open","journeyLabel":"route.saved: saved.compare.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.open","depth":2,"plannedExpectedPath":"/compare","expectedPath":"/compare","expectedSurface":"compare.table","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":false,"optional":true,"optionalReadinessTimeout":f…
12-05 08:50:11.497 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:50:11.497 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:50:11.497 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:50:11.497 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:50:11.497 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:50:11.497 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:50:11.497 E/unknown:ReactNative(27916): _next@1:595393
```

### 119 audit 8 min
```
12-05 08:51:56.475 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-repeat.route.rates-sheets.search.section.next","label":"route.rates-sheets: search.section.next (repeat)","kind":"journey","status":"fail","durationMs":10017.3,"metrics":{"journeyId":"route.rates-sheets.search.section.next","journeyLabel":"route.rates-sheets: search.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.rates-sheets","semanticActionId":"search.section.next","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":40,"actionRevisionAfter":41,"renderRevisionBefore":"state-24","renderRevisionAfter":"state-29","actionMs":176,"preActionWaitMs":1.3,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"vali…
12-05 08:51:56.478 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:51:56.478 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:51:56.478 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:51:56.478 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:51:56.478 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:51:56.478 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:51:56.478 E/unknown:ReactNative(27916): _next@1:595393
```

### 120 audit 9 min
```
12-05 08:53:30.082 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-repeat.sample.catalogue.3.product.open","label":"sample.catalogue.3: product.open (repeat)","kind":"journey","status":"fail","durationMs":1890.1,"metrics":{"journeyId":"sample.catalogue.3.product.open","journeyLabel":"sample.catalogue.3: product.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.3","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Connective%20Complete%7Cc8f39403-e8cb-4f60-b25b-feaa6f68de22%7CRESIDENTIAL_MORTGAGES%7CPrime","expectedPath":"/product/Connective%20Complete%7Cc8f39403-e8cb-4f60-b25b-feaa6f68de22%7CRESIDENTIAL_MORTGAGES%7CPrime","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":532.4,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeate…
12-05 08:53:30.084 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:53:30.084 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:53:30.084 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:53:30.084 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:53:30.084 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:53:30.084 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:53:30.084 E/unknown:ReactNative(27916): _next@1:595393
```

### 121 audit 11 min
```
12-05 08:54:02.245 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-repeat.route.projections.projections.open","label":"route.projections: projections.open (repeat)","kind":"journey","status":"fail","durationMs":1062.1,"metrics":{"journeyId":"route.projections.projections.open","journeyLabel":"route.projections: projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.projections","semanticActionId":"projections.open","depth":0,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":330,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":67.1,"forwardWorkMs":67.1,"navigationCommitMs":0,"firstReadyFrameMs":67.1,"firstReadyFrameObserved":…
12-05 08:54:02.247 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:54:02.247 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:54:02.247 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:54:02.247 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:54:02.247 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:54:02.247 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:54:02.247 E/unknown:ReactNative(27916): _next@1:595393
```

### 122 audit 12 min
```
12-05 08:55:53.712 E/ReactNativeJS(27916): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxa627yc-7f45c3bb06ce2f00","check":{"id":"deep-repeat.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (repeat)","kind":"journey","status":"fail","durationMs":1597,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"warm","passId":"repeat","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":49.7,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":575.6,"forwardWorkMs":575.6,"navigationCommitMs":358,"firstReadyFrameMs":217.7,"firs…
12-05 08:55:53.713 E/unknown:ReactNative(27916): ?anon_0_@1:3766933
12-05 08:55:53.713 E/unknown:ReactNative(27916): ?anon_0_@1:3772833
12-05 08:55:53.713 E/unknown:ReactNative(27916): SyntheticError@1:163540
12-05 08:55:53.713 E/unknown:ReactNative(27916): Wrapper@1:164055
12-05 08:55:53.713 E/unknown:ReactNative(27916): _callSuper@1:148928
12-05 08:55:53.713 E/unknown:ReactNative(27916): _construct@1:164403
12-05 08:55:53.713 E/unknown:ReactNative(27916): _next@1:595393
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 8 / 85 | 8 / 595 |

Visible tier observations: matched 51
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 347, register brand unresolved 2
CDR values within rate type and published term: value present 4988, value absent 4, retail scope differs 9, retail scope unverified 15, source payment unverified 623, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

