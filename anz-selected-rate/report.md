# App explorer: 1.0.557 (613)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4805 |  | 35/53 | 200 | 308 | 1 errors; start 2045ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 9800 |  | 19/23 | 200 | 459 |  |
| 3 | offer | 20 |  |  |  | 462 |  |
| 4 | terms-upper | 788 |  | 24/40 | 65 | 459 |  |
| 5 | terms-middle | 785 |  | 22/41 | 65 | 462 |  |
| 6 | terms-lower | 1012 |  | 17/28 | 97 | 464 |  |

## Errors

### 1 launch true
```
12-17 02:30:16.599 E/australianrates( 4194): Not starting debugger since process cannot load the jdwp agent.
```
