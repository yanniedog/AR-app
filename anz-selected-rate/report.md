# App explorer: 1.0.509 (565)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3088 |  | 20/35 | 350 | 382 | 1 errors; start 2910ms; boot js-start 2484464, layout-mounted 2484596, hydrated 2484917, cache-read 2485464, core-ready 2485948, rows-prepared 2486065, pricing-ready 2486065, search-index-idle 2486065, detail-filters-idle 2486065, last-catalogue 2486065, splash-hide 2486066, manifest 2487264, resolved 2487552, details-cache-read 2489130, suitability-built 2489131, rates-ready 2489198 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4286 |  | 10/23 | 69 | 385 |  |
| 3 | offer | 10 |  |  |  | 381 |  |
| 4 | terms-upper | 751 |  | 19/51 | 53 | 407 |  |
| 5 | terms-middle | 729 |  | 14/48 | 57 | 418 |  |
| 6 | terms-lower | 735 |  | 12/49 | 65 | 435 |  |

## Errors

### 1 launch true
```
12-06 14:37:24.856 E/australianrates(25147): Not starting debugger since process cannot load the jdwp agent.
```
