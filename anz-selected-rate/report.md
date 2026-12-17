# App explorer: 1.0.560 (616)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1441 |  | 29/55 | 200 | 313 | 1 errors; start 1326ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2230 |  | 12/26 | 150 | 493 |  |
| 3 | offer | 16 |  |  |  | 478 |  |
| 4 | terms-upper | 710 |  | 14/48 | 48 | 476 |  |
| 5 | terms-middle | 705 |  | 14/40 | 53 | 480 |  |
| 6 | terms-lower | 721 |  | 14/47 | 48 | 477 |  |

## Errors

### 1 launch true
```
12-17 04:11:52.706 E/australianrates( 4770): Not starting debugger since process cannot load the jdwp agent.
```
