# App explorer: 1.0.554 (610)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1188 |  | 29/63 | 121 | 322 | 1 errors; start 1075ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2156 |  | 13/24 | 97 | 472 |  |
| 3 | offer | 12 |  |  |  | 456 |  |
| 4 | terms-upper | 726 |  | 10/49 | 44 | 454 |  |
| 5 | terms-middle | 751 |  | 11/46 | 48 | 456 |  |
| 6 | terms-lower | 732 |  | 12/48 | 46 | 454 |  |

## Errors

### 1 launch true
```
12-17 00:37:37.799 E/australianrates( 3978): Not starting debugger since process cannot load the jdwp agent.
```
