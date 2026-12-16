# App explorer: 1.0.547 (603)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3539 |  | 28/53 | 97 | 261 | 1 errors; start 3379ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 16 |  | 15/27 | 129 | 387 |  |
| 3 | offer | 12 |  |  |  | 432 |  |
| 4 | terms-upper | 729 |  | 18/41 | 57 | 473 |  |
| 5 | terms-middle | 750 |  | 20/40 | 57 | 467 |  |
| 6 | terms-lower | 742 |  | 13/35 | 57 | 468 |  |

## Errors

### 1 launch true
```
12-16 18:09:38.997 E/australianrates( 4377): Not starting debugger since process cannot load the jdwp agent.
```
