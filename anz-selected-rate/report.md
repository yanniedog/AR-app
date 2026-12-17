# App explorer: 1.0.575 (631)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5881 |  | 31/44 | 250 | 333 | 1 errors; start 2077ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7977 |  | 20/27 | 400 | 352 | 1 errors |
| 3 | offer | 15 |  |  |  | 369 |  |
| 4 | terms-upper | 842 |  | 24/40 | 69 | 454 |  |
| 5 | terms-middle | 784 |  | 18/35 | 73 | 451 |  |
| 6 | terms-lower | 779 |  | 21/39 | 65 | 449 |  |

## Errors

### 1 launch true
```
12-17 13:35:13.984 E/australianrates( 8179): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-17 13:35:33.284 E/australianrates( 8474): Not starting debugger since process cannot load the jdwp agent.
```
