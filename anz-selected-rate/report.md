# App explorer: 1.0.498 (554)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13052 |  | 35/46 | 200 | 326 | 1 errors; start 4242ms; boot js-start 2491422, layout-mounted 2491630, hydrated 2491718, cache-read 2492974, core-ready 2493778, rows-prepared 2493944, search-index-idle 2493944, detail-filters-idle 2493944, leading-requested 2493944, last-pricing 2493944, splash-hide 2493946, manifest 2496234, resolved 2496692, leading-scoped 2496908, leading-page 2496908, pricing-ready 2498586, last-rows 2498586, rates-ready 2499196, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 45, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2230, filter-runs 2, filter-rows 36482, filter-yields 14, filter-ms 283, sort-runs 1, sort-rows 2155, sort-yields 3, sort-ms 238 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 3551 |  | 13/22 | 150 | 381 |  |
| 3 | offer | 15 |  |  |  | 422 |  |
| 4 | terms-upper | 815 |  | 26/37 | 77 | 417 |  |
| 5 | terms-middle | 770 |  | 27/42 | 73 | 448 |  |
| 6 | terms-lower | 827 |  | 22/39 | 77 | 436 |  |

## Errors

### 1 launch true
```
12-05 20:14:25.794 E/australianrates(25885): Not starting debugger since process cannot load the jdwp agent.
```
