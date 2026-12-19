# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5224 |  | 35/50 | 200 | 566 | 1 errors; start 1825ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6946 |  | 26/32 | 150 | 543 | 1 errors |
| 3 | offer | 17 |  |  |  | 496 |  |
| 4 | terms-upper | 758 |  | 28/38 | 69 | 500 |  |
| 5 | terms-middle | 709 |  | 13/25 | 53 | 502 |  |
| 6 | terms-lower | 767 |  | 24/38 | 77 | 506 |  |

## Errors

### 1 launch true
```
12-19 15:08:54.734 E/australianrates(10655): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 15:09:13.865 E/australianrates(10951): Not starting debugger since process cannot load the jdwp agent.
```
