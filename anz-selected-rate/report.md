# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4490 |  | 22/31 | 150 | 264 | 1 errors; start 4279ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4206 |  | 23/26 | 250 | 261 | 1 errors |
| 3 | offer | 17 |  |  |  | 252 |  |
| 4 | terms-upper | 782 |  | 25/38 | 81 | 339 |  |
| 5 | terms-middle | 799 |  | 23/34 | 85 | 375 |  |
| 6 | terms-lower | 808 |  | 24/33 | 81 | 379 |  |

## Errors

### 1 launch true
```
12-11 22:50:42.078 E/australianrates( 5873): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-11 22:50:59.259 E/australianrates( 6148): Not starting debugger since process cannot load the jdwp agent.
```
