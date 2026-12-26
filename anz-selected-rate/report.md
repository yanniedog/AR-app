# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4178 |  | 32/47 | 200 | 340 | 1 errors; start 1294ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6985 |  | 22/31 | 150 | 476 | 1 errors |
| 3 | offer | 13 |  |  |  | 424 |  |
| 4 | terms-upper | 722 |  | 24/38 | 69 | 428 |  |
| 5 | terms-middle | 779 |  | 22/42 | 65 | 429 |  |
| 6 | terms-lower | 750 |  | 23/40 | 69 | 432 |  |

## Errors

### 1 launch true
```
12-26 06:54:14.464 E/australianrates(11582): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 06:54:32.492 E/australianrates(11904): Not starting debugger since process cannot load the jdwp agent.
```
