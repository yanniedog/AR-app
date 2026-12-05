# App explorer: 1.0.502 (558)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8490 |  | 19/24 | 450 | 257 | 3 errors; start 4210ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 68 |  | 12/20 | 350 | 272 |  |
| 3 | offer | 15 |  |  |  | 327 |  |
| 4 | terms-upper | 788 |  | 22/39 | 73 | 372 |  |
| 5 | terms-middle | 786 |  | 24/38 | 73 | 399 |  |
| 6 | terms-lower | 809 |  | 29/41 | 81 | 412 |  |

## Errors

### 1 launch true
```
12-05 23:12:44.717 E/australianrates(25017): Not starting debugger since process cannot load the jdwp agent.
12-05 23:12:48.698 E/SurfaceSyncGroup(25017): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 23:12:48.698 E/SurfaceSyncGroup(25017): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```
