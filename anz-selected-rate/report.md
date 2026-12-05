# App explorer: 1.0.484 (540)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 12824 |  | 30/37 | 150 | 379 | 1 errors; start 4424ms; boot js-start 3207876, layout-mounted 3208123, hydrated 3208163, cache-read 3209618, core-ready 3210332, rows-prepared 3210477, search-index-idle 3210477, detail-filters-idle 3210477, leading-requested 3210477, last-pricing 3210477, splash-hide 3210479, manifest 3212564, leading-scoped 3213081, leading-page 3213081, resolved 3213505, pricing-ready 3214852, last-rows 3214852, rates-ready 3215185, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2181, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 219, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 21 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 58 |  | 16/21 | 113 | 435 |  |
| 3 | offer | 20 |  |  |  | 475 |  |
| 4 | terms-upper | 788 |  | 26/36 | 97 | 465 |  |
| 5 | terms-middle | 754 |  | 23/36 | 93 | 478 |  |
| 6 | terms-lower | 787 |  | 25/38 | 85 | 483 |  |

## Errors

### 1 launch true
```
12-05 07:15:40.394 E/australianrates( 3072): Not starting debugger since process cannot load the jdwp agent.
```
