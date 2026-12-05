# App explorer: 1.0.495 (551)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8488 |  | 31/47 | 150 | 376 | 1 errors; start 2936ms; boot js-start 2092002, layout-mounted 2092161, hydrated 2092161, cache-read 2093008, core-ready 2093477, rows-prepared 2093564, search-index-idle 2093564, detail-filters-idle 2093564, leading-requested 2093564, last-pricing 2093564, splash-hide 2093566, manifest 2094983, leading-scoped 2095645, leading-page 2095645, resolved 2096203, pricing-ready 2097094, last-rows 2097094, rates-ready 2097404, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 28, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2012, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 179, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 46 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 48 |  | 13/25 | 53 | 401 |  |
| 3 | offer | 13 |  |  |  | 447 |  |
| 4 | terms-upper | 761 |  | 16/44 | 57 | 437 |  |
| 5 | terms-middle | 735 |  | 20/49 | 57 | 464 |  |
| 6 | terms-lower | 732 |  | 18/45 | 57 | 463 |  |

## Errors

### 1 launch true
```
12-05 18:13:29.008 E/australianrates(23844): Not starting debugger since process cannot load the jdwp agent.
```
