# App explorer: 1.0.485 (541)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9056 |  | 27/40 | 300 | 356 | 1 errors; start 3791ms; boot js-start 2932592, layout-mounted 2932782, hydrated 2932782, cache-read 2933959, core-ready 2934554, rows-prepared 2934677, search-index-idle 2934677, detail-filters-idle 2934677, leading-requested 2934677, last-pricing 2934677, splash-hide 2934678, manifest 2935751, resolved 2936550, leading-scoped 2936913, leading-page 2936913, pricing-ready 2938147, last-rows 2938147, rates-ready 2938454, pricing-starts 2, pricing-cand-ms 8, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2430, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 206, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 23 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 42 |  | 15/24 | 69 | 436 |  |
| 3 | offer | 13 |  |  |  | 436 |  |
| 4 | terms-upper | 768 |  | 23/39 | 73 | 433 |  |
| 5 | terms-middle | 816 |  | 22/42 | 57 | 452 |  |
| 6 | terms-lower | 740 |  | 13/26 | 69 | 442 |  |

## Errors

### 1 launch true
```
12-05 08:07:43.003 E/australianrates( 2325): Not starting debugger since process cannot load the jdwp agent.
```
