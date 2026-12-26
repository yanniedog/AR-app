# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5491 |  | 29/48 | 200 | 326 | 1 errors; start 1806ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6635 |  | 13/27 | 350 | 488 | 1 errors |
| 3 | offer | 18 |  |  |  | 437 |  |
| 4 | terms-upper | 749 |  | 22/37 | 69 | 440 |  |
| 5 | terms-middle | 782 |  | 21/38 | 65 | 442 |  |
| 6 | terms-lower | 767 |  | 23/40 | 73 | 445 |  |

## Errors

### 1 launch true
```
12-26 00:47:27.874 E/australianrates(11282): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 00:47:46.302 E/australianrates(11577): Not starting debugger since process cannot load the jdwp agent.
```
