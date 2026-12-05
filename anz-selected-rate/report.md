# App explorer: 1.0.480 (536)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 launch true: 30.8 s observed loading

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 37179 |  | 39/49 | 300 | 394 | 19 errors; start 4501ms; boot js-start 2720219, layout-mounted 2720415, hydrated 2720983, cache-read 2721865, core-ready 2722702, pricing-wait-suitability 2722804, search-index-idle 2722804, splash-hide 2722808, details-cache-read 2728822, suitability-built 2729081, rows-prepared 2730175, pricing-ready 2730175, detail-filters-idle 2730175, rates-ready 2730175 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 60 |  | 16/25 | 125 | 420 | 3 errors |
| 3 | offer | 16 |  |  |  | 423 |  |
| 4 | terms-upper | 761 |  | 25/41 | 69 | 439 |  |
| 5 | terms-middle | 748 |  | 22/39 | 81 | 437 |  |
| 6 | terms-lower | 700 |  | 14/27 | 57 | 427 |  |

## Errors

### 1 launch true
```
12-05 03:39:58.971 E/australianrates(29985): Not starting debugger since process cannot load the jdwp agent.
12-05 03:40:03.028 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 03:40:03.045 E/SurfaceSyncGroup(29985): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 03:40:03.051 E/SurfaceSyncGroup(29985): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 03:40:03.714 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 03:40:06.141 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/manifest.json?%E2%80%A6 ctx=manifest
12-05 03:40:06.142 E/ReactNativeJS(29985): [AR error] store: refresh failed: asset HTTP 502
12-05 03:40:06.144 E/unknown:ReactNative(29985): ?anon_0_@1:2075394
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-05 03:40:43.912 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:40:45.166 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
12-05 03:40:46.660 W/ReactNativeJS(29985): [AR warn] degrade: fetch.httpError status=502 url=https://github.com/yanniedog/AR-local/releases/download/app-payload-latest/dates-index.json?%E2%80%A6 ctx=download
```
