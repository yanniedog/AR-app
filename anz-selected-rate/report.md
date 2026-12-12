# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3746 |  | 19/27 | 200 | 245 | 1 errors; start 3456ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 3407 |  | 21/29 | 150 | 250 | 1 errors |
| 3 | offer | 14 |  |  |  | 243 |  |
| 4 | terms-upper | 796 |  | 21/44 | 57 | 320 |  |
| 5 | terms-middle | 786 |  | 23/39 | 65 | 366 |  |
| 6 | terms-lower | 750 |  | 19/42 | 61 | 376 |  |

## Errors

### 1 launch true
```
12-12 02:38:30.810 E/australianrates( 6134): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-12 02:38:46.126 E/australianrates( 6393): Not starting debugger since process cannot load the jdwp agent.
```
