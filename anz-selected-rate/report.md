# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 2694 |  | 17/31 | 93 | 264 | 1 errors; start 2616ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 43 |  | 16/26 | 250 | 251 | 1 errors |
| 3 | offer | 13 |  |  |  | 243 |  |
| 4 | terms-upper | 749 |  | 14/47 | 48 | 312 |  |
| 5 | terms-middle | 736 |  | 11/49 | 46 | 367 |  |
| 6 | terms-lower | 755 |  | 19/46 | 57 | 373 |  |

## Errors

### 1 launch true
```
12-12 06:41:47.336 E/australianrates( 4819): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-12 06:42:01.280 E/australianrates( 5103): Not starting debugger since process cannot load the jdwp agent.
```
