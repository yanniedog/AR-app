# App explorer: 1.0.546 (602)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 2947 |  | 19/49 | 81 | 255 | 1 errors; start 2805ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2447 |  | 14/28 | 250 | 332 | 1 errors |
| 3 | offer | 10 |  |  |  | 318 |  |
| 4 | terms-upper | 718 |  | 12/48 | 42 | 410 |  |
| 5 | terms-middle | 840 |  | 11/46 | 48 | 418 |  |
| 6 | terms-lower | 742 |  | 16/48 | 57 | 490 |  |

## Errors

### 1 launch true
```
12-16 16:28:50.702 E/australianrates( 5518): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-16 16:29:04.321 E/australianrates( 5774): Not starting debugger since process cannot load the jdwp agent.
```
