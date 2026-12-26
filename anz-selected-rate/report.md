# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5289 |  | 27/41 | 200 | 331 | 1 errors; start 1596ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7375 |  | 20/32 | 200 | 467 | 1 errors |
| 3 | offer | 16 |  |  |  | 424 |  |
| 4 | terms-upper | 789 |  | 23/40 | 65 | 428 |  |
| 5 | terms-middle | 753 |  | 24/40 | 69 | 431 |  |
| 6 | terms-lower | 807 |  | 20/43 | 57 | 435 |  |

## Errors

### 1 launch true
```
12-26 02:37:46.637 E/australianrates(11616): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 02:38:05.878 E/australianrates(12010): Not starting debugger since process cannot load the jdwp agent.
```
