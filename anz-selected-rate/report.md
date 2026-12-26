# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4066 |  | 30/42 | 250 | 327 | 1 errors; start 1185ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7294 |  | 20/28 | 200 | 456 | 1 errors |
| 3 | offer | 16 |  |  |  | 414 |  |
| 4 | terms-upper | 758 |  | 21/40 | 61 | 418 |  |
| 5 | terms-middle | 755 |  | 20/43 | 57 | 421 |  |
| 6 | terms-lower | 747 |  | 19/44 | 57 | 425 |  |

## Errors

### 1 launch true
```
12-26 04:19:35.377 E/australianrates(11538): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-26 04:19:53.354 E/australianrates(11831): Not starting debugger since process cannot load the jdwp agent.
```
