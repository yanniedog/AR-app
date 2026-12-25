# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5400 |  | 26/42 | 250 | 335 | 1 errors; start 1597ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7382 |  | 19/30 | 300 | 410 | 1 errors |
| 3 | offer | 15 |  |  |  | 410 |  |
| 4 | terms-upper | 763 |  | 14/25 | 61 | 413 |  |
| 5 | terms-middle | 744 |  | 22/40 | 69 | 415 |  |
| 6 | terms-lower | 724 |  | 19/38 | 57 | 418 |  |

## Errors

### 1 launch true
```
12-25 19:20:31.997 E/australianrates(10605): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 19:20:50.210 E/australianrates(10911): Not starting debugger since process cannot load the jdwp agent.
```
