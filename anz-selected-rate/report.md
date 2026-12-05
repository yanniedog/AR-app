# App explorer: 1.0.494 (550)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9542 |  | 23/30 | 500 | 267 | 3 errors; start 4276ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 67 |  | 16/21 | 150 | 285 |  |
| 3 | offer | 15 |  |  |  | 339 |  |
| 4 | terms-upper | 761 |  | 26/42 | 69 | 368 |  |
| 5 | terms-middle | 781 |  | 24/37 | 73 | 386 |  |
| 6 | terms-lower | 794 |  | 20/38 | 73 | 382 |  |

## Errors

### 1 launch true
```
12-05 17:35:33.545 E/australianrates(24818): Not starting debugger since process cannot load the jdwp agent.
12-05 17:35:37.684 E/SurfaceSyncGroup(24818): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 17:35:37.688 E/SurfaceSyncGroup(24818): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
