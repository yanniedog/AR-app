# App explorer: 1.0.501 (557)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 19250 |  | 33/39 | 200 | 400 | 17 errors; start 4661ms; boot js-start 2370071, layout-mounted 2370317, hydrated 2370405, cache-read 2371796, core-ready 2372564, rows-prepared 2372707, search-index-idle 2372707, detail-filters-idle 2372707, leading-requested 2372707, last-pricing 2372707, splash-hide 2372708, leading-scoped 2375171, leading-page 2375171, pricing-ready 2376355, last-rows 2376355, rates-ready 2376674, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 31, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 2314, filter-runs 2, filter-rows 36482, filter-yields 9, filter-ms 194, sort-runs 1, sort-rows 2155, sort-yields 1, sort-ms 29 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 71 |  | 14/19 | 200 | 398 |  |
| 3 | offer | 19 |  |  |  | 449 |  |
| 4 | terms-upper | 752 |  | 25/35 | 73 | 450 |  |
| 5 | terms-middle | 743 |  | 18/28 | 77 | 474 |  |
| 6 | terms-lower | 736 |  | 15/25 | 81 | 468 |  |

## Errors

### 1 launch true
```
12-05 20:57:12.797 E/australianrates(25199): Not starting debugger since process cannot load the jdwp agent.
12-05 20:57:17.076 W/ReactNativeJS(25199): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:57:18.174 W/ReactNativeJS(25199): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:57:19.286 W/ReactNativeJS(25199): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-05 20:57:19.308 E/ReactNativeJS(25199): [AR error] store: refresh failed: asset HTTP 502
12-05 20:57:19.312 E/unknown:ReactNative(25199): ?anon_0_@1:2084935
12-05 20:57:19.312 E/unknown:ReactNative(25199): SyntheticError@1:163828
12-05 20:57:19.312 E/unknown:ReactNative(25199): Wrapper@1:164343
```
