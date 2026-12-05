# App explorer: 1.0.490 (546)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13039 |  | 37/49 | 89 | 364 | 1 errors; start 4244ms; boot js-start 3221196, layout-mounted 3221415, hydrated 3221453, cache-read 3222843, core-ready 3223660, rows-prepared 3223793, search-index-idle 3223793, detail-filters-idle 3223793, leading-requested 3223793, last-pricing 3223793, splash-hide 3223795, manifest 3226269, resolved 3226740, leading-scoped 3226994, leading-page 3226994, pricing-ready 3228618, last-rows 3228618, rates-ready 3229129, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2161, filter-runs 2, filter-rows 37686, filter-yields 12, filter-ms 365, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 57 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 63 |  | 16/23 | 133 | 380 |  |
| 3 | offer | 15 |  |  |  | 438 |  |
| 4 | terms-upper | 770 |  | 24/38 | 69 | 442 |  |
| 5 | terms-middle | 795 |  | 25/41 | 65 | 460 |  |
| 6 | terms-lower | 745 |  | 25/38 | 77 | 461 |  |

## Errors

### 1 launch true
```
12-05 13:05:19.740 E/australianrates( 3381): Not starting debugger since process cannot load the jdwp agent.
```
