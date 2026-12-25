# App explorer: 1.0.600 (656)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5749 |  | 30/45 | 250 | 326 | 1 errors; start 2852ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 8116 |  | 21/27 | 300 | 526 | 1 errors |
| 3 | offer | 17 |  |  |  | 528 |  |
| 4 | terms-upper | 736 |  | 14/24 | 81 | 533 |  |
| 5 | terms-middle | 806 |  | 24/36 | 81 | 537 |  |
| 6 | terms-lower | 761 |  | 23/39 | 65 | 541 |  |

## Errors

### 1 launch true
```
12-25 13:52:15.816 E/australianrates(10592): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 13:52:36.590 E/australianrates(10966): Not starting debugger since process cannot load the jdwp agent.
```
