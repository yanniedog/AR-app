# App explorer: 1.0.491 (547)

**Real-use session FAIL vs 1.0.490: 31 broken, 38 friction, 16 slower**

- Broken: "open product" failed: not found: {"contains":", Comparison rate"}
- Broken: "back to rates" failed: Back destination was not observed
- Broken: Blank screen after "back to rates"
- Broken: "open lenders" failed: not found: "Lenders"
- Broken: Blank screen after "open lenders"
- Broken: Blank screen after "scroll lenders"
- Broken: Blank screen after "back from lenders"
- Broken: "switch to savings and see a priced account" failed: not found: "Savings"
- Broken: Blank screen after "switch to savings and see a priced account"
- Broken: "switch to term deposits and see a priced offer" failed: not found: "Term deposits"
- Broken: Blank screen after "switch to term deposits and see a priced offer"
- Broken: "switch to home loans" failed: not found: "Home loans"
- Broken: Blank screen after "switch to home loans"
- Broken: "open filters" failed: not found: {"contains":"Temporary filters"}
- Broken: Blank screen after "open filters"
- Broken: "close filters" failed: Back destination was not observed
- Broken: No way back on "close filters"
- Broken: Blank screen after "close filters"
- Broken: "open market" failed: not found: "Market"
- Broken: Blank screen after "open market"
- Broken: "open rba" failed: not found: "RBA"
- Broken: Blank screen after "open rba"
- Broken: Blank screen after "scroll rba"
- Broken: "back from rba" failed: Back destination was not observed
- Broken: Blank screen after "back from rba"
- Broken: Blank screen after "scroll market"
- Broken: "open saved" failed: not found: "Saved"
- Broken: Blank screen after "open saved"
- Broken: "return to rates" failed: not found: "Rates"
- Broken: Blank screen after "return to rates"
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: "Rates unavailable" shown on "open app"
- Friction: No reaction for at least 5.7 s after "scroll rates 1"
- Friction: "Rates unavailable" shown on "scroll rates 1"
- Friction: No reaction for at least 5.4 s after "scroll rates 2"
- Friction: "Rates unavailable" shown on "scroll rates 2"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: "Rates unavailable" shown on "scroll rates back"
- Friction: No reaction for at least 4.7 s after "open product"
- Friction: "Rates unavailable" shown on "open product"
- Friction: No reaction for at least 5.3 s after "scroll product"
- Friction: "Rates unavailable" shown on "scroll product"
- Friction: "Rates unavailable" shown on "expand visible fees"
- Friction: "Rates unavailable" shown on "expand product facts"
- Friction: No reaction for at least 5.3 s after "scroll product fees"
- Friction: "Rates unavailable" shown on "scroll product fees"
- Friction: No reaction for at least 5.3 s after "scroll product eligibility"
- Friction: "Rates unavailable" shown on "scroll product eligibility"
- Friction: "Rates unavailable" shown on "expand eligibility"
- Friction: "Rates unavailable" shown on "expand constraints"
- Friction: No reaction for at least 5.4 s after "scroll product sources"
- Friction: "Rates unavailable" shown on "scroll product sources"
- Friction: No reaction for at least 4.4 s after "open lenders"
- Friction: No reaction for at least 4.4 s after "switch to savings and see a priced account"
- Friction: No reaction for at least 4.4 s after "switch to term deposits and see a priced offer"
- Friction: No reaction for at least 4.4 s after "switch to home loans"
- Friction: No reaction for at least 4.4 s after "open filters"
- Friction: No reaction for at least 20.2 s after "close filters"
- Friction: No reaction for at least 4.3 s after "open market"
- Friction: No reaction for at least 4.3 s after "open rba"
- Friction: No reaction for at least 4.3 s after "open saved"
- Friction: No reaction for at least 4.3 s after "return to rates"
- Friction: No reaction for at least 4.5 s after "start search from rates"
- Friction: No reaction for at least 4.4 s after "start filter rollback"
- Friction: No reaction for at least 4.5 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "start compare from rates"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "save four savings features"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "scroll product" reaction from 3.3 s to at least 5.3 s
- Slower: "scroll product fees" reaction from 3.3 s to at least 5.3 s
- Slower: "scroll product eligibility" reaction from 3.3 s to at least 5.3 s
- Slower: "scroll product sources" reaction from 3.3 s to at least 5.4 s
- Slower: "back to rates" content 2.6 s to 22.3 s
- Slower: "close filters" content 2.7 s to 22.3 s
- Slower: "close filters" reaction from 2.7 s to at least 20.2 s
- Slower: "back from rba" content 2.3 s to 22.3 s
- Slower: "open saved" reaction from 2.9 s to at least 4.3 s
- Slower: "return to rates" reaction from 2.7 s to at least 4.3 s
- Slower: "start category switch" content 2.4 s to 8.5 s
- Slower: "open term deposits" content 2.7 s to 4.6 s
- Slower: "open product from saved rates" content 0.1 s to 4.6 s
- Slower: "require Bill payment" content 0.1 s to 7.1 s
- Slower: "save four savings features" reaction from 2.6 s to at least 4.4 s
- Slower: "open savings rate kinds" content 0.1 s to 2.6 s

**Initial Rates readiness:** 607.1 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 80 steps | crashes 0 | step failures 14 | settle timeouts 3 | steps with JS/native errors 10
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 3766 | -103776 | 439/689 | 77 | 287 | 5 errors; start 3485ms |
| 2 | scroll rates 1 | 782 | -92 | 14/27 | 46 | 322 |  |
| 3 | scroll rates 2 | 711 | -312 | 15/25 | 48 | 293 |  |
| 4 | scroll rates back | 695 | -69 |  |  | 286 |  |
| 5 | open product | 15 | -4936 |  |  | 289 | not found: {"contains":", Comparison rate"} |
| 6 | scroll product | 729 | -21 | 15/26 | 73 | 285 |  |
| 7 | expand visible fees | 15 | -38 |  |  | 287 |  |
| 8 | expand product facts | 14 | -44 | 105/255 | 53 | 292 |  |
| 9 | scroll product fees | 723 | -74 | 14/29 | 57 | 291 |  |
| 10 | scroll product eligibility | 706 | -62 | 13/28 | 48 | 291 |  |
| 11 | expand eligibility | 14 | -13 | 107/253 | 53 | 293 |  |
| 12 | expand constraints | 15 | -47 | 114/258 | 53 | 292 |  |
| 13 | scroll product sources | 766 | -40 | 14/27 | 48 | 291 |  |
| 14 | back to rates | 22326 | +22265 |  |  | 280 | no settle; 1 UI dump failures; Back destination was not observed; 3 errors |
| 15 | open lenders | 15 | -44 |  |  | 274 | not found: "Lenders" |
| 16 | scroll lenders | 844 | -8 |  |  | 270 |  |
| 17 | back from lenders | 42 | -11 |  |  | 270 |  |
| 18 | switch to savings and see a priced account | 13 | -115 |  |  | 266 | not found: "Savings" |
| 19 | switch to term deposits and see a priced offer | 14 | -71 |  |  | 262 | not found: "Term deposits" |
| 20 | switch to home loans | 15 | -52 |  |  | 258 | not found: "Home loans" |
| 21 | open filters | 14 | -52 |  |  | 254 | not found: {"contains":"Temporary filters"} |
| 22 | close filters | 22324 | +22273 |  |  | 250 | no settle; 1 UI dump failures; Back destination was not observed |
| 23 | open market | 14 | -61 |  |  | 246 | not found: "Market" |
| 24 | open rba | 15 | -3384 |  |  | 242 | not found: "RBA" |
| 25 | scroll rba | 944 | +152 |  |  | 238 |  |
| 26 | back from rba | 22307 | +22246 |  |  | 234 | no settle; 1 UI dump failures; Back destination was not observed |
| 27 | scroll market | 931 | +195 |  |  | 230 |  |
| 28 | open saved | 13 | -37 |  |  | 232 | not found: "Saved" |
| 29 | return to rates | 13 | -48 |  |  | 229 | not found: "Rates" |
| 30 | verify Income Plus rate history | 3830 | +3762 | 22/35 | 250 | 461 | 1 errors |
| 31 | start category switch | 10954 | +10890 | 55/88 | 81 | 559 | boot js-start 74009, layout-mounted 74461, cache-read 74657, hydrated 74944, splash-hide 74944, manifest 76404, resolved 76825, core-fetched 82715, core-saved 83996, pricing-wait-suitability 84563, search-index-idle 84563, details-start 85622, post-refresh-wait 98131, refresh-done 118951, details-fetched 660517, rows-prepared 661557, detail-filters-idle 661557, last-pricing 661557, suitability-built 661643, leading-requested 673019, leading-scoped 675507, leading-page 675507, pricing-ready 680705, last-rows 680705, rates-ready 681096, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 141, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 7394, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 134, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 32 | open term deposits | 43 | -52 | 56/94 | 73 | 727 |  |
| 33 | verify term deposit rates | 737 | -99 | 28/56 | 77 | 565 |  |
| 34 | inspect term deposit quote | 36 | -91 | 15/29 | 73 | 571 |  |
| 35 | return from term deposit quote | 40 | -13 | 13/24 | 65 | 572 |  |
| 36 | restore home loans | 46 | -14 | 15/27 | 65 | 588 |  |
| 37 | start search from rates | 45 | -19 |  |  | 584 |  |
| 38 | open savings search | 46 | -8 | 26/50 | 69 | 595 |  |
| 39 | inspect savings quote | 36 | -23 | 17/29 | 69 | 595 |  |
| 40 | return from savings quote | 41 | -15 | 15/24 | 57 | 594 |  |
| 41 | search Macquarie | 1781 | -510 | 45/53 | 150 | 618 |  |
| 42 | verify Macquarie result | 22 | -16 | 13/15 | 17 | 604 | 1 errors |
| 43 | clear query and restore results | 39 | -16 | 32/39 | 133 | 615 |  |
| 44 | return from savings search | 40 | -15 | 19/26 | 57 | 619 |  |
| 45 | start filter rollback | 44 | -21 | 10/15 | 17 | 615 |  |
| 46 | open mortgage filter draft | 39 | -21 | 22/25 | 200 | 624 |  |
| 47 | select fixed in draft | 35 | -29 | 10/12 | 77 | 621 |  |
| 48 | discard unsaved filter draft | 38 | -11 | 9/12 | 93 | 623 |  |
| 49 | verify fixed was not applied | 41 | -15 | 23/29 | 250 | 627 | 1 errors |
| 50 | close verified filter draft | 39 | -7 | 11/13 | 89 | 626 |  |
| 51 | start save from rates | 46 | -21 | 12/16 | 16 | 623 |  |
| 52 | open unsaved rate | 39 | -16 | 15/28 | 109 | 634 | 2 errors |
| 53 | save a rate | 39 | -41 | 6/14 | 44 | 630 | 1 errors |
| 54 | leave saved product | 46 | -11 | 15/25 | 81 | 635 |  |
| 55 | restart with a saved rate | 12051 | -10173 | 189/311 | 73 | 348 | 1 errors; start 3669ms; boot js-start 862412, layout-mounted 862610, hydrated 862610, cache-read 863929, core-ready 864182, rows-prepared 864315, search-index-idle 864315, detail-filters-idle 864315, leading-requested 864315, last-pricing 864315, splash-hide 864317, manifest 866291, resolved 866962, leading-scoped 868011, leading-page 868011, pricing-ready 868578, last-rows 868578, rates-ready 870977, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 58, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 3901, filter-runs 3, filter-rows 50434, filter-yields 12, filter-cancels 1, filter-ms 538, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 43 |
| 56 | verify saved rate after restart | 40 | -20 | 19/35 | 65 | 407 |  |
| 57 | open product from saved rates | 2269 | +2210 | 14/28 | 69 | 410 |  |
| 58 | remove saved rate | 48 | -5 | 8/12 | 48 | 404 |  |
| 59 | leave removed product | 40 | -9 | 6/9 | 77 | 404 |  |
| 60 | follow browse rates recovery | 39 | -20 | 14/25 | 65 | 424 |  |
| 61 | start compare from rates | 50 | -2422 |  |  | 452 |  |
| 62 | enter selection mode | 40 | -12 | 6/13 | 48 | 452 |  |
| 63 | select first comparison rate | 38 | -17 | 8/13 | 61 | 445 |  |
| 64 | select second comparison rate | 39 | -16 | 8/14 | 57 | 446 |  |
| 65 | open two-rate comparison | 40 | -21 | 20/31 | 121 | 461 |  |
| 66 | return from two-rate comparison | 37 | -27 | 22/30 | 89 | 459 |  |
| 67 | open savings profile | 76 | +15 | 13/29 | 61 | 459 |  |
| 68 | open savings features | 46 | -26 | 19/20 | 200 | 457 |  |
| 69 | require Card access | 51 | +4 | 12/15 | 77 | 471 |  |
| 70 | require PayID | 50 | +2 | 4/6 | 48 | 468 |  |
| 71 | require Unlimited transactions | 40 | -35 | 19/21 | 77 | 493 |  |
| 72 | require Bill payment | 4492 | +4433 | 12/15 | 81 | 494 |  |
| 73 | save four savings features | 36 | -29 |  |  | 502 |  |
| 74 | open savings rate kinds | 44 | -15 | 35/42 | 109 | 499 |  |
| 75 | choose ongoing savings | 41 | -20 | 19/24 | 89 | 503 |  |
| 76 | reconcile saved savings matches | 63 | -4639 | 28/46 | 77 | 513 |  |
| 77 | narrow saved accounts to an empty search | 4205 | -1424 | 75/94 | 150 | 530 | UI assertion failed: missing ["No matching products"], still visible []; 1 errors |
| 78 | restore audit profile | 98 | +42 | 34/56 | 48 | 527 | 1 errors |
| 79 | clear audit requirements | 39 | -17 | 29/63 | 61 | 518 |  |
| 80 | leave savings profile | 44 | -18 | 42/60 | 81 | 519 |  |

## Fatal lines
```
1 W/ReactNativeJS( 4955): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
1 W/ReactNativeJS( 4955): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
```

## Errors

### 1 open app
```
12-05 12:38:01.412 E/australianrates( 4955): Not starting debugger since process cannot load the jdwp agent.
12-05 12:38:22.687 W/ReactNativeJS( 4955): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
12-05 12:38:22.687 W/ReactNativeJS( 4955): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
12-05 12:38:27.752 W/ReactNativeJS( 4955): [AR warn] store: ensureDetails failed: Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget
12-05 12:38:27.786 W/ReactNativeJS( 4955): [AR warn] degrade: store.ensureFailed fn=ensureDetails error="Call to function 'ArHistoryCodec.inflatePayloadAsync' has been rejected.\n→ Caused by: java.lang.IllegalArgumentException: History exceeds safe native heap budget"
```

### 14 back to rates
```
12-05 12:43:16.739 E/unknown:SurfaceMountingManager( 4955): Stopping surface [1]
12-05 12:43:16.756 E/unknown:ReactNative( 4955): Tried to remove non-existent frame callback
12-05 12:43:16.757 E/unknown:SurfaceMountingManager( 4955): Surface [1] was stopped on SurfaceMountingManager.
```

### 30 verify Income Plus rate history
```
12-05 12:47:46.895 E/unknown:IntBufferBatchMountItem( 4955): Skipping batch of MountItems; was stopped [1].
```

### 42 verify Macquarie result
```
12-05 12:49:38.208 E/FrameTracker( 4955): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 49 verify fixed was not applied
```
12-05 12:50:38.397 E/FrameTracker( 4955): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 open unsaved rate
```
12-05 12:50:51.047 E/FrameTracker( 4955): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-05 12:50:52.163 E/ImeBackDispatcher( 4955): Ime callback not found. Ignoring unregisterReceivedCallback. callbackId: 169165317
```

### 53 save a rate
```
12-05 12:51:02.634 E/FrameTracker( 4955): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 55 restart with a saved rate
```
12-05 12:51:11.210 E/australianrates(14786): Not starting debugger since process cannot load the jdwp agent.
```

### 77 narrow saved accounts to an empty search
```
12-05 12:54:35.212 E/FrameTracker(14786): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 78 restore audit profile
```
12-05 12:54:39.167 E/FrameTracker(14786): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 2 / 139 | 3 / 1872 |
| Savings | 7 / 99 | 7 / 731 |
| TD | 9 / 85 | 10 / 595 |

Visible tier observations: matched 30
List-to-detail quotes: Mortgage unverified, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 326, bank response unavailable 15, register brand unresolved 2
CDR values within rate type and published term: value present 4712, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 383, source payment conflict 17, retail payment corroborated 26
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- switch to savings and see a priced account: No visible product rows, Selected category differs or is absent, not found: "Savings"
- switch to term deposits and see a priced offer: No visible product rows, Selected category differs or is absent, not found: "Term deposits"
- open app: No visible product rows
- scroll rates 1: No visible product rows
- scroll rates 2: No visible product rows
- scroll rates back: No visible product rows
- switch to home loans: No visible product rows, Selected category differs or is absent, not found: "Home loans"

