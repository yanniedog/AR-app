# App explorer: 1.0.549 (605)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3932 |  | 37/56 | 150 | 319 | 1 errors; start 1223ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2426 |  | 14/27 | 129 | 486 |  |
| 3 | offer | 12 |  |  |  | 481 |  |
| 4 | terms-upper | 721 |  | 18/45 | 57 | 481 |  |
| 5 | terms-middle | 733 |  | 19/41 | 57 | 487 |  |
| 6 | terms-lower | 745 |  | 19/43 | 53 | 478 |  |

## Errors

### 1 launch true
```
12-16 19:45:34.638 E/australianrates( 4107): Not starting debugger since process cannot load the jdwp agent.
```
