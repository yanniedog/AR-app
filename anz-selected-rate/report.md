# App explorer: 1.0.505 (561)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9651 |  | 34/41 | 125 | 366 | 1 errors; start 4568ms; boot js-start 2343706, layout-mounted 2343911, hydrated 2344461, cache-read 2345309, core-ready 2345992, rows-prepared 2346098, pricing-ready 2346098, search-index-idle 2346098, detail-filters-idle 2346098, last-catalogue 2346098, splash-hide 2346100, manifest 2347442, resolved 2348209, details-cache-read 2351330, suitability-built 2351331, rates-ready 2351433 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 52 |  |  |  | 385 |  |
| 3 | offer | 17 |  | 17/21 | 85 | 395 |  |
| 4 | terms-upper | 716 |  | 15/25 | 85 | 388 |  |
| 5 | terms-middle | 810 |  | 26/40 | 85 | 411 |  |
| 6 | terms-lower | 808 |  | 24/35 | 81 | 422 |  |

## Errors

### 1 launch true
```
12-06 09:53:06.927 E/australianrates(24518): Not starting debugger since process cannot load the jdwp agent.
```
