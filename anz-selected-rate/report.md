# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 2762 |  | 15/31 | 200 | 201 | 1 errors; start 2659ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 53 |  | 18/31 | 105 | 262 | 1 errors |
| 3 | offer | 10 |  |  |  | 252 |  |
| 4 | terms-upper | 721 |  | 12/49 | 48 | 321 |  |
| 5 | terms-middle | 707 |  | 12/48 | 46 | 379 |  |
| 6 | terms-lower | 710 |  | 13/44 | 48 | 386 |  |

## Errors

### 1 launch true
```
12-12 05:09:51.582 E/australianrates( 5440): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-12 05:10:05.116 E/australianrates( 5719): Not starting debugger since process cannot load the jdwp agent.
```
