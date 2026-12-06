# App explorer: 1.0.503 (559)

**Real-use session FAIL vs 1.0.503: 5 broken, 14 friction, 7 slower**

- Broken: "expand visible fees again" failed: no reaction to tap on "Show Fees"
- Broken: "Baseline unavailable" with no action on "open bank response"
- Broken: "open unsaved rate" failed: UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible []
- Broken: "select second comparison rate" failed: not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false}
- Broken: "narrow saved accounts to an empty search" failed: UI assertion failed: missing ["No matching products"], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "expand visible fees"
- Friction: No reaction for at least 5.3 s after "expand visible fees again"
- Friction: "expand visible fees again" needed a second tap
- Friction: No reaction for at least 5.5 s after "scroll product sources"
- Friction: No reaction for at least 5.4 s after "start search from rates"
- Friction: No reaction for at least 6.2 s after "start filter rollback"
- Friction: No reaction for at least 5.4 s after "start save from rates"
- Friction: No reaction for at least 4.5 s after "open unsaved rate"
- Friction: No reaction for at least 4.4 s after "select second comparison rate"
- Friction: No reaction for at least 4.4 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "require Bill payment"
- Friction: No reaction for at least 4.5 s after "open savings rate kinds"
- Friction: No reaction for at least 4.5 s after "leave savings profile"
- Slower: "expand visible fees" reaction from 2.5 s to at least 4.5 s
- Slower: Dropped frames 55% to 73% on "expand constraints"
- Slower: "scroll product sources" reaction from 3.2 s to at least 5.5 s
- Slower: "start compare from rates" content 2.2 s to 3.9 s
- Slower: "select second comparison rate" reaction from 2.7 s to at least 4.4 s
- Slower: Dropped frames 48% to 72% on "open savings profile"
- Slower: "clear audit requirements" content 0.0 s to 2.2 s

**Initial Rates readiness:** 105.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 6 passed, 0 failed, 0 blocked
- Saved rate lifecycle: 1 passed, 1 failed, 8 blocked
- Compare two rates: 3 passed, 1 failed, 2 blocked
- Saved Savings matches: 10 passed, 1 failed, 2 blocked
- Restore Savings profile: 3 passed, 0 failed, 0 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode session | 73 steps | crashes 0 | step failures 4 | settle timeouts 0 | steps with JS/native errors 6
Baseline 1.0.503

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 55042 | +827 | 1680/2212 | 89 | 469 | 1 UI dump failures; 1 errors; start 4682ms |
| 2 | scroll rates 1 | 6065 | +5228 | 21/38 | 81 | 449 | boot js-start 78032, layout-mounted 78524, cache-read 78797, hydrated 79575, splash-hide 79575, manifest 80873, resolved 81914, core-fetched 93312, core-saved 95804, pricing-wait-suitability 97492, search-index-idle 97492, details-start 97951, details-fetched 123726, rows-prepared 148976, detail-filters-idle 148976, leading-requested 148976, last-pricing 148976, suitability-built 149818, post-refresh-wait 155062, leading-scoped 164502, leading-page 164502, refresh-done 181239, pricing-ready 182550, last-rows 182550, rates-ready 183410, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 275, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 30893, filter-runs 2, filter-rows 36482, filter-yields 16, filter-ms 374, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 87 |
| 3 | scroll rates 2 | 884 | +125 | 39/52 | 81 | 656 |  |
| 4 | scroll rates back | 692 | -111 |  |  | 586 |  |
| 5 | open product | 58 | -5196 | 17/27 | 85 | 601 |  |
| 6 | scroll product | 3364 | +2600 | 55/81 | 73 | 622 |  |
| 7 | expand visible fees | 42 | -5 |  |  | 633 |  |
| 8 | expand visible fees again | 44 |  | 9/17 | 48 | 631 | no reaction to tap on "Show Fees" |
| 9 | expand product facts | 40 | 0 | 41/68 | 85 | 650 |  |
| 10 | scroll product fees | 784 | +57 | 31/53 | 77 | 646 |  |
| 11 | scroll product eligibility | 808 | +10 | 28/44 | 81 | 632 |  |
| 12 | expand eligibility | 14 | -31 | 211/296 | 81 | 619 |  |
| 13 | expand constraints | 15 | -30 | 212/292 | 81 | 624 |  |
| 14 | scroll product sources | 763 | -24 | 25/35 | 73 | 613 |  |
| 15 | back to rates | 41 | -9174 | 14/22 | 65 | 634 |  |
| 16 | open lenders | 43 | -2 | 18/22 | 250 | 629 |  |
| 17 | scroll lenders | 920 | +86 | 21/24 | 133 | 626 |  |
| 18 | back from lenders | 41 | -15 | 7/7 | 150 | 632 |  |
| 19 | switch to savings and see a priced account | 42 | -20 | 52/70 | 85 | 652 |  |
| 20 | switch to term deposits and see a priced offer | 58 | +11 | 66/91 | 81 | 671 |  |
| 21 | switch to home loans | 41 | -10 | 19/29 | 69 | 703 |  |
| 22 | open filters | 53 | +5 | 23/26 | 150 | 700 |  |
| 23 | close filters | 43 | -5 | 6/8 | 150 | 700 |  |
| 24 | open market | 42 | -17 | 19/32 | 65 | 716 |  |
| 25 | open bank response | 46 | -13 | 31/44 | 77 | 703 |  |
| 26 | back from bank response | 49 | +4 | 14/25 | 73 | 673 |  |
| 27 | open rba | 2417 | -271 | 15/26 | 65 | 689 |  |
| 28 | scroll rba | 793 | +13 | 35/55 | 73 | 680 |  |
| 29 | back from rba | 39 | -16 | 10/19 | 73 | 681 |  |
| 30 | scroll market | 730 | -67 | 15/26 | 65 | 680 |  |
| 31 | open saved | 41 | -10 | 19/31 | 81 | 683 |  |
| 32 | return to rates | 46 | -2 | 21/33 | 61 | 684 |  |
| 33 | verify Income Plus rate history | 51 | -20 | 12/24 | 73 | 687 |  |
| 34 | start category switch | 53 | +5 | 15/25 | 97 | 696 |  |
| 35 | open term deposits | 96 | +48 | 15/27 | 73 | 700 |  |
| 36 | verify term deposit rates | 770 | -57 | 35/52 | 69 | 699 |  |
| 37 | inspect term deposit quote | 40 | -17 | 19/29 | 73 | 704 |  |
| 38 | return from term deposit quote | 48 | -11 | 16/25 | 77 | 703 |  |
| 39 | restore home loans | 50 | +2 | 14/28 | 65 | 717 |  |
| 40 | start search from rates | 48 | -10 | 1/2 | 16 | 719 |  |
| 41 | open savings search | 40 | -7 | 17/29 | 65 | 725 |  |
| 42 | inspect savings quote | 41 | -2 | 17/30 | 65 | 722 |  |
| 43 | return from savings quote | 46 | +3 | 13/23 | 65 | 721 |  |
| 44 | search Macquarie | 1375 | -993 | 61/72 | 150 | 750 | 1 errors |
| 45 | verify Macquarie result | 15 | -2 | 13/15 | 16 | 733 |  |
| 46 | clear query and restore results | 41 | -3 | 40/47 | 150 | 747 |  |
| 47 | return from savings search | 39 | -9 | 28/40 | 93 | 759 |  |
| 48 | start filter rollback | 51 | -14 | 16/21 | 16 | 750 |  |
| 49 | open mortgage filter draft | 47 | +6 | 23/26 | 150 | 756 |  |
| 50 | select fixed in draft | 35 | -12 | 9/13 | 101 | 755 |  |
| 51 | discard unsaved filter draft | 37 | -2 | 12/14 | 121 | 757 |  |
| 52 | verify fixed was not applied | 40 | -8 | 24/28 | 350 | 762 | 1 errors |
| 53 | close verified filter draft | 39 | -2 | 10/13 | 150 | 760 |  |
| 54 | start save from rates | 52 | -16 | 12/19 | 16 | 766 | 1 errors |
| 55 | open unsaved rate | 37 | -2 | 2/3 | 42 | 757 | UI assertion failed: missing [{"label":"Save","clickable":true},"Calculate"], still visible [] |
| 56 | start compare from rates | 61 | +6 | 1/2 | 16 | 762 | 1 errors |
| 57 | enter selection mode | 37 | -2 | 8/11 | 61 | 772 |  |
| 58 | select first comparison rate | 37 | -21 | 9/15 | 77 | 766 |  |
| 59 | select second comparison rate | 14 | -35 |  |  | 768 | not found: {"contains":", Comparison rate ","clickable":true,"index":0,"selected":false} |
| 60 | open savings profile | 54 | -1 | 18/25 | 81 | 792 |  |
| 61 | open savings features | 35 | -3 | 21/23 | 150 | 768 |  |
| 62 | require Card access | 37 | -10 | 13/15 | 48 | 814 |  |
| 63 | require PayID | 37 | -8 |  |  | 829 |  |
| 64 | require Unlimited transactions | 44 |  | 21/28 | 81 | 756 |  |
| 65 | require Bill payment | 37 |  |  |  | 760 |  |
| 66 | save four savings features | 39 |  | 20/22 | 113 | 757 |  |
| 67 | open savings rate kinds | 38 |  |  |  | 761 |  |
| 68 | choose ongoing savings | 46 |  | 42/48 | 150 | 785 |  |
| 69 | reconcile saved savings matches | 49 |  | 44/59 | 77 | 788 |  |
| 70 | narrow saved accounts to an empty search | 2678 |  | 52/59 | 97 | 779 | UI assertion failed: missing ["No matching products"], still visible [] |
| 71 | restore audit profile | 118 | +70 | 57/82 | 73 | 775 | 1 errors |
| 72 | clear audit requirements | 42 | +26 | 18/33 | 61 | 772 |  |
| 73 | leave savings profile | 45 |  |  |  | 781 |  |

## Errors

### 1 open app
```
12-06 08:20:55.996 E/australianrates( 4857): Not starting debugger since process cannot load the jdwp agent.
```

### 44 search Macquarie
```
12-06 08:30:58.122 E/FrameTracker( 4857): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 52 verify fixed was not applied
```
12-06 08:32:03.093 E/FrameTracker( 4857): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 54 start save from rates
```
12-06 08:32:15.809 E/FrameTracker( 4857): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
```

### 56 start compare from rates
```
12-06 08:32:27.731 E/FrameTracker( 4857): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 71 restore audit profile
```
12-06 08:35:08.269 E/FrameTracker( 4857): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```
**Rate evidence: findings** · Published edition app-payload-2026-12-06-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 6 / 135 | 9 / 1806 |
| Savings | 5 / 95 | 5 / 715 |
| TD | 8 / 81 | 8 / 621 |

Visible tier observations: matched 43
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 8
Direct bank CDR product checks: read 335
CDR values within rate type and published term: value present 4725, source unit unverified 1, value absent 3, retail scope differs 9, retail scope unverified 15, source payment conflict 1, retail payment corroborated 2, source payment unverified 371, unmatched scope 1
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)

