# App explorer: 1.0.489 (545)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9130 |  | 36/51 | 81 | 368 | 1 errors; start 3757ms; boot js-start 2298473, layout-mounted 2298666, hydrated 2298705, cache-read 2299955, core-ready 2300524, rows-prepared 2300634, search-index-idle 2300634, detail-filters-idle 2300634, leading-requested 2300634, last-pricing 2300634, splash-hide 2300635, manifest 2301944, leading-scoped 2302595, leading-page 2302595, resolved 2302938, pricing-ready 2303985, last-rows 2303985, rates-ready 2304248, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 34, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1961, filter-runs 2, filter-rows 37686, filter-yields 7, filter-ms 132, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 55 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 76 |  | 18/27 | 85 | 452 |  |
| 3 | offer | 15 |  |  |  | 445 |  |
| 4 | terms-upper | 750 |  | 21/36 | 65 | 447 |  |
| 5 | terms-middle | 774 |  | 19/42 | 65 | 460 |  |
| 6 | terms-lower | 798 |  | 20/42 | 73 | 469 |  |

## Errors

### 1 launch true
```
12-05 14:07:41.263 E/australianrates(25752): Not starting debugger since process cannot load the jdwp agent.
```
