# App explorer: 1.0.559 (615)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4324 |  | 34/48 | 250 | 309 | 1 errors; start 1499ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 5093 |  | 17/25 | 150 | 476 |  |
| 3 | offer | 15 |  |  |  | 489 |  |
| 4 | terms-upper | 765 |  | 20/44 | 61 | 471 |  |
| 5 | terms-middle | 786 |  | 18/39 | 65 | 469 |  |
| 6 | terms-lower | 746 |  | 21/40 | 65 | 476 |  |

## Errors

### 1 launch true
```
12-17 03:50:41.967 E/australianrates( 5354): Not starting debugger since process cannot load the jdwp agent.
```
