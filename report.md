# App explorer: 1.0.509 (565)

**Real-use session FAIL vs 1.0.505: 3 broken, 8 friction, 7 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.4 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open unsaved rate"
- Friction: No reaction for at least 4.3 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "leave savings profile"
- Slower: "expand visible fees" content 2.5 s to 7.0 s
- Slower: "expand constraints" content 0.0 s to 2.3 s
- Slower: "scroll product sources" content 0.8 s to 3.0 s
- Slower: "start save from rates" reaction from 2.2 s to at least 4.4 s
- Slower: "require Bill payment" content 0.0 s to 7.3 s
- Slower: "save four savings features" reaction from 2.7 s to at least 4.4 s
- Slower: "open savings rate kinds" content 0.1 s to 2.4 s

**Initial Rates readiness:** 47.9 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #135 about for debug log: 31.0 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode full | 136 steps | crashes 0 | step failures 4 | settle timeouts 1 | steps with JS/native errors 23
Baseline 1.0.505
**Audit live: outcome unverified | runner: stalled at 127 / 2,771 | 956 s | audit log not uploaded | debug log Upload and copy link not found**

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 4824 | -99287 | 610/1094 | 69 | 471 | 1 errors; start 4271ms |
| 2 | scroll rates 1 | 833 | -46 | 37/66 | 81 | 487 | boot js-start 69150, layout-mounted 69667, cache-read 69789, hydrated 70540, splash-hide 70540, manifest 71870, resolved 72671, core-fetched 78574, core-saved 79500, pricing-wait-suitability 80112, search-index-idle 80112, details-start 80398, details-fetched 90936, rows-prepared 98673, detail-filters-idle 98673, leading-requested 98673, last-pricing 98673, suitability-built 99171, post-refresh-wait 100173, leading-scoped 103110, leading-page 103110, pricing-ready 114810, last-rows 114810, rates-ready 117001, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 195, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 14862, filter-runs 2, filter-rows 36482, filter-yields 23, filter-ms 1799, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 42 |
| 3 | scroll rates 2 | 777 | -52 | 19/30 | 65 | 549 |  |
| 4 | scroll rates back | 699 | -13 |  |  | 546 |  |
| 5 | open product | 32 | -26 | 9/29 | 48 | 559 |  |
| 6 | scroll product | 3189 | +2273 | 46/88 | 73 | 646 |  |
| 7 | expand visible fees | 4384 | +4324 | 8/15 | 81 | 634 |  |
| 8 | expand product facts | 31 | -18 | 56/129 | 69 | 640 |  |
| 9 | scroll product fees | 768 | +9 | 23/62 | 61 | 659 |  |
| 10 | scroll product eligibility | 766 | -24 | 20/41 | 69 | 629 |  |
| 11 | expand eligibility | 12 | -5 | 184/334 | 69 | 620 |  |
| 12 | expand constraints | 35 | +18 | 7/17 | 61 | 622 |  |
| 13 | scroll product sources | 750 | -52 | 21/38 | 65 | 621 |  |
| 14 | back to rates | 49 | -2 | 10/25 | 48 | 623 |  |
| 15 | open lenders | 34 | -16 | 19/27 | 200 | 626 |  |
| 16 | scroll lenders | 786 | +10 | 21/26 | 121 | 624 |  |
| 17 | back from lenders | 37 | -8 | 7/9 | 150 | 627 |  |
| 18 | switch to savings and see a priced account | 35 | -13 | 27/51 | 69 | 640 |  |
| 19 | switch to term deposits and see a priced offer | 31 | -21 | 47/89 | 65 | 648 |  |
| 20 | switch to home loans | 33 | -23 | 14/33 | 48 | 667 |  |
| 21 | open filters | 29 | -25 | 22/26 | 150 | 660 |  |
| 22 | close filters | 30 | -15 | 8/10 | 101 | 658 |  |
| 23 | open market | 81 | +23 | 13/31 | 48 | 669 |  |
| 24 | open bank response | 30 | -20 | 20/38 | 61 | 675 |  |
| 25 | back from bank response | 35 | -12 | 12/26 | 73 | 671 |  |
| 26 | open rba | 2660 | +148 | 68/127 | 48 | 690 |  |
| 27 | scroll rba | 697 | -123 | 23/65 | 57 | 683 |  |
| 28 | back from rba | 39 | -7 | 7/21 | 44 | 685 |  |
| 29 | scroll market | 757 | -33 | 23/62 | 57 | 683 |  |
| 30 | open saved | 32 | -18 | 13/23 | 65 | 687 |  |
| 31 | return to rates | 31 | -21 | 16/51 | 44 | 694 |  |
| 32 | verify Income Plus rate history | 61 | +7 | 14/25 | 69 | 708 |  |
| 33 | start category switch | 46 | -7 | 9/27 | 53 | 715 |  |
| 34 | open term deposits | 52 | +1 | 11/32 | 53 | 737 |  |
| 35 | verify term deposit rates | 746 |  | 31/62 | 65 | 742 |  |
| 36 | inspect term deposit quote | 38 |  | 14/31 | 53 | 748 |  |
| 37 | return from term deposit quote | 37 |  | 11/26 | 57 | 748 |  |
| 38 | restore home loans | 43 |  | 13/29 | 53 | 779 |  |
| 39 | start search from rates | 48 | -35 |  |  | 775 |  |
| 40 | open savings search | 39 | -17 | 13/30 | 57 | 800 |  |
| 41 | inspect savings quote | 33 |  | 12/31 | 65 | 798 |  |
| 42 | return from savings quote | 31 |  | 12/24 | 65 | 733 |  |
| 43 | search Macquarie | 1576 |  | 54/65 | 129 | 752 |  |
| 44 | verify Macquarie result | 12 |  | 11/14 | 16 | 737 | 1 errors |
| 45 | clear query and restore results | 38 |  | 33/41 | 105 | 750 |  |
| 46 | return from savings search | 38 |  | 28/43 | 77 | 762 |  |
| 47 | start filter rollback | 47 | -14 | 12/16 | 16 | 751 |  |
| 48 | open mortgage filter draft | 44 | -5 | 24/29 | 150 | 756 |  |
| 49 | select fixed in draft | 31 |  | 13/13 | 133 | 754 |  |
| 50 | discard unsaved filter draft | 35 |  | 10/12 | 89 | 755 |  |
| 51 | verify fixed was not applied | 37 |  | 25/28 | 129 | 759 |  |
| 52 | close verified filter draft | 30 |  | 12/14 | 105 | 758 | 1 errors |
| 53 | start save from rates | 41 | -14 | 11/15 | 16 | 757 |  |
| 54 | open unsaved rate | 29 |  | 3/4 | 22 | 755 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 38 | -19 |  |  | 763 | 1 errors |
| 56 | enter selection mode | 30 |  | 6/15 | 48 | 771 |  |
| 57 | select first comparison rate | 33 |  | 7/15 | 61 | 766 |  |
| 58 | select second comparison rate | 33 |  | 7/15 | 57 | 768 |  |
| 59 | open two-rate comparison | 29 |  | 19/37 | 77 | 781 |  |
| 60 | return from two-rate comparison | 33 |  | 17/34 | 65 | 780 |  |
| 61 | open savings profile | 46 | -143 | 13/26 | 81 | 777 |  |
| 62 | open savings features | 27 | -25 | 21/28 | 133 | 775 |  |
| 63 | require Card access | 53 | +4 | 11/17 | 69 | 785 |  |
| 64 | require PayID | 32 | -17 |  |  | 794 |  |
| 65 | require Unlimited transactions | 34 | -27 | 22/30 | 69 | 799 |  |
| 66 | require Bill payment | 4305 | +4257 | 8/15 | 77 | 770 |  |
| 67 | save four savings features | 39 | -17 |  |  | 798 |  |
| 68 | open savings rate kinds | 36 | -22 | 30/38 | 150 | 765 |  |
| 69 | choose ongoing savings | 27 | -18 | 17/23 | 85 | 779 |  |
| 70 | reconcile saved savings matches | 35 | -4714 | 28/62 | 57 | 783 |  |
| 71 | narrow saved accounts to an empty search | 4143 | -2774 | 79/104 | 150 | 799 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 72 | restore audit profile | 80 | -27 | 36/57 | 46 | 768 | 1 errors |
| 73 | clear audit requirements | 29 | -15 | 28/72 | 57 | 783 |  |
| 74 | leave savings profile | 32 | -16 | 8/14 | 69 | 790 |  |
| 75 | cold start | 9250 | -4630 | 31/45 | 200 | 359 | 1 errors; start 3598ms; boot js-start 813752, layout-mounted 813916, hydrated 813917, cache-read 814804, core-ready 815282, rows-prepared 815432, search-index-idle 815432, detail-filters-idle 815432, leading-requested 815432, last-pricing 815432, splash-hide 815433, manifest 816583, leading-scoped 817270, leading-page 817270, resolved 817731, pricing-ready 818013, last-rows 818013, rates-ready 818962, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2280, filter-runs 3, filter-rows 48718, filter-yields 9, filter-cancels 1, filter-ms 257, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 41 |
| 76 | /browse | 43 | -16 |  |  | 422 |  |
| 77 | /watchlist | 40 | -6 |  |  | 469 |  |
| 78 | /market | 4433 | +4375 | 11/25 | 48 | 477 |  |
| 79 | /tools | 4409 | -3212 | 15/23 | 65 | 481 |  |
| 80 | /trends | 35 | -17 | 18/38 | 81 | 492 |  |
| 81 | /search | 65 | -4558 | 25/39 | 129 | 526 |  |
| 82 | /banks | 41 | -3788 | 25/41 | 101 | 542 |  |
| 83 | /bank-rates | 42 | -7 | 16/31 | 57 | 528 |  |
| 84 | /categories | 36 | -4029 | 33/54 | 81 | 552 |  |
| 85 | /catalogue | 45 | -4 | 27/41 | 89 | 565 |  |
| 86 | /compare | 39 | -13 | 13/17 | 101 | 542 |  |
| 87 | /matches | 34 | -3063 | 29/58 | 65 | 562 |  |
| 88 | /calculator | 38 | -3481 | 12/24 | 81 | 552 |  |
| 89 | /projections | 40 | -8 | 20/44 | 69 | 551 |  |
| 90 | /profile | 43 | -9 | 11/31 | 57 | 551 |  |
| 91 | /research | 41 | -11 | 16/33 | 57 | 563 |  |
| 92 | /rba | 57 | -6 | 8/25 | 57 | 573 |  |
| 93 | /rba-response | 37 | -7 | 18/36 | 53 | 575 |  |
| 94 | /settings | 40 | -15 | 12/29 | 53 | 580 |  |
| 95 | /about | 38 | -7 | 10/27 | 53 | 580 |  |
| 96 | /terms | 40 | -9 | 10/23 | 69 | 581 |  |
| 97 | /privacy | 38 | -12 |  |  | 580 |  |
| 98 | /third-party-notices | 51 | +2 | 12/26 | 57 | 584 |  |
| 99 | /node | 41 | -7 | 29/48 | 81 | 614 |  |
| 100 | /passthrough | 44 | +1 | 24/48 | 73 | 597 |  |
| 101 | /calculation-receipt | 43 | -4 | 9/26 | 48 | 584 |  |
| 102 | /rate-receipt | 43 | -3 | 6/10 | 69 | 582 |  |
| 103 | warm resume | 900 | +379 | 5/5 | 150 | 581 | start 439ms |
| 104 | cold relaunch | 6684 | -2965 | 21/35 | 101 | 389 | 1 errors; start 2839ms; boot js-start 1037568, layout-mounted 1037722, hydrated 1037722, cache-read 1038584, core-ready 1039062, rows-prepared 1039159, pricing-ready 1039159, search-index-idle 1039159, detail-filters-idle 1039159, last-catalogue 1039159, splash-hide 1039160, manifest 1040525, resolved 1040862, details-cache-read 1042312, suitability-built 1042312, rates-ready 1042413 |
| 105 | about | 2187 | +2113 | 8/24 | 48 | 387 |  |
| 106 | audit screen | 31 | -21 | 80/249 | 48 | 385 |  |
| 107 | audit 0 min | 0 | 0 | 19/29 | 89 | 584 |  |
| 108 | audit 2 min | 0 | 0 | 1150/1490 | 89 | 789 | 80 errors |
| 109 | audit 4 min | 0 | 0 | 630/833 | 89 | 859 | 80 errors |
| 110 | audit 5 min | 0 | 0 | 149/181 | 73 | 892 | 38 errors |
| 111 | audit 6 min | 0 | 0 |  |  | 888 |  |
| 112 | audit 7 min | 0 |  |  |  | 887 |  |
| 113 | audit 8 min | 0 | 0 |  |  | 887 |  |
| 114 | audit 9 min | 0 | 0 |  |  | 887 |  |
| 115 | audit 10 min | 0 | 0 |  |  | 887 |  |
| 116 | audit 11 min | 0 | 0 |  |  | 887 |  |
| 117 | audit 12 min | 0 |  |  |  | 887 |  |
| 118 | audit 13 min | 0 | 0 |  |  | 887 |  |
| 119 | audit 14 min | 0 | 0 |  |  | 887 |  |
| 120 | audit 15 min | 0 |  |  |  | 887 |  |
| 121 | audit stalled | 0 |  |  |  | 887 | stalled at 127 / 2,771 |
| 122 | audit finished | 0 | 0 |  |  | 887 | no uploaded log URL (stalled at 127 / 2,771) |
| 123 | audit result 1 | 0 | 0 | 260/345 | 81 | 963 | 80 errors |
| 124 | audit result 2 | 0 | 0 | 292/420 | 85 | 947 | 80 errors |
| 125 | audit result 3 | 0 | 0 | 145/188 | 97 | 918 | 76 errors |
| 126 | audit result 4 | 0 | 0 | 127/161 | 93 | 937 | 80 errors |
| 127 | audit result 5 | 0 | 0 | 208/250 | 89 | 889 | 80 errors |
| 128 | audit result 6 | 0 | 0 | 242/289 | 85 | 936 | 80 errors |
| 129 | audit result 7 | 0 | 0 | 44/55 | 97 | 946 | 19 errors |
| 130 | audit result 8 | 0 | 0 | 41/52 | 117 | 957 | 38 errors |
| 131 | audit result 9 | 0 | 0 | 542/704 | 85 | 993 | 80 errors |
| 132 | audit result 10 | 0 | 0 | 38/50 | 81 | 981 | 38 errors |
| 133 | audit result 11 | 0 | 0 | 12/15 | 34 | 974 |  |
| 134 | audit result 12 | 0 | 0 | 19/22 | 32 | 976 |  |
| 135 | about for debug log | 34586 | +34533 | 79/107 | 73 | 1061 | no settle; 42 errors |
| 136 | debug log screen | 14 | -9 | 17/36 | 57 | 920 |  |

## Fatal lines
```
135 E/ReactNativeJS(19199): [AR error] perf-audit: PERFORMANCE_AUDIT_FAILURE session=pa-mxbxa3qo-b97126b183fd63a4 completed=298 planned=2771 path=/performance-audit error=AuditInactivityError: Performance audit stored no completed check for 30000ms (stored checks: 298)\n    at construct (native)\n    at apply (native)\n    at _construct (address at index.android.bundle:1:164911)\n    at Wrapper (address at index.android.bundle:1:164563)\n    at construct (native)\n    at _callSuper (address at index.android.bundle:1:149436)\n    at AuditInactivityError (address at index.android.bundle:1:3823665)\n    at assertSessionActive (address at index.android.bundle:1:3739645)\n    at ?anon_0_ (address at index.android.bundle:1:3757493)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874) recoveryError= captureTrace=Error: Performance au…
135 E/unknown:ReactNative(19199): console.error: [AR error] perf-audit: PERFORMANCE_AUDIT_FAILURE session=pa-mxbxa3qo-b97126b183fd63a4 completed=298 planned=2771 path=/performance-audit error=AuditInactivityError: Performance audit stored no completed check for 30000ms (stored checks: 298)\n    at construct (native)\n    at apply (native)\n    at _construct (address at index.android.bundle:1:164911)\n    at Wrapper (address at index.android.bundle:1:164563)\n    at construct (native)\n    at _callSuper (address at index.android.bundle:1:149436)\n    at AuditInactivityError (address at index.android.bundle:1:3823665)\n    at assertSessionActive (address at index.android.bundle:1:3739645)\n    at ?anon_0_ (address at index.android.bundle:1:3757493)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874) recoveryError= captureTrace=Error: Performance au…, stack:
135 E/ReactNativeJS(19199): [AR error] perf-audit: {"app":{"appVersion":"1.0.509","buildVersion":"565"},"device":{"platform":"android","platformVersion":"34","manufacturer":"Google","brand":"google","model":"sdk_gphone64_x86_64","osName":"Android","osVersion":"14"},"kind":"fatal","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","hangTimeoutMs":30000,"storedCheckCount":298,"lastStoredCheckAt":"2026-12-06T14:34:30.475Z","error":"AuditInactivityError: Performance audit stored no completed check for 30000ms (stored checks: 298)\\n    at construct (native)\\n    at apply (native)\\n    at _construct (address at index.android.bundle:1:164911)\\n    at Wrapper (address at index.android.bundle:1:164563)\\n    at construct (native)\\n    at _callSuper (address at index.android.bundle:1:149436)\\n    at AuditInactivityError (address at index.android.bundle:1:3823665)\\n    at assertSessionActive (address at index.android.bundle:1:3739645)\\n    at ?anon_0_ (address at index.android.bundle:1:3757493)\\n    at next (native)\\n    at asyncGeneratorStep (…
135 E/unknown:ReactNative(19199): console.error: [AR error] perf-audit: {"app":{"appVersion":"1.0.509","buildVersion":"565"},"device":{"platform":"android","platformVersion":"34","manufacturer":"Google","brand":"google","model":"sdk_gphone64_x86_64","osName":"Android","osVersion":"14"},"kind":"fatal","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","hangTimeoutMs":30000,"storedCheckCount":298,"lastStoredCheckAt":"2026-12-06T14:34:30.475Z","error":"AuditInactivityError: Performance audit stored no completed check for 30000ms (stored checks: 298)\\n    at construct (native)\\n    at apply (native)\\n    at _construct (address at index.android.bundle:1:164911)\\n    at Wrapper (address at index.android.bundle:1:164563)\\n    at construct (native)\\n    at _callSuper (address at index.android.bundle:1:149436)\\n    at AuditInactivityError (address at index.android.bundle:1:3823665)\\n    at assertSessionActive (address at index.android.bundle:1:3739645)\\n    at ?anon_0_ (address at index.android.bundle:1:3757493)\\n    at next (native)\\n    at asyncGeneratorStep (…, stack:
```

## Errors

### 1 open app
```
12-06 13:57:07.873 E/australianrates( 5213): Not starting debugger since process cannot load the jdwp agent.
```

### 44 verify Macquarie result
```
12-06 14:04:58.665 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 close verified filter draft
```
12-06 14:05:58.449 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 14:06:10.484 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 14:06:21.155 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 narrow saved accounts to an empty search
```
12-06 14:08:46.931 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 72 restore audit profile
```
12-06 14:08:51.101 E/FrameTracker( 5213): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 75 cold start
```
12-06 14:09:33.974 E/australianrates(15867): Not starting debugger since process cannot load the jdwp agent.
```

### 104 cold relaunch
```
12-06 14:13:17.989 E/australianrates(19199): Not starting debugger since process cannot load the jdwp agent.
```

### 108 audit 2 min
```
12-06 14:14:26.486 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":5748.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":308.3,"liveStage:revision:verified:ms":79.7,"liveStage:Core asset:downloaded:ms":256.9,"liveStage:Core asset:hash-verified:ms":9.3,"liveStage:Core asset:native-inflated-and-text-decoded:ms":106.4,"liveStage:Core asset:inflated:ms":0.1,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":142.2,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":402.4,"liveStage:Details asset:downloaded:ms":792.5,"liveStage:Details asset:hash-verified:ms":13.2,"liveStage:Details asset:native-inflated-and…
12-06 14:14:26.488 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:14:26.488 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:14:26.488 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:14:26.488 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:14:26.488 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:14:26.488 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:14:26.488 E/unknown:ReactNative(19199): _next@1:595900
```

### 109 audit 4 min
```
12-06 14:16:45.384 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.route.rates-mortgage-scope.search.mortgage.scope.clear","label":"route.rates-mortgage-scope: search.mortgage.scope.clear (first-pass)","kind":"journey","status":"fail","durationMs":6272,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.clear","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.clear","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.clear","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":19,"actionRevisionAfter":20,"renderRevisionBefore":"state-23","renderRevisionAfter":"state-29","actionMs":53.9,"preActionWaitMs":4.2,"preActionQuietWindowReused":true,"preActionQ…
12-06 14:16:45.385 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:16:45.385 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:16:45.385 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:16:45.385 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:16:45.385 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:16:45.385 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:16:45.385 E/unknown:ReactNative(19199): _next@1:595900
```

### 110 audit 5 min
```
12-06 14:18:00.308 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (first-pass)","kind":"journey","status":"fail","durationMs":1526.2,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"cold","passId":"first-pass","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/AFG%20Home%20Loans%20-%20Retro%7Caec69988-c5b3-430d-b533-7e36f6b9b6c2%7CRESIDENTIAL_MORTGAGES%7CRetro%20Lite","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actio…
12-06 14:18:00.310 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:18:00.310 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:18:00.310 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:18:00.310 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:18:00.310 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:18:00.310 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:18:00.310 E/unknown:ReactNative(19199): _next@1:595900
```

### 123 audit result 1
```
12-06 14:30:23.375 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.route.moves.moves.response.share","label":"route.moves: moves.response.share (first-pass)","kind":"journey","status":"fail","metrics":{"journeyId":"route.moves.moves.response.share","journeyLabel":"route.moves: moves.response.share","iteration":"cold","passId":"first-pass","scenarioId":"route.moves","semanticActionId":"moves.response.share","depth":1,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalReadinessTimeout":false,"skipSafe…
12-06 14:30:23.376 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:30:23.376 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:30:23.376 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:30:23.376 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:30:23.376 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:30:23.376 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:30:23.376 E/unknown:ReactNative(19199): _next@1:595900
```

### 124 audit result 2
```
12-06 14:31:07.658 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.route.saved.saved.compare.select.1","label":"route.saved: saved.compare.select.1 (first-pass)","kind":"journey","status":"fail","durationMs":10018.7,"metrics":{"journeyId":"route.saved.saved.compare.select.1","journeyLabel":"route.saved: saved.compare.select.1","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"saved.compare.select.1","depth":2,"plannedExpectedPath":"/watchlist","expectedPath":"/watchlist","expectedSurface":"saved.list","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":true,"actionInvoked":true,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"option…
12-06 14:31:07.660 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:31:07.660 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:31:07.660 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:31:07.660 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:31:07.660 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:31:07.660 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:31:07.660 E/unknown:ReactNative(19199): _next@1:595900
```

### 125 audit result 3
```
12-06 14:31:52.565 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.route.not-found.not-found.home","label":"route.not-found: not-found.home (first-pass)","kind":"journey","status":"fail","durationMs":6425.2,"metrics":{"journeyId":"route.not-found.not-found.home","journeyLabel":"route.not-found: not-found.home","iteration":"cold","passId":"first-pass","scenarioId":"route.not-found","semanticActionId":"not-found.home","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"not-found.recovery","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":0,"actionRevisionAfter":1,"renderRevisionBefore":"not-found-v1","actionMs":125.4,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"…
12-06 14:31:52.566 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:31:52.566 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:31:52.566 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:31:52.566 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:31:52.566 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:31:52.566 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:31:52.566 E/unknown:ReactNative(19199): _next@1:595900
```

### 126 audit result 4
```
12-06 14:32:02.127 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.redirect.matches.redirect.matches.verify","label":"redirect.matches: redirect.matches.verify (first-pass)","kind":"journey","status":"fail","durationMs":1312.1,"metrics":{"journeyId":"redirect.matches.redirect.matches.verify","journeyLabel":"redirect.matches: redirect.matches.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.matches","semanticActionId":"redirect.matches.verify","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":60.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":410.1,"forwardWorkMs":410.1,"navigationCommitMs":343.9,"firstReadyFram…
12-06 14:32:02.128 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:32:02.128 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:32:02.128 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:32:02.128 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:32:02.128 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:32:02.128 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:32:02.128 E/unknown:ReactNative(19199): _next@1:595900
```

### 127 audit result 5
```
12-06 14:32:13.324 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-first-pass.redirect.trends.redirect.trends.verify","label":"redirect.trends: redirect.trends.verify (first-pass)","kind":"journey","status":"fail","durationMs":1360.2,"metrics":{"journeyId":"redirect.trends.redirect.trends.verify","journeyLabel":"redirect.trends: redirect.trends.verify","iteration":"cold","passId":"first-pass","scenarioId":"redirect.trends","semanticActionId":"redirect.trends.verify","depth":1,"plannedExpectedPath":"/research","expectedPath":"/research","expectedSurface":"outlook.dashboard","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":142.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":563.7,"forwardWorkMs":563.7,"navigationCommitMs":0,"firstReadyFrameMs":…
12-06 14:32:13.325 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:32:13.325 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:32:13.325 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:32:13.325 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:32:13.325 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:32:13.325 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:32:13.325 E/unknown:ReactNative(19199): _next@1:595900
```

### 128 audit result 6
```
12-06 14:32:30.878 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-repeat.route.rates.search.filters.open","label":"route.rates: search.filters.open (repeat)","kind":"journey","status":"fail","durationMs":3334.1,"metrics":{"journeyId":"route.rates.search.filters.open","journeyLabel":"route.rates: search.filters.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates","semanticActionId":"search.filters.open","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":23,"actionRevisionAfter":24,"renderRevisionBefore":"state-21","renderRevisionAfter":"state-24","actionMs":0.1,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-06 14:32:30.879 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:32:30.879 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:32:30.879 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:32:30.879 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:32:30.879 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:32:30.879 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:32:30.879 E/unknown:ReactNative(19199): _next@1:595900
```

### 129 audit result 7
```
12-06 14:33:17.457 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-repeat.route.market.changes.section.next","label":"route.market: changes.section.next (repeat)","kind":"journey","status":"fail","durationMs":1733.6,"metrics":{"journeyId":"route.market.changes.section.next","journeyLabel":"route.market: changes.section.next","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"changes.section.next","depth":1,"plannedExpectedPath":"/market","expectedPath":"/market","expectedSurface":"market.overview","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"state-1","renderRevisionAfter":"state-2","actionMs":0.1,"preActionWaitMs":0.4,"preActionQuietWindowReused":true,"preActionQuietWindowAvoidedMs":650,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtra…
12-06 14:33:17.458 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:33:17.458 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:33:17.458 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:33:17.458 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:33:17.458 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:33:17.458 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:33:17.458 E/unknown:ReactNative(19199): _next@1:595900
```

### 130 audit result 8
```
12-06 14:33:22.941 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-repeat.route.market.market.history.open","label":"route.market: market.history.open (repeat)","kind":"journey","status":"fail","durationMs":3017,"metrics":{"journeyId":"route.market.market.history.open","journeyLabel":"route.market: market.history.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.history.open","depth":1,"plannedExpectedPath":"/bank-rates","expectedPath":"/bank-rates","expectedSurface":"bank-rates.dashboard","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":11,"actionRevisionAfter":12,"renderRevisionBefore":"state-1","actionMs":1620.1,"preActionWaitMs":158.5,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFiel…
12-06 14:33:22.942 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:33:22.942 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:33:22.942 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:33:22.942 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:33:22.942 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:33:22.942 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:33:22.942 E/unknown:ReactNative(19199): _next@1:595900
```

### 131 audit result 9
```
12-06 14:33:28.042 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-repeat.route.market.market.response.open","label":"route.market: market.response.open (repeat)","kind":"journey","status":"fail","durationMs":2434.9,"metrics":{"journeyId":"route.market.market.response.open","journeyLabel":"route.market: market.response.open","iteration":"warm","passId":"repeat","scenarioId":"route.market","semanticActionId":"market.response.open","depth":1,"plannedExpectedPath":"/rba-response","expectedPath":"/rba-response","expectedSurface":"moves.response-chart","actionSource":"market.overview","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":13,"actionRevisionAfter":14,"renderRevisionBefore":"state-1","actionMs":1495.8,"preActionWaitMs":98.3,"preActionQuietWindowReused":false,"preActionQuietWindowAvoidedMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"re…
12-06 14:33:28.043 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:33:28.043 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:33:28.043 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:33:28.043 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:33:28.043 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:33:28.043 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:33:28.043 E/unknown:ReactNative(19199): _next@1:595900
```

### 132 audit result 10
```
12-06 14:34:15.780 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"deep-repeat.sample.catalogue.5.product.lender.open","label":"sample.catalogue.5: product.lender.open (repeat)","kind":"journey","status":"fail","durationMs":1721.6,"metrics":{"journeyId":"sample.catalogue.5.product.lender.open","journeyLabel":"sample.catalogue.5: product.lender.open","iteration":"warm","passId":"repeat","scenarioId":"sample.catalogue.5","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/Horizon%20Bank","expectedPath":"/bank/Horizon%20Bank","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":25,"actionRevisionAfter":26,"renderRevisionBefore":"Horizon Bank|S6_S60001|TRANS_AND_SAVINGS_ACCOUNTS|CASH MANAGEMENT:2:settled:history-deferred","renderRevisionAfter":"Horizon Bank|S6_S60001|TRANS_AND_SAVINGS_ACCOUNTS|CASH MANAGEMENT:2:se…
12-06 14:34:15.790 E/unknown:ReactNative(19199): ?anon_0_@1:3809272
12-06 14:34:15.790 E/unknown:ReactNative(19199): ?anon_0_@1:3815172
12-06 14:34:15.790 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:34:15.790 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:34:15.790 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:34:15.790 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:34:15.790 E/unknown:ReactNative(19199): _next@1:595900
```

### 135 about for debug log
```
12-06 14:35:01.267 E/ReactNativeJS(19199): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mxbxa3qo-b97126b183fd63a4","check":{"id":"fatal-299","label":"Repeat whole-app pass: depth 1 - calculator.candidate.back","kind":"runtime","status":"fail","metrics":{"backgroundWorkWaitMs":157,"backgroundWorkDetail":"Background work: 0.2s waiting.\nWork settled","completedBeforeFailure":298,"recoveryRequired":false,"rollbackRestored":true,"rollbackStatus":"restored","logFlushStage":"idle","logFlushStageMs":0,"logFlushActiveMs":0,"logFlushLastMs":0.7,"logNativeAppendAvailable":true,"logAppendAttempts":574,"logAppendBytes":633714,"logRewriteAttempts":0,"logRewriteBytes":0,"logFileBytes":633714,"logQueuedLines":0,"plannedChecks":2771,"executionAttempted":false,"currentPath":"/performance-audit","payloadWorkCapturedAt":"2026-12-06T14:35:00.864Z","refreshing":false,"postRefreshWarming":false,"bankRateHistoryLoading":false,"detailsLoading":false,"currentDatasetRevision":"2026-12-06|2026-12-06|6f712f6459ac…|da22bf00dbe6…","currentPayloadRevision":1,"currentBund…
12-06 14:35:01.268 E/unknown:ReactNative(19199): ?anon_0_@1:3802991
12-06 14:35:01.268 E/unknown:ReactNative(19199): SyntheticError@1:164048
12-06 14:35:01.268 E/unknown:ReactNative(19199): Wrapper@1:164563
12-06 14:35:01.268 E/unknown:ReactNative(19199): _callSuper@1:149436
12-06 14:35:01.268 E/unknown:ReactNative(19199): _construct@1:164911
12-06 14:35:01.268 E/unknown:ReactNative(19199): _next@1:595900
12-06 14:35:01.268 E/unknown:ReactNative(19199): append@1:864975
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 135 | 10 / 1806 |
| Savings | 6 / 95 | 6 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 51
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 9
Direct bank CDR product checks: read 335, bank response unavailable 1
CDR values within rate type and published term: value present 4725, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

