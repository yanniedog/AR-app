# App explorer: 1.0.545 (601)

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8921 |  | 37/48 | 300 | 268 | 3 errors; start 5046ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6665 |  | 20/21 | 150 | 356 | 3 errors |
| 3 | offer | 23 |  |  |  | 351 |  |
| 4 | terms-upper | 781 |  | 23/36 | 81 | 425 |  |
| 5 | terms-middle | 1210 |  | 17/23 | 97 | 435 |  |
| 6 | terms-lower | 805 |  | 29/33 | 85 | 436 |  |

## Errors

### 1 launch true
```
12-16 13:22:42.068 E/australianrates( 5828): Not starting debugger since process cannot load the jdwp agent.
12-16 13:22:46.592 E/SurfaceSyncGroup( 5828): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-16 13:22:46.596 E/SurfaceSyncGroup( 5828): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-16 13:23:02.208 E/australianrates( 6108): Not starting debugger since process cannot load the jdwp agent.
12-16 13:23:06.920 E/SurfaceSyncGroup( 6108): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
12-16 13:23:06.923 E/SurfaceSyncGroup( 6108): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
```
