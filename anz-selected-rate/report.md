# App explorer: 1.0.497 (553)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13240 |  | 28/34 | 200 | 388 | 1 errors; start 3088ms; boot js-start 2133123, layout-mounted 2133267, hydrated 2133575, cache-read 2134117, core-ready 2134579, rows-prepared 2134663, search-index-idle 2134663, detail-filters-idle 2134663, leading-requested 2134663, last-pricing 2134663, splash-hide 2134664, manifest 2135947, leading-scoped 2136290, leading-page 2136290, resolved 2136620, pricing-ready 2137040, last-rows 2137040, rates-ready 2138225, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 35, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1723, filter-runs 4, filter-rows 72964, filter-yields 16, filter-ms 490, sort-runs 2, sort-rows 4310, sort-yields 3, filter-cancels 1, sort-cancels 1, sort-ms 209 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 47 |  | 8/24 | 42 | 448 |  |
| 3 | offer | 13 |  |  |  | 447 |  |
| 4 | terms-upper | 752 |  | 17/43 | 57 | 448 |  |
| 5 | terms-middle | 735 |  | 18/48 | 48 | 497 |  |
| 6 | terms-lower | 718 |  | 17/45 | 61 | 485 |  |

## Errors

### 1 launch true
```
12-05 19:30:03.660 E/australianrates(25540): Not starting debugger since process cannot load the jdwp agent.
```
