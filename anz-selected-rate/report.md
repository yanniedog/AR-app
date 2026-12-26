# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4369 |  | 27/48 | 200 | 334 | 1 errors; start 1605ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6955 |  | 19/27 | 300 | 482 | 1 errors |
| 3 | offer | 16 |  |  |  | 439 |  |
| 4 | terms-upper | 823 |  | 24/39 | 73 | 442 |  |
| 5 | terms-middle | 773 |  | 24/39 | 73 | 444 |  |
| 6 | terms-lower | 756 |  | 24/41 | 69 | 447 |  |

## Errors

### 1 launch true
```
12-26 11:17:14.896 E/australianrates(11211): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 11:17:33.485 E/australianrates(11505): Not starting debugger since process cannot load the jdwp agent.
```
