# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1114 |  | 27/47 | 150 | 329 | 1 errors; start 956ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6730 |  | 17/27 | 250 | 472 | 1 errors |
| 3 | offer | 13 |  |  |  | 414 |  |
| 4 | terms-upper | 780 |  | 15/44 | 48 | 419 |  |
| 5 | terms-middle | 736 |  | 17/46 | 48 | 424 |  |
| 6 | terms-lower | 2933 |  | 18/47 | 53 | 436 |  |

## Errors

### 1 launch true
```
12-25 17:27:39.911 E/australianrates( 9806): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 17:27:56.222 E/australianrates(10081): Not starting debugger since process cannot load the jdwp agent.
```
