# App explorer: 1.0.601 (657)

**Real-use session FAIL vs 1.0.600: 7 broken, 6 friction, 11 slower**

- Broken: 19.9 s loading capture window · loading samples at least 17.8 s apart on "start category switch"
- Broken: 17.6 s loading capture window · loading samples at least 15.6 s apart on "start search from rates"
- Broken: 17.4 s loading capture window · loading samples at least 15.4 s apart on "start filter rollback"
- Broken: Could not verify that the spinner cleared within 15.0 s on "start save from rates" because the UI hierarchy was unavailable
- Broken: Could not verify that the spinner cleared within 15.0 s on "start compare from rates" because the UI hierarchy was unavailable
- Broken: 17.7 s loading capture window · loading samples at least 15.1 s apart on "open savings profile"
- Broken: 18.8 s loading capture window · loading samples at least 15.8 s apart on "restore audit profile"
- Friction: 20.4 s loading capture window · loading samples at least 14.1 s apart on "open app"
- Friction: No reaction for at least 5.1 s after "scroll rates back"
- Friction: No reaction for at least 20.2 s after "start search from rates"
- Friction: No reaction for at least 20.2 s after "start compare from rates"
- Friction: No reaction for at least 18.1 s after "open savings profile"
- Friction: No reaction for at least 19.3 s after "restore audit profile"
- Slower: "open savings published catalogue from rates" content 3.0 s to 7.8 s
- Slower: "return from bank response fact sheet" content 2.3 s to 4.4 s
- Slower: "start category switch" content 0.1 s to 2.2 s
- Slower: "start search from rates" content 0.0 s to 22.4 s
- Slower: "start search from rates" reaction from 2.1 s to at least 20.2 s
- Slower: "start filter rollback" content 0.0 s to 7.0 s
- Slower: "start save from rates" content 0.0 s to 8.8 s
- Slower: "start compare from rates" content 0.0 s to 24.6 s
- Slower: "start compare from rates" reaction from 2.1 s to at least 20.2 s
- Slower: "open savings profile" content 0.0 s to 20.9 s
- Slower: "restore audit profile" content 0.0 s to 22.5 s

**Initial Rates readiness:** 69.1 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 26.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 0 passed, 1 failed, 5 blocked
- Search and clear: 0 passed, 1 failed, 7 blocked
- Discard temporary filters: 0 passed, 1 failed, 5 blocked
- Saved rate lifecycle: 0 passed, 1 failed, 11 blocked
- Compare two rates: 0 passed, 1 failed, 5 blocked
- Saved Savings matches: 0 passed, 1 failed, 12 blocked
- Restore Savings profile: 0 passed, 1 failed, 3 blocked

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode session | 56 steps | crashes 0 | step failures 0 | settle timeouts 7 | steps with JS/native errors 3
Baseline 1.0.600

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 26781 | +12971 | 422/615 | 81 | 651 | 1 errors; start 3201ms |
| 2 | open Rates from Market | 23264 | +9668 | 471/692 | 81 | 648 |  |
| 3 | open product | 175 | +130 | 18/27 | 77 | 678 | boot js-start 69350, layout-mounted 69675, cache-read 69729, hydrated 69861, splash-hide 69861, manifest 71279, resolved 71451, core-fetched 87478, core-saved 89539, browse-ready 89767, market-core 90311, details-start 96162, rows-prepared 107586, search-index-idle 107586, detail-filters-idle 107586, leading-requested 107586, last-intent 107586, last-pricing 108176, leading-scoped 131396, leading-page 131396, pricing-ready 135678, last-rows 135678, rates-ready 138469, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 26247, filter-runs 2, filter-rows 36323, filter-yields 31, filter-ms 2008, sort-runs 1, sort-rows 1997, sort-yields 4, sort-ms 540 |
| 4 | scroll product | 811 | +46 | 32/52 | 73 | 675 |  |
| 5 | scroll open fees and features | 813 | +71 | 29/53 | 69 | 716 |  |
| 6 | scroll open eligibility and constraints | 812 | -24 | 42/67 | 73 | 786 |  |
| 7 | scroll product sources | 807 | -85 | 25/47 | 77 | 794 |  |
| 8 | scroll past attributes to history | 748 | -93 | 22/32 | 73 | 682 |  |
| 9 | back to rates | 63 | +15 | 44/65 | 77 | 749 |  |
| 10 | scroll rates 1 | 752 | -63 | 33/57 | 73 | 883 |  |
| 11 | scroll rates 2 | 832 | +87 | 26/35 | 69 | 608 |  |
| 12 | scroll rates back | 699 | -18 |  |  | 660 |  |
| 13 | restore rates list after scrolls | 15 | -2 | 16/25 | 65 | 754 |  |
| 14 | open lenders | 43 | -35 | 21/25 | 200 | 768 |  |
| 15 | scroll lenders | 821 | -74 | 21/22 | 150 | 780 |  |
| 16 | back from lenders | 43 | -8 | 7/7 | 150 | 764 |  |
| 17 | switch to savings and see a priced account | 39 | -12 | 37/60 | 73 | 751 |  |
| 18 | open savings published catalogue from rates | 4510 | +4457 | 19/37 | 105 | 751 |  |
| 19 | back from savings catalogue | 38 | -15 | 20/28 | 93 | 757 |  |
| 20 | switch to term deposits and see a priced offer | 3062 | -270 | 62/88 | 77 | 798 |  |
| 21 | open td published catalogue from rates | 50 | -1 | 21/35 | 101 | 779 |  |
| 22 | back from td catalogue | 40 | -3 | 20/31 | 89 | 812 |  |
| 23 | switch to home loans | 43 | -9 | 6/10 | 150 | 867 |  |
| 24 | open filters | 55 | +1 | 24/25 | 200 | 852 |  |
| 25 | close filters | 46 | -2 | 6/9 | 250 | 832 |  |
| 26 | open market from rates changes | 41 | -11 | 34/57 | 65 | 838 |  |
| 27 | return to rates after changes | 123 | +73 | 19/24 | 117 | 850 |  |
| 28 | open market | 38 | -25 | 17/30 | 97 | 854 |  |
| 29 | open bank behaviour | 52 | 0 | 20/31 | 125 | 863 |  |
| 30 | compare responses to cuts | 41 | -42 | 6/15 | 53 | 858 |  |
| 31 | return from bank behaviour | 41 | -2301 | 20/32 | 77 | 861 |  |
| 32 | open bank response fact sheet | 41 | -23 | 34/53 | 81 | 862 |  |
| 33 | verify and dismiss native bank response share | 14 | -4 | 11/19 | 150 | 861 |  |
| 34 | return from bank response fact sheet | 2315 | +2261 | 15/25 | 61 | 862 |  |
| 35 | open rba | 2665 | -22 | 84/110 | 65 | 839 |  |
| 36 | scroll rba | 742 | -34 | 31/56 | 65 | 817 |  |
| 37 | back from rba | 38 | -13 | 10/20 | 65 | 820 |  |
| 38 | collapse market movers before sharing | 33 | -15 | 8/14 | 69 | 815 |  |
| 39 | open customer benefit ranks | 36 | -12 | 8/15 | 53 | 817 |  |
| 40 | collapse customer benefit before sharing | 34 | -15 | 6/12 | 81 | 816 |  |
| 41 | verify and dismiss native Market changes share | 14 | -1 | 25/46 | 69 | 818 |  |
| 42 | scroll market | 748 | -23 | 26/43 | 73 | 816 |  |
| 43 | open saved | 36 | -17 | 19/33 | 77 | 818 |  |
| 44 | open saved bonus planner | 33 | -17 | 8/12 | 48 | 817 |  |
| 45 | inspect savings switch costs | 37 | -21 | 9/12 | 61 | 818 |  |
| 46 | collapse savings switch costs | 36 | -15 | 7/14 | 57 | 818 |  |
| 47 | return to rates | 35 | -26 | 17/23 | 105 | 835 |  |
| 48 | verify Income Plus rate history | 50 | -76 | 21/31 | 250 | 450 | 1 errors |
| 49 | start category switch | 22234 | +22151 | 83/133 | 77 | 472 | no settle; boot js-start 584075, layout-mounted 584735, hydrated 585794, splash-hide 585794, cache-read 587331, core-ready 587350, manifest 590912, resolved 591028, rows-prepared 594324, search-index-idle 594324, detail-filters-idle 594324, leading-requested 594324, last-intent 594324, last-pricing 595143, leading-scoped 598098, leading-page 598098, pricing-ready 599302, last-rows 599302, rates-ready 599877, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2919, filter-runs 1, filter-rows 12184, filter-yields 3, filter-ms 299, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 135 |
| 50 | start search from rates | 22363 | +22343 | 17/29 | 73 | 506 | no settle; 1 UI dump failures |
| 51 | start filter rollback | 22327 | +22308 | 136/204 | 73 | 525 | no settle; 1 UI dump failures |
| 52 | close leftover temporary filters | 2021 | -3027 |  |  |  |  |
| 53 | start save from rates | 23694 | +23674 | 450/672 | 77 | 616 | no settle; 1 UI dump failures |
| 54 | start compare from rates | 24560 | +24541 | 699/1039 | 77 | 927 | no settle; 1 UI dump failures; 1 errors |
| 55 | open savings profile | 20895 | +20878 | 551/898 | 73 | 936 | no settle |
| 56 | restore audit profile | 22474 | +22457 | 580/948 | 73 | 781 | no settle |

## Errors

### 1 open app
```
12-25 14:51:45.195 E/australianrates( 4876): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-25 15:00:20.790 E/australianrates(12098): Not starting debugger since process cannot load the jdwp agent.
```

### 54 start compare from rates
```
12-25 15:03:00.565 E/IPCThreadState(12098): Binder transaction failure: 1040591/29189/-22
```
**Rate evidence: findings** · Published edition app-payload-2026-12-25-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 127 | 10 / 1670 |
| Savings | 5 / 88 | 5 / 630 |
| TD | 5 / 74 | 5 / 568 |

Visible tier observations: matched 35
List-to-detail quotes: Mortgage matched, Savings unverified, TD unverified
Historical changes: selected tier core delta matches 4
Direct bank CDR product checks: read 292, bank response unavailable 19
Bank rate evidence within rate type and published term (CDR plus exact retail corroboration): value present 4053, retail scope differs 9, retail scope unverified 15, source payment unverified 650, source payment conflict 11, unmatched scope 13
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- open savings search: Checkpoint missing
- verify Macquarie result: Checkpoint missing
- clear query and restore results: Checkpoint missing
- open term deposits: Checkpoint missing
- verify term deposit rates: Checkpoint missing
- restore home loans: Checkpoint missing
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

