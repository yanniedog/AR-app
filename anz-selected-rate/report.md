# App explorer: 1.0.566 (622)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4024 |  | 40/60 | 250 | 329 | 1 errors; start 1382ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4695 |  | 18/25 | 129 | 433 |  |
| 3 | offer | 19 |  |  |  | 469 |  |
| 4 | terms-upper | 709 |  | 18/42 | 65 | 459 |  |
| 5 | terms-middle | 761 |  | 19/44 | 57 | 465 |  |
| 6 | terms-lower | 1042 |  | 19/40 | 73 | 468 |  |

## Errors

### 1 launch true
```
12-17 08:03:04.885 E/australianrates( 4004): Not starting debugger since process cannot load the jdwp agent.
```
