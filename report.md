# App explorer: 1.0.611 (667)

**Real-use session FAIL vs 1.0.604: 4 broken, 7 friction, 7 slower**

- Broken: "Last 7 days · Unavailable · Partial" with no action on "verify and dismiss native Market changes share"
- Broken: "Unavailable" with no action on "scroll market"
- Broken: 15.5 s loading capture window · loading samples at least 13.4 s apart on "open mortgage filter draft"
- Broken: "reconcile saved savings matches" failed: UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible []
- Friction: No reaction for at least 5.2 s after "scroll rates back"
- Friction: No reaction for at least 4.4 s after "open savings profile"
- Friction: No reaction for at least 4.5 s after "require PayID"
- Friction: No reaction for at least 6.8 s after "require Bill payment"
- Friction: No reaction for at least 20.2 s after "reconcile saved savings matches"
- Friction: No reaction for at least 4.4 s after "restore audit profile"
- Friction: No reaction for at least 4.4 s after "leave savings profile"
- Slower: "return to rates after changes" content 3.2 s to 5.4 s
- Slower: "inspect savings quote" content 2.7 s to 4.5 s
- Slower: "return from two-rate comparison" content 2.3 s to 5.1 s
- Slower: "reconcile saved savings matches" content 0.0 s to 22.4 s
- Slower: "reconcile saved savings matches" reaction from 2.0 s to at least 20.2 s
- Slower: "leave savings profile" content 2.2 s to 10.0 s
- Slower: "leave savings profile" reaction from 2.2 s to at least 4.4 s

**Initial Rates readiness:** 30.2 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)
**First verified priced Rates card:** 6.0 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)

**Extended journeys**

- Rate change evidence: 1 passed, 0 failed, 0 blocked
- Product categories: 6 passed, 0 failed, 0 blocked
- Search and clear: 8 passed, 0 failed, 0 blocked
- Discard temporary filters: 1 passed, 1 failed, 4 blocked
- Saved rate lifecycle: 12 passed, 0 failed, 0 blocked
- Compare two rates: 6 passed, 0 failed, 0 blocked
- Saved Savings matches: 9 passed, 1 failed, 3 blocked
- Restore Savings profile: 4 passed, 0 failed, 0 blocked

**Loading outside the scripted session:** 2 capture windows of at least 15 s, 1 with incomplete hierarchy evidence

- #123 /node: 17.8 s loading capture window · loading samples at least 15.7 s apart · 20.3 s without confirming that loading cleared
- #107 /bank-rates: 18.0 s loading capture window · loading samples at least 13.4 s apart

**Crawl destination verification:** 8 verified, 1 unverified

- #123 /node: expected Rates; observed Rates; after screenshot Rates; settle budget exceeded (audit coverage gap)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode full | 156 steps | crashes 0 | step failures 2 | settle timeouts 4 | steps with JS/native errors 17
Baseline 1.0.604
**Audit live: outcome failed | 853 s | audit log 819482 bytes (audit-log.txt) https://paste.c-net.org/352c2c0d-f8bd-ca2b-ab60-e90ad6a3c206 | debug log 5615201 bytes read from host https://paste.c-net.org/c2401c5a-5f64-dedc-d91d-44e47ff80c0f**

Collection: complete | Coverage: incomplete | Details: incomplete

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | open app | 13274 | +1739 | 181/312 | 81 | 571 | 1 errors; start 2017ms |
| 2 | open Rates from Market | 3855 | +584 | 65/119 | 73 | 622 |  |
| 3 | open product | 41 | +6 | 13/25 | 81 | 644 | boot js-start 1047867, layout-mounted 1048321, cache-read 1048519, hydrated 1048802, splash-hide 1048802, manifest 1050007, resolved 1050129, core-fetched 1056238, core-saved 1057021, browse-ready 1057077, market-core 1057251, details-start 1060566, rows-prepared 1071638, search-index-idle 1071638, detail-filters-idle 1071638, leading-requested 1071638, last-intent 1071638, last-pricing 1071976, leading-scoped 1075027, leading-page 1075027, pricing-ready 1076945, last-rows 1076945, rates-ready 1078018, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 32, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4369, filter-runs 2, filter-rows 34851, filter-yields 18, filter-ms 596, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 310 |
| 4 | scroll product | 785 | +54 | 27/58 | 65 | 647 |  |
| 5 | scroll open fees and features | 12695 | +11970 | 58/124 | 73 | 579 |  |
| 6 | scroll open eligibility and constraints | 751 | +1 | 31/57 | 61 | 578 |  |
| 7 | scroll product sources | 785 | +35 | 28/62 | 69 | 604 |  |
| 8 | scroll past attributes to history | 785 | -2441 | 23/60 | 73 | 595 |  |
| 9 | back to rates | 41 | -2315 | 35/65 | 69 | 582 |  |
| 10 | scroll rates 1 | 788 | -14 | 34/59 | 69 | 652 |  |
| 11 | scroll rates 2 | 721 | -4 | 23/32 | 85 | 700 |  |
| 12 | scroll rates back | 698 | -6 |  |  | 717 |  |
| 13 | restore rates list after scrolls | 19 | +4 | 22/37 | 65 | 735 |  |
| 14 | open lenders | 54 | +16 | 20/23 | 150 | 722 |  |
| 15 | scroll lenders | 766 | +16 | 22/24 | 125 | 735 |  |
| 16 | back from lenders | 43 | +4 | 8/9 | 200 | 732 |  |
| 17 | switch to savings and see a priced account | 53 | +14 | 35/68 | 65 | 744 |  |
| 18 | open savings published catalogue from rates | 57 | +23 | 20/34 | 85 | 741 |  |
| 19 | back from savings catalogue | 45 | +4 | 19/32 | 89 | 707 |  |
| 20 | switch to term deposits and see a priced offer | 3001 | +2964 | 48/85 | 73 | 748 |  |
| 21 | open td published catalogue from rates | 51 | +14 | 23/37 | 109 | 730 |  |
| 22 | back from td catalogue | 40 | +6 | 21/29 | 97 | 762 |  |
| 23 | switch to home loans | 47 | +13 | 7/9 | 117 | 802 |  |
| 24 | open filters | 69 | +32 | 22/26 | 250 | 805 |  |
| 25 | close filters | 42 | +9 | 10/11 | 101 | 783 |  |
| 26 | open market from rates changes | 51 | +11 | 24/44 | 81 | 790 |  |
| 27 | return to rates after changes | 2309 | +2276 | 16/20 | 125 | 822 |  |
| 28 | open market | 49 | +7 | 19/31 | 97 | 809 |  |
| 29 | open bank behaviour | 48 | +16 | 18/35 | 117 | 816 |  |
| 30 | compare responses to other RBA direction | 755 |  | 21/38 | 77 | 777 |  |
| 31 | return from bank behaviour | 47 | +10 | 21/33 | 73 | 772 |  |
| 32 | open bank response fact sheet | 43 | +8 | 24/43 | 85 | 774 |  |
| 33 | verify and dismiss native bank response share | 15 | +2 | 12/21 | 85 | 772 |  |
| 34 | return from bank response fact sheet | 42 | +6 | 8/24 | 69 | 775 |  |
| 35 | open rba | 2741 | +23 | 57/76 | 69 | 786 |  |
| 36 | scroll rba | 748 | -37 | 27/58 | 61 | 780 |  |
| 37 | back from rba | 46 | +3 | 10/19 | 65 | 783 |  |
| 38 | collapse market movers before sharing | 43 | +10 | 7/13 | 53 | 779 |  |
| 39 | open customer benefit ranks | 54 | +24 | 7/15 | 42 | 781 |  |
| 40 | collapse customer benefit before sharing | 55 | +22 | 8/14 | 61 | 779 |  |
| 41 | verify and dismiss native Market changes share | 14 | +1 | 27/61 | 57 | 783 |  |
| 42 | scroll market | 758 | +54 | 22/48 | 65 | 781 |  |
| 43 | open saved | 48 | +14 | 20/36 | 81 | 783 |  |
| 44 | open saved bonus planner | 46 | +13 | 9/14 | 53 | 782 |  |
| 45 | inspect savings switch costs | 40 | +3 | 9/14 | 61 | 783 |  |
| 46 | collapse savings switch costs | 46 | +15 | 7/12 | 57 | 783 |  |
| 47 | return to rates | 43 | +11 | 9/18 | 89 | 803 |  |
| 48 | verify Income Plus rate history | 2749 | -204 | 20/33 | 200 | 434 | 1 errors |
| 49 | start category switch | 14 | -8 | 52/98 | 65 | 428 | boot js-start 1546112, layout-mounted 1546632, hydrated 1546960, splash-hide 1546960, cache-read 1549438, core-ready 1549455, manifest 1553165, resolved 1553315, rows-prepared 1558268, search-index-idle 1558268, detail-filters-idle 1558268, leading-requested 1558268, last-intent 1558268, last-pricing 1558933, leading-scoped 1560792, leading-page 1560792, pricing-ready 1561562, last-rows 1561562, rates-ready 1561944, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 8, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1905, filter-runs 1, filter-rows 11569, filter-yields 2, filter-ms 161, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 74 |
| 50 | open term deposits | 6006 | -259 | 103/195 | 65 | 462 |  |
| 51 | verify term deposit rates | 794 | +57 | 30/53 | 65 | 473 |  |
| 52 | inspect term deposit quote | 45 | +6 | 18/31 | 65 | 485 |  |
| 53 | return from term deposit quote | 49 | +13 | 13/20 | 97 | 490 |  |
| 54 | restore home loans | 43 | +11 | 20/27 | 81 | 580 |  |
| 55 | start search from rates | 20 | +7 | 44/87 | 65 | 487 |  |
| 56 | open savings search | 53 | -2890 | 23/44 | 65 | 563 |  |
| 57 | inspect savings quote | 4672 | +4636 | 15/29 | 69 | 584 |  |
| 58 | return from savings quote | 40 | +4 | 12/23 | 69 | 588 |  |
| 59 | search Macquarie | 85 | -8829 | 55/78 | 150 | 616 |  |
| 60 | verify Macquarie result | 19 | +5 | 10/15 | 16 | 606 | 1 errors |
| 61 | clear query and restore results | 56 | +7 | 18/30 | 69 | 626 |  |
| 62 | return from savings search | 3541 | +541 | 62/102 | 73 | 667 |  |
| 63 | start filter rollback | 17 | +2 | 18/23 | 65 | 663 | 29 errors |
| 64 | open mortgage filter draft | 22398 | +93 | 17/21 | 200 | 663 | no settle; 1 UI dump failures |
| 65 | close leftover temporary filters | 4764 | +181 |  |  |  |  |
| 66 | start save from rates | 18 | +1 | 14/18 | 101 | 633 |  |
| 67 | open unsaved rate | 49 | -9 | 13/29 | 69 | 642 |  |
| 68 | save a rate | 46 | +11 | 20/27 | 200 | 634 |  |
| 69 | keep alerts off | 46 | +16 | 4/5 | 150 | 633 |  |
| 70 | leave saved product | 45 | +13 | 12/21 | 85 | 651 |  |
| 71 | restart with a saved rate | 6679 | -2676 | 76/134 | 89 | 320 | 1 errors; start 2900ms |
| 72 | verify saved rate after restart | 47 | +12 | 21/45 | 81 | 319 |  |
| 73 | dismiss update before saved product | 17 | +5 |  |  | 308 |  |
| 74 | open product from saved rates | 49 | +18 | 13/27 | 85 | 601 |  |
| 75 | remove saved rate | 49 | +16 | 7/16 | 38 | 604 |  |
| 76 | leave removed product | 49 | +16 | 11/22 | 61 | 605 |  |
| 77 | follow browse rates recovery | 3992 | -799 | 101/177 | 69 | 634 |  |
| 78 | start compare from rates | 18 | +6 | 17/33 | 61 | 649 | boot js-start 1755639, layout-mounted 1756080, hydrated 1757147, splash-hide 1757147, cache-read 1760139, core-ready 1760170, market-core 1760363, manifest 1761722, resolved 1761747, post-refresh-wait 1762548, rows-prepared 1819041, search-index-idle 1819041, detail-filters-idle 1819041, leading-requested 1819041, last-intent 1819041, last-pricing 1819877, leading-scoped 1823900, leading-page 1823900, pricing-ready 1825575, last-rows 1825575, rates-ready 1826621, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 4757, filter-runs 2, filter-rows 34851, filter-yields 19, filter-ms 592, sort-runs 1, sort-rows 1836, sort-yields 4, sort-ms 309 |
| 79 | enter selection mode | 70 | +34 | 11/17 | 53 | 655 |  |
| 80 | select first comparison rate | 53 | +20 | 8/14 | 48 | 660 |  |
| 81 | select second comparison rate | 45 | +14 | 66/115 | 65 | 684 |  |
| 82 | open two-rate comparison | 60 | +20 | 21/33 | 113 | 572 |  |
| 83 | return from two-rate comparison | 2363 | +2327 | 20/31 | 77 | 581 |  |
| 84 | open savings profile | 15 | -1 | 9/25 | 61 | 577 |  |
| 85 | open savings features | 46 | -6502 | 22/26 | 150 | 572 |  |
| 86 | require Card access | 53 | +22 | 10/14 | 65 | 581 |  |
| 87 | require PayID | 6645 | +82 | 11/16 | 57 | 679 |  |
| 88 | require Unlimited transactions | 4604 | -1980 | 9/16 | 65 | 681 |  |
| 89 | require Bill payment | 9001 | +2541 | 13/14 | 69 | 672 |  |
| 90 | save four savings features | 4541 | -1974 | 15/17 | 97 | 677 |  |
| 91 | open savings rate kinds | 44 | +12 | 24/27 | 105 | 660 |  |
| 92 | choose ongoing savings | 54 | +15 | 15/23 | 93 | 679 |  |
| 93 | reconcile saved savings matches | 22357 | +22335 | 27/54 | 57 | 671 | no settle; 1 UI dump failures; UI assertion failed: missing [{"contains":"Outside standard view"},{"id":"rate-card-Savings","contains":"%"}], still visible [] |
| 94 | restore audit profile | 17 | +5 | 9/23 | 57 | 669 |  |
| 95 | clear audit requirements | 44 | +14 | 31/66 | 65 | 670 |  |
| 96 | leave savings profile | 6681 | +6647 | 19/41 | 69 | 690 |  |
| 97 | restore home loans rates | 18 | -7780 | 56/88 | 81 | 716 |  |
| 98 | cold start | 4297 | -13771 | 27/44 | 200 | 317 | 1 errors; start 1292ms |
| 99 | /browse | 23 | +10 | 17/27 | 101 | 615 | boot js-start 2055355, layout-mounted 2055509, hydrated 2055590, splash-hide 2055590, cache-read 2057393, core-ready 2057404, market-core 2057446, manifest 2058609, resolved 2058619, post-refresh-wait 2059106, rows-prepared 2069615, search-index-idle 2069615, detail-filters-idle 2069615, leading-requested 2069615, last-intent 2069615, last-pricing 2069866, leading-scoped 2070420, leading-page 2070420, pricing-ready 2070938, last-rows 2070938, rates-ready 2071147, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 30, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 814, filter-runs 2, filter-rows 34851, filter-yields 16, filter-ms 94, sort-runs 1, sort-rows 1836, sort-yields 2, sort-ms 27 |
| 100 | /watchlist | 19 | +3 | 11/18 | 65 | 618 |  |
| 101 | /market | 15 | +2 | 11/18 | 57 | 621 |  |
| 102 | /tools | 2569 | +2556 | 18/30 | 250 | 249 | 1 errors |
| 103 | /trends | 17 | +2 | 17/30 | 125 | 225 |  |
| 104 | /search | 17 | +1 | 30/46 | 150 | 526 | boot js-start 2096198, layout-mounted 2096360, hydrated 2096489, splash-hide 2096489, cache-read 2098139, core-ready 2098152, rows-prepared 2098330, search-index-idle 2098330, detail-filters-idle 2098330, last-intent 2098330, manifest 2101662, resolved 2101692, post-refresh-wait 2102175, leading-requested 2122149, last-pricing 2122248, leading-scoped 2123106, leading-page 2123106, pricing-ready 2123586, last-rows 2123586, rates-ready 2123723, pricing-starts 3, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-scope-ms 931, pricing-yields 13, pricing-tier-scan 1, pricing-tier-scan-reused 1, filter-runs 1, filter-rows 11569, filter-yields 3, filter-ms 56, sort-runs 1, sort-rows 1836, sort-yields 1, sort-ms 19 |
| 105 | /banks | 18 | +6 | 28/42 | 85 | 546 |  |
| 106 | /bank-behaviour | 20 | +6 | 22/30 | 101 | 544 |  |
| 107 | /bank-rates | 20202 | +20190 | 16/31 | 57 | 655 | no settle |
| 108 | /categories | 2215 | +2199 | 21/37 | 73 | 534 |  |
| 109 | /catalogue | 16 | +4 | 27/43 | 89 | 526 |  |
| 110 | /compare | 15 | +2 | 12/16 | 97 | 527 |  |
| 111 | /matches | 31 | +18 | 31/50 | 77 | 530 |  |
| 112 | /calculator | 158 | +146 | 12/26 | 150 | 249 | 1 errors |
| 113 | /projections | 66 | +53 | 16/28 | 350 | 272 | 2 errors |
| 114 | /profile | 16 | +4 | 9/23 | 61 | 237 |  |
| 115 | /research | 15 | -27 | 17/32 | 65 | 327 |  |
| 116 | /rba | 15 | +3 | 11/26 | 69 | 332 |  |
| 117 | /rba-response | 17 | +4 | 20/34 | 65 | 330 |  |
| 118 | /settings | 15 | +2 | 14/31 | 48 | 341 |  |
| 119 | /about | 14 | +2 | 11/25 | 57 | 338 |  |
| 120 | /terms | 17 | +5 | 10/25 | 57 | 339 |  |
| 121 | /privacy | 15 | +3 |  |  | 338 |  |
| 122 | /third-party-notices | 15 | +3 | 11/25 | 53 | 342 |  |
| 123 | /node | 22387 | +22374 | 18/29 | 150 | 643 | no settle; 1 UI dump failures; Crawl destination not verified: Rates |
| 124 | /passthrough | 18 | +6 | 35/54 | 77 | 636 |  |
| 125 | /calculation-receipt | 16 | +4 | 14/23 | 53 | 575 |  |
| 126 | /rate-receipt | 4416 | +4404 | 5/10 | 69 | 640 |  |
| 127 | warm resume | 290 | -658 | 2/4 | 34 | 642 |  |
| 128 | cold relaunch | 4236 | +73 | 34/50 | 200 | 313 | 1 errors; start 1149ms |
| 129 | about | 15 | +2 | 11/24 | 69 | 311 |  |
| 130 | audit screen | 45 | +11 | 84/242 | 48 | 302 |  |
| 131 | audit 0 min | 0 | 0 | 19/23 | 81 | 696 |  |
| 132 | audit 2 min | 0 |  | 1200/1480 | 101 | 975 | 80 errors |
| 133 | audit 4 min | 0 | 0 | 706/845 | 101 | 1016 | 80 errors |
| 134 | audit 5 min | 0 |  | 531/665 | 93 | 1154 | 80 errors |
| 135 | audit 7 min | 0 | 0 | 887/1069 | 101 | 1114 | 80 errors |
| 136 | audit 8 min | 0 |  | 816/989 | 97 | 1163 | 80 errors |
| 137 | audit 10 min | 0 | 0 | 341/428 | 93 | 1239 | 80 errors |
| 138 | audit 11 min | 0 |  | 751/934 | 97 | 1248 | 80 errors |
| 139 | audit 13 min | 0 | 0 | 99/124 | 36 | 1259 |  |
| 140 | audit 14 min | 0 | 0 | 101/138 | 57 | 1301 |  |
| 141 | audit finished | 0 | 0 | 55/155 | 53 | 1298 |  |
| 142 | audit result 1 | 0 | 0 | 57/158 | 48 | 1303 |  |
| 143 | audit result 2 | 0 | 0 | 24/62 | 53 | 1300 |  |
| 144 | audit result 3 | 0 | 0 | 25/59 | 65 | 1298 |  |
| 145 | audit result 4 | 0 | 0 | 23/61 | 48 | 1301 |  |
| 146 | audit result 5 | 0 | 0 | 30/56 | 65 | 1303 |  |
| 147 | audit result 6 | 0 | 0 | 14/36 | 48 | 1300 |  |
| 148 | audit result 7 | 0 | 0 | 10/28 | 57 | 1300 |  |
| 149 | audit result 8 | 0 | 0 | 12/30 | 53 | 1303 |  |
| 150 | audit result 9 | 0 | 0 | 12/27 | 57 | 1301 |  |
| 151 | audit result 10 | 0 | 0 | 13/28 | 48 | 1301 |  |
| 152 | audit result 11 | 0 | 0 | 12/27 | 48 | 1304 |  |
| 153 | audit result 12 | 0 | 0 | 12/26 | 61 | 1302 |  |
| 154 | about for debug log | 17 | +2 | 21/56 | 42 | 1327 |  |
| 155 | debug log screen | 18 | +4 | 80/235 | 46 | 1328 |  |
| 156 | debug log uploaded | 0 | 0 | 21/34 | 77 | 1358 |  |

## Fatal lines
```
63 E/unknown:MountItemDispatcher(23846): Caused by: com.facebook.react.bridge.RetryableMountingLayerException: Unable to find viewState for tag: 9856 for commandId: blur
```

## Errors

### 1 open app
```
01-01 20:38:56.194 E/australianrates(17951): Not starting debugger since process cannot load the jdwp agent.
```

### 48 verify Income Plus rate history
```
01-01 20:47:14.183 E/australianrates(23846): Not starting debugger since process cannot load the jdwp agent.
```

### 60 verify Macquarie result
```
01-01 20:49:03.341 E/FrameTracker(23846): force finish cuj, time out: J<IME_INSETS_ANIMATION::1@0@com.eyex.australianrates>
```

### 63 start filter rollback
```
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	... 19 more
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.app.ActivityThread.main(ActivityThread.java:8177)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.os.Handler.dispatchMessage(Handler.java:99)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.os.Handler.handleCallback(Handler.java:958)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.os.Looper.loop(Looper.java:294)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.os.Looper.loopOnce(Looper.java:205)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1337)
01-01 20:49:26.896 E/unknown:MountItemDispatcher(23846): 	at android.view.Choreographer$CallbackRecord.run(Choreographer.java:1348)
```

### 71 restart with a saved rate
```
01-01 20:50:43.679 E/australianrates(26681): Not starting debugger since process cannot load the jdwp agent.
```

### 98 cold start
```
01-01 20:55:43.857 E/australianrates(30382): Not starting debugger since process cannot load the jdwp agent.
```

### 102 /tools
```
01-01 20:56:24.974 E/australianrates(30965): Not starting debugger since process cannot load the jdwp agent.
```

### 112 /calculator
```
01-01 20:58:25.995 E/australianrates(32483): Not starting debugger since process cannot load the jdwp agent.
```

### 113 /projections
```
01-01 20:58:42.687 E/australianrates(32724): Not starting debugger since process cannot load the jdwp agent.
01-01 20:58:43.589 E/unknown:StateWrapperImpl(32724): Race between StateWrapperImpl destruction and updateState
```

### 128 cold relaunch
```
01-01 21:01:55.957 E/australianrates( 3725): Not starting debugger since process cannot load the jdwp agent.
```

### 132 audit 2 min
```
01-01 21:03:09.748 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"manifest-network","label":"Live-source publication validation","kind":"network","status":"fail","durationMs":9265.9,"metrics":{"executionAttempted":true,"allowlistedSource":true,"validationStatus":"pass","performanceStatus":"fail","manifestValidated":true,"datesIndexValidated":true,"coreHashValidated":true,"detailsHashValidated":true,"nonTimingFailure":false,"liveStage:dates-index:fetched:ms":211.1,"liveStage:revision:verified:ms":100.3,"liveStage:Core asset:downloaded:ms":159.1,"liveStage:Core asset:hash-verified:ms":6.6,"liveStage:Core asset:native-inflated-and-text-decoded:ms":406.7,"liveStage:Core asset:inflated:ms":0,"liveStage:Core asset:text-decoded:ms":1,"liveStage:Core asset:decoded:ms":156.4,"liveStage:core:history-sealed:ms":0,"liveStage:core:normalized:ms":557.7,"liveStage:Details asset:downloaded:ms":1281.3,"liveStage:Details asset:hash-verified:ms":32.9,"liveStage:Details asset:native-inflated-and-t…
01-01 21:03:09.750 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:03:09.750 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:03:09.750 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:03:09.750 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:03:09.750 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:03:09.750 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:03:09.750 E/unknown:ReactNative( 3725): _next@1:597059
```

### 133 audit 4 min
```
01-01 21:05:42.509 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-first-pass.route.rates-sheets.search.open","label":"route.rates-sheets: search.open (first-pass)","kind":"journey","status":"fail","durationMs":2480.6,"metrics":{"journeyId":"route.rates-sheets.search.open","journeyLabel":"route.rates-sheets: search.open","iteration":"cold","passId":"first-pass","scenarioId":"route.rates-sheets","semanticActionId":"search.open","depth":0,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"router","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionMs":675.1,"avoidableWaitMs":0,"minimumJustifiedActions":1,"observedActions":1,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"forwardMs":1102.8,"forwardWorkMs":1102.8,"navigationCommitMs":771.8,"firstReadyFrameMs":330.9,"firstReadyFrameObserved":true,"read…
01-01 21:05:42.511 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:05:42.511 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:05:42.511 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:05:42.511 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:05:42.511 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:05:42.511 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:05:42.511 E/unknown:ReactNative( 3725): _next@1:597059
```

### 134 audit 5 min
```
01-01 21:07:21.920 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-first-pass.sample.catalogue.1.product.lender.open","label":"sample.catalogue.1: product.lender.open (first-pass)","kind":"journey","status":"fail","durationMs":1953.6,"metrics":{"journeyId":"sample.catalogue.1.product.lender.open","journeyLabel":"sample.catalogue.1: product.lender.open","iteration":"cold","passId":"first-pass","scenarioId":"sample.catalogue.1","semanticActionId":"product.lender.open","depth":1,"plannedExpectedPath":"/bank/BNK%20Bank%20(Goldfields%20Money_BCHL)","expectedPath":"/bank/BNK%20Bank%20(Goldfields%20Money_BCHL)","expectedSurface":"lender.details","actionSource":"product.details","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":7,"actionRevisionAfter":8,"renderRevisionBefore":"BNK Bank (Goldfields Money_BCHL)|1003|TRANS_AND_SAVINGS_ACCOUNTS|Cash Management Account:2:settled:history-deferred","renderRevis…
01-01 21:07:21.924 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:07:21.924 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:07:21.924 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:07:21.924 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:07:21.924 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:07:21.924 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:07:21.924 E/unknown:ReactNative( 3725): _next@1:597059
```

### 135 audit 7 min
```
01-01 21:08:32.275 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-first-pass.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (first-pass)","kind":"journey","status":"fail","durationMs":0.6,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"cold","passId":"first-pass","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true…
01-01 21:08:32.280 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:08:32.280 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:08:32.280 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:08:32.280 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:08:32.280 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:08:32.280 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:08:32.280 E/unknown:ReactNative( 3725): _next@1:597059
```

### 136 audit 8 min
```
01-01 21:10:29.879 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-repeat.route.rates-mortgage-scope.search.mortgage.scope.apply.0","label":"route.rates-mortgage-scope: search.mortgage.scope.apply.0 (repeat)","kind":"journey","status":"fail","durationMs":10007.7,"metrics":{"journeyId":"route.rates-mortgage-scope.search.mortgage.scope.apply.0","journeyLabel":"route.rates-mortgage-scope: search.mortgage.scope.apply.0","iteration":"warm","passId":"repeat","scenarioId":"route.rates-mortgage-scope","semanticActionId":"search.mortgage.scope.apply.0","depth":1,"plannedExpectedPath":"/browse","expectedPath":"/browse","expectedSurface":"rates.results","actionSource":"rates.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":35,"actionRevisionAfter":36,"renderRevisionBefore":"state-5","renderRevisionAfter":"state-7","actionMs":71.1,"preActionWaitMs":688.3,"preActionQuietWindowReused":false,"preActio…
01-01 21:10:29.880 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:10:29.880 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:10:29.880 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:10:29.880 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:10:29.880 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:10:29.880 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:10:29.880 E/unknown:ReactNative( 3725): _next@1:597059
```

### 137 audit 10 min
```
01-01 21:12:10.547 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-repeat.route.calculator.calculator.candidate.first","label":"route.calculator: calculator.candidate.first (repeat)","kind":"journey","status":"fail","durationMs":1467.8,"metrics":{"journeyId":"route.calculator.calculator.candidate.first","journeyLabel":"route.calculator: calculator.candidate.first","iteration":"warm","passId":"repeat","scenarioId":"route.calculator","semanticActionId":"calculator.candidate.first","depth":2,"plannedExpectedPath":"/product/ING%20BANK%20(Australia)%20Ltd%7C68a5c23f-36d8-42fe-b55b-a4849b815448%7CTRANS_AND_SAVINGS_ACCOUNTS%7CSavings%20Booster","expectedPath":"/product/Westpac%7CHLDefenceService%7CRESIDENTIAL_MORTGAGES%7CFlexi%20First%20Option%20Home%20Loan%20-%20Veterans","expectedSurface":"product.details","actionSource":"calculator.results","measurementMode":"semantic-action","executionAttempted":true,"actionInvoked":true,"actionCompleted":true,"actionRevisionBefore":16,"action…
01-01 21:12:10.552 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:12:10.552 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:12:10.552 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:12:10.552 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:12:10.552 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:12:10.552 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:12:10.552 E/unknown:ReactNative( 3725): _next@1:597059
```

### 138 audit 11 min
```
01-01 21:12:56.443 E/ReactNativeJS( 3725): [AR error] perf-audit: {"kind":"check","sessionId":"pa-mydhbwu2-eced66b8e9f7e0a3","check":{"id":"deep-repeat.route.saved.product.calculate.open","label":"route.saved: product.calculate.open (repeat)","kind":"journey","status":"fail","durationMs":0.7,"metrics":{"journeyId":"route.saved.product.calculate.open","journeyLabel":"route.saved: product.calculate.open","iteration":"warm","passId":"repeat","scenarioId":"route.saved","semanticActionId":"product.calculate.open","depth":2,"plannedExpectedPath":"/calculator","expectedPath":"/calculator","expectedSurface":"calculator.results","continuedAfterFailure":true,"routeStateInvalidated":true,"executionAttempted":false,"actionInvoked":false,"actionCompleted":false,"firstReadyFrameObserved":false,"minimumJustifiedActions":1,"observedActions":0,"retries":0,"validationFailures":0,"backtracks":0,"repeatedFields":0,"scrollDetours":0,"modalInterruptions":0,"avoidableWaitMs":0,"runtimeErrors":0,"incidentalRuntimeErrors":0,"nonTimingFailure":true,"optional":true,"optionalRe…
01-01 21:12:56.447 E/unknown:ReactNative( 3725): ?anon_0_@1:3903588
01-01 21:12:56.447 E/unknown:ReactNative( 3725): ?anon_0_@1:3909393
01-01 21:12:56.447 E/unknown:ReactNative( 3725): SyntheticError@1:165012
01-01 21:12:56.447 E/unknown:ReactNative( 3725): Wrapper@1:165527
01-01 21:12:56.447 E/unknown:ReactNative( 3725): _callSuper@1:150393
01-01 21:12:56.447 E/unknown:ReactNative( 3725): _construct@1:165875
01-01 21:12:56.447 E/unknown:ReactNative( 3725): _next@1:597059
```
**Rate evidence: findings** · Published edition app-payload-2027-01-01-r000001 · APK binding core_sha256

| Category | Banks visible / published | Products visible / published |
| --- | ---: | ---: |
| Mortgage | 4 / 116 | 5 / 1452 |
| Savings | 6 / 77 | 6 / 520 |
| TD | 8 / 63 | 8 / 495 |

Visible tier observations: matched 65
List-to-detail quotes: Mortgage matched, Savings matched, TD matched
Historical changes: selected tier core delta matches 13
Direct bank CDR product checks: read 260, bank response unavailable 20
CDR values within rate type and published term: value present 4584, source unit unverified 2, value absent 6, retail scope differs 9, retail scope unverified 15, source payment conflict 31, retail payment corroborated 24, source payment unverified 143, unmatched scope 15
Retail website tables (Judo Bank personal TD and Australian Military Bank Income Plus / Investment Plus): rate and frequency match 44

Bank TD balance bands without an exact published range: 5
- `Bank of Sydney` · `NZD Term Deposit` · 5 gaps · `P6M 50000–99999`, `P1M 50000–99999`, `P3M 50000–99999`, `P2M 50000–99999`, `P12M 5000–49999`
- Retail page unavailable: https://www.judo.bank/term-deposits/personal-term-deposit/ (curl: (22) The requested URL returned error: 403)
- Market launch: destination and launch controls verified (first priced Rates checkpoint measured separately).

