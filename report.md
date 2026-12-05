# App explorer: 1.0.490 (546)

**Real-use session FAIL vs 1.0.490: 7 broken, 3 friction, 7 slower**

- Broken: "open term deposits" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open savings search" failed: UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- Broken: "open mortgage filter draft" failed: UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible []
- Broken: "start save from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "start compare from rates" failed: UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible []
- Broken: "require PayID" failed: UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []
- Broken: "clear audit requirements" failed: not found: {"contains":"Clear all saved requirements"}
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 4.4 s after "clear audit requirements"
- Slower: "expand eligibility" content 0.0 s to 2.3 s
- Slower: "back to rates" content 2.4 s to 7.7 s
- Slower: "start search from rates" content 0.0 s to 2.1 s
- Slower: "start filter rollback" content 0.2 s to 2.1 s
- Slower: "start save from rates" content 0.1 s to 2.2 s
- Slower: Dropped frames 59% to 88% on "clear audit requirements"
- Slower: "clear audit requirements" reaction from 2.2 s to at least 4.4 s

**Initial Rates readiness:** 92.4 s from JS start (at or above the 3 s target) · last blocker: rows

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 1 passed, 1 failed, 4 blocked
- Search and clear: 1 passed, 1 failed, 6 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 9 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 3 passed, 1 failed, 9 blocked
- Restore Savings profile: 1 passed, 1 failed, 1 blocked

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode session | 44 steps | crashes 0 | step failures 7 | settle timeouts 0 | steps with JS/native errors 1
Baseline 1.0.490

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 53649 | -7248 | 1531/2100 | 85 | 497 | 1 UI dump failures; 1 errors; start 4325ms |
| 2 | scroll rates 1 | 4351 | +3481 | 45/66 | 69 | 598 | boot js-start 84315, layout-mounted 84893, cache-read 85212, hydrated 85644, splash-hide 85644, manifest 87209, resolved 88174, core-fetched 104144, core-saved 107061, pricing-wait-suitability 108466, search-index-idle 108466, details-start 109367, details-fetched 133218, rows-prepared 145945, detail-filters-idle 145945, leading-requested 145945, last-pricing 145945, suitability-built 150088, post-refresh-wait 150946, leading-scoped 161895, leading-page 161895, refresh-done 175017, pricing-ready 175787, last-rows 175787, rates-ready 176700, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 274, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26951, filter-runs 2, filter-rows 37686, filter-yields 17, filter-ms 384, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 104 |
| 3 | scroll rates 2 | 770 | -27 | 24/32 | 73 | 637 |  |
| 4 | scroll rates back | 697 | -57 |  |  | 491 |  |
| 5 | open product | 38 | -2332 | 16/25 | 85 | 557 |  |
| 6 | scroll product | 723 | -85 | 51/79 | 85 | 642 |  |
| 7 | expand visible fees | 36 | -6 | 8/15 | 73 | 646 |  |
| 8 | expand product facts | 37 | -3 | 92/149 | 81 | 689 |  |
| 9 | scroll product fees | 798 | -9 | 32/55 | 77 | 685 |  |
| 10 | scroll product eligibility | 765 | +6 | 33/53 | 81 | 679 |  |
| 11 | expand eligibility | 38 | +23 | 9/13 | 57 | 653 |  |
| 12 | expand constraints | 37 | -2254 | 7/14 | 69 | 652 |  |
| 13 | scroll product sources | 795 | +34 | 27/36 | 85 | 652 |  |
| 14 | back to rates | 4667 | +4625 | 12/22 | 57 | 661 |  |
| 15 | open lenders | 37 | -3 | 18/22 | 250 | 659 |  |
| 16 | scroll lenders | 852 | -2 | 21/22 | 129 | 658 |  |
| 17 | back from lenders | 42 | +4 | 8/10 | 150 | 657 |  |
| 18 | switch to savings and see a priced account | 55 | +15 | 50/75 | 81 | 669 |  |
| 19 | switch to term deposits and see a priced offer | 42 | -11 | 73/109 | 81 | 674 |  |
| 20 | switch to home loans | 46 | 0 | 16/27 | 69 | 686 |  |
| 21 | open filters | 40 | -6 | 24/28 | 150 | 685 |  |
| 22 | close filters | 36 | -8 | 8/10 | 105 | 683 |  |
| 23 | open market | 40 | -1 | 17/30 | 65 | 686 |  |
| 24 | open rba | 2719 | -78 | 85/100 | 61 | 702 |  |
| 25 | scroll rba | 793 | +5 | 33/55 | 69 | 695 |  |
| 26 | back from rba | 39 | -2 | 10/19 | 73 | 695 |  |
| 27 | scroll market | 761 | -39 | 27/44 | 77 | 695 |  |
| 28 | open saved | 38 | -4 | 12/18 | 89 | 699 |  |
| 29 | return to rates | 50 | +9 | 20/36 | 69 | 700 |  |
| 30 | verify Income Plus rate history | 51 | -2 | 14/23 | 65 | 709 |  |
| 31 | start category switch | 50 | +5 | 14/23 | 73 | 709 |  |
| 32 | open term deposits | 43 | -3 | 14/26 | 81 | 717 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 33 | start search from rates | 52 | +3 |  |  | 711 |  |
| 34 | open savings search | 42 | 0 | 6/13 | 81 | 717 | UI assertion failed: missing [{"id":"compact-product-name"}], still visible [] |
| 35 | start filter rollback | 56 | -133 |  |  | 715 |  |
| 36 | open mortgage filter draft | 39 | -1 | 19/25 | 117 | 721 | UI assertion failed: missing [{"label":"Fixed","clickable":true,"selected":false}], still visible [] |
| 37 | start save from rates | 58 | +1 | 1/1 | 16 | 722 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 38 | start compare from rates | 50 | -2238 |  |  | 721 | UI assertion failed: missing [{"label":"Home loans","selected":true},{"contains":", Comparison rate ","clickable":true,"index":0}], still visible [] |
| 39 | open savings profile | 101 | +55 | 21/29 | 150 | 727 |  |
| 40 | open savings features | 37 | -1 | 21/25 | 150 | 721 |  |
| 41 | require Card access | 41 | +4 | 13/15 | 89 | 785 |  |
| 42 | require PayID | 67 | +29 |  |  | 749 | UI assertion failed: missing [{"label":"PayID","checked":true}], still visible [] |
| 43 | restore audit profile | 49 | -55 | 12/15 | 109 | 751 |  |
| 44 | clear audit requirements | 20 | -18 | 49/56 | 101 | 757 | not found: {"contains":"Clear all saved requirements"} |

## Errors

### 1 open app
```
12-05 11:26:09.492 E/australianrates( 5266): Not starting debugger since process cannot load the jdwp agent.
```
**Rate evidence: findings** · Published edition app-payload-2026-12-05-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 139 | 11 / 1872 |
| Savings | 6 / 99 | 6 / 731 |
| TD | 4 / 85 | 4 / 595 |

Visible tier observations: matched 37
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 5
Direct bank CDR product checks: read 343, register brand unresolved 2
CDR values within rate type and published term: value present 4945, value absent 1, retail scope differs 9, retail scope unverified 15, source payment unverified 622, source payment conflict 17, retail payment corroborated 24
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: No visible product rows, UI assertion failed: missing [{"id":"compact-product-name"}], still visible []
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing

