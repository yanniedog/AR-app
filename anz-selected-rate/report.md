# App explorer: 1.0.478 (534)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8252 |  | 28/41 | 150 | 364 | 1 errors; start 3097ms; boot js-start 2589678, layout-mounted 2589817, hydrated 2589843, cache-read 2590772, core-ready 2591261, rows-prepared 2591350, search-index-idle 2591350, detail-filters-idle 2591350, leading-requested 2591350, last-pricing 2591350, splash-hide 2591351, manifest 2592223, resolved 2592956, leading-scoped 2593404, leading-page 2593404, pricing-ready 2594500, last-rows 2594500, rates-ready 2594759, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 39, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2317, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 153, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 36 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 43 |  | 12/26 | 65 | 481 |  |
| 3 | offer | 19 |  |  |  | 457 |  |
| 4 | terms-upper | 743 |  | 18/45 | 48 | 456 |  |
| 5 | terms-middle | 774 |  | 16/47 | 61 | 475 |  |
| 6 | terms-lower | 722 |  | 13/29 | 65 | 464 |  |

## Errors

### 1 launch true
```
12-05 02:16:27.801 E/australianrates(32622): Not starting debugger since process cannot load the jdwp agent.
```
