# App explorer: 1.0.503 (559)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8901 |  | 33/45 | 200 | 366 | 1 errors; start 3182ms; boot js-start 2502773, layout-mounted 2502921, hydrated 2503369, cache-read 2504082, core-ready 2504609, rows-prepared 2504728, search-index-idle 2504728, detail-filters-idle 2504728, leading-requested 2504728, last-pricing 2504728, splash-hide 2504729, manifest 2506115, leading-scoped 2506527, leading-page 2506527, resolved 2506985, pricing-ready 2507153, last-rows 2507153, rates-ready 2507412, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 16, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1047, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 139, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 39 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 36 |  | 13/25 | 65 | 435 |  |
| 3 | offer | 14 |  |  |  | 419 |  |
| 4 | terms-upper | 761 |  | 19/42 | 57 | 429 |  |
| 5 | terms-middle | 777 |  | 23/47 | 61 | 461 |  |
| 6 | terms-lower | 774 |  | 21/46 | 57 | 463 |  |

## Errors

### 1 launch true
```
12-06 08:28:06.245 E/australianrates(26726): Not starting debugger since process cannot load the jdwp agent.
```
