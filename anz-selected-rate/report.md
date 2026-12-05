# App explorer: 1.0.481 (537)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9174 |  | 29/42 | 121 | 393 | 1 errors; start 3588ms; boot js-start 2803304, layout-mounted 2803474, hydrated 2803578, cache-read 2804688, core-ready 2805287, rows-prepared 2805400, search-index-idle 2805400, detail-filters-idle 2805400, leading-requested 2805400, last-pricing 2805400, splash-hide 2805402, manifest 2806779, resolved 2807229, leading-scoped 2807698, leading-page 2807698, pricing-ready 2809022, last-rows 2809022, rates-ready 2809247, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 47, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2046, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 149, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 19 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 51 |  | 23/29 | 150 | 457 |  |
| 3 | offer | 19 |  |  |  | 472 |  |
| 4 | terms-upper | 793 |  | 23/40 | 81 | 455 |  |
| 5 | terms-middle | 697 |  | 15/29 | 65 | 462 |  |
| 6 | terms-lower | 771 |  | 19/41 | 81 | 479 |  |

## Errors

### 1 launch true
```
12-05 04:30:06.628 E/australianrates( 1757): Not starting debugger since process cannot load the jdwp agent.
```
