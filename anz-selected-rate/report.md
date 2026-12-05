# App explorer: 1.0.488 (544)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9857 |  | 22/29 | 400 | 277 | 3 errors; start 4393ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 57 |  | 12/23 | 133 | 294 |  |
| 3 | offer | 15 |  | 3/4 | 81 | 341 |  |
| 4 | terms-upper | 830 |  | 26/41 | 77 | 402 |  |
| 5 | terms-middle | 732 |  | 24/34 | 77 | 404 |  |
| 6 | terms-lower | 758 |  | 25/38 | 81 | 393 |  |

## Errors

### 1 launch true
```
12-05 11:13:55.540 E/australianrates( 2713): Not starting debugger since process cannot load the jdwp agent.
12-05 11:13:59.708 E/SurfaceSyncGroup( 2713): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-05 11:13:59.708 E/SurfaceSyncGroup( 2713): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```
