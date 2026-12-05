# App explorer: 1.0.496 (552)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 12857 |  | 26/41 | 150 | 387 | 1 errors; start 2651ms; boot js-start 2087828, layout-mounted 2087987, hydrated 2087987, cache-read 2088798, core-ready 2089249, rows-prepared 2089359, search-index-idle 2089359, detail-filters-idle 2089359, leading-requested 2089359, last-pricing 2089359, splash-hide 2089361, manifest 2090592, leading-scoped 2090917, leading-page 2090917, resolved 2091393, pricing-ready 2091589, last-rows 2091589, rates-ready 2091829, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1004, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 136, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 38 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 32 |  |  |  | 446 |  |
| 3 | offer | 10 |  | 10/27 | 53 | 450 |  |
| 4 | terms-upper | 739 |  | 11/50 | 46 | 443 |  |
| 5 | terms-middle | 714 |  | 16/51 | 48 | 466 |  |
| 6 | terms-lower | 743 |  | 21/43 | 57 | 474 |  |

## Errors

### 1 launch true
```
12-05 18:51:07.998 E/australianrates(25500): Not starting debugger since process cannot load the jdwp agent.
```
