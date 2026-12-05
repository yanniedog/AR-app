# App explorer: 1.0.492 (548)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8724 |  | 31/46 | 81 | 371 | 1 errors; start 3419ms; boot js-start 2340945, layout-mounted 2341141, hydrated 2341258, cache-read 2342399, core-ready 2342936, rows-prepared 2343043, search-index-idle 2343043, detail-filters-idle 2343043, leading-requested 2343043, last-pricing 2343043, splash-hide 2343044, manifest 2344264, resolved 2344535, leading-scoped 2345018, leading-page 2345018, pricing-ready 2346250, last-rows 2346250, rates-ready 2346496, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 27, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 1874, filter-runs 2, filter-rows 36482, filter-yields 7, filter-ms 129, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 40 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 42 |  | 12/24 | 101 | 414 |  |
| 3 | offer | 14 |  |  |  | 436 |  |
| 4 | terms-upper | 733 |  | 20/43 | 61 | 439 |  |
| 5 | terms-middle | 775 |  | 24/43 | 61 | 462 |  |
| 6 | terms-lower | 739 |  | 23/42 | 57 | 451 |  |

## Errors

### 1 launch true
```
12-05 16:05:27.635 E/australianrates(26145): Not starting debugger since process cannot load the jdwp agent.
```
