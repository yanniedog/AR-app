# App explorer: 1.0.537 (593)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4417 |  | 25/34 | 125 | 286 | 1 errors; start 4264ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 3927 |  | 18/24 | 250 | 259 | 3 errors |
| 3 | offer | 15 |  |  |  | 252 |  |
| 4 | terms-upper | 745 |  | 25/40 | 65 | 335 |  |
| 5 | terms-middle | 797 |  | 26/39 | 77 | 391 |  |
| 6 | terms-lower | 831 |  | 25/40 | 69 | 382 |  |

## Errors

### 1 launch true
```
12-13 23:21:45.705 E/australianrates( 6298): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-13 23:22:03.231 E/australianrates( 6547): Not starting debugger since process cannot load the jdwp agent.
12-13 23:22:07.587 E/SurfaceSyncGroup( 6547): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(VRI[MainActivity]#1) as ready
12-13 23:22:07.587 E/SurfaceSyncGroup( 6547): Failed to receive transaction ready in 1000ms. Marking SurfaceSyncGroup(wmsSync-VRI[MainActivity]#0) as ready
```
