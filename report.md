# App explorer: 1.0.503 (559)

**Real-use session FAIL vs 1.0.502: 4 broken, 9 friction, 6 slower**

- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 6.3 s after "scroll rates back"
- Friction: No reaction for at least 6.9 s after "back to rates"
- Friction: No reaction for at least 5.8 s after "scroll lenders"
- Friction: No reaction for at least 4.6 s after "start search from rates"
- Friction: No reaction for at least 4.6 s after "start filter rollback"
- Friction: No reaction for at least 4.7 s after "start save from rates"
- Friction: No reaction for at least 4.7 s after "open unsaved rate"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: "open product" content 2.9 s to 8.5 s
- Slower: "expand visible fees" content 0.0 s to 2.5 s
- Slower: "back to rates" content 2.4 s to 11.3 s
- Slower: "back to rates" reaction from 2.4 s to at least 6.9 s
- Slower: Dropped frames 64% to 81% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.3 s to at least 4.4 s

**Initial Rates readiness:** 102.9 s from JS start (at or above the 3 s target) · last blocker: rows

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

Mode session | 66 steps | crashes 0 | step failures 3 | settle timeouts 0 | steps with JS/native errors 4
Baseline 1.0.502

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 54215 | +363 | 1552/2072 | 89 | 509 | 1 UI dump failures; 1 errors; start 3929ms |
| 2 | scroll rates 1 | 837 | -2983 | 47/55 | 89 | 564 | boot js-start 91481, layout-mounted 91880, cache-read 92147, hydrated 92545, splash-hide 92545, manifest 94465, resolved 95518, core-fetched 106840, core-saved 108491, pricing-wait-suitability 109021, search-index-idle 109021, details-start 109922, details-fetched 132222, rows-prepared 154595, detail-filters-idle 154595, leading-requested 154595, last-pricing 154595, suitability-built 155255, post-refresh-wait 157497, leading-scoped 172259, leading-page 172259, refresh-done 192043, pricing-ready 193410, last-rows 193410, rates-ready 194409, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 278, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 36600, filter-runs 2, filter-rows 36482, filter-yields 17, filter-ms 381, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 142 |
| 3 | scroll rates 2 | 759 | -95 | 20/27 | 93 | 718 |  |
| 4 | scroll rates back | 803 | +44 |  |  | 503 |  |
| 5 | open product | 5254 | +5163 | 17/26 | 89 | 547 |  |
| 6 | scroll product | 764 | +23 | 50/78 | 85 | 630 |  |
| 7 | expand visible fees | 47 | +28 | 9/14 | 85 | 650 |  |
| 8 | expand product facts | 40 | -8 | 92/148 | 81 | 661 |  |
| 9 | scroll product fees | 727 | -93 | 15/27 | 61 | 648 |  |
| 10 | scroll product eligibility | 798 | -26 | 37/54 | 89 | 673 |  |
| 11 | expand eligibility | 45 | -5 | 10/14 | 65 | 645 |  |
| 12 | expand constraints | 45 | 0 | 22/40 | 65 | 657 |  |
| 13 | scroll product sources | 787 | -35 | 24/35 | 89 | 649 |  |
| 14 | back to rates | 9215 | +9165 | 14/24 | 77 | 654 |  |
| 15 | open lenders | 45 | -8 | 20/24 | 300 | 651 |  |
| 16 | scroll lenders | 834 | -144 | 21/23 | 150 | 649 |  |
| 17 | back from lenders | 56 | +11 | 6/7 | 200 | 649 |  |
| 18 | switch to savings and see a priced account | 62 | -5 | 54/71 | 89 | 664 |  |
| 19 | switch to term deposits and see a priced offer | 47 | -47 | 80/112 | 81 | 671 |  |
| 20 | switch to home loans | 51 | +2 | 15/27 | 65 | 690 |  |
| 21 | open filters | 48 | -7 | 21/25 | 200 | 682 |  |
| 22 | close filters | 48 | +1 | 6/7 | 105 | 681 |  |
| 23 | open market | 59 | +4 | 18/31 | 61 | 693 |  |
| 24 | open bank response | 59 | +8 | 31/49 | 77 | 698 |  |
| 25 | back from bank response | 45 | -10 | 16/24 | 69 | 693 |  |
| 26 | open rba | 2688 | +76 | 81/98 | 65 | 711 |  |
| 27 | scroll rba | 780 | +34 | 32/52 | 73 | 704 |  |
| 28 | back from rba | 55 | +3 | 8/19 | 65 | 705 |  |
| 29 | scroll market | 797 | -14 | 34/53 | 73 | 704 |  |
| 30 | open saved | 51 | -12 | 19/25 | 93 | 708 |  |
| 31 | return to rates | 48 | 0 | 19/31 | 77 | 709 |  |
| 32 | verify Income Plus rate history | 71 | -6 | 15/25 | 69 | 717 |  |
| 33 | start category switch | 48 | -8 | 17/23 | 85 | 718 |  |
| 34 | open term deposits | 48 | -34 | 17/27 | 65 | 736 |  |
| 35 | verify term deposit rates | 827 | +27 | 37/51 | 89 | 733 |  |
| 36 | inspect term deposit quote | 57 | -4 | 18/28 | 85 | 736 |  |
| 37 | return from term deposit quote | 59 | +10 | 16/24 | 77 | 734 |  |
| 38 | restore home loans | 48 | -4 | 18/24 | 81 | 752 |  |
| 39 | start search from rates | 58 | -2 |  |  | 746 |  |
| 40 | open savings search | 47 | -1 | 18/28 | 69 | 764 |  |
| 41 | inspect savings quote | 43 | -8 | 18/29 | 77 | 759 |  |
| 42 | return from savings quote | 43 | -2 | 15/24 | 73 | 757 |  |
| 43 | search Macquarie | 2368 | -1045 | 70/75 | 150 | 788 |  |
| 44 | verify Macquarie result | 17 | -2 | 15/16 | 30 | 773 |  |
| 45 | clear query and restore results | 44 | -10 | 35/39 | 150 | 795 |  |
| 46 | return from savings search | 48 | -9 | 31/42 | 89 | 826 |  |
| 47 | start filter rollback | 65 | +13 | 15/15 | 16 | 817 |  |
| 48 | open mortgage filter draft | 41 | -11 | 22/24 | 150 | 826 |  |
| 49 | select fixed in draft | 47 | -1 | 10/13 | 117 | 825 |  |
| 50 | discard unsaved filter draft | 39 | -6 | 12/13 | 77 | 827 |  |
| 51 | verify fixed was not applied | 48 | +1 | 25/26 | 150 | 835 | 1 errors |
| 52 | close verified filter draft | 41 | -1 | 12/13 | 150 | 835 |  |
| 53 | start save from rates | 68 | +14 | 15/16 | 31 | 835 |  |
| 54 | open unsaved rate | 39 | -6 | 4/4 | 57 | 834 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []; 1 errors |
| 55 | start compare from rates | 55 | -10 |  |  | 838 | 1 errors |
| 56 | enter selection mode | 39 | -12 | 9/14 | 61 | 857 |  |
| 57 | select first comparison rate | 58 | +8 | 10/15 | 73 | 853 |  |
| 58 | select second comparison rate | 49 | 0 | 7/14 | 57 | 772 |  |
| 59 | open two-rate comparison | 46 | -16 | 21/30 | 105 | 768 |  |
| 60 | return from two-rate comparison | 39 | -2 | 20/26 | 105 | 763 |  |
| 61 | open savings profile | 55 | -8 | 13/27 | 69 | 762 |  |
| 62 | open savings features | 38 | -5 | 19/21 | 200 | 758 |  |
| 63 | require Card access | 47 | -8 | 13/15 | 77 | 781 |  |
| 64 | require PayID | 45 | -1 |  |  | 788 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 65 | restore audit profile | 48 | -49 | 11/13 | 81 | 764 |  |
| 66 | clear audit requirements | 16 | -31 | 46/57 | 101 | 795 | not found: {"contains":"Clear all saved requirements"} |

## Errors

### 1 open app
```
12-06 08:01:29.273 E/australianrates( 5038): Not starting debugger since process cannot load the jdwp agent.
```

### 51 verify fixed was not applied
```
12-06 08:11:16.066 E/FrameTracker( 5038): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 open unsaved rate
```
12-06 08:11:28.856 E/FrameTracker( 5038): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 55 start compare from rates
```
12-06 08:11:40.036 E/FrameTracker( 5038): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 135 | 9 / 1806 |
| Savings | 7 / 95 | 7 / 715 |
| TD | 8 / 81 | 9 / 621 |

Visible tier observations: matched 54
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 333, bank response unavailable 5
CDR values within rate type and published term: value present 4715, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 26, source payment unverified 363, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

