# App explorer: 1.0.602 (658)

**Real-use session FAIL vs 1.0.598: 1 broken, 8 friction, 4 slower**

- Broken: 17.3 s loading capture window · loading samples at least 15.3 s apart on "open mortgage filter draft"
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.2 s after "open savings profile"
- Friction: No reaction for at least 6.5 s after "require PayID"
- Friction: No reaction for at least 4.3 s after "require Unlimited transactions"
- Friction: No reaction for at least 6.5 s after "require Bill payment"
- Friction: No reaction for at least 6.5 s after "save four savings features"
- Friction: No reaction for at least 4.3 s after "restore audit profile"
- Friction: No reaction for at least 6.6 s after "leave savings profile"
- Slower: "open bank behaviour" content 3.1 s to 6.2 s
- Slower: "start category switch" content 0.1 s to 3.0 s
- Slower: "inspect savings quote" content 3.1 s to 8.4 s
- Slower: "return from two-rate comparison" content 2.5 s to 6.9 s

**Initial Rates readiness:** 28.9 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.7 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 13 passed, 0 failed, 0 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Crawl destination verification:** 9 verified, 0 unverified

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode full | 159 steps | crashes 0 | step failures 0 | settle timeouts 1 | steps with JS/native errors 16
Baseline 1.0.598
**Audit live: outcome failed | 865 s | audit log 849786 bytes (audit-log.txt) https://paste.c-net.org/6b4ad1b1-523a-be66-cf51-d6017b6bcf19 | debug log 5846417 bytes read from host https://paste.c-net.org/dca9aa95-134a-7b00-a705-1cb006d14095**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 11802 | -3097 | 152/253 | 77 | 613 | 1 errors; start 2114ms |
| 2 | open Rates from Market | 3466 | -28817 | 83/145 | 73 | 665 |  |
| 3 | open product | 40 | -14 | 17/27 | 77 | 692 | boot js-start 973920, layout-mounted 974426, cache-read 974543, hydrated 974719, splash-hide 974719, manifest 976079, resolved 976146, core-fetched 980996, core-saved 981424, browse-ready 981462, market-core 981551, details-start 985259, rows-prepared 995768, search-index-idle 995768, detail-filters-idle 995768, leading-requested 995768, last-intent 995768, last-pricing 996137, leading-scoped 1000057, leading-page 1000057, pricing-ready 1001822, last-rows 1001822, rates-ready 1002810, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 33, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 5053, filter-runs 2, filter-rows 36294, filter-yields 17, filter-ms 624, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 219 |
| 4 | scroll product | 771 | -15 | 27/60 | 61 | 692 |  |
| 5 | scroll open fees and features | 7524 | +6756 | 42/88 | 61 | 811 |  |
| 6 | scroll open eligibility and constraints | 763 | -2538 | 31/49 | 73 | 616 |  |
| 7 | scroll product sources | 788 | +80 | 29/61 | 73 | 631 |  |
| 8 | scroll past attributes to history | 738 | -86 | 31/57 | 85 | 638 |  |
| 9 | back to rates | 42 | -3 | 39/68 | 73 | 624 |  |
| 10 | scroll rates 1 | 771 | +16 | 30/50 | 77 | 658 |  |
| 11 | scroll rates 2 | 736 | -46 | 22/31 | 85 | 779 |  |
| 12 | scroll rates back | 688 | -21 |  |  | 755 |  |
| 13 | restore rates list after scrolls | 19 | -8 | 24/38 | 53 | 767 |  |
| 14 | open lenders | 43 | -9794 | 21/25 | 150 | 781 |  |
| 15 | scroll lenders | 787 | -73 | 20/23 | 125 | 756 |  |
| 16 | back from lenders | 37 | -10 | 8/8 | 133 | 746 |  |
| 17 | switch to savings and see a priced account | 38 | -34 | 32/53 | 73 | 755 |  |
| 18 | open savings published catalogue from rates | 36 | -6706 | 21/36 | 117 | 751 |  |
| 19 | back from savings catalogue | 32 | -8 | 22/33 | 85 | 766 |  |
| 20 | switch to term deposits and see a priced offer | 3011 | -286 | 50/87 | 69 | 804 |  |
| 21 | open td published catalogue from rates | 48 | +4 | 23/39 | 97 | 792 |  |
| 22 | back from td catalogue | 39 | -1 | 20/34 | 97 | 825 |  |
| 23 | switch to home loans | 39 | -22 | 8/12 | 89 | 881 |  |
| 24 | open filters | 49 | -19 | 17/20 | 250 | 858 |  |
| 25 | close filters | 34 | -32 | 7/9 | 150 | 829 |  |
| 26 | open market from rates changes | 50 | -9 | 34/62 | 57 | 834 |  |
| 27 | return to rates after changes | 53 | +14 | 15/24 | 113 | 847 |  |
| 28 | open market | 34 | -14 | 19/33 | 65 | 850 |  |
| 29 | open bank behaviour | 2218 | +2159 | 18/36 | 73 | 862 |  |
| 30 | compare responses to cuts | 40 | -18 | 6/15 | 34 | 860 |  |
| 31 | return from bank behaviour | 34 | -13 | 18/33 | 61 | 857 |  |
| 32 | open bank response fact sheet | 41 | -75 | 26/52 | 65 | 861 |  |
| 33 | verify and dismiss native bank response share | 14 | -3 | 10/19 | 150 | 857 |  |
| 34 | return from bank response fact sheet | 40 | 0 | 9/25 | 65 | 860 |  |
| 35 | open rba | 2541 | -53 | 54/86 | 53 | 874 |  |
| 36 | scroll rba | 797 | +72 | 28/57 | 69 | 867 |  |
| 37 | back from rba | 33 | -14 | 8/20 | 69 | 869 |  |
| 38 | collapse market movers before sharing | 39 | -26 | 7/15 | 48 | 866 |  |
| 39 | open customer benefit ranks | 36 | -36 | 10/14 | 53 | 868 |  |
| 40 | collapse customer benefit before sharing | 58 | +9 | 5/13 | 44 | 867 |  |
| 41 | verify and dismiss native Market changes share | 16 | 0 | 25/59 | 77 | 870 |  |
| 42 | scroll market | 749 | -30 | 26/44 | 73 | 868 |  |
| 43 | open saved | 43 | +2 | 22/41 | 77 | 870 |  |
| 44 | open saved bonus planner | 43 | -4 | 7/14 | 81 | 869 |  |
| 45 | inspect savings switch costs | 43 | -10 | 7/12 | 65 | 870 |  |
| 46 | collapse savings switch costs | 37 | -6 | 5/14 | 53 | 870 |  |
| 47 | return to rates | 50 | -2 | 15/23 | 97 | 852 |  |
| 48 | verify Income Plus rate history | 101 | -2720 | 18/33 | 200 | 630 | 1 errors |
| 49 | start category switch | 18 | -105 | 63/111 | 73 | 437 | boot js-start 1448710, layout-mounted 1449186, hydrated 1450200, splash-hide 1450200, cache-read 1451635, core-ready 1451653, manifest 1455335, resolved 1455352, rows-prepared 1460139, search-index-idle 1460139, detail-filters-idle 1460139, leading-requested 1460139, last-intent 1460139, last-pricing 1460605, leading-scoped 1463081, leading-page 1463081, pricing-ready 1464189, last-rows 1464189, rates-ready 1464562, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 11, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2416, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 233, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 77 |
| 50 | open term deposits | 6483 | +2217 | 135/253 | 69 | 460 |  |
| 51 | verify term deposit rates | 772 | -75 | 32/50 | 73 | 466 |  |
| 52 | inspect term deposit quote | 40 | -12 | 22/31 | 73 | 478 |  |
| 53 | return from term deposit quote | 43 | +1 | 13/23 | 65 | 485 |  |
| 54 | restore home loans | 50 | -23048 | 16/27 | 65 | 528 |  |
| 55 | start search from rates | 21 | +3 | 40/74 | 69 | 493 |  |
| 56 | open savings search | 45 | -6463 | 32/65 | 69 | 556 |  |
| 57 | inspect savings quote | 4439 | +4389 | 17/28 | 73 | 563 |  |
| 58 | return from savings quote | 38 | -11 | 14/23 | 73 | 571 |  |
| 59 | search Macquarie | 134 | +96 | 68/83 | 113 | 585 |  |
| 60 | verify Macquarie result | 17 | -4546 | 13/15 | 16 | 574 | 2 errors |
| 61 | clear query and restore results | 57 | -14756 | 18/26 | 85 | 588 |  |
| 62 | return from savings search | 3127 | -231 | 52/85 | 69 | 613 |  |
| 63 | start filter rollback | 20 | +3 | 14/22 | 46 | 634 | 29 errors |
| 64 | open mortgage filter draft | 22304 | -52 | 19/21 | 109 | 622 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4634 | -239 |  |  |  |  |
| 66 | start save from rates | 18 | -1 | 17/21 | 85 | 654 |  |
| 67 | open unsaved rate | 58 | -3 | 15/28 | 81 | 659 |  |
| 68 | save a rate | 52 | -10 | 22/24 | 150 | 650 |  |
| 69 | keep alerts off | 43 | -6 | 4/4 | 150 | 650 |  |
| 70 | leave saved product | 38 | -3 | 13/21 | 48 | 666 |  |
| 71 | restart with a saved rate | 7060 | -3231 | 67/122 | 85 | 319 | 1 errors; start 3032ms |
| 72 | verify saved rate after restart | 45 | -4457 | 25/45 | 133 | 309 |  |
| 73 | dismiss update before saved product | 16 | -1 |  |  | 314 |  |
| 74 | open product from saved rates | 82 | +39 | 17/26 | 97 | 520 |  |
| 75 | remove saved rate | 39 | -11 | 6/16 | 48 | 503 |  |
| 76 | leave removed product | 43 | -1 | 12/23 | 69 | 504 |  |
| 77 | follow browse rates recovery | 4402 | -18991 | 78/142 | 73 | 531 |  |
| 78 | start compare from rates | 19 | -7012 | 13/22 | 65 | 548 | boot js-start 1659701, layout-mounted 1660044, hydrated 1661291, splash-hide 1661291, cache-read 1663220, core-ready 1663324, market-core 1663542, manifest 1664834, resolved 1664862, post-refresh-wait 1665725, rows-prepared 1721755, search-index-idle 1721755, detail-filters-idle 1721755, leading-requested 1721755, last-intent 1721755, last-pricing 1722851, leading-scoped 1725731, leading-page 1725731, pricing-ready 1727744, last-rows 1727744, rates-ready 1728888, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4102, filter-runs 2, filter-rows 36294, filter-yields 22, filter-ms 811, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 204 |
| 79 | enter selection mode | 43 | -2 | 10/18 | 42 | 552 |  |
| 80 | select first comparison rate | 43 | +2 | 11/16 | 61 | 558 |  |
| 81 | select second comparison rate | 42 | -19 | 10/16 | 57 | 648 |  |
| 82 | open two-rate comparison | 84 | +40 | 45/79 | 69 | 745 |  |
| 83 | return from two-rate comparison | 4457 | +4417 | 20/29 | 85 | 613 |  |
| 84 | open savings profile | 14 | -8 | 9/26 | 57 | 605 |  |
| 85 | open savings features | 32 | -8828 | 20/24 | 150 | 587 |  |
| 86 | require Card access | 35 | -19 | 9/14 | 77 | 601 |  |
| 87 | require PayID | 8711 | -305 | 11/16 | 77 | 605 |  |
| 88 | require Unlimited transactions | 6469 | -2444 | 9/15 | 85 | 684 |  |
| 89 | require Bill payment | 8673 | -200 | 10/16 | 61 | 750 |  |
| 90 | save four savings features | 8622 | -328 | 11/16 | 97 | 744 |  |
| 91 | open savings rate kinds | 37 | -3 | 20/25 | 200 | 730 |  |
| 92 | choose ongoing savings | 34 | -8 | 15/20 | 77 | 735 |  |
| 93 | reconcile saved savings matches | 26 | -6665 | 25/56 | 61 | 748 |  |
| 94 | narrow saved accounts to an empty search | 4561 | -48 | 61/73 | 85 | 745 |  |
| 95 | reset empty savings view | 45 | -3 | 15/23 | 57 | 731 | 2 errors |
| 96 | open a priced matching account | 41 | -10 | 20/34 | 61 | 740 |  |
| 97 | restore audit profile | 15 | 0 | 9/24 | 46 | 737 |  |
| 98 | clear audit requirements | 35 | -10 | 30/65 | 61 | 737 |  |
| 99 | leave savings profile | 8765 | -2378 | 12/25 | 57 | 751 |  |
| 100 | restore home loans rates | 17 | -3771 | 56/97 | 73 | 779 |  |
| 101 | cold start | 1639 | -3446 | 30/47 | 200 | 322 | 1 errors; start 1160ms |
| 102 | /browse | 17 | -3307 | 18/24 | 81 | 525 | boot js-start 1941961, layout-mounted 1942130, hydrated 1942130, splash-hide 1942130, cache-read 1944115, core-ready 1944127, market-core 1944171, manifest 1945236, resolved 1945319, post-refresh-wait 1946217, rows-prepared 1955583, search-index-idle 1955583, detail-filters-idle 1955583, leading-requested 1955583, last-intent 1955583, last-pricing 1955845, leading-scoped 1956455, leading-page 1956455, pricing-ready 1956956, last-rows 1956956, rates-ready 1957142, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 810, filter-runs 2, filter-rows 36294, filter-yields 17, filter-ms 99, sort-runs 1, sort-rows 1997, sort-yields 3, sort-ms 34 |
| 103 | /watchlist | 16 | -2 | 9/18 | 65 | 521 |  |
| 104 | /market | 15 | -3 | 9/18 | 53 | 524 |  |
| 105 | /tools | 3526 | +3509 | 22/40 | 200 | 238 | 1 errors |
| 106 | /trends | 14 | -2 | 18/34 | 117 | 288 |  |
| 107 | /search | 23 | +6 | 30/45 | 73 | 672 | boot js-start 1981193, layout-mounted 1981322, hydrated 1981456, splash-hide 1981456, cache-read 1982946, core-ready 1982961, rows-prepared 1983183, search-index-idle 1983183, detail-filters-idle 1983183, last-intent 1983183, manifest 1986345, resolved 1986386, post-refresh-wait 1987155, leading-requested 2015704, last-pricing 2015792, leading-scoped 2016804, leading-page 2016804, pricing-ready 2017276, last-rows 2017276, rates-ready 2017441, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 800, pricing-yields 10, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 12178, filter-yields 3, filter-ms 66, sort-runs 1, sort-rows 1997, sort-yields 1, sort-ms 21 |
| 108 | /banks | 16 | -13 | 31/44 | 89 | 693 |  |
| 109 | /bank-behaviour | 14 | -2 | 23/36 | 89 | 700 |  |
| 110 | /bank-rates | 15 | -2200 | 17/30 | 65 | 729 |  |
| 111 | /categories | 18 | -4450 | 27/41 | 85 | 755 |  |
| 112 | /catalogue | 14 | -1 | 28/47 | 85 | 708 |  |
| 113 | /compare | 17 | +1 | 14/18 | 97 | 706 |  |
| 114 | /matches | 14 | -2348 | 30/49 | 85 | 720 |  |
| 115 | /calculator | 13 | -8 | 13/27 | 53 | 728 |  |
| 116 | /projections | 14 | -3 | 19/29 | 69 | 759 |  |
| 117 | /profile | 13 | -2 | 13/24 | 53 | 756 |  |
| 118 | /research | 14 | -2 | 17/33 | 57 | 768 |  |
| 119 | /rba | 14 | -2 | 14/28 | 46 | 786 |  |
| 120 | /rba-response | 15 | 0 | 15/32 | 65 | 792 |  |
| 121 | /settings | 15 | -1 | 16/34 | 57 | 799 |  |
| 122 | /about | 13 | -2 | 12/27 | 48 | 822 |  |
| 123 | /terms | 15 | -1 | 12/25 | 65 | 831 |  |
| 124 | /privacy | 14 | -3 | 2/2 | 16 | 834 |  |
| 125 | /third-party-notices | 15 | -1 | 13/27 | 48 | 842 |  |
| 126 | /node | 16 | -1 | 32/50 | 85 | 839 |  |
| 127 | /passthrough | 14 | -3 | 31/53 | 105 | 854 |  |
| 128 | /calculation-receipt | 14 | -3 | 13/24 | 57 | 843 |  |
| 129 | /rate-receipt | 15 | 0 | 9/10 | 81 | 846 |  |
| 130 | warm resume | 816 | -20 | 6/6 | 53 | 869 | start 288ms |
| 131 | cold relaunch | 1883 | -5166 | 32/56 | 200 | 322 | 1 errors; start 1284ms |
| 132 | about | 13 | -2246 | 9/25 | 61 | 325 |  |
| 133 | audit screen | 44 | -7 | 82/239 | 48 | 319 |  |
| 134 | audit 0 min | 0 | 0 | 23/28 | 85 | 624 |  |
| 135 | audit 2 min | 0 |  | 1215/1522 | 93 | 1116 | 80 errors |
| 136 | audit 4 min | 0 | 0 | 755/904 | 97 | 1234 | 80 errors |
| 137 | audit 5 min | 0 |  | 505/670 | 85 | 1201 | 80 errors |
| 138 | audit 7 min | 0 | 0 | 863/1121 | 89 | 1282 | 80 errors |
| 139 | audit 8 min | 0 | 0 | 767/994 | 93 | 1312 | 80 errors |
| 140 | audit 10 min | 0 | 0 | 295/384 | 85 | 1431 | 76 errors |
| 141 | audit 11 min | 0 | 0 | 751/943 | 93 | 1390 | 80 errors |
| 142 | audit 12 min | 0 | 0 | 179/238 | 36 | 1434 |  |
| 143 | audit 14 min | 0 |  | 31/51 | 65 | 1386 |  |
| 144 | audit finished | 0 | 0 | 97/241 | 57 | 1406 |  |
| 145 | audit result 1 | 0 | 0 | 82/229 | 57 | 1410 |  |
| 146 | audit result 2 | 0 | 0 | 21/57 | 48 | 1407 |  |
| 147 | audit result 3 | 0 | 0 | 23/55 | 61 | 1405 |  |
| 148 | audit result 4 | 0 | 0 | 23/55 | 61 | 1408 |  |
| 149 | audit result 5 | 0 | 0 | 22/53 | 57 | 1409 |  |
| 150 | audit result 6 | 0 | 0 | 21/57 | 57 | 1407 |  |
| 151 | audit result 7 | 0 | 0 | 21/59 | 57 | 1410 |  |
| 152 | audit result 8 | 0 | 0 | 13/29 | 69 | 1411 |  |
| 153 | audit result 9 | 0 | 0 | 9/28 | 42 | 1409 |  |
| 154 | audit result 10 | 0 | 0 | 9/29 | 44 | 1413 |  |
| 155 | audit result 11 | 0 | 0 | 11/28 | 57 | 1411 |  |
| 156 | audit result 12 | 0 | 0 | 10/29 | 46 | 1411 |  |
| 157 | about for debug log | 17 | -21427 | 26/59 | 48 | 1288 |  |
| 158 | debug log screen | 17 | -2 | 79/238 | 48 | 1276 |  |
| 159 | debug log uploaded | 0 | 0 | 22/31 | 81 | 1508 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23454): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 8410 for commandId: blur
```

## Errors

### 1 open app
```
12-28 16:47:43.894 E/australianrates(17649): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
12-28 16:55:38.269 E/australianrates(23454): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
12-28 16:57:28.773 E/FrameTracker(23454): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-28 16:57:31.183 E/FrameTracker(23454): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	... 19 more
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.os.Handler.dispatchMessage(Handler.java:99)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.os.Handler.handleCallback(Handler.java:958)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.os.Looper.loop(Looper.java:294)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.os.Looper.loopOnce(Looper.java:205)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
12-28 16:57:52.043 E/unknown:MountItemDispatcher(23454): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
12-28 16:59:09.509 E/australianrates(26150): Not starting debugger since process cannot load the jdwp agent.
```

### 95 reset empty savings view
```
12-28 17:02:56.607 E/FrameTracker(26150): force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>
12-28 17:02:59.040 E/FrameTracker(26150): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 101 cold start
```
12-28 17:03:52.724 E/australianrates(29943): Not starting debugger since process cannot load the jdwp agent.
```

### 105 /tools
```
12-28 17:04:31.857 E/australianrates(30507): Not starting debugger since process cannot load the jdwp agent.
```

### 131 cold relaunch
```
12-28 17:09:35.039 E/australianrates( 2697): Not starting debugger since process cannot load the jdwp agent.
```

### 135 audit 2 min
```
12-28 17:10:47.802 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9158.4,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":269.2,"liveStage:revision:verified:ms":117.1,"liveStage:Core asset:downloaded:ms":242.5,"liveStage:Core asset:hash-verified:ms":6.7,"liveStage:Core asset:native-inflated-and-text-decoded:ms":245.1,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":0,"liveStage:Core asset:decoded:ms":149.3,"liveStage:core:history-sealed:ms":0.1,"liveStage:core:normalized:ms":457.5,"liveStage:Details asset:downloaded:ms":1376.3,"liveStage:Details asset:hash-verified:ms":51,"liveStage:Details asset:native-inflated-and-t…
12-28 17:10:47.803 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:10:47.803 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:10:47.803 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:10:47.803 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:10:47.803 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:10:47.803 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:10:47.803 E/unknown:ReactNative( 2697): _next@1:596975
```

### 136 audit 4 min
```
12-28 17:13:19.962 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-first-pass.route.rates.search.compare.page.1","label":"route.rates: search.compare.page.1 (first-pass)","kind":"journey","status":"fail","durationMs":1684.1,"metrics":{"journeyId":"route.rates.search.compare.page.1","journeyLabel":"route.rates: search.compare.page.1","iteration":"cold","passId":"first-pass","scenarioId":"route.rates","semanticActionId":"search.compare.page.1","depth":2,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":10,"actionRevisionAfter":11,"renderRevisionBefore":"state-56","renderRevisionAfter":"state-65","actionResultEvidence":"{\"selectionToken\":\"1#Qudos Bank|d702289f-02a7-4d4a-a781-5bab566c0721|TRANS_AND_SAVINGS_ACCOUNTS|Cash Management Account\",\"resultIndex\":795,\"pageSize\":20,\…
12-28 17:13:19.963 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:13:19.963 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:13:19.963 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:13:19.963 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:13:19.963 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:13:19.963 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:13:19.963 E/unknown:ReactNative( 2697): _next@1:596975
```

### 137 audit 5 min
```
12-28 17:14:59.528 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-first-pass.sample.catalogue.1.product.open","label":"sample.catalogue.1: product.open (first-pass)","kind":"journey","status":"fail","durationMs":1319.1,"metrics":{"journeyId":"sample.catalogue.1.product.open","journeyLabel":"sample.catalogue.1: product.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.1","semanticActionId":"product.open","depth":0,"plannedExpectedPath":"/product/Qudos%20Bank%7Cd702289f-02a7-4d4a-a781-5bab566c0721%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCash%20Management%20Account","expectedPath":"/product/Qudos%20Bank%7Cd702289f-02a7-4d4a-a781-5bab566c0721%7CTRANS_AND_SAVINGS_ACCOUNTS%7CCash%20Management%20Account","expectedSurface":"product.details","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":306.9,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":…
12-28 17:14:59.529 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:14:59.529 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:14:59.529 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:14:59.529 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:14:59.529 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:14:59.529 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:14:59.529 E/unknown:ReactNative( 2697): _next@1:596975
```

### 138 audit 7 min
```
12-28 17:16:11.178 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
12-28 17:16:11.181 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:16:11.181 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:16:11.181 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:16:11.181 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:16:11.181 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:16:11.181 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:16:11.181 E/unknown:ReactNative( 2697): _next@1:596975
```

### 139 audit 8 min
```
12-28 17:17:57.146 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.open","label":"route.rates-mortgage-scope: search.open (repeat)","kind":"journey","status":"fail","durationMs":10006,"metrics":{"journeyId":"route.rates-mortgage-scope.search.open","journeyLabel":"route.rates-mortgage-scope: search.open","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":278,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"navigationCommitMs":406,"firstReadyFrameObserved":false,"readinessMs":9319.8,"backgroundSettleMs":0,"back…
12-28 17:17:57.147 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:17:57.147 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:17:57.147 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:17:57.147 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:17:57.147 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:17:57.147 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:17:57.147 E/unknown:ReactNative( 2697): _next@1:596975
```

### 140 audit 10 min
```
12-28 17:19:39.877 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-repeat.route.calculator.calculator.projections.open","label":"route.calculator: calculator.projections.open (repeat)","kind":"journey","status":"fail","durationMs":996.9,"metrics":{"journeyId":"route.calculator.calculator.projections.open","journeyLabel":"route.calculator: calculator.projections.open","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.projections.open","depth":1,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"projections.inputs","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":17,"actionRevisionAfter":18,"renderRevisionBefore":"2026-12-29:055def135107…:state-13","actionResultEvidence":"{\"expectedPath\":\"/calculator\"}","actionMs":225.1,"preActionWaitMs":3.4,"preActionQuietWindowReused":true,"…
12-28 17:19:39.878 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:19:39.878 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:19:39.878 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:19:39.878 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:19:39.878 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:19:39.878 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:19:39.878 E/unknown:ReactNative( 2697): _next@1:596975
```

### 141 audit 11 min
```
12-28 17:20:23.149 E/ReactNativeJS( 2697): [AR error] perf-audit: {"kind":"check","sessionId":"pa-my7j9oeu-16612090f7735a4e","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.4,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
12-28 17:20:23.151 E/unknown:ReactNative( 2697): ?anon_0_@1:3903442
12-28 17:20:23.151 E/unknown:ReactNative( 2697): ?anon_0_@1:3909247
12-28 17:20:23.151 E/unknown:ReactNative( 2697): SyntheticError@1:164922
12-28 17:20:23.151 E/unknown:ReactNative( 2697): Wrapper@1:165437
12-28 17:20:23.151 E/unknown:ReactNative( 2697): _callSuper@1:150301
12-28 17:20:23.151 E/unknown:ReactNative( 2697): _construct@1:165785
12-28 17:20:23.151 E/unknown:ReactNative( 2697): _next@1:596975
```
**Rate evidence: findings** · Published edition app-payload-2026-12-29-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 5 / 126 | 10 / 1662 |
| Savings | 6 / 87 | 6 / 622 |
| TD | 8 / 72 | 8 / 557 |

Visible tier observations: matched 64
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 12
Direct bank CDR product checks: read 295, bank response unavailable 16
CDR values within rate type and published term: value present 4095, retail scope differs 9, retail scope unverified 15, source payment conflict 17, retail payment corroborated 24, source payment unverified 475, unmatched scope 12
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `USD Term Deposit` · 5 gaps · `P2M 5000–49999`, `P3M 50000–99999`, `P12M 5000–49999`, `P1M 5000–49999`, `P6M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

