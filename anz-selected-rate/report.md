# App explorer: 1.0.511 (567)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-07

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4911 |  | 23/27 | 550 | 320 | 19 errors; start 4528ms; boot js-start 2514263, layout-mounted 2514481, hydrated 2514562, cache-read 2515908, core-ready 2516753, pricing-ready 2516919, search-index-idle 2516919, last-catalogue 2516919, splash-hide 2516922, details-cache-read 2521726, suitability-built 2521809, rows-prepared 2521869, detail-filters-idle 2521869, rates-ready 2521869 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 45 |  |  |  | 390 |  |
| 3 | offer | 15 |  | 12/22 | 133 | 393 |  |
| 4 | terms-upper | 818 |  | 23/42 | 69 | 391 |  |
| 5 | terms-middle | 799 |  | 25/42 | 73 | 408 | 3 errors |
| 6 | terms-lower | 763 |  | 23/40 | 73 | 413 |  |

## Errors

### 1 launch true
```
12-06 20:39:59.732 E/australianrates(25129): Not starting debugger since process cannot load the jdwp agent.
12-06 20:40:03.994 E/SurfaceSyncGroup(25129): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-06 20:40:03.994 E/SurfaceSyncGroup(25129): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-06 20:40:05.231 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:40:05.969 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:40:06.946 E/ReactNativeJS(25129): [AR error] store: refresh failed: asset HTTP 502
12-06 20:40:06.946 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json ctx=manifest
12-06 20:40:06.950 E/unknown:ReactNative(25129): ?anon_0_@1:2101788
```

### 5 terms-middle
```
12-06 20:40:49.633 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-06 20:40:50.423 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
12-06 20:40:51.232 W/ReactNativeJS(25129): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json ctx=download
```
