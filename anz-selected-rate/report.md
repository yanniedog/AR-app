# App explorer: 1.0.487 (543)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13432 |  | 34/45 | 101 | 378 | 3 errors; start 4710ms; boot js-start 3111788, layout-mounted 3112058, hydrated 3112598, cache-read 3113488, core-ready 3114316, rows-prepared 3114495, search-index-idle 3114495, detail-filters-idle 3114495, leading-requested 3114495, last-pricing 3114495, splash-hide 3114497, manifest 3116539, resolved 3117138, leading-scoped 3117500, leading-page 3117500, pricing-ready 3119217, last-rows 3119217, rates-ready 3119680, pricing-starts 2, pricing-cand-ms 16, pricing-resolve-ms 0, pricing-yields 49, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2509, filter-runs 2, filter-rows 37686, filter-yields 13, filter-ms 295, sort-runs 1, sort-rows 2145, sort-yields 2, sort-ms 74 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2946 |  | 18/24 | 85 | 423 |  |
| 3 | offer | 16 |  |  |  | 461 |  |
| 4 | terms-upper | 773 |  | 24/36 | 85 | 470 |  |
| 5 | terms-middle | 796 |  | 24/38 | 77 | 479 |  |
| 6 | terms-lower | 740 |  | 15/27 | 89 | 468 |  |

## Errors

### 1 launch true
```
12-05 09:58:38.323 E/australianrates(32755): Not starting debugger since process cannot load the jdwp agent.
12-05 09:58:42.518 E/SurfaceSyncGroup(32755): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 09:58:42.524 E/SurfaceSyncGroup(32755): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
