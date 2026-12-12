# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3614 |  | 22/34 | 125 | 235 | 1 errors; start 3490ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2381 |  | 17/26 | 150 | 296 |  |
| 3 | offer | 13 |  |  |  | 390 |  |
| 4 | terms-upper | 753 |  | 22/37 | 65 | 404 |  |
| 5 | terms-middle | 728 |  | 21/40 | 65 | 411 |  |
| 6 | terms-lower | 735 |  | 18/44 | 57 | 400 |  |

## Errors

### 1 launch true
```
12-12 04:39:17.349 E/australianrates( 5430): Not starting debugger since process cannot load the jdwp agent.
```
