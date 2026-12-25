# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5406 |  | 37/53 | 250 | 323 | 1 errors; start 1896ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7309 |  | 22/28 | 300 | 619 | 1 errors |
| 3 | offer | 15 |  |  |  | 398 |  |
| 4 | terms-upper | 779 |  | 18/39 | 65 | 403 |  |
| 5 | terms-middle | 775 |  | 23/38 | 61 | 405 |  |
| 6 | terms-lower | 796 |  | 22/43 | 57 | 408 |  |

## Errors

### 1 launch true
```
12-25 22:42:00.415 E/australianrates(12063): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 22:42:19.421 E/australianrates(12394): Not starting debugger since process cannot load the jdwp agent.
```
