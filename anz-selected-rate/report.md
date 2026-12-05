# App explorer: 1.0.482 (538)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 10019 |  | 14/21 | 450 | 289 | 3 errors; start 4622ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 57 |  | 13/22 | 150 | 330 |  |
| 3 | offer | 17 |  | 4/4 | 81 | 335 |  |
| 4 | terms-upper | 781 |  | 24/40 | 81 | 379 |  |
| 5 | terms-middle | 765 |  | 26/37 | 77 | 426 |  |
| 6 | terms-lower | 739 |  | 13/22 | 69 | 416 |  |

## Errors

### 1 launch true
```
12-05 05:25:22.101 E/australianrates( 1313): Not starting debugger since process cannot load the jdwp agent.
12-05 05:25:26.289 E/SurfaceSyncGroup( 1313): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-05 05:25:26.295 E/SurfaceSyncGroup( 1313): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
