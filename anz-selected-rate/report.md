# App explorer: 1.0.553 (609)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1085 |  | 28/58 | 200 | 319 | 1 errors; start 983ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6342 |  | 16/34 | 150 | 397 | 1 errors |
| 3 | offer | 11 |  |  |  | 349 |  |
| 4 | terms-upper | 782 |  | 13/48 | 48 | 401 |  |
| 5 | terms-middle | 959 |  | 17/42 | 53 | 440 |  |
| 6 | terms-lower | 728 |  | 14/47 | 44 | 436 |  |

## Errors

### 1 launch true
```
12-16 23:43:40.525 E/australianrates( 3874): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-16 23:43:55.328 E/australianrates( 4129): Not starting debugger since process cannot load the jdwp agent.
```
