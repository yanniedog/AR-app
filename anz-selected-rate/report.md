# App explorer: 1.0.564 (620)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5717 |  | 31/47 | 200 | 297 | 1 errors; start 2014ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 5396 |  | 14/25 | 65 | 431 |  |
| 3 | offer | 13 |  |  |  | 490 |  |
| 4 | terms-upper | 738 |  | 17/42 | 61 | 475 |  |
| 5 | terms-middle | 800 |  | 18/40 | 61 | 470 |  |
| 6 | terms-lower | 762 |  | 18/41 | 57 | 476 |  |

## Errors

### 1 launch true
```
12-17 06:27:12.192 E/australianrates( 5522): Not starting debugger since process cannot load the jdwp agent.
```
