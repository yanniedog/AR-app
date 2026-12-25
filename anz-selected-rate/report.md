# App explorer: 1.0.596 (652)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3890 |  | 26/51 | 150 | 322 | 1 errors; start 1128ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6973 |  | 18/27 | 200 | 439 | 1 errors |
| 3 | offer | 15 |  |  |  | 415 |  |
| 4 | terms-upper | 748 |  | 20/42 | 57 | 420 |  |
| 5 | terms-middle | 775 |  | 21/41 | 65 | 422 |  |
| 6 | terms-lower | 795 |  | 18/40 | 65 | 426 |  |

## Errors

### 1 launch true
```
12-25 11:23:18.877 E/australianrates(11071): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 11:23:36.809 E/australianrates(11365): Not starting debugger since process cannot load the jdwp agent.
```
