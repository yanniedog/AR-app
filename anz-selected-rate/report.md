# App explorer: 1.0.568 (624)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4291 |  | 27/56 | 150 | 337 | 1 errors; start 1600ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2183 |  | 16/25 | 69 | 478 |  |
| 3 | offer | 12 |  |  |  | 471 |  |
| 4 | terms-upper | 729 |  | 15/43 | 61 | 476 |  |
| 5 | terms-middle | 771 |  | 15/49 | 48 | 476 |  |
| 6 | terms-lower | 961 |  | 15/44 | 53 | 473 |  |

## Errors

### 1 launch true
```
12-17 09:15:49.538 E/australianrates( 7759): Not starting debugger since process cannot load the jdwp agent.
```
