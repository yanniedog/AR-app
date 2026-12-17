# App explorer: 1.0.558 (614)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8058 |  | 44/54 | 350 | 276 | 1 errors; start 2349ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7872 |  | 20/21 | 133 | 404 |  |
| 3 | offer | 22 |  |  |  | 481 |  |
| 4 | terms-upper | 849 |  | 27/31 | 85 | 473 |  |
| 5 | terms-middle | 729 |  | 24/32 | 85 | 474 |  |
| 6 | terms-lower | 797 |  | 27/35 | 73 | 476 |  |

## Errors

### 1 launch true
```
12-17 03:24:18.810 E/australianrates( 4569): Not starting debugger since process cannot load the jdwp agent.
```
