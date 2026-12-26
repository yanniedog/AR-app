# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1828 |  | 34/55 | 150 | 336 | 1 errors; start 1680ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6559 |  | 17/29 | 200 | 482 | 1 errors |
| 3 | offer | 15 |  |  |  | 423 |  |
| 4 | terms-upper | 788 |  | 21/42 | 65 | 427 |  |
| 5 | terms-middle | 778 |  | 21/43 | 57 | 432 |  |
| 6 | terms-lower | 757 |  | 17/40 | 65 | 436 |  |

## Errors

### 1 launch true
```
12-26 05:21:34.445 E/australianrates( 9426): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 05:21:52.150 E/australianrates( 9693): Not starting debugger since process cannot load the jdwp agent.
```
