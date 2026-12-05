# App explorer: 1.0.499 (555)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13183 |  | 34/51 | 101 | 332 | 3 errors; start 4487ms; boot js-start 2671592, layout-mounted 2671781, hydrated 2672302, cache-read 2673211, core-ready 2674026, rows-prepared 2674196, search-index-idle 2674196, detail-filters-idle 2674196, leading-requested 2674196, last-pricing 2674196, splash-hide 2674197, manifest 2676425, resolved 2676702, leading-scoped 2677226, leading-page 2677226, pricing-ready 2678925, last-rows 2678925, rates-ready 2679458, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 38, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2304, filter-runs 2, filter-rows 36482, filter-yields 14, filter-ms 321, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 112 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 50 |  | 16/23 | 150 | 402 |  |
| 3 | offer | 16 |  |  |  | 424 |  |
| 4 | terms-upper | 782 |  | 24/36 | 73 | 429 |  |
| 5 | terms-middle | 790 |  | 26/41 | 65 | 439 |  |
| 6 | terms-lower | 738 |  | 26/39 | 65 | 442 |  |

## Errors

### 1 launch true
```
12-05 21:44:45.762 E/australianrates(27325): Not starting debugger since process cannot load the jdwp agent.
12-05 21:44:50.150 E/SurfaceSyncGroup(27325): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 21:44:50.150 E/SurfaceSyncGroup(27325): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```
