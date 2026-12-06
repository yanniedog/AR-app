# App explorer: 1.0.502 (558)

**Real-use session FAIL vs 1.0.502: 5 broken, 7 friction, 2 slower**

- Broken: Nothing to read for 33.3 s on "open app"
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.5 s after "scroll rates back"
- Friction: No reaction for at least 4.7 s after "start search from rates"
- Friction: No reaction for at least 4.5 s after "start filter rollback"
- Friction: No reaction for at least 4.6 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: Dropped frames 63% to 89% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.2 s to at least 4.4 s

**Initial Rates readiness:** 104.6 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode session | 66 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 5
Baseline 1.0.502

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 70381 | +15595 | 1573/2105 | 89 | 511 | 4 errors; start 4300ms |
| 2 | scroll rates 1 | 929 | -3134 | 23/25 | 109 | 563 | boot js-start 79120, layout-mounted 79417, cache-read 79689, hydrated 80197, splash-hide 80197, manifest 81115, resolved 82743, core-fetched 93733, core-saved 95301, pricing-wait-suitability 96243, search-index-idle 96243, details-start 96912, details-fetched 112176, rows-prepared 132393, detail-filters-idle 132393, leading-requested 132393, last-pricing 132393, suitability-built 133192, post-refresh-wait 139657, leading-scoped 163271, leading-page 163271, refresh-done 179798, pricing-ready 182548, last-rows 182548, rates-ready 183757, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 279, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 44407, filter-runs 2, filter-rows 36482, filter-yields 20, filter-ms 443, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 133 |
| 3 | scroll rates 2 | 834 | +19 | 35/48 | 73 | 741 |  |
| 4 | scroll rates back | 746 | -7 |  |  | 519 |  |
| 5 | open product | 45 | -5 | 14/26 | 77 | 555 |  |
| 6 | scroll product | 709 | -168 | 15/24 | 69 | 537 |  |
| 7 | expand visible fees | 16 | -46 |  |  | 538 |  |
| 8 | expand product facts | 2782 | +2724 | 58/97 | 77 | 675 |  |
| 9 | scroll product fees | 727 | -120 | 35/50 | 85 | 684 |  |
| 10 | scroll product eligibility | 776 | +17 | 32/54 | 81 | 690 |  |
| 11 | expand eligibility | 23 | +6 | 223/314 | 81 | 652 |  |
| 12 | expand constraints | 75 | +26 | 8/13 | 65 | 656 |  |
| 13 | scroll product sources | 754 | -45 | 24/32 | 93 | 654 |  |
| 14 | back to rates | 48 | -11 | 16/24 | 73 | 650 |  |
| 15 | open lenders | 40 | -15 | 22/23 | 250 | 652 |  |
| 16 | scroll lenders | 899 | -151 | 21/23 | 150 | 650 |  |
| 17 | back from lenders | 45 | -9 | 6/7 | 125 | 653 |  |
| 18 | switch to savings and see a priced account | 44 | -38 | 58/80 | 81 | 669 |  |
| 19 | switch to term deposits and see a priced offer | 51 | -16 | 78/100 | 81 | 678 |  |
| 20 | switch to home loans | 48 | -2 | 18/27 | 65 | 692 |  |
| 21 | open filters | 42 | -9 | 22/24 | 150 | 687 |  |
| 22 | close filters | 45 | -1 | 8/10 | 150 | 686 |  |
| 23 | open market | 51 | +3 | 21/29 | 85 | 698 |  |
| 24 | open bank response | 49 | -18 | 35/57 | 77 | 702 |  |
| 25 | back from bank response | 46 | -6 | 13/22 | 69 | 697 |  |
| 26 | open rba | 2964 | +46 | 79/96 | 69 | 712 |  |
| 27 | scroll rba | 817 | +11 | 34/54 | 73 | 707 |  |
| 28 | back from rba | 49 | -7 | 12/19 | 73 | 707 |  |
| 29 | scroll market | 769 | -7 | 32/52 | 69 | 705 |  |
| 30 | open saved | 45 | -4 | 13/21 | 109 | 707 |  |
| 31 | return to rates | 48 | -14 | 17/34 | 65 | 710 |  |
| 32 | verify Income Plus rate history | 75 | -8 | 13/22 | 69 | 718 |  |
| 33 | start category switch | 49 | -9 | 14/21 | 77 | 720 |  |
| 34 | open term deposits | 63 | -10 | 15/28 | 65 | 737 |  |
| 35 | verify term deposit rates | 752 | +44 | 32/52 | 77 | 734 |  |
| 36 | inspect term deposit quote | 41 | -11 | 18/28 | 85 | 737 |  |
| 37 | return from term deposit quote | 49 | -9 | 16/23 | 89 | 736 |  |
| 38 | restore home loans | 41 | -13 | 15/25 | 65 | 755 |  |
| 39 | start search from rates | 47 | -29 | 1/1 | 16 | 748 |  |
| 40 | open savings search | 45 | -11 | 17/28 | 69 | 768 |  |
| 41 | inspect savings quote | 51 | +3 | 13/27 | 73 | 762 |  |
| 42 | return from savings quote | 50 | +2 | 14/24 | 65 | 761 |  |
| 43 | search Macquarie | 3071 | +2 | 102/109 | 150 | 789 | 1 errors |
| 44 | verify Macquarie result | 17 | -2 | 12/16 | 32 | 782 |  |
| 45 | clear query and restore results | 40 | -4 | 42/46 | 129 | 807 |  |
| 46 | return from savings search | 46 | -1 | 33/39 | 89 | 838 |  |
| 47 | start filter rollback | 47 | -35 | 14/15 | 16 | 828 |  |
| 48 | open mortgage filter draft | 40 | -7 | 22/26 | 150 | 838 |  |
| 49 | select fixed in draft | 93 | +39 | 11/12 | 129 | 836 |  |
| 50 | discard unsaved filter draft | 35 | -10 | 10/12 | 121 | 839 |  |
| 51 | verify fixed was not applied | 42 | -3 | 25/28 | 250 | 847 | 1 errors |
| 52 | close verified filter draft | 39 | -8 | 13/13 | 85 | 846 |  |
| 53 | start save from rates | 52 | -37 | 13/17 | 16 | 846 |  |
| 54 | open unsaved rate | 37 | -38 | 4/4 | 61 | 844 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 57 | -3 | 1/1 | 16 | 848 | 1 errors |
| 56 | enter selection mode | 51 | +5 | 9/14 | 65 | 855 |  |
| 57 | select first comparison rate | 49 | +1 | 9/16 | 61 | 754 |  |
| 58 | select second comparison rate | 44 | -2 | 10/15 | 65 | 759 |  |
| 59 | open two-rate comparison | 45 | -3 | 25/33 | 97 | 769 |  |
| 60 | return from two-rate comparison | 46 | -5 | 19/29 | 105 | 767 |  |
| 61 | open savings profile | 52 | -2 | 16/26 | 81 | 765 |  |
| 62 | open savings features | 46 | -4 | 19/21 | 150 | 763 |  |
| 63 | require Card access | 62 | +16 | 13/14 | 85 | 776 |  |
| 64 | require PayID | 69 | +19 |  |  | 781 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 65 | restore audit profile | 50 | -73 | 13/16 | 81 | 777 |  |
| 66 | clear audit requirements | 15 | -34 | 51/57 | 117 | 812 | not found: {"contains":"Clear all saved requirements"} |

## Errors

### 1 open app
```
12-06 06:17:11.291 E/australianrates( 4698): Not starting debugger since process cannot load the jdwp agent.
12-06 06:17:45.332 E/unknown:SurfaceMountingManager( 4698): Stopping surface [1]
12-06 06:17:45.348 E/unknown:SurfaceMountingManager( 4698): Surface [1] was stopped on SurfaceMountingManager.
12-06 06:17:45.351 E/unknown:IntBufferBatchMountItem( 4698): Skipping batch of MountItems; was stopped [1].
```

### 43 search Macquarie
```
12-06 06:26:19.454 E/FrameTracker( 4698): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 51 verify fixed was not applied
```
12-06 06:27:24.999 E/FrameTracker( 4698): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 06:27:37.974 E/FrameTracker( 4698): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 06:27:49.166 E/FrameTracker( 4698): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 7 / 135 | 12 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 62
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 338, bank response unavailable 2
CDR values within rate type and published term: value present 4751, source unit unverified 1, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

