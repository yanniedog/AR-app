# App explorer: 1.0.493 (549)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 13419 |  | 43/56 | 250 | 373 | 17 errors; start 3980ms; boot js-start 2412335, layout-mounted 2412545, hydrated 2413130, cache-read 2414044, core-ready 2414756, rows-prepared 2414868, search-index-idle 2414868, detail-filters-idle 2414868, leading-requested 2414868, last-pricing 2414868, splash-hide 2414870, leading-scoped 2417512, leading-page 2417512, pricing-ready 2418840, last-rows 2418840, rates-ready 2419335, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1933, filter-runs 2, filter-rows 36482, filter-yields 13, filter-ms 287, sort-runs 1, sort-rows 2155, sort-yields 2, sort-ms 74 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 59 |  | 13/20 | 200 | 397 |  |
| 3 | offer | 25 |  |  |  | 435 |  |
| 4 | terms-upper | 821 |  | 21/33 | 81 | 429 |  |
| 5 | terms-middle | 850 |  | 24/40 | 81 | 433 |  |
| 6 | terms-lower | 790 |  | 24/34 | 81 | 444 |  |

## Errors

### 1 launch true
```
12-05 16:52:21.988 E/australianrates(25958): Not starting debugger since process cannot load the jdwp agent.
12-05 16:52:26.715 W/ReactNativeJS(25958): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:52:27.408 W/ReactNativeJS(25958): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:52:28.432 W/ReactNativeJS(25958): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 16:52:28.433 E/ReactNativeJS(25958): [AR error] store: refresh failed: asset HTTP 502
12-05 16:52:28.434 E/unknown:ReactNative(25958): ?anon_0_@1:2084194
12-05 16:52:28.434 E/unknown:ReactNative(25958): SyntheticError@1:163572
12-05 16:52:28.434 E/unknown:ReactNative(25958): Wrapper@1:164087
```
