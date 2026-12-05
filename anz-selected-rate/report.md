# App explorer: 1.0.479 (535)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9504 |  | 16/19 | 1100 | 294 | 3 errors; start 4984ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 72 |  | 12/19 | 150 | 304 |  |
| 3 | offer | 19 |  | 3/3 | 101 | 340 |  |
| 4 | terms-upper | 832 |  | 27/34 | 97 | 380 |  |
| 5 | terms-middle | 827 |  | 23/35 | 81 | 413 |  |
| 6 | terms-lower | 828 |  | 28/30 | 89 | 412 |  |

## Errors

### 1 launch true
```
12-05 02:47:47.974 E/australianrates( 2219): Not starting debugger since process cannot load the jdwp agent.
12-05 02:47:52.403 E/SurfaceSyncGroup( 2219): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 02:47:52.404 E/SurfaceSyncGroup( 2219): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
