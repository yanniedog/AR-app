# App explorer: 1.0.504 (560)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3752 |  | 29/48 | 97 | 342 | 1 errors; start 3582ms; boot js-start 2301678, layout-mounted 2301856, hydrated 2302254, cache-read 2303000, core-ready 2303588, rows-prepared 2303664, pricing-ready 2303664, search-index-idle 2303664, detail-filters-idle 2303664, last-catalogue 2303664, splash-hide 2303665, manifest 2305249, resolved 2305682, details-cache-read 2308220, suitability-built 2308220, rates-ready 2308300 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 46 |  |  |  | 370 |  |
| 3 | offer | 13 |  | 12/24 | 77 | 385 |  |
| 4 | terms-upper | 764 |  | 21/44 | 65 | 373 |  |
| 5 | terms-middle | 771 |  | 24/45 | 65 | 410 |  |
| 6 | terms-lower | 803 |  | 23/42 | 65 | 417 |  |

## Errors

### 1 launch true
```
12-06 09:11:01.210 E/australianrates(25740): Not starting debugger since process cannot load the jdwp agent.
```
