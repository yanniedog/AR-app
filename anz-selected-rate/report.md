# App explorer: 1.0.476 (532)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 14289 |  | 35/39 | 200 | 367 | 3 errors; start 4517ms; boot js-start 2931159, layout-mounted 2931361, hydrated 2931970, cache-read 2932898, core-ready 2933719, rows-prepared 2933863, search-index-idle 2933863, detail-filters-idle 2933863, leading-requested 2933863, last-pricing 2933863, splash-hide 2933865, manifest 2936157, resolved 2936550, leading-scoped 2936815, leading-page 2936815, pricing-ready 2938682, last-rows 2938682, rates-ready 2939124, pricing-starts 2, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 53, pricing-tier-scan 2, pricing-tier-scan-reused 2, pricing-scope-ms 2421, filter-runs 2, filter-rows 37686, filter-yields 11, filter-ms 328, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 22 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2921 |  | 18/24 | 81 | 419 |  |
| 3 | offer | 17 |  |  |  | 471 |  |
| 4 | terms-upper | 735 |  | 21/35 | 81 | 465 |  |
| 5 | terms-middle | 787 |  | 21/40 | 85 | 476 |  |
| 6 | terms-lower | 791 |  | 24/41 | 69 | 482 |  |

## Errors

### 1 launch true
```
12-05 00:49:02.056 E/australianrates(32677): Not starting debugger since process cannot load the jdwp agent.
12-05 00:49:06.433 E/SurfaceSyncGroup(32677): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 00:49:06.437 E/SurfaceSyncGroup(32677): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
