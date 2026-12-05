# App explorer: 1.0.486 (542)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13197 |  | 39/43 | 81 | 368 | 1 errors; start 4302ms; boot js-start 3178580, layout-mounted 3178770, hydrated 3179332, cache-read 3180258, core-ready 3181016, rows-prepared 3181145, search-index-idle 3181145, detail-filters-idle 3181145, leading-requested 3181145, last-pricing 3181145, splash-hide 3181147, manifest 3183412, leading-scoped 3184047, leading-page 3184047, resolved 3184582, pricing-ready 3185842, last-rows 3185842, rates-ready 3186272, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 40, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2290, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 312, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 31 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 54 |  | 18/24 | 150 | 431 |  |
| 3 | offer | 17 |  |  |  | 436 |  |
| 4 | terms-upper | 812 |  | 22/34 | 93 | 447 |  |
| 5 | terms-middle | 786 |  | 25/35 | 89 | 463 |  |
| 6 | terms-lower | 729 |  | 24/37 | 101 | 467 |  |

## Errors

### 1 launch true
```
12-05 09:03:53.617 E/australianrates( 3524): Not starting debugger since process cannot load the jdwp agent.
```
