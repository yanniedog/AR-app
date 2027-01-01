# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5461 |  | 30/46 | 200 | 311 | 1 errors; start 1781ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6528 |  | 21/31 | 150 | 435 | 1 errors |
| 3 | offer | 18 |  |  |  | 382 |  |
| 4 | terms-upper | 775 |  | 20/42 | 57 | 387 |  |
| 5 | terms-middle | 737 |  | 20/42 | 61 | 390 |  |
| 6 | terms-lower | 3052 |  | 18/44 | 61 | 430 |  |

## Errors

### 1 launch true
```
01-01 21:21:22.337 E/australianrates( 9845): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-01 21:21:40.408 E/australianrates(10122): Not starting debugger since process cannot load the jdwp agent.
```
