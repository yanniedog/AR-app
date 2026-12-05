# App explorer: 1.0.500 (556)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 12106 |  | 37/48 | 150 | 373 | 1 errors; start 3372ms; boot js-start 2285329, layout-mounted 2285489, hydrated 2285901, cache-read 2286617, core-ready 2287267, rows-prepared 2287384, search-index-idle 2287384, detail-filters-idle 2287384, leading-requested 2287384, last-pricing 2287384, splash-hide 2287386, manifest 2288989, resolved 2289524, leading-scoped 2290003, leading-page 2290003, pricing-ready 2291324, last-rows 2291324, rates-ready 2291659, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 42, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2137, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 165, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 80 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 48 |  | 14/22 | 150 | 430 |  |
| 3 | offer | 41 |  |  |  | 443 |  |
| 4 | terms-upper | 778 |  | 13/23 | 69 | 435 |  |
| 5 | terms-middle | 757 |  | 21/44 | 69 | 451 |  |
| 6 | terms-lower | 796 |  | 20/42 | 65 | 457 |  |

## Errors

### 1 launch true
```
12-05 22:27:02.500 E/australianrates(25567): Not starting debugger since process cannot load the jdwp agent.
```
