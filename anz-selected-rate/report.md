# App explorer: 1.0.538 (594)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3959 |  | 19/28 | 350 | 215 | 1 errors; start 3766ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4135 |  | 22/30 | 250 | 256 | 1 errors |
| 3 | offer | 14 |  |  |  | 253 |  |
| 4 | terms-upper | 772 |  | 21/43 | 65 | 350 |  |
| 5 | terms-middle | 756 |  | 20/40 | 65 | 380 |  |
| 6 | terms-lower | 751 |  | 22/39 | 57 | 386 |  |

## Errors

### 1 launch true
```
12-14 06:45:24.345 E/australianrates( 5928): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-14 06:45:39.462 E/australianrates( 6240): Not starting debugger since process cannot load the jdwp agent.
```
